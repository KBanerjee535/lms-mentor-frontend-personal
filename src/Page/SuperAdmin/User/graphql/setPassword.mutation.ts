import { graphql } from "gql";

export const setPasswordMutation = graphql(`
mutation SetPassword($setPassword: SetPasswordInput!) {
  setPassword(setPassword: $setPassword) {
    access_token
  }
}
`);