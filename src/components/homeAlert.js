'use client'

import { useState, useSyncExternalStore } from 'react'

const storageKey = 'hc-alert-dismissed'
const hideDismissed = `{var a=document.currentScript.previousElementSibling;try{if(localStorage.getItem('${storageKey}')===a.dataset.alert)a.style.display='none'}catch(e){}}`
const subscribe = () => () => {}

const readDismissed = () => {
    try {
        return localStorage.getItem(storageKey)
    } catch {
        return null
    }
}

export default function HomeAlert({ id, tone = 'red', children }) {
    const dismissed = useSyncExternalStore(subscribe, readDismissed, () => null)
    const [closed, setClosed] = useState(false)
    if (closed || dismissed === id) return null

    const dismiss = () => {
        setClosed(true)
        try {
            localStorage.setItem(storageKey, id)
        } catch {}
    }

    return (
        <>
            <aside className={`home-card home-alert home-alert--${tone} flex flex-col`} aria-labelledby='home-alert-title' data-alert={id} suppressHydrationWarning>
                {children}
                <button type='button' className='home-alert-close hit-area' aria-label='Dismiss alert' onClick={dismiss}>
                    <svg width='28' height='28' viewBox='0 0 28 28' fill='currentColor' aria-hidden='true'>
                        <rect width='28' height='28' rx='14' />
                        <path d='M18.999 10.1304L15.1309 13.9995L18.999 17.8687L18.4336 18.4351L17.8682 19.0005L14 15.1304L10.1318 19.0005L9.56641 18.4351L9.00098 17.8687L12.8682 13.9995L9.00098 10.1304L10.1318 8.99951L14 12.8677L17.8682 8.99951L18.999 10.1304Z' />
                    </svg>
                </button>
            </aside>
            <script type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: hideDismissed }} />
        </>
    )
}
