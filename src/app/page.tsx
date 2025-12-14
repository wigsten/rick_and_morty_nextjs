'use client'

import Image from "next/image";
import { useEffect, useState } from "react";

const getPosts = async (props: any) => {
  // { page: 0 }: { page: number }
  console.log('what are my props ', props)
  const res = await fetch('https://rickandmortyapi.com/graphql', { // CONST 
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // 'Authorization': `Bearer ${process.env.GRAPHQL_API_TOKEN}`,
    },
    body: JSON.stringify({
      // filter: { name: \"rick\" }
      "query": `query { 
        characters(page: ${0}, ) 
          { 
            info { count, pages } 
            results { name, image, species } 
        } 
        }`
    }),
  });

  return res

  // if (!res.ok) {
  //   throw new Error('Failed to fetch data');
  // }

  // const { data } = await res.json();

  // return data.posts;
}

export default function Home() {
  // probably future implemenmtation
  const [page, setPage] = useState(0)
  const [charList, setCharList] = useState<any>(null)
  // states // queryStack?
  const [isLoading, setIsLoading] = useState(false)
  const [isError, setIsError] = useState(false)
  const TOTAL_ITEMS = 20;

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)

      const res = await getPosts({ page })
      if (!res.ok) setIsError(true)

      const deets = await res.json()
      setCharList(deets)

      setIsLoading(false)

    }

    fetchData()
  }, [page])
  const list = charList?.data?.characters.results
  return (
    <div>
      loading: {isLoading ? 'true' : 'false'}<br />
      error: {isError ? 'true' : 'false'}<br />
      charList: {!!list?.length && <>
        <>
          total chars: {charList?.data.characters?.info?.length}<br />
          {/* CHAR INTERFACE */}
          {list.map((char: any) => (
            // start card
            <div key={char.image}>
              {char.name}
              {char.species}
              {char.image}
              <Image placeholder="empty" loading="lazy" width="200" height="200" src={char.image} alt="" />
            </div>
          ))}
        </>
      </>}
    </div>
  );
}
