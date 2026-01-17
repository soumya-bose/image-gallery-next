"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Gallery from "@/components/gallery"
import Pagination from "@/components/pagination"
import { fetchGalleryImages } from "./actions"

export default function Home() {
  const [images, setImages] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState("")
  const [totalPages, setTotalPages] = useState(1)

  const loadImages = async (page: number, query: string) => {
    try {
      setIsLoading(true)
      const result = await fetchGalleryImages(page, query)

      if (result.error) {
        setImages([])
      } else {
        setImages(result.images)
        setTotalPages(result.totalPages)
      }

      setCurrentPage(page)
    } finally {
      setIsLoading(false)
    }
  }

  // Initial load - fetch latest photos
  useEffect(() => {
    loadImages(1, "")
  }, [])

  // Handle search
  const handleSearch = (query: string) => {
    setSearchQuery(query)
    loadImages(1, query)
  }

  // Handle pagination
  const handlePageChange = (page: number) => {
    loadImages(page, searchQuery)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <main className="min-h-screen bg-background">
      <Header onSearch={handleSearch} />
      <div className="container mx-auto px-4 py-8">
        {isLoading && (
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-foreground mb-4"></div>
              <p className="text-foreground/60">Loading images...</p>
            </div>
          </div>
        )}

        {!isLoading && images.length === 0 && (
          <div className="flex items-center justify-center py-16">
            <p className="text-foreground/60">No images found. Try a different search.</p>
          </div>
        )}

        {!isLoading && images.length > 0 && (
          <>
            <Gallery images={images} />
            <Pagination
              currentPage={currentPage}
              totalPages={Math.min(totalPages, 100)}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>
    </main>
  )
}
