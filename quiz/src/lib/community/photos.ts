// The Community popups' photos (docs/community.md, "Photos"): a real photo of
// where an event is held, or of its city when the venue has no photo, and of
// a local group's city. Every one is a freely licensed Wikimedia Commons file
// copied into `public/community-photos/` by `scripts/community-photos.mjs`,
// which writes `data/communityPhotos.json` with its author and licence. A
// photo shows the place, never the event, and its caption says which place.

import data from '@/data/communityPhotos.json'
import { cityLabel, type CommunityEvent, type CommunityPlace, type PlaceLocation } from './places'

interface PhotoRecord {
  src: string
  width: number
  height: number
  alt: string
  artist: string | null
  license: string
  licenseUrl: string | null
  /** The file's page on Wikimedia Commons. */
  file: string
  article: string
  sha256: string
}

export interface CommunityPhoto extends PhotoRecord {
  /** The place it shows, as the popup names it ("Le Centre Sheraton Montreal Hotel", "Montréal, QC"). */
  shows: string
  /** Whether it shows the venue itself or the city around it. */
  of: 'venue' | 'city'
}

const PHOTOS = data.photos as Record<string, PhotoRecord>
const VENUES = data.venues as Record<string, string>
const CITIES = data.cities as Record<string, string>

/** A city's photo, whatever is there. */
export function cityPhoto(loc: PlaceLocation): CommunityPhoto | null {
  const article = CITIES[`${loc.city}|${loc.country}`]
  return article ? { ...PHOTOS[article], shows: cityLabel(loc), of: 'city' } : null
}

/** An event's photo: its venue's, else its city's; none for an event held online. */
export function eventPhoto(event: CommunityEvent): CommunityPhoto | null {
  if (event.virtual || !event.location) return null
  const venue = event.venue ? VENUES[event.venue] : undefined
  if (venue) return { ...PHOTOS[venue], shows: event.venue!, of: 'venue' }
  return cityPhoto(event.location)
}

/** A group's photo: the city it meets in; none for a group online or with no city. */
export function placePhoto(place: CommunityPlace): CommunityPhoto | null {
  return place.location ? cityPhoto(place.location) : null
}

/** The credit under a photo: "Photo: Tony Webster, CC BY 2.0". */
export function photoCredit(photo: Pick<PhotoRecord, 'artist' | 'license'>): string {
  return `Photo${photo.artist ? `: ${photo.artist}` : ''}, ${photo.license}`
}
