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
  videoCompletionTime?: number;
  isModalOpen?: boolean;
  playTime?: number;
}

export const videoJSOptions = {
  autoplay: true,
  controls: true,
  preload: 'auto',
  fluid: true,
  playbackRates: [0.5, 1, 1.5, 2],
};

export default function VideoPlayer({
  videoUrl,
  selectedRowId,
  chapterId,
  isCoursePurchased,
  videoCompletionTime,
  isModalOpen,
  playTime,
}: VideoPlayerProps) {
  const videoNode = useRef<HTMLVideoElement | null>(null);
  const playerRef = useRef<any>(null);

  const { course, viewCourse } = useGetCourseDetails();

  const { handlePlayClick, handleUpdateWatchHistory } = useUpdateWatchHistory({
    fetchCourseDetails: viewCourse,
  });

  useEffect(() => {
    if (isCoursePurchased && Number(videoCompletionTime) !== 100) {
      const videoElement = videoNode.current;

      if (!videoElement) return;

      const handlePause = () => {
        const playedTill = parseFloat(
          playerRef.current.currentTime().toFixed(1)
        );
        handleUpdateWatchHistory(
          String(course?.id),
          playedTill,
          String(selectedRowId),
          String(chapterId)
        );
      };
      const handleEnded = () => {
        handleUpdateWatchHistory(
          String(course?.id),
          playTime as any,
          String(selectedRowId),
          String(chapterId)
        );
      };

      videoElement.addEventListener('play', handlePlayClick);
      videoElement.addEventListener('pause', handlePause);
      videoElement.addEventListener('ended', handleEnded);

      return () => {
        videoElement.removeEventListener('play', handlePlayClick);
        videoElement.removeEventListener('pause', handlePause);
        videoElement.removeEventListener('ended', handleEnded);
      };
    }
  }, [
    chapterId,
    course?.id,
    handlePlayClick,
    handleUpdateWatchHistory,
    selectedRowId,
    isCoursePurchased,
    videoCompletionTime,
    playTime,
  ]);

  useEffect(() => {
    if (videoNode.current && isModalOpen && videoUrl) {
      if (videoCompletionTime === 100) {
        // Do not initialize again if the video is already completed
        playerRef.current = videojs(videoNode.current, {
          ...videoJSOptions,
          autoplay: false,
        });
        playerRef.current?.src({
          src: String(videoUrl),
          type: 'application/x-mpegURL',
        });
        // Set to the end time without triggering the loader
        playerRef.current.currentTime(playTime);
        playerRef.current.pause();
      } else {
        playerRef.current = videojs(videoNode.current, {
          ...videoJSOptions,
          autoplay: true,
        });
        playerRef.current?.src({
          src: String(videoUrl),
          type: 'application/x-mpegURL',
        });
      }
    }
  }, [videoUrl, chapterId, videoCompletionTime, isModalOpen, playTime]);

  const handleLoadedData = () => {
    if (playerRef.current) {
      if (videoCompletionTime === 100) {
        playerRef.current.currentTime(playTime);
        playerRef.current.pause();
      } else if (videoCompletionTime) {
        const totalDuration = playerRef.current.duration();
        const calculatedPlayTime = (videoCompletionTime / 100) * totalDuration;
        playerRef.current.currentTime(calculatedPlayTime);
      }
    }
  };

  return (
    <video
      onLoadedData={handleLoadedData}
      autoPlay
      ref={videoNode}
      className='video-js vjs-default-skin vjs-big-play-centered'>
      <track kind='captions' />
    </video>
  );
}
