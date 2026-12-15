import { useState } from 'react'
import { sanitizePosterUrl } from '../../lib/titles'
import type { TitleRecord } from '../../types/title'

type TitleCardProps = {
  item: TitleRecord
  isOwner: boolean
  isLoggedIn: boolean
  isFavorite: boolean
  onSelect: (item: TitleRecord) => void
  onToggleFavorite: (id: string) => void
  onEdit: (item: TitleRecord) => void
  onDelete: (item: TitleRecord) => void
}

/**
 * Single catalogue card with poster, metadata, favourite toggle, and owner actions.
 */
export default function TitleCard({
  item,
  isOwner,
  isLoggedIn,
  isFavorite,
  onSelect,
  onToggleFavorite,
  onEdit,
  onDelete,
}: TitleCardProps) {
  const [brokenUrl, setBrokenUrl] = useState<string | null>(null)
  const posterSrc =
    item.poster_url && brokenUrl !== item.poster_url ? sanitizePosterUrl(item.poster_url) : null

  return (
    <article className="title-card">
      <button
        type="button"
        className="title-card-poster-btn"
        onClick={() => onSelect(item)}
        aria-label={`View details for ${item.title}`}
      >
        {posterSrc ? (
          <img
            src={posterSrc}
            alt={item.title}
            loading="lazy"
            onError={() => setBrokenUrl(item.poster_url)}
          />
        ) : (
          <div className="poster-fallback">No poster</div>
        )}
      </button>

      {isLoggedIn && (
        <button
          type="button"
          className={isFavorite ? 'card-fav-btn active' : 'card-fav-btn'}
          onClick={() => onToggleFavorite(item.id)}
          aria-label={isFavorite ? `Remove ${item.title} from favourites` : `Add ${item.title} to favourites`}
          title={isFavorite ? 'Remove from favourites' : 'Add to favourites'}
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      )}

      <div className="title-card-body">
        <button
          type="button"
          className="title-card-heading"
          onClick={() => onSelect(item)}
        >
          {item.title}
        </button>

        {(item.year || item.genre) && (
          <p className="title-card-meta">
            {[item.year, item.genre].filter(Boolean).join(' · ')}
          </p>
        )}

        {item.description && (
          <p className="title-card-desc">{item.description}</p>
        )}

        <div className="title-card-actions">
          <button
            type="button"
            className="btn-link"
            onClick={() => onSelect(item)}
          >
            Details
          </button>

          {isOwner && (
            <div className="title-card-owner-actions">
              <button
                type="button"
                className="btn-secondary btn-sm"
                onClick={() => onEdit(item)}
              >
                Edit
              </button>
              <button
                type="button"
                className="btn-danger btn-sm"
                onClick={() => onDelete(item)}
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
