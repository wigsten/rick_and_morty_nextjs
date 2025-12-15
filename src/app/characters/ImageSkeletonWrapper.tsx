import Image from "next/image";
import { useState } from "react";
import { ISingleCard } from "./SingleCard";

const BgSkeleton = () => (
  <div role="status" className="bg-gray-200 space-y-8 animate-pulse md:space-y-0 flex items-center h-full absolute w-full top-0 left-0 -z-1">
    <div className="flex items-center justify-center w-full h-full rounded-base w-full h-full">
      <svg className="w-11 h-11 text-fg-disabled" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m3 16 5-7 6 6.5m6.5 2.5L16 13l-4.286 6M14 10h.01M4 19h16a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z" /></svg>
    </div>
    <span className="sr-only">Loading...</span>
  </div>
)

/**
 * 
 * Simple wrapper to show a skeleton while the image is loading
 */

export default function ImageSkeletonWrapper({ image }: { image: ISingleCard["image"] }) {
  const [isLoaded, setIsLoaded] = useState(false);
  return (
    <div style={{ width: '200px', height: '200px' }} className="relative">
      <Image
        src={image}
        alt={''}
        width={'200'}
        height={'200'}
        style={{
          opacity: isLoaded ? 1 : 0,
        }}
        onLoad={() => {
          setIsLoaded(true)
        }}
      />
      <BgSkeleton />
    </div>
  );

}
