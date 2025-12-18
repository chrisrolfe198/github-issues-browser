export interface GitHubUser {
  login: string;
  avatarUrl: string;
  url: string;
}

export interface Comment {
  id: string;
  author: GitHubUser | null;
  body: string;
  createdAt: string;
  url: string;
}

export interface CommentsConnection {
  totalCount: number;
  pageInfo: PageInfo;
  nodes: Comment[];
}

export interface Issue {
  id: string;
  number: number;
  title: string;
  body: string;
  state: 'OPEN' | 'CLOSED';
  createdAt: string;
  updatedAt: string;
  author: GitHubUser | null;
  url: string;
  comments: CommentsConnection;
}

export interface PageInfo {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor: string | null;
  endCursor: string | null;
}

export interface IssuesConnection {
  totalCount: number;
  pageInfo: PageInfo;
  nodes: Issue[];
}

export interface SearchIssuesData {
  repository: {
    issues: IssuesConnection;
  };
}

export interface IssueDetailData {
  repository: {
    issue: Issue;
  };
}

export type IssueState = 'OPEN' | 'CLOSED' | 'ALL';
