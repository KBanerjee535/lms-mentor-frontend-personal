import { Route } from 'react-router-dom';

import { adminRoutes } from 'Lib/Routes/AdminRoutes';
import ResetPassword from '../ResetPassword';

export const ResetPasswordRoutes = [
  <Route key='resetPasswordRoutes'>
    <Route
      path={adminRoutes.admin.resetPassword.path}
      element={<ResetPassword />}
    />
  </Route>,
];
