"use client";

import { useEffect } from "react";
import styled from "styled-components";
import Header from "@/components/Header";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: #cf1322;
  margin-bottom: 1rem;
`;

const Message = styled.p`
  font-size: 1rem;
  color: #57606a;
  margin-bottom: 2rem;
  line-height: 1.6;
`;

const ResetButton = styled.button`
  padding: 0.75rem 1.5rem;
  background: #0969da;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  transition: background 0.2s;

  &:hover {
    background: #0860ca;
  }
`;

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <>
      <Header />
      <Container>
        <Title>Something went wrong!</Title>
        <Message>
          An unexpected error occurred. Please try again or contact support if
          the problem persists.
        </Message>
        <ResetButton onClick={reset}>Try again</ResetButton>
      </Container>
    </>
  );
}
