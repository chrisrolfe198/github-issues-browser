"use client";

import styled from "styled-components";
import { Comment } from "@/types/github";

const Card = styled.div`
  background: white;
  border: 1px solid #d0d7de;
  border-radius: 6px;
  overflow: hidden;
  margin-bottom: 1rem;
`;

const Header = styled.div`
  background: #f6f8fa;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid #d0d7de;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const Avatar = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 50%;
`;

const AuthorInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
`;

const Author = styled.span`
  font-weight: 600;
  color: #24292f;
`;

const CommentedText = styled.span`
  color: #57606a;
`;

const DateText = styled.span`
  color: #57606a;
`;

const Body = styled.div`
  padding: 1rem;
  color: #24292f;
  line-height: 1.6;
  white-space: pre-wrap;
  word-wrap: break-word;
`;

interface CommentCardProps {
  comment: Comment;
}

export default function CommentCard({ comment }: CommentCardProps) {
  const formattedDate = new Date(comment.createdAt).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    },
  );

  return (
    <Card>
      <Header>
        {comment.author && (
          <Avatar src={comment.author.avatarUrl} alt={comment.author.login} />
        )}
        <AuthorInfo>
          <Author>{comment.author?.login || "Unknown"}</Author>
          <CommentedText>commented on</CommentedText>
          <DateText>{formattedDate}</DateText>
        </AuthorInfo>
      </Header>
      <Body>{comment.body}</Body>
    </Card>
  );
}
