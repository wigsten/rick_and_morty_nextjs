import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import SingleCard from './SingleCard'
import { useCallback, useState } from "react";

// pass in page. 
// 

const GET_CHARACTERS_QUERY = gql`
  query Characters($page: Int!) {
    characters (page: $page) {
      info {count, pages}
      results {name, image, species}
    }
  }
`;
interface ISingleCharacter {
  image: string;
  name: string;
  species: string
}

interface IInfo {
  count: number;
  pages: number;
}

interface IResult {
  result: ISingleCharacter[];
  info: IInfo
}

interface ICharacter {
  characters: IResult
}


export default function Characters() {

  const [currentPage, setCurrentPage] = useState(0);
  console.log('currentPage ', currentPage)

  const { loading, error, data } = useQuery<{
    data: {
      characters: ICharacter,
      info: IInfo
    }
  }>(
    GET_CHARACTERS_QUERY,
    {
      variables: {
        page: currentPage
      }
    }
  );
  const incrementPage = useCallback(() => {
    console.log('in clicking')
    const newVal = currentPage + 1
    setCurrentPage(newVal)
  }, [currentPage])

  const decrementPage = useCallback(() => {
    console.log('de clicking')
    const newVal = currentPage - 1
    setCurrentPage(newVal)
  }, [currentPage])

  if (loading) return <p>Loading all characters...</p>;
  if (error) return <p>Error : {error.message}</p>;

  const allCharacters = data?.characters?.results


  const isLastPageOrEmpty = false
  // !data?.characters?.info?.pages <= 1
  // || (data?.characters?.info.pages === currentPage + 1) // last page

  console.log('currentPage ', currentPage)

  return <>
    <div className="justify-self-center">
      <div style={{ maxWidth: '1200px' }} className="mb-50">
        loading: {loading ? 'true' : 'false'}<br />
        error: {error ? 'true' : 'false'}<br />
        {!!allCharacters?.length && <>
          <>
            <h1 className="text-5xl">List of all characters</h1>
            total chars: {data?.characters?.info?.length}<br />
            <div className="grid grid-cols-4 gap-4">
              {allCharacters?.map((char: ISingleCharacter) => (
                <SingleCard key={char.image} image={char.image} name={char.name} species={char.species} />
              ))}
            </div>
          </>
        </>}
        <div className="flex gap-4 my-5 align-middle items-center justify-self-center">
          <button disabled={currentPage === 0} onClick={() => decrementPage()} className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded ${currentPage === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}>
            Prev
          </button>
          <span>Page: {currentPage + 1}</span>
          <button disabled={isLastPageOrEmpty} onClick={() => incrementPage()} className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded ${isLastPageOrEmpty ? 'opacity-50 cursor-not-allowed' : ''}`}>
            Next
          </button>
        </div>
      </div>
    </div>
  </>
}

