import { createContext, useState, useEffect } from "react";
import { getUsers, saveUsers } from "../utils/auth";

const AuthContext = createContext();

const AuthContextWrappper = ({ children }) => {
  const [isLoggedIn, setLoggedIn] = useState(() => {
    const stored = localStorage.getItem("isLoggedIn");
    return stored ? JSON.parse(stored) : false;
  });

  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  // sync login state
  useEffect(() => {
    localStorage.setItem("isLoggedIn", JSON.stringify(isLoggedIn));
  }, [isLoggedIn]);

  // sync user data
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  const login = ({ name, email, image }) => {
    setUser({ name, email, image });
    setLoggedIn(true);
  };

  // Returns false if another account already uses the new email
  const updateUser = (changes) => {
    const users = getUsers();
    const taken = users.some(
      (u) => u.email === changes.email && u.email !== user.email,
    );
    if (taken) return false;

    saveUsers(
      users.map((u) => (u.email === user.email ? { ...u, ...changes } : u)),
    );
    setUser({ ...user, ...changes });
    return true;
  };

  const logout = () => {
    setUser(null);
    setLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout, updateUser, user }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContextWrappper;
export { AuthContext };
