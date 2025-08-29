import { graphql } from "gql";

export const inviteAdminMutation = graphql(`
mutation InviteAdmin($inviteAdminInput: [String!]!) {
  inviteAdmin(inviteAdminInput: $inviteAdminInput) {
    success
  }
}
`);