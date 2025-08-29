import { useMutation } from '@apollo/client';
import { toast } from 'react-toastify';

import { toggleWishlistMutation } from '../graphql/toggleWishlist.mutation';

export default function useToggleWishlist() {
  const [toggleWishlist, { loading: toggleWishlistLoadingState }] = useMutation(
    toggleWishlistMutation
  );

  const handleToggleWishlist = (courseId: string) => {
    toggleWishlist({
      variables: {
        toggleWishlistInput: {
          courseId: courseId,
        },
      },
      onCompleted: (d) => {
        if (d.toggleWishlist) {
          toast.success('Course saved in your wishlist');
        } else {
          toast.success('Course removed from your wishlist');
        }
      },
      onError: (e) => {
        toast.error(e.message);
      },
    });
  };

  return {
    handleToggleWishlist,
    toggleWishlistLoadingState,
  };
}
