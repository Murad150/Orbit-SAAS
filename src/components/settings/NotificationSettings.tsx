"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { Switch } from "@/components/ui/Switch";
import { toast } from "@/hooks/useToast";

interface NotificationPreferences {
  productUpdates: boolean;
  weeklyDigest: boolean;
  mentions: boolean;
  paymentFailures: boolean;
  securityAlerts: boolean;
}

const initialPreferences: NotificationPreferences = {
  productUpdates: true,
  weeklyDigest: true,
  mentions: false,
  paymentFailures: true,
  securityAlerts: true,
};

const options: {
  key: keyof NotificationPreferences;
  label: string;
  description: string;
}[] = [
  {
    key: "productUpdates",
    label: "Product updates",
    description: "New features, improvements, and release notes from Orbit.",
  },
  {
    key: "weeklyDigest",
    label: "Weekly performance digest",
    description: "A Monday summary of MRR, signups, and churn across your workspace.",
  },
  {
    key: "mentions",
    label: "Mentions and assignments",
    description: "Get notified when a teammate mentions you or assigns you work.",
  },
  {
    key: "paymentFailures",
    label: "Failed payment alerts",
    description: "Immediate alerts when a customer's payment attempt fails.",
  },
  {
    key: "securityAlerts",
    label: "Security alerts",
    description: "Sign-ins from new devices and other account security events.",
  },
];

export function NotificationSettings() {
  const [preferences, setPreferences] = useState<NotificationPreferences>(initialPreferences);
  const [pending, setPending] = useState(false);

  const updatePreference = (key: keyof NotificationPreferences, value: boolean) => {
    setPreferences((previous) => ({ ...previous, [key]: value }));
  };

  const handleSave = async () => {
    setPending(true);
    await new Promise((resolve) => setTimeout(resolve, 400));
    setPending(false);
    toast.success("Preferences saved", "Your notification settings have been updated.");
  };

  return (
    <Card>
      <CardHeader
        title="Notification preferences"
        description="Choose which updates land in your inbox."
      />
      <div className="divide-y divide-line px-5">
        {options.map((option) => (
          <Switch
            key={option.key}
            id={`notifications-${option.key}`}
            label={option.label}
            description={option.description}
            checked={preferences[option.key]}
            onChange={(checked) => updatePreference(option.key, checked)}
          />
        ))}
      </div>
      <div className="flex justify-end border-t border-line px-5 py-4">
        <Button onClick={handleSave} loading={pending}>
          Save preferences
        </Button>
      </div>
    </Card>
  );
}
