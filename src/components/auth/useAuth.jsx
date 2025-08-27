import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

  const [loggedInUser, setLoggedInUser] = useState(() => {
    const savedUser = sessionStorage.getItem("loggedInUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    if (loggedInUser) {
      sessionStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));
    } else {
      sessionStorage.removeItem("loggedInUser");
    }
  }, [loggedInUser]);

  const login = (user) => setLoggedInUser(user);
  const logout = () => setLoggedInUser(null);

  return (
    <AuthContext.Provider value={{ loggedInUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);