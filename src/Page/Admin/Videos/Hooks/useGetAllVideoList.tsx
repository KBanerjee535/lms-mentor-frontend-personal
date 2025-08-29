import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { useLazyQuery } from '@apollo/client';
import { useLocation, useParams } from 'react-router-dom';

import { PaginatedVideoData } from '../video.interface';
import appConfig from 'Lib/appConfig';
import { getVideoList } from '../graphql/getVideoList.query';
import { getVideoListByChapterQuery } from 'Page/Admin/Chapters/graphql/getVideoListByChapter.query';

export function convertPlaytime(playtime: string) {
  const seconds = parseFloat(playtime);

  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  let formattedTime = '';

  if (hrs > 0) {
    formattedTime += `${hrs} hr `;
  }
  if (mins > 0) {
    formattedTime += `${mins} min `;
  }
  if (secs > 0 || formattedTime === '') {
    formattedTime += `${secs} sec`;
  }

  return formattedTime.trim();
}

export default function useGetAllVideoList({
  searchValue,
  currentPage,
}: {
  searchValue?: string;
  currentPage?: number;
}) {
  const params = useParams();
  const location = useLocation();
  const [noOfPage, setNoOfPage] = useState(0);
  const [listOfVideos, setListOfVideos] = useState<PaginatedVideoData>();

  const skip = (Number(currentPage) - 1) * appConfig.pagination.defaultPageSize;
  const isVideoListFromChapter = location.pathname.includes('video-list');

  const [getListOfAllVideos, { loading: loadingStateForVideoList }] =
    useLazyQuery(getVideoList, {
      onCompleted: (d) => {
        if (d.allVideos) {
          if (params.chapterId) {
            setListOfVideos((prevData) => {
              const allVideos = [
                ...(prevData?.allVideos || []),
                ...d.allVideos.video,
              ];
              
              const uniqueVideos = Array.from(
                new Map(allVideos.map(video => [video.id, video])).values()
              );
  
              return {
                allVideos: uniqueVideos,
                total: d.allVideos.total,
              };
            });
          
          } else {
            setListOfVideos({
              allVideos: d.allVideos.video,
              total: d.allVideos.total,
            });
          }
        }
      },
      onError: (e) => toast.error(e.message),
    });

  const [
    getListOfVideosByChapter,
    { loading: loadingStateForVideoListByChapter },
  ] = useLazyQuery(getVideoListByChapterQuery, {
    onCompleted: (d) => {
      if (d.listVideos) {
        setListOfVideos({
          allVideos: d.listVideos,
        });
      }
    },
    onError: (e) => toast.error(e.message),
  });

  useEffect(() => {
    if (isVideoListFromChapter) {
      getListOfVideosByChapter({
        variables: {
          viewChaptersInput: {
            chapterId: String(params.chapterId),
          },
        },
      });
    } else {
      getListOfAllVideos({
        variables: {
          searchPaginationInput: {
            limit: appConfig.pagination.defaultPageSize,
            skip: noOfPage | 0,
            search: searchValue,
          },
        },
      });
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [noOfPage, searchValue, params.chapterId, isVideoListFromChapter]);

  useEffect(() => {
    // Adjust skip value if the list length is less than the pageSize
    if (
      listOfVideos &&
      listOfVideos.allVideos.length < appConfig.pagination.defaultPageSize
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
    loadingStateForVideoList,
    listOfVideos,
    setNoOfPage,
    loadingStateForVideoListByChapter,
    setListOfVideos,
  };
}
