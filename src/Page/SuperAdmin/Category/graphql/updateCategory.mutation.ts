import { graphql } from "gql";

export const updateCategoryMutation = graphql(`
mutation UpdateCategory($data: UpdateCategoryInput!, $uniqueIdentifierInput: UniqueIdentifierInput!) {
  updateCategory(data: $data, uniqueIdentifierInput: $uniqueIdentifierInput) {
    id
    name
    slug
  }
}
`);