import { graphql } from "gql";

export const getCategoryDetailsQuery = graphql(`
query ViewCategory($uniqueIdentifierInput: UniqueIdentifierInput!) {
  viewCategory(uniqueIdentifierInput: $uniqueIdentifierInput) {
    id
    name
    slug
  }
}
`);