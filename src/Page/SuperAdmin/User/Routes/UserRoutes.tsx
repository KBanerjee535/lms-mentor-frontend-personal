import React from 'react';
import { Route } from 'react-router-dom';

import { superAdminRoutes } from 'Lib/Routes/SuperAdminRoutes';
import PermissionGuard from 'Lib/Guards/PermissionGuard';
import { UserRoleType } from 'Page/Auth/Login/login.interface';

const UserList = React.lazy(() => import('../UserList'));
const UserDetails = React.lazy(() => import('../UserDetails'));

export const UserRoutes = [
  <Route
    key='userRoutes'
    element={
      <PermissionGuard
        permissionName='USER_MANAGEMENT'
        capability='VIEW'
        roles={[UserRoleType.SUPERADMIN]}
      />
    }>
    <Route
      path={superAdminRoutes.superAdmin.user.list.path}
      element={<UserList />}
    />
    <Route
      path={superAdminRoutes.superAdmin.user.details.path}
      element={<UserDetails />}
    />
  </Route>,
];
