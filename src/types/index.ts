// src/types/index.ts

export interface User {
  uid: string;
  email: string | null;
  // Add other user properties you might need
}

export type TaskStatus = 'todo' | 'in-progress' | 'done';

export interface Task {
  id: string;
  userId: string; // To link task to a user
  title: string;
  description: string;
  status: TaskStatus;
  created_at: string; // ISO string format
  updated_at: string; // ISO string format
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface TasksState {
  tasks: { [id: string]: Task }; // Normalized data
  ids: string[]; // Order/list of task IDs
  loading: boolean;
  error: string | null;
  lastSyncedTime: number | null; // For offline sync logic
}
