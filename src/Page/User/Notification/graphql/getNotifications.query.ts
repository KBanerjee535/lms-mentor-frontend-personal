import { graphql } from 'gql';

export const getNotificationQuery = graphql(`
  query ListNotifications($paginationArgs: PaginationArgs) {
  listNotifications(paginationArgs: $paginationArgs) {
    notifications {
      description
      id
      read
    }
    total
  }
}
`);
