import { graphql } from 'gql';

export const toggleWishlistMutation = graphql(`
  mutation ToggleWishlist($toggleWishlistInput: ToggleWishlistInput!) {
    toggleWishlist(toggleWishlistInput: $toggleWishlistInput)
  }
`);
