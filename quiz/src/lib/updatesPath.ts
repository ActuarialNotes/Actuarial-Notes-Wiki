// Updates' addresses, apart from lib/updates.ts so the navigation reads them
// without the module that reads the posts.
export const UPDATES_PATH = '/updates'

/** One week's post, named by its Monday. */
export function updatePath(week: string): string {
  return `${UPDATES_PATH}/${week}`
}
