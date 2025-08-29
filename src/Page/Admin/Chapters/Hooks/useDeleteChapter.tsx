import { useMutation } from '@apollo/client';
import { toast } from 'react-toastify';

import { deleteChapterMutation } from '../graphql/deleteChapter.mutation';
import { messages } from 'Lib/messages';

export default function useDeleteChapter({
  refetchChapter
}: {
  refetchChapter: () => void;
}) {
  const [deleteChapter, { loading: loadingStateForChapterDelete }] =
    useMutation(deleteChapterMutation);

  const onDeleteChapter = (selectedChapterId: string, onClose: () => void) => {
    deleteChapter({
      variables: {
        deleteChapterInput: {
          id: selectedChapterId,
        },
      },
      onCompleted: () => {
        toast.success(messages.successMessage.delete('Chapter'));
        onClose();
        refetchChapter();
      },
      onError: (e) => {
        toast.error(e.message);
      },
    });
  };

  return {
    loadingStateForChapterDelete,
    onDeleteChapter,
  };
}
