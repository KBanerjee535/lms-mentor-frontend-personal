import { useMutation } from '@apollo/client';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { useLocation } from 'react-router-dom';

import { emailVerificationMutation } from '../graphql/emailVerification.mutation';
import { EmailConfirmation } from '../register.interface';
import appConfig from 'Lib/appConfig';
import { appStore } from 'Lib/appStore';
import useQueryParams from 'Lib/Hooks/useQueryParams';

export default function useEmailVerification() {
  const query: EmailConfirmation = useQueryParams();
  const storeData = appStore.get();
  const [responseData, setResponseData] = useState('');
  const isCalled = useRef(false);
  const location = useLocation();
  const isSetPasswordPage = location.pathname.includes('set-password');

  const [emailVerification, { loading: emailVerifyingLoader }] = useMutation(
    emailVerificationMutation
  );

  useEffect(() => {
    if (!isCalled.current && query.confirmation_token) {
      isCalled.current = true;
      emailVerification({
        variables: {
          tokenConfirmationInput: {
            token: query.confirmation_token,
          },
        },
        onCompleted: (d) => {
          if (d.tokenConfirmation.access_token) {
            if (isSetPasswordPage) {
              storeData.token = String(d.tokenConfirmation.access_token);
              localStorage.setItem(appConfig.storage.token, storeData.token);
            }
            setResponseData(d.tokenConfirmation.access_token);
          }
        },
        onError: (e) => toast.error(e.message),
      });
    }
  }, [
    emailVerification,
    isSetPasswordPage,
    query.confirmation_token,
    storeData,
  ]);

  return {
    emailVerifyingLoader,
    responseData,
  };
}
