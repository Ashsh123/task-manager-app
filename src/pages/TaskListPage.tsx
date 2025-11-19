// src/pages/TaskListPage.tsx
import React, { useEffect, useCallback } from 'react'; // useCallback इम्पोर्ट करें
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { AppDispatch, RootState } from '../config/store';
import { fetchTasks, updateTask, deleteTask } from '../features/tasks/tasksSlice';
import { Task, TaskStatus } from '../types';
import TaskItem from '../components/TaskItem'; // TaskItem इम्पोर्ट करें

const TaskListPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { ids, tasks, loading, error, lastSyncedTime } = useSelector((state: RootState) => state.tasks);
  const user = useSelector((state: RootState) => state.auth.user);

  useEffect(() => {
    if (user?.uid) {
      dispatch(fetchTasks());
    }
  }, [dispatch, user?.uid]);

  // useCallback का उपयोग करें ताकि ये फ़ंक्शंस संदर्भ न बदलें
  const handleToggleStatus = useCallback((task: Task) => {
    const newStatus: TaskStatus =
      task.status === 'todo' ? 'in-progress' : task.status === 'in-progress' ? 'done' : 'todo';
    dispatch(updateTask({ taskId: task.id, updates: { status: newStatus } }));
  }, [dispatch]);

  const handleDeleteTask = useCallback((taskId: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      dispatch(deleteTask(taskId));
    }
  }, [dispatch]);

  const handleEditTask = useCallback((taskId: string) => {
    navigate(`/tasks/edit/${taskId}`);
  }, [navigate]);

  if (loading && ids.length === 0) { // Show loading only if no cached data
    return <div>Loading tasks...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>Error: {error}</div>;
  }

  return (
    <div style={{ maxWidth: '800px', margin: 'auto', padding: '20px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>My Tasks</h2>
      <button onClick={() => navigate('/tasks/add')} style={{ marginBottom: '20px', padding: '10px 15px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
        Add New Task
      </button>

      {ids.length === 0 && !loading ? (
        <p>No tasks found. Add a new one!</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {ids.map((id) => {
            const task = tasks[id];
            if (!task) return null;
            return (
              <TaskItem
                key={task.id}
                task={task}
                onToggleStatus={handleToggleStatus}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
              />
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default TaskListPage;
