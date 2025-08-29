import { graphql } from "gql";

export const userListQuery = graphql(`
query Users($searchPaginateInput: SearchPaginationArgs!) {
  users(searchPaginateInput: $searchPaginateInput) {
    total
    users {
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
      name
      deactivated
    }
  }
}
`);