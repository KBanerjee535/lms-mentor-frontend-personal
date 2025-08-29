import { graphql } from 'gql';

export const getCourseNameQuery = graphql(`
query ViewCourseName($viewCourseInput: UniqueIdentifierInput!) {
  viewCourse(viewCourseInput: $viewCourseInput) {
    name
  }
}
`);
