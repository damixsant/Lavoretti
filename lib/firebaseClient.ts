"use client";
import {useEffect, useState} from 'react';

let firebaseApp: any;
let auth: any;
let providers: any = {};
let hasConfig = false;

try {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (apiKey) {
    hasConfig = true;
    // dynamic import to avoid SSR issues
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    import('firebase/app').then(({initializeApp}) => {
      import('firebase/auth').then(({getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut}) => {
        firebaseApp = initializeApp({
          apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
          authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
          projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
          appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
        });
        auth = getAuth(firebaseApp);
        providers.google = new GoogleAuthProvider();
        providers._signInWithPopup = signInWithPopup;
        providers._onAuthStateChanged = onAuthStateChanged;
        providers._signOut = signOut;
      });
    });
  }
} catch {}

export function useAuthUser() {
  const [user, setUser] = useState<any>(null);
  useEffect(() => {
    if (auth && providers._onAuthStateChanged) {
      return providers._onAuthStateChanged(auth, (u: any) => setUser(u));
    }
    // fallback mock user for demo
    const mock = typeof window !== 'undefined' ? window.localStorage.getItem('lavoretti_user') : null;
    if (mock) setUser(JSON.parse(mock));
  }, []);
  return user;
}

export async function signInWithGoogle() {
  if (auth && providers._signInWithPopup) {
    await providers._signInWithPopup(auth, providers.google);
    return;
  }
  // fallback: mock a user in localStorage
  if (typeof window !== 'undefined') {
    window.localStorage.setItem('lavoretti_user', JSON.stringify({uid: 'mock', displayName: 'Demo User', email: 'demo@lavoretti.app'}));
  }
}

export async function signOutFirebase() {
  if (auth && providers._signOut) {
    await providers._signOut(auth);
  }
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem('lavoretti_user');
  }
}

export async function setPreferredRole(role: 'Company'|'Worker') {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem('lavoretti_role', role);
  }
}

export function getPreferredRole(): 'Company'|'Worker' {
  if (typeof window !== 'undefined') {
    const r = window.localStorage.getItem('lavoretti_role');
    if (r === 'Company' || r === 'Worker') return r;
  }
  return 'Worker';
}

