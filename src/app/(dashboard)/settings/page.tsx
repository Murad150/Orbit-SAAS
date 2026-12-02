"use client";

import { useState } from "react";
import { Bell, Palette, ShieldCheck, UserRound } from "lucide-react";
import { AppearanceSettings } from "@/components/settings/AppearanceSettings";
import { NotificationSettings } from "@/components/settings/NotificationSettings";
import { ProfileForm } from "@/components/settings/ProfileForm";
import { SecurityForm } from "@/components/settings/SecurityForm";
import { Tabs, type TabItem } from "@/components/ui/Tabs";

const tabs: TabItem[] = [
  { value: "profile", label: "Profile", icon: <UserRound className="h-4 w-4" aria-hidden="true" /> },
  { value: "security", label: "Security", icon: <ShieldCheck className="h-4 w-4" aria-hidden="true" /> },
  { value: "notifications", label: "Notifications", icon: <Bell className="h-4 w-4" aria-hidden="true" /> },
  { value: "appearance", label: "Appearance", icon: <Palette className="h-4 w-4" aria-hidden="true" /> },
];

type TabValue = "profile" | "security" | "notifications" | "appearance";

export default function SettingsPage() {
  const [tab, setTab] = useState<TabValue>("profile");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Settings</h1>
        <p className="mt-1 text-sm text-muted">
          Manage your profile, security, and workspace preferences.
        </p>
      </div>

      <Tabs
        items={tabs}
        value={tab}
        onChange={(value) => setTab(value as TabValue)}
        ariaLabel="Settings sections"
        idPrefix="settings"
        className="max-w-2xl"
      />

      <div
        role="tabpanel"
        id={`settings-panel-${tab}`}
        aria-labelledby={`settings-tab-${tab}`}
        tabIndex={0}
        className="max-w-2xl outline-none"
      >
        {tab === "profile" && <ProfileForm />}
        {tab === "security" && <SecurityForm />}
        {tab === "notifications" && <NotificationSettings />}
        {tab === "appearance" && <AppearanceSettings />}
      </div>
    </div>
  );
}
