"use client";

import { useState } from "react";
import { useQuery } from "@apollo/client";
import styled from "styled-components";
import Link from "next/link";
import { useParams } from "next/navigation";
import { GET_ISSUE_DETAIL } from "@/lib/queries";
import { IssueDetailData } from "@/types/github";
import CommentCard from "@/components/CommentCard";
import Loading from "@/components/Loading";
import ErrorMessage from "@/components/ErrorMessage";
import Pagination from "@/components/Pagination";
import Container from "@/components/Container";

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  color: #0969da;
  font-size: 0.8rem;
  margin-bottom: 1.5rem;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const IssueHeader = styled.div`
  margin-bottom: 2rem;
`;

const TitleSection = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const IssueNumber = styled.span`
  font-weight: 600;
  color: #57606a;
  font-size: 1.5rem;
`;

const Title = styled.h1`
  font-size: 1.75rem;
  font-weight: 600;
  color: #24292f;
  flex: 1;
  margin: 0;
`;

const StateBadge = styled.span<{ $state: "OPEN" | "CLOSED" }>`
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 1rem;
  border-radius: 16px;
  font-size: 0.875rem;
  font-weight: 600;
  background: ${(props) => (props.$state === "OPEN" ? "#1a7f37" : "#8250df")};
  color: white;
  text-transform: capitalize;
`;

const MetaInfo = styled.div`
  color: #57606a;
  font-size: 0.875rem;
`;

const IssueBody = styled.div`
  background: white;
  border: 1px solid #d0d7de;
  border-radius: 6px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  white-space: pre-wrap;
  word-wrap: break-word;
  line-height: 1.6;
`;

const CommentsSection = styled.div`
  margin-top: 2rem;
`;

const CommentsHeader = styled.h2`
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #24292f;
`;

const NoComments = styled.p`
  color: #57606a;
  text-align: center;
  padding: 2rem;
`;

const COMMENTS_PER_PAGE = 10;

export default function IssueDetailPage() {
  const params = useParams();
  const issueNumber = parseInt(params.number as string, 10);
  const [currentPage, setCurrentPage] = useState(1);
  const [cursors, setCursors] = useState<{ [key: number]: string }>({});

  const { loading, error, data } = useQuery<IssueDetailData>(GET_ISSUE_DETAIL, {
    variables: {
      owner: "facebook",
      name: "react",
      number: issueNumber,
      commentsFirst: COMMENTS_PER_PAGE,
      commentsAfter: cursors[currentPage] || null,
    },
    skip: isNaN(issueNumber),
  });

  if (isNaN(issueNumber)) {
    return (
      <Container>
        <ErrorMessage
          title="Invalid Issue Number"
          message="The issue number provided is not valid."
        />
      </Container>
    );
  }

  const handleNextPage = () => {
    if (data?.repository.issue.comments.pageInfo.hasNextPage) {
      setCursors({
        ...cursors,
        [currentPage + 1]: data.repository.issue.comments.pageInfo.endCursor!,
      });
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (loading) {
    return (
      <Container>
        <Loading text="Loading issue..." />
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <BackLink href="/issues">← Back to Issues</BackLink>
        <ErrorMessage
          title="Failed to Load Issue"
          message={
            error.message ||
            "An error occurred while fetching the issue. Please check your GitHub token and try again."
          }
        />
      </Container>
    );
  }

  if (!data?.repository.issue) {
    return (
      <Container>
        <BackLink href="/issues">← Back to Issues</BackLink>
        <ErrorMessage
          title="Issue Not Found"
          message={`Issue #${issueNumber} could not be found in the facebook/react repository.`}
        />
      </Container>
    );
  }

  const issue = data.repository.issue;
  const formattedDate = new Date(issue.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Container>
      <BackLink href="/issues">← Back to Issues</BackLink>

      <IssueHeader>
        <TitleSection>
          <IssueNumber>#{issue.number}</IssueNumber>
          <Title>{issue.title}</Title>
          <StateBadge $state={issue.state}>
            {issue.state}
          </StateBadge>
        </TitleSection>
        <MetaInfo>
          {issue.author?.login || "Unknown"} opened this issue on{" "}
          {formattedDate}
        </MetaInfo>
      </IssueHeader>

      <IssueBody>{issue.body || "No description provided."}</IssueBody>

      <CommentsSection>
        <CommentsHeader>Comments ({issue.comments.totalCount})</CommentsHeader>

        {issue.comments.nodes.length === 0 ? (
          <NoComments>No comments yet.</NoComments>
        ) : (
          <>
            {issue.comments.nodes.map((comment) => (
              <CommentCard key={comment.id} comment={comment} />
            ))}

            {issue.comments.totalCount > COMMENTS_PER_PAGE && (
              <Pagination
                hasNextPage={issue.comments.pageInfo.hasNextPage}
                hasPreviousPage={currentPage > 1}
                onNextPage={handleNextPage}
                onPreviousPage={handlePreviousPage}
                currentPage={currentPage}
              />
            )}
          </>
        )}
      </CommentsSection>
    </Container>
  );
}
