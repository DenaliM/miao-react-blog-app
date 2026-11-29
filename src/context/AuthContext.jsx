import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("blog-user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  function login(username, password) {
    const cleanUsername = username.trim();

    if (!cleanUsername || !password.trim()) {
      return { success: false, message: "Please enter both a username and password."};
    }
  
    const loggedInUser = { username: cleanUsername };

    setUser(loggedInUser);

    localStorage.setItem("blog-user", JSON.stringify(loggedInUser));

    return { success: true };
  }

  function logout() {
    setUser(null);

    localStorage.removeItem("blog-user");
  }

  return (<AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>);
}

export function useAuth() {
  return useContext(AuthContext);
}