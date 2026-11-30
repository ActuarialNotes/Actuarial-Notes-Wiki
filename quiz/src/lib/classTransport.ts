// The channel a class's room talks over (lib/classRoom.ts says what is said).
// Supabase Realtime with presence, as Quiz Battle's lobby; in the local build
// (`VITE_BATTLE_TRANSPORT=local`: the dev server with no Supabase, and the e2e
// suite) a BroadcastChannel, so two tabs share a room.

import { localBuild, localRawChannel, supabasePresenceTransport } from './battleTransport'
import { presenceOverBroadcast, type PresenceTransport } from './battleMatchmaking'
import type { RoomEntry, RoomMessage } from './classRoom'

export type ClassTransport = PresenceTransport<RoomEntry, RoomMessage>

export function classTransport(channel: string, presenceKey: string): ClassTransport {
  return localBuild()
    ? presenceOverBroadcast<RoomEntry, RoomMessage>(localRawChannel(channel))
    : supabasePresenceTransport<RoomEntry, RoomMessage>(channel, presenceKey, 'class')
}
