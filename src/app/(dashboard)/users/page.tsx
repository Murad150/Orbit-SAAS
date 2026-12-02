import { Suspense } from "react";
import { Skeleton } from "@/components/ui/Skeleton";
import { UsersClient } from "@/components/users/UsersClient";

function UsersPageFallback() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-7 w-28" />
        <Skeleton className="h-4 w-52" />
      </div>
      <Skeleton className="h-16 w-full rounded-xl" />
      <Skeleton className="h-[520px] w-full rounded-xl" />
    </div>
  );
}

export default function UsersPage() {
  return (
    <Suspense fallback={<UsersPageFallback />}>
      <UsersClient />
    </Suspense>
  );
}
