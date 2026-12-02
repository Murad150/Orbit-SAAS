"use client";

import {
  AlertCircle,
  ArrowUpDown,
  ChevronDown,
  ChevronUp,
  MoreHorizontal,
  Pencil,
  RefreshCw,
  SearchX,
  Trash2,
  Users,
} from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Checkbox } from "@/components/ui/Checkbox";
import { Dropdown, MenuItem, MenuSeparator } from "@/components/ui/Dropdown";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn, formatDate } from "@/lib/utils";
import type { User } from "@/types/user";
import { PlanBadge, RoleBadge, StatusBadge } from "./userBadges";

export type SortKey = "name" | "role" | "plan" | "status" | "joinedAt";
export type SortState = { key: SortKey; direction: "asc" | "desc" };

interface UserTableProps {
  users: User[];
  loading: boolean;
  error: string | null;
  selectedIds: Set<string>;
  sort: SortState;
  hasFilters: boolean;
  allOnPageSelected: boolean;
  someOnPageSelected: boolean;
  onSort: (key: SortKey) => void;
  onToggleRow: (id: string) => void;
  onToggleAllOnPage: (checked: boolean) => void;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
  onRetry: () => void;
  onClearFilters: () => void;
  onAddUser: () => void;
}

function UserActions({
  user,
  onEdit,
  onDelete,
}: {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}) {
  return (
    <Dropdown
      ariaLabel={`Actions for ${user.name}`}
      buttonClassName="h-8 w-8"
      panelWidth="w-44"
      trigger={<MoreHorizontal className="h-4 w-4" aria-hidden="true" />}
    >
      {(close) => (
        <>
          <MenuItem
            icon={<Pencil className="h-4 w-4" aria-hidden="true" />}
            onClick={() => {
              close();
              onEdit(user);
            }}
          >
            Edit user
          </MenuItem>
          <MenuSeparator />
          <MenuItem
            danger
            icon={<Trash2 className="h-4 w-4" aria-hidden="true" />}
            onClick={() => {
              close();
              onDelete(user);
            }}
          >
            Delete user
          </MenuItem>
        </>
      )}
    </Dropdown>
  );
}

function SortHeader({
  label,
  sortKey,
  sort,
  onSort,
  className,
}: {
  label: string;
  sortKey: SortKey;
  sort: SortState;
  onSort: (key: SortKey) => void;
  className?: string;
}) {
  const active = sort.key === sortKey;
  return (
    <th
      scope="col"
      aria-sort={
        active ? (sort.direction === "asc" ? "ascending" : "descending") : "none"
      }
      className={cn("px-4 py-3 text-xs font-medium text-muted", className)}
    >
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className={cn(
          "inline-flex items-center gap-1 rounded transition-colors hover:text-ink",
          active && "text-ink",
        )}
      >
        {label}
        {active ? (
          sort.direction === "asc" ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )
        ) : (
          <ArrowUpDown className="h-3 w-3 opacity-40" aria-hidden="true" />
        )}
      </button>
    </th>
  );
}

function TableSkeleton() {
  return (
    <>
      <div className="hidden md:block" aria-hidden="true">
        <div className="border-b border-line bg-elevated/50 px-5 py-3">
          <Skeleton className="h-3 w-24" />
        </div>
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="flex items-center gap-4 border-b border-line px-5 py-3.5 last:border-0"
          >
            <Skeleton className="h-4 w-4 rounded" />
            <Skeleton className="h-9 w-9 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3 w-40" />
              <Skeleton className="h-3 w-52" />
            </div>
            <Skeleton className="h-5 w-16 rounded-full" />
            <Skeleton className="h-5 w-16 rounded-full" />
            <Skeleton className="h-5 w-20 rounded-full" />
            <Skeleton className="h-3 w-20" />
          </div>
        ))}
      </div>
      <div className="space-y-2 p-3 md:hidden" aria-hidden="true">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="rounded-xl border border-line p-4">
            <div className="flex items-start gap-3">
              <Skeleton className="h-4 w-4 rounded" />
              <Skeleton className="h-9 w-9 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3 w-32" />
                <Skeleton className="h-3 w-48" />
                <Skeleton className="h-5 w-40 rounded-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function EmptyState({
  hasFilters,
  onClearFilters,
  onAddUser,
}: {
  hasFilters: boolean;
  onClearFilters: () => void;
  onAddUser: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-full bg-elevated text-muted">
        {hasFilters ? (
          <SearchX className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Users className="h-5 w-5" aria-hidden="true" />
        )}
      </span>
      <div>
        <p className="text-sm font-semibold text-ink">
          {hasFilters ? "No users match your filters" : "No users yet"}
        </p>
        <p className="mt-1 text-sm text-muted">
          {hasFilters
            ? "Try a different search term, or reset the filters to see everyone."
            : "Add your first teammate to get the workspace started."}
        </p>
      </div>
      {hasFilters ? (
        <Button variant="secondary" size="sm" onClick={onClearFilters}>
          Clear filters
        </Button>
      ) : (
        <Button size="sm" onClick={onAddUser}>
          Add user
        </Button>
      )}
    </div>
  );
}

export function UserTable({
  users,
  loading,
  error,
  selectedIds,
  sort,
  hasFilters,
  allOnPageSelected,
  someOnPageSelected,
  onSort,
  onToggleRow,
  onToggleAllOnPage,
  onEdit,
  onDelete,
  onRetry,
  onClearFilters,
  onAddUser,
}: UserTableProps) {
  return (
    <Card className="overflow-hidden">
      {loading ? (
        <TableSkeleton />
      ) : error ? (
        <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-negative/10 text-negative">
            <AlertCircle className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">Couldn&apos;t load users</p>
            <p className="mt-1 text-sm text-muted">{error}</p>
          </div>
          <Button variant="secondary" size="sm" onClick={onRetry}>
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Try again
          </Button>
        </div>
      ) : users.length === 0 ? (
        <EmptyState
          hasFilters={hasFilters}
          onClearFilters={onClearFilters}
          onAddUser={onAddUser}
        />
      ) : (
        <>
          <div className="hidden overflow-x-auto scrollbar-thin md:block">
            <table className="w-full min-w-[860px] border-collapse text-left text-sm">
              <thead className="border-b border-line bg-elevated/50">
                <tr>
                  <th scope="col" className="w-12 px-5 py-3">
                    <Checkbox
                      checked={allOnPageSelected}
                      indeterminate={someOnPageSelected}
                      onChange={(event) => onToggleAllOnPage(event.target.checked)}
                      aria-label="Select all users on this page"
                    />
                  </th>
                  <SortHeader label="User" sortKey="name" sort={sort} onSort={onSort} />
                  <SortHeader label="Role" sortKey="role" sort={sort} onSort={onSort} />
                  <SortHeader label="Plan" sortKey="plan" sort={sort} onSort={onSort} />
                  <SortHeader label="Status" sortKey="status" sort={sort} onSort={onSort} />
                  <SortHeader label="Joined" sortKey="joinedAt" sort={sort} onSort={onSort} />
                  <th scope="col" className="w-14 px-4 py-3">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {users.map((user) => {
                  const selected = selectedIds.has(user.id);
                  return (
                    <tr
                      key={user.id}
                      className={cn(
                        "transition-colors hover:bg-elevated/40",
                        selected && "bg-accent/[0.04]",
                      )}
                    >
                      <td className="px-5 py-3">
                        <Checkbox
                          checked={selected}
                          onChange={() => onToggleRow(user.id)}
                          aria-label={`Select ${user.name}`}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <Avatar name={user.name} src={user.avatar} size="sm" />
                          <div className="min-w-0">
                            <p className="truncate font-medium text-ink">{user.name}</p>
                            <p className="truncate text-xs text-muted">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <RoleBadge role={user.role} />
                      </td>
                      <td className="px-4 py-3">
                        <PlanBadge plan={user.plan} />
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={user.status} />
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-muted">
                        {formatDate(user.joinedAt)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <UserActions user={user} onEdit={onEdit} onDelete={onDelete} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="space-y-2 p-3 md:hidden">
            {users.map((user) => {
              const selected = selectedIds.has(user.id);
              return (
                <div
                  key={user.id}
                  className={cn(
                    "rounded-xl border border-line p-3.5",
                    selected && "border-accent/30 bg-accent/[0.04]",
                  )}
                >
                  <div className="flex items-start gap-3">
                    <Checkbox
                      checked={selected}
                      onChange={() => onToggleRow(user.id)}
                      aria-label={`Select ${user.name}`}
                      className="mt-1"
                    />
                    <Avatar name={user.name} src={user.avatar} size="md" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink">{user.name}</p>
                      <p className="truncate text-xs text-muted">{user.email}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <RoleBadge role={user.role} />
                        <PlanBadge plan={user.plan} />
                        <StatusBadge status={user.status} />
                      </div>
                      <p className="mt-2 text-xs text-muted">
                        Joined {formatDate(user.joinedAt)}
                      </p>
                    </div>
                    <UserActions user={user} onEdit={onEdit} onDelete={onDelete} />
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </Card>
  );
}
