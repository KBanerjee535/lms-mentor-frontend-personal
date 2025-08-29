import { useLazyQuery } from '@apollo/client';
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { getChapterDetailsQuery } from '../graphql/getChapterDetails.query';
import { Chapter } from 'gql/graphql';

export default function useGetChapterDetails() {
  const params = useParams();
  const [chapterDetails, setChapterDetails] = useState<Chapter>();

  const [viewChapter, { loading: loadingStateForChapterDetails }] =
    useLazyQuery(getChapterDetailsQuery);

  useEffect(() => {
    if (params.chapterId) {
      viewChapter({
        variables: {
          viewChapterInput: {
            id: params.chapterId,
          },
        },
        onCompleted: (d) => {
          setChapterDetails({
            id: d.viewChapter.id,
            title: d.viewChapter.title,
            description: d.viewChapter.description,
            videos: d.viewChapter.videos,
          });
        },
        onError: (e) => toast.error(e.message),
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.chapterId]);

  return {
    chapterDetails,
    loadingStateForChapterDetails,
  };
}
