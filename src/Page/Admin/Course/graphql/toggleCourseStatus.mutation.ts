import { graphql } from 'gql';

export const toggleCourseStatusMutation = graphql(`
  mutation ToggleCourseStatus(
    $toggleCourseInput: ToggleCourseInput!
    $uniqueIdentifierInput: UniqueIdentifierInput!
  ) {
    toggleCourseStatus(
      toggleCourseInput: $toggleCourseInput
      uniqueIdentifierInput: $uniqueIdentifierInput
    )
  }
`);
