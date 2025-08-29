import { useEffect } from 'react';

import LoadingOverLay from '../Components/Loading/LoadingOverLay';
import { helperSliceActions } from '../Lib/Store/Helper/Helper.Slice';
import { useAppDispatch, useAppSelector } from '../Lib/Store/hooks';
import { authRoutes } from 'Lib/Routes/AuthRoutes';
import { adminRoutes } from 'Lib/Routes/AdminRoutes';
import { UserRoleType } from './Auth/Login/login.interface';
import { userRoutes } from 'Lib/Routes/UserRoutes';

/**
 * It checks if the user is logged in, if so, it sets the redirect url to the user's profile page, if not, it sets the
 * redirect url to the login page
 * This page is only for redirect purposes
 */

export default function Index() {
  const user = useAppSelector((state) => state.user);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (user) {
      if (user?.currentUser?.account?.role === UserRoleType.ENDUSER) {
        dispatch(
          helperSliceActions.setRedirectUrl(userRoutes.user.course.list.path)
        );
      } else {
        dispatch(
          helperSliceActions.setRedirectUrl(adminRoutes.admin.course.list.path)
        );
      }
    } else {
      dispatch(helperSliceActions.setRedirectUrl(authRoutes.auth.login.path));
    }
  }, [user, dispatch]);

  return <LoadingOverLay />;
}
