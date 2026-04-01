// Import necessary React hooks and context API
import { createContext, useContext, useEffect, useState } from "react";
import axiosClient, { attachTokenInterceptors } from "../api/axiosClient";

// Create a new context for authentication
const AuthContext = createContext();

// This component provides the AuthContext to its children
export const AuthProvider = ({ children }) => {
  const [authData, setAuthData] = useState(() => {
    try {
      const token = localStorage.getItem("token");
      const user = localStorage.getItem("user");

      if (!token || !user || user === "undefined") return null;

      return {
        token,
        user: JSON.parse(user),
      };
    } catch {
      return null;
    }
  });

  const login = ({ token, user }) => {
    if (!token || !user) return;

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    setAuthData({ token, user });
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setAuthData(null);
  };

  useEffect(() => {
    attachTokenInterceptors(
      () => localStorage.getItem("token"),
      logout
    );
  }, []);

  return (
    <AuthContext.Provider value={{ authData, setAuthData: login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};


// Custom hook to easily access AuthContext in components
export const useAuth = () => useContext(AuthContext);
