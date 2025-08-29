import { graphql } from 'gql';

export const updateChapterMutation = graphql(`
mutation UpdateChapter($data: UpdateChapterInput!, $uniqueIdentifierInput: UniqueIdentifierInput!) {
  updateChapter(data: $data, uniqueIdentifierInput: $uniqueIdentifierInput) {
    id
    description
    title
  }
}
`);
