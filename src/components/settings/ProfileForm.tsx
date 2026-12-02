"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { toast } from "@/hooks/useToast";
import { profileSchema, type ProfileFormValues } from "@/lib/validators";
import { currentAdmin } from "@/lib/mockData";

const defaultValues: ProfileFormValues = {
  name: currentAdmin.name,
  email: currentAdmin.email,
  bio: "Running revenue operations at Orbit. I care about clean data and happy customers.",
  avatar: "",
};

export function ProfileForm() {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues,
  });

  const name = watch("name") || currentAdmin.name;
  const avatar = watch("avatar");
  const bio = watch("bio") ?? "";

  const onSubmit = handleSubmit(async (values) => {
    // Simulated persistence; there is no profile API in this demo.
    await new Promise((resolve) => setTimeout(resolve, 500));
    toast.success("Profile updated", `${values.name}'s profile has been saved.`);
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <Card>
        <CardHeader
          title="Profile"
          description="This information is visible to your teammates."
        />
        <div className="space-y-6 p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Avatar name={name} src={avatar || undefined} size="lg" />
            <div className="min-w-0 flex-1 space-y-3">
              <Input
                label="Avatar URL"
                placeholder="https://example.com/avatar.jpg"
                hint="Paste a link to an image. Leave empty to use your initials."
                error={errors.avatar?.message}
                {...register("avatar")}
              />
              {avatar && (
                <button
                  type="button"
                  onClick={() => setValue("avatar", "", { shouldDirty: true })}
                  className="text-xs font-medium text-muted underline-offset-4 hover:text-ink hover:underline"
                >
                  Remove avatar
                </button>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Full name"
              autoComplete="name"
              error={errors.name?.message}
              {...register("name")}
            />
            <Input
              label="Email address"
              type="email"
              autoComplete="email"
              error={errors.email?.message}
              {...register("email")}
            />
          </div>

          <Textarea
            label="Bio"
            placeholder="A short introduction for your teammates."
            maxLength={280}
            error={errors.bio?.message}
            hint={`${bio.length}/280 characters`}
            {...register("bio")}
          />
        </div>
        <div className="flex justify-end border-t border-line px-5 py-4">
          <Button type="submit" loading={isSubmitting} disabled={!isDirty}>
            Save changes
          </Button>
        </div>
      </Card>
    </form>
  );
}
