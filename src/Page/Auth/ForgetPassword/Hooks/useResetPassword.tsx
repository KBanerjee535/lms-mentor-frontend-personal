import { useMutation } from '@apollo/client';
import { useForm, zodResolver } from '@mantine/form';
import { z } from 'zod';
import { toast } from 'react-toastify';
import { useLocation, useNavigate } from 'react-router-dom';

import { authRoutes } from 'Lib/Routes/AuthRoutes';
import { passwordValidationSchema } from 'Lib/passwordValidationSchema';
import { messages } from 'Lib/messages';
import { validateForgetPasswordMutation } from '../graphql/validateForgetPassword.mutation';
import {
  ForgetPasswordQuery,
  ResetPasswordPayload,
} from '../forgetPassword.interface';
import { setPasswordMutation } from 'Page/SuperAdmin/User/graphql/setPassword.mutation';
import useQueryParams from 'Lib/Hooks/useQueryParams';

export default function useResetPassword() {
  const location = useLocation();
  const query: ForgetPasswordQuery = useQueryParams();
  const navigate = useNavigate();

  const passwordResetSchema = z
    .object({
      password: passwordValidationSchema,
      confirmPassword: passwordValidationSchema,
    })
    .superRefine(({ confirmPassword, password }, ctx) => {
      if (confirmPassword !== password) {
        ctx.addIssue({
          code: 'custom',
          message: messages.errorMessages.passwordPattern,
          path: ['confirmPassword'],
        });
      }
    });
  const resetPasswordFrom = useForm({
    initialValues: {
      password: '',
      confirmPassword: '',
    },
    validate: zodResolver(passwordResetSchema),
  });

  const [resetPassword, { loading: resetPasswordLoading }] = useMutation(
    validateForgetPasswordMutation
  );

  const [setPassword, { loading: setPasswordPasswordLoading }] =
    useMutation(setPasswordMutation);

  const onSubmit = (data: ResetPasswordPayload) => {
    if (location.pathname.includes('set-password')) {
      setPassword({
        variables: {
          setPassword: {
            password: String(data.password),
            confirmPassword: String(data.confirmPassword),
          },
        },
        onCompleted: () => {
          resetPasswordFrom.reset();
          navigate(authRoutes.auth.login.path);
          toast.success(messages.successMessage.setPassword);
        },
        onError: (e) => toast.error(e.message),
      });
    } else {
      resetPassword({
        variables: {
          forgotPasswordInput: {
            confirmationToken: query.confirmation_token,
            newPassword: String(data.password),
          },
        },
        onCompleted: () => {
          resetPasswordFrom.reset();
          navigate(authRoutes.auth.login.path);
          toast.success(messages.successMessage.resetPassword);
        },
        onError: (e) => toast.error(e.message),
      });
    }
  };

  return {
    resetPasswordFrom,
    onSubmit,
    resetPasswordLoading,
    setPasswordPasswordLoading,
  };
}
