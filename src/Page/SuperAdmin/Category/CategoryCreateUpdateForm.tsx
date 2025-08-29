import { useEffect } from 'react';

import ButtonComponent from 'Components/Button/ButtonComponent';
import TextFieldComponent from 'Components/TextField/TextFieldComponent';
import SkeletonForKeywordForm from 'Page/Admin/Keywords/Components/SkeletonForKeywordForm';
import useCategoryCreateUpdate from './Hooks/useCategoryCreateUpdate';
import useGetCategoryDetails from './Hooks/useGetCategoryDetails';

export default function CategoryCreateUpdateForm({
  categoryId,
  onClose,
  refetchKeywords,
  setSelectedRowId,
}: {
  categoryId?: string;
  onClose?: () => void;
  refetchKeywords: () => void;
  setSelectedRowId: (id: string) => void;
}) {
  const {
    onSubmit,
    categoryCreateUpdateForm,
    createCategoryLoadingState,
    updateCategoryLoadingState,
  } = useCategoryCreateUpdate({
    onClose: onClose,
    keywordId: String(categoryId),
    refetchKeywords: refetchKeywords,
    setSelectedRowId: setSelectedRowId,
  });

  const { categoryDetails, loadingStateForCategoryDetails } =
    useGetCategoryDetails({
      categoryId: String(categoryId),
    });

  useEffect(() => {
    if (categoryId) {
      categoryCreateUpdateForm.setValues({
        name: categoryDetails?.name,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryId, categoryDetails]);

  return (
    <div>
      {!loadingStateForCategoryDetails && (
        <form
          className='mt-3'
          onSubmit={categoryCreateUpdateForm.onSubmit(onSubmit)}>
          <TextFieldComponent
            validator={categoryCreateUpdateForm.getInputProps('name')}
            size='md'
            label='Category'
            placeholder='Enter category'
          />

          <div className='mt-8 mb-5'>
            <ButtonComponent
              loading={createCategoryLoadingState || updateCategoryLoadingState}
              type='submit'>
              {categoryId ? 'Update' : 'Create'}
            </ButtonComponent>
          </div>
        </form>
      )}
      {loadingStateForCategoryDetails && <SkeletonForKeywordForm />}
    </div>
  );
}
