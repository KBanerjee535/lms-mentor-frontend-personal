import { graphql } from 'gql';

export const toggleNotificationMutation = graphql(`
mutation ToggleNotifications($notificationId: String!) {
  toggleNotifications(notificationId: $notificationId)
}
`);
