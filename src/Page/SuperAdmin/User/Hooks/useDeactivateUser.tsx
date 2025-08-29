import { useMutation } from '@apollo/client';
import { toast } from 'react-toastify';

import { deactivateUserBySuperAdmin } from '../graphql/deactivateUser.mutation';

export default function useDeactivateUser() {
  const [deactivateUser, { loading: deactivateUserLoadingState }] = useMutation(
    deactivateUserBySuperAdmin
  );

  const handleToggleUser = (userId: string) => {
    deactivateUser({
      variables: {
        deactivateUserInput: userId,
      },
      onCompleted: (d) => {
        if (d) {
          toast.success(d.deactivateUser.success);
        }
      },
      onError: (e) => {
        toast.error(e.message);
      },
    });
  };
  return {
    deactivateUser,
    deactivateUserLoadingState,
    handleToggleUser,
  };
}
