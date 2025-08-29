import { Keyword } from "Page/Admin/Keywords/keyword.interface";

export interface Role {
  id: string | undefined;
  name: string | undefined;
}

export interface User {
  email: string;
  id: string;
  username?: string | null;
  keywords?: Keyword[] | null;
  role?: Role | null;
  deactivated?: boolean;
}

export interface PaginatedUsers {
  total: number;
  users: User[];
}
export interface CreateAdminPayload {
  emails: string[];
}