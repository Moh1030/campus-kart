import { useEffect, useState } from "react";
import { auth } from "../config/firebase";
import {
  getUserProfile,
  updateUserProfile,
  updateUserDisplayName,
} from "../services/userService";

export default function useProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = async () => {
    if (!auth.currentUser) {
      setProfile(null);
      setLoading(false);
      return;
    }

    try {
      const data = await getUserProfile(auth.currentUser.uid);
      setProfile(data);
    } catch (error) {
      console.error("Failed to load profile:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const saveProfile = async (data) => {
    console.log("PROFILE DATA:", data);

    if (!auth.currentUser) return;

    await updateUserProfile(auth.currentUser.uid, data);

    if (data.displayName && data.displayName !== auth.currentUser.displayName) {
      await updateUserDisplayName(auth.currentUser, data.displayName);
    }

    await loadProfile();
  };

  return {
    profile,
    loading,
    saveProfile,
    refreshProfile: loadProfile,
  };
}
