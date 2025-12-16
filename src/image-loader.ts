'use client'

export default function myImageLoader({ src, width, quality }: { src: string, width: number, quality?: number }) {
  if (src.startsWith('https://images.unsplash.com')) {
    const url = new URL(src)
    url.searchParams.set('w', width.toString())
    url.searchParams.set('q', (quality || 75).toString())
    url.searchParams.set('auto', 'format')
    return url.toString()
  }
  
  // Return original src for other domains (like productionsoundmixer.org)
  // as we can't optimize them dynamically without a proxy
  return src
}
