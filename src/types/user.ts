export type UserRole = "Admin" | "Editor" | "Viewer";
export type UserPlan = "Free" | "Pro" | "Enterprise";
export type UserStatus = "Active" | "Suspended" | "Pending";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  plan: UserPlan;
  status: UserStatus;
  joinedAt: string;
  avatar?: string;
}

/** Shape accepted by the create and update endpoints. */
export type UserInput = Pick<User, "name" | "email" | "role" | "plan" | "status">;

export const USER_ROLES: UserRole[] = ["Admin", "Editor", "Viewer"];
export const USER_PLANS: UserPlan[] = ["Free", "Pro", "Enterprise"];
export const USER_STATUSES: UserStatus[] = ["Active", "Suspended", "Pending"];
