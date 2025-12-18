"use client";

import { ApolloWrapper } from "@/lib/apollo-wrapper";
import { GlobalStyles } from "@/lib/global-styles";
import { PropsWithChildren } from "react";

export default function ClientProviders({ children }: PropsWithChildren) {
  return (
    <>
      <GlobalStyles />
      <ApolloWrapper>{children}</ApolloWrapper>
    </>
  );
}
