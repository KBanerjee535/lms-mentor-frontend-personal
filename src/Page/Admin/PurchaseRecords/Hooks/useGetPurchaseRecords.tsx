import { useEffect, useState } from 'react';
import { useLazyQuery } from '@apollo/client';
import { toast } from 'react-toastify';

import appConfig from 'Lib/appConfig';
import { getBoughtCoursesQuery } from '../graphql/getBoughtCourses.query';
import { ListBoughtCoursesResponse, PaginatedBoughtCourse } from '../purchaseCourse.interface';

export default function useGetPurchaseRecords({
  searchValue,
  currentPage,
}: {
  searchValue?: string;
  currentPage?: number;
}) {
  const [noOfPage, setNoOfPage] = useState(0);
  const [listOfBoughtCourse, setListOfBoughtCourse] =
    useState<ListBoughtCoursesResponse>();

  const skip = (Number(currentPage) - 1) * appConfig.pagination.defaultPageSize;

  const [getListOfBoughtCourses, { loading: loadingStateForBoughtCourseList }] =
    useLazyQuery(getBoughtCoursesQuery, {
      onCompleted: (d) => {
        if (d.listBoughtCourses.boughtCourses) {
          const formattedData: PaginatedBoughtCourse = {
            boughtCourses: d.listBoughtCourses.boughtCourses.map((course) => ({
              id: course.id,
              name: course.name,
              description: course.description,
              price: course.price,
              users: course.users ?? [],
            })),
          };
          setListOfBoughtCourse({
            listBoughtCourses: formattedData,
            total: d.listBoughtCourses.total
          })
        }
      },
      onError: (e) => toast.error(e.message)
    });

  useEffect(() => {
    getListOfBoughtCourses({
      fetchPolicy: 'no-cache',
      variables: {
        searchPaginationInputs: {
          limit: appConfig.pagination.defaultPageSize,
          skip: noOfPage | 0,
          search: searchValue,
        },
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [noOfPage, searchValue]);

  useEffect(() => {
    // Adjust skip value if the list length is less than the pageSize
    if (
      listOfBoughtCourse &&
      listOfBoughtCourse?.listBoughtCourses.boughtCourses?.length <
        appConfig.pagination.defaultPageSize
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
    loadingStateForBoughtCourseList,
    listOfBoughtCourse,
    setNoOfPage,
    noOfPage,
    setListOfBoughtCourse,
  };
}
