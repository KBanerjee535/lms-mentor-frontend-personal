import { graphql } from "gql";

export const deleteKeywordMutation = graphql(`
mutation DeleteKeyword($keywordIdentifierInput: UniqueIdentifierInput!) {
  deleteKeyword(keywordIdentifierInput: $keywordIdentifierInput)
}
`);