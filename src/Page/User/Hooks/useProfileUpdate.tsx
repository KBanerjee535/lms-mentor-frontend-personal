import { useForm, zodResolver } from '@mantine/form';
import { z } from 'zod';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { useLazyQuery, useMutation } from '@apollo/client';

import { nameValidationSchema } from 'Lib/nameValidationSchema';
import { ProfileUpdatePayload } from '../endUser.interface';
import { updateProfileMutation } from '../graphql/updateProfile.mutation';
import { messages } from 'Lib/messages';
import { currentUserQuery } from 'Page/Auth/Login/graphql/currentUser.query';
import { appStore } from 'Lib/appStore';
import appConfig from 'Lib/appConfig';
import { userSliceActions } from 'Lib/Store/User/User.Slice';

export default function useProfileUpdate() {
  const storeData = appStore.get();
  const dispatch = useDispatch();

  const profileUpdateSchema = z.object({
    name: nameValidationSchema,
    username: nameValidationSchema,
    keywords: z.array(z.string().uuid()).optional(),
  });
  const profileUpdateForm = useForm<ProfileUpdatePayload>({
    initialValues: {
      name: '',
      username: '',
      keywords: [],
    },
    validate: zodResolver(profileUpdateSchema),
  });
  const [currentUser] = useLazyQuery(currentUserQuery);

  const [updateProfile, { loading: updateProfileLoadingState }] = useMutation(
    updateProfileMutation,
    {
      onError: (e) => toast.error(e.message),
    }
  );
  const onSubmit = (data: ProfileUpdatePayload) => {
    updateProfile({
      variables: {
        updateProfileInput: {
          username: data.username,
          name: data.name,
          keywords: data.keywords,
        },
      },
      onCompleted: (d) => {
        if (d.updateprofile) {
          currentUser({
            onCompleted: (value) => {
              if (value) {
                storeData.user = value;
                localStorage.setItem(
                  appConfig.storage.user,
                  JSON.stringify(storeData.user)
                );

                dispatch(userSliceActions.getCurrentUser());
              }
            },
            onError: (e) => toast.error(e.message),
          });
          toast.success(messages.successMessage.updateProfile);
        }
      },
      onError: (e) => toast.error(e.message),
    });
  };
  return {
    profileUpdateForm,
    updateProfileLoadingState,
    onSubmit,
  };
}
