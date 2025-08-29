import { graphql } from "gql";

export const getKeywordDetailsQuery = graphql(`
query ViewKeyword($keywordIdentifierInput: UniqueIdentifierInput!) {
  viewKeyword(keywordIdentifierInput: $keywordIdentifierInput) {
    id
    keyword
  }
}
`);