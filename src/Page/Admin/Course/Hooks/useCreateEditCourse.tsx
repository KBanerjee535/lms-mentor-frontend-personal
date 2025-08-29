import { useForm, zodResolver } from '@mantine/form';
import { z } from 'zod';
import { toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router-dom';
import { useMutation } from '@apollo/client';

import { CreateCourseInput } from '../course.interface';
import { createCourseMutation } from '../graphql/createCourse.mutation';
import { adminRoutes } from 'Lib/Routes/AdminRoutes';
import { updateCourseMutation } from '../graphql/updateCourse.mutation';
import { messages } from 'Lib/messages';

export const createCourseSchema = z.object({
  categories: z
    .array(z.string().uuid())
    .min(1, 'At least one category must be selected.'),
  description: z
    .string()
    .min(10, 'Description should be at least 10 characters long.')
    .max(500, "Description can't be longer than 500 characters."),
  difficulty: z
    .number()
    .min(1, 'Difficulty level must be at least 1.')
    .max(10, "Difficulty level can't be more than 10."),
  keywords: z
    .array(z.string().uuid())
    .min(1, 'At least one keyword must be selected.'),
  name: z
    .string()
    .min(3, 'Course name should be at least 3 characters long.')
    .max(100, "Course name can't be longer than 100 characters."),
  price: z.number().min(1, "Price can't be negative."),
  thumbnail: z.string().min(1, messages.errorMessages.required)
});

export default function useCreateEditCourse({
  thumbnailId
}: {
  thumbnailId: string;
}) {
  const navigate = useNavigate();
  const params = useParams();

  const courseForm = useForm<CreateCourseInput>({
    initialValues: {
      categories: [],
      description: '',
      difficulty: 1,
      keywords: [],
      name: '',
      price: 0,
      thumbnail: ''
    },
    validate: zodResolver(createCourseSchema),
  });



  const [createCourse, { loading: createCourseLoadingState }] = useMutation(
    createCourseMutation,
    {
      onError: (e) => toast.error(e.message),
    }
  );
  const [updateCourse, { loading: updateCourseLoadingState }] = useMutation(
    updateCourseMutation,
    {
      onError: (e) => toast.error(e.message),
    }
  );

  const handleSubmit = (values: CreateCourseInput) => {
    if (thumbnailId === '') {
      return toast.error('Please select a file');
    }

    const payload = {
      categories: values.categories,
      description: values.description,
      name: values.name,
      keywords: values.keywords,
      price: values.price,
      difficulty: values.difficulty,
      thumbnail: thumbnailId
    };
    if (params.courseId) {
      updateCourse({
        variables: {
          updateCourseInput: {
            ...payload,
            id: params.courseId,
          },
        },
        onCompleted: (d) => {
          if (d.updateCourse.id) {
            toast.success(messages.successMessage.update('Course'));
            navigate(adminRoutes.admin.course.list.path);
          }
        },
      });
    } else {
      createCourse({
        variables: {
          createCourseInput: payload,
        },
        onCompleted: () => {
          toast.success(messages.successMessage.create('Course'));
          navigate(adminRoutes.admin.course.list.path);
        },
      });
    }
  };

  return {
    courseForm,
    handleSubmit,
    createCourseLoadingState,
    updateCourseLoadingState,
  };
}
