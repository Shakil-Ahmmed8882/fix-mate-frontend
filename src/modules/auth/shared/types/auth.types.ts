export type AuthRole = "CUSTOMER" | "TECHNICIAN";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthSession {
  accessToken: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: AuthRole | "ADMIN";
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
