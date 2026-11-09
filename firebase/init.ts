// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAeK8Dtu58HsCn4aLDtC23Hj03fWRItykM",
  authDomain: "advanced-internship-e9fa4.firebaseapp.com",
  projectId: "advanced-internship-e9fa4",
  storageBucket: "advanced-internship-e9fa4.firebasestorage.app",
  messagingSenderId: "320754971097",
  appId: "1:320754971097:web:1b3f65a98163f2a203e9c8",
  measurementId: "G-H7PCTRNP0F",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
