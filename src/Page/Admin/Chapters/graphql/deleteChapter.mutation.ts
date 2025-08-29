import { graphql } from 'gql';

export const deleteChapterMutation = graphql(`
mutation DeleteChapter($deleteChapterInput: UniqueIdentifierInput!) {
  deleteChapter(deleteChapterInput: $deleteChapterInput)
}
`);
