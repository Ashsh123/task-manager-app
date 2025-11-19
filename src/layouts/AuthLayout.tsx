// src/layouts/AuthLayout.tsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../config/store';
import { Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth'; // Ensure this hook exists and works as expected

const AuthLayout: React.FC = () => {
  const { isAuthenticated, loading } = useAuth(); // Custom hook to get auth state

  if (loading) {
    // Show a loading indicator while authentication status is being determined
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', fontSize: '1.2rem' }}>
        Loading authentication status...
      </div>
    );
  }

  // If the user is already authenticated, redirect them to the tasks page.
  // 'replace' prop ensures they can't go back to the login/signup page using browser back button.
  if (isAuthenticated) {
    return <Navigate to="/tasks" replace />;
  }

  // If not authenticated, render the children (Login/Signup page) within this layout.
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: '#f0f2f5', // Light grey background
      padding: '1rem' // Add some padding for smaller screens
    }}>
      <div style={{
        background: 'white',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)', // Subtle shadow
        maxWidth: '450px', // Max width for the auth box
        width: '100%' // Ensure it's responsive
      }}>
        {/* Outlet renders the matched child route component (e.g., LoginPage, SignupPage) */}
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
