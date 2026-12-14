// Bunny Stream: private course videos. Videos only play through a signed link that expires,
// so they can't be shared outside the member area.
// Set BUNNY_LIBRARY_ID and BUNNY_TOKEN_KEY (Bunny → Stream → your library → Security → Token authentication key).
import "server-only";
import { createHash } from "node:crypto";

export function signedVideoUrl(videoId: string, hours = 6) {
  const library = process.env.BUNNY_LIBRARY_ID;
  const key = process.env.BUNNY_TOKEN_KEY;
  if (!library) return null;
  const base = `https://iframe.mediadelivery.net/embed/${library}/${videoId}`;
  if (!key) return `${base}?autoplay=false`;
  const expires = Math.floor(Date.now() / 1000) + hours * 3600;
  const token = createHash("sha256").update(key + videoId + expires).digest("hex");
  return `${base}?token=${token}&expires=${expires}&autoplay=false`;
}
