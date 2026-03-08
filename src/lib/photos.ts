export interface Photo {
  id: string;
  filename: string;
  path: string;
  isProbablyPeople: boolean;
}

/**
 * Get all photos from the public/images/cebu directory
 * This is a placeholder that will be populated by the server component
 */
export async function getAllPhotos(): Promise<Photo[]> {
  try {
    const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
    const response = await fetch(`${baseUrl}/api/photos`, { cache: "no-store" });
    if (!response.ok) {
      console.error("Failed to fetch photos");
      return [];
    }
    return response.json();
  } catch (error) {
    console.error("Error fetching photos:", error);
    return [];
  }
}

