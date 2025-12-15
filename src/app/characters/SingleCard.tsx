import { Character } from "@/gql/graphql";
import Image from "next/image";
import ImageSkeletonWrapper from './ImageSkeletonWrapper'

export interface ISingleCard {
  name: string;
  species: string;
  image: string;
}

/**
 * Todo: 
 * This Partial <Character> is a temporary fix. 
 * Docs allude to using Fragments but I'm keeping this like this for now. 
 */

export default function SingleCard(props: Partial<Character>) {
  const { name, species, image } = props
  return (
    <>
      <div className="max-w-sm rounded overflow-hidden shadow-lg" style={{ width: 200 }}>
        <ImageSkeletonWrapper image={image || ''} />
        {/* <Image width="200" height="200" className="w-full" src={image || ''} alt="" /> */}
        <div className="px-6 py-4">
          <div className="font-bold text-xl mb-1">{name}</div>
          <p className="text-gray-700 text-base">
            {species}
          </p>
        </div>
      </div>
    </>
  )
}
