import Image from 'next/image'

export default function Icon({ name, size = 38 }) {
    if (!name) return null
    return <Image src={`/icons/${name}.svg`} alt='' width={size} height={size} />
}
