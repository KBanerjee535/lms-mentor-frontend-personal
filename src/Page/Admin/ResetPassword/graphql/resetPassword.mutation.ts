import { graphql } from "gql";

export const resetPasswordMutation = graphql(`
mutation ResetPassword($resetPasswordInput: ResetPasswordInput!) {
  resetPassword(resetPasswordInput: $resetPasswordInput)
}
`);