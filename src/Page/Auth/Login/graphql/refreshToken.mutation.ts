import { graphql } from 'gql';

export const refreshTokenMutation = graphql(`
  mutation RefreshToAccessToken(
    $refreshToAccessTokenInput: RefreshToAccessTokenInput!
  ) {
    refreshToAccessToken(
      refreshToAccessTokenInput: $refreshToAccessTokenInput
    ) {
      refresh_token
      access_token
    }
  }
`);
