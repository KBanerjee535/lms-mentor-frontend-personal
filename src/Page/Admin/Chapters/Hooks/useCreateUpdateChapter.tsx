import { z } from 'zod';
import { toast } from 'react-toastify';
import { useForm, zodResolver } from '@mantine/form';
import { useMutation } from '@apollo/client';
import { useNavigate, useParams } from 'react-router-dom';

import { nameValidationSchema } from 'Lib/nameValidationSchema';
import { messages } from 'Lib/messages';
import { createChapterMutation } from '../graphql/createChapter.mutation';
import { Chapter } from '../chapter.interface';
import { adminRoutes } from 'Lib/Routes/AdminRoutes';
import { updateChapterMutation } from '../graphql/updateChapter.mutation';

export default function useChapterCreateUpdate() {
  const params = useParams();
  const navigate = useNavigate();

  const createEditSchema = z.object({
    title: nameValidationSchema,
    description: nameValidationSchema,
  });

  const chapterCreateEditForm = useForm({
    initialValues: {
      title: '',
      description: '',
      videos: [''],
    },
    validate: zodResolver(createEditSchema),
  });

  const [createChapter, { loading: createChapterLoadingState }] = useMutation(
    createChapterMutation,
    {
      onError: (e) => toast.error(e.message),
    }
  );
  const [updateChapter, { loading: updateChapterLoadingState }] = useMutation(
    updateChapterMutation,
    {
      onError: (e) => toast.error(e.message),
    }
  );

  const onSubmit = (data: Chapter) => {
    if (params.courseId) {
      if (params.chapterId) {
        updateChapter({
          variables: {
            data: {
              description: data.description,
              title: data.title,
              videos: data.videos as string[],
            },
            uniqueIdentifierInput: {
              id: params.chapterId,
            },
          },
          onCompleted: () => {
            toast.success(messages.successMessage.update('Chapter'));
            navigate(
              adminRoutes.admin.course.chapter.list.fullPath(String(params.courseId))
            );
          }
        });
      } else {
        createChapter({
          variables: {
            createChapterInput: {
              courseId: params.courseId,
              description: data.description,
              title: data.title,
            },
          },
          onCompleted: () => {
            toast.success(messages.successMessage.create('Chapter'));
            navigate(
              adminRoutes.admin.course.chapter.list.fullPath(String(params.courseId))
            );
          },
        });
      }
    }
  };

  return {
    chapterCreateEditForm,
    createChapterLoadingState,
    onSubmit,
    updateChapterLoadingState,
  };
}
