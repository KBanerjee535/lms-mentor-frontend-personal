import { graphql } from "gql";

export const createCourseMutation = graphql(`
mutation CreateCourse($createCourseInput: CreateCourseInput!) {
  createCourse(createCourseInput: $createCourseInput) {
    id
  }
}
`);
