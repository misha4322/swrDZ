'use client'

import { SWRConfig } from 'swr'
import { fetcher } from '../lib/fetcher'

export default function SWRProvider({ children }) {
  return (
    <SWRConfig
      value={{
        fetcher,
        revalidateOnFocus: false,
        onError: (error) => {
          console.error('SWR Error:', error)
        }
      }}
    >
      {children}
    </SWRConfig>
  )
}