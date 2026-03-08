"use client";

import { useState } from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { ImageModal } from "@/components/ImageModal";
import type { Photo } from "@/lib/photos";

interface GalleryImageProps {
  photo: Photo;
  allPhotos: Photo[];
}

export function GalleryImage({ photo, allPhotos }: GalleryImageProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Card
        className="overflow-hidden cursor-pointer group hover:shadow-lg transition-shadow"
        onClick={() => setIsModalOpen(true)}
      >
        <div className="relative h-64 w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
          <Image
            src={photo.path}
            alt={photo.filename}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        </div>
      </Card>

      <ImageModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        photo={photo}
        allPhotos={allPhotos}
      />
    </>
  );
}
