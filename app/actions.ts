"use server"

export async function fetchGalleryImages(page: number, query: string) {
  const UNSPLASH_ACCESS_KEY = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY
  const PER_PAGE = 20

  try {
    const endpoint = query
      ? `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&page=${page}&per_page=${PER_PAGE}`
      : `https://api.unsplash.com/photos?page=${page}&per_page=${PER_PAGE}&order_by=latest`

    const response = await fetch(endpoint, {
      headers: {
        Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
      },
    })

    const data = await response.json()

    if (query) {
      return {
        images: data.results || [],
        totalPages: data.total_pages || 1,
        error: null,
      }
    } else {
      return {
        images: data || [],
        totalPages: 100,
        error: null,
      }
    }
  } catch (error) {
    console.error("[v0] Error fetching images:", error)
    return {
      images: [],
      totalPages: 1,
      error: "Failed to fetch images",
    }
  }
}
