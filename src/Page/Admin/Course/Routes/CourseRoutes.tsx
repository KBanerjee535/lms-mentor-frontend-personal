import React from 'react';
import { Route } from 'react-router-dom';

import { adminRoutes } from 'Lib/Routes/AdminRoutes';
import PermissionGuard from 'Lib/Guards/PermissionGuard';
import { UserRoleType } from 'Page/Auth/Login/login.interface';

const CourseList = React.lazy(() => import('../CourseList'));
const CourseCreateEditForm = React.lazy(
  () => import('../CourseCreateEditForm')
);
const CourseDetails = React.lazy(() => import('../CourseDetails'));

export const CourseRoutes = [
  <Route key='courseRoutes'>
    <Route
      element={
        <PermissionGuard
          permissionName='COURSE_MANAGEMENT'
          capability='VIEW'
          roles={[UserRoleType.ADMIN, UserRoleType.SUPERADMIN]}
        />
      }>
      <Route
        path={adminRoutes.admin.course.list.path}
        element={<CourseList />}
      />
    </Route>
    <Route
      element={
        <PermissionGuard
          permissionName='COURSE_MANAGEMENT'
          capability='CREATE'
        />
      }>
      <Route
        path={adminRoutes.admin.course.create.path}
        element={<CourseCreateEditForm />}
      />
    </Route>

    <Route
      element={
        <PermissionGuard
          permissionName='COURSE_MANAGEMENT'
          capability='EDIT'
        />
      }>
      <Route
        path={adminRoutes.admin.course.update.path}
        element={<CourseCreateEditForm />}
      />
      <Route
        path={adminRoutes.admin.course.details.path}
        element={<CourseDetails />}
      />
    </Route>
  </Route>,
];
