import { useState } from 'react';
import { useMutation } from '@apollo/client';
import { toast } from 'react-toastify';

import { updateWatchHistoryMutation } from '../graphql/updateWatchHistory.mutation';

export default function useUpdateWatchHistory({
  fetchCourseDetails,
}: {
  fetchCourseDetails: () => void;
}) {
  const [startTime, setStartTime] = useState<Date | null>(null);

  const [updateWatchHistory, { loading: loadingStateForWatchHistory }] =
    useMutation(updateWatchHistoryMutation);

  const startedOn = startTime ? new Date(startTime).toISOString() : null;
  const endedOn = new Date().toISOString();

  const handleUpdateWatchHistory = (
    courseId: string,
    playedTill: number,
    videoId: string,
    chapterId: string
  ) => {
    updateWatchHistory({
      variables: {
        updateWatchHistoryInput: {
          courseId: courseId,
          endedOn: endedOn,
          playedTill: playedTill,
          startedOn: startedOn,
          videoId: videoId,
          chapterId: chapterId
        },
      },
      onCompleted: (d) => {
        if (d.updateWatchHistory) {
          fetchCourseDetails();
        }
      },
      onError: (e) => toast.error(e.message),
    });
  };

  const handlePlayClick = () => {
    const start = new Date();
    setStartTime(start);
  };

  return {
    handleUpdateWatchHistory,
    loadingStateForWatchHistory,
    handlePlayClick,
  };
}
