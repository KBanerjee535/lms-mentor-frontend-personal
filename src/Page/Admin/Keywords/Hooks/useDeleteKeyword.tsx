import { useMutation } from '@apollo/client';
import { toast } from 'react-toastify';

import { messages } from 'Lib/messages';
import { deleteKeywordMutation } from '../graphql/deleteKeyword.mutation';

export default function useDeleteKeyword({
  refetchKeywords,
}: {
  refetchKeywords: () => void;
}) {
  const [deleteKeyword, { loading: loadingStateForCategoryDelete }] =
    useMutation(deleteKeywordMutation);

  const onDeleteKeyword = (
    keywordId: string,
    deleteModalClose: () => void,
    setSelectedRowId: React.Dispatch<React.SetStateAction<string>>
  ) => {
    deleteKeyword({
      variables: {
        keywordIdentifierInput: {
          id: keywordId,
        },
      },
      onCompleted: () => {
        toast.success(messages.successMessage.delete('Keyword'));
        deleteModalClose();
        setSelectedRowId('');
        refetchKeywords();
      },
      onError: (e) => {
        toast.error(e.message);
        deleteModalClose();
        setSelectedRowId('');
        deleteModalClose();
      },
    });
  };
  return {
    loadingStateForCategoryDelete,
    onDeleteKeyword
  };
}
