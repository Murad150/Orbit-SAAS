"use client";

import { create } from "zustand";
import { getErrorMessage } from "@/lib/utils";
import type { User, UserInput } from "@/types/user";

type UsersStatus = "idle" | "loading" | "ready" | "error";

interface UsersState {
  users: User[];
  status: UsersStatus;
  error: string | null;
  fetchUsers: () => Promise<void>;
  createUser: (input: UserInput) => Promise<User>;
  updateUser: (id: string, input: UserInput) => Promise<User>;
  deleteUsers: (ids: string[]) => Promise<number>;
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });

  const payload = (await response.json().catch(() => null)) as
    | { error?: string }
    | T
    | null;

  if (!response.ok) {
    const message =
      payload && typeof payload === "object" && "error" in payload && payload.error
        ? payload.error
        : `Request failed with status ${response.status}.`;
    throw new Error(message);
  }

  return payload as T;
}

export const useUsers = create<UsersState>((set, get) => ({
  users: [],
  status: "idle",
  error: null,

  fetchUsers: async () => {
    if (get().status === "loading") return;
    set({ status: "loading", error: null });
    try {
      const { users } = await request<{ users: User[] }>("/api/users");
      set({ users, status: "ready" });
    } catch (error) {
      set({ status: "error", error: getErrorMessage(error, "Unable to load users.") });
    }
  },

  createUser: async (input) => {
    const { user } = await request<{ user: User }>("/api/users", {
      method: "POST",
      body: JSON.stringify(input),
    });
    set((state) => ({ users: [user, ...state.users] }));
    return user;
  },

  updateUser: async (id, input) => {
    const { user } = await request<{ user: User }>(`/api/users?id=${encodeURIComponent(id)}`, {
      method: "PUT",
      body: JSON.stringify(input),
    });
    set((state) => ({
      users: state.users.map((existing) => (existing.id === id ? user : existing)),
    }));
    return user;
  },

  deleteUsers: async (ids) => {
    const { deleted } = await request<{ deleted: number }>(
      `/api/users?ids=${encodeURIComponent(ids.join(","))}`,
      { method: "DELETE" },
    );
    set((state) => ({ users: state.users.filter((user) => !ids.includes(user.id)) }));
    return deleted;
  },
}));
