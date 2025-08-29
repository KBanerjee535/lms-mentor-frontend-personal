import React from 'react';
import { Route } from 'react-router-dom';

import { userRoutes } from 'Lib/Routes/UserRoutes';
import CourseLibraryList from '../MyLibrary/CourseLibraryList';
import PermissionGuard from 'Lib/Guards/PermissionGuard';
import { UserRoleType } from 'Page/Auth/Login/login.interface';
import PurchaseHistory from '../MyLibrary/PurchaseHistory';
import { AuthGuard } from 'Lib/Guards/AuthGuard';
import routes from 'Lib/Routes/Routes';

const CourseList = React.lazy(() => import('../CourseList'));
const CourseDetails = React.lazy(() => import('../CourseDetails'));
const ResetPassword = React.lazy(
  () => import('Page/Admin/ResetPassword/ResetPassword')
);
const Profile = React.lazy(() => import('../Profile'));
const PurchaseDetails = React.lazy(() => import('../PurchaseDetails'));
const Wishlist = React.lazy(() => import('../MyLibrary/Wishlist'));
const Notification = React.lazy(() => import('../Notification/Notification'));
const UserDashboardPage = React.lazy(
  () => import('Page/Dashboard/UserDashboard')
);

export const UserCourseRoutes = [
  <Route key='userCourseRoutes'>
    <Route
      path={routes.userDashboard.path}
      element={<UserDashboardPage />}>
      <Route
        path={routes.userDashboard.path}
        element={<AuthGuard />}>
        <Route
          element={
            <PermissionGuard
              permissionName='COURSE_MANAGEMENT'
              capability='VIEW'
              roles={[UserRoleType.ENDUSER]}
            />
          }>
          <Route
            path={userRoutes.user.course.list.path}
            element={<CourseList />}
          />

          <Route
            path={userRoutes.user.course.details.path}
            element={<CourseDetails />}
          />
          <Route
            path={userRoutes.user.myLearning.courseDetails.path}
            element={<CourseDetails />}
          />
        </Route>

        <Route
          element={
            <PermissionGuard
              permissionName='WISHLIST'
              capability='VIEW'
              roles={[UserRoleType.ENDUSER]}
            />
          }>
          <Route
            path={userRoutes.user.myLearning.wishlist.path}
            element={<Wishlist />}
          />
        </Route>

        <Route
          path={userRoutes.user.profile.path}
          element={<Profile />}
        />
        <Route
          path={userRoutes.user.purchaseHistory.path}
          element={<PurchaseHistory />}
        />
        <Route
          path={userRoutes.user.myLearning.courseLibrary.path}
          element={<CourseLibraryList />}
        />

        <Route
          path={userRoutes.user.notification.path}
          element={<Notification />}
        />
      </Route>
    </Route>

    <Route
      path='/'
      element={<UserDashboardPage />}>
      <Route
        path='/'
        element={<AuthGuard />}>
        <Route
          path={userRoutes.user.resetPassword.path}
          element={<ResetPassword />}
        />
      </Route>
    </Route>

    <Route
      path='/'
      element={<UserDashboardPage />}>
      <Route
        path='/'
        element={<AuthGuard />}>
        <Route
          path={userRoutes.user.purchaseDetails.path}
          element={<PurchaseDetails />}
        />
      </Route>
    </Route>
  </Route>,
];
