import { useEffect, useState } from 'react';
import { useLazyQuery } from '@apollo/client';
import { toast } from 'react-toastify';

import { PaginatedCourse } from '../course.interface';
import appConfig from 'Lib/appConfig';
import { getCourseList } from '../graphql/getCourseList.query';
import { useAppSelector } from 'Lib/Store/hooks';
import { UserRoleType } from 'Page/Auth/Login/login.interface';

export function removeDuplicates(list: any) {
  const seen = new Set();
  return list.filter((e: any) => {
    const isDuplicate = seen.has(e.id);
    seen.add(e.id);
    return !isDuplicate;
  });
}
interface CourseListProps {
  searchValue?: string;
  currentPage?: number;
  categories?: string[];
  keywords?: string[];
  toggleStatus?: boolean;
}

export default function useGetCourseList({
  searchValue,
  currentPage,
  categories,
  keywords,
  toggleStatus,
}: CourseListProps) {
  const [noOfPage, setNoOfPage] = useState(0);
  const user = useAppSelector((state) => state.user.currentUser);
  const [listOfCourse, setListOfCourse] = useState<PaginatedCourse>();

  const skip = (Number(currentPage) - 1) * appConfig.pagination.defaultPageSize;

  const [getListOfCourses, { loading: loadingStateForCourseList }] =
    useLazyQuery(getCourseList, {
      onCompleted: (d) => {
        if (!d.listCourses) return;

        setListOfCourse((prevCourses) => {
          if (user?.account?.role === UserRoleType.ENDUSER && noOfPage > 1) {
            return {
              courses: removeDuplicates([
                ...(prevCourses?.courses || []),
                ...d.listCourses.courses,
              ]),
              total: d.listCourses.total,
            };
          }
          return { courses: d.listCourses.courses, total: d.listCourses.total };
        });
      },
      onError: (e) => toast.error(e.message),
    });

  useEffect(() => {
    const filterArgs = {
      categories: categories || [],
      keywords: user?.account.user.keywords.map((e) => String(e.id)) || [],
    };

    const searchPaginationInputs = {
      limit: appConfig.pagination.defaultPageSize,
      skip: noOfPage | 0,
      search: searchValue,
    };

    if (user?.account?.role === UserRoleType.ENDUSER) {
      getListOfCourses({
        variables: {
          searchPaginationInputs: searchPaginationInputs,
          filterArgs: filterArgs,
        },
      });
    } else {
      getListOfCourses({
        variables: {
          searchPaginationInputs: searchPaginationInputs,
        },
      });
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    categories,
    getListOfCourses,
    keywords,
    noOfPage,
    searchValue,
    toggleStatus,
  ]);

  useEffect(() => {
    // Adjust skip value if the list length is less than the pageSize
    if (!listOfCourse) return;

    if (
      listOfCourse.courses.length < appConfig.pagination.defaultPageSize ||
      searchValue
    ) {
      setNoOfPage(0);
    } else {
      setNoOfPage(skip);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchValue]);

  return {
    loadingStateForCourseList,
    listOfCourse,
    setNoOfPage,
    noOfPage,
    setListOfCourse,
  };
}
