import React from "react";
import './Auth.css'
import { useContext,createContext,useState,useEffect } from "react";
import { toast, ToastContainer } from 'react-toastify';
import api from "../api/axios";

const AuthContext=createContext();



export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);


  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  
  const login = async (email, password) => {
  try {
    const res = await api.post("/login", { email, password });

   const { user, token } = res.data || {};

if (!user || !token) {
  throw new Error("Invalid server response");
}

    // store user + token
    setUser(user);
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    localStorage.setItem("token", token);

    toast.success("Login successful");

    return true; // important for redirect
  } catch (error) {
    toast.error(error.response?.data?.message || "Invalid credentials");
    return false;
  }
};

  
  const logout = async () => {
  try {
    await api.post("/logout"); // optional (depends on backend)

    setUser(null);
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("token");

    toast.info("Logged out successfully!");
  } catch (error) {
    toast.error("Logout failed");
  }
};

  return (
    <>
    
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />

      <AuthContext.Provider value={{ user, login, logout }}>
        {children}
      </AuthContext.Provider>
    </>
  );
};


export const useAuth = () => useContext(AuthContext);