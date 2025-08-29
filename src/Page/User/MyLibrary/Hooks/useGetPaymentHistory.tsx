import { toast } from 'react-toastify';
import { useEffect, useState } from 'react';
import { useLazyQuery } from '@apollo/client';

import { getPaymentHistoryQuery } from '../graphql/getPaymentHistory.query';
import appConfig from 'Lib/appConfig';
import { PurchaseHistoryList } from '../courseLibrary.interface';

export default function useGetPaymentHistory({
  currentPage,
}: {
  currentPage?: number;
}) {
  const [noOfPage, setNoOfPage] = useState(0);
  const [paymentHistoryList, setPaymentHistoryList] =
    useState<PurchaseHistoryList>();
  const skip = (Number(currentPage) - 1) * appConfig.pagination.defaultPageSize;
  const [paymentHistory, { loading: loadingStateForPaymentHistory, data: purchaseList }] =
    useLazyQuery(getPaymentHistoryQuery);

  useEffect(() => {
    paymentHistory({
      fetchPolicy: 'no-cache',
      variables: {
        paginationArgs: {
          limit: appConfig.pagination.defaultPageSize,
          skip: noOfPage | 0,
        },
      },
      onCompleted: (d) => {
        setPaymentHistoryList(d.purchaseHistoryList);
      },
      onError: (e) => {
        toast.error(e.message);
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [noOfPage]);

  useEffect(() => {
    // Adjust skip value if the list length is less than the pageSize
    if (
      paymentHistoryList?.purchases &&
      paymentHistoryList.purchases.length < appConfig.pagination.defaultPageSize
    ) {
      setNoOfPage(0);
    } else {
      setNoOfPage(skip);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skip]);

  return {
    loadingStateForPaymentHistory,
    setNoOfPage,
    paymentHistoryList,
    purchaseList
  };
}
