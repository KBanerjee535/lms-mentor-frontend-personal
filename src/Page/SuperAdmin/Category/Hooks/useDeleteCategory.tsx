import { useMutation } from '@apollo/client';
import { DeleteCategoryDocument } from 'gql/graphql';
import { toast } from 'react-toastify';

import { messages } from 'Lib/messages';

export default function useDeleteCategory(
  {
    refetchKeywords
  }: {
    refetchKeywords: () => void;
  }
) {
  const [deleteCategory, { loading: loadingStateForCategoryDelete }] =
    useMutation(DeleteCategoryDocument);

  const onDeleteCategory = (
    categoryId: string,
    deleteModalClose: () => void,
    setSelectedRowId: React.Dispatch<React.SetStateAction<string>>
  ) => {
    deleteCategory({
      variables: {
        uniqueIdentifierInput: {
          id: categoryId,
        },
      },
      onCompleted: () => {
        toast.success(messages.successMessage.delete('Category'));
        deleteModalClose();
        setSelectedRowId('');
        refetchKeywords();
      },
      onError: (e) => {
        toast.error(e.message);
        setSelectedRowId('');
        deleteModalClose();
      },
    });
  };

  return {
    loadingStateForCategoryDelete,
    onDeleteCategory,
  };
}
