

"use client";

import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import { useState, useEffect, createContext, useContext } from "react";
import { auth, googleprovider, provider } from "./firebase";
import axiosInstance from "./axiosinstance";

const UserContext = createContext();

export const UserProvider = ({ children }) => {

  const [user, setUser] = useState(() => {
    return localStorage.getItem("user")
      ? JSON.parse(localStorage.getItem("user"))
      : null;
  });

  const login = (userdata) => {
    setUser(userdata);
    localStorage.setItem("user", JSON.stringify(userdata));
  };

  const logout = async () => {
    setUser(null);
    localStorage.removeItem("user");
    await signOut(auth);
  };

  const handlegooglesignin = async () => {
    try {
        const result = await signInWithPopup(auth, googleprovider);
      // const result = await signInWithPopup(auth, provider);
      const firebaseUser = result.user;

      const payload = {
        email: firebaseUser.email,
        name: firebaseUser.displayName,
        image: firebaseUser.photoURL || "https://i.pravatar.cc/150?img=3",
       
      };

      const response = await axiosInstance.post("/user/login", payload);
      login(response.data.result);

    } catch (error) {
      console.error("Google Sign-In Error:", error);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {

      if (firebaseUser) {
        try {

          const payload = {
            email: firebaseUser.email,
            name: firebaseUser.displayName,
            image: firebaseUser.photoURL || "https://i.pravatar.cc/150?img=3",
            password: "google-auth"
          };
           
          const response = await axiosInstance.post("/user/login", payload);
          login(response.data.result);

        } catch (error) {
          console.error(error);
          logout();
        }
      }

  });

    return () => unsubscribe();
  }, []);

  return (
    <UserContext.Provider value={{ user, handlegooglesignin, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  return useContext(UserContext);
};
