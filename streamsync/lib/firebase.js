"use client";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth , GoogleAuthProvider} from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCu2ZtoFU2FlgipDHpQ8TWEW4wls4dSPWY",
  authDomain: "streamsync-c96ab.firebaseapp.com",
  projectId: "streamsync-c96ab",
  storageBucket: "streamsync-c96ab.firebasestorage.app",
  messagingSenderId: "328500585913",
  appId: "1:328500585913:web:67dbd3607029db5e120268",
  measurementId: "G-6ZKYC0E53Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

 export const auth = getAuth(app);
export const googleprovider = new GoogleAuthProvider();
export {auth, googleprovider};
