'use client'

import { ApolloClient, HttpLink, httpLink, InMemoryCache } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import SubComp from './SubComp'

const client = new ApolloClient({
  link: new HttpLink({ uri: "https://rickandmortyapi.com/graphql" }),
  cache: new InMemoryCache(),
});

export default function Page() {
  return (
    <ApolloProvider client={client}>
      <>hi.</>
      <SubComp />
    </ApolloProvider>
  )
}
