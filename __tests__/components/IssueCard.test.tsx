import { render, screen } from '@testing-library/react';
import IssueCard from '@/components/IssueCard';
import { Issue } from '@/types/github';

const mockIssue: Issue = {
  id: '1',
  number: 12345,
  title: 'Test Issue Title',
  body: 'This is a test issue body with some details about the problem.',
  state: 'OPEN',
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-02T00:00:00Z',
  url: 'https://github.com/facebook/react/issues/12345',
  author: {
    login: 'testuser',
    avatarUrl: 'https://avatars.githubusercontent.com/u/1?v=4',
    url: 'https://github.com/testuser',
  },
  comments: {
    totalCount: 5,
    pageInfo: {
      hasNextPage: false,
      hasPreviousPage: false,
      startCursor: null,
      endCursor: null,
    },
    nodes: [],
  },
};

describe('IssueCard', () => {
  it('renders issue information correctly', () => {
    render(<IssueCard issue={mockIssue} />);

    expect(screen.getByText('#12345')).toBeInTheDocument();
    expect(screen.getByText('Test Issue Title')).toBeInTheDocument();
    expect(screen.getByText(/This is a test issue body/)).toBeInTheDocument();
    expect(screen.getByText('open')).toBeInTheDocument();
    expect(screen.getByText(/testuser opened on/)).toBeInTheDocument();
    expect(screen.getByText(/5 comments/)).toBeInTheDocument();
  });

  it('renders correct badge color for open issues', () => {
    render(<IssueCard issue={mockIssue} />);
    const badge = screen.getByText('open');
    expect(badge).toHaveStyle({ background: '#1a7f37' });
  });

  it('renders correct badge color for closed issues', () => {
    const closedIssue = { ...mockIssue, state: 'CLOSED' as const };
    render(<IssueCard issue={closedIssue} />);
    const badge = screen.getByText('closed');
    expect(badge).toHaveStyle({ background: '#8250df' });
  });

  it('handles issue without body', () => {
    const issueWithoutBody = { ...mockIssue, body: '' };
    render(<IssueCard issue={issueWithoutBody} />);

    expect(screen.getByText('Test Issue Title')).toBeInTheDocument();
    expect(screen.queryByText(/This is a test issue body/)).not.toBeInTheDocument();
  });

  it('handles issue without author', () => {
    const issueWithoutAuthor = { ...mockIssue, author: null };
    render(<IssueCard issue={issueWithoutAuthor} />);

    expect(screen.getByText(/Unknown opened on/)).toBeInTheDocument();
  });

  it('displays singular form for one comment', () => {
    const issueWithOneComment = {
      ...mockIssue,
      comments: { ...mockIssue.comments, totalCount: 1 },
    };
    render(<IssueCard issue={issueWithOneComment} />);

    expect(screen.getByText(/1 comment/)).toBeInTheDocument();
  });
});
