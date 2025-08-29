import { useLazyQuery } from '@apollo/client';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { Category } from '../category.interface';
import { getCategoryDetailsQuery } from '../graphql/getCategoryDetails.query';

export default function useGetCategoryDetails({
  categoryId,
}: {
  categoryId: string;
}) {
  const [categoryDetails, setCategoryDetails] = useState<Category>();

  const [viewCategory, { loading: loadingStateForCategoryDetails }] =
    useLazyQuery(getCategoryDetailsQuery);

  useEffect(() => {
    if (categoryId) {
      viewCategory({
        fetchPolicy: 'no-cache',
        variables: {
          uniqueIdentifierInput: {
            id: categoryId,
          },
        },
        onCompleted: (d) => {
          setCategoryDetails(d.viewCategory);
        },
        onError: (e) => toast.error(e.message),
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryId]);

  return {
    categoryDetails,
    loadingStateForCategoryDetails,
  };
}
