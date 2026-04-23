import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';
import axios from 'axios';
const AuthContext = createContext(null);


export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // True while we check for existing session

  // On mount: if a token exists in localStorage, fetch the user profile
  useEffect(() => {
    const token = localStorage.getItem('pfm_token');
    if (token) {
      fetchUser();
    } else {
      setLoading(false);
    }
  }, []);

 const fetchUser = async () => {
  try {
    const { data } = await api.get('/api/auth/me');
    setUser(data.user);
  } catch (err) {
    console.log("Fetch user error:", err.response?.status);

    // ✅ ONLY logout if token is invalid
    if (err.response?.status === 401) {
      localStorage.removeItem('pfm_token');
      setUser(null);
    }
  } finally {
    setLoading(false);
  }
};

  const login = async (email, password) => {
    const { data } = await api.post('/api/auth/login', { email, password });
    localStorage.setItem('pfm_token', data.token);
    setUser(data.user);
    return data;
  };

  // plain axios, not your custom `api`

const register = async (name, email, password) => {
  const res = await axios.post('http://localhost:5000/api/auth/register', {
    name, email, password
  });
  return res.data;
};

  const logout = () => {
    localStorage.removeItem('pfm_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for easy access
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
};
