import { createContext, useContext, useState, useEffect } from "react";
import keycloak from "../auth/keycloak";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    if (keycloak.authenticated) {
      setToken(keycloak.token);
      setUser(keycloak.tokenParsed);
    }
  }, []);
  useEffect(() => {
  const interval = setInterval(() => {
    keycloak.updateToken(70).then((refreshed) => {
      if (refreshed) {
        setToken(keycloak.token);
      }
    });
  }, 60000);

  return () => clearInterval(interval);
}, []);
  return (
    <AuthContext.Provider value={{ user, setUser, token, setToken }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);