import { graphql } from "gql";

export const registerMutation = graphql(`
mutation Signup($signupUserInput: CreateUserInput!) {
  signup(signupUserInput: $signupUserInput) {
    id
  }
}
`);