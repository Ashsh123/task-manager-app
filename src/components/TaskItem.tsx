// src/components/TaskItem.tsx
import React from 'react';
import { Task } from '../types';
import { Link } from 'react-router-dom';

interface TaskItemProps {
  task: Task;
  onToggleStatus: (task: Task) => void;
  onEdit: (taskId: string) => void;
  onDelete: (taskId: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = React.memo(({ task, onToggleStatus, onEdit, onDelete }) => {
  return (
    <li
      key={task.id}
      style={{
        background: 'white',
        marginBottom: '15px',
        padding: '15px',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderLeft: task.status === 'done' ? '5px solid #28a745' : task.status === 'in-progress' ? '5px solid #ffc107' : '5px solid #007bff'
      }}
    >
      <div>
        <h3 style={{ margin: '0 0 5px 0' }}>
          <Link to={`/tasks/${task.id}`} style={{ textDecoration: 'none', color: '#007bff' }}>
            {task.title}
          </Link>
        </h3>
        <p style={{ margin: '0', color: '#666' }}>Status: {task.status}</p>
        <p style={{ margin: '0', fontSize: '0.8em', color: '#888' }}>
          Updated: {new Date(task.updated_at).toLocaleString()}
        </p>
      </div>
      <div>
        <button
          onClick={() => onToggleStatus(task)}
          style={{
            padding: '8px 12px',
            background: '#17a2b8',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            marginRight: '10px'
          }}
        >
          Toggle Status
        </button>
        <button
          onClick={() => onEdit(task.id)}
          style={{
            padding: '8px 12px',
            background: '#ffc107',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            marginRight: '10px'
          }}
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          style={{
            padding: '8px 12px',
            background: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Delete
        </button>
      </div>
    </li>
  );
});

export default TaskItem;
