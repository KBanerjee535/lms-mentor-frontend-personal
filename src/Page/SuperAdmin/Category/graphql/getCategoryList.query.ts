import { graphql } from "gql";

export const getCategoryList = graphql(`
query ListCategories($searchPaginationInputs: SearchPaginationArgs!) {
  listCategories(searchPaginationInputs: $searchPaginationInputs) {
    categories {
      id
      name
      slug
    }
    total
  }
}
`);