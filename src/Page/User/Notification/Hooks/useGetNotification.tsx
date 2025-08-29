import { toast } from 'react-toastify';
import { useEffect, useState } from 'react';
import { useLazyQuery } from '@apollo/client';
import { useDispatch } from 'react-redux';

import { getNotificationQuery } from '../graphql/getNotifications.query';
import { PaginatedNotifications } from '../notification.interface';
import appConfig from 'Lib/appConfig';
import { helperSliceActions } from 'Lib/Store/Helper/Helper.Slice';

export default function useGetNotification({
  currentPage,
}: {
  currentPage?: number;
}) {
  const [noOfPage, setNoOfPage] = useState(0);
  const dispatch = useDispatch();
  const [listOfNotifications, setNotifications] =
    useState<PaginatedNotifications>();

  const skip = (Number(currentPage) - 1) * appConfig.pagination.defaultPageSize;

  const [notifications, { loading: loadingStateForNotification, refetch }] =
    useLazyQuery(getNotificationQuery, {
      onCompleted: (d) => {
        if (d.listNotifications) {
          setNotifications(d.listNotifications);
          dispatch(
            helperSliceActions.setNotificationCount(d.listNotifications.total)
          );
        }
      },
      onError: (e) => {
        toast.error(e.message);
      },
    });

  const getNotifications = () => {
    notifications({
      variables: {
        paginationArgs: {
          limit: appConfig.pagination.defaultPageSize,
          skip: noOfPage | 0,
        },
      },
    });
  };

  useEffect(() => {
    getNotifications();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [noOfPage]);

  useEffect(() => {
    // Adjust skip value if the list length is less than the pageSize
    if (
      listOfNotifications &&
      listOfNotifications.notifications?.length <
        appConfig.pagination.defaultPageSize
    ) {
      setNoOfPage(0);
    } else {
      setNoOfPage(skip);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    notifications();
  }, [notifications]);

  return {
    loadingStateForNotification,
    listOfNotifications,
    refetch,
    setNoOfPage,
    getNotifications,
  };
}
