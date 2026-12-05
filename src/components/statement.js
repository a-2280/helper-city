export default function Statement({ text }) {
    if (!text) return null
    return <p className='statement hc-statement text-center'>{text}</p>
}
