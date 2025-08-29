import { useMutation } from '@apollo/client';
import { useForm, zodResolver } from '@mantine/form';
import { z } from 'zod';
import { toast } from 'react-toastify';

import { passwordValidationSchema } from 'Lib/passwordValidationSchema';
import { messages } from 'Lib/messages';
import { resetPasswordMutation } from '../graphql/resetPassword.mutation';
import { ResetPasswordPayload } from 'Page/Auth/ForgetPassword/forgetPassword.interface';

export default function useResetPassword() {
  const passwordResetSchema = z.object({
    oldPassword: passwordValidationSchema,
    newPassword: passwordValidationSchema,
  });

  const resetPasswordFrom = useForm({
    initialValues: {
      oldPassword: '',
      newPassword: '',
    },
    validate: zodResolver(passwordResetSchema),
  });

  const [resetPassword, { loading: resetPasswordLoading }] = useMutation(
    resetPasswordMutation
  );

  const onSubmit = (data: ResetPasswordPayload) => {
    resetPassword({
      variables: {
        resetPasswordInput: {
          oldPassword: String(data.oldPassword),
          newPassword: String(data.newPassword),
        },
      },
      onCompleted: () => {
        resetPasswordFrom.reset();
        toast.success(messages.successMessage.resetPassword);
      },

      onError: (e) => toast.error(e.message),
    });
  };

  return {
    resetPasswordFrom,
    onSubmit,
    resetPasswordLoading,
  };
}
