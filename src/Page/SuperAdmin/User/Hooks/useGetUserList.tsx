import { useLazyQuery } from '@apollo/client';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { userListQuery } from '../graphql/getUserList.query';
import { PaginatedUsers } from '../user.interface';
import appConfig from 'Lib/appConfig';

export default function useGetUserList({
  searchValue,
  currentPage,
}: {
  searchValue?: string;
  currentPage?: number;
}) {
  const [noOfPage, setNoOfPage] = useState(0);
  const [listOfUser, setListOfUser] = useState<PaginatedUsers>();

  const skip = (Number(currentPage) - 1) * appConfig.pagination.defaultPageSize;

  const [getListOfUsers, { loading: loadingStateForUserList }] = useLazyQuery(
    userListQuery,
    {
      onCompleted: (d) => {
        if (d.users) {
          setListOfUser({
            users: d.users.users,
            total: d.users.total,
          });
        }
      },
      onError: (e) => toast.error(e.message),
    }
  );

  const fetchUser = () => {
    getListOfUsers({
      fetchPolicy: 'no-cache',
      variables: {
        searchPaginateInput: {
          limit: appConfig.pagination.defaultPageSize,
          skip: noOfPage,
          search: searchValue,
        },
      },
    });
  };

  useEffect(() => {
    fetchUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [noOfPage, searchValue]);

  useEffect(() => {
    // Adjust skip value if the list length is less than the pageSize
    if (
      listOfUser &&
      listOfUser.users.length < appConfig.pagination.defaultPageSize
    ) {
      setNoOfPage(0);
    } else if (searchValue) {
      setNoOfPage(0);
    } else {
      setNoOfPage(skip);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchValue]);

  return {
    listOfUser,
    loadingStateForUserList,
    noOfPage,
    setNoOfPage,
    fetchUser,
    setListOfUser
  };
}
