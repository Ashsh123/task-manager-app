// src/pages/TaskDetailPage.tsx
import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../config/store';
import { fetchTasks, deleteTask } from '../features/tasks/tasksSlice';
import { TaskStatus } from '../types';

const TaskDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>(); // Get task ID from URL
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const task = useSelector((state: RootState) => (id ? state.tasks.tasks[id] : undefined));
  const { loading, error } = useSelector((state: RootState) => state.tasks);
  const user = useSelector((state: RootState) => state.auth.user);


  // If task is not found in Redux store, try to fetch all tasks (in case it was a deep link)
  useEffect(() => {
    if (user?.uid && id && !task) {
      dispatch(fetchTasks());
    }
  }, [dispatch, id, task, user?.uid]);

  const handleDelete = () => {
    if (id && window.confirm('Are you sure you want to delete this task?')) {
      dispatch(deleteTask(id)).then(() => {
        navigate('/tasks'); // Navigate back to task list after deletion
      });
    }
  };

  if (!user?.uid) {
    return <p>Please log in to view task details.</p>;
  }

  if (loading) {
    return <div>Loading task details...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>Error: {error}</div>;
  }

  if (!task) {
    return <div style={{ textAlign: 'center', marginTop: '50px' }}>Task not found!</div>;
  }

  return (
    <div style={{ maxWidth: '600px', margin: 'auto', padding: '20px', border: '1px solid #eee', borderRadius: '8px', backgroundColor: '#fff', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
      <h2 style={{ color: '#333', marginBottom: '15px' }}>{task.title}</h2>
      <p style={{ color: '#555', lineHeight: '1.6' }}><strong>Description:</strong> {task.description}</p>
      <p style={{ color: '#555' }}><strong>Status:</strong> <span style={{
        fontWeight: 'bold',
        color: task.status === 'done' ? '#28a745' : task.status === 'in-progress' ? '#ffc107' : '#007bff'
      }}>{task.status}</span></p>
      <p style={{ fontSize: '0.9em', color: '#777' }}><strong>Created At:</strong> {new Date(task.created_at).toLocaleString()}</p>
      <p style={{ fontSize: '0.9em', color: '#777' }}><strong>Last Updated:</strong> {new Date(task.updated_at).toLocaleString()}</p>

      <div style={{ marginTop: '25px', borderTop: '1px solid #eee', paddingTop: '20px' }}>
        <button
          onClick={() => navigate(`/tasks/edit/${task.id}`)}
          style={{ padding: '10px 15px', background: '#ffc107', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '10px' }}
        >
          Edit Task
        </button>
        <button
          onClick={handleDelete}
          style={{ padding: '10px 15px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Delete Task
        </button>
        <button
          onClick={() => navigate('/tasks')}
          style={{ padding: '10px 15px', background: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginLeft: '10px' }}
        >
          Back to List
        </button>
      </div>
    </div>
  );
};

export default TaskDetailPage;
