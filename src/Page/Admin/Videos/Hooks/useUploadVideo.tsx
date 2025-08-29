import { useForm, zodResolver } from '@mantine/form';
import { useState } from 'react';
import axios from 'axios';
import { z } from 'zod';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

import appConfig from 'Lib/appConfig';
import { nameValidationSchema } from 'Lib/nameValidationSchema';
import { messages } from 'Lib/messages';
import { adminRoutes } from 'Lib/Routes/AdminRoutes';
import { VideoData } from '../video.interface';
import { apiConfig } from 'Lib/apiConfig';

export default function useVideoUpload() {
  const navigate = useNavigate();
  const [videoFile, setVideoFile] = useState(null);
  const [loadingState, setLoadingState] = useState(false);
  const token = localStorage.getItem(appConfig.storage.token);

  const addVideoSchema = z.object({
    title: nameValidationSchema,
    description: nameValidationSchema,
  });

  const addVideoForm = useForm({
    initialValues: {
      title: '',
      description: '',
    },
    validate: zodResolver(addVideoSchema),
  });

  const handleFileChange = (event: any) => {
    setVideoFile(event.currentTarget.files[0]);
  };

  const handleSubmit = async (values: VideoData) => {
    if (!videoFile) {
      return toast.error('Please select a video file');
    }

    const formData = new FormData();
    formData.append('name', values.title);
    formData.append('description', values.description);
    formData.append('file', videoFile);
    setLoadingState(true);

    try {
      await axios.post(
        `${appConfig.videoUploadURL}/${apiConfig.videoUpload}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast.success(messages.successMessage.videoUpload);
      setLoadingState(false);
      navigate(adminRoutes.admin.video.list.path);
    } catch (error: any) {
      setLoadingState(false);
      toast.error(error.response.data.message);
    }
  };

  return {
    handleFileChange,
    handleSubmit,
    addVideoForm,
    loadingState,
  };
}
