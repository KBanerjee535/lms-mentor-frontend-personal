import React from 'react';
import { Route } from 'react-router-dom';

import { adminRoutes } from 'Lib/Routes/AdminRoutes';

const AllVideoList = React.lazy(() => import('../AllVideoList'));
const VideoUploadForm = React.lazy(() => import('../VideoUploadForm'));

export const VideoRoutes = [
  <Route key='videoRoutes'>
    <Route
      path={adminRoutes.admin.video.list.path}
      element={<AllVideoList />}
    />
    <Route
      path={adminRoutes.admin.video.create.path}
      element={<VideoUploadForm />}
    />
  </Route>,
];
