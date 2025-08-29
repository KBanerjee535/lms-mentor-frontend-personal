import { graphql } from "gql";

export const deactivateUserBySuperAdmin = graphql(`
mutation DeactivateUser($deactivateUserInput: [ID!]!) {
  deactivateUser(deactivateUserInput: $deactivateUserInput) {
    success
  }
}
`);