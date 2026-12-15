import { useState, type FormEvent } from 'react'
import Modal from './Modal'
import { sanitizePosterUrl } from '../../lib/titles'
import type { TitleInput, TitleRecord } from '../../types/title'

type TitleFormModalProps = {
  mode: 'create' | 'edit'
  singularLabel: string
  initialValue?: TitleRecord
  onClose: () => void
  onSubmit: (input: TitleInput) => Promise<void>
}

/**
 * Modal form for creating or editing a catalogue title.
 */
export default function TitleFormModal({
  mode,
  singularLabel,
  initialValue,
  onClose,
  onSubmit,
}: TitleFormModalProps) {
  const [title, setTitle] = useState(initialValue?.title ?? '')
  const [year, setYear] = useState(initialValue?.year ? String(initialValue.year) : '')
  const [genre, setGenre] = useState(initialValue?.genre ?? '')
  const [posterUrl, setPosterUrl] = useState(initialValue?.poster_url ?? '')
  const [description, setDescription] = useState(initialValue?.description ?? '')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const heading = mode === 'create' ? `Add ${singularLabel}` : `Edit ${singularLabel}`

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')

    const trimmedTitle = title.trim()
    if (!trimmedTitle) {
      setError('Title is required.')
      return
    }

    let parsedYear: number | null = null
    if (year.trim()) {
      const numericYear = Number(year.trim())
      if (!Number.isInteger(numericYear) || numericYear < 1888 || numericYear > 2100) {
        setError('Release year must be a whole number between 1888 and 2100.')
        return
      }
      parsedYear = numericYear
    }

    const trimmedPoster = posterUrl.trim()
    const safePoster = sanitizePosterUrl(trimmedPoster)
    if (trimmedPoster && !safePoster) {
      setError('Poster URL must be a valid http:// or https:// link.')
      return
    }

    setBusy(true)
    try {
      await onSubmit({
        title: trimmedTitle,
        year: parsedYear,
        genre: genre.trim() || null,
        poster_url: safePoster,
        description: description.trim() || null,
      })
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save changes.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal title={heading} onClose={onClose}>
      <form className="catalog-form" onSubmit={handleSubmit}>
        <label>
          <span>Title *</span>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={`Enter ${singularLabel} title`}
            maxLength={160}
            required
          />
        </label>

        <div className="catalog-form-row">
          <label>
            <span>Release year</span>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              placeholder="e.g. 2024"
              min={1888}
              max={2100}
            />
          </label>

          <label>
            <span>Genre</span>
            <input
              type="text"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              placeholder="e.g. Action, Drama"
              maxLength={80}
            />
          </label>
        </div>

        <label>
          <span>Poster image URL</span>
          <input
            type="url"
            value={posterUrl}
            onChange={(e) => setPosterUrl(e.target.value)}
            placeholder="https://example.com/poster.jpg"
          />
        </label>

        <label>
          <span>Short description</span>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Write a brief summary..."
            rows={4}
            maxLength={1000}
          />
        </label>

        {error && (
          <p className="catalog-error" role="alert">
            {error}
          </p>
        )}

        <div className="modal-actions">
          <button type="button" className="btn-secondary" onClick={onClose} disabled={busy}>
            Cancel
          </button>
          <button type="submit" className="btn-primary" disabled={busy}>
            {busy ? 'Saving…' : mode === 'create' ? `Add ${singularLabel}` : 'Save changes'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
