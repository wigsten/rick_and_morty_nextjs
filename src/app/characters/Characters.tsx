import { gql, TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import SingleCard from './SingleCard'
import { useCallback, useState } from "react";

interface GetCharacterResult {
  result: ISingleCharacter[];
  info: IInfo
}

interface GetCharacterVariables {
  page: number
}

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
  results: ISingleCharacter[];
  info: IInfo
}

const GET_CHARACTERS_QUERY: TypedDocumentNode<GetCharacterResult, GetCharacterVariables> = gql`
  query Characters($page: Int!) {
    characters (page: $page) {
      info {count, pages}
      results {name, image, species}
    }
  }
`;

export default function Characters() {

  const [currentPage, setCurrentPage] = useState(1);

  const { loading, error, data } = useQuery<{
    characters: IResult,
  }>(
    GET_CHARACTERS_QUERY,
    {
      variables: {
        page: currentPage
      }
    }
  );

  const incrementPage = useCallback(() => {
    const newVal = currentPage + 1
    setCurrentPage(newVal)
  }, [currentPage])

  const decrementPage = useCallback(() => {
    const newVal = currentPage - 1
    setCurrentPage(newVal)
  }, [currentPage])

  if (error) return <p>Something went wrong ({error.message})</p>;

  const allCharacters = data?.characters?.results

  const isLastPageOrEmpty = false
  // !data?.characters?.info?.pages <= 1
  // || (data?.characters?.info.pages === currentPage + 1) // last page

  return <>
    <div className="justify-self-center">
      <div style={{ maxWidth: '1200px' }} className="mb-50 mt-10">
        <div className="flex justify-between mb-4 items-center">
          <h1 className="text-3xl">All Rick and Morty character&lsquo;s ({data?.characters?.info?.count || 0})</h1>
          {loading ? (
            <div>
              <svg className="mr-3 ml-10 size-5 animate-spin text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </div>
          ) : ''}
        </div>
        {!loading && (
          <div className="grid grid-cols-4 gap-4">
            {allCharacters?.length && allCharacters?.map((char: ISingleCharacter) => (
              <SingleCard key={char.image} image={char.image} name={char.name} species={char.species} />
            ))}
          </div>
        )}
        <div className="flex gap-4 my-5 align-middle items-center justify-self-center">
          <button disabled={currentPage === 1} onClick={() => decrementPage()} className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded ${currentPage === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}>
            Prev
          </button>
          <span>Page: {currentPage}</span>
          <button disabled={isLastPageOrEmpty} onClick={() => incrementPage()} className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded ${isLastPageOrEmpty ? 'opacity-50 cursor-not-allowed' : ''}`}>
            Next
          </button>
        </div>
      </div>
    </div>
  </>
}
