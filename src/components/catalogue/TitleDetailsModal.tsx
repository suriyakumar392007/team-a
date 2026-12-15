import { useState } from 'react'
import Modal from './Modal'
import { sanitizePosterUrl } from '../../lib/titles'
import type { TitleRecord } from '../../types/title'

type TitleDetailsModalProps = {
  item: TitleRecord
  isOwner: boolean
  isLoggedIn: boolean
  isFavorite: boolean
  onClose: () => void
  onToggleFavorite: (id: string) => void
  onEdit: (item: TitleRecord) => void
  onDelete: (item: TitleRecord) => void
}

function formatDate(iso: string) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

/**
 * Modal displaying full metadata and actions for a selected catalogue title.
 */
export default function TitleDetailsModal({
  item,
  isOwner,
  isLoggedIn,
  isFavorite,
  onClose,
  onToggleFavorite,
  onEdit,
  onDelete,
}: TitleDetailsModalProps) {
  const [brokenUrl, setBrokenUrl] = useState<string | null>(null)
  const posterSrc =
    item.poster_url && brokenUrl !== item.poster_url ? sanitizePosterUrl(item.poster_url) : null

  return (
    <Modal title={item.title} onClose={onClose}>
      <div className="details-layout">
        <div className="details-poster">
          {posterSrc ? (
            <img src={posterSrc} alt={item.title} onError={() => setBrokenUrl(item.poster_url)} />
          ) : (
            <div className="poster-fallback">No poster</div>
          )}
        </div>

        <div className="details-info">
          <div className="details-meta">
            {item.year && <span className="badge">{item.year}</span>}
            {item.genre && <span className="badge">{item.genre}</span>}
          </div>

          <p className="details-description">
            {item.description || 'No description added yet.'}
          </p>

          <p className="details-audit">
            Added {formatDate(item.created_at)}
            {item.updated_at !== item.created_at && ` · Updated ${formatDate(item.updated_at)}`}
            {isOwner && ' · Added by you'}
          </p>

          <div className="details-actions">
            {isLoggedIn && (
              <button
                type="button"
                className={isFavorite ? 'btn-fav active' : 'btn-fav'}
                onClick={() => onToggleFavorite(item.id)}
              >
                {isFavorite ? '♥ Favourited' : '♡ Add to favourites'}
              </button>
            )}

            {isOwner && (
              <>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    onClose()
                    onEdit(item)
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn-danger"
                  onClick={() => {
                    onClose()
                    onDelete(item)
                  }}
                >
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </Modal>
  )
}
