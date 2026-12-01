'use client'

import { ReactLenis } from 'lenis/react'
import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}
const prefersMotion = () => !matchMedia('(prefers-reduced-motion: reduce)').matches

export default function SmoothScroll() {
    const smooth = useSyncExternalStore(subscribe, prefersMotion, () => false)
    return smooth && <ReactLenis root options={{ duration: 1.2, stopInertiaOnNavigate: true }} />
}
