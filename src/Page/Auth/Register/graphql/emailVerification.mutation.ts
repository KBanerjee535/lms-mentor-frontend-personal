import { graphql } from "gql";

export const emailVerificationMutation = graphql(`
mutation TokenConfirmation($tokenConfirmationInput: TokenConfirmationInput!) {
  tokenConfirmation(tokenConfirmationInput: $tokenConfirmationInput) {
    access_token
  }
}
`);