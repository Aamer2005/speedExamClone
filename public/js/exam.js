import { db } from './firebase-init.js';

// Create a new exam
export async function createExam(examData) {
  try {
    const docRef = await db.collection('exams').add({
      ...examData,
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      isActive: true
    });
    return docRef.id;
  } catch (error) {
    throw error;
  }
}

// Get all exams
export async function getAllExams() {
  try {
    const snapshot = await db.collection('exams').where('isActive', '==', true).get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    throw error;
  }
}

// Get exam by ID
export async function getExamById(examId) {
  try {
    const doc = await db.collection('exams').doc(examId).get();
    return doc.exists ? { id: doc.id, ...doc.data() } : null;
  } catch (error) {
    throw error;
  }
}