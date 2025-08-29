import { z } from 'zod';
import { toast } from 'react-toastify';
import { useForm, zodResolver } from '@mantine/form';
import { useMutation } from '@apollo/client';

import { nameValidationSchema } from 'Lib/nameValidationSchema';
import { createKeywordMutation } from '../graphql/createKeyword.mutation';
import { Keyword } from '../keyword.interface';
import { updateKeywordMutation } from '../graphql/updateKeyword.mutation';
import { messages } from 'Lib/messages';

export default function useKeyWordCreateEdit({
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
  const createEditSchema = z.object({
    keyword: nameValidationSchema,
  });

  const keywordCreateEditForm = useForm({
    initialValues: {
      keyword: '',
    },
    validate: zodResolver(createEditSchema),
  });
  const [createKeyword, { loading: createKeywordLoadingState }] = useMutation(
    createKeywordMutation,
    {
      onError: (e) => toast.error(e.message),
    }
  );

  const [updateKeyword, { loading: updateKeywordLoadingState }] = useMutation(
    updateKeywordMutation,
    {
      onError: (e) => toast.error(e.message),
    }
  );

  const onSubmit = (data: Keyword) => {
    if (keywordId) {
      updateKeyword({
        variables: {
          data: {
            keyword: data.keyword,
          },
          keywordIdentifierInput: {
            id: keywordId,
          },
        },
        onCompleted: () => {
          toast.success(messages.successMessage.update('Keyword'));
          onClose && onClose();
          refetchKeywords();
          setSelectedRowId('');
        },
      });
    } else {
      createKeyword({
        variables: {
          createKeywordInput: {
            keyword: data.keyword,
          },
        },
        onCompleted: () => {
          toast.success(messages.successMessage.create('Keyword'));
          onClose && onClose();
          refetchKeywords();
        },
      });
    }
  };

  return {
    keywordCreateEditForm,
    createKeywordLoadingState,
    onSubmit,
    updateKeywordLoadingState,
  };
}
