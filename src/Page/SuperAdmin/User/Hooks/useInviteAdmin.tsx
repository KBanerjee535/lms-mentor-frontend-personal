import { useState } from 'react';
import { useMutation } from '@apollo/client';
import { toast } from 'react-toastify';

import { inviteAdminMutation } from '../graphql/inviteAdmin.mutation';
import appConfig from 'Lib/appConfig';
import { messages } from 'Lib/messages';

export default function useInviteAdmin({
  onClose,
  refetchUsers,
}: {
  onClose?: () => void;
  refetchUsers: () => void;
}) {
  const [emails, setEmails] = useState<string[]>(['']);
  const [error, setError] = useState('');

  const handleAddEmail = () => {
    setEmails([...emails, '']);
  };

  const handleRemoveEmail = (index: number) => {
    if (emails.length > 1) {
      setEmails(emails.filter((_, i) => i !== index));
    }
  };

  const handleChangeEmail = (index: number, value: string) => {
    const newEmails = [...emails];
    newEmails[index] = value;
    setEmails(newEmails);
  };

  const [inviteAdmin, { loading: inviteAdminLoadingState }] = useMutation(
    inviteAdminMutation,
    {
      onError: (e) => toast.error(e.message),
    }
  );

  const onSubmit = () => {
    const hasEmptyEmail = emails.some((email) => email.trim() === '');

    if (hasEmptyEmail) {
      setError(
        emails.length > 1
          ? 'All email fields must be filled'
          : 'Email fields must be filled'
      );
      return;
    }
    // Check if all emails are valid
    const hasInvalidEmail = emails.some(
      (email) => !appConfig.emailRegex.test(email.trim())
    );
    if (hasInvalidEmail) {
      setError(messages.errorMessages.email);
      return;
    }
    inviteAdmin({
      variables: {
        inviteAdminInput: emails,
      },
      onCompleted: () => {
        toast.success('Invitation sent successfully');
        onClose && onClose();
        refetchUsers();
      },
    });
  };

  return {
    inviteAdminLoadingState,
    onSubmit,
    emails,
    handleAddEmail,
    handleChangeEmail,
    handleRemoveEmail,
    error,
    setError,
  };
}
