import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('food_auth_token') || null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  useEffect(() => {
    const loadProfile = async () => {
      if (token) {
        try {
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          const res = await axios.get('http://localhost:8080/api/auth/profile');
          setUser(res.data);
        } catch (err) {
          console.error("Failed to load user profile", err);
          logout();
        }
      }
      setLoading(false);
    };
    loadProfile();
  }, [token]);

  const login = async (email, password) => {
    try {
      const res = await axios.post('http://localhost:8080/api/auth/login', { email, password });
      const { token: jwt, role, name, userId } = res.data;
      
      localStorage.setItem('food_auth_token', jwt);
      axios.defaults.headers.common['Authorization'] = `Bearer ${jwt}`;
      setToken(jwt);
      setUser({ id: userId, name, email, role });
      showToast(`Welcome back, ${name}!`, 'success');
      return { success: true, role };
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Login failed. Please check your credentials.';
      showToast(errMsg, 'error');
      return { success: false, error: errMsg };
    }
  };

  const register = async (name, email, password, phone, address, role = 'USER') => {
    try {
      const res = await axios.post('http://localhost:8080/api/auth/register', {
        name,
        email,
        password,
        phone,
        address,
        role
      });
      const { token: jwt, name: userName, userId, role: userRole } = res.data;
      
      localStorage.setItem('food_auth_token', jwt);
      axios.defaults.headers.common['Authorization'] = `Bearer ${jwt}`;
      setToken(jwt);
      setUser({ id: userId, name: userName, email, role: userRole });
      showToast(`Welcome to Foodies, ${userName}!`, 'success');
      return { success: true, role: userRole };
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Registration failed.';
      showToast(errMsg, 'error');
      return { success: false, error: errMsg };
    }
  };

  const logout = () => {
    localStorage.removeItem('food_auth_token');
    delete axios.defaults.headers.common['Authorization'];
    setToken(null);
    setUser(null);
    showToast('Logged out successfully.', 'info');
  };

  const updateProfileAddress = (newAddress, newPhone) => {
    if (user) {
      setUser({ ...user, address: newAddress, phone: newPhone });
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      isAuthenticated: !!user,
      isAdmin: user?.role === 'ADMIN',
      loading,
      login,
      register,
      logout,
      toast,
      showToast,
      updateProfileAddress
    }}>
      {children}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 animate-fade-in">
          <div className={`px-4 py-3 rounded-lg shadow-xl text-white font-medium flex items-center gap-2 ${
            toast.type === 'success' ? 'bg-emerald-600' :
            toast.type === 'error' ? 'bg-rose-600' : 'bg-blue-600'
          }`}>
            <span>{toast.message}</span>
            <button onClick={() => setToast(null)} className="ml-3 hover:text-gray-200 text-sm font-bold">×</button>
          </div>
        </div>
      )}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
