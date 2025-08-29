import { graphql } from 'gql';

export const deleteCategoryMutation = graphql(`
  mutation DeleteCategory($uniqueIdentifierInput: UniqueIdentifierInput!) {
    deleteCategory(uniqueIdentifierInput: $uniqueIdentifierInput) {
      id
      name
      slug
    }
  }
`);
