"use client";

import { useState, useEffect } from "react";
import { useQuery } from "@apollo/client";
import styled from "styled-components";
import { SEARCH_ISSUES } from "@/lib/queries";
import { SearchIssuesData, IssueState } from "@/types/github";
import SearchFilter from "@/components/SearchFilter";
import IssueCard from "@/components/IssueCard";
import Loading from "@/components/Loading";
import ErrorMessage from "@/components/ErrorMessage";
import Pagination from "@/components/Pagination";
import Container from "@/components/Container";

const ResultsInfo = styled.div`
  color: #57606a;
  font-size: 0.875rem;
  margin-bottom: 1rem;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 3rem;
  color: #57606a;
`;

const ISSUES_PER_PAGE = 20;

export default function IssuesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [selectedState, setSelectedState] = useState<IssueState>("OPEN");
  const [currentPage, setCurrentPage] = useState(1);
  const [cursors, setCursors] = useState<{ [key: number]: string }>({});

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
      setCurrentPage(1);
      setCursors({});
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Reset pagination when state filter changes
  useEffect(() => {
    setCurrentPage(1);
    setCursors({});
  }, [selectedState]);

  console.log("search term", debouncedSearchTerm);

  const { loading, error, data } = useQuery<SearchIssuesData>(SEARCH_ISSUES, {
    variables: {
      owner: "facebook",
      name: "react",
      first: ISSUES_PER_PAGE,
      after: cursors[currentPage] || null,
      states: selectedState === "ALL" ? ["OPEN", "CLOSED"] : [selectedState],
      query: debouncedSearchTerm
        ? {
            query: debouncedSearchTerm,
          }
        : undefined,
    },
  });

  const handleNextPage = () => {
    if (data?.repository.issues.pageInfo.hasNextPage) {
      setCursors({
        ...cursors,
        [currentPage + 1]: data.repository.issues.pageInfo.endCursor!,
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

  return (
    <Container>
      <SearchFilter
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedState={selectedState}
        onStateChange={setSelectedState}
      />

      {loading && <Loading text="Loading issues..." />}

      {error && (
        <ErrorMessage
          title="Failed to Load Issues"
          message={
            error.message ||
            "An error occurred while fetching issues. Please check your GitHub token and try again."
          }
        />
      )}

      {!loading && !error && data && (
        <>
          <ResultsInfo>
            Found {data.repository.issues.totalCount} issue
            {data.repository.issues.totalCount !== 1 ? "s" : ""}
            {debouncedSearchTerm && ` matching "${debouncedSearchTerm}"`}
          </ResultsInfo>

          {data.repository.issues.nodes.length === 0 ? (
            <EmptyState>
              <h3>No issues found</h3>
              <p>Try adjusting your search or filters.</p>
            </EmptyState>
          ) : (
            <>
              {data.repository.issues.nodes.map((issue) => (
                <IssueCard key={issue.id} issue={issue} />
              ))}

              <Pagination
                hasNextPage={data.repository.issues.pageInfo.hasNextPage}
                hasPreviousPage={currentPage > 1}
                onNextPage={handleNextPage}
                onPreviousPage={handlePreviousPage}
                currentPage={currentPage}
              />
            </>
          )}
        </>
      )}
    </Container>
  );
}
