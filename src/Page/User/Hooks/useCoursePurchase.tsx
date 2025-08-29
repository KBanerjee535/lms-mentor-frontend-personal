import { useMutation } from '@apollo/client';
import { toast } from 'react-toastify';
import { useParams } from 'react-router-dom';

import { coursePurchaseMutation } from '../graphql/coursePurchase.mutation';

export default function useCoursePurchase() {
  const params = useParams();

  const [coursePurchase, { loading: coursePaymentLoadingState }] = useMutation(
    coursePurchaseMutation,
    {
      onError: (e) => toast.error(e.message),
    }
  );

  const handleCoursePurchase = () => {
    coursePurchase({
      variables: {
        stripeInputArgs: {
          courseId: String(params.courseId),
        },
      },
      onCompleted: (d) => {
        if(d.stripePayment) {
          window.open(d.stripePayment.checkoutUrl);
        }
      },
      onError: (e) => toast.error(e.message)
    });
  };
  
  return {
    handleCoursePurchase,
    coursePaymentLoadingState
  };
}
