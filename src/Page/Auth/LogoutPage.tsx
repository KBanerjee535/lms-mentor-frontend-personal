import { useEffect } from 'react';

import { userSliceActions } from 'Lib/Store/User/User.Slice';
import { useAppDispatch } from 'Lib/Store/hooks';
import { authRoutes } from 'Lib/Routes/AuthRoutes';

export default function LogoutPage() {
  const dispatch = useAppDispatch();

  function logOut() {
    dispatch(userSliceActions.logout());
    window.location.href = authRoutes.auth.login.path;
  }

  useEffect(() => {
    logOut();
  });

  return <></>;
}
