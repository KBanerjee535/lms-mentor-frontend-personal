import { graphql } from "gql";

export const getPermissionQuery = graphql(`
query GetPermission {
  getpermissions
}
`);
