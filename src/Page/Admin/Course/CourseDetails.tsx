import { Skeleton } from '@mantine/core';

import ContentFrame from 'Components/ContentFrame.tsx/ContentFrame';
import useGetCourseDetails from './Hooks/useGetCourseDetails';
import PageTitleComponent from 'Components/PageTitle/PageTitleComponent';
import PlaceholderImage from '../../../assets/images/placeholder-image.jpg';
import { userCourseListStyles } from 'styles/userCourseListStyles';

export default function CourseDetails() {
  const { course, loadingStateForCourseDetails } = useGetCourseDetails();
  const { classes } = userCourseListStyles();

  return (
    <ContentFrame>
      <PageTitleComponent
        backButton={true}
        title='Course Details'
        additionalButton={false}
        isSearch={false}
      />

      {loadingStateForCourseDetails ? (
        <Skeleton
          height={300}
          className='mt-12 rounded-lg'
        />
      ) : (
        <div className='mt-8 mb-10 p-5 rounded-lg custom-shadow'>
          <h2
            className={`${classes.tableHeading} px-5 py-2 rounded-sm text-xl font-bold mb-6`}>
            {course?.name ?? 'N/A'}
          </h2>

          <div className='flex flex-col lg:flex-row gap-5 lg:gap-8'>
            {/* Thumbnail Image */}
            <div className='flex-shrink-0'>
              <img
                src={course?.thumbnail?.fileUrl || PlaceholderImage}
                alt='Course Thumbnail'
                className='w-full lg:w-56 h-60 lg:h-56 rounded-lg shadow-lg'
              />
            </div>

            {/* Course Details */}
            <div className='flex flex-col gap-3 md:flex-grow'>
              {/* Description */}
              <div
                className={`${classes.courseDetails} text-md leading-relaxed`}>
                {course?.description ?? 'N/A'}
              </div>

              {/* Categories */}
              <div
                className={`${classes.courseDetails} text-md lg:flex items-center`}>
                <div className='font-semibold mr-2'>Categories:</div>
                <div>{course?.categoryName?.join(', ') ?? 'N/A'}</div>
              </div>

              {/* Difficulty */}
              <div
                className={`${classes.courseDetails} text-md flex items-center`}>
                <span className='font-semibold mr-2'>Difficulty:</span>
                <span>{course?.difficulty ?? 'N/A'}</span>
              </div>

              {/* Price */}
              <div
                className={`${classes.courseDetails} text-md flex items-center`}>
                <span className='font-semibold mr-2'>Price:</span>
                <span>{course?.price ?? 'N/A'}</span>
              </div>

              {/* Keywords */}
              <div className='lg:flex items-start gap-3'>
                <div
                  className={`text-md font-semibold ${classes.courseDetails}`}>
                  Keywords:
                </div>
                <div className='flex flex-wrap gap-2'>
                  {course?.keywordName?.map((keyword) => (
                    <span
                      key={keyword}
                      className='bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-md shadow-sm mt-2 lg:mt-0'>
                      {keyword ?? 'N/A'}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </ContentFrame>
  );
}
