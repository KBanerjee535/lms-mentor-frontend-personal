import { Keyword } from 'Page/Admin/Keywords/keyword.interface';
export interface LoginPayload {
  email: string;
  password: string;
}

export enum UserRoleType {
  ENDUSER = 'ENDUSER',
  ADMIN = 'ADMIN',
  SUPERADMIN = 'SUPERADMIN'
}

interface User {
  email: string;
  id: string;
  keywords: Keyword[];
  role: UserRoleType;
  username: string;
  name?: string;
}

interface Account {
  role: UserRoleType;
  user: User;
}

export interface AccountResponse {
  account: Account;
}
