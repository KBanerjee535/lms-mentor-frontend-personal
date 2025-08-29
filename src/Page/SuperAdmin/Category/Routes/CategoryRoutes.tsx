import React from 'react';
import { Route } from 'react-router-dom';

import { superAdminRoutes } from 'Lib/Routes/SuperAdminRoutes';
import PermissionGuard from 'Lib/Guards/PermissionGuard';
import { UserRoleType } from 'Page/Auth/Login/login.interface';

const CategoryList = React.lazy(() => import('../CategoryList'));

export const CategoryRoutes = [
  <Route key='categoryRoutes' element={
    <PermissionGuard
      permissionName='CATEGORY_MANAGEMENT'
      capability='VIEW'
      roles={[UserRoleType.ADMIN, UserRoleType.SUPERADMIN]}
    />
  }>
    <Route
      path={superAdminRoutes.superAdmin.category.list.path}
      element={<CategoryList />}
    />
  </Route>,
];
