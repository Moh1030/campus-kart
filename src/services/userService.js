import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";

import { updateProfile } from "firebase/auth";
import { db } from "../config/firebase";

/* ---------------- CREATE ---------------- */

export async function createUserDocument(user) {
  const userData = {
    uid: user.uid,
    displayName: user.displayName || "",
    email: user.email || "",
    phoneNumber: user.phoneNumber || "",
    photoURL: user.photoURL || "",
    college: "",
    hostelBlock: "",
    department: "",
    year: "",
    bio: "",
    isVerified: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  await setDoc(doc(db, "users", user.uid), userData);
}

/* ---------------- READ ---------------- */

export async function getUserProfile(uid) {
  const snapshot = await getDoc(doc(db, "users", uid));

  if (!snapshot.exists()) {
    return null;
  }

  return {
    id: snapshot.id,
    ...snapshot.data(),
  };
}

/* ---------------- UPDATE ---------------- */

export async function updateUserProfile(uid, data) {
  const ref = doc(db, "users", uid);

  const cleanData = {
    displayName: data.displayName || "",
    phoneNumber: data.phoneNumber || "",
    college: data.college || "",
    hostelBlock: data.hostelBlock || "",
    department: data.department || "",
    year: data.year || "",
    bio: data.bio || "",
    updatedAt: serverTimestamp(),
  };

  console.log("Updating with:", cleanData);

  await updateDoc(ref, cleanData);
}

/* ---------------- UPDATE DISPLAY NAME ---------------- */

export async function updateUserDisplayName(user, displayName) {
  await updateProfile(user, {
    displayName,
  });

  await updateDoc(doc(db, "users", user.uid), {
    displayName,
    updatedAt: serverTimestamp(),
  });
}
