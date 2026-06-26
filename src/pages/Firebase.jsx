// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCUsl6fb5dj1srqQiiaFc6DhjNeBfh2exM",
  authDomain: "auth-13-c4887.firebaseapp.com",
  projectId: "auth-13-c4887",
  storageBucket: "auth-13-c4887.firebasestorage.app",
  messagingSenderId: "249719166662",
  appId: "1:249719166662:web:8a375782c9e456c10ce9c7",
  measurementId: "G-NHBL9CQTL2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;