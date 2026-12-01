'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

let navigated = false

export default function Template({ children }) {
    const pathname = usePathname()
    useEffect(() => {
        navigated = true
    }, [])
    return <div key={pathname} className={`flex flex-col gap-180 m-gap-120 ${navigated ? 'page-fade' : ''}`}>{children}</div>
}
