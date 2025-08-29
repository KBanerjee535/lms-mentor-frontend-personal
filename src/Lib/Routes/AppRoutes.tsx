import React, { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

import routes from './Routes';
import { AuthRoutes } from 'Page/Auth/AuthRoutes';
import { CourseRoutes } from 'Page/Admin/Course/Routes/CourseRoutes';
import LoadingOverLay from 'Components/Loading/LoadingOverLay';
import { authRoutes } from './AuthRoutes';
import { AuthGuard } from 'Lib/Guards/AuthGuard';
import { KeywordRoutes } from 'Page/Admin/Keywords/Routes/KeywordRoutes';
import { CategoryRoutes } from 'Page/SuperAdmin/Category/Routes/CategoryRoutes';
import { ChapterRoutes } from 'Page/Admin/Chapters/Routes/ChapterRoutes';
import { VideoRoutes } from 'Page/Admin/Videos/Routes/VideoRoutes';
import { UserRoutes } from 'Page/SuperAdmin/User/Routes/UserRoutes';
import { UserCourseRoutes } from 'Page/User/Routes/UserCourseRoutes';
import { ResetPasswordRoutes } from 'Page/Admin/ResetPassword/Routes/ResetPasswordRoutes';
import { useRefreshToken } from 'Page/Auth/Login/Hooks/useRefreshToken';
import { PurchaseRecordsRoutes } from 'Page/Admin/PurchaseRecords/Routes/PurchaseRecordsRoutes';
import { adminRoutes } from './AdminRoutes';
import NoInternetConnection from 'Page/NoInternetConnection';

const DashboardPage = React.lazy(() => import('Page/Dashboard/DashboardPage'));

const Profile = React.lazy(() => import('Page/User/Profile'));
const LogoutPage = React.lazy(() => import('Page/Auth/LogoutPage'));

const NotFound = React.lazy(() => import('Page/NotFoundPage'));
const IndexPage = React.lazy(() => import('Page/Index'));

export default function AppRoutes() {
  useRefreshToken();

  return (
    <div>
      <NoInternetConnection>
        <Suspense fallback={<LoadingOverLay />}>
          <Routes>
            <Route
              path={routes.home.path}
              element={<IndexPage />}
            />

            {AuthRoutes}
            {UserCourseRoutes}

            <Route
              path={routes.dashboard.path}
              element={<DashboardPage />}>
              <Route
                path={routes.dashboard.path}
                element={<AuthGuard />}>
                <Route
                  path={adminRoutes.admin.profile.path}
                  element={<Profile />}
                />

                {CourseRoutes}
                {KeywordRoutes}
                {CategoryRoutes}
                {ChapterRoutes}
                {VideoRoutes}
                {UserRoutes}
                {ResetPasswordRoutes}
                {PurchaseRecordsRoutes}
              </Route>
            </Route>

            <Route
              path='*'
              element={<NotFound />}
            />
            <Route
              path={authRoutes.auth.logout.path}
              element={<LogoutPage />}
            />
          </Routes>
        </Suspense>
      </NoInternetConnection>
    </div>
  );
}
