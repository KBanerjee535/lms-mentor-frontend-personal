import { useLazyQuery } from '@apollo/client';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { getListOfCourseLibraryQuery } from '../graphql/getListOfCourseLibrary.query';
import appConfig from 'Lib/appConfig';
import { PaginatedCourseLibrary } from '../courseLibrary.interface';
import { removeDuplicates } from 'Page/Admin/Course/Hooks/useGetCourseList';

export default function useGetListOfCourseLibrary({
  searchValue,
  currentPage,
}: {
  searchValue?: string;
  currentPage?: number;
}) {
  const [noOfPage, setNoOfPage] = useState(0);
  const [listOfCourseLibrary, setListOfCouseLibrary] = useState<PaginatedCourseLibrary>();

  const skip = (Number(currentPage) - 1) * appConfig.pagination.defaultPageSize;

  const [getListOfCourseLibrary, { loading: loadingStateForCourseLibrary }] =
    useLazyQuery(getListOfCourseLibraryQuery);

  useEffect(() => {
    getListOfCourseLibrary({
      variables: {
        searchPaginationInputs: {
          limit: appConfig.pagination.defaultPageSize,
          search: searchValue,
          skip: noOfPage | 0,
        },
      },
      onCompleted: (d) => {
        if(d.listCoursesLibrary) {
          if (noOfPage > 1) {
            setListOfCouseLibrary((prevCourses) => ({
              courses: removeDuplicates([
                ...(prevCourses?.courses || []),
                ...d.listCoursesLibrary.courses,
              ]),
              total: d.listCoursesLibrary.total,
            }));
          } else {
            setListOfCouseLibrary({
              courses: d.listCoursesLibrary.courses as any,
              total: d.listCoursesLibrary.total
            });
          }
        }
      },
      onError: (e) => toast.error(e.message)
    });

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [noOfPage, searchValue]);

  useEffect(() => {
    // Adjust skip value if the list length is less than the pageSize
    if (
      listOfCourseLibrary &&
      listOfCourseLibrary.courses.length < appConfig.pagination.defaultPageSize
    ) {
      setNoOfPage(0);
    } else if (searchValue) {
      setNoOfPage(0);
    } else {
      setNoOfPage(skip);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchValue, skip]);

  return {
    getListOfCourseLibrary,
    loadingStateForCourseLibrary,
    listOfCourseLibrary,
    noOfPage,
    setNoOfPage
  };
}
