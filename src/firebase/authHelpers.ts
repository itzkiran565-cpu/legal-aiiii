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

export function setupRecaptcha(containerId: string = 'recaptcha-container'): RecaptchaVerifier {
  if (recaptchaVerifier) {
    recaptchaVerifier.clear();
  }

  recaptchaVerifier = new RecaptchaVerifier(auth, containerId, {
    size: 'invisible', // Changed from 'invisible' to 'normal' for better compatibility
    callback: () => {
      console.log('reCAPTCHA solved');
    },
    'expired-callback': () => {
      console.log('reCAPTCHA expired');
    },
  });

  return recaptchaVerifier;
}

export async function sendOTP(phoneNumber: string): Promise<ConfirmationResult> {
  if (!recaptchaVerifier) {
    throw new Error('reCAPTCHA not initialized. Call setupRecaptcha first.');
  }

  // Ensure phone number is in international format
  const formattedPhone = phoneNumber.startsWith('+') ? phoneNumber : `+91${phoneNumber}`;

  console.log('Sending OTP to:', formattedPhone);

  // In development, you can use test phone numbers
  // Test phone numbers can be configured in Firebase Console under Phone Authentication > Test Numbers
  // For example: +91 9999999999 with test code 123456

  try {
    const confirmationResult = await signInWithPhoneNumber(auth, formattedPhone, recaptchaVerifier);
    console.log('OTP sent successfully');
    return confirmationResult;
  } catch (error: any) {
    console.error('Error sending OTP:', error);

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
      throw new Error('Phone authentication is not enabled. Please enable it in Firebase Console.');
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
