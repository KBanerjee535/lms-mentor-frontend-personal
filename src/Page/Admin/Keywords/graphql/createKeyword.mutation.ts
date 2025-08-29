import { graphql } from "gql";

export const createKeywordMutation = graphql(`
mutation CreateKeyword($createKeywordInput: CreateKeywordInput!) {
  createKeyword(createKeywordInput: $createKeywordInput) {
    id
  }
}
`);