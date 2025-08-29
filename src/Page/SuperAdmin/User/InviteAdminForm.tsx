import { Box, Button, Group, TextInput } from '@mantine/core';
import { MdDeleteOutline } from 'react-icons/md';
import { FaPlus } from 'react-icons/fa6';

import useInviteAdmin from './Hooks/useInviteAdmin';
import ButtonComponent from 'Components/Button/ButtonComponent';

export default function InviteAdminForm({
  onClose,
  refetchUsers,
}: {
  onClose: () => void;
  refetchUsers: () => void;
}) {
  const {
    inviteAdminLoadingState,
    setError,
    onSubmit,
    emails,
    error,
    handleChangeEmail,
    handleRemoveEmail,
    handleAddEmail,
  } = useInviteAdmin({
    onClose: onClose,
    refetchUsers: refetchUsers,
  });

  return (
    <Box>
      <form>
        {emails.map((email, index) => (
          <Group
            key={index}
            mt='sm'
            align='center'>
            <div className='w-10/12'>
              <TextInput
               withAsterisk
                value={email}
                onChange={(event) => {
                  handleChangeEmail(index, event.currentTarget.value);
                  setError('');
                }}
                size='md'
                label={`Email ${index + 1}`}
                placeholder='Enter email'
              />
            </div>
            <div className='flex justify-end mt-4'>
              <Button
                type='button'
                onClick={() => {
                  handleRemoveEmail(index);
                  setError('');
                }}
                variant='outline'
                color='red'
                size='md'
                mt='xs'
                disabled={emails.length === 1}>
                <MdDeleteOutline className='w-6 h-6 cursor-pointer' />
              </Button>
            </div>
          </Group>
        ))}

        <div className='text-red-600 mt-2'>{error}</div>

        <Group mt='md'>
          <Button
            variant='outline'
            type='button'
            onClick={() => {
              handleAddEmail();
              setError('');
            }}>
            <FaPlus />
          </Button>
        </Group>

        <div className='mt-8 mb-5'>
          <ButtonComponent
            onClick={() => onSubmit()}
            size='md'
            fullWidth
            loading={inviteAdminLoadingState}>
            Invite
          </ButtonComponent>
        </div>
      </form>
    </Box>
  );
}
