import { useLazyQuery, useMutation } from '@apollo/client';
import { useForm, zodResolver } from '@mantine/form';
import { z } from 'zod';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { useEffect } from 'react';

import { emailValidationSchema } from 'Lib/emailValidationSchema';
import { passwordValidationSchema } from 'Lib/passwordValidationSchema';
import { LoginPayload } from '../login.interface';
import { loginMutation } from '../graphql/login.mutation';
import { currentUserQuery } from '../graphql/currentUser.query';
import appConfig from 'Lib/appConfig';
import { userSliceActions } from 'Lib/Store/User/User.Slice';
import { messages } from 'Lib/messages';
import { appStore } from 'Lib/appStore';
import { getPermissionQuery } from 'Lib/graphql/getPrivilege.query';
import { helperSliceActions } from 'Lib/Store/Helper/Helper.Slice';

const loginSchema = z.object({
  email: emailValidationSchema,
  password: passwordValidationSchema
});

export default function useLogin() {
  const storeData = appStore.get();
  const token = localStorage.getItem(appConfig.storage.token);
  const dispatch = useDispatch();

  const [currentUser] = useLazyQuery(currentUserQuery);
  const [getPrivilege] = useLazyQuery(getPermissionQuery);


  const loginForm = useForm<LoginPayload>({
    initialValues: {
      email: '',
      password: ''
    },
    validate: zodResolver(loginSchema)
  });

  const [loginToAccount, { loading: loadingStateForLogin, data }] =
    useMutation(loginMutation);

  const onSubmit = (data: LoginPayload) => {
    loginToAccount({
      variables: {
        loginUserInput: data
      },
      onCompleted: (d) => {
        storeData.token = String(d.login.access_token);
        localStorage.setItem(appConfig.storage.token, storeData.token);
        localStorage.setItem(appConfig.storage.apiURL, appConfig.api.graphql)
        localStorage.setItem(
          appConfig.storage.refreshToken,
          d.login.refresh_token
        );
        toast.success(messages.successMessage.login);
        dispatch(userSliceActions.login(data));
      },
      onError: (e) => toast.error(e.message)
    });
  };

  useEffect(() => {
    if (token) {
      currentUser({
        onCompleted: (value) => {
          if (value) {
            storeData.user = value;
            localStorage.setItem(
              appConfig.storage.user,
              JSON.stringify(storeData.user)
            );

            dispatch(userSliceActions.getCurrentUser());
            dispatch(helperSliceActions.getRedirectUrl());
          }
        },
        onError: (e) => toast.error(e.message),
      });
      getPrivilege({
        onCompleted: (d) => {
          storeData.privileges = d.getpermissions;
          localStorage.setItem(
            appConfig.storage.privileges,
            JSON.stringify(d.getpermissions)
          );
          dispatch(userSliceActions.getPrivileges());
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return { loginForm, onSubmit, loadingStateForLogin, data };
}
