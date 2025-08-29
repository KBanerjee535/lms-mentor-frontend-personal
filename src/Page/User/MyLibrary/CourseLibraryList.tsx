import { useState } from 'react';
import { useDebouncedState } from '@mantine/hooks';
import { useNavigate } from 'react-router-dom';
import { Skeleton, useMantineColorScheme } from '@mantine/core';

import useGetListOfCourseLibrary from './Hooks/useGetListOfCourseLibrary';
import appConfig from 'Lib/appConfig';
import NoDataFound from 'Components/NoDataFound/NoDataFound';
import Footer from '../Components/Footer';
import ButtonComponent from 'Components/Button/ButtonComponent';
import { userRoutes } from 'Lib/Routes/UserRoutes';
import PlaceholderImage from '../../../assets/images/no-image-available.jpg';
import UserDashboard from '../UserDashboard/UserDashboard';
import { HiArrowLongLeft } from 'react-icons/hi2';
import { userCourseListStyles } from 'styles/userCourseListStyles';

export default function CourseLibraryList() {
  const navigate = useNavigate();
  const [searchKeyword, setSearchKeyword] = useDebouncedState('', 700);
  const [currentPage, setCurrentPage] = useState(1);
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === 'dark';
  const { classes } = userCourseListStyles();

  const {
    listOfCourseLibrary,
    loadingStateForCourseLibrary,
    noOfPage,
    setNoOfPage,
  } = useGetListOfCourseLibrary({
    currentPage: currentPage,
    searchValue: searchKeyword,
  });

  const handlePageChange = () => {
    setCurrentPage(noOfPage);
    setNoOfPage(noOfPage + appConfig.pagination.defaultPageSize);
  };

  return (
    <div
      className='flex flex-col min-h-screen'
      style={{
        color: isDark ? '' : 'bg-[#fcf3f366]',
      }}>
      <UserDashboard setSearchKeyword={setSearchKeyword} />
      <div className='flex-grow'>
        <div className='container mx-auto px-5 sm:px-8 md:px-10 mb-10 pt-8'>
          <div className='flex gap-4 items-center pb-6 md:pb-8'>
            <button
              onClick={() => {
                navigate(userRoutes.user.course.list.path);
              }}>
              <HiArrowLongLeft className='w-8 h-8' />
            </button>
            <div className=' font-semibold text-2xl '>
              My Learning / Course Library
            </div>
          </div>

          <div>
            <div>
              {loadingStateForCourseLibrary && (
                <div className='mx-auto mb-4'>
                  <Skeleton height={300} />
                </div>
              )}
            </div>

            {!loadingStateForCourseLibrary &&
              listOfCourseLibrary?.courses.map((course) => (
                <div
                  className='flex flex-col lg:flex-row items-start p-6 shadow-lg rounded-lg mb-4 custom-shadow'
                  key={`ct-${course.id}`}>
                  <div className='lg:w-1/3 w-full mb-6 lg:mb-0'>
                    <button
                      onClick={() =>
                        navigate(
                          userRoutes.user.myLearning.courseDetails.fullPath(
                            course.id
                          )
                        )
                      }>
                      <img
                        src={course.thumbnail?.fileUrl || PlaceholderImage}
                        alt='Course'
                        className='w-full h-auto rounded-lg object-cover'
                      />
                    </button>
                  </div>

                  <div className='lg:w-1/2 w-full lg:pl-8'>
                    <h2 className='text-2xl lg:text-3xl font-semibold mb-2 lg:mb-4'>
                      {course.name}
                    </h2>
                    <p className={`mb-4 ${classes.courseDescription}`}>
                      {course.description}
                    </p>
                    <ul className='space-y-3'>
                      <li>
                        <strong>Categories:</strong>{' '}
                        {course.categories.map((e) => e.name).join(', ')}
                      </li>
                      <li>
                        <strong>Keywords:</strong>{' '}
                        {course.keywords.map((e) => e.keyword).join(', ')}
                      </li>
                    </ul>
                    <ButtonComponent
                      onClick={() =>
                        navigate(
                          userRoutes.user.myLearning.courseDetails.fullPath(
                            course.id
                          )
                        )
                      }
                      className='mt-4'>
                      Start Learning
                    </ButtonComponent>
                  </div>
                </div>
              ))}
            {!loadingStateForCourseLibrary &&
              Number(listOfCourseLibrary?.total) > 0 &&
              Number(listOfCourseLibrary?.total) !==
                listOfCourseLibrary?.courses.length && (
                <div className='flex items-center font-medium justify-center py-5'>
                  <button onClick={handlePageChange}>Show more</button>
                </div>
              )}
          </div>
          {listOfCourseLibrary?.courses.length === 0 &&
            !loadingStateForCourseLibrary && (
              <div className='flex justify-center items-center pb-10'>
                <NoDataFound
                  type={searchKeyword ? 'SEARCH' : 'NODATA'}
                  content={searchKeyword ? 'No Results' : 'No Data yet!'}
                />
              </div>
            )}
        </div>
      </div>

      <Footer className='mt-10' />
    </div>
  );
}
