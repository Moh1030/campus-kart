import { createContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";

import {
  auth,
  login,
  signup,
  logout,
  googleLogin,
  resetPassword,
} from "../services/authService";

import { createUserDocument } from "../services/userService";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const handleSignup = async (name, email, password) => {
    const user = await signup(name, email, password);

    await createUserDocument(user);

    return user;
  };

  const value = {
    user,
    loading,

    login,
    signup: handleSignup,
    logout,
    googleLogin,
    resetPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
