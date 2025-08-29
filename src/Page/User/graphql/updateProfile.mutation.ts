import { graphql } from "gql";

export const updateProfileMutation = graphql(`
mutation Updateprofile($updateProfileInput: UpdateProfileInput!) {
  updateprofile(updateProfileInput: $updateProfileInput)
}
`);
