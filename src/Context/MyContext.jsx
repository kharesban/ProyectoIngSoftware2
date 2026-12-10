// src/Context/MyContext.jsx

import {
  createContext,
  useContext
} from "react";

import { useAuth } from "../Hooks/useAuth";


export const AuthContext =
  createContext();


export function AuthProvider({
  children
}) {

  const auth = useAuth();


  return (

    <AuthContext.Provider
      value={auth}
    >

      {children}

    </AuthContext.Provider>

  );

}


export function useAuthContext() {

  const context =
    useContext(AuthContext);


  if (!context) {

    throw new Error(
      "useAuthContext debe usarse dentro de un AuthProvider"
    );

  }


  return context;

}