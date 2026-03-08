"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import type { Photo } from "@/lib/photos";

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  photo: Photo;
  allPhotos: Photo[];
}

export function ImageModal({
  isOpen,
  onClose,
  photo,
  allPhotos,
}: ImageModalProps) {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  // Find the current photo's index
  useEffect(() => {
    const index = allPhotos.findIndex((p) => p.id === photo.id);
    setCurrentPhotoIndex(index >= 0 ? index : 0);
  }, [photo.id, allPhotos]);

  const currentPhoto = allPhotos[currentPhotoIndex];

  const handlePrevious = useCallback(() => {
    setCurrentPhotoIndex((prev) =>
      prev === 0 ? allPhotos.length - 1 : prev - 1
    );
  }, [allPhotos.length]);

  const handleNext = useCallback(() => {
    setCurrentPhotoIndex((prev) =>
      prev === allPhotos.length - 1 ? 0 : prev + 1
    );
  }, [allPhotos.length]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrevious();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, handlePrevious, handleNext]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full h-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 text-white hover:text-gray-300 text-2xl font-bold"
          aria-label="Close"
        >
          ✕
        </button>

        {/* Image */}
        <div className="flex-1 relative flex items-center justify-center min-h-0">
          <Image
            src={currentPhoto.path}
            alt={currentPhoto.filename}
            fill
            className="object-contain"
            priority
            sizes="90vw"
          />
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-between items-center p-4 gap-4">
          <Button
            onClick={handlePrevious}
            variant="outline"
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            ← Previous
          </Button>

          <div className="text-white text-sm font-medium">
            {currentPhotoIndex + 1} / {allPhotos.length}
          </div>

          <Button
            onClick={handleNext}
            variant="outline"
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            Next →
          </Button>
        </div>

        {/* Photo info */}
        <div className="text-white text-center text-sm px-4 pb-4 truncate">
          {currentPhoto.filename}
        </div>
      </div>
    </div>
  );
}
