import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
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
  const credential = await signInWithPopup(auth, provider);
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
    size: 'invisible',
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

  try {
    const confirmationResult = await signInWithPhoneNumber(auth, formattedPhone, recaptchaVerifier);
    return confirmationResult;
  } catch (error) {
    console.error('Error sending OTP:', error);
    throw error;
  }
}

export async function verifyOTP(confirmationResult: ConfirmationResult, otp: string): Promise<UserProfile> {
  try {
    const result = await confirmationResult.confirm(otp);
    const firebaseUser = result.user;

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
  } catch (error) {
    console.error('Error verifying OTP:', error);
    throw error;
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
