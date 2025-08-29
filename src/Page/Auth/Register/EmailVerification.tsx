import { MdOutlineMailOutline } from 'react-icons/md';
import { Loader } from '@mantine/core';
import { Link } from 'react-router-dom';

import ContentFrame from 'Components/ContentFrame.tsx/ContentFrame';
import useEmailVerification from './Hooks/useEmailVerification';
import { authRoutes } from 'Lib/Routes/AuthRoutes';
import ButtonComponent from 'Components/Button/ButtonComponent';

export default function EmailVerification() {
  const { responseData, emailVerifyingLoader } = useEmailVerification();

  return (
    <ContentFrame>
      <div className='mt-28 px-20 py-10 max-w-md mx-auto bg-white shadow-lg rounded-lg '>
        <MdOutlineMailOutline className='h-40 w-40 mx-auto text-blue-500' />
        <p className=' font-bold text-xl lg:text-2xl lg:pt-5 text-center'>
          {emailVerifyingLoader
            ? 'Verifying your email...'
            : responseData
            ? 'Email Verified!'
            : 'Email already verified!'}
        </p>
        {!emailVerifyingLoader && (
          <div className='lg:py-8 flex justify-center'>
            <Link to={authRoutes.auth.login.path}>
              <ButtonComponent
                className='px-12'
                size='md'>
                Login
              </ButtonComponent>
            </Link>
          </div>
        )}
        {emailVerifyingLoader && (
          <div className='py-4 flex justify-center'>
            <Loader color='blue' />
          </div>
        )}
      </div>
    </ContentFrame>
  );
}
