import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db, googleProvider, isFirebaseConfigured } from '../lib/firebase.js';

const AuthContext = createContext(null);

const assertFirebase = () => {
  if (!isFirebaseConfigured || !auth || !db) {
    throw new Error('Firebase is not configured. Add your Firebase values to a .env file and restart the server.');
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return undefined;
    }
    return onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setLoading(false);
    });
  }, []);

  const createProfile = async (firebaseUser, extra = {}) => {
    await setDoc(
      doc(db, 'users', firebaseUser.uid),
      {
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        displayName: firebaseUser.displayName || extra.displayName || 'HireReady Student',
        targetRole: extra.targetRole || 'Frontend Developer Intern',
        createdAt: serverTimestamp(),
      },
      { merge: true },
    );
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      isFirebaseConfigured,
      signup: async ({ email, password, displayName }) => {
        assertFirebase();
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        if (displayName) {
          await updateProfile(credential.user, { displayName });
        }
        await createProfile(credential.user, { displayName });
        return credential.user;
      },
      login: async ({ email, password }) => {
        assertFirebase();
        const credential = await signInWithEmailAndPassword(auth, email, password);
        return credential.user;
      },
      loginWithGoogle: async () => {
        assertFirebase();
        const credential = await signInWithPopup(auth, googleProvider);
        await createProfile(credential.user);
        return credential.user;
      },
      logout: async () => {
        assertFirebase();
        await signOut(auth);
      },
    }),
    [user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
};

