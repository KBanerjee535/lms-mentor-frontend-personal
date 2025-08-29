import { useMutation } from '@apollo/client';
import { useForm, zodResolver } from '@mantine/form';
import { z } from 'zod';
import { toast } from 'react-toastify';

import { forgetPasswordMutation } from '../graphql/forgetPassword.mutation';
import { emailValidationSchema } from 'Lib/emailValidationSchema';
import { ForgetPasswordPayload } from '../forgetPassword.interface';
import { messages } from 'Lib/messages';

export default function useForgetPassword() {
  const schema = z.object({
    email: emailValidationSchema,
  });
  const forgetPasswordForm = useForm<ForgetPasswordPayload>({
    initialValues: {
      email: '',
    },
    validate: zodResolver(schema),
  });

  const [forgetPassword, { loading: forgetPasswordLoading }] = useMutation(
    forgetPasswordMutation
  );

  const onSubmit = (data: ForgetPasswordPayload) => {
    forgetPassword({
      variables: {
        forgotPasswordInput: {
          email: data.email,
        },
      },
      onCompleted: () => {
        toast.success(messages.successMessage.emailSent(data.email));
      },
      onError: (e) => {
        toast.error(e.message);
      },
    });
  };
  return {
    forgetPasswordForm,
    onSubmit,
    forgetPasswordLoading,
  };
}
