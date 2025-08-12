import type { RootState } from '@/store';
import {
  loginFailure,
  loginStart,
  loginSuccess,
  logout,
} from '@/store/slices/authSlice';
import type { LoginCredentials, User } from '@/types';
import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export const useAuth = () => {
  const dispatch = useDispatch();
  const auth = useSelector((state: RootState) => state.auth);

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      try {
        dispatch(loginStart());

        // Simulate API call
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(credentials),
        });

        if (!response.ok) {
          throw new Error('Login failed');
        }

        const data = await response.json();

        dispatch(
          loginSuccess({
            user: data.user,
            token: data.token,
          })
        );

        // Store token in localStorage
        localStorage.setItem('token', data.token);

        return data;
      } catch (error) {
        dispatch(loginFailure());
        throw error;
      }
    },
    [dispatch]
  );

  const logoutUser = useCallback(() => {
    dispatch(logout());
    localStorage.removeItem('token');
  }, [dispatch]);

  const checkAuthStatus = useCallback(async () => {
    const token = localStorage.getItem('token');
    if (!token) return false;

    try {
      const response = await fetch('/api/auth/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Token invalid');
      }

      const user: User = await response.json();
      dispatch(loginSuccess({ user, token }));
      return true;
    } catch (error) {
      localStorage.removeItem('token');
      dispatch(logout());
      return false;
    }
  }, [dispatch]);

  return {
    ...auth,
    login,
    logout: logoutUser,
    checkAuthStatus,
  };
};
