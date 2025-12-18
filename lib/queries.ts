import { gql } from "@apollo/client";

export const SEARCH_ISSUES = gql`
  query SearchIssues(
    $owner: String!
    $name: String!
    $first: Int!
    $after: String
    $states: [IssueState!]
    $filterBy: IssueFilters
  ) {
    repository(owner: $owner, name: $name) {
      issues(
        first: $first
        after: $after
        states: $states
        filterBy: $filterBy
        orderBy: { field: CREATED_AT, direction: DESC }
      ) {
        totalCount
        pageInfo {
          hasNextPage
          hasPreviousPage
          startCursor
          endCursor
        }
        nodes {
          id
          number
          title
          body
          state
          createdAt
          updatedAt
          url
          author {
            login
            avatarUrl
            url
          }
          comments {
            totalCount
          }
        }
      }
    }
  }
`;

export const GET_ISSUE_DETAIL = gql`
  query GetIssueDetail(
    $owner: String!
    $name: String!
    $number: Int!
    $commentsFirst: Int!
    $commentsAfter: String
  ) {
    repository(owner: $owner, name: $name) {
      issue(number: $number) {
        id
        number
        title
        body
        state
        createdAt
        updatedAt
        url
        author {
          login
          avatarUrl
          url
        }
        comments(first: $commentsFirst, after: $commentsAfter) {
          totalCount
          pageInfo {
            hasNextPage
            hasPreviousPage
            startCursor
            endCursor
          }
          nodes {
            id
            author {
              login
              avatarUrl
              url
            }
            body
            createdAt
            url
          }
        }
      }
    }
  }
`;
