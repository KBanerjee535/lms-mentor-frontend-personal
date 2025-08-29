import { z } from 'zod';
import { toast } from 'react-toastify';
import { useForm, zodResolver } from '@mantine/form';
import { useMutation } from '@apollo/client';

import { nameValidationSchema } from 'Lib/nameValidationSchema';
import { messages } from 'Lib/messages';
import { createCategoryMutation } from '../graphql/createCategory.mutation';
import { updateCategoryMutation } from '../graphql/updateCategory.mutation';
import { Category } from '../category.interface';

export default function useCategoryCreateUpdate({
  onClose,
  keywordId,
  refetchKeywords,
  setSelectedRowId,
}: {
  onClose?: () => void;
  keywordId: string;
  refetchKeywords: () => void;
  setSelectedRowId: (id: string) => void;
}) {
  const createUpdateSchema = z.object({
    name: nameValidationSchema,
  });

  const categoryCreateUpdateForm = useForm({
    initialValues: {
      name: '',
    },
    validate: zodResolver(createUpdateSchema),
  });
  const [createCategory, { loading: createCategoryLoadingState }] = useMutation(
    createCategoryMutation,
    {
      onError: (e) => toast.error(e.message),
    }
  );

  const [updateCategory, { loading: updateCategoryLoadingState }] = useMutation(
    updateCategoryMutation,
    {
      onError: (e) => toast.error(e.message),
    }
  );

  const onSubmit = (data: Category) => {
    if (keywordId) {
      updateCategory({
        variables: {
          data: {
            name: data.name,
          },
          uniqueIdentifierInput: {
            id: keywordId,
          },
        },
        onCompleted: () => {
          toast.success(messages.successMessage.update('Category'));
          onClose && onClose();
          refetchKeywords();
          setSelectedRowId('');
        },
      });
    } else {
      createCategory({
        variables: {
          name: data.name,
        },
        onCompleted: () => {
          toast.success(messages.successMessage.create('Category'));
          onClose && onClose();
          refetchKeywords();
        },
      });
    }
  };

  return {
    categoryCreateUpdateForm,
    createCategoryLoadingState,
    updateCategoryLoadingState,
    onSubmit,
  };
}
