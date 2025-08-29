import { graphql } from "gql";

export const updateKeywordMutation = graphql(`
mutation UpdateKeyword($data: UpdateKeywordInput!, $keywordIdentifierInput: UniqueIdentifierInput!) {
  updateKeyword(data: $data, keywordIdentifierInput: $keywordIdentifierInput)
}
`);