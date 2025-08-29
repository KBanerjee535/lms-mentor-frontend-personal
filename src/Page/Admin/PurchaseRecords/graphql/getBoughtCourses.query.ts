import { graphql } from "gql";

export const getBoughtCoursesQuery = graphql(`
query ListBoughtCourses($searchPaginationInputs: SearchPaginationArgs!, $filterArgs: FilterCourseInputs) {
  listBoughtCourses(searchPaginationInputs: $searchPaginationInputs, filterArgs: $filterArgs) {
    boughtCourses {
      description
      id
      name
      price
      users {
        email
        id
      }
    }
    total
  }
}
`);
