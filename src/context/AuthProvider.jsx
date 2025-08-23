import React, { createContext, useEffect, useState } from "react";
import { getLocatStorage, setLocatStorage } from "../utils/LocalStorage";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {

  const [UserData, setUserData] = useState(null);

  useEffect(() => {
    setLocatStorage()
    const { employees, admin } = getLocatStorage();
    setUserData({ employees, admin });
  }, []);



  return (
    <>
      <div>
        <AuthContext.Provider value={[UserData, setUserData]}>
            {children}
        </AuthContext.Provider>
      </div>
    </>
  );
};

export default AuthProvider;
