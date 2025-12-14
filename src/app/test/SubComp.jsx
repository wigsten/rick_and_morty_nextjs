import Image from "next/image";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";


const GET_CHARACTERS = gql`
  query {
    characters (page:0) {
      info {count, pages}
      results {name, image, species}
    }
  }
`;

function SingleCard (props) {
  const {name, species, image}=props
  return (
    <>
      <div className="max-w-sm rounded overflow-hidden shadow-lg">
        <Image  width="200" height="200" className="w-full" src={image} alt="" />
        <div className="px-6 py-4">
          <div className="font-bold text-xl mb-2">{name}</div>
          <p className="text-gray-700 text-base">
            {/* Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus quia, nulla! Maiores et perferendis eaque, exercitationem praesentium nihil. */}
            {species}
          </p>
        </div>
      </div>
    </>
  )
}

export default function SubComp () {

  const { loading, error, data } = useQuery(GET_CHARACTERS);
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error : {error.message}</p>;

  const list = data?.characters.results


  return <>
<div>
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
</>
}

