export default function Statement({ text }) {
    if (!text) return null
    return <p className='hc-focused hc-statement text-center'>{text}</p>
}
