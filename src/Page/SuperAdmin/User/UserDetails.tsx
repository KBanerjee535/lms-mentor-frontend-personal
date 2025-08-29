import { Skeleton } from '@mantine/core';

import ContentFrame from 'Components/ContentFrame.tsx/ContentFrame';
import useGetUserDetails from './Hooks/useGetUserDetails';
import PageTitleComponent from 'Components/PageTitle/PageTitleComponent';
import { userCourseListStyles } from 'styles/userCourseListStyles';

export default function UserDetails() {
  const { loadingStateForUserDetails, user } = useGetUserDetails();
  const { classes } = userCourseListStyles();
  return (
    <ContentFrame>
      <PageTitleComponent
        className='pt-4'
        title='User Details'
        additionalButton={false}
        isSearch={false}
        backButton={true}
      />
      {!loadingStateForUserDetails && (
        <div
          className={`mt-6 md:mt-8 rounded overflow-hidden custom-shadow p-4 ${classes.courseDescription}`}>
          <h2
            className={`text-xl font-bold mb-2 ${classes.tableHeading} px-5 py-2`}>
            {user?.username !== 'null' ? user?.username : 'N/A'}
          </h2>

          <div className='mb-4 px-5'>
            <span className={`${classes.courseDetails} text-md font-semibold`}>
              Email:{' '}
            </span>
            <span className={`${classes.courseTitle} text-md text-gray-600`}>
              {user?.email ?? 'N/A'}
            </span>
          </div>
          <div className='mb-4 px-5'>
            <span className={`${classes.courseDetails} text-md font-semibold`}>
              Role:{' '}
            </span>
            <span className={`${classes.courseTitle} text-md text-gray-600`}>
              {user?.role?.name ?? 'N/A'}
            </span>
          </div>
          {user?.keywords?.length && (
            <div className='mb-4 px-5'>
              <span
                className={`${classes.courseDetails} text-md font-semibold`}>
                Keywords:{' '}
              </span>
              <div className='flex flex-wrap'>
                {user?.keywords?.map((keyword) => (
                  <span
                    key={keyword.id}
                    className='bg-blue-100 text-blue-800 text-md font-semibold mr-2 mb-2 mt-2 px-2.5 py-0.5 rounded'>
                    {keyword.keyword}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      {loadingStateForUserDetails && (
        <Skeleton
          height={250}
          className='mt-6 md:mt-8'
        />
      )}
    </ContentFrame>
  );
}
