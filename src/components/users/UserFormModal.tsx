"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Select";
import { toast } from "@/hooks/useToast";
import { useUsers } from "@/hooks/useUsers";
import { getErrorMessage } from "@/lib/utils";
import { userFormSchema, type UserFormValues } from "@/lib/validators";
import { USER_PLANS, USER_ROLES, USER_STATUSES, type User } from "@/types/user";

const emptyValues: UserFormValues = {
  name: "",
  email: "",
  role: "Viewer",
  plan: "Free",
  status: "Active",
};

interface UserFormModalProps {
  open: boolean;
  user: User | null;
  onClose: () => void;
}

export function UserFormModal({ open, user, onClose }: UserFormModalProps) {
  const createUser = useUsers((state) => state.createUser);
  const updateUser = useUsers((state) => state.updateUser);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<UserFormValues>({
    resolver: zodResolver(userFormSchema),
    defaultValues: emptyValues,
  });

  useEffect(() => {
    if (!open) return;
    setServerError(null);
    reset(
      user
        ? {
            name: user.name,
            email: user.email,
            role: user.role,
            plan: user.plan,
            status: user.status,
          }
        : emptyValues,
    );
  }, [open, user, reset]);

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    try {
      if (user) {
        const updated = await updateUser(user.id, values);
        toast.success("User updated", `${updated.name}'s details have been saved.`);
      } else {
        const created = await createUser(values);
        toast.success("User added", `${created.name} has been added to your workspace.`);
      }
      onClose();
    } catch (error) {
      const message = getErrorMessage(error, "Unable to save this user.");
      setServerError(message);
      toast.error("Couldn't save user", message);
    }
  });

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={user ? "Edit user" : "Add user"}
      description={
        user
          ? "Update this teammate's role, plan, or account status."
          : "Invite a new teammate and choose how they access Orbit."
      }
      footer={
        <>
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="user-form" loading={isSubmitting}>
            {user ? "Save changes" : "Add user"}
          </Button>
        </>
      }
    >
      <form id="user-form" onSubmit={onSubmit} noValidate className="space-y-4">
        {serverError && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-negative/20 bg-negative/5 px-3 py-2.5 text-sm text-negative"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{serverError}</span>
          </div>
        )}

        <Input
          label="Full name"
          placeholder="e.g. Maya Patel"
          autoComplete="off"
          error={errors.name?.message}
          {...register("name")}
        />

        <Input
          label="Email address"
          type="email"
          placeholder="name@company.com"
          autoComplete="off"
          error={errors.email?.message}
          {...register("email")}
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <Select
            label="Role"
            options={USER_ROLES.map((role) => ({ value: role, label: role }))}
            error={errors.role?.message}
            {...register("role")}
          />
          <Select
            label="Plan"
            options={USER_PLANS.map((plan) => ({ value: plan, label: plan }))}
            error={errors.plan?.message}
            {...register("plan")}
          />
          <Select
            label="Status"
            options={USER_STATUSES.map((status) => ({ value: status, label: status }))}
            error={errors.status?.message}
            {...register("status")}
          />
        </div>

        <p className="text-xs text-muted">
          New teammates receive an email invitation to join your Orbit workspace.
        </p>
      </form>
    </Modal>
  );
}
