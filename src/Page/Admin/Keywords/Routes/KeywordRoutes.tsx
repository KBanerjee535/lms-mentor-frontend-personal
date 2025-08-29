import React from 'react';
import { Route } from 'react-router-dom';

import { adminRoutes } from 'Lib/Routes/AdminRoutes';
import PermissionGuard from 'Lib/Guards/PermissionGuard';
import { UserRoleType } from 'Page/Auth/Login/login.interface';

const KeywordList = React.lazy(() => import('../KeywordList'));

export const KeywordRoutes = [
  <Route
    key='keywordRoutes'
    element={
      <PermissionGuard
        permissionName='KEYWORD_MANAGEMENT'
        capability='VIEW'
        roles={[UserRoleType.ADMIN, UserRoleType.SUPERADMIN]}
      />
    }>
    <Route
      path={adminRoutes.admin.keyword.list.path}
      element={<KeywordList />}
    />
  </Route>,
];
