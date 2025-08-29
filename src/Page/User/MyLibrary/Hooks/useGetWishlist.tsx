import { useEffect, useState } from 'react';
import { useLazyQuery } from '@apollo/client';
import { toast } from 'react-toastify';
import { useLocation } from 'react-router-dom';

import appConfig from 'Lib/appConfig';
import { CourseListResponse, PaginatedCourse } from 'Page/Admin/Course/course.interface';
import { getWishlistQuery } from '../graphql/getWishlist.query';

function removeDuplicates(categories: CourseListResponse[]) {
  const seen = new Set();
  return categories.filter((category) => {
    const isDuplicate = seen.has(category.id);
    seen.add(category.id);
    return !isDuplicate;
  });
}

export default function useGetWishlistList({
  searchValue,
  currentPage,
  categories,
  keywords,
  toggleStatus
}: {
  searchValue?: string;
  currentPage?: number;
  categories?: string[];
  keywords?: string[];
  toggleStatus?: any;
}) {
  const location = useLocation();
  const [noOfPage, setNoOfPage] = useState(0);
  const [wishlist, setWishlist] = useState<PaginatedCourse>();

  const skip = (Number(currentPage) - 1) * appConfig.pagination.defaultPageSize;

  const [getWishlist, { loading: loadingStateForWishlist }] =
    useLazyQuery(getWishlistQuery, {
      onCompleted: (d) => {
        if (d.wishList) {
          if (location.pathname.includes('end-user')) {
            if (noOfPage > 1) {
              setWishlist((prevCourses) => ({
                courses: removeDuplicates([
                  ...(prevCourses?.courses || []),
                  ...d.wishList.courses,
                ]),
                total: d.wishList.total,
              }));
            } else {
              setWishlist({
                courses: d.wishList.courses,
                total: d.wishList.total,
              });
            }
          } else {
            setWishlist({
              courses: d.wishList.courses,
              total: d.wishList.total,
            });
          }
        }
      },
      onError: (e) => toast.error(e.message),
    });

  useEffect(() => {
    getWishlist({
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
  }, [categories, keywords, noOfPage, searchValue, toggleStatus]);

  useEffect(() => {
    // Adjust skip value if the list length is less than the pageSize
    if (
      wishlist &&
      wishlist?.courses?.length < appConfig.pagination.defaultPageSize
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
    loadingStateForWishlist,
    wishlist,
    setNoOfPage,
    noOfPage,
    setWishlist
  };
}
