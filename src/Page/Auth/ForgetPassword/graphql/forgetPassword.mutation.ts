import { graphql } from 'gql';

export const forgetPasswordMutation = graphql(`
  mutation ForgotPassword($forgotPasswordInput: ForgotPasswordInput!) {
    forgotPassword(forgotPasswordInput: $forgotPasswordInput) {
      token
    }
  }
`);
