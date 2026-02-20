import { useState, useEffect } from "react";
import {
  onAuthStateChanged,
  signOut as firebaseSignOut,
  GoogleAuthProvider,
  signInWithPopup,
  type User,
} from "firebase/auth";
import { auth } from "../services/firebase";

export type AuthUser = User | null;

// Web version — uses Firebase signInWithPopup, no OAuth client IDs needed
export function useAuth() {
  const [user, setUser] = useState<AuthUser>(null);
  const [loading, setLoading] = useState(true);
  const [signingIn, setSigningIn] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  async function signInWithGoogle(): Promise<void> {
    setSigningIn(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } finally {
      setSigningIn(false);
    }
  }

  async function signOut(): Promise<void> {
    await firebaseSignOut(auth);
  }

  return { user, loading, signingIn, request: true, signInWithGoogle, signOut };
}
