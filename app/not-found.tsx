"use client";

import styled from "styled-components";
import Link from "next/link";
import Header from "@/components/Header";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 4rem;
  font-weight: 700;
  color: #24292f;
  margin-bottom: 1rem;
`;

const Message = styled.p`
  font-size: 1rem;
  color: #57606a;
  margin-bottom: 2rem;
`;

const HomeLink = styled(Link)`
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background: #0969da;
  color: white;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 600;
  transition: background 0.2s;

  &:hover {
    background: #0860ca;
  }
`;

export default function NotFound() {
  return (
    <Container>
      <Title>404</Title>
      <Message>Page not found</Message>
      <HomeLink href="/issues">Go to Issues</HomeLink>
    </Container>
  );
}
