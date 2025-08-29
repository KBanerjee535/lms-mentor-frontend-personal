import { graphql } from 'gql';

export const createChapterMutation = graphql(`
mutation CreateChapter($createChapterInput: CreateChapterInput!) {
  createChapter(createChapterInput: $createChapterInput)
}
`);
