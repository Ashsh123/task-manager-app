// src/features/tasks/tasksService.ts
import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
  serverTimestamp,
  orderBy,
} from 'firebase/firestore';
import { db } from '../../config/firebase';
import { Task, TaskStatus } from '../../types';

const TASKS_COLLECTION = 'tasks';

// Helper to convert Firestore document to Task type
const docToTask = (doc: any): Task => {
  return {
    id: doc.id,
    userId: doc.data().userId,
    title: doc.data().title,
    description: doc.data().description,
    status: doc.data().status,
    created_at: doc.data().created_at?.toDate().toISOString() || new Date().toISOString(),
    updated_at: doc.data().updated_at?.toDate().toISOString() || new Date().toISOString(),
  };
};

const getTasks = async (userId: string): Promise<Task[]> => {
  if (!userId) throw new Error("User ID is required to fetch tasks.");
  const q = query(
    collection(db, TASKS_COLLECTION),
    where("userId", "==", userId),
    orderBy("created_at", "desc")
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(docToTask);
};

const addTask = async (userId: string, title: string, description: string, status: TaskStatus): Promise<Task> => {
  if (!userId) throw new Error("User ID is required to add a task.");
  const newTaskRef = await addDoc(collection(db, TASKS_COLLECTION), {
    userId,
    title,
    description,
    status,
    created_at: serverTimestamp(),
    updated_at: serverTimestamp(),
  });
  // Fetch the created task to get all fields including actual timestamps
  const newTaskSnap = await getDocs(query(collection(db, TASKS_COLLECTION), where('__name__', '==', newTaskRef.id)));
  if (newTaskSnap.empty) throw new Error("Could not retrieve added task.");
  return docToTask(newTaskSnap.docs[0]);
};

const updateTask = async (taskId: string, updates: Partial<Omit<Task, 'id' | 'userId' | 'created_at'>>): Promise<void> => {
  const taskRef = doc(db, TASKS_COLLECTION, taskId);
  await updateDoc(taskRef, {
    ...updates,
    updated_at: serverTimestamp(),
  });
};

const deleteTask = async (taskId: string): Promise<void> => {
  const taskRef = doc(db, TASKS_COLLECTION, taskId);
  await deleteDoc(taskRef);
};

const tasksService = {
  getTasks,
  addTask,
  updateTask,
  deleteTask,
};

export default tasksService;
