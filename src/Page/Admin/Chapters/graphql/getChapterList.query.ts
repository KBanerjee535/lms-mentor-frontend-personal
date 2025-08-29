import { graphql } from 'gql';

export const getChapterListQuery = graphql(`
  query ListChapters(
    $listChaptersInput: ListChaptersInput!
    $searchPaginationArgs: SearchPaginationArgs!
  ) {
    listChapters(
      listChaptersInput: $listChaptersInput
      searchPaginationArgs: $searchPaginationArgs
    ) {
      chapters {
        description
        id
        title
      }
      total
    }
  }
`);
