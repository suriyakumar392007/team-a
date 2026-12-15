import { supabase } from './supabase'
import type { TitleInput, TitleKind, TitleRecord } from '../types/title'

function requireSupabase() {
  if (!supabase) {
    throw new Error('Supabase is not configured. Check your .env file.')
  }
  return supabase
}

/**
 * Fetch all catalogue items for a given category, newest first.
 */
export async function listTitles(kind: TitleKind): Promise<TitleRecord[]> {
  const client = requireSupabase()
  const { data, error } = await client
    .from('titles')
    .select('*')
    .eq('kind', kind)
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)
  return (data ?? []) as TitleRecord[]
}

/**
 * Create a new title owned by the current user.
 */
export async function createTitle(
  kind: TitleKind,
  input: TitleInput,
  userId: string,
): Promise<TitleRecord> {
  const client = requireSupabase()
  const { data, error } = await client
    .from('titles')
    .insert({
      kind,
      title: input.title,
      year: input.year,
      genre: input.genre,
      description: input.description,
      poster_url: input.poster_url,
      created_by: userId,
      updated_by: userId,
    })
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data as TitleRecord
}

/**
 * Update an existing title (enforced owner-only via Supabase RLS).
 */
export async function updateTitle(
  id: string,
  input: TitleInput,
  userId: string,
): Promise<TitleRecord> {
  const client = requireSupabase()
  const { data, error } = await client
    .from('titles')
    .update({
      title: input.title,
      year: input.year,
      genre: input.genre,
      description: input.description,
      poster_url: input.poster_url,
      updated_by: userId,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data as TitleRecord
}

/**
 * Delete a title by ID (enforced owner-only via Supabase RLS).
 */
export async function deleteTitle(id: string): Promise<void> {
  const client = requireSupabase()
  const { error } = await client.from('titles').delete().eq('id', id)
  if (error) throw new Error(error.message)
}

/**
 * Fetch the set of title IDs favourited by the given user.
 */
export async function listUserFavoriteIds(userId: string): Promise<Set<string>> {
  const client = requireSupabase()
  const { data, error } = await client
    .from('favorites')
    .select('title_id')
    .eq('user_id', userId)

  if (error) throw new Error(error.message)
  return new Set((data ?? []).map((row: { title_id: string }) => row.title_id))
}

/**
 * Mark a title as a favourite for the current user.
 */
export async function addFavorite(userId: string, titleId: string): Promise<void> {
  const client = requireSupabase()
  const { error } = await client
    .from('favorites')
    .upsert(
      { user_id: userId, title_id: titleId },
      { onConflict: 'user_id,title_id', ignoreDuplicates: true },
    )

  if (error) throw new Error(error.message)
}

/**
 * Remove a title from the current user's favourites.
 */
export async function removeFavorite(userId: string, titleId: string): Promise<void> {
  const client = requireSupabase()
  const { error } = await client
    .from('favorites')
    .delete()
    .eq('user_id', userId)
    .eq('title_id', titleId)

  if (error) throw new Error(error.message)
}

/**
 * Returns a trimmed http(s) poster URL, or null if blank/unsafe.
 */
export function sanitizePosterUrl(raw: string | null | undefined): string | null {
  const trimmed = raw?.trim()
  if (!trimmed) return null
  try {
    const parsed = new URL(trimmed)
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString()
    }
    return null
  } catch {
    return null
  }
}
