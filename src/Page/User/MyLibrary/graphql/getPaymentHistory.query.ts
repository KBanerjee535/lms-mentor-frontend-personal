import { graphql } from 'gql';

export const getPaymentHistoryQuery = graphql(`
query PaymentHistory($paginationArgs: PaginationArgs) {
  purchaseHistoryList(paginationArgs: $paginationArgs) {
    total
    purchases {
      createdAt
      amount
      user {
        id
        name
        email
      }
      course {
        id
        name
        status
        thumbnail {
          file
          id
        }
        description
      }
    }
  }
}
`);
