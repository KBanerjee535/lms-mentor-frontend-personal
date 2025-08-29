import { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

import { apiConfig } from 'Lib/apiConfig';
import appConfig from 'Lib/appConfig';

export default function useStreamVideo({
  selectedVideoId,
  setSelectedVideoId,
}: {
  selectedVideoId?: string;
  setSelectedVideoId: React.Dispatch<React.SetStateAction<string>>;
}) {
  const token = localStorage.getItem(appConfig.storage.token);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  async function handlePlayVideo() {
    try {
      const response = await axios.get(
        apiConfig.streamVideo(String(selectedVideoId), String(token)),
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setVideoUrl(response.data.videoUrl);
    } catch (error: any) {
      toast.error(error.message);
    }
  }

  useEffect(() => {
    if (selectedVideoId) {
      handlePlayVideo();
    }
    return () => {
      // Clean up the object URL if the component is unmounted or videoId changes
      if (videoUrl) {
        URL.revokeObjectURL(videoUrl);
        setSelectedVideoId('');
        setVideoUrl(null);
      }
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedVideoId]);

  return {
    videoUrl,
    handlePlayVideo,
    setVideoUrl,
  };
}
