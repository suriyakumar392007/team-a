import { Search as SearchIcon, Sparkles } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import MediaCard from '../components/MediaCard'
import { titles } from '../data'

type Props = { watchlist: string[]; onToggleWatchlist: (id: string) => void }

export default function Search({ watchlist, onToggleWatchlist }: Props) {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q')?.trim() ?? ''
  const results = useMemo(() => {
    const term = query.toLowerCase()
    if (!term) return []
    return titles.filter((item) => `${item.title} ${item.genre} ${item.year} ${item.description}`.toLowerCase().includes(term))
  }, [query])

  return (
    <section className="search-page">
      <div className="search-heading"><span className="small-kicker"><Sparkles size={13} /> THE CINEVERSE LIBRARY</span><h1>{query ? <>Search results<span>.</span></> : <>Find your next <span>favorite.</span></>}</h1><p>{query ? <>{results.length} {results.length === 1 ? 'result' : 'results'} for <strong>“{query}”</strong></> : 'Search by title, genre, or just follow a feeling.'}</p></div>
      <form className="large-search" action="/search"><SearchIcon size={19} /><input name="q" defaultValue={query} placeholder="Try “sci-fi”, “adventure”, or a title..." aria-label="Search the catalog" /><button className="button button-primary">Search</button></form>
      {query && results.length > 0 && <div className="catalog-grid search-grid">{results.map((item) => <MediaCard key={item.id} item={item} saved={watchlist.includes(item.id)} onToggleWatchlist={onToggleWatchlist} />)}</div>}
      {query && results.length === 0 && <div className="empty-state"><div className="empty-icon"><SearchIcon size={24} /></div><h2>No stories found. Yet.</h2><p>Try a different title, genre, or keyword to find your next watch.</p><Link to="/movies" className="button button-primary">Explore all titles</Link></div>}
      {!query && <div className="search-suggestions"><span>Popular right now</span>{['Sci-Fi', 'Fantasy', 'Adventure', 'Drama', 'Mystery'].map((term) => <Link key={term} to={`/search?q=${term}`}>{term}</Link>)}</div>}
    </section>
  )
}
