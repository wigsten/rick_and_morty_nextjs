'use client'

import ApolloProviderWrapper from '../ApolloProviderWrapper';
import Characters from './Characters';

export default function Page() {
  return (
    <ApolloProviderWrapper>
      <Characters />
    </ApolloProviderWrapper>
  )
}
