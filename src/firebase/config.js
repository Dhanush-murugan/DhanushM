import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAvYa23MUJJVelii4l2y8j84IWXdG5fE2g",
  authDomain: "dhanush-2af17.firebaseapp.com",
  projectId: "dhanush-2af17",
  storageBucket: "dhanush-2af17.firebasestorage.app",
  messagingSenderId: "715570988706",
  appId: "1:715570988706:web:44724da2d428785301f9fb",
  measurementId: "G-EB14XNQ684",
};

const app = initializeApp(firebaseConfig);

if (typeof window !== "undefined") {
  import("firebase/analytics")
    .then(async ({ getAnalytics, isSupported }) => {
      const supported = await isSupported();

      if (supported) {
        getAnalytics(app);
      }
    })
    .catch(() => null);
}

const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
