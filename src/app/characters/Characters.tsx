import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import SingleCard from './SingleCard'

// pass in page. 
// 

const GET_CHARACTERS_QUERY = gql`
  query {
    characters (page:0) {
      info {count, pages}
      results {name, image, species}
    }
  }
`;

interface ICharacter {
  image: string;
  name: string;
  species: string
}

export default function Characters() {

  const { loading, error, data } = useQuery(GET_CHARACTERS_QUERY);

  if (loading) return <p>Loading all characters...</p>;
  if (error) return <p>Error : {error.message}</p>;

  const allCharacters = data?.characters?.results


  return <>
    <div className="justify-self-center">
      <div style={{ maxWidth: '900px' }} className="">
        loading: {loading ? 'true' : 'false'}<br />
        error: {error ? 'true' : 'false'}<br />
        {!!allCharacters?.length && <>
          <>
            total chars: {data?.characters?.info?.length}<br />
            <div className="grid grid-cols-3 gap-4">
              {allCharacters?.map((char: ICharacter) => (
                <SingleCard key={char.image} image={char.image} name={char.name} species={char.species} />
              ))}
            </div>
          </>
        </>}
      </div>
    </div>
  </>
}

