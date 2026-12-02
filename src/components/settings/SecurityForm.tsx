"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { toast } from "@/hooks/useToast";
import { passwordSchema, type PasswordFormValues } from "@/lib/validators";

const defaultValues: PasswordFormValues = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export function SecurityForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues,
  });

  const onSubmit = handleSubmit(async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    reset(defaultValues);
    toast.success("Password updated", "Your password has been changed.");
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <Card>
        <CardHeader
          title="Password"
          description="Use a strong password you don't use anywhere else."
        />
        <div className="space-y-4 p-5">
          <Input
            label="Current password"
            type="password"
            autoComplete="current-password"
            error={errors.currentPassword?.message}
            {...register("currentPassword")}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="New password"
              type="password"
              autoComplete="new-password"
              hint="At least 8 characters with uppercase, lowercase, and a number."
              error={errors.newPassword?.message}
              {...register("newPassword")}
            />
            <Input
              label="Confirm new password"
              type="password"
              autoComplete="new-password"
              error={errors.confirmPassword?.message}
              {...register("confirmPassword")}
            />
          </div>
        </div>
        <div className="flex justify-end border-t border-line px-5 py-4">
          <Button type="submit" loading={isSubmitting}>
            Update password
          </Button>
        </div>
      </Card>

      <Card className="flex items-start gap-3 p-5">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-positive/10 text-positive">
          <ShieldCheck className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-medium text-ink">Two-factor authentication</p>
          <p className="mt-1 text-sm text-muted">
            Your account is protected with an authenticator app. Contact support to reset
            your device.
          </p>
        </div>
      </Card>
    </form>
  );
}
