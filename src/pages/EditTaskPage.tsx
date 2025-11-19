// src/pages/EditTaskPage.tsx
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { AppDispatch, RootState } from '../config/store';
import { updateTask, fetchTasks } from '../features/tasks/tasksSlice';
import { TaskStatus } from '../types';

const EditTaskPage: React.FC = () => {
  const { id } = useParams<{ id: string }>(); // Get task ID from URL
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const existingTask = useSelector((state: RootState) => (id ? state.tasks.tasks[id] : undefined));
  const { loading, error } = useSelector((state: RootState) => state.tasks);
  const user = useSelector((state: RootState) => state.auth.user);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<TaskStatus>('todo');
  const [taskNotFound, setTaskNotFound] = useState(false);

  useEffect(() => {
    if (user?.uid && id && !existingTask) {
      // If task is not in store, try to fetch all tasks to populate it
      dispatch(fetchTasks());
    }
  }, [dispatch, id, existingTask, user?.uid]);

  useEffect(() => {
    if (existingTask) {
      setTitle(existingTask.title);
      setDescription(existingTask.description);
      setStatus(existingTask.status);
      setTaskNotFound(false);
    } else if (!loading && id) {
      // If loading is false and task is still not found after trying to fetch
      // This implies the task might not exist or user doesn't have access
      setTaskNotFound(true);
    }
  }, [existingTask, loading, id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) {
      alert('Task ID is missing.');
      return;
    }
    if (!title.trim() || !description.trim()) {
      alert('Title and Description cannot be empty!');
      return;
    }

    try {
      // Dispatch updateTask with the ID and the new partial updates
      await dispatch(updateTask({ taskId: id, updates: { title, description, status } })).unwrap();
      navigate(`/tasks/${id}`); // Go back to task detail page
    } catch (err: any) {
      // Error is already handled by Redux slice, but you could show a toast here
      console.error("Failed to update task:", err);
      alert(`Failed to update task: ${err}`);
    }
  };

  if (!user?.uid) {
    return <p>Please log in to edit tasks.</p>;
  }

  if (loading && !existingTask && id) {
    return <div>Loading task data...</div>;
  }

  if (taskNotFound) {
    return <div style={{ textAlign: 'center', marginTop: '50px', color: 'red' }}>Task with ID "{id}" not found or you do not have permission to edit it.</div>;
  }

  if (!existingTask) {
    // This case should ideally be covered by taskNotFound, but as a fallback
    return <div style={{ textAlign: 'center', marginTop: '50px' }}>Task data not available.</div>;
  }

  return (
    <div style={{ maxWidth: '600px', margin: 'auto', padding: '20px', border: '1px solid #eee', borderRadius: '8px', backgroundColor: '#fff', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Edit Task: {existingTask.title}</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="title" style={{ display: 'block', marginBottom: '5px' }}>Title:</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="description" style={{ display: 'block', marginBottom: '5px' }}>Description:</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows={5}
            style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
          ></textarea>
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label htmlFor="status" style={{ display: 'block', marginBottom: '5px' }}>Status:</label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value as TaskStatus)}
            style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
          >
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={loading}
          style={{ width: '100%', padding: '12px', background: '#ffc107', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' }}
        >
          {loading ? 'Updating Task...' : 'Update Task'}
        </button>
        {error && <p style={{ color: 'red', marginTop: '10px', textAlign: 'center' }}>Error: {error}</p>}
        <button
          type="button"
          onClick={() => navigate(`/tasks/${id}`)}
          style={{ width: '100%', padding: '10px', background: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginTop: '10px' }}
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default EditTaskPage;
