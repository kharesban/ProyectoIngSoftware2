// src/Rutas/PrivateRoute.jsx
import { Navigate } from "react-router-dom";
import { useAuthContext } from "../Context/MyContext";

export function PrivateRoute({ children }) {
  const { user } = useAuthContext();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}