# Project background

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

- install all dependencies pnpm install

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

### Notes/Task

#### Deliverables

[x] A simple React app that uses Apollo Client to fetch and display users from the
GraphQL API.
[ ] Proper TypeScript types for the GraphQL query response and variables.

#### Documentation

[ ] Please provide a README file with clear instructions on how to set up and run your project,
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

[ ] Add proper types

[ ] Add pagination\*

[ ] Quick layouts\*

[x] Tailwind for styling

[ ] Add nice rendering\*

[x] Add state handling; loading, error, image loading slow connections

[ ] Pre fetch next page

[ ] Fix TS error

\*Optional

### Note, DEP

- https://www.apollographql.com/blog/next-js-getting-started
