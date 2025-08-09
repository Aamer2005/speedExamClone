import { db } from './firebase-init.js';

// Create user profile in Firestore
export async function createUserProfile(userId, userData) {
  try {
    await db.collection('users').doc(userId).set({
      ...userData,
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      role: 'student' // or 'admin' for admin users
    });
  } catch (error) {
    throw error;
  }
}

// Get user profile
export async function getUserProfile(userId) {
  try {
    const doc = await db.collection('users').doc(userId).get();
    return doc.exists ? doc.data() : null;
  } catch (error) {
    throw error;
  }
}