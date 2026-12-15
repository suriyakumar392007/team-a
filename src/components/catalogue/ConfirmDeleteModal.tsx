import { useState } from 'react'
import Modal from './Modal'
import type { TitleRecord } from '../../types/title'

type ConfirmDeleteModalProps = {
  item: TitleRecord
  singularLabel: string
  onClose: () => void
  onConfirm: (id: string) => Promise<void>
}

/**
 * Confirmation modal shown before deleting a catalogue title.
 */
export default function ConfirmDeleteModal({
  item,
  singularLabel,
  onClose,
  onConfirm,
}: ConfirmDeleteModalProps) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function handleConfirm() {
    setBusy(true)
    setError('')
    try {
      await onConfirm(item.id)
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : `Failed to delete ${singularLabel}.`)
      setBusy(false)
    }
  }

  return (
    <Modal title={`Delete ${singularLabel}`} onClose={onClose}>
      <p>
        Are you sure you want to delete <strong>{item.title}</strong>? This action cannot be
        undone and will remove it from everyone&apos;s favourites.
      </p>

      {error && (
        <p className="catalog-error" role="alert">
          {error}
        </p>
      )}

      <div className="modal-actions">
        <button type="button" className="btn-secondary" onClick={onClose} disabled={busy}>
          Cancel
        </button>
        <button type="button" className="btn-danger" onClick={handleConfirm} disabled={busy}>
          {busy ? 'Deleting…' : 'Delete'}
        </button>
      </div>
    </Modal>
  )
}
