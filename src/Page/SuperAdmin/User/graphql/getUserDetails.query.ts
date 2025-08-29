import { graphql } from "gql";

export const userDetailsQuery = graphql(`
query User($email: String!) {
  user(email: $email) {
    email
    id
    keywords {
      id
      keyword
    }
    role {
      id
      name
    }
    username
  }
}
`);