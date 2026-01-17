"use client"

import { useState } from "react"
import Image from "next/image"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface GalleryProps {
  images: any[]
}

export default function Gallery({ images }: GalleryProps) {
  const [selectedImage, setSelectedImage] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openModal = (image: any) => {
    setSelectedImage(image)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedImage(null)
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
        {images.map((image) => (
          <button
            key={image.id}
            onClick={() => openModal(image)}
            className="group relative aspect-square overflow-hidden rounded-lg bg-muted cursor-pointer border-0 p-0"
          >
            <Image
              src={image.urls.small || "/placeholder.svg"}
              alt={image.alt_description || "Gallery image"}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
              <p className="text-white text-sm font-medium truncate">{image.user.name}</p>
            </div>
          </button>
        ))}
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] w-full h-full p-0 flex flex-col bg-black/95 [&_[data-slot=dialog-close]]:text-red-500 [&_[data-slot=dialog-close]]:hover:text-red-700">
          <DialogHeader className="sr-only">
            <DialogTitle>Image Preview</DialogTitle>
          </DialogHeader>
          {selectedImage && (
            <div className="relative flex-1 w-full p-4">
              <Image
                src={selectedImage.urls.regular || selectedImage.urls.small || "/placeholder.svg"}
                alt={selectedImage.alt_description || "Gallery image"}
                fill
                className="object-contain rounded-lg"
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 80vw, 70vw"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-sm rounded-lg p-4">
                <p className="text-white text-sm font-medium">{selectedImage.user.name}</p>
                {selectedImage.description && (
                  <p className="text-white/90 text-xs mt-1 line-clamp-2">{selectedImage.description}</p>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
