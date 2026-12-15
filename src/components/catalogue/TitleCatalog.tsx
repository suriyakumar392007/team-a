import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../lib/auth'
import { supabase } from '../../lib/supabase'
import {
  addFavorite,
  createTitle,
  deleteTitle,
  listTitles,
  listUserFavoriteIds,
  removeFavorite,
  updateTitle,
} from '../../lib/titles'
import type { TitleInput, TitleKind, TitleRecord } from '../../types/title'
import ConfirmDeleteModal from './ConfirmDeleteModal'
import TitleCard from './TitleCard'
import TitleDetailsModal from './TitleDetailsModal'
import TitleFormModal from './TitleFormModal'

type TitleCatalogProps = {
  kind: TitleKind
  heading: string
  singularLabel: string
}

/**
 * Reusable catalogue view for Movies, Anime, and Web Series.
 * Supports browsing, title search, details modal, owner-only CRUD, and favourites.
 */
export default function TitleCatalog({
  kind,
  heading,
  singularLabel,
}: TitleCatalogProps) {
  const { session } = useAuth()
  const userId = session?.user.id ?? null

  const [items, setItems] = useState<TitleRecord[]>([])
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(() => new Set())
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  const [showAddModal, setShowAddModal] = useState(false)
  const [editingItem, setEditingItem] = useState<TitleRecord | null>(null)
  const [deletingItem, setDeletingItem] = useState<TitleRecord | null>(null)
  const [detailsItemId, setDetailsItemId] = useState<string | null>(null)

  const loadData = useCallback(async () => {
    if (!supabase) {
      setLoading(false)
      return
    }
    setLoading(true)
    setError('')
    try {
      const [fetchedTitles, fetchedFavs] = await Promise.all([
        listTitles(kind),
        userId ? listUserFavoriteIds(userId) : Promise.resolve(new Set<string>()),
      ])
      setItems(fetchedTitles)
      setFavoriteIds(fetchedFavs)
    } catch (err) {
      setError(err instanceof Error ? err.message : `Failed to load ${heading.toLowerCase()}.`)
    } finally {
      setLoading(false)
    }
  }, [heading, kind, userId])

  useEffect(() => {
    void loadData()
  }, [loadData])

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return items
    return items.filter((item) => item.title.toLowerCase().includes(query))
  }, [items, search])

  const detailsItem = useMemo(
    () => (detailsItemId ? items.find((item) => item.id === detailsItemId) ?? null : null),
    [detailsItemId, items],
  )

  async function handleCreate(input: TitleInput) {
    if (!userId) throw new Error('You must be logged in to add titles.')
    const created = await createTitle(kind, input, userId)
    setItems((prev) => [created, ...prev])
  }

  async function handleUpdate(input: TitleInput) {
    if (!userId || !editingItem) throw new Error('You must be logged in to edit titles.')
    const updated = await updateTitle(editingItem.id, input, userId)
    setItems((prev) => prev.map((item) => (item.id === updated.id ? updated : item)))
  }

  async function handleDelete(id: string) {
    await deleteTitle(id)
    setItems((prev) => prev.filter((item) => item.id !== id))
    setFavoriteIds((prev) => {
      if (!prev.has(id)) return prev
      const next = new Set(prev)
      next.delete(id)
      return next
    })
    if (detailsItemId === id) setDetailsItemId(null)
  }

  async function handleToggleFavorite(titleId: string) {
    if (!userId) return
    const wasFavorite = favoriteIds.has(titleId)

    setFavoriteIds((prev) => {
      const next = new Set(prev)
      if (wasFavorite) next.delete(titleId)
      else next.add(titleId)
      return next
    })

    try {
      if (wasFavorite) await removeFavorite(userId, titleId)
      else await addFavorite(userId, titleId)
    } catch (err) {
      // Revert optimistic update if the request fails
      setFavoriteIds((prev) => {
        const next = new Set(prev)
        if (wasFavorite) next.add(titleId)
        else next.delete(titleId)
        return next
      })
      setError(err instanceof Error ? err.message : 'Could not update favourite.')
    }
  }

  if (!supabase) {
    return (
      <section className="catalog">
        <h1>{heading}</h1>
        <p role="alert">
          Supabase isn&apos;t configured yet: check your .env file and restart the dev server.
        </p>
      </section>
    )
  }

  return (
    <section className="catalog">
      <header className="catalog-header">
        <div>
          <h1>{heading}</h1>
          <p className="catalog-subtitle">
            {items.length} {items.length === 1 ? singularLabel : heading.toLowerCase()} in the
            catalogue
          </p>
        </div>

        <div className="catalog-controls">
          <input
            type="search"
            className="catalog-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search ${heading.toLowerCase()} by title…`}
            aria-label={`Search ${heading.toLowerCase()} by title`}
          />

          {userId ? (
            <button
              type="button"
              className="btn-primary"
              onClick={() => setShowAddModal(true)}
            >
              + Add {singularLabel}
            </button>
          ) : (
            <Link to="/login" className="btn-secondary btn-link-pill">
              Log in to add or favourite
            </Link>
          )}
        </div>
      </header>

      {error && (
        <div className="catalog-banner-error" role="alert">
          <span>{error}</span>
          <button type="button" className="btn-secondary btn-sm" onClick={() => void loadData()}>
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <p className="catalog-status">Loading {heading.toLowerCase()}…</p>
      ) : items.length === 0 ? (
        <div className="catalog-empty">
          <p>No {heading.toLowerCase()} added yet.</p>
          {userId && (
            <button
              type="button"
              className="btn-primary"
              onClick={() => setShowAddModal(true)}
            >
              Add the first {singularLabel}
            </button>
          )}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="catalog-empty">
          <p>No {heading.toLowerCase()} match &ldquo;{search}&rdquo;.</p>
          <button type="button" className="btn-secondary" onClick={() => setSearch('')}>
            Clear search
          </button>
        </div>
      ) : (
        <div className="catalog-grid">
          {filteredItems.map((item) => (
            <TitleCard
              key={item.id}
              item={item}
              isOwner={Boolean(userId && item.created_by === userId)}
              isLoggedIn={Boolean(userId)}
              isFavorite={favoriteIds.has(item.id)}
              onSelect={(selected) => setDetailsItemId(selected.id)}
              onToggleFavorite={(id) => void handleToggleFavorite(id)}
              onEdit={(selected) => setEditingItem(selected)}
              onDelete={(selected) => setDeletingItem(selected)}
            />
          ))}
        </div>
      )}

      {showAddModal && (
        <TitleFormModal
          mode="create"
          singularLabel={singularLabel}
          onClose={() => setShowAddModal(false)}
          onSubmit={handleCreate}
        />
      )}

      {editingItem && (
        <TitleFormModal
          mode="edit"
          singularLabel={singularLabel}
          initialValue={editingItem}
          onClose={() => setEditingItem(null)}
          onSubmit={handleUpdate}
        />
      )}

      {detailsItem && (
        <TitleDetailsModal
          item={detailsItem}
          isOwner={Boolean(userId && detailsItem.created_by === userId)}
          isLoggedIn={Boolean(userId)}
          isFavorite={favoriteIds.has(detailsItem.id)}
          onClose={() => setDetailsItemId(null)}
          onToggleFavorite={(id) => void handleToggleFavorite(id)}
          onEdit={(selected) => setEditingItem(selected)}
          onDelete={(selected) => setDeletingItem(selected)}
        />
      )}

      {deletingItem && (
        <ConfirmDeleteModal
          item={deletingItem}
          singularLabel={singularLabel}
          onClose={() => setDeletingItem(null)}
          onConfirm={handleDelete}
        />
      )}
    </section>
  )
}
