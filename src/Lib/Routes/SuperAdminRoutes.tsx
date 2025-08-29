import { dashboardRoutes } from './DashboardRoutes';

export const superAdminRoutes = {
  superAdmin: {
    category: {
      list: {
        path: `${dashboardRoutes.path}/super-admin/category/list`,
      },
    },
    user: {
      list: {
        path: `${dashboardRoutes.path}/super-admin/user/list`,
      },
      details: {
        path: `${dashboardRoutes.path}/super-admin/user/details/:userEmail`,
        fullPath: (userEmail?: string) =>
          `${dashboardRoutes.path}/super-admin/user/details/${userEmail}`,
      },
    },
  },
};
