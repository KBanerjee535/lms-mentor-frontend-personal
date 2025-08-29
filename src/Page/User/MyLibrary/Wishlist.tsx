import { useDebouncedState } from '@mantine/hooks';
import { useState } from 'react';
import { Group, useMantineColorScheme } from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import { HiArrowLongLeft } from 'react-icons/hi2';

import appConfig from 'Lib/appConfig';
import NoDataFound from 'Components/NoDataFound/NoDataFound';
import CourseListSkeleton from '../Components/CourseListSkeleton';
import useGetWishlistList from './Hooks/useGetWishlist';
import Footer from '../Components/Footer';
import ButtonComponent from 'Components/Button/ButtonComponent';
import { userRoutes } from 'Lib/Routes/UserRoutes';
import PlaceholderImage from '../../../assets/images/placeholder-image.jpg';
import UserDashboard from '../UserDashboard/UserDashboard';
import { userCourseListStyles } from 'styles/userCourseListStyles';

export default function Wishlist() {
  const navigate = useNavigate();
  const [searchKeyword, setSearchKeyword] = useDebouncedState('', 700);
  const [currentPage, setCurrentPage] = useState(1);
  const { classes } = userCourseListStyles();
  const { loadingStateForWishlist, wishlist, setNoOfPage, noOfPage } =
    useGetWishlistList({
      searchValue: searchKeyword,
      currentPage: currentPage,
    });

  const handlePageChange = () => {
    setCurrentPage(noOfPage);
    setNoOfPage(noOfPage + appConfig.pagination.defaultPageSize);
  };

  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <div
      className='flex flex-col min-h-screen'
      style={{
        color: isDark ? '' : 'bg-[#fcf3f366]',
      }}>
      <UserDashboard setSearchKeyword={setSearchKeyword} />
      <div className='flex-grow'>
        <div className='container mx-auto px-5 sm:px-8 md:px-10 mb-10 pt-8'>
          <div className='flex gap-4 items-center pb-6 md:pb-8 '>
            <button
              onClick={() => {
                navigate(userRoutes.user.course.list.path);
              }}>
              <HiArrowLongLeft className='w-8 h-8' />
            </button>
            <div className=' font-semibold text-2xl '>
              My Learning / Wishlist
            </div>
          </div>

          <div className=' grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-10 '>
            {loadingStateForWishlist &&
              Array.from({ length: 8 }).map((_, index) => (
                <CourseListSkeleton key={index} />
              ))}
            {wishlist?.courses.map((course) => (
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
                      className='w-full max-w-xs h-48 object-cover rounded-lg shadow-lg'
                    />
                  </button>
                  <div className='font-bold text-2xl my-2'>{course.name}</div>
                  <p
                    className={`${classes.courseDescription} text-base flex-grow line-clamp-4`}>
                    {course.description}
                  </p>
                  <div className='flex items-center justify-between'>
                    <div className='font-bold my-5'>${course.price}</div>
                  </div>
                  <Group className='mt-auto'>
                    <ButtonComponent
                      onClick={() =>
                        navigate(
                          userRoutes.user.course.details.fullPath(course.id)
                        )
                      }
                      className='py-2 px-4 rounded'>
                      View Course
                    </ButtonComponent>
                  </Group>
                </div>
              </div>
            ))}
            {!loadingStateForWishlist &&
              Number(wishlist?.total) > 0 &&
              Number(wishlist?.total) !== wishlist?.courses.length && (
                <div className='flex items-center pl-5 font-medium'>
                  <button onClick={handlePageChange}>Show more</button>
                </div>
              )}
          </div>
          {wishlist?.courses.length === 0 && !loadingStateForWishlist && (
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
