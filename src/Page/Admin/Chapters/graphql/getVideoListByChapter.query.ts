import { graphql } from 'gql';

export const getVideoListByChapterQuery = graphql(`
query ListVideos($viewChaptersInput: ViewChapterInput!) {
  listVideos(viewChaptersInput: $viewChaptersInput) {
    id
    filename
    description
    name
    playtime
  }
}
`);
