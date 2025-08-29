import { Link } from 'react-router-dom';
import { Button } from '@mantine/core';

import Footer from './Components/Footer';
import ContentFrame from 'Components/ContentFrame.tsx/ContentFrame';
import { userRoutes } from 'Lib/Routes/UserRoutes';
import UserDashboard from './UserDashboard/UserDashboard';

export default function PurchaseDetails() {
  return (
    <div className='flex flex-col min-h-screen'>
      <UserDashboard />
      <div className='flex-grow my-10 lg:my-20'>
        <ContentFrame>
          <div className='flex flex-col items-center justify-center text-center'>
            <div className='p-8 shadow-lg rounded-md max-w-3xl custom-shadow'>
              <h1 className='text-3xl font-semibold mb-4'>
                Thank you for your purchase!
              </h1>
              <p className='mb-6'>
                Congratulations! You’ve successfully purchased the course. We’re
                thrilled to have you embark on this learning journey. Our team
                has worked hard to create a comprehensive learning experience
                just for you.
              </p>

              <div className='flex justify-center gap-4'>
                <Link
                  to={userRoutes.user.myLearning.courseLibrary.path}
                  className='no-underline'>
                  <Button variant='outline'>Start Learning</Button>
                </Link>
                <Link
                  to={userRoutes.user.course.list.path}
                  className='no-underline'>
                  <Button>Go to Dashboard</Button>
                </Link>
              </div>
            </div>
          </div>
        </ContentFrame>
      </div>
      <Footer />
    </div>
  );
}
