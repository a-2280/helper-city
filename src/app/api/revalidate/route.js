import { revalidateTag } from 'next/cache'
import { parseBody } from 'next-sanity/webhook'

export async function POST(request) {
    const { isValidSignature, body } = await parseBody(request, process.env.SANITY_REVALIDATE_SECRET)
    if (!isValidSignature) return new Response('Invalid signature', { status: 401 })
    if (!body?._type) return new Response('Missing document type', { status: 400 })
    revalidateTag(body._type, 'max')
    return Response.json({ revalidated: body._type })
}
