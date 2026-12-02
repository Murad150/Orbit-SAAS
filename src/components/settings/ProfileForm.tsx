"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { useProfile } from "@/hooks/useProfile";
import { toast } from "@/hooks/useToast";
import { getErrorMessage } from "@/lib/utils";
import { profileSchema, type ProfileFormValues } from "@/lib/validators";

export function ProfileForm() {
  const profile = useProfile((state) => state.profile);
  const setProfile = useProfile((state) => state.setProfile);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: profile,
  });

  useEffect(() => reset(profile), [profile, reset]);

  const name = watch("name") || profile.name;
  const avatar = watch("avatar");
  const bio = watch("bio") ?? "";

  const onSubmit = handleSubmit(async (values) => {
    try {
      setProfile(values);
      toast.success("Profile updated", `${values.name}'s profile has been saved.`);
    } catch (error) {
      toast.error("Couldn't update profile", getErrorMessage(error, "Unable to save your profile."));
    }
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
