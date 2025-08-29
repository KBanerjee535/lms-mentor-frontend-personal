import { toast } from 'react-toastify';
import { useEffect, useState } from 'react';
import { useLazyQuery } from '@apollo/client';
import { useParams } from 'react-router-dom';
import { useDebouncedState } from '@mantine/hooks';

import appConfig from 'Lib/appConfig';
import { getCategoryList } from '../graphql/getCategoryList.query';
import { Category, CategoryResponses } from '../category.interface';
import { useAppSelector } from 'Lib/Store/hooks';
import { UserRoleType } from 'Page/Auth/Login/login.interface';

function removeDuplicates(categories: Category[]) {
  const seen = new Set();
  return categories.filter((category) => {
    const isDuplicate = seen.has(category.id);
    seen.add(category.id);
    return !isDuplicate;
  });
}

export default function useGetCategoryList({
  searchValue,
  currentPage,
}: {
  searchValue?: string;
  currentPage?: number;
}) {
  const user = useAppSelector((state) => state.user.currentUser);
  const params = useParams();
  const [noOfPage, setNoOfPage] = useState<number>(0);
  const [categories, setCategories] = useState<CategoryResponses>();
  const [categorySearch, setCategorySearch] = useDebouncedState('', 300);

  const skip = (Number(currentPage) - 1) * appConfig.pagination.defaultPageSize;

  const [getListOfCategories, { loading: loadingStateForCategoryList }] =
    useLazyQuery(getCategoryList, {
      onCompleted: (d) => {
        if (d.listCategories) {
          if (user?.account.role === UserRoleType.ENDUSER || params.courseId) {
            setCategories((prevCategories) => ({
              categories: removeDuplicates([
                ...(prevCategories?.categories || []),
                ...d.listCategories.categories,
              ]),
              total: d.listCategories.total,
            }));
          } else {
            setCategories({
              categories: d.listCategories.categories,
              total: d.listCategories.total,
            });
          }
        }
      },
      onError: (e) => toast.error(e.message),
    });

  const fetchCategories = () => {
    getListOfCategories({
      variables: {
        searchPaginationInputs: {
          skip: noOfPage | 0,
          limit: appConfig.pagination.defaultPageSize,
          search: searchValue || categorySearch,
        },
      },
    });
  };

  useEffect(() => {
    fetchCategories();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [noOfPage, searchValue, categorySearch]);

  useEffect(() => {
    // Adjust skip value if the list length is less than the pageSize
    if (
      categories &&
      categories?.categories.length < appConfig.pagination.defaultPageSize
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
    noOfPage,
    setNoOfPage,
    categories,
    loadingStateForCategoryList,
    currentPage,
    fetchCategories,
    setCategorySearch,
    setCategories
  };
}
