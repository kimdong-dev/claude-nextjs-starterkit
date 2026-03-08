import { getAllPhotos } from "@/lib/photos";
import { GalleryImage } from "@/components/GalleryImage";

export async function Gallery() {
  const allPhotos = await getAllPhotos();

  if (allPhotos.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-500 dark:text-slate-400">
          No photos found. Please ensure images are in the public/images/cebu
          directory.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {allPhotos.map((photo) => (
          <GalleryImage key={photo.id} photo={photo} allPhotos={allPhotos} />
        ))}
      </div>
    </div>
  );
}
