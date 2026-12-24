import { NextRequest } from 'next/server'

// In the standalone build request.url carries the address the server is bound to
// (localhost:3000), not the public one, so take the origin from the proxy headers.
export function getPublicOrigin(request: NextRequest): string {
  const url = new URL(request.url)
  const host = request.headers.get('host') ?? url.host
  const proto =
    request.headers.get('x-forwarded-proto')?.split(',')[0].trim() ?? url.protocol.replace(':', '')
  return `${proto}://${host}`
}
