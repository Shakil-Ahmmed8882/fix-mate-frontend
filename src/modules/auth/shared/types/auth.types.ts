export type AuthRole = "CUSTOMER" | "TECHNICIAN";

export interface LoginPayload {
  email: string;
  password: string;
}

export type FullAuthRole = AuthRole | "ADMIN";

export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: FullAuthRole;
  };
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role: AuthRole;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  token: string;
  password: string;
}

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  role: FullAuthRole;
  profile?: {
    bio?: string | null;
    address?: string | null;
    profilePhoto?: string | null;
  };
}

export interface UpdateUserPasswordPayload {
  oldPassword: string;
  newPassword: string;
}
