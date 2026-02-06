import { createContext } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
 
  const isAuthenticated = () => localStorage.getItem("user") !== null;
  
 
  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, logout }}>
      {children}
    </AuthContext.Provider>
  );
}