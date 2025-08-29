import { graphql } from 'gql';

export const getCourseList = graphql(`
 query Courses(
    $searchPaginationInputs: SearchPaginationArgs!
    $filterArgs: FilterCourseInputs
    $sortOrderInputs: SortByFilters
  ) {
    listCourses(
      searchPaginationInputs: $searchPaginationInputs
      filterArgs: $filterArgs
      sortOrderInputs: $sortOrderInputs
    ) {
      courses {
        id
        categories {
          name
        }
        difficulty
        description
        createdAt
        name
        price
        courseStatus
        wishListed
        thumbnail {
          id
          fileUrl
        }
      }
      total
    }
  }
`);
