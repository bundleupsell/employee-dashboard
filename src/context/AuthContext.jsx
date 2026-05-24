import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token') || null);

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem('user')) || null
  );

  const login = (userData) => {
    const fakeToken = 'employee-dashboard-token';

    localStorage.setItem('token', fakeToken);

    localStorage.setItem('user', JSON.stringify(userData));

    setToken(fakeToken);

    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('token');

    localStorage.removeItem('user');

    setToken(null);

    setUser(null);
  };

  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        login,
        logout,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
