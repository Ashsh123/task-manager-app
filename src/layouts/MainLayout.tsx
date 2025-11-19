// src/layouts/MainLayout.tsx
import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState, persistor } from '../config/store'; // <-- persistor को इम्पोर्ट करें
import { logoutUser } from '../features/auth/authSlice';
import { clearTasks } from '../features/tasks/tasksSlice'; // <-- tasks slice से clearTasks action इम्पोर्ट करें

const MainLayout: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.auth.user);
  const { loading: authLoading } = useSelector((state: RootState) => state.auth);

  const handleLogout = async () => {
    // 1. Firebase से साइन आउट करें
    await dispatch(logoutUser());
    // 2. Redux Persist से सभी परसिस्टेड स्टेट को हटा दें
    await persistor.purge();
    // 3. Redux store की tasks स्टेट को भी क्लियर करें (persistor.purge() auth के लिए काफी है,
    //    लेकिन tasks के लिए यदि आप explicit करना चाहते हैं)
    dispatch(clearTasks());
    // 4. लॉगिन पेज पर नेविगेट करें
    navigate('/login');
  };

  if (authLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', fontSize: '1.2rem' }}>
        Loading user data...
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <header style={{
        background: '#007bff', // Primary blue color
        color: 'white',
        padding: '1rem 2rem', // More padding
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)' // Add shadow to header
      }}>
        <h1 style={{ margin: 0, fontSize: '1.8rem' }}>
          <button
            onClick={() => navigate('/tasks')}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              fontSize: 'inherit',
              padding: 0 // Remove default button padding
            }}
          >
            Task Manager
          </button>
        </h1>
        <nav style={{ display: 'flex', alignItems: 'center' }}>
          {user && <span style={{ marginRight: '1.5rem', fontSize: '1.1rem' }}>Hello, {user.email}</span>}
          <button
            onClick={() => navigate('/tasks')}
            style={{
              marginLeft: '1rem',
              background: 'none',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              fontSize: '1rem',
              padding: '0.5rem 1rem', // Add padding for better click area
              borderRadius: '4px',
              transition: 'background-color 0.3s ease'
            }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)')}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
          >
            My Tasks
          </button>
          <button
            onClick={handleLogout}
            style={{
              marginLeft: '1.5rem',
              background: 'white',
              border: 'none',
              padding: '0.6rem 1.2rem',
              borderRadius: '4px',
              cursor: 'pointer',
              color: '#007bff',
              fontWeight: 'bold',
              fontSize: '1rem',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)', // Button shadow
              transition: 'background-color 0.3s ease'
            }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#e0e0e0')}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = 'white')}
          >
            Logout
          </button>
        </nav>
      </header>
      <main style={{
        flexGrow: 1, // Takes up remaining vertical space
        padding: '2rem',
        background: '#e9ecef', // Light grey background for content
        overflowY: 'auto' // Allow scrolling if content is tall
      }}>
        {/* Outlet renders the matched child route component (e.g., TaskListPage) */}
        <Outlet />
      </main>
      <footer style={{
        background: '#343a40', // Darker grey footer
        color: 'white',
        padding: '1rem',
        textAlign: 'center',
        fontSize: '0.9rem'
      }}>
        © {new Date().getFullYear()} Task Manager. All rights reserved.
      </footer>
    </div>
  );
};

export default MainLayout;
