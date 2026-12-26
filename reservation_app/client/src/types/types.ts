import type { ReactNode } from "react";
import type { loginSuccess } from "../reducers/slices/authSlice";

export interface Credentials {
  email: string;
  password: string;
}
export type SessionData= Parameters<typeof loginSuccess>[0]
export interface ProtectedRouteProps {
    children: ReactNode
    isAuthenticated: boolean
}
export interface LoginProps {
  isAuthenticated: boolean;
}
export interface LoginResponse {
  user: { id: string; name: string; email: string };
  token: string;
}
export interface LoginFormValues {
  email: string;
  password: string;
}
export interface NewUser extends Credentials {
  firstName: string
  lastName: string
  phone: number
}
export interface RegisterProps {
  isAuthenticated: boolean
}
export interface RegisterFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phoneNo: number;
  password: string;
  confirmPassword: string;
}
export interface HomeProps {
  isAuthenticated: boolean
}