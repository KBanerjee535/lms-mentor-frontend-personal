import { useState } from 'react';
import { Button, useMantineColorScheme } from '@mantine/core';
import { toast } from 'react-toastify';
import { useMutation } from '@apollo/client';

import useGetNotification from './Hooks/useGetNotification';
import Footer from '../Components/Footer';
import NoDataFound from 'Components/NoDataFound/NoDataFound';
import CustomPagination from 'Components/CustomPagination/CustomPagination';
import NotificationSkeleton from './Components/NotificationSkeleton';
import { toggleNotificationMutation } from './graphql/toggleNotification.mutation';
import UserDashboard from '../UserDashboard/UserDashboard';
import { useNavigate } from 'react-router-dom';
import { userRoutes } from 'Lib/Routes/UserRoutes';
import { HiArrowLongLeft } from 'react-icons/hi2';
import { tableStyles } from 'styles/tableStyles';

export default function Notification() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === 'dark';
  const { classes } = tableStyles();
  const [notificationsToggle] = useMutation(toggleNotificationMutation);
  const {
    loadingStateForNotification,
    listOfNotifications,
    setNoOfPage,
    getNotifications,
  } = useGetNotification({
    currentPage: currentPage,
  });

  const handleReadNotification = (id: string) => {
    if (id) {
      setLoadingId(id);
      notificationsToggle({
        variables: {
          notificationId: id,
        },
        onCompleted: (d) => {
          toast.success(d.toggleNotifications);
          setLoadingId(null);
          getNotifications();
        },
        onError: (e) => {
          toast.error(e.message);
          setLoadingId(null);
        },
      });
    }
  };

  return (
    <div
      className='flex flex-col min-h-screen'
      style={{
        color: isDark ? '' : 'bg-[#fcf3f366]',
      }}>
      <UserDashboard isSearch={false} />
      <div className='flex-grow mb-8 container mx-auto px-5 sm:px-8 md:px-10'>
        <div className='flex gap-4 items-center pb-6 pt-8 '>
          <button
            onClick={() => {
              navigate(userRoutes.user.course.list.path);
            }}>
            <HiArrowLongLeft className='w-8 h-8' />
          </button>
          <div className=' font-semibold text-2xl '>Notifications</div>
        </div>

        {listOfNotifications?.notifications &&
          listOfNotifications.notifications
            .filter((e) => !e.read)
            .map((v) => (
              <div
                className=' mb-5'
                key={v.id}>
                <div
                  className={`sm:flex justify-between items-center pb-5 sm:pb-0 ${classes.tableHeader}`}>
                  <div
                    className={`px-5 py-4 rounded-md font-semibold text-lg ${classes.pagination}`}>
                    {v.description}
                  </div>
                  <Button
                    size='xs'
                    className='mx-4'
                    variant='outline'
                    loading={loadingId === v.id}
                    onClick={() => handleReadNotification(v.id)}>
                    Mark as Read
                  </Button>
                </div>
              </div>
            ))}
        {loadingStateForNotification && <NotificationSkeleton />}

        <CustomPagination
          loadingState={loadingStateForNotification}
          setCurrentPage={setCurrentPage}
          currentPage={currentPage}
          setNoOfPage={setNoOfPage}
          listItem={listOfNotifications}
        />

        {listOfNotifications?.notifications.length === 0 &&
          !loadingStateForNotification && (
            <div className='flex justify-center items-center pb-10'>
              <NoDataFound
                type='NODATA'
                content='No Data yet!'
              />
            </div>
          )}
      </div>
      <Footer />
    </div>
  );
}
