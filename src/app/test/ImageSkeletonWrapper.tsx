import Image from "next/image";
import { useState } from "react";
import { ISingleCard } from "./SingleCard";

const Loader = () => (
  <div role="status" className="space-y-8 animate-pulse md:space-y-0 md:space-x-8 rtl:space-x-reverse md:flex md:items-center">
    <div className="flex items-center justify-center w-full h-48 bg-neutral-quaternary rounded-base sm:w-96">
      <svg className="w-11 h-11 text-fg-disabled" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m3 16 5-7 6 6.5m6.5 2.5L16 13l-4.286 6M14 10h.01M4 19h16a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z" /></svg>
    </div>
    <span className="sr-only">Loading...</span>
  </div>
)

export default function ImageSkeletonWrapper({ image }: { image: ISingleCard["image"] }) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div style={{ width: '200px', height: '200px' }}>
      {image} {isLoaded ? 'true' : 'false'}
      {(!isLoaded) && <Loader />}
      {image}
      <Image
        src={image}
        alt={''}
        width={'200'}
        height={'200'}
        onLoad={() => {
          console.log('does this fire')
          setIsLoaded(true)
        }}
      // style={{ display: isLoaded ? 'block' : 'none' }}
      />
    </div>
  );

}
