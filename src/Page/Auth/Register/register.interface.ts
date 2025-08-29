export interface RegisterPayload {
  password: string;
  email: string;
  username: string;
}
export interface EmailConfirmation {
  confirmation_token: string;
}