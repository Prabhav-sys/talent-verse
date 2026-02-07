import React from 'react';
import { Navigate } from 'react-router-dom';

const Login = () => {
  // Redirect to home since we now use unified auth modal
  return <Navigate to="/" replace />;
};

export default Login;