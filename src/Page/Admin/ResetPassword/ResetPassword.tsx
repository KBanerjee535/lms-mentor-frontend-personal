import { Container, Paper, PasswordInput, Title } from '@mantine/core';

import useResetPassword from './Hooks/useResetPassword';
import ButtonComponent from 'Components/Button/ButtonComponent';
import { useAppSelector } from 'Lib/Store/hooks';
import { UserRoleType } from 'Page/Auth/Login/login.interface';
import { HiArrowLongLeft } from 'react-icons/hi2';
import { useNavigate } from 'react-router-dom';
import UserDashboard from 'Page/User/UserDashboard/UserDashboard';

export default function ResetPassword() {
  const user = useAppSelector((state) => state.user.currentUser);
  const navigate = useNavigate();
  const { resetPasswordFrom, onSubmit, resetPasswordLoading } =
    useResetPassword();

  return (
    <div>
      {user?.account.role !== UserRoleType.ENDUSER && (
        <button
          className='pt-6 md:pt-12 px-5 lg:px-10'
          onClick={() => navigate(-1)}>
          <HiArrowLongLeft className='w-8 h-8' />
        </button>
      )}

      {user?.account.role === UserRoleType.ENDUSER && <UserDashboard />}

      <div className='mx-5 mt-5 lg:mt-28'>
        {user?.account.role === UserRoleType.ENDUSER && (
          <div className='mx-auto w-full max-w-md py-3'>
            <button onClick={() => navigate(-1)}>
              <HiArrowLongLeft className='w-8 h-8' />
            </button>
          </div>
        )}

        <div className='mx-auto flex flex-col w-full max-w-md'>
          <Container
            size={460}
            my={30}
            className='max-w-lg w-full'>
            <Title
              ta='center'
              className='title'>
              Reset Password
            </Title>

            <form onSubmit={resetPasswordFrom.onSubmit(onSubmit)}>
              <Paper
                withBorder
                shadow='md'
                p={30}
                radius='md'
                mt='xl'>
                <PasswordInput
                  {...resetPasswordFrom.getInputProps('oldPassword')}
                  className='mb-6'
                  size='lg'
                  placeholder='Old password'
                />
                <PasswordInput
                  {...resetPasswordFrom.getInputProps('newPassword')}
                  className='mb-4'
                  size='lg'
                  placeholder='New password'
                />

                <ButtonComponent
                  className='control'
                  testId='login'
                  type='submit'
                  loading={resetPasswordLoading}>
                  Reset password
                </ButtonComponent>
              </Paper>
            </form>
          </Container>
        </div>
      </div>
    </div>
  );
}
