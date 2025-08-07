import React, { createContext, useReducer, useEffect } from 'react';
import AuthReducer from './authReducer';
import { AUTH_SUCCESS, AUTH_ERROR, LOGOUT, CLEAR_ERRORS } from '../types';

export const AuthContext = createContext();

const AuthState = ({ children }) => {
  const [state, dispatch] = useReducer(AuthReducer, {
    token: localStorage.getItem('token'),
    isAuthenticated: false,
    user: null,
    error: null
  });

  useEffect(() => {
    if (localStorage.getItem('token')) {
      dispatch({ type: AUTH_SUCCESS, payload: localStorage.getItem('token') });
    }
  }, []);

  const authSuccess = token => {
    dispatch({ type: AUTH_SUCCESS, payload: token });
  };

  const authError = error => {
    dispatch({ type: AUTH_ERROR, payload: error });
  };

  const logout = () => {
    dispatch({ type: LOGOUT });
  };

  const clearErrors = () => {
    dispatch({ type: CLEAR_ERRORS });
  };

  return (
    <AuthContext.Provider value={{
      token: state.token,
      isAuthenticated: state.isAuthenticated,
      user: state.user,
      error: state.error,
      authSuccess,
      authError,
      logout,
      clearErrors
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthState;
