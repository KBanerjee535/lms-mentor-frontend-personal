import { graphql } from "gql";

export const currentUserQuery = graphql(`
query Account {
  account {
    role
    user {
      email
      id
      keywords {
        id
        keyword
      }
      name
      role {
        id
        name
      }
      username
      name
    }
  }
}
`);
