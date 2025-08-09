import { auth } from './firebase-init.js';

// Sign up new users
export async function signUp(email, password) {
  try {
    const userCredential = await auth.createUserWithEmailAndPassword(email, password);
    return userCredential.user;
  } catch (error) {
    throw error;
  }
}

// Sign in existing users
export async function signIn(email, password) {
  try {
    const userCredential = await auth.signInWithEmailAndPassword(email, password);
    return userCredential.user;
  } catch (error) {
    throw error;
  }
}

// Sign out
export async function signOut() {
  try {
    await auth.signOut();
  } catch (error) {
    throw error;
  }
}

// Auth state observer
export function onAuthStateChanged(callback) {
  return auth.onAuthStateChanged(callback);
}