"use client";

import { useState } from "react";
import { Search, UsersRound } from "lucide-react";
import { Badge } from "@/design-system/feedback/badge/Badge";
import { BaseAvatar } from "@/design-system/image/variation/avatar/BaseAvatar";
import { BaseButton } from "@/design-system/button/BaseButton";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { Pagination } from "@/design-system/pagination/offset/Pagination";
import { useDebounce } from "@/design-system/hook/useDebounce";
import type { AdminUser, AdminUserActiveStatus } from "@/modules/admin/shared/types/admin.types";
import { useAdminUserListQuery } from "../services/queries/admin-user.service.hooks";
import { getUserStatusConfig } from "../util/getUserStatusConfig";
import { UserStatusConfirmModal } from "../components/UserStatusConfirmModal";
import { AdminUsersTableSkeleton } from "../components/AdminUsersTableSkeleton";

const PAGE_SIZE = 20;
const DATE_FORMAT = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" });

interface AdminUsersSectionProps {
  accessToken: string | null;
}

interface PendingStatusAction {
  userId: string;
  userName: string;
  nextStatus: AdminUserActiveStatus;
}

export function AdminUsersSection({ accessToken }: AdminUsersSectionProps) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [pendingAction, setPendingAction] = useState<PendingStatusAction | null>(null);

  const debouncedSearch = useDebounce(search, 400);

  const query = useAdminUserListQuery({
    page,
    limit: PAGE_SIZE,
    searchTerm: debouncedSearch,
    accessToken,
  });
  const users = query.data?.data ?? [];
  const totalPages = query.data?.meta.totalPage ?? 1;

  return (
    <SectionErrorBoundary sectionName="Users">
      <section className="flex flex-col gap-5 rounded-card border border-border bg-card p-5 shadow-card sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="font-display text-lg font-semibold tracking-tight text-card-foreground">
            All users
          </h3>
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {query.data?.meta.total ?? 0} total
          </span>
        </div>

        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="text"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search by name or email"
            className="h-11 w-full max-w-sm rounded-md border border-border bg-input pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <CustomSuspense isLoading={query.isPending} fallback={<AdminUsersTableSkeleton length={PAGE_SIZE} />}>
          {query.error ? (
            <NoResultFoundWrapper
              data={[]}
              title="Couldn't load users"
              message={query.error.message}
              onRetry={() => query.refetch()}
            >
              {null}
            </NoResultFoundWrapper>
          ) : (
            <NoResultFoundWrapper
              data={users}
              icon={<UsersRound className="size-9" aria-hidden="true" />}
              title="No users found"
              message={
                debouncedSearch
                  ? "Try a different name or email."
                  : "Registered customers and technicians will appear here."
              }
            >
              <div className="flex flex-col gap-6">
                <UsersTable users={users} onToggleStatus={setPendingAction} />
                <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
              </div>
            </NoResultFoundWrapper>
          )}
        </CustomSuspense>
      </section>

      <UserStatusConfirmModal
        accessToken={accessToken ?? ""}
        isOpen={Boolean(pendingAction)}
        onOpenChange={(open) => {
          if (!open) setPendingAction(null);
        }}
        action={pendingAction}
      />
    </SectionErrorBoundary>
  );
}

function UsersTable({
  users,
  onToggleStatus,
}: {
  users: AdminUser[];
  onToggleStatus: (action: PendingStatusAction) => void;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-215 border-collapse text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
            <th className="py-2.5 pr-4 font-medium">User</th>
            <th className="py-2.5 pr-4 font-medium">Role</th>
            <th className="py-2.5 pr-4 font-medium">Status</th>
            <th className="py-2.5 pr-4 font-medium">Joined</th>
            <th className="py-2.5 pl-4 text-right font-medium">Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => {
            const statusConfig = getUserStatusConfig(user.activeStatus);
            const isBlocked = user.activeStatus === "BLOCKED";

            return (
              <tr key={user.id} className="border-b border-border/60 last:border-0">
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-3">
                    <BaseAvatar name={user.name} size="sm" />
                    <div className="flex min-w-0 flex-col">
                      <span className="truncate text-sm font-semibold text-card-foreground">
                        {user.name}
                      </span>
                      <span className="truncate text-xs text-muted-foreground">{user.email}</span>
                    </div>
                  </div>
                </td>
                <td className="py-3 pr-4 text-muted-foreground">{user.role}</td>
                <td className="py-3 pr-4">
                  <Badge tone={statusConfig.tone} size="sm">
                    {statusConfig.label}
                  </Badge>
                </td>
                <td className="py-3 pr-4 text-muted-foreground tabular-nums">
                  {DATE_FORMAT.format(new Date(user.createdAt))}
                </td>
                <td className="py-3 pl-4 text-right">
                  <BaseButton
                    size="sm"
                    intent={isBlocked ? "outline" : "danger"}
                    onClick={() =>
                      onToggleStatus({
                        userId: user.id,
                        userName: user.name,
                        nextStatus: isBlocked ? "ACTIVE" : "BLOCKED",
                      })
                    }
                  >
                    {isBlocked ? "Unblock" : "Block"}
                  </BaseButton>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
