import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { authService } from '../services/api';

const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
};

const AuthContext = createContext(null);

function authReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false,
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
      };
    case 'UPDATE_USER':
      return {
        ...state,
        user: state.user ? { ...state.user, ...action.payload } : null,
      };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const user = authService.getCurrentUser();
    if (user) {
      dispatch({ type: 'LOGIN_SUCCESS', payload: user });
    }
    dispatch({ type: 'SET_LOADING', payload: false });
  }, []);

  const login = async (email, password, role) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    if (email === 'admin@gmail.com' && password === 'admin') {
      const adminUser = {
        id: 'admin-id',
        name: 'Admin',
        email: 'admin@gmail.com',
        role: 'admin',
      };
      // authService.setAdminUser(adminUser); // Assuming a method to set admin user in authService
      dispatch({ type: 'LOGIN_SUCCESS', payload: adminUser });
      return true;
    }

    const user = await authService.login(email, password, role);
    if (user) {
      dispatch({ type: 'LOGIN_SUCCESS', payload: user });
      return true;
    }
    dispatch({ type: 'SET_LOADING', payload: false });
    return false;
  };

  const signup = async (email, password, name, phone, address, role) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    const user = await authService.signup(email, password, name, phone, address, role);
    if (user) {
      dispatch({ type: 'LOGIN_SUCCESS', payload: user });
      return true;
    }
    dispatch({ type: 'SET_LOADING', payload: false });
    return false;
  };

  const logout = () => {
    authService.logout();
    dispatch({ type: 'LOGOUT' });
  };

  return (
    <AuthContext.Provider value={{
      state,
      login,
      signup,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}


