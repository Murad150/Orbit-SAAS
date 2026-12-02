"use client";

import { useEffect } from "react";
import { create } from "zustand";
import { toast } from "@/hooks/useToast";
import { currentAdmin } from "@/lib/mockData";
import { getErrorMessage } from "@/lib/utils";
import { profileSchema, type ProfileFormValues } from "@/lib/validators";

const STORAGE_KEY = "orbit-profile";

const defaultProfile: ProfileFormValues = {
  name: currentAdmin.name,
  email: currentAdmin.email,
  bio: "Running revenue operations at Orbit. I care about clean data and happy customers.",
  avatar: "",
};

interface ProfileState {
  profile: ProfileFormValues;
  hydrateProfile: () => void;
  setProfile: (profile: ProfileFormValues) => void;
}

export const useProfile = create<ProfileState>((set) => ({
  profile: defaultProfile,
  hydrateProfile: () => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return;

    const profile = profileSchema.parse(JSON.parse(stored));
    set({ profile });
  },
  setProfile: (profile) => {
    const validatedProfile = profileSchema.parse(profile);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(validatedProfile));
    set({ profile: validatedProfile });
  },
}));

export function useProfileSync() {
  const hydrateProfile = useProfile((state) => state.hydrateProfile);

  useEffect(() => {
    try {
      hydrateProfile();
    } catch (error) {
      toast.error("Couldn't load profile", getErrorMessage(error, "Unable to load your profile."));
    }
  }, [hydrateProfile]);
}
