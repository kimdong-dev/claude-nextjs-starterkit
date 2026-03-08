import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

export interface Photo {
  id: string;
  filename: string;
  path: string;
  isProbablyPeople: boolean;
}

function getAllPhotosFromDisk(): Photo[] {
  const photosDir = path.join(process.cwd(), "public/images/cebu");

  try {
    const files = fs.readdirSync(photosDir).filter((file) => {
      const ext = path.extname(file).toLowerCase();
      return [".jpg", ".jpeg", ".png", ".webp"].includes(ext);
    });

    const photos: Photo[] = files.map((filename) => {
      const filepath = path.join(photosDir, filename);
      const stat = fs.statSync(filepath);

      // Heuristics for detecting photos likely to have people:
      // 1. HDR files (phone camera)
      // 2. Larger file sizes (>2MB - usually have more subjects)
      // 3. Timestamp-based filenames (phone camera photos)
      const isProbablyPeople =
        filename.includes("HDR") ||
        stat.size > 2000000 ||
        /^\d{10}/.test(filename); // Starts with timestamp like 1507441502

      return {
        id: filename.replace(/\.[^/.]+$/, ""), // Remove extension
        filename,
        path: `/images/cebu/${filename}`,
        isProbablyPeople,
      };
    });

    // Sort: people photos first, then by filename
    const sorted = photos.sort((a, b) => {
      if (a.isProbablyPeople !== b.isProbablyPeople) {
        return a.isProbablyPeople ? -1 : 1;
      }
      return a.filename.localeCompare(b.filename);
    });

    return sorted;
  } catch (error) {
    console.error("Error reading photos directory:", error);
    return [];
  }
}

export async function GET() {
  try {
    const photos = getAllPhotosFromDisk();
    return NextResponse.json(photos);
  } catch (error) {
    console.error("Error in photos API:", error);
    return NextResponse.json({ error: "Failed to fetch photos" }, { status: 500 });
  }
}
