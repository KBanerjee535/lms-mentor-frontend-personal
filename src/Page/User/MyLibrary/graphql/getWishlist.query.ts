import { graphql } from 'gql';

export const getWishlistQuery = graphql(`
query WishList($searchPaginationInputs: SearchPaginationArgs!) {
  wishList(searchPaginationInputs: $searchPaginationInputs) {
     courses {
      createdAt
      description
      difficulty
      id
      name
      price
      updatedAt
      thumbnail {
        id
        fileUrl
      }
    }
    total
  }
}
`);
