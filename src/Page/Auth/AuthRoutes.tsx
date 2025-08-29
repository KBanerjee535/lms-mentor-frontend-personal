import React from 'react';
import { Route } from 'react-router-dom';

import { authRoutes } from 'Lib/Routes/AuthRoutes';

const LoginPage = React.lazy(() => import('../../Page/Auth/Login/LoginPage'));
const RegisterPage = React.lazy(
  () => import('../../Page/Auth/Register/RegisterPage')
);
const LogoutPage = React.lazy(() => import('../../Page/Auth/LogoutPage'));
const ResetPassword = React.lazy(
  () => import('./ForgetPassword/ResetPassword')
);
const EmailVerification = React.lazy(
  () => import('./Register/EmailVerification')
);

const ForgetPassword = React.lazy(
  () => import('./ForgetPassword/ForgetPassword')
);

export const AuthRoutes = [
  <Route key='AuthRoutes'>
    <Route
      path={authRoutes.auth.login.path}
      element={<LoginPage />}
    />
    <Route
      path={authRoutes.auth.register.path}
      element={<RegisterPage />}
    />
    <Route
      path={authRoutes.auth.emailVerification.path}
      element={<EmailVerification />}
    />
     <Route
      path={authRoutes.auth.forgetPassword.path}
      element={<ForgetPassword />}
    />
    <Route
      path={authRoutes.auth.setPassword.path}
      element={<ResetPassword />}
    />
    <Route
      path={authRoutes.auth.logout.path}
      element={<LogoutPage />}
    />
  </Route>,
];
