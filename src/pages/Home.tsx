import { ArrowRight, Info, Play, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import MediaRow from '../components/MediaRow'
import { titles } from '../data'

type Props = { watchlist: string[]; onToggleWatchlist: (id: string) => void }

export default function Home({ watchlist, onToggleWatchlist }: Props) {
  const featured = titles[0]
  const movies = titles.filter((item) => item.category === 'movie')
  const series = titles.filter((item) => item.category === 'series')
  const anime = titles.filter((item) => item.category === 'anime')

  return (
    <div className="home-page">
      <section className="hero" style={{ backgroundImage: `url("${featured.backdrop}")` }}>
        <div className="hero-grain" />
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-line" /> CINEVERSE ORIGINAL</div>
          <h1>{featured.title}<span>.</span></h1>
          <div className="hero-meta">
            <span className="match">98% match</span><span>{featured.year}</span><span className="meta-divider" /><span>{featured.genre}</span><span className="rating-pill"><span>★</span> {featured.rating}</span>
          </div>
          <p className="hero-description">{featured.description}</p>
          <div className="hero-actions">
            <Link to={`/title/${featured.id}`} className="button button-primary"><Play size={16} fill="currentColor" /> Watch now</Link>
            <Link to={`/title/${featured.id}`} className="button button-glass"><Info size={17} /> More info</Link>
          </div>
          <div className="hero-note"><Sparkles size={14} /> A story you won't forget.</div>
        </div>
        <div className="hero-caption"><span className="caption-dot" /> 01 <span className="caption-rule" /> 04</div>
        <div className="hero-bottom-fade" />
      </section>

      <div className="home-content">
        <div className="welcome-strip">
          <div><span className="small-kicker">YOUR NEXT FAVORITE IS HERE</span><p>Big stories. Small screens. <strong>Endless possibilities.</strong></p></div>
          <Link to="/movies" className="welcome-link">Browse collection <ArrowRight size={16} /></Link>
        </div>
        <MediaRow title="Trending this week" items={[...movies.slice(0, 4), ...series.slice(0, 2)]} watchlist={watchlist} onToggleWatchlist={onToggleWatchlist} viewAllTo="/movies" />
        <MediaRow title="Stories worth the binge" items={series} watchlist={watchlist} onToggleWatchlist={onToggleWatchlist} viewAllTo="/web-series" />
        <MediaRow title="A little more animated" items={anime} watchlist={watchlist} onToggleWatchlist={onToggleWatchlist} viewAllTo="/anime" accent />
        <MediaRow title="Fresh from the premiere" items={titles.filter((item) => item.year === 2025).slice(0, 6)} watchlist={watchlist} onToggleWatchlist={onToggleWatchlist} viewAllTo="/movies" />
      </div>
    </div>
  )
}
