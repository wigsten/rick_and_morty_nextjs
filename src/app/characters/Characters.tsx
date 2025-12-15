import { gql, TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import SingleCard from './SingleCard'
import { useCallback, useEffect, useState } from "react";
import { graphql } from '../../gql'
import { AllCharactersWithPageQueryQuery, AllCharactersWithPageQueryQueryVariables } from "@/gql/graphql";


// Todo: Move to a separate file
const allCharactersWithPageDocument = graphql(`
  query allCharactersWithPageQuery($page: Int!) {
    characters (page: $page) {
      info {count, pages, next, prev}
      results {name, image, species}
    }
  }
`);

export default function Characters() {

  const [currentPage, setCurrentPage] = useState(1);

  const { loading, error, data, client } = useQuery<AllCharactersWithPageQueryQuery, AllCharactersWithPageQueryQueryVariables>(
    allCharactersWithPageDocument,
    {
      variables: {
        page: currentPage
      }
    }
  );

  useEffect(() => {
    // Pre-fetch next page to improve UX and perceived speed
    // Could be removed if the current page is loaded
    // via a query param instead 
    // A query param could make the page shareable/linkable.
    client.query({
      query: allCharactersWithPageDocument,
      variables: {
        page: currentPage + 1
      },
      // updateQuery 
    })
  }, [currentPage, client])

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
  const info = data?.characters?.info

  /**
   * There is an overall loader at the title level.
   * However we load current page and the next page on load
   * to make it look appear more faster when navigating pages.
   * 
   */

  return <>
    <div className="justify-self-center">
      <div style={{ maxWidth: '1200px' }} className="mb-50 mt-10">
        <div className="flex justify-between mb-4 items-center">
          <h1 className="text-3xl">All Rick and Morty character&lsquo;s ({data?.characters?.info?.count || 0})</h1>
          {loading ? (
            <div>
              <svg className="mr-3 ml-10 size-5 animate-spin text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </div>
          ) : ''}
        </div>
        {!loading && (
          <div className="grid grid-cols-4 gap-4">
            {allCharacters?.length && allCharacters?.map((char, idx) => (
              <SingleCard key={char?.image || idx} {...char} />
            ))}
          </div>
        )}
        <div className="flex gap-4 my-5 align-middle items-center justify-self-center">
          <button disabled={!info?.prev} onClick={() => decrementPage()} className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded ${!info?.prev ? 'opacity-50 cursor-not-allowed' : ''}`}>
            Prev
          </button>
          <span>Page: {currentPage}</span>
          <button disabled={!info?.next} onClick={() => incrementPage()} className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded ${!info?.next ? 'opacity-50 cursor-not-allowed' : ''}`}>
            Next
          </button>
        </div>
      </div>
    </div>
  </>
}
