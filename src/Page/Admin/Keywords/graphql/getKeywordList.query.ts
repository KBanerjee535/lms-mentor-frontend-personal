import { graphql } from "gql";

export const getKeywordList = graphql(`
query ListKeywords($searchPaginationInputs: SearchPaginationArgs!) {
  listKeywords(searchPaginationInputs: $searchPaginationInputs) {
    keywords {
      id
      keyword
    }
    total
  }
}
`);