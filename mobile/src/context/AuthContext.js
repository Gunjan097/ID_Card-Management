import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { attachAuthInterceptors } from "../api/client";
import { loginSchool } from "../api/auth";
import { authStorage } from "../utils/storage";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState({
    token: null,
    user: null,
    loading: true,
  });

  useEffect(() => {
    attachAuthInterceptors({
      getToken: authStorage.getToken,
      onUnauthorized: async () => {
        await authStorage.clear();
        setAuthState({ token: null, user: null, loading: false });
      },
    });
  }, []);

  useEffect(() => {
    const restoreSession = async () => {
      const [token, user] = await Promise.all([authStorage.getToken(), authStorage.getUser()]);
      setAuthState({
        token,
        user,
        loading: false,
      });
    };

    restoreSession();
  }, []);

  const value = useMemo(
    () => ({
      ...authState,
      async signIn(credentials) {
        const response = await loginSchool(credentials);
        await Promise.all([
          authStorage.setToken(response.token),
          authStorage.setUser(response.user),
        ]);
        setAuthState({
          token: response.token,
          user: response.user,
          loading: false,
        });
      },
      async signOut() {
        await authStorage.clear();
        setAuthState({ token: null, user: null, loading: false });
      },
    }),
    [authState]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
