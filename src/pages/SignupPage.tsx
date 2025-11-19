// // src/pages/SignupPage.tsx
// import React, { useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { AppDispatch, RootState } from '../config/store';
// import { registerUser, clearError } from '../features/auth/authSlice';
// import { Link, useNavigate } from 'react-router-dom';

// const SignupPage: React.FC = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const dispatch = useDispatch<AppDispatch>();
//   const { loading, error, isAuthenticated } = useSelector((state: RootState) => state.auth);
//   const navigate = useNavigate();

//   useEffect(() => {
//     // If already authenticated, redirect to tasks
//     if (isAuthenticated) {
//       navigate('/tasks', { replace: true });
//     }
//   }, [isAuthenticated, navigate]);

//   useEffect(() => {
//     // Clear error when component mounts or email/password changes
//     dispatch(clearError());
//   }, [email, password, dispatch]);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     dispatch(registerUser({ email, password }));
//   };

//   return (
//     <div style={{ maxWidth: '400px', margin: 'auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', backgroundColor: '#fff' }}>
//       <h2>Sign Up</h2>
//       <form onSubmit={handleSubmit}>
//         <div style={{ marginBottom: '15px' }}>
//           <label htmlFor="email" style={{ display: 'block', marginBottom: '5px' }}>Email:</label>
//           <input
//             type="email"
//             id="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//             style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
//           />
//         </div>
//         <div style={{ marginBottom: '15px' }}>
//           <label htmlFor="password" style={{ display: 'block', marginBottom: '5px' }}>Password:</label>
//           <input
//             type="password"
//             id="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
//           />
//         </div>
//         <button type="submit" disabled={loading} style={{ width: '100%', padding: '10px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
//           {loading ? 'Signing up...' : 'Sign Up'}
//         </button>
//         {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
//       </form>
//       <p style={{ marginTop: '15px', textAlign: 'center' }}>
//         Already have an account? <Link to="/login">Login</Link>
//       </p>
//     </div>
//   );
// };

// export default SignupPage;


// src/pages/SignupPage.tsx
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../config/store';
import { registerUser, clearError } from '../features/auth/authSlice';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify'; // <-- इसे इम्पोर्ट करें

const SignupPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    // यदि पहले से प्रमाणीकृत है, तो कार्य पर रीडायरेक्ट करें
    // registerUser thunk स्वतः लॉग इन भी करता है
    if (isAuthenticated) {
      toast.success('Registration successful! Redirecting to tasks...'); // success toast
      navigate('/tasks', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    // त्रुटि को clear करें जब कंपोनेंट माउंट होता है या इनपुट बदलते हैं
    dispatch(clearError());
  }, [email, password, dispatch]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await dispatch(registerUser({ email, password })).unwrap();
      // Success toast will be shown by useEffect after authentication state updates
    } catch (err: any) {
      // त्रुटि को toast में दिखाएँ
      toast.error(err || 'Registration failed. Please try again.');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: 'auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', backgroundColor: '#fff' }}>
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="email" style={{ display: 'block', marginBottom: '5px' }}>Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email" // <-- autocomplete जोड़ें
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="password" style={{ display: 'block', marginBottom: '5px' }}>Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="new-password" // <-- autocomplete जोड़ें
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>
        <button type="submit" disabled={loading} style={{ width: '100%', padding: '10px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          {loading ? 'Signing up...' : 'Sign Up'}
        </button>
        {/* अब error <p> टैग की आवश्यकता नहीं है, टोस्ट इसका ध्यान रखेगा */}
        {/* {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>} */}
      </form>
      <p style={{ marginTop: '15px', textAlign: 'center' }}>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
};

export default SignupPage;
