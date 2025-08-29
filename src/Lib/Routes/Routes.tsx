import { dashboardRoutes } from './DashboardRoutes';
import { userDashboardRoutes } from './UserDashboardRoutes';

export const routes = {
  home: {
    path: '/',
  },
  app: {
    path: '/app',
  },
  unauthorized: {
    path: '/unauthorized',
  },
  dashboard: dashboardRoutes,
  userDashboard: userDashboardRoutes
};

export default routes;
