import { useDebouncedState } from '@mantine/hooks';
import { useState } from 'react';
import { Button, Group, useMantineColorScheme } from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import { FaRegHeart } from 'react-icons/fa';
import { FaHeart } from 'react-icons/fa6';

import ContentFrame from 'Components/ContentFrame.tsx/ContentFrame';
import useGetCourseList from 'Page/Admin/Course/Hooks/useGetCourseList';
import CategoriesList from './CategoriesList';
import Footer from './Components/Footer';
import appConfig from 'Lib/appConfig';
import CourseListSkeleton from './Components/CourseListSkeleton';
import NoDataFound from 'Components/NoDataFound/NoDataFound';
import useToggleWishlist from './MyLibrary/Hooks/useToggleWishlist';
import { userRoutes } from 'Lib/Routes/UserRoutes';
import PlaceholderImage from '../../assets/images/placeholder-image.jpg';
import useGetNotification from './Notification/Hooks/useGetNotification';
import UserDashboard from './UserDashboard/UserDashboard';
import { userCourseListStyles } from 'styles/userCourseListStyles';

export default function CourseList() {
  const navigate = useNavigate();
  const [searchKeyword, setSearchKeyword] = useDebouncedState('', 700);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === 'dark';

  const { handleToggleWishlist } = useToggleWishlist();
  const { classes } = userCourseListStyles();

  const {
    loadingStateForCourseList,
    listOfCourse,
    setNoOfPage,
    noOfPage,
    setListOfCourse,
  } = useGetCourseList({
    searchValue: searchKeyword,
    currentPage: currentPage,
    categories: selectedCategoryIds,
  });

  const handlePageChange = () => {
    setCurrentPage(noOfPage);
    setNoOfPage(noOfPage + appConfig.pagination.defaultPageSize);
  };

  const handleWishlistToggle = (courseId: string) => {
    setListOfCourse((prevState) => {
      if (!prevState) return prevState;

      return {
        ...prevState,
        courses: prevState.courses.map((course) =>
          course.id === courseId
            ? { ...course, wishListed: !course.wishListed }
            : course
        ),
      };
    });
  };

  useGetNotification({});

  return (
    <div
      className='flex flex-col min-h-screen '
      style={{
        color: isDark ? '' : 'bg-[#fcf3f366]',
      }}>
      <UserDashboard setSearchKeyword={setSearchKeyword} />
      <CategoriesList setCategories={setSelectedCategoryIds} />

      <div className='flex-grow'>
        <ContentFrame className='pt-3'>
          <div className='container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:px-10 mb-10'>
            {loadingStateForCourseList &&
              Array.from({ length: 8 }).map((_, index) => (
                <CourseListSkeleton key={index} />
              ))}
            {listOfCourse?.courses.map((course) => (
              <div
                key={course.id}
                className={`w-full md:max-w-sm rounded overflow-hidden shadow-lg px-5 py-5 hover:shadow-xl transition-shadow ease-in-out duration-300 ${classes.container}`}>
                <div className='p-3 flex flex-col h-full '>
                  <button
                    onClick={() =>
                      navigate(
                        userRoutes.user.course.details.fullPath(course.id)
                      )
                    }>
                    <img
                      src={course.thumbnail?.fileUrl || PlaceholderImage}
                      alt='Course'
                      className='w-full h-auto object-cover rounded-lg shadow-lg md:max-w-xs md:h-48'
                    />
                  </button>
                  <div className='font-bold text-2xl my-2'>{course.name}</div>
                  <p
                    className={`${classes.courseDescription} text-base flex-grow line-clamp-4`}>
                    {course.description}
                  </p>
                  <div className='flex items-center justify-between mt-4'>
                    <div className='font-bold my-5'>${course.price}</div>
                  </div>
                  <Group className='mt-auto'>
                    <Button
                      onClick={() =>
                        navigate(
                          userRoutes.user.course.details.fullPath(course.id)
                        )
                      }
                      className='py-2 px-4 rounded'>
                      View Course
                    </Button>
                    <Button
                      onClick={() => {
                        handleToggleWishlist(course.id);
                        handleWishlistToggle(course.id);
                      }}
                      variant='outline'
                      size='sm'>
                      {course.wishListed ? <FaHeart /> : <FaRegHeart />}
                    </Button>
                  </Group>
                </div>
              </div>
            ))}
          </div>
          {!loadingStateForCourseList &&
            Number(listOfCourse?.total) > 0 &&
            Number(listOfCourse?.total) !== listOfCourse?.courses.length && (
              <div className='text-center text-lg font-medium'>
                <button onClick={handlePageChange}>Show more</button>
              </div>
            )}
          {listOfCourse?.courses.length === 0 && !loadingStateForCourseList && (
            <div className='flex justify-center items-center pb-10'>
              <NoDataFound
                type={searchKeyword ? 'SEARCH' : 'NODATA'}
                content={searchKeyword ? 'No Results' : 'No Data yet!'}
              />
            </div>
          )}
        </ContentFrame>
      </div>

      <Footer className='pt-10' />
    </div>
  );
}
