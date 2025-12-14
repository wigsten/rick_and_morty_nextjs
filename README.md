This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

### Notes/Task

#### Deliverables

[ ] A simple React app that uses Apollo Client to fetch and display users from the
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
