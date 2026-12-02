"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Download, Plus, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { toast } from "@/hooks/useToast";
import { useDebounce } from "@/hooks/useDebounce";
import { useUsers } from "@/hooks/useUsers";
import { downloadCsv, formatDate, getErrorMessage, toCsv } from "@/lib/utils";
import type { User } from "@/types/user";
import { DeleteDialog } from "./DeleteDialog";
import { UserFilters } from "./UserFilters";
import { UserFormModal } from "./UserFormModal";
import { UserTable, type SortKey, type SortState } from "./UserTable";
import { UsersPagination } from "./UsersPagination";

const PAGE_SIZE = 10;

export function UsersClient() {
  const searchParams = useSearchParams();
  const users = useUsers((state) => state.users);
  const status = useUsers((state) => state.status);
  const error = useUsers((state) => state.error);
  const fetchUsers = useUsers((state) => state.fetchUsers);
  const deleteUsers = useUsers((state) => state.deleteUsers);

  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [statusFilter, setStatusFilter] = useState("all");
  const [planFilter, setPlanFilter] = useState("all");
  const [roleFilter, setRoleFilter] = useState("all");
  const [sort, setSort] = useState<SortState>({ key: "joinedAt", direction: "desc" });
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [formOpen, setFormOpen] = useState(false);
  const [formUser, setFormUser] = useState<User | null>(null);
  const [deleteTargets, setDeleteTargets] = useState<User[]>([]);

  const debouncedSearch = useDebounce(search, 300);
  const searchParam = searchParams.get("search");

  useEffect(() => {
    if (status === "idle") void fetchUsers();
  }, [status, fetchUsers]);

  useEffect(() => {
    if (searchParam !== null) setSearch(searchParam);
  }, [searchParam]);

  const filtered = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    return users.filter((user) => {
      const matchesQuery =
        !query ||
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query);
      return (
        matchesQuery &&
        (statusFilter === "all" || user.status === statusFilter) &&
        (planFilter === "all" || user.plan === planFilter) &&
        (roleFilter === "all" || user.role === roleFilter)
      );
    });
  }, [users, debouncedSearch, statusFilter, planFilter, roleFilter]);

  const sorted = useMemo(() => {
    const direction = sort.direction === "asc" ? 1 : -1;
    return [...filtered].sort((a, b) => {
      if (sort.key === "joinedAt") {
        return (
          (a.joinedAt < b.joinedAt ? -1 : a.joinedAt > b.joinedAt ? 1 : 0) * direction
        );
      }
      return a[sort.key].localeCompare(b[sort.key]) * direction;
    });
  }, [filtered, sort]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageUsers = sorted.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, statusFilter, planFilter, roleFilter, sort]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  useEffect(() => {
    setSelectedIds((previous) => {
      const available = new Set(users.map((user) => user.id));
      const next = new Set([...previous].filter((id) => available.has(id)));
      return next.size === previous.size ? previous : next;
    });
  }, [users]);

  const hasActiveFilters =
    search.trim() !== "" ||
    statusFilter !== "all" ||
    planFilter !== "all" ||
    roleFilter !== "all";

  const pageIds = pageUsers.map((user) => user.id);
  const allOnPageSelected =
    pageIds.length > 0 && pageIds.every((id) => selectedIds.has(id));
  const someOnPageSelected =
    !allOnPageSelected && pageIds.some((id) => selectedIds.has(id));

  const toggleRow = (id: string) => {
    setSelectedIds((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAllOnPage = (checked: boolean) => {
    setSelectedIds((previous) => {
      const next = new Set(previous);
      pageIds.forEach((id) => (checked ? next.add(id) : next.delete(id)));
      return next;
    });
  };

  const handleSort = (key: SortKey) => {
    setSort((previous) =>
      previous.key === key
        ? { key, direction: previous.direction === "asc" ? "desc" : "asc" }
        : { key, direction: "asc" },
    );
  };

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("all");
    setPlanFilter("all");
    setRoleFilter("all");
  };

  const handleExport = () => {
    if (sorted.length === 0) {
      toast.info("Nothing to export", "Adjust your filters and try again.");
      return;
    }

    const rows = sorted.map((user) => ({
      name: user.name,
      email: user.email,
      role: user.role,
      plan: user.plan,
      status: user.status,
      joined: formatDate(user.joinedAt),
    }));

    const csv = toCsv(rows, [
      { key: "name", header: "Name" },
      { key: "email", header: "Email" },
      { key: "role", header: "Role" },
      { key: "plan", header: "Plan" },
      { key: "status", header: "Status" },
      { key: "joined", header: "Joined" },
    ]);

    downloadCsv(`orbit-users-${new Date().toISOString().slice(0, 10)}.csv`, csv);
    toast.success("Export ready", `${rows.length} users exported to CSV.`);
  };

  const handleDeleteConfirm = async () => {
    const ids = deleteTargets.map((user) => user.id);
    try {
      const deleted = await deleteUsers(ids);
      setSelectedIds((previous) => {
        const next = new Set(previous);
        ids.forEach((id) => next.delete(id));
        return next;
      });
      toast.success(
        deleted === 1 ? "User deleted" : `${deleted} users deleted`,
        deleted === 1
          ? "The user has been removed from your workspace."
          : "The selected users have been removed from your workspace.",
      );
    } catch (error) {
      toast.error("Couldn't delete user", getErrorMessage(error));
      throw error;
    }
  };

  const selectedUsers = users.filter((user) => selectedIds.has(user.id));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink">Users</h1>
          <p className="mt-1 text-sm text-muted">
            {status === "loading"
              ? "Loading workspace members…"
              : `${users.length} people in your workspace`}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" onClick={handleExport}>
            <Download className="h-4 w-4" aria-hidden="true" />
            Export CSV
          </Button>
          <Button
            onClick={() => {
              setFormUser(null);
              setFormOpen(true);
            }}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add user
          </Button>
        </div>
      </div>

      <UserFilters
        search={search}
        status={statusFilter}
        plan={planFilter}
        role={roleFilter}
        hasActiveFilters={hasActiveFilters}
        onSearchChange={setSearch}
        onStatusChange={setStatusFilter}
        onPlanChange={setPlanFilter}
        onRoleChange={setRoleFilter}
        onClear={clearFilters}
      />

      {selectedUsers.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-accent/20 bg-accent/5 px-4 py-2.5">
          <p className="text-sm font-medium text-ink">
            {selectedUsers.length} selected
          </p>
          <button
            type="button"
            onClick={() => setSelectedIds(new Set())}
            className="inline-flex items-center gap-1 text-xs font-medium text-muted transition-colors hover:text-ink"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Clear selection
          </button>
          <Button
            variant="danger"
            size="sm"
            className="ml-auto"
            onClick={() => setDeleteTargets(selectedUsers)}
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Delete selected
          </Button>
        </div>
      )}

      <div className="space-y-4">
        <UserTable
          users={pageUsers}
          loading={status === "loading"}
          error={error}
          selectedIds={selectedIds}
          sort={sort}
          hasFilters={hasActiveFilters}
          allOnPageSelected={allOnPageSelected}
          someOnPageSelected={someOnPageSelected}
          onSort={handleSort}
          onToggleRow={toggleRow}
          onToggleAllOnPage={toggleAllOnPage}
          onEdit={(user) => {
            setFormUser(user);
            setFormOpen(true);
          }}
          onDelete={(user) => setDeleteTargets([user])}
          onRetry={() => void fetchUsers()}
          onClearFilters={clearFilters}
          onAddUser={() => {
            setFormUser(null);
            setFormOpen(true);
          }}
        />

        {status === "ready" && !error && sorted.length > 0 && (
          <UsersPagination
            page={currentPage}
            totalPages={totalPages}
            from={(currentPage - 1) * PAGE_SIZE + 1}
            to={Math.min(currentPage * PAGE_SIZE, sorted.length)}
            total={sorted.length}
            onPageChange={setPage}
          />
        )}
      </div>

      <UserFormModal
        open={formOpen}
        user={formUser}
        onClose={() => setFormOpen(false)}
      />

      <DeleteDialog
        open={deleteTargets.length > 0}
        users={deleteTargets}
        onClose={() => setDeleteTargets([])}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}
