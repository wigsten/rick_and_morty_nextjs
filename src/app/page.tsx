import Link from "next/link";

export default function Home() {
  return <div className="mx-5 my-10">
    <Link className="mt-3 m-3 text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none" href="/characters">Go to Rick and Morty Character&lsquo;s</Link>
  </div>
}
