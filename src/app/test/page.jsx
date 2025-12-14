'use client'

import { ApolloClient, HttpLink, httpLink, InMemoryCache } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import SubComp from './SubComp'
import ApolloProviderWrapper from '../ApolloProviderWrapper'


const client = new ApolloClient({
  link: new HttpLink({ uri: "https://rickandmortyapi.com/graphql" }),
  cache: new InMemoryCache(),
});

export default function Page() {
  return (
    <ApolloProviderWrapper>
    <>
      <>hi.</>
      <SubComp />
    </>
    </ApolloProviderWrapper>
  )
}
