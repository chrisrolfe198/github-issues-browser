"use client";

import styled from "styled-components";

const PaginationContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  padding: 2rem 0;
`;

const PageButton = styled.button<{ disabled?: boolean }>`
  padding: 0.5rem 1rem;
  border: 1px solid #d0d7de;
  border-radius: 6px;
  background: white;
  color: #24292f;
  font-size: 0.875rem;
  font-weight: 500;
  transition: all 0.2s;

  &:hover:not(:disabled) {
    background: #f6f8fa;
    border-color: #0969da;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const PageInfo = styled.span`
  color: #57606a;
  font-size: 0.875rem;
`;

interface PaginationProps {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  onNextPage: () => void;
  onPreviousPage: () => void;
  currentPage?: number;
}

export default function Pagination({
  hasNextPage,
  hasPreviousPage,
  onNextPage,
  onPreviousPage,
  currentPage,
}: PaginationProps) {
  return (
    <PaginationContainer>
      <PageButton onClick={onPreviousPage} disabled={!hasPreviousPage}>
        ← Previous
      </PageButton>
      {currentPage && <PageInfo>Page {currentPage}</PageInfo>}
      <PageButton onClick={onNextPage} disabled={!hasNextPage}>
        Next →
      </PageButton>
    </PaginationContainer>
  );
}
