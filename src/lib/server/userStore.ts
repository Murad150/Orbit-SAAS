import { seedUsers } from "@/lib/mockData";
import type { User, UserInput } from "@/types/user";

/**
 * In-memory user store. State lives for the lifetime of the server process,
 * which is exactly what this mock API needs.
 */
let users: User[] = seedUsers.map((user) => ({ ...user }));

const LATENCY = 220;

function wait(ms = LATENCY) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class StoreError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "StoreError";
    this.status = status;
  }
}

function assertUniqueEmail(email: string, exceptId?: string) {
  const normalised = email.toLowerCase();
  const duplicate = users.find(
    (user) => user.email.toLowerCase() === normalised && user.id !== exceptId,
  );
  if (duplicate) {
    throw new StoreError("A user with this email already exists.", 409);
  }
}

export async function listUsers(): Promise<User[]> {
  await wait();
  return users.map((user) => ({ ...user }));
}

export async function createUser(input: UserInput): Promise<User> {
  await wait();
  assertUniqueEmail(input.email);

  const user: User = {
    id: `usr_${crypto.randomUUID().slice(0, 8)}`,
    name: input.name,
    email: input.email,
    role: input.role,
    plan: input.plan,
    status: input.status,
    joinedAt: new Date().toISOString().slice(0, 10),
  };

  users = [user, ...users];
  return { ...user };
}

export async function updateUser(id: string, input: UserInput): Promise<User> {
  await wait();
  const existing = users.find((user) => user.id === id);
  if (!existing) {
    throw new StoreError("User not found.", 404);
  }
  assertUniqueEmail(input.email, id);

  const updated: User = {
    ...existing,
    ...input,
  };

  users = users.map((user) => (user.id === id ? updated : user));
  return { ...updated };
}

export async function deleteUsers(ids: string[]): Promise<number> {
  await wait();
  const before = users.length;
  users = users.filter((user) => !ids.includes(user.id));
  const deleted = before - users.length;
  if (deleted === 0) {
    throw new StoreError("No matching users were found.", 404);
  }
  return deleted;
}
