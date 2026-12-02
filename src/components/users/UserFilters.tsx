"use client";

import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { USER_PLANS, USER_ROLES, USER_STATUSES } from "@/types/user";

interface UserFiltersProps {
  search: string;
  status: string;
  plan: string;
  role: string;
  hasActiveFilters: boolean;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onPlanChange: (value: string) => void;
  onRoleChange: (value: string) => void;
  onClear: () => void;
}

const allOption = (label: string) => [{ value: "all", label }];

export function UserFilters({
  search,
  status,
  plan,
  role,
  hasActiveFilters,
  onSearchChange,
  onStatusChange,
  onPlanChange,
  onRoleChange,
  onClear,
}: UserFiltersProps) {
  return (
    <Card className="p-3">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
        <Input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search by name or email…"
          aria-label="Search users by name or email"
          icon={<Search className="h-4 w-4" aria-hidden="true" />}
          trailing={
            search ? (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="rounded-md p-1 text-muted transition-colors hover:bg-elevated hover:text-ink"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : undefined
          }
          containerClassName="w-full lg:max-w-xs"
          className="[&::-webkit-search-cancel-button]:appearance-none"
        />

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:ml-auto lg:flex">
          <Select
            aria-label="Filter by status"
            value={status}
            onChange={(event) => onStatusChange(event.target.value)}
            options={[
              ...allOption("All statuses"),
              ...USER_STATUSES.map((value) => ({ value, label: value })),
            ]}
            className="lg:w-36"
          />
          <Select
            aria-label="Filter by plan"
            value={plan}
            onChange={(event) => onPlanChange(event.target.value)}
            options={[
              ...allOption("All plans"),
              ...USER_PLANS.map((value) => ({ value, label: value })),
            ]}
            className="lg:w-32"
          />
          <Select
            aria-label="Filter by role"
            value={role}
            onChange={(event) => onRoleChange(event.target.value)}
            options={[
              ...allOption("All roles"),
              ...USER_ROLES.map((value) => ({ value, label: value })),
            ]}
            className="lg:w-32"
          />
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={onClear}
          disabled={!hasActiveFilters}
          className="justify-self-start"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
          Clear filters
        </Button>
      </div>
    </Card>
  );
}
