import { useEffect } from 'react';

import ButtonComponent from 'Components/Button/ButtonComponent';
import TextFieldComponent from 'Components/TextField/TextFieldComponent';
import useKeyWordCreateEdit from './Hooks/useKeyWordCreateEdit';
import useGetKeywordDetails from './Hooks/useGetKeywordDetails';
import SkeletonForKeywordForm from './Components/SkeletonForKeywordForm';

export default function KeywordCreateEditForm({
  keywordId,
  onClose,
  refetchKeywords,
  setSelectedRowId,
}: {
  keywordId?: string;
  onClose?: () => void;
  refetchKeywords: () => void;
  setSelectedRowId: (id: string) => void;
}) {
  const {
    onSubmit,
    keywordCreateEditForm,
    createKeywordLoadingState,
    updateKeywordLoadingState,
  } = useKeyWordCreateEdit({
    onClose: onClose,
    keywordId: String(keywordId),
    refetchKeywords: refetchKeywords,
    setSelectedRowId: setSelectedRowId,
  });

  const { loadingStateForKeywordDetails, keywordDetails } =
    useGetKeywordDetails({
      keywordId: String(keywordId),
    });

  useEffect(() => {
    if (keywordId) {
      keywordCreateEditForm.setValues({
        keyword: keywordDetails?.keyword,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keywordId, keywordDetails]);

  return (
    <div>
      {!loadingStateForKeywordDetails && (
        <form
          className='mt-3'
          onSubmit={keywordCreateEditForm.onSubmit(onSubmit)}>
          <TextFieldComponent
            validator={keywordCreateEditForm.getInputProps('keyword')}
            size='md'
            label='Keyword'
            placeholder='Enter keyword'
          />

          <div className='mt-8 mb-5'>
            <ButtonComponent
              loading={createKeywordLoadingState || updateKeywordLoadingState}
              type='submit'>
              {keywordId ? 'Update' : 'Create'}
            </ButtonComponent>
          </div>
        </form>
      )}
      {loadingStateForKeywordDetails && <SkeletonForKeywordForm />}
    </div>
  );
}
