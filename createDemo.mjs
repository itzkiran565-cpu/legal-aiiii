import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { getFirestore, doc, setDoc, serverTimestamp } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyD4Sd_VpWiqe8bM89qzmFaQd2de_Jthe2M",
  authDomain: "legsl-b4ce5.firebaseapp.com",
  projectId: "legsl-b4ce5",
  storageBucket: "legsl-b4ce5.firebasestorage.app",
  messagingSenderId: "943263178465",
  appId: "1:943263178465:web:2da4fc1490334113caa1a0"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

async function createDemo() {
  const email = "demo@example.com";
  const password = "password123";
  const name = "Demo Lawyer";
  const type = "lawyer";
  const barMembership = "DL/1234/2026";
  
  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name });
    
    await setDoc(doc(db, 'users', cred.user.uid), {
      uid: cred.user.uid,
      name,
      email,
      type,
      barMembership,
      avatar: "DL",
      createdAt: serverTimestamp()
    });
    console.log("SUCCESS");
    process.exit(0);
  } catch (e) {
    if (e.code === 'auth/email-already-in-use') {
      console.log("ALREADY_EXISTS");
      process.exit(0);
    } else {
      console.error(e);
      process.exit(1);
    }
  }
}

createDemo();
