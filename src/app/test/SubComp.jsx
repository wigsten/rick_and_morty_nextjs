import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import SingleCard from './SingleCard'

const GET_CHARACTERS_QUERY = gql`
  query {
    characters (page:0) {
      info {count, pages}
      results {name, image, species}
    }
  }
`;

export default function SubComp () {

  const { loading, error, data } = useQuery(GET_CHARACTERS_QUERY);
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error : {error.message}</p>;

  const list = data?.characters.results


  return <>
  <div className="justify-self-center">
    <div style={{maxWidth: '900px'}} className="">
        loading: {loading ? 'true' : 'false'}<br />
        error: {error ? 'true' : 'false'}<br />
        charList: {!!list?.length && <>
          <>
            total chars: {data.characters?.info?.length}<br />
            {/* CHAR INTERFACE */}
            <div className="grid grid-cols-3 gap-4">
            {list.map((char) => (
              <SingleCard key={char.image} image={char.image} name={char.name} species={char.species} />
            ))}
            </div>
          </>
        </>}
      </div>
      </div>
    </>
}

