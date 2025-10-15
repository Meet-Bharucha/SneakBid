// 'use client'
// import { createContext, useState } from "react";
// import api from "../services/api";
// import React from "react";

// export const AuthContext = createContext(null);

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(() => {
//     if (typeof window !== "undefined") {
//       const stored = localStorage.getItem("user");
//       return stored ? JSON.parse(stored) : null;
//     }
//     return null;
//   });
//   const [loading, setLoading] = useState(false);

//   const login = async (emailOrUsername, password) => {
//     setLoading(true);
//     try {
//       const { data } = await api.post("/auth/login", { emailOrUsername, password });
//       if (data?.token && data?.user) {
//         localStorage.setItem("token", data.token);
//         localStorage.setItem("user", JSON.stringify(data.user));
//         setUser(data.user);
//       }
//       return data.user;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const register = async (payload) => {
//     setLoading(true);
//     try {
//       const { data } = await api.post("/auth/register", payload);
//       return data;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const verifyOtp = async ({ email, otp }) => {
//     setLoading(true);
//     try {
//       const { data } = await api.post("/auth/verify-otp", { email, otp });
//       if (data?.token && data?.user) {
//         localStorage.setItem("token", data.token);
//         localStorage.setItem("user", JSON.stringify(data.user));
//         setUser(data.user);
//       }
//       return data;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const resendOtp = async (email) => {
//     setLoading(true);
//     try {
//       const { data } = await api.post("/auth/resend-otp", { email });
//       return data;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const logout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     setUser(null);
//   };

//   return (
//     <AuthContext.Provider value={{ user, loading, login, register, verifyOtp, resendOtp, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };
'use client'

import React, { createContext, useState, useEffect, useCallback } from "react";
import api from "../services/api";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // Loading during initial auth check

  // --- Helper: Set user & token ---
  const setAuth = useCallback((userData, token, storage = "session") => {
    setUser(userData);

    if (storage === "session") {
      sessionStorage.setItem("user", JSON.stringify(userData));
      sessionStorage.setItem("token", token);
    } else {
      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("token", token);
    }

    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }, []);

  // --- Helper: Remove auth ---
  const clearAuth = useCallback(() => {
    setUser(null);
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    delete api.defaults.headers.common["Authorization"];
  }, []);

  // --- Initialize auth from storage ---
  useEffect(() => {
    const storedUser = sessionStorage.getItem("user") || localStorage.getItem("user");
    const storedToken = sessionStorage.getItem("token") || localStorage.getItem("token");

    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      api.defaults.headers.common["Authorization"] = `Bearer ${storedToken}`;
    }

    setLoading(false);
  }, []);

  // --- Sync across tabs ---
  useEffect(() => {
    const syncAuth = (e) => {
      if (e.key === "user" || e.key === "token") {
        const newUser = sessionStorage.getItem("user") || localStorage.getItem("user");
        const newToken = sessionStorage.getItem("token") || localStorage.getItem("token");

        if (newUser && newToken) {
          setUser(JSON.parse(newUser));
          api.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;
        } else {
          clearAuth();
        }
      }
    };

    window.addEventListener("storage", syncAuth);
    return () => window.removeEventListener("storage", syncAuth);
  }, [clearAuth]);

  // --- Login ---
  const login = async (emailOrUsername, password) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", { emailOrUsername, password });
      if (data?.token && data?.user) {
        setAuth(data.user, data.token, "session");
      }
      return data.user;
    } finally {
      setLoading(false);
    }
  };

  // --- Register ---
  const register = async (payload) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", payload);
      return data;
    } finally {
      setLoading(false);
    }
  };

  // --- Verify OTP ---
  const verifyOtp = async ({ email, otp }) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/verify-otp", { email, otp });
      if (data?.token && data?.user) {
        setAuth(data.user, data.token, "session");
      }
      return data;
    } finally {
      setLoading(false);
    }
  };

  // --- Resend OTP ---
  const resendOtp = async (email) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/resend-otp", { email });
      return data;
    } finally {
      setLoading(false);
    }
  };

  // --- Logout ---
  const logout = () => {
    clearAuth();
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, verifyOtp, resendOtp, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
