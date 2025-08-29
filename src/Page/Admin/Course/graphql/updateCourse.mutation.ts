import { graphql } from "gql";

export const updateCourseMutation = graphql(`
mutation UpdateCourse($updateCourseInput: UpdateCourseInput!) {
  updateCourse(updateCourseInput: $updateCourseInput) {
    id
  }
}
`);
