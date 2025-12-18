"use client";

import styled from "styled-components";
import Link from "next/link";
import { Issue } from "@/types/github";

const Card = styled.div`
  background: white;
  border: 1px solid #d0d7de;
  border-radius: 6px;
  padding: 1.5rem;
  margin-bottom: 1rem;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.08);
  }
`;

const CardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 0.75rem;
`;

const IssueNumber = styled(Link)`
  font-weight: 600;
  color: #57606a;
  text-decoration: none;
  flex-shrink: 0;

  &:hover {
    color: #0969da;
  }
`;

const Title = styled(Link)`
  font-size: 1.125rem;
  font-weight: 600;
  color: #24292f;
  text-decoration: none;
  flex: 1;
  line-height: 1.4;

  &:hover {
    color: #0969da;
  }
`;

const StateBadge = styled.span<{ $state: "OPEN" | "CLOSED" }>`
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  background: ${(props) => (props.$state === "OPEN" ? "#1a7f37" : "#8250df")};
  color: white;
  text-transform: capitalize;
`;

const Body = styled.p`
  color: #57606a;
  font-size: 0.875rem;
  line-height: 1.6;
  margin-bottom: 0.75rem;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
`;

const MetaInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 0.75rem;
  color: #57606a;
`;

const Author = styled.span`
  font-weight: 500;
`;

const CommentCount = styled.span`
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

interface IssueCardProps {
  issue: Issue;
}

export default function IssueCard({ issue }: IssueCardProps) {
  const formattedDate = new Date(issue.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <Card>
      <CardHeader>
        <IssueNumber href={`/issues/${issue.number}`}>
          #{issue.number}
        </IssueNumber>
        <Title href={`/issues/${issue.number}`}>{issue.title}</Title>
        <StateBadge $state={issue.state}>
          {issue.state.toLowerCase()}
        </StateBadge>
      </CardHeader>
      {issue.body && <Body>{issue.body}</Body>}
      <MetaInfo>
        <Author>
          {issue.author?.login || "Unknown"} opened on {formattedDate}
        </Author>
        <CommentCount>
          💬 {issue.comments.totalCount}{" "}
          {issue.comments.totalCount === 1 ? "comment" : "comments"}
        </CommentCount>
      </MetaInfo>
    </Card>
  );
}
