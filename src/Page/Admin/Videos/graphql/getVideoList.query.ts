import { graphql } from 'gql';

export const getVideoList = graphql(`
  query AllVideos($searchPaginationInput: SearchPaginationArgs!) {
    allVideos(searchPaginationInput: $searchPaginationInput) {
      total
      video {
        description
        filename
        id
        name
        playtime
      }
    }
  }
`);
