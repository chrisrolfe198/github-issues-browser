"use client";

import styled from "styled-components";
import { IssueState } from "@/types/github";

const FilterContainer = styled.div`
  background: white;
  border: 1px solid #d0d7de;
  border-radius: 6px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #d0d7de;
  border-radius: 6px;
  font-size: 1rem;
  margin-bottom: 1rem;

  &:focus {
    outline: none;
    border-color: #0969da;
    box-shadow: 0 0 0 3px rgba(9, 105, 218, 0.1);
  }
`;

const FilterGroup = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

const FilterButton = styled.button<{ $active: boolean }>`
  padding: 0.5rem 1rem;
  border: 1px solid #d0d7de;
  border-radius: 6px;
  background: ${(props) => (props.$active ? "#0969da" : "white")};
  color: ${(props) => (props.$active ? "white" : "#24292f")};
  font-size: 0.875rem;
  font-weight: 500;
  transition: all 0.2s;

  &:hover {
    background: ${(props) => (props.$active ? "#0860ca" : "#f6f8fa")};
  }
`;

const Label = styled.label`
  display: block;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #24292f;
`;

interface SearchFilterProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedState: IssueState;
  onStateChange: (state: IssueState) => void;
}

export default function SearchFilter({
  searchTerm,
  onSearchChange,
  selectedState,
  onStateChange,
}: SearchFilterProps) {
  return (
    <FilterContainer>
      <div>
        <Label htmlFor="search">Search Issues</Label>
        <SearchInput
          id="search"
          type="text"
          placeholder="Search by title or body..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div>
        <Label>Filter by Status</Label>
        <FilterGroup>
          <FilterButton
            $active={selectedState === "ALL"}
            onClick={() => onStateChange("ALL")}
          >
            All
          </FilterButton>
          <FilterButton
            $active={selectedState === "OPEN"}
            onClick={() => onStateChange("OPEN")}
          >
            Open
          </FilterButton>
          <FilterButton
            $active={selectedState === "CLOSED"}
            onClick={() => onStateChange("CLOSED")}
          >
            Closed
          </FilterButton>
        </FilterGroup>
      </div>
    </FilterContainer>
  );
}
