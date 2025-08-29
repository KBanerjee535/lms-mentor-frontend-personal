import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useLazyQuery } from '@apollo/client';
import { toast } from 'react-toastify';

import { userDetailsQuery } from '../graphql/getUserDetails.query';
import { User } from '../user.interface';

export default function useGetUserDetails() {
  const params = useParams();
  const [user, setUser] = useState<User>();
  const [viewUser, { loading: loadingStateForUserDetails }] =
    useLazyQuery(userDetailsQuery);

  useEffect(() => {
    if (params.userEmail) {
      viewUser({
        variables: {
          email: String(params.userEmail),
        },
        onCompleted: (d) => {
          setUser({
            id: d.user.id,
            email: d.user.email,
            role: d.user.role,
            username: String(d.user.username),
            keywords: d.user.keywords,
          });
        },
        onError: (e) => toast.error(e.message),
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.userEmail]);

  return {
    loadingStateForUserDetails,
    user,
  };
}
