import { useFlashcardSync } from '@/hooks/useFlashcardSync'
import { useReadConceptSync } from '@/hooks/useReadConceptSync'

// Mount point for the flashcard cross-device sync (collected cards + deck +
// saved packs) and for the read marks' (hooks/useReadConceptSync.ts). Renders nothing; it lives at the app root inside AuthProvider so
// there is exactly one hydrate/realtime subscription for the whole app, the same
// shape as SoundEffects / MathFocus.
export default function FlashcardSync(): null {
  useFlashcardSync()
  useReadConceptSync()
  return null
}
