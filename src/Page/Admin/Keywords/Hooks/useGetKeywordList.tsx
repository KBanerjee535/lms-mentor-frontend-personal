import { toast } from 'react-toastify';
import { useEffect, useState } from 'react';
import { useLazyQuery } from '@apollo/client';
import { useLocation } from 'react-router-dom';

import appConfig from 'Lib/appConfig';
import { getKeywordList } from '../graphql/getKeywordList.query';
import { KeywordResponses } from '../keyword.interface';

export default function useGetKeywordList({
  searchValue,
  currentPage,
}: {
  searchValue?: string;
  currentPage?: number;
}) {
  const location = useLocation();
  const [noOfPage, setNoOfPage] = useState(0);
  const [keywords, setKeywords] = useState<KeywordResponses>();
  const isKeywordList = location.pathname.includes('keyword/list');

  const skip = (Number(currentPage) - 1) * appConfig.pagination.defaultPageSize;

  const [getListOfKeywords, { loading: loadingStateForKeywordList }] =
    useLazyQuery(getKeywordList, {
      onCompleted: (d) => {
        if (d.listKeywords) {
          const newKeywords = d.listKeywords.keywords.map((kw) => ({
            id: kw.id,
            keyword: kw.keyword,
          }));

          const existingKeywords = new Set(
            keywords?.keyword.map((kw) => kw.id)
          );
          const filteredNewKeywords = newKeywords.filter(
            (kw) => !existingKeywords.has(kw.id)
          );

          if (isKeywordList) {
            setKeywords({
              keyword: d.listKeywords.keywords,
              total: d.listKeywords.total,
            });
          } else {
            setKeywords((prevKeywords) => ({
              keyword: [
                ...(prevKeywords?.keyword || []),
                ...filteredNewKeywords,
              ],
              total: d.listKeywords.total,
            }));
          }
        }
      },
      onError: (e) => toast.error(e.message),
    });

  const fetchKeywords = () => {
    getListOfKeywords({
      variables: {
        searchPaginationInputs: {
          skip: noOfPage || 0,
          limit: appConfig.pagination.defaultPageSize,
          search: searchValue,
        },
      },
    });
  };

  useEffect(() => {
    fetchKeywords();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [noOfPage, searchValue]);

  useEffect(() => {
    if (
      keywords &&
      keywords?.keyword.length < appConfig.pagination.defaultPageSize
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
    keywords,
    loadingStateForKeywordList,
    currentPage,
    fetchKeywords,
    setKeywords,
  };
}
