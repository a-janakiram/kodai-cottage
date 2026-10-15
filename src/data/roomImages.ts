// Room photos live in public/images/<room-id>/<ROOM>_<n>.jpg (e.g. public/images/a1/A1_1.jpg).
// Drop new files in the matching folder and they are picked up automatically, ordered by <n>.
import imagesByFolder from 'virtual:room-images'

// Temporary stand-ins for rooms that have no photos yet; ignored once the room has its own.
const FALLBACKS: Record<string, string> = {
  a1: 'b1',
  a2: 'b2',
}

// Photos uploaded for the room itself, without any stand-ins.
export function getOwnRoomImages(roomId: string): string[] {
  return imagesByFolder[roomId.toLowerCase()] ?? []
}

export function getRoomImages(roomId: string): string[] {
  const id = roomId.toLowerCase()
  const own = imagesByFolder[id]
  return own?.length ? own : (imagesByFolder[FALLBACKS[id] ?? ''] ?? [])
}
