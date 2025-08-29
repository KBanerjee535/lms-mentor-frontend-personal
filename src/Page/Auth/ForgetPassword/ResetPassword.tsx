import { PasswordInput } from '@mantine/core';
import { useLocation } from 'react-router-dom';

import ButtonComponent from 'Components/Button/ButtonComponent';
import useResetPassword from './Hooks/useResetPassword';
import useEmailVerification from '../Register/Hooks/useEmailVerification';

export default function ResetPassword() {
  const location = useLocation();
  const { resetPasswordFrom, onSubmit, resetPasswordLoading } =
    useResetPassword();
  const isSetPasswordPage = location.pathname.includes('set-password');
  useEmailVerification();

  return (
    <div
      className='flex justify-center items-center mx-5 min-h-screen px-5'>
      <div className='mx-auto flex flex-col w-full max-w-md px-4 py-8 bg-white rounded-lg shadow  sm:px-6 md:px-8 lg:px-10'>
        <div className='self-center mb-6 text-xl font-light text-gray-600 sm:text-2xl '>
          {isSetPasswordPage ? 'Set Password' : 'Reset Password'}
        </div>
        <div className='mt-5'>
          <form onSubmit={resetPasswordFrom.onSubmit(onSubmit)}>
            <PasswordInput
              {...resetPasswordFrom.getInputProps('password')}
              className='mb-6'
              size='lg'
              placeholder='Password'
            />
            <PasswordInput
              {...resetPasswordFrom.getInputProps('confirmPassword')}
              className='mb-4'
              size='lg'
              placeholder='Confirm password'
            />
            <div className='flex w-full pt-4'>
              <ButtonComponent
                type='submit'
                loading={resetPasswordLoading}>
                Submit
              </ButtonComponent>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
