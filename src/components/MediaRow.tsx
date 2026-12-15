import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { MediaItem } from '../data'
import MediaCard from './MediaCard'

type Props = {
  title: string
  items: MediaItem[]
  watchlist: string[]
  onToggleWatchlist: (id: string) => void
  viewAllTo?: string
  accent?: boolean
}

export default function MediaRow({ title, items, watchlist, onToggleWatchlist, viewAllTo, accent = false }: Props) {
  return (
    <section className={`media-section${accent ? ' purple-accent' : ''}`}>
      <div className="section-heading">
        <h2>{title}</h2>
        {viewAllTo && <Link className="view-all" to={viewAllTo}>Explore all <ChevronRight size={15} /></Link>}
      </div>
      <div className="media-track">
        {items.map((item) => <MediaCard key={item.id} item={item} saved={watchlist.includes(item.id)} onToggleWatchlist={onToggleWatchlist} />)}
      </div>
    </section>
  )
}
