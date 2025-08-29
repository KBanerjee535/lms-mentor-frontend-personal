import { Navigate, Outlet } from 'react-router-dom';

import { useAppSelector } from '../Store/hooks';
import { authRoutes } from 'Lib/Routes/AuthRoutes';

export function AuthGuard() {
  const user = useAppSelector((state) => state.user.currentUser);

  if (user) {
    return <Outlet />;
  } else {
    return <Navigate to={authRoutes.auth.login.path} />;
  }
}
