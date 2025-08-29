export interface ForgetPasswordPayload {
  email: string;
}
export interface ForgetPasswordQuery {
  confirmation_token: string;
}
export interface ResetPasswordPayload {
  password?: string;
  confirmPassword?: string;
  newPassword?: string;
  oldPassword?: string;
}