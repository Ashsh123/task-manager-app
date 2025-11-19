// src/hooks/useAuth.ts
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../config/store';
import authService from '../features/auth/authService';
import { setUser } from '../features/auth/authSlice';

const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, isAuthenticated, loading } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    // Listen for Firebase auth state changes
    const unsubscribe = authService.listenToAuthChanges((firebaseUser) => {
      dispatch(setUser(firebaseUser));
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, [dispatch]);

  return { user, isAuthenticated, loading };
};

export default useAuth;
