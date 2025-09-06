import { createContext, useState } from "react";
import api from "../services/api";


export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  const login = async (email, password) => {
    const res = await api.post("login/", { email, password });
    setToken(res.data.access);
    localStorage.setItem("token", res.data.access);
  };

  const register = async (username, email, password) => {
    await api.post("register/", { username, email, password });
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
