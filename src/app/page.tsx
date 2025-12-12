'use client'

import Image from "next/image";
import { useEffect } from "react";

// app/page.js or any Server Component
const getPosts = async () => {
  const res = await fetch('https://rickandmortyapi.com/graphql', { // CONST 
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // Include authorization header if needed
      // 'Authorization': `Bearer ${process.env.GRAPHQL_API_TOKEN}`,
    },
    body: JSON.stringify({
      "query": "query { characters(page: 2, filter: { name: \"rick\" }) { info { count } results { name } } }"
      // query: ` // TYPES 
      //   query   
      //     characters(page: 2, filter: { name: "rick" }) {
      //       info {
      //         count
      //       }
      //       results {
      //         name
      //       }
      //     }
      //     location(id: 1) {
      //       id
      //     }
      //     episodesByIds(ids: [1, 2]) {
      //       id
      //     }
      // `,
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

  useEffect(() => {
    const fetchData = async () => {
      const data = await getPosts()
      const deets = await data.json()

      console.log('data ', data, deets)

    }
    fetchData()
  }, [])
  return (
    <div>
      App.
    </div>
  );
}
