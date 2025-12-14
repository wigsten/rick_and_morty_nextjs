// todo MAKE TS
import { ApolloClient, HttpLink, InMemoryCache, gql } from "@apollo/client";

const createApolloClient = () => {
  return new ApolloClient({
    uri: "https://countries.trevorblades.com",
    cache: new InMemoryCache(),
  });
};

export default createApolloClient;
