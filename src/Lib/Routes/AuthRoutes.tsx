import queryString from 'query-string';

import { EmailConfirmation } from 'Page/Auth/Register/register.interface';
import { ForgetPasswordQuery } from 'Page/Auth/ForgetPassword/forgetPassword.interface';

export const authRoutes = {
  auth: {
    login: {
      path: '/login',
    },
    register: {
      path: '/register',
    },
    emailVerification: {
      path: 'token',
      fullPath: (query: EmailConfirmation) =>
        `/token?${queryString.stringify(query)}`,
    },
    forgetPassword: {
      path: '/forget-password',
    },
    resetPassword: {
      path: 'forgotpasswordconfirmation',
      fullPath: (query: ForgetPasswordQuery) =>
        `/forgotpasswordconfirmation?${queryString.stringify(query)}`,
    },
    setPassword: {
      path: 'set-password',
      fullPath: (query: ForgetPasswordQuery) =>
        `/set-password?${queryString.stringify(query)}`,
    },
    logout: {
      path: '/logout',
    },
  },
};
