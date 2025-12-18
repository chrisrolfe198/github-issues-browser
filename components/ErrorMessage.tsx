"use client";

import styled from "styled-components";

const ErrorContainer = styled.div`
  background: #fff1f0;
  border: 1px solid #ffccc7;
  border-radius: 6px;
  padding: 1.5rem;
  margin: 1rem 0;
`;

const ErrorTitle = styled.h3`
  color: #cf1322;
  font-size: 1.125rem;
  margin-bottom: 0.5rem;
`;

const ErrorText = styled.p`
  color: #8c1c1c;
  font-size: 0.875rem;
  line-height: 1.6;
`;

interface ErrorMessageProps {
  title?: string;
  message: string;
}

export default function ErrorMessage({
  title = "Error",
  message,
}: ErrorMessageProps) {
  return (
    <ErrorContainer>
      <ErrorTitle>{title}</ErrorTitle>
      <ErrorText>{message}</ErrorText>
    </ErrorContainer>
  );
}
