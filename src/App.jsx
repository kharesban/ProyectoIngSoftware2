// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, AuthContext } from "./Context/MyContext";
import { useContext } from "react";
import Login from "./Paginas/Login";
import CasoAcademia from "./Caso/CasoAcademia";
import {Link} from "react-router-dom";
import Dashboard from "./Paginas/dashboard";
import { PrivateRoute } from "./Rutas/PrivateRoute";
import "./Styles/App.css";

function AppRoutes() {
  const { user } = useContext(AuthContext);

  return (
    <Routes>
      <Route path="/caso" element={<Navigate to="/dashboard" replace />} />
      <Route path="/recuerdos" element={<PrivateRoute><><nav style={{background:"#111119",padding:12}}><Link style={{color:"#ffe636"}} to="/dashboard">Volver al juicio</Link></nav><Dashboard /></></PrivateRoute>} />
      <Route 
        path="/login" 
        element={user ? <Navigate to="/dashboard" replace /> : <Login />} 
      />
      <Route 
        path="/dashboard" 
        element={
          <PrivateRoute>
            <CasoAcademia />
          </PrivateRoute>
        } 
      />
      <Route 
        path="/" 
        element={user ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />} 
      />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;