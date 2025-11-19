// src/router/index.tsx (UPDATED PrivateRoute component)
import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../config/store';
import useAuth from '../hooks/useAuth';
import LoginPage from '../pages/LoginPage';
import SignupPage from '../pages/SignupPage';
import TaskListPage from '../pages/TaskListPage';
import TaskDetailPage from '../pages/TaskDetailPage';
import AddTaskPage from '../pages/AddTaskPage';
import EditTaskPage from '../pages/EditTaskPage';
import MainLayout from '../layouts/MainLayout';
import AuthLayout from '../layouts/AuthLayout';

// A private route component
const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth(); // Use your custom auth hook
  if (loading) {
    return <div>Loading authentication...</div>; // Or a proper spinner
  }
  // FIX: Wrap children in a React.Fragment to ensure a React.ReactElement is returned
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

// Component to handle deep link parsing for TaskDetail
const DeepLinkTaskHandler: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { isAuthenticated, loading } = useAuth(); // Use useAuth hook

  useEffect(() => {
    if (loading) return; // Wait for auth state to be known

    if (id) {
      if (isAuthenticated) {
        // User is authenticated, proceed to task detail
        navigate(`/tasks/${id}`, { replace: true }); // Replace current deep link route
      } else {
        // User is not authenticated, redirect to login, then to task detail after login
        navigate(`/login?redirectTo=/tasks/${id}`, { replace: true });
      }
    } else {
      // If no ID is present, maybe redirect to task list or home
      navigate('/tasks', { replace: true });
    }
  }, [id, isAuthenticated, loading, navigate, dispatch]);

  // Optionally render a loading state while deciding
  return <div>Handling deep link...</div>;
};


const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Layout Routes */}
        <Route path="/" element={<AuthLayout />}>
          <Route index element={<Navigate to="/tasks" />} /> {/* Default route */}
          <Route path="login" element={<LoginPage />} />
          <Route path="signup" element={<SignupPage />} />
        </Route>

        {/* Main App Layout Routes (Protected) */}
        <Route path="/" element={<PrivateRoute><MainLayout /></PrivateRoute>}>
          <Route path="tasks" element={<TaskListPage />} />
          <Route path="tasks/:id" element={<TaskDetailPage />} />
          <Route path="tasks/add" element={<AddTaskPage />} />
          <Route path="tasks/edit/:id" element={<EditTaskPage />} />
        </Route>

        {/* Deep Linking Routes (handled by DeepLinkTaskHandler) */}
        <Route path="/task/:id" element={<DeepLinkTaskHandler />} /> {/* Web Deep Link */}
        {/* For custom scheme (mytaskapp://task/:id), browser usually handles it or OS */}

        {/* Catch-all for 404 - Redirect to tasks if authenticated, else login */}
        <Route path="*" element={<Navigate to="/tasks" />} /> {/* Or a proper 404 page */}
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
