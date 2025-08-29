import { useMutation } from '@apollo/client';
import { useState } from 'react';
import { useForm, zodResolver } from '@mantine/form';
import { z } from 'zod';
import { toast } from 'react-toastify';

import { emailValidationSchema } from 'Lib/emailValidationSchema';
import { passwordValidationSchema } from 'Lib/passwordValidationSchema';
import { messages } from 'Lib/messages';
import { registerMutation } from '../graphql/register.mutation';
import { RegisterPayload } from '../register.interface';
import { nameValidationSchema } from 'Lib/nameValidationSchema';

const registerSchema = z
  .object({
    email: emailValidationSchema,
    username: nameValidationSchema,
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

export default function useRegister({
  emailVerificationModal,
}: {
  emailVerificationModal: () => void;
}) {
  const [popUpForEmailVerification, setPopUpForEmailVerification] =
    useState(false);

  const registerForm = useForm({
    initialValues: {
      email: '',
      username: '',
      password: '',
      confirmPassword: '',
    },
    validate: zodResolver(registerSchema),
  });

  const [register, { loading: registerLoadingState }] =
    useMutation(registerMutation);

  const onSubmit = (data: RegisterPayload) => {
    register({
      variables: {
        signupUserInput: {
          password: data.password,
          username: data.username,
          email: data.email,
        },
      },
      onCompleted: () => {
        emailVerificationModal();
      },
      onError: (e) => toast.error(e.message),
    });
  };
  return {
    registerForm,
    onSubmit,
    registerLoadingState,
    popUpForEmailVerification,
    setPopUpForEmailVerification,
  };
}
