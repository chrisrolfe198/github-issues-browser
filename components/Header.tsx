"use client";

import styled from "styled-components";
import Link from "next/link";

const HeaderContainer = styled.header`
  background-color: #24292f;
  color: white;
  padding: 1rem 2rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
`;

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Title = styled.h1`
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;

  a {
    color: white;
    text-decoration: none;

    &:hover {
      opacity: 0.8;
    }
  }
`;

const Subtitle = styled.span`
  font-size: 0.875rem;
  font-weight: 400;
  opacity: 0.8;
  margin-left: 1rem;
`;

export default function Header() {
  return (
    <HeaderContainer>
      <HeaderContent>
        <Title>
          <Link href="/issues">
            GitHub Issues Browser
            <Subtitle>facebook/react</Subtitle>
          </Link>
        </Title>
      </HeaderContent>
    </HeaderContainer>
  );
}
