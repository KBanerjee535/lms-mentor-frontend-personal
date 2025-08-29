import { graphql } from 'gql';

export const validateForgetPasswordMutation = graphql(`
  mutation ValidateForgotPassword(
    $forgotPasswordInput: ForgotPasswordConfirmationInput!
  ) {
    validateForgotPassword(forgotPasswordInput: $forgotPasswordInput) {
      message
    }
  }
`);
