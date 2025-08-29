import { graphql } from "gql";

export const createCategoryMutation = graphql(`
mutation CreateCategory($name: String!) {
  createCategory(name: $name) {
    id
    name
    slug
  }
}
`);