import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  type User as FirebaseUser,
  updateProfile,
  RecaptchaVerifier,
  type ApplicationVerifier,
  signInWithPhoneNumber,
  type ConfirmationResult,
} from 'firebase/auth';
import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { auth, db } from './config';
import { Capacitor } from '@capacitor/core';

export type UserType = 'citizen' | 'lawyer';

export function normalizeUserType(type: string): UserType {
  const normalized = String(type ?? '').trim().toLowerCase();
  return normalized === 'lawyer' || normalized === 'advocate' ? 'lawyer' : 'citizen';
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  type: UserType;
  barMembership?: string;
  avatar: string;
  createdAt?: unknown;
}

// ─── Register with Email ───────────────────────────────────────────────────────
export async function signUpWithEmail(
  email: string,
  password: string,
  name: string,
  type: UserType,
  barMembership?: string
): Promise<UserProfile> {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  const { user } = credential;

  await updateProfile(user, { displayName: name });

  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const normalizedType = normalizeUserType(type);
  const profile: UserProfile = {
    uid: user.uid,
    name,
    email,
    type: normalizedType,
    avatar: initials,
    ...(normalizedType === 'lawyer' && barMembership ? { barMembership } : {}),
    createdAt: serverTimestamp(),
  };

  await setDoc(doc(db, 'users', user.uid), profile);
  return profile;
}

// ─── Sign In with Email ────────────────────────────────────────────────────────
export async function signInWithEmail(
  email: string,
  password: string
): Promise<UserProfile> {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return await fetchUserProfile(credential.user);
}

export async function signInWithGoogle(): Promise<UserProfile> {
  const provider = new GoogleAuthProvider();

  let credential;
  if (Capacitor.isNativePlatform()) {
    // For mobile apps, use redirect method to avoid popup issues
    try {
      // Check if we have a redirect result first
      const redirectResult = await getRedirectResult(auth);
      if (redirectResult) {
        credential = { user: redirectResult.user };
      } else {
        // Start the redirect flow
        await signInWithRedirect(auth, provider);
        // This will throw an error and redirect, so we need to handle it
        throw new Error('REDIRECT_INITIATED');
      }
    } catch (error: any) {
      if (error.message === 'REDIRECT_INITIATED') {
        throw error; // Re-throw to indicate redirect was initiated
      }
      throw error;
    }
  } else {
    // For web, use popup method
    credential = await signInWithPopup(auth, provider);
  }

  const firebaseUser = credential.user;

  const docRef = doc(db, 'users', firebaseUser.uid);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    const data = docSnap.data() as UserProfile & { type?: string };
    return {
      ...data,
      type: normalizeUserType(data.type ?? 'citizen'),
    };
  }

  const name = firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User';
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const profile: UserProfile = {
    uid: firebaseUser.uid,
    name,
    email: firebaseUser.email || '',
    type: 'citizen',
    avatar: initials,
    createdAt: serverTimestamp(),
  };

  await setDoc(docRef, profile);
  return profile;
}

export async function handleGoogleRedirectResult(): Promise<UserProfile> {
  try {
    const result = await getRedirectResult(auth);
    if (!result) {
      throw new Error('No redirect result available');
    }

    const firebaseUser = result.user;

    const docRef = doc(db, 'users', firebaseUser.uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data() as UserProfile & { type?: string };
      return {
        ...data,
        type: normalizeUserType(data.type ?? 'citizen'),
      };
    }

    const name = firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User';
    const initials = name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const profile: UserProfile = {
      uid: firebaseUser.uid,
      name,
      email: firebaseUser.email || '',
      type: 'citizen',
      avatar: initials,
      createdAt: serverTimestamp(),
    };

    await setDoc(docRef, profile);
    return profile;
  } catch (error) {
    console.error('Error handling redirect result:', error);
    throw error;
  }
}

// ─── Fetch Firestore Profile ───────────────────────────────────────────────────
export async function fetchUserProfile(firebaseUser: FirebaseUser): Promise<UserProfile> {
  const docSnap = await getDoc(doc(db, 'users', firebaseUser.uid));

  if (docSnap.exists()) {
    const data = docSnap.data() as UserProfile & { type?: string };
    return {
      ...data,
      type: normalizeUserType(data.type ?? 'citizen'),
    };
  }

  // Fallback: build from Firebase auth data
  const name = firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User';
  const initials = name
    .split(' ')
    .map((n: string) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return {
    uid: firebaseUser.uid,
    name,
    email: firebaseUser.email || '',
    type: 'citizen',
    avatar: initials,
  };
}

// ─── Sign Out ─────────────────────────────────────────────────────────────────
export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

// ─── Phone Authentication ──────────────────────────────────────────────────────
let recaptchaVerifier: RecaptchaVerifier | null = null;

export async function setupRecaptcha(containerId: string = 'recaptcha-container'): Promise<RecaptchaVerifier> {
  if (recaptchaVerifier) {
    try {
      (recaptchaVerifier as RecaptchaVerifier).clear();
      console.log('Cleared previous reCAPTCHA verifier');
    } catch (error) {
      console.warn('Failed to clear existing reCAPTCHA verifier:', error);
    }
    recaptchaVerifier = null;
  }

  // Step 1: Wait for reCAPTCHA script API to be available
  console.log('Waiting for reCAPTCHA script to be available...');
  let scriptReady = false;
  let scriptAttempts = 0;
  const maxScriptAttempts = 100; // 10 seconds

  while (!scriptReady && scriptAttempts < maxScriptAttempts) {
    if (typeof (window as any).grecaptcha !== 'undefined') {
      scriptReady = true;
      console.log('✓ reCAPTCHA script is available');
    } else {
      await new Promise(resolve => setTimeout(resolve, 100));
      scriptAttempts++;
    }
  }

  if (!scriptReady) {
    throw new Error(
      'reCAPTCHA script (grecaptcha) not loaded. Ensure this line is in your <head>: ' +
      '<script src="https://www.google.com/recaptcha/api.js" async defer></script>'
    );
  }

  // Step 2: Wait for container to be available in DOM
  console.log('Waiting for container element...');
  let container = document.getElementById(containerId);
  let containerAttempts = 0;
  const maxContainerAttempts = 50; // 5 seconds with 100ms intervals

  while (!container && containerAttempts < maxContainerAttempts) {
    await new Promise(resolve => setTimeout(resolve, 100));
    container = document.getElementById(containerId);
    containerAttempts++;
  }

  if (!container) {
    throw new Error(
      `Container element with id "${containerId}" not found after 5 seconds. ` +
      `Make sure <div id="${containerId}"></div> is rendered in the component.`
    );
  }

  console.log('✓ Container element found');

  // Step 3: Create RecaptchaVerifier
  try {
    console.log('Creating RecaptchaVerifier with size=normal');
    
    // Use a try-catch specifically for RecaptchaVerifier creation to catch Firebase errors
    try {
      recaptchaVerifier = new RecaptchaVerifier(auth, containerId, {
        size: 'normal', // User needs to see and solve the captcha for phone auth
        theme: 'light',
        callback: () => {
          console.log('✓ reCAPTCHA solved successfully');
        },
        'expired-callback': () => {
          console.log('⚠ reCAPTCHA expired - will need to be re-solved');
          recaptchaVerifier = null;
        },
        'error-callback': () => {
          console.error('✗ reCAPTCHA error callback triggered');
          recaptchaVerifier = null;
        }
      });
    } catch (err: any) {
      // Check if this is a missing captcha key error
      if (err?.message?.includes('ReCAPTCHA key')) {
        throw new Error(
          'reCAPTCHA key not configured. Make sure you have enabled reCAPTCHA keys in Firebase Console ' +
          'at Authentication → Security → reCAPTCHA Enterprise (or reCAPTCHA v3).'
        );
      }
      throw err;
    }

    console.log('✓ RecaptchaVerifier created successfully for container:', containerId);
    return recaptchaVerifier as RecaptchaVerifier;
  } catch (error: any) {
    console.error('✗ Failed to create RecaptchaVerifier:', error);
    throw error;
  }
}

export async function sendOTP(phoneNumber: string): Promise<ConfirmationResult> {
  if (!recaptchaVerifier) {
    console.log('No reCAPTCHA verifier found, initializing...');
    await setupRecaptcha();
  }

  // Ensure phone number is in international format
  const formattedPhone = phoneNumber.startsWith('+') ? phoneNumber : `+91${phoneNumber}`;

  console.log('Starting OTP send for:', formattedPhone);

  // Check if Google reCAPTCHA script is loaded
  if (typeof (window as any).grecaptcha === 'undefined') {
    throw new Error('reCAPTCHA script not loaded. Please refresh the page and try again.');
  }

  try {
    console.log('Calling signInWithPhoneNumber with recaptchaVerifier...');
    const confirmationResult = await signInWithPhoneNumber(auth, formattedPhone, recaptchaVerifier as ApplicationVerifier);
    console.log('OTP sent successfully, confirmationResult received');
    return confirmationResult;

  } catch (error: any) {
    console.error('Error sending OTP:', error);
    // Reset verifier on error so next attempt gets a fresh one
    recaptchaVerifier = null;

    // Provide more specific error messages
    if (error.code === 'auth/invalid-phone-number') {
      throw new Error('Invalid phone number format. Please enter a valid 10-digit mobile number.');
    } else if (error.code === 'auth/missing-phone-number') {
      throw new Error('Phone number is required.');
    } else if (error.code === 'auth/too-many-requests') {
      throw new Error('Too many requests. Please try again later.');
    } else if (error.code === 'auth/quota-exceeded') {
      throw new Error('SMS quota exceeded. Please try again later.');
    } else if (error.code === 'auth/captcha-check-failed') {
      throw new Error('reCAPTCHA verification failed. Please refresh the page and try again.');
    } else if (error.code === 'auth/invalid-verification-code') {
      throw new Error('Invalid verification code. Please check the code and try again.');
    } else if (error.code === 'auth/code-expired') {
      throw new Error('Verification code has expired. Please request a new code.');
    } else if (error.code === 'auth/operation-not-allowed') {
      throw new Error('Phone authentication is not enabled. Please enable it in Firebase Console > Authentication > Sign-in method > Phone.');
    } else if (error.message?.includes('RecaptchaVerifier')) {
      throw new Error('reCAPTCHA widget failed to load. Please refresh the page and try again.');
    } else {
      throw new Error(`Failed to send OTP: ${error.message || 'Unknown error'}`);
    }
  }
}

export async function verifyOTP(confirmationResult: ConfirmationResult, otp: string): Promise<UserProfile> {
  try {
    console.log('Verifying OTP...');
    const result = await confirmationResult.confirm(otp);
    const firebaseUser = result.user;
    console.log('OTP verified successfully for user:', firebaseUser.uid);

    // Check if user profile exists in Firestore
    const docSnap = await getDoc(doc(db, 'users', firebaseUser.uid));

    if (docSnap.exists()) {
      const data = docSnap.data() as UserProfile & { type?: string };
      return {
        ...data,
        type: normalizeUserType(data.type ?? 'citizen'),
      };
    }

    // Create new profile for phone auth user
    const name = firebaseUser.displayName || firebaseUser.phoneNumber || 'User';
    const initials = name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const profile: UserProfile = {
      uid: firebaseUser.uid,
      name,
      email: firebaseUser.email || '',
      type: 'citizen',
      avatar: initials,
      createdAt: serverTimestamp(),
    };

    await setDoc(doc(db, 'users', firebaseUser.uid), profile);
    return profile;
  } catch (error: any) {
    console.error('Error verifying OTP:', error);

    // Provide more specific error messages
    if (error.code === 'auth/invalid-verification-code') {
      throw new Error('Invalid verification code. Please check the code and try again.');
    } else if (error.code === 'auth/code-expired') {
      throw new Error('Verification code has expired. Please request a new code.');
    } else if (error.code === 'auth/missing-verification-code') {
      throw new Error('Verification code is required.');
    } else if (error.code === 'auth/quota-exceeded') {
      throw new Error('Too many verification attempts. Please try again later.');
    } else {
      throw new Error(`Failed to verify OTP: ${error.message || 'Unknown error'}`);
    }
  }
}

// ─── Auth State Listener ──────────────────────────────────────────────────────
export function onAuthChange(
  onLogin: (profile: UserProfile) => void,
  onLogout: () => void
): () => void {
  return onAuthStateChanged(auth, async (firebaseUser) => {
    if (firebaseUser) {
      const profile = await fetchUserProfile(firebaseUser);
      onLogin(profile);
    } else {
      onLogout();
    }
  });
}
