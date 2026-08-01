export type AdminUserRole = "CUSTOMER" | "TECHNICIAN" | "ADMIN";

export type AdminUserActiveStatus = "ACTIVE" | "BLOCKED";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: AdminUserRole;
  activeStatus: AdminUserActiveStatus;
  createdAt: string;
}

export interface AdminUserListParams {
  page: number;
  limit: number;
}

export interface UpdateAdminUserStatusPayload {
  activeStatus: AdminUserActiveStatus;
}
