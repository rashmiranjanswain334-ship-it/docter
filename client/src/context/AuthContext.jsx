import { createContext, useContext, useEffect, useState } from "react";
import { loginApi, registerApi } from "../api/endpoints";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("medicare_user");
    const token = localStorage.getItem("medicare_token");
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const persistSession = ({ token, user }) => {
    localStorage.setItem("medicare_token", token);
    localStorage.setItem("medicare_user", JSON.stringify(user));
    setUser(user);
  };

  const login = async (credentials) => {
    const { data } = await loginApi(credentials);
    persistSession(data);
    return data.user;
  };

  const register = async (payload) => {
    const { data } = await registerApi(payload);
    persistSession(data);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem("medicare_token");
    localStorage.removeItem("medicare_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
