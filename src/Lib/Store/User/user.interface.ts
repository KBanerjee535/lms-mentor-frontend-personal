import { AccountResponse } from "Page/Auth/Login/login.interface";

export type Capability = {
  VIEW: number | null;
  CREATE?: number | null;
  EDIT?: number | null;
  DELETE?: number | null;
};

type Permission = {
  LABEL: string;
  ORDER: number;
  CAPABILITIES: Capability;
};

export type PermissionsData = {
  PROFILE: Permission;
  USER_MANAGEMENT: Permission;
  USER_PERMISSION: Permission;
  COURSE_MANAGEMENT: Permission;
  CATEGORY_MANAGEMENT: Permission;
  WISHLIST: Permission;
  KEYWORD_MANAGEMENT: Permission;
  WATCH_HISTORY_MANAGEMENT: Permission;
};

export interface UserSliceState {
  currentUser: null | AccountResponse;
  privileges: PermissionsData | null;
}