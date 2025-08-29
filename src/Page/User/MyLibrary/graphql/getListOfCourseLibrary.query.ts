import { graphql } from 'gql';

export const getListOfCourseLibraryQuery = graphql(`
query ListCoursesLibrary($searchPaginationInputs: SearchPaginationArgs!) {
  listCoursesLibrary(searchPaginationInputs: $searchPaginationInputs) {
    courses {
      thumbnail {
        id
        fileUrl
      }
      categories {
        id
        name
        slug
      }
      description
      id
      name
      price
      keywords {
        id
        keyword
      }
    }
    total
  }
}
`);
