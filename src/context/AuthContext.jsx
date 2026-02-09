import { createContext, useContext, useState } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [userId, setUserId] = useState(localStorage.getItem('userId') || null);

  // src/context/AuthContext.jsx
const login = async (email, password) => {
  try {
    const res = await axios.post('/api/auth/login', { email, password });
    const token = res.data.token; // "eyJhbGciOiJIUzM4NCJ9..."

    console.log('Received JWT token:', token);

    localStorage.setItem('accessToken', token); // ← correct key
    setUserId(token);

    return token;
  } catch (err) {
    throw err.response?.data?.message || 'Login failed';
  }
};

const register = async (data) => {
  try {
    await axios.post('/api/users', data);
    await login(data.email, data.password);
  } catch (err) {
    throw err.response?.data?.message || 'Registration failed';
  }
};

const logout = () => {
  localStorage.removeItem('accessToken');
  setUserId(null);
};

  return (
    <AuthContext.Provider value={{ userId, login, register, logout, isAuthenticated: !!userId }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
};

export { AuthContext };