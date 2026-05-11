import { Navigate } from "react-router-dom";
import keycloak from "../auth/keycloak";

export default function ProtectedRoute({ children }) {
  const isAuthenticated = keycloak.authenticated;

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
}