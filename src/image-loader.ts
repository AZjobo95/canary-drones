'use client'

export default function myImageLoader({ src, width, quality }: { src: string, width: number, quality?: number }) {
  if (src.startsWith('https://images.unsplash.com')) {
    const url = new URL(src)
    url.searchParams.set('w', width.toString())
    url.searchParams.set('q', (quality || 65).toString()) // Reduced default quality to 65 for better compression
    url.searchParams.set('auto', 'format') // This ensures Unsplash serves WebP/AVIF if supported
    url.searchParams.set('fm', 'webp') // Explicitly request WebP as a fallback preference
    return url.toString()
  }
  
  // Return original src for other domains
  return src
}
