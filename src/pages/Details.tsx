import { ArrowLeft, BookmarkPlus, Check, Clock3, Play, Share2, Star } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { titles } from '../data'

type Props = { watchlist: string[]; onToggleWatchlist: (id: string) => void }

export default function Details({ watchlist, onToggleWatchlist }: Props) {
  const { id } = useParams()
  const navigate = useNavigate()
  const item = titles.find((title) => title.id === id)
  const [notice, setNotice] = useState('')

  if (!item) return <div className="not-found"><h1>That story isn't here.</h1><Link to="/movies" className="button button-primary">Back to explore</Link></div>

  async function shareTitle() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setNotice('Link copied to clipboard.')
      window.setTimeout(() => setNotice(''), 1800)
    } catch {
      setNotice('Clipboard access is unavailable in this browser.')
      window.setTimeout(() => setNotice(''), 2500)
    }
  }

  const saved = watchlist.includes(item.id)
  return (
    <article className="detail-page">
      <div className="detail-backdrop" style={{ backgroundImage: `url("${item.backdrop}")` }} />
      <div className="detail-shade" />
      <div className="detail-content">
        <button className="back-link" onClick={() => navigate(-1)}><ArrowLeft size={16} /> Back</button>
        <div className="detail-layout">
          <div className="detail-poster"><img src={item.poster} alt={`${item.title} poster`} /></div>
          <div className="detail-copy">
            {item.badge && <span className="detail-badge">{item.badge}</span>}
            <h1>{item.title}<span>.</span></h1>
            <div className="detail-meta"><span className="match">98% match</span><span>{item.year}</span><span>{item.genre}</span><span className="rating-pill"><Star size={12} fill="currentColor" /> {item.rating}</span><span><Clock3 size={13} /> {item.runtime}</span></div>
            <p className="detail-description">{item.description}</p>
            <div className="detail-actions">
              <button className="button button-primary" onClick={() => setNotice('Demo mode — playback isn’t available just yet.')}><Play size={16} fill="currentColor" /> Play title</button>
              <button className={`button button-glass${saved ? ' is-selected' : ''}`} onClick={() => onToggleWatchlist(item.id)}>{saved ? <Check size={17} /> : <BookmarkPlus size={17} />}{saved ? 'In my list' : 'Add to my list'}</button>
              <button className="icon-button detail-share" aria-label="Copy title link" onClick={shareTitle}><Share2 size={17} /></button>
            </div>
            {notice && <span className="demo-notice" role="status">{notice}</span>}
            <div className="detail-divider" />
            <p className="detail-label">ABOUT THIS TITLE</p>
            <p className="detail-about">{item.description} Discover {item.genre.toLowerCase()} in this {item.category === 'series' ? 'series' : item.category === 'anime' ? 'anime' : 'feature'} from {item.year}.</p>
            <div className="detail-tags">{item.genre.split(' · ').map((genre) => <span key={genre}>{genre}</span>)}</div>
          </div>
        </div>
      </div>
    </article>
  )
}
