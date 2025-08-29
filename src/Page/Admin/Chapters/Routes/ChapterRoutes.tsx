import React from 'react';
import { Route } from 'react-router-dom';

import { adminRoutes } from 'Lib/Routes/AdminRoutes';

const ChapterList = React.lazy(() => import('../ChapterList'));
const AllVideoList = React.lazy(() => import('Page/Admin/Videos/AllVideoList'));
const ChapterCreateUpdateForm = React.lazy(() => import('../ChapterCreateUpdateForm'));

export const ChapterRoutes = [
  <Route key='chapterRoutes'>
    <Route
      path={adminRoutes.admin.course.chapter.list.path}
      element={<ChapterList />}
    />
    <Route
      path={adminRoutes.admin.course.chapter.create.path}
      element={<ChapterCreateUpdateForm />}
    />
    <Route
      path={adminRoutes.admin.course.chapter.update.path}
      element={<ChapterCreateUpdateForm />}
    />
    <Route
      path={adminRoutes.admin.course.chapter.videoList.path}
      element={<AllVideoList />}
    />
  </Route>,
];
