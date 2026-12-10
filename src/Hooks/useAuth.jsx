// src/Hooks/useAuth.jsx

import { useState } from "react";


export function useAuth() {

  const [user, setUser] = useState(null);


  // =====================================================
  // LOGIN
  // =====================================================

  const login = (userData) => {

    setUser(userData);

  };


  // =====================================================
  // LOGOUT
  // =====================================================

  const logout = () => {

    setUser(null);

  };


  return {
    user,
    login,
    logout
  };

}