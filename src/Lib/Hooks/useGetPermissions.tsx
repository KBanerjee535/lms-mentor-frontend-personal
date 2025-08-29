import { useAppSelector } from '../Store/hooks';
import { Capability, PermissionsData } from '../Store/User/user.interface';

export function canShowMenu(
  permissionName: keyof PermissionsData,
  capability: keyof Capability,
  permissions?: PermissionsData | null
): boolean {
  if (!permissions || !permissions[permissionName]) {
    return false;
  }

  const permission = permissions[permissionName];
  
  return !!permission?.CAPABILITIES?.[capability];
}

export default function useGetPermissions() {
  const permissions = useAppSelector(
    (state) => state.user.privileges
  ) as PermissionsData;

  // Course
  const showCourseMenu = canShowMenu('COURSE_MANAGEMENT', 'VIEW', permissions);
  const canEditCourse = canShowMenu('COURSE_MANAGEMENT', 'EDIT', permissions); // admin

  // Keyword
  const showKeywordMenu = canShowMenu(
    'KEYWORD_MANAGEMENT',
    'VIEW',
    permissions
  );
  const canCreateKeyword = canShowMenu(
    'KEYWORD_MANAGEMENT',
    'CREATE',
    permissions
  ); // admin

  // Categories
  const showCategoryMenu = canShowMenu(
    'CATEGORY_MANAGEMENT',
    'VIEW',
    permissions
  );
  const canEditCategory = canShowMenu(
    'CATEGORY_MANAGEMENT',
    'EDIT',
    permissions
  ); // super admin

  // User
  const showUserMenu = canShowMenu('USER_MANAGEMENT', 'VIEW', permissions); // Super Admin can access all the features

  return {
    showCourseMenu,
    showKeywordMenu,
    showUserMenu,
    canEditCourse,
    showCategoryMenu,
    canEditCategory,
    canCreateKeyword,
  };
}
