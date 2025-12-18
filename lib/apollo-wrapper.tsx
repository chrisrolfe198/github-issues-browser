import {
  ApolloProvider,
  ApolloClient,
  InMemoryCache,
  HttpLink,
  ApolloLink,
} from "@apollo/client";
import { PropsWithChildren, useMemo } from "react";

export function ApolloWrapper({ children }: PropsWithChildren) {
  const client = useMemo(() => {
    const httpLink = new HttpLink({
      uri: "https://api.github.com/graphql",
    });

    const authLink = new ApolloLink((operation, forward) => {
      const token = process.env.NEXT_PUBLIC_GITHUB_TOKEN;

      operation.setContext({
        headers: {
          authorization: token ? `Bearer ${token}` : "",
        },
      });

      return forward(operation);
    });

    return new ApolloClient({
      link: authLink.concat(httpLink),
      cache: new InMemoryCache(),
      defaultOptions: {
        watchQuery: {
          fetchPolicy: "cache-and-network",
        },
      },
    });
  }, []);

  return <ApolloProvider client={client}>{children}</ApolloProvider>;
}
