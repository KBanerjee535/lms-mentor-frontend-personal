import { graphql } from 'gql';

export const loginMutation = graphql(`
  mutation Login($loginUserInput: LoginUserInput!) {
  login(loginUserInput: $loginUserInput) {
    access_token
    refresh_token
    user {
      id
    }
  }
}
`);
