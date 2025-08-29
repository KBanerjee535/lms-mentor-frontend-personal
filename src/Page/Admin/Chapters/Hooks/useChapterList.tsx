import { useEffect, useState } from 'react';
import { useLazyQuery } from '@apollo/client';
import { toast } from 'react-toastify';
import { useParams } from 'react-router-dom';

import appConfig from 'Lib/appConfig';
import { getChapterListQuery } from '../graphql/getChapterList.query';
import { PaginatedChapter } from '../chapter.interface';

export default function useGetChapterList({
  searchValue,
  currentPage,
}: {
  searchValue?: string;
  currentPage?: number;
}) {
  const params = useParams();
  const [noOfPage, setNoOfPage] = useState(0);
  const [listOfChapter, setListOfChapter] = useState<PaginatedChapter>();

  const skip = (Number(currentPage) - 1) * appConfig.pagination.defaultPageSize;

  const [getListOfChapterByCourseId, { loading: loadingStateForChapterList }] =
    useLazyQuery(getChapterListQuery, {
      onCompleted: (d) => {
        if (d.listChapters) {
          setListOfChapter({
            chapter: d.listChapters.chapters,
            total: d.listChapters.total
          });
        }
      },
      onError: (e) => toast.error(e.message),
    });

  const fetchChapter = () => {
    if (params.courseId) {
      getListOfChapterByCourseId({
        fetchPolicy: 'no-cache',
        variables: {
          listChaptersInput: {
            courseId: params.courseId,
          },
          searchPaginationArgs: {
            limit: appConfig.pagination.defaultPageSize,
            skip: noOfPage | 0,
            search: searchValue,
          },
        },
      });
    }
  };

  useEffect(() => {
    fetchChapter();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [noOfPage, params.courseId, searchValue]);

  useEffect(() => {
    // Adjust skip value if the list length is less than the pageSize
    if (
      listOfChapter &&
      listOfChapter?.chapter?.length < appConfig.pagination.defaultPageSize
    ) {
      setNoOfPage(0);
    } else if (searchValue) {
      setNoOfPage(0);
    } else {
      setNoOfPage(skip);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    loadingStateForChapterList,
    listOfChapter,
    setNoOfPage,
    fetchChapter
  };
}
