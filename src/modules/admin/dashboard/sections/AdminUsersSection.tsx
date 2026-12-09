"use client";

import { useState } from "react";
import { Search, UsersRound, UserRound, Wrench } from "lucide-react";
import { Input } from "@/components/ui/input";
import { BaseAvatar } from "@/design-system/image/variation/avatar/BaseAvatar";
import { BaseButton } from "@/design-system/button/BaseButton";
import { DashboardDataTable } from "@/design-system/dashboard/DashboardDataTable";
import { DashboardKpiStrip } from "@/design-system/dashboard/DashboardKpiStrip";
import { DashboardPageHeader } from "@/design-system/dashboard/DashboardPageHeader";
import { DashboardStatusPill } from "@/design-system/dashboard/DashboardStatusPill";
import { SectionErrorBoundary } from "@/design-system/layout/wrapper/error/SectionErrorBoundary";
import { CustomSuspense } from "@/design-system/layout/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/design-system/placeholder/no-result-found-wrapper/NoResultFoundWrapper";
import { BaseSkeleton } from "@/design-system/placeholder/skeleton/BaseSkeleton";
import { Pagination } from "@/design-system/pagination/offset/Pagination";
import { useDebounce } from "@/design-system/hook/useDebounce";
import type { AdminUser, AdminUserActiveStatus } from "@/modules/admin/shared/types/admin.types";
import { useAdminUserListQuery } from "../services/queries/admin-user.service.hooks";
import { getUserStatusConfig } from "../util/getUserStatusConfig";
import { UserStatusConfirmModal } from "../components/UserStatusConfirmModal";

const PAGE_SIZE = 20;
const DATE_FORMAT = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" });

interface PendingStatusAction {
  userId: string;
  userName: string;
  nextStatus: AdminUserActiveStatus;
}

export function AdminUsersSection() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [pendingAction, setPendingAction] = useState<PendingStatusAction | null>(null);
  const debouncedSearch = useDebounce(search, 400);
  const query = useAdminUserListQuery({ page, limit: PAGE_SIZE, searchTerm: debouncedSearch });
  const users = query.data?.data ?? [];
  const total = query.data?.meta.total ?? 0;
  const totalPages = query.data?.meta.totalPage ?? 1;
  const technicians = users.filter((user) => user.role === "TECHNICIAN").length;
  const customers = users.filter((user) => user.role === "CUSTOMER").length;

  return (
    <SectionErrorBoundary sectionName="Users">
      <div className="flex flex-col gap-5">
        <DashboardPageHeader
          title="Users"
          subtitle={query.data ? `${total.toLocaleString()} registered users` : undefined}
          action={(
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <Input
                type="search"
                value={search}
                onChange={(event) => { setSearch(event.target.value); setPage(1); }}
                placeholder="Search by name or email"
                className="pl-10"
              />
            </div>
          )}
        />

        {!query.data ? <BaseSkeleton className="h-28 w-full rounded-card" /> : <DashboardKpiStrip items={[
          { label: "Registered users", value: total.toLocaleString(), icon: <UsersRound className="size-4" aria-hidden="true" /> },
          { label: "Technicians", value: technicians.toLocaleString(), detail: "On this page", icon: <Wrench className="size-4" aria-hidden="true" /> },
          { label: "Customers", value: customers.toLocaleString(), detail: "On this page", icon: <UserRound className="size-4" aria-hidden="true" /> },
        ]} />}

        <CustomSuspense isLoading={query.isPending} fallback={<BaseSkeleton className="h-80 w-full rounded-card" />}>
          {query.error ? (
            <NoResultFoundWrapper data={[]} title="Couldn't load users" message={query.error.message} onRetry={() => query.refetch()}>
              {null}
            </NoResultFoundWrapper>
          ) : (
            <NoResultFoundWrapper
              data={users}
              icon={<UsersRound className="size-9" aria-hidden="true" />}
              title="No users found"
              message={debouncedSearch ? "Try a different name or email." : "Registered customers and technicians will appear here."}
            >
              <div className="flex flex-col gap-5">
                <UsersTable users={users} onToggleStatus={setPendingAction} />
                <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
              </div>
            </NoResultFoundWrapper>
          )}
        </CustomSuspense>
      </div>

      <UserStatusConfirmModal
        isOpen={Boolean(pendingAction)}
        onOpenChange={(open) => { if (!open) setPendingAction(null); }}
        action={pendingAction}
      />
    </SectionErrorBoundary>
  );
}

function UsersTable({ users, onToggleStatus }: { users: AdminUser[]; onToggleStatus: (action: PendingStatusAction) => void }) {
  return (
    <>
      <div className="flex flex-col gap-3 md:hidden">
        {users.map((user) => <UserCard key={user.id} user={user} onToggleStatus={onToggleStatus} />)}
      </div>
      <div className="hidden md:block">
        <DashboardDataTable>
          <table className="w-full min-w-[780px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50 text-left font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                <th className="px-5 py-3 font-medium">User</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Joined</th>
                <th className="px-5 py-3 text-right font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-border/70 transition-colors last:border-0 hover:bg-muted/30">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3"><BaseAvatar name={user.name} size="sm" /><div className="flex min-w-0 flex-col"><span className="truncate font-semibold text-card-foreground">{user.name}</span><span className="truncate text-xs text-muted-foreground">{user.email}</span></div></div>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{user.role}</td>
                  <td className="px-5 py-3"><UserStatusPill user={user} /></td>
                  <td className="px-5 py-3 text-muted-foreground tabular-nums">{DATE_FORMAT.format(new Date(user.createdAt))}</td>
                  <td className="px-5 py-3 text-right"><UserStatusAction user={user} onToggleStatus={onToggleStatus} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </DashboardDataTable>
      </div>
    </>
  );
}

function UserCard({ user, onToggleStatus }: { user: AdminUser; onToggleStatus: (action: PendingStatusAction) => void }) {
  return (
    <article className="rounded-card border border-border bg-card p-4 shadow-card">
      <div className="flex items-start gap-3">
        <BaseAvatar name={user.name} size="sm" />
        <div className="min-w-0 flex-1"><p className="truncate font-semibold text-card-foreground">{user.name}</p><p className="truncate text-xs text-muted-foreground">{user.email}</p></div>
        <UserStatusPill user={user} />
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-sm"><span className="text-muted-foreground">{user.role} · Joined {DATE_FORMAT.format(new Date(user.createdAt))}</span><UserStatusAction user={user} onToggleStatus={onToggleStatus} /></div>
    </article>
  );
}

function UserStatusPill({ user }: { user: AdminUser }) {
  const config = getUserStatusConfig(user.activeStatus);
  return <DashboardStatusPill label={config.label} tone={config.tone} />;
}

function UserStatusAction({ user, onToggleStatus }: { user: AdminUser; onToggleStatus: (action: PendingStatusAction) => void }) {
  if (user.role === "ADMIN") return <span className="text-xs text-muted-foreground">—</span>;
  const isBlocked = user.activeStatus === "BLOCKED";
  return (
    <BaseButton
      size="sm"
      intent={isBlocked ? "outline" : "danger"}
      onClick={() => onToggleStatus({ userId: user.id, userName: user.name, nextStatus: isBlocked ? "ACTIVE" : "BLOCKED" })}
    >
      {isBlocked ? "Unblock" : "Block"}
    </BaseButton>
  );
}
