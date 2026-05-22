import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, db } from '../firebase/config';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { loginUser, logoutUser, registerUser } from '../firebase/authService';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
        const userData = userDoc.data();
        const fullUser = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          name: firebaseUser.displayName,
          ...userData
        };
        setUser(fullUser);
        setUserRole(userData?.role || 'customer');
      } else {
        setUser(null);
        setUserRole(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const login = async (email, password) => {
    const result = await loginUser(email, password);
    if (result.success) {
      toast.success('Welcome back!');
      return true;
    } else {
      toast.error(result.error);
      return false;
    }
  };

  const register = async (email, password, name, role) => {
    const result = await registerUser(email, password, name, role);
    if (result.success) {
      toast.success('Account created successfully!');
      return true;
    } else {
      toast.error(result.error);
      return false;
    }
  };

  const logout = async () => {
    await logoutUser();
    toast.success('Logged out successfully');
  };

  const value = {
    user,
    userRole,
    login,
    register,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};