// import { ApolloProvider } from '@apollo/client';
import { ApolloProvider } from "@apollo/client/react";
import client from './apollo-client'

const ApolloProviderWrapper = ({ children }) => {
  return (
    <ApolloProvider client={client}>
      {children}
    </ApolloProvider>
  );
};

export default ApolloProviderWrapper;
