// src/features/tasks/tasksSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { TasksState, Task, TaskStatus } from '../../types';
import tasksService from './tasksService';
import { RootState } from '../../config/store'; // For accessing auth state in thunks

const initialState: TasksState = {
  tasks: {}, // Normalized data storage
  ids: [],
  loading: false,
  error: null,
  lastSyncedTime: null,
};

// Thunks for tasks
export const fetchTasks = createAsyncThunk<Task[], void, { state: RootState }>(
  'tasks/fetchTasks',
  async (_, thunkAPI) => {
    const userId = thunkAPI.getState().auth.user?.uid;
    if (!userId) {
      return thunkAPI.rejectWithValue('Not authenticated to fetch tasks.');
    }
    try {
      const tasks = await tasksService.getTasks(userId);
      return tasks;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const addTask = createAsyncThunk<Task, { title: string; description: string; status: TaskStatus }, { state: RootState }>(
  'tasks/addTask',
  async ({ title, description, status }, thunkAPI) => {
    const userId = thunkAPI.getState().auth.user?.uid;
    if (!userId) {
      return thunkAPI.rejectWithValue('Not authenticated to add a task.');
    }
    try {
      const task = await tasksService.addTask(userId, title, description, status);
      return task;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const updateTask = createAsyncThunk<
  void,
  { taskId: string; updates: Partial<Omit<Task, 'id' | 'userId' | 'created_at'>> },
  { state: RootState }
>(
  'tasks/updateTask',
  async ({ taskId, updates }, thunkAPI) => {
    const originalTask = thunkAPI.getState().tasks.tasks[taskId]; // Original task for rollback
    if (!originalTask) {
        return thunkAPI.rejectWithValue(`Task ${taskId} not found for update.`);
    }

    // Optimistic Update: Apply changes immediately in reducer
    thunkAPI.dispatch(tasksSlice.actions.updateTaskOptimistically({ taskId, updates }));
    try {
      await tasksService.updateTask(taskId, updates);
      // If successful, no need to do anything further, UI is already updated
    } catch (error: any) {
      // Rollback on failure
      thunkAPI.dispatch(tasksSlice.actions.revertTaskUpdate({ taskId, originalTask, error: error.message })); // Pass error message
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const deleteTask = createAsyncThunk<string, string, { state: RootState }>(
  'tasks/deleteTask',
  async (taskId, thunkAPI) => {
    const originalTask = thunkAPI.getState().tasks.tasks[taskId]; // Original task for rollback
    if (!originalTask) {
        return thunkAPI.rejectWithValue(`Task ${taskId} not found for deletion.`);
    }

    // Optimistic Update: Remove immediately, then try to sync
    thunkAPI.dispatch(tasksSlice.actions.deleteTaskOptimistically(taskId));
    try {
      await tasksService.deleteTask(taskId);
      return taskId; // Return ID of deleted task
    } catch (error: any) {
      // Rollback on failure
      thunkAPI.dispatch(tasksSlice.actions.revertTaskDelete({ taskId, originalTask, error: error.message })); // Pass error message
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    // Reducers for optimistic updates
    updateTaskOptimistically: (state, action: PayloadAction<{ taskId: string; updates: Partial<Task> }>) => {
      const { taskId, updates } = action.payload;
      if (state.tasks[taskId]) {
        state.tasks[taskId] = { ...state.tasks[taskId], ...updates, updated_at: new Date().toISOString() };
      }
    },
    revertTaskUpdate: (state, action: PayloadAction<{ taskId: string; originalTask: Task; error?: string }>) => {
      const { taskId, originalTask, error } = action.payload;
      state.tasks[taskId] = originalTask; // Restore original state
      state.error = `Failed to update task. Reverting changes. ${error || ''}`; // Fixed line
    },
    deleteTaskOptimistically: (state, action: PayloadAction<string>) => {
      const taskId = action.payload;
      const index = state.ids.indexOf(taskId);
      if (index !== -1) {
        state.ids.splice(index, 1);
        delete state.tasks[taskId];
      }
    },
    revertTaskDelete: (state, action: PayloadAction<{ taskId: string; originalTask: Task; error?: string }>) => {
      const { taskId, originalTask, error } = action.payload;
      if (!state.tasks[taskId]) { // Only re-add if it was actually removed
          state.tasks[taskId] = originalTask;
          // You might need to decide where to re-insert the ID. For simplicity, adding to front.
          // A more robust solution might track the original index.
          state.ids.unshift(taskId);
      }
      state.error = `Failed to delete task. Reverting deletion. ${error || ''}`; // Fixed line
    },
    setLastSyncedTime: (state, action: PayloadAction<number>) => {
      state.lastSyncedTime = action.payload;
    },
    clearTasks: (state) => { // Useful on logout
      state.tasks = {};
      state.ids = [];
      state.loading = false;
      state.error = null;
      state.lastSyncedTime = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.tasks = {}; // Clear existing to prevent duplicates on re-fetch
        state.ids = [];
        action.payload.forEach((task) => {
          state.tasks[task.id] = task;
          state.ids.push(task.id);
        });
        state.lastSyncedTime = Date.now(); // Update sync time
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(addTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.tasks[action.payload.id] = action.payload;
        state.ids.unshift(action.payload.id); // Add to the beginning
      })
      .addCase(addTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

// Export updated actions for optimistic updates
export const { updateTaskOptimistically, revertTaskUpdate, deleteTaskOptimistically, revertTaskDelete, setLastSyncedTime, clearTasks } = tasksSlice.actions;
export default tasksSlice.reducer;
