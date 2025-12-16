# Project background

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

- cd into `./app`
- install all dependencies `pnpm install`
- create a file in root of ./app -> `.env.local`
- - add value `NEXT_PUBLIC_RICK_API_URL=https://rickandmortyapi.com/graphql`
- run project with `pnpm dev`

## For development

- make sure to run `pnpm codegen --watch` to ensure types are up to date

### Notes/Task

App has been built with reasonable time spent but could improve or change direction depending on
the task/brief. It has only been tested in dev mode but should support an e-2-e journey via
vercel deployment or something similar.
I have utilised the codegen tool to generate the types in place of TypeScript. The implementation
is type safe.
With more time I would probably have built a full pagination component, added some more
specificity on each component (what it outputs etc), and broken down the app even more to a more
granular level (eg seperate: the graph query, any loaders, and pagination component).
The flatter the better, and easier to add unit tests.
I did not use much AI tools as I wanted to try my own skills and learn about using graphQL as
this is a technology I have only played with in the past.
I believe adding an LLM to help would have speed up the development significantly.

#### Deliverables

[x] A simple React app that uses Apollo Client to fetch and display users from the
GraphQL API.
[x] Proper TypeScript types for the GraphQL query response and variables.

#### Documentation

[x] Please provide a README file with clear instructions on how to set up and run your project,
as well as any other information that will help us understand your code.

#### Submission

Please submit your code as a ZIP file or a link to a GitHub repository. In the second interview
stage with a team lead and software engineer, be prepared to present your solution and
discuss your design choices.

#### Example code

```
{
  characters(page: 2) {
    info {
      count
    }
    results {
      name
      species
      image
    }

  }
}
```

## Todos

[x] Add Apollo Client.

[x] Add proper types

[x] Add pagination\*

[x] Quick layouts\*

[x] Tailwind for styling

[X] Add nice rendering\*

[x] Add state handling; loading, error, image loading slow connections

[x] Pre fetch next page

[x] Fix TS error

\*Optional

### Note, DEP

- https://www.apollographql.com/blog/next-js-getting-started
