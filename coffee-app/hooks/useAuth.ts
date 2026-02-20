import { useState, useEffect } from "react";
import {
  onAuthStateChanged,
  signOut as firebaseSignOut,
  GoogleAuthProvider,
  signInWithCredential,
  type User,
} from "firebase/auth";
import * as WebBrowser from "expo-web-browser";
import * as Google from "expo-auth-session/providers/google";
import { auth } from "../services/firebase";

WebBrowser.maybeCompleteAuthSession();

export type AuthUser = User | null;

// Native version — uses expo-auth-session to get a Google token,
// then passes it to Firebase. Requires Google OAuth client IDs in .env.local
export function useAuth() {
  const [user, setUser] = useState<AuthUser>(null);
  const [loading, setLoading] = useState(true);
  const [signingIn, setSigningIn] = useState(false);

  const [request, response, promptAsync] = Google.useAuthRequest({
    webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
    androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID,
    iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (response?.type === "success") {
      const { id_token } = response.params;
      const credential = GoogleAuthProvider.credential(id_token);
      signInWithCredential(auth, credential).finally(() => setSigningIn(false));
    } else if (response?.type === "error" || response?.type === "cancel") {
      setSigningIn(false);
    }
  }, [response]);

  async function signInWithGoogle(): Promise<void> {
    setSigningIn(true);
    await promptAsync();
  }

  async function signOut(): Promise<void> {
    await firebaseSignOut(auth);
  }

  return { user, loading, signingIn, request, signInWithGoogle, signOut };
}
