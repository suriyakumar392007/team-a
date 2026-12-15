import { ArrowDownWideNarrow, Bookmark, Film, Sparkles, Tv, WandSparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import MediaCard from '../components/MediaCard'
import { categoryLabels, titles, type Category } from '../data'

type BrowseCategory = Category | 'watchlist'
type Props = { category: BrowseCategory; watchlist: string[]; onToggleWatchlist: (id: string) => void }

const icons = { movie: Film, series: Tv, anime: WandSparkles, watchlist: Bookmark }

export default function Browse({ category, watchlist, onToggleWatchlist }: Props) {
  const [sort, setSort] = useState('featured')
  const isWatchlist = category === 'watchlist'
  const label = isWatchlist ? 'My Watchlist' : categoryLabels[category]
  const Icon = icons[category]
  const items = useMemo(() => {
    const filtered = isWatchlist ? titles.filter((item) => watchlist.includes(item.id)) : titles.filter((item) => item.category === category)
    if (sort === 'newest') return [...filtered].sort((a, b) => b.year - a.year)
    if (sort === 'rating') return [...filtered].sort((a, b) => Number(b.rating) - Number(a.rating))
    return filtered
  }, [category, isWatchlist, sort, watchlist])

  return (
    <div className={`browse-page${category === 'anime' ? ' browse-anime' : ''}`}>
      <section className="browse-intro">
        <div className="browse-icon"><Icon size={20} /></div>
        <div className="browse-title"><span className="small-kicker">{isWatchlist ? 'YOUR PERSONAL COLLECTION' : 'FIND YOUR NEXT OBSESSION'}</span><h1>{label}<span>.</span></h1><p>{isWatchlist ? 'All the stories you’ve saved, together in one place.' : `A handpicked collection of ${label.toLowerCase()} worth your time.`}</p></div>
        <div className="browse-count"><strong>{items.length.toString().padStart(2, '0')}</strong><span>titles to explore</span></div>
      </section>
      <div className="browse-toolbar">
        <div className="browse-filter-label"><Sparkles size={15} /> Curated for you</div>
        <label className="sort-control"><ArrowDownWideNarrow size={15} /><span>Sort by</span><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort titles"><option value="featured">Featured</option><option value="newest">Newest</option><option value="rating">Top rated</option></select></label>
      </div>
      {items.length > 0 ? (
        <div className="catalog-grid">{items.map((item) => <MediaCard key={item.id} item={item} saved={watchlist.includes(item.id)} onToggleWatchlist={onToggleWatchlist} />)}</div>
      ) : (
        <div className="empty-state"><div className="empty-icon"><Bookmark size={24} /></div><h2>Your watchlist is waiting for a story.</h2><p>Save a title with the bookmark icon and it’ll be right here when you’re ready.</p><Link to="/movies" className="button button-primary">Explore movies</Link></div>
      )}
    </div>
  )
}
