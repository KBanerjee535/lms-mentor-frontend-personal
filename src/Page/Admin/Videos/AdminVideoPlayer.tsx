import { useEffect, useRef } from 'react';
import videojs from 'video.js';
import 'video.js/dist/video-js.css';
import 'videojs-contrib-quality-levels';
import 'videojs-http-source-selector';

import useUpdateWatchHistory from 'Page/User/MyLibrary/Hooks/useUpdateWatchHistory';
import useGetCourseDetails from '../Course/Hooks/useGetCourseDetails';

interface VideoPlayerProps {
  videoUrl: string;
  selectedRowId?: string;
  chapterId?: string;
  isCoursePurchased?: boolean;
}

export const videoJSOptions = {
  autoplay: true,
  controls: true,
  preload: 'auto',
  fluid: true,
  playbackRates: [0.5, 1, 1.5, 2],
};

export default function AdminVideoPlayer({
  videoUrl,
  selectedRowId,
  chapterId,
  isCoursePurchased
}: VideoPlayerProps) {
  const videoNode = useRef<HTMLVideoElement | null>(null);

  const { course, viewCourse } = useGetCourseDetails();

  const { handlePlayClick, handleUpdateWatchHistory } = useUpdateWatchHistory({
    fetchCourseDetails: viewCourse,
  });

  useEffect(() => {
    if (isCoursePurchased) {
      const videoElement = videoNode.current;

      if (!videoElement) return;

      const handlePause = () => {
        const playedTill = videoElement.currentTime;
        handleUpdateWatchHistory(
          String(course?.id),
          playedTill,
          String(selectedRowId),
          String(chapterId)
        );
      };

      videoElement.addEventListener('play', handlePlayClick);
      videoElement.addEventListener('pause', handlePause);
      videoElement.addEventListener('ended', handlePause);

      return () => {
        videoElement.removeEventListener('play', handlePlayClick);
        videoElement.removeEventListener('pause', handlePause);
        videoElement.removeEventListener('ended', handlePause);
      };
    }
  }, [
    chapterId,
    course?.id,
    handlePlayClick,
    handleUpdateWatchHistory,
    selectedRowId,
    isCoursePurchased,
  ]);

  useEffect(() => {
    if (videoNode.current) {
      const player = videojs(videoNode.current, videoJSOptions, () => {
        player.src({
          src: String(videoUrl),
          type: 'application/x-mpegURL',
        });
      });

      // Cleanup the player on component unmount
      return () => {};
    }
  }, [videoUrl]);

  return (
    <video
      ref={videoNode}
      autoPlay
      controls
      className='video-js vjs-default-skin vjs-big-play-centered'>
      <track kind='captions' />
    </video>
  );
}
