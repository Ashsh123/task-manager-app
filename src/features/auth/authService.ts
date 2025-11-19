// src/features/auth/authService.ts
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from 'firebase/auth';
import { auth } from '../../config/firebase';
import { User } from '../../types';

// Register user
const register = async (email: string, password: string): Promise<User> => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  return {
    uid: userCredential.user.uid,
    email: userCredential.user.email,
  };
};

// Login user
const login = async (email: string, password: string): Promise<User> => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return {
    uid: userCredential.user.uid,
    email: userCredential.user.email,
  };
};

// Logout user
const signOut = async (): Promise<void> => {
  await firebaseSignOut(auth);
};

// Listen to auth state changes (used in authSlice for automatic updates)
const listenToAuthChanges = (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, (firebaseUser: FirebaseUser | null) => {
    if (firebaseUser) {
      callback({
        uid: firebaseUser.uid,
        email: firebaseUser.email,
      });
    } else {
      callback(null);
    }
  });
};

const authService = {
  register,
  login,
  signOut,
  listenToAuthChanges,
};

export default authService;
