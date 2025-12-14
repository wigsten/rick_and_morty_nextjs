// todo MAKE TS
import { ApolloClient, HttpLink, InMemoryCache, gql } from "@apollo/client";

// const client = () => {
//   return new ApolloClient({
//     link: new HttpLink({ uri: "https://rickandmortyapi.com/graphql" }),
//     cache: new InMemoryCache(),
//   });
// };

// export default client;

const client = new ApolloClient({
  link: new HttpLink({ uri: "https://rickandmortyapi.com/graphql" }),
  cache: new InMemoryCache(),
});

 export default client;