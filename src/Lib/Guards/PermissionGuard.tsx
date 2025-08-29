import { Navigate, Outlet } from 'react-router-dom';
import { Loader } from '@mantine/core';

import { canShowMenu } from 'Lib/Hooks/useGetPermissions';
import { authRoutes } from 'Lib/Routes/AuthRoutes';
import { useAppSelector } from 'Lib/Store/hooks';
import { Capability, PermissionsData } from 'Lib/Store/User/user.interface';
import { UserRoleType } from 'Page/Auth/Login/login.interface';

export default function PermissionGuard({
  permissionName,
  capability,
  roles,
}: {
  permissionName: keyof PermissionsData;
  capability?: keyof Capability;
  roles?: string[];
}) {
  const user = useAppSelector((state) => state.user.currentUser);
  const permissions = useAppSelector(
    (state) => state.user.privileges
  ) as PermissionsData;

  const canView = canShowMenu(
    permissionName,
    capability || 'VIEW',
    permissions
  );

  const hasValidRole = roles
    ? roles.includes(user?.account.role as UserRoleType)
    : true;

  const isLoading = !user && !permissions;

  if (isLoading) {
    return <Loader />;
  }

  if (canView && hasValidRole) {
    return <Outlet />;
  } else {
    return <Navigate to={authRoutes.auth.login.path} />;
  }
}
