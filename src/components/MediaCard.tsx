import { BookmarkPlus, Check, Play, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { MediaItem } from '../data'

type Props = {
  item: MediaItem
  saved: boolean
  onToggleWatchlist: (id: string) => void
}

export default function MediaCard({ item, saved, onToggleWatchlist }: Props) {
  return (
    <article className="media-card">
      <Link to={`/title/${item.id}`} className="poster-link" aria-label={`View ${item.title}`}>
        <div className="poster-wrap">
          <img src={item.poster} alt="" loading="lazy" />
          {item.badge && <span className="poster-badge">{item.badge}</span>}
          <span className="poster-overlay">
            <span className="play-circle"><Play size={18} fill="currentColor" /></span>
            <span className="overlay-label">View details</span>
          </span>
        </div>
      </Link>
      <button className={`save-button${saved ? ' is-saved' : ''}`} onClick={() => onToggleWatchlist(item.id)} aria-label={saved ? `Remove ${item.title} from watchlist` : `Add ${item.title} to watchlist`} title={saved ? 'Remove from watchlist' : 'Add to watchlist'}>
        {saved ? <Check size={16} /> : <BookmarkPlus size={16} />}
      </button>
      <div className="card-copy">
        <div className="card-title-row">
          <Link to={`/title/${item.id}`} className="card-title">{item.title}</Link>
          <span className="card-rating"><Star size={12} fill="currentColor" /> {item.rating}</span>
        </div>
        <p>{item.year}<span className="meta-dot">·</span>{item.genre.split(' · ')[0]}</p>
      </div>
    </article>
  )
}
