export function extractYoutubeId(url: string): string {
  try {
    const parsed = new URL(url)
    const videoId = parsed.searchParams.get('v')

    if (videoId) {
      return videoId
    }

    const segments = parsed.pathname.split('/').filter(Boolean)

    if (parsed.hostname.endsWith('youtu.be')) {
      return segments[0] ?? ''
    }

    if (['shorts', 'embed', 'live'].includes(segments[0] ?? '')) {
      return segments[1] ?? ''
    }

    return segments[0] ?? ''
  } catch {
    return ''
  }
}
