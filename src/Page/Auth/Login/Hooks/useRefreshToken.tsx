import { useEffect } from 'react';
import { useMutation } from '@apollo/client';
import { toast } from 'react-toastify';

import { refreshTokenMutation } from '../graphql/refreshToken.mutation';
import appConfig from 'Lib/appConfig';
import { userSliceActions } from 'Lib/Store/User/User.Slice';
import { appStore } from 'Lib/appStore';
import { useAppDispatch } from 'Lib/Store/hooks';

export function useRefreshToken() {
  const storeData = appStore.get();
  const dispatch = useAppDispatch();
  const [refreshTokenMutationCall] = useMutation(refreshTokenMutation);

  const refreshToken = (oldRefreshToken: string) => {
    refreshTokenMutationCall({
      variables: {
        refreshToAccessTokenInput: {
          refreshToken: oldRefreshToken,
        },
      },
      onCompleted: (d) => {
        if (d.refreshToAccessToken) {
          localStorage.setItem(
            appConfig.storage.token,
            d.refreshToAccessToken.access_token
          );
          localStorage.setItem(
            appConfig.storage.refreshToken,
            d.refreshToAccessToken.refresh_token
          );
        }
      },
      onError: (e) => toast.error(e.message),
    });
  };

  // Load current user data on page refresh
  useEffect(() => {
    if (localStorage.getItem(appConfig.storage.token)) {
      dispatch(userSliceActions.getCurrentUser());
      dispatch(userSliceActions.getPrivileges());
    }
  }, [dispatch, storeData.token, storeData.user]);

  useEffect(() => {
    const handleTokenRefresh = () => {
      const oldRefreshToken = localStorage.getItem(
        appConfig.storage.refreshToken
      );

      if (oldRefreshToken) {
        refreshToken(oldRefreshToken);
      }
    };

    handleTokenRefresh();

    const intervalId = setInterval(handleTokenRefresh, 600000); // 600,000 ms = 10 min

    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <></>;
}
