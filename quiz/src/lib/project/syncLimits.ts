/**
 * What the project sync (`projectSync.ts`) keeps, in a module of its own so
 * pure code can read it without loading the Supabase client.
 */

/**
 * The most a synced file may hold, in characters of its stored form (text as
 * is, anything else as base64). A plot is a few hundred KB; a file past this is
 * kept in the browser that made it rather than refused.
 */
export const MAX_SYNCED_CHARS = 2_000_000

/**
 * A team project's shared workspace (docs/team-projects.md) rides the same
 * store and queue under the id `team:<project id>`. Its files are the team's,
 * not the account's: they are read from and written to `team_files`, keyed by
 * the project, and the database's policies say who may.
 */
export const TEAM_WORKSPACE_PREFIX = 'team:'

export function teamProjectOf(workspaceId: string): string | null {
  return workspaceId.startsWith(TEAM_WORKSPACE_PREFIX) ? workspaceId.slice(TEAM_WORKSPACE_PREFIX.length) || null : null
}
