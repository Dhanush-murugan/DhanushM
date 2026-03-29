import { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "../firebase/config";

const AuthContext = createContext(null);

function formatUser(firebaseUser) {
  if (!firebaseUser) {
    return null;
  }

  return {
    uid: firebaseUser.uid,
    email: firebaseUser.email,
    displayName: firebaseUser.displayName,
    photoURL: firebaseUser.photoURL,
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(formatUser(nextUser));
      setAuthLoading(false);
    });

    return unsubscribe;
  }, []);

  async function loginWithEmail({ email, password }) {
    const result = await signInWithEmailAndPassword(auth, email, password);
    const nextUser = formatUser(result.user);
    setUser(nextUser);
    return nextUser;
  }

  async function signupWithEmail({ name, email, password }) {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const trimmedName = name.trim();

    if (trimmedName) {
      await updateProfile(result.user, {
        displayName: trimmedName,
      });
    }

    const nextUser = {
      uid: result.user.uid,
      email: result.user.email,
      displayName: trimmedName || result.user.displayName,
      photoURL: result.user.photoURL,
    };

    setUser(nextUser);
    return nextUser;
  }

  async function logout() {
    await signOut(auth);
  }

  const firstName =
    user?.displayName?.split(" ")[0] ||
    user?.email?.split("@")[0] ||
    "Guest";

  return (
    <AuthContext.Provider
      value={{
        user,
        authLoading,
        firstName,
        loginWithEmail,
        signupWithEmail,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
