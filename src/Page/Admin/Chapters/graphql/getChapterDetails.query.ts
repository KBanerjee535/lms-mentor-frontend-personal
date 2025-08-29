import { graphql } from 'gql';

export const getChapterDetailsQuery = graphql(`
query ViewChapter($viewChapterInput: UniqueIdentifierInput!) {
  viewChapter(viewChapterInput: $viewChapterInput) {
    description
    id
    title
    videos {
      description
      filename
      id
      name
      playtime
    }
  }
}
`);
