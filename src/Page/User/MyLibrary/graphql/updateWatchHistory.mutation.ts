import { graphql } from 'gql';

export const updateWatchHistoryMutation = graphql(`
mutation UpdateWatchHistory($updateWatchHistoryInput: UpdateWatchHistoryInput!) {
  updateWatchHistory(updateWatchHistoryInput: $updateWatchHistoryInput)
}
`);
