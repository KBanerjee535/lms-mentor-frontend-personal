import { useLazyQuery } from '@apollo/client';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { getKeywordDetailsQuery } from '../graphql/getKeywordDetails.query';
import { Keyword } from '../keyword.interface';

export default function useGetKeywordDetails({
  keywordId,
}: {
  keywordId: string;
}) {
  const [keywordDetails, setKeywordDetails] = useState<Keyword>();
  const [viewKeyword, { loading: loadingStateForKeywordDetails }] =
    useLazyQuery(getKeywordDetailsQuery);

  useEffect(() => {
    if (keywordId) {
      viewKeyword({
        fetchPolicy: 'no-cache',
        variables: {
          keywordIdentifierInput: {
            id: keywordId,
          },
        },
        onCompleted: (d) => {
          setKeywordDetails(d.viewKeyword);
        },
        onError: (e) => toast.error(e.message),
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keywordId]);

  return {
    loadingStateForKeywordDetails,
    keywordDetails,
  };
}
