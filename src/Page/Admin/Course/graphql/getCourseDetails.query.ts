import { graphql } from "gql";

export const getCourseDetailsQuery = graphql(`
query ViewCourse($viewCourseInput: UniqueIdentifierInput!) {
  viewCourse(viewCourseInput: $viewCourseInput) {
    categories {
      id
      name
      slug
    }
    description
    difficulty
    id
    name
    price
    keywords {
      id
      keyword
    }
    chapters {
      description
      id
      title
      videos {
        description
        filename
        id
        name
        playtime
        completionPercent
        thumbnail
      }
    }
    courseStatus
    createdAt
    updatedAt
    wishListed
    completionPercent
    thumbnail {
      id
      fileUrl
    }
  }
}
`);