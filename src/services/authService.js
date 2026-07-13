import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  signInWithPopup,
  GoogleAuthProvider,
  updateProfile,
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from "firebase/auth";

import { auth } from "../config/firebase";

const googleProvider = new GoogleAuthProvider();

// -------------------- LOGIN --------------------

export async function login(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

// -------------------- SIGNUP --------------------

export async function signup(name, email, password) {
  const credential = await createUserWithEmailAndPassword(
    auth,
    email,
    password,
  );

  await updateProfile(credential.user, {
    displayName: name,
  });

  return credential.user;
}

// -------------------- GOOGLE --------------------

export async function googleLogin() {
  return signInWithPopup(auth, googleProvider);
}

// -------------------- RESET PASSWORD --------------------

export async function resetPassword(email) {
  return sendPasswordResetEmail(auth, email);
}

// -------------------- LOGOUT --------------------

export async function logout() {
  return signOut(auth);
}

// -------------------- PHONE AUTH --------------------

export { auth, RecaptchaVerifier, signInWithPhoneNumber };
