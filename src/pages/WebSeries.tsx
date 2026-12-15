import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { NavLink } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/auth'

type Series = {
  id: string
  title: string
  year: number | null
  genre: string | null
  description: string | null
  poster_url: string | null
}

const samples: Series[] = [
  { id: 'sample-1', title: 'The Last of Us', year: 2023, genre: 'Drama · Sci-fi', description: 'Twenty years after civilization has been destroyed, a hardened survivor is hired to escort a teenage girl across a dangerous, post-pandemic America.', poster_url: 'https://image.tmdb.org/t/p/w780/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg' },
  { id: 'sample-2', title: 'Severance', year: 2022, genre: 'Thriller · Sci-fi', description: 'At Lumon Industries, employees undergo a procedure that divides their memories between work and personal life.', poster_url: 'https://image.tmdb.org/t/p/w780/lFf6LLrQjYldcZItzOkGmMMigP7.jpg' },
  { id: 'sample-3', title: 'The Bear', year: 2022, genre: 'Comedy · Drama', description: 'A young chef returns home to Chicago to run his family sandwich shop and finds that the kitchen is its own kind of pressure cooker.', poster_url: 'https://image.tmdb.org/t/p/w780/sHFlbKS3WLqMnp9t2ghADIJFnuQ.jpg' },
  { id: 'sample-4', title: 'Wednesday', year: 2022, genre: 'Mystery · Fantasy', description: 'Wednesday Addams navigates new friendships, old family mysteries, and a string of strange happenings at Nevermore Academy.', poster_url: 'https://image.tmdb.org/t/p/w780/9PFonBhy4cQy7Jz20NpMygczOkv.jpg' },
  { id: 'sample-5', title: 'The Queen’s Gambit', year: 2020, genre: 'Drama', description: 'An orphaned chess prodigy fights personal demons on her way to becoming one of the world’s finest players.', poster_url: 'https://image.tmdb.org/t/p/w780/zU0htwkhNvBQdVSIKB9s6hgVeFK.jpg' },
  { id: 'sample-6', title: 'Arcane', year: 2021, genre: 'Animation · Action', description: 'Amid the stark discord between the twin cities of Piltover and Zaun, two sisters fight on opposing sides of a brewing war.', poster_url: 'https://image.tmdb.org/t/p/w780/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg' },
  { id: 'sample-7', title: 'Stranger Things', year: 2016, genre: 'Sci-fi · Mystery', description: 'A quiet town, a missing boy, and a girl with a strange past open the door to a world hiding just beneath the surface.', poster_url: 'https://image.tmdb.org/t/p/w780/49WJfeN0moxb9IPfGn8AIqMGskD.jpg' },
  { id: 'sample-8', title: 'The White Lotus', year: 2021, genre: 'Comedy · Drama', description: 'A week at an idyllic resort slowly reveals the tangled lives of the guests and the staff who look after them.', poster_url: 'https://image.tmdb.org/t/p/w780/gbSaK9v1CbcYH1ISgbM7XObD2dW.jpg' },
  { id: 'sample-9', title: 'Breaking Bad', year: 2008, genre: 'Crime · Drama', description: 'A chemistry teacher turns to making methamphetamine after a terminal diagnosis changes the course of his family’s life.', poster_url: 'https://image.tmdb.org/t/p/w780/ggFHVNu6YYI5L9pCfOacjizRGt.jpg' },
  { id: 'sample-10', title: 'Dark', year: 2017, genre: 'Mystery · Sci-fi', description: 'A missing child sends four families on a frantic hunt for answers and into a mystery that spans generations.', poster_url: 'https://image.tmdb.org/t/p/w780/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg' },
  { id: 'sample-11', title: 'Game of Thrones', year: 2011, genre: 'Fantasy · Drama', description: 'Noble families battle for control of the Seven Kingdoms while an ancient threat stirs beyond the northern wall.', poster_url: 'https://image.tmdb.org/t/p/w780/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg' },
  { id: 'sample-12', title: 'Peaky Blinders', year: 2013, genre: 'Crime · Drama', description: 'A fierce gang rises through the streets of postwar Birmingham under the ambitious leadership of Tommy Shelby.', poster_url: 'https://image.tmdb.org/t/p/w780/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg' },
  { id: 'sample-13', title: 'Squid Game', year: 2021, genre: 'Thriller · Drama', description: 'Hundreds of cash-strapped players accept a strange invitation to compete in children’s games with an enormous prize at stake.', poster_url: 'https://image.tmdb.org/t/p/w780/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg' },
  { id: 'sample-14', title: 'The Boys', year: 2019, genre: 'Action · Dark comedy', description: 'A crew of vigilantes takes on celebrity superheroes who hide a dangerous side behind their public image.', poster_url: 'https://image.tmdb.org/t/p/w780/stTEycfG9928HYGEISBFaG1ngjM.jpg' },
  { id: 'sample-15', title: 'Loki', year: 2021, genre: 'Fantasy · Sci-fi', description: 'The God of Mischief is pulled into a time-bending adventure that puts the fate of reality in question.', poster_url: 'https://image.tmdb.org/t/p/w780/voHUmluYmKyleFkTu3lOXQG702u.jpg' },
  { id: 'sample-16', title: 'Chernobyl', year: 2019, genre: 'Historical · Drama', description: 'Scientists and citizens confront the consequences of a catastrophic accident at a Soviet nuclear power plant.', poster_url: 'https://image.tmdb.org/t/p/w780/hlLXt2tOPT6RRnjiUmoxyG1LTFi.jpg' },
  { id: 'sample-17', title: 'Sherlock', year: 2010, genre: 'Mystery · Crime', description: 'A brilliant detective and his trusted partner solve baffling crimes in modern-day London.', poster_url: 'https://image.tmdb.org/t/p/w780/7WTsnHkbA0FaG6R9twfFde0I9hl.jpg' },
  { id: 'sample-18', title: 'Succession', year: 2018, genre: 'Drama · Comedy', description: 'The powerful Roy family wrestles over control of a global media empire and their complicated legacy.', poster_url: 'https://image.tmdb.org/t/p/w780/z0XiwdrCQ9yVIr4O0pxzaAYRxdW.jpg' },
  { id: 'sample-19', title: 'Fleabag', year: 2016, genre: 'Comedy · Drama', description: 'A quick-witted Londoner tries to navigate family, work, and love while speaking her mind to the audience.', poster_url: 'https://image.tmdb.org/t/p/w780/27vEYsRKa3eAniwmoccOoluEXQ1.jpg' },
  { id: 'sample-20', title: 'The Night Agent', year: 2023, genre: 'Action · Thriller', description: 'A low-level FBI agent answers a late-night call that draws him into a dangerous conspiracy at the heart of government.', poster_url: 'https://image.tmdb.org/t/p/w780/4c5yUNcaff4W4aPrkXE6zr7papX.jpg' },
  { id: 'sample-21', title: 'Bridgerton', year: 2020, genre: 'Romance · Drama', description: 'The Bridgerton siblings navigate love, family, and high society in Regency-era London.', poster_url: 'https://image.tmdb.org/t/p/w780/v2TL9tcfsFsFY1wM8rhwiQwo01t.jpg' },
  { id: 'sample-22', title: 'Heartstopper', year: 2022, genre: 'Romance · Comedy', description: 'Two teens discover friendship, love, and who they are as their relationship grows.', poster_url: 'https://image.tmdb.org/t/p/w780/dQc0QbDiHjGmWxTfKtBgYtS4bj5.jpg' },
]

const themes = ['All themes', 'Action', 'Animation', 'Comedy', 'Crime', 'Drama', 'Fantasy', 'Love', 'Mystery', 'Sci-fi', 'Thriller']

const featureBackdrop = 'https://image.tmdb.org/t/p/original/9l1eZiJHmhr5jIlthMdJN5WYoff.jpg'

const blank = { title: '', year: '', genre: '', description: '', poster_url: '' }

function missingTitlesTable(error: { code?: string; message?: string }) {
  return error.code === 'PGRST205' || error.message?.includes("Could not find the table 'public.titles'")
}

export default function WebSeries() {
  const { session } = useAuth()
  const [items, setItems] = useState<Series[]>([])
  const [favorites, setFavorites] = useState<string[]>([])
  const [query, setQuery] = useState('')
  const [theme, setTheme] = useState('All themes')
  const [slideIndex, setSlideIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [dialog, setDialog] = useState<Series | 'new' | null>(null)
  const [selected, setSelected] = useState<Series | null>(null)
  const [form, setForm] = useState(blank)
  const [notice, setNotice] = useState('')
  const [favoriteMessage, setFavoriteMessage] = useState('')

  useEffect(() => {
    let active = true
    async function load() {
      if (!supabase) {
        if (active) { setItems(samples); setLoading(false) }
        return
      }
      const { data, error } = await supabase.from('titles').select('id,title,year,genre,description,poster_url').eq('kind', 'web_series').order('created_at', { ascending: false })
      if (!active) return
      if (error) {
        if (!missingTitlesTable(error)) setNotice(error.message)
        setItems(samples)
      }
      else setItems(data?.length ? [...data as Series[], ...samples] : samples)
      if (session) {
        const { data: favs } = await supabase.from('favorites').select('title_id').eq('user_id', session.user.id)
        if (active && favs) setFavorites(favs.map((f) => f.title_id))
      }
      setLoading(false)
    }
    void load()
    return () => { active = false }
  }, [session])

  const filtered = useMemo(() => items.filter((item) => {
    const matchesSearch = `${item.title} ${item.genre ?? ''} ${item.year ?? ''}`.toLowerCase().includes(query.toLowerCase())
    const genres = (item.genre ?? '').toLowerCase()
    const matchesTheme = theme === 'All themes' || (theme === 'Love' ? /love|romance|romantic/.test(genres) : genres.includes(theme.toLowerCase()))
    return matchesSearch && matchesTheme
  }), [items, query, theme])
  const spotlightSeries = filtered.slice(0, 5)
  const featured = spotlightSeries[slideIndex] ?? samples[0]
  const popular = filtered.length > 1 ? [...filtered].reverse() : filtered

  useEffect(() => {
    setSlideIndex(0)
    if (filtered.length < 2) return
    const timer = window.setInterval(() => setSlideIndex((current) => (current + 1) % Math.min(filtered.length, 5)), 5500)
    return () => window.clearInterval(timer)
  }, [query, theme, filtered.length])

  function moveSlide(direction: -1 | 1) {
    const count = Math.min(filtered.length, 5)
    if (!count) return
    setSlideIndex((current) => (current + direction + count) % count)
  }

  async function toggleFavorite(item: Series) {
    if (!session) { setFavoriteMessage(`Log in to add ${item.title} to your favourites.`); return }
    if (!supabase) return
    const isFavorite = favorites.includes(item.id)
    const result = isFavorite
      ? await supabase.from('favorites').delete().eq('user_id', session.user.id).eq('title_id', item.id)
      : await supabase.from('favorites').insert({ user_id: session.user.id, title_id: item.id })
    if (result.error) setFavoriteMessage(result.error.message)
    else {
      setFavorites((current) => isFavorite ? current.filter((id) => id !== item.id) : [...current, item.id])
      setFavoriteMessage(isFavorite ? `${item.title} removed from favourites.` : `${item.title} added to favourites.`)
    }
  }

  function openForm(item: Series | 'new') {
    setDialog(item)
    setForm(item === 'new' ? blank : { title: item.title, year: item.year?.toString() ?? '', genre: item.genre ?? '', description: item.description ?? '', poster_url: item.poster_url ?? '' })
  }

  async function saveTitle(event: FormEvent) {
    event.preventDefault()
    if (!supabase || !session) return
    const payload = { kind: 'web_series', title: form.title.trim(), year: form.year ? Number(form.year) : null, genre: form.genre.trim() || null, description: form.description.trim() || null, poster_url: form.poster_url.trim() || null, updated_by: session.user.id }
    const isEdit = dialog !== 'new' && dialog !== null
    const result = isEdit
      ? await supabase.from('titles').update(payload).eq('id', dialog.id).select('id,title,year,genre,description,poster_url').single()
      : await supabase.from('titles').insert({ ...payload, created_by: session.user.id }).select('id,title,year,genre,description,poster_url').single()
    if (result.error) {
      setNotice(missingTitlesTable(result.error) ? 'The catalogue database is not set up yet, so this series could not be saved.' : result.error.message)
      return
    }
    setItems((current) => isEdit ? current.map((item) => item.id === result.data.id ? result.data as Series : item) : [result.data as Series, ...current])
    setDialog(null)
    setNotice(isEdit ? 'Show updated.' : 'Show added to the collection.')
  }

  async function deleteTitle(item: Series) {
    if (!supabase || !window.confirm(`Remove “${item.title}” from the collection?`)) return
    const { error } = await supabase.from('titles').delete().eq('id', item.id)
    if (error) setNotice(missingTitlesTable(error) ? 'The catalogue database is not set up yet, so this series could not be removed.' : error.message)
    else { setItems((current) => current.filter((entry) => entry.id !== item.id)); setSelected(null); setNotice('Show removed.') }
  }

  return (
    <div className="series-page anime-theme">
      <header className="anime-header">
        <a className="anime-logo" href="#top">FAV<span>SCREEN</span><small>FILMS &amp; SERIES</small></a>
        <nav className="anime-nav" aria-label="Collection sections"><a href="#collection">SERIES</a><a href="#popular-picks">POPULAR</a><a href="#new-releases">NEW RELEASES</a><a href="#collection">COLLECTION</a></nav>
        <NavUser />
      </header>
      <section className="anime-feature" id="top" style={{ backgroundImage: `linear-gradient(90deg, #110c0e 0%, #110c0eed 33%, #110c0e7a 62%, #110c0e25 100%), linear-gradient(0deg, #09080c 0%, transparent 44%), url("${featured.poster_url || featureBackdrop}")` }}>
        <div className="anime-feature-copy" key={featured.id}>
          <span className="anime-overline"><i /> SERIES SPOTLIGHT <i /></span>
          <p className="anime-feature-mark">FAV<span>SCREEN</span></p>
          <h1>{featured.title}</h1>
          <div className="anime-tags"><span>{featured.year || 'FEATURED'}</span><span>{featured.genre || 'SERIES'}</span><span>✦ FAN FAVORITE</span></div>
          <p className="anime-description">{featured.description || 'Discover a new story to make your own. Browse the collection and find your next favorite.'}</p>
          <div className="anime-feature-actions"><button onClick={() => setSelected(featured)}>▶ &nbsp; EXPLORE SHOW</button><button className={favorites.includes(featured.id) ? 'feature-favorite is-favorite' : 'feature-favorite'} onClick={() => void toggleFavorite(featured)}>{favorites.includes(featured.id) ? '♥ &nbsp; SAVED TO FAVOURITES' : '♡ &nbsp; ADD TO FAVOURITES'}</button></div>
        </div>
        {spotlightSeries.length > 1 && <div className="feature-controls" aria-label="Featured series slides">
          <button className="feature-arrow" aria-label="Previous featured series" onClick={() => moveSlide(-1)}>‹</button>
          <div className="feature-dots">{spotlightSeries.map((item, index) => <button key={item.id} className={index === slideIndex ? 'feature-dot is-active' : 'feature-dot'} aria-label={`Show slide ${index + 1}: ${item.title}`} aria-current={index === slideIndex ? 'true' : undefined} onClick={() => setSlideIndex(index)} />)}</div>
          <button className="feature-arrow" aria-label="Next featured series" onClick={() => moveSlide(1)}>›</button>
        </div>}
        <span className="anime-feature-count">{String(slideIndex + 1).padStart(2, '0')} <i /> {String(spotlightSeries.length || 1).padStart(2, '0')}</span>
      </section>

      <section className="collection anime-collection" id="collection">
        <div className="catalogue-toolbar">
          <label className="catalogue-search"><span aria-hidden="true">⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search series by title, genre, or year…" aria-label="Search series by title, genre, or year" /><kbd>SEARCH</kbd></label>
        </div>
        <div className="theme-filter" aria-label="Filter series by story theme">
          <span className="theme-filter-label">BROWSE BY THEME</span>
          <div className="theme-chips">{themes.map((label) => <button key={label} type="button" className={theme === label ? 'theme-chip is-active' : 'theme-chip'} aria-pressed={theme === label} onClick={() => setTheme(label)}>{label === 'Love' ? '♥ Love' : label}</button>)}</div>
          <div className="theme-count-box">
            <button className="anime-add theme-add" onClick={() => openForm('new')}>＋ ADD SERIES</button>
            <span className="theme-count">{filtered.length} SHOW{filtered.length === 1 ? '' : 'S'}</span>
          </div>
        </div>
        <section className="poster-row" id="popular">
          <div className="anime-row-heading"><div><span>01 / THE LINEUP</span><h2>{theme === 'All themes' ? 'FEATURED SERIES' : `${theme.toUpperCase()} SERIES`}</h2></div><span className="row-side-note">HANDPICKED FOR YOUR WATCHLIST</span></div>
          {notice && <div className="series-notice" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss message">×</button></div>}
          {loading ? <div className="empty-state">Gathering your stories<span>···</span></div> : filtered.length ? <div className="anime-poster-grid">{filtered.map((item) => <article className="anime-card" key={item.id}>
            <button className="anime-poster" onClick={() => setSelected(item)} aria-label={`View ${item.title}`}>
              <PosterImage src={item.poster_url} title={item.title} />
              <span className="anime-poster-shade" /><span className="anime-year">{item.year || 'SERIES'}</span><span className="anime-view">VIEW DETAILS ↗</span>
            </button>
            <div className="anime-card-meta"><div><h3>{item.title}</h3><p>{item.genre || 'Series'}</p></div><button className={`favorite-btn ${favorites.includes(item.id) ? 'is-favorite' : ''}`} onClick={() => void toggleFavorite(item)} aria-label={favorites.includes(item.id) ? `Remove ${item.title} from favourites` : `Add ${item.title} to favourites`} aria-pressed={favorites.includes(item.id)}>{favorites.includes(item.id) ? '♥' : '♡'}</button></div>
            {session && !item.id.startsWith('sample-') && <div className="card-actions"><button onClick={() => openForm(item)}>Edit</button><button onClick={() => void deleteTitle(item)}>Remove</button></div>}
          </article>)}</div> : <div className="empty-state">No shows found<span>Try another search.</span></div>}
        </section>
        <section className="poster-row" id="popular-picks">
          <div className="anime-row-heading"><div><span>02 / MOST LOVED</span><h2>POPULAR SERIES</h2></div><a href="#collection">VIEW ALL <b>↗</b></a></div>
          <div className="anime-poster-grid">{popular.slice(0, 5).map((item) => <article className="anime-card" key={`popular-${item.id}`}><button className="anime-poster" onClick={() => setSelected(item)} aria-label={`View ${item.title}`}><PosterImage src={item.poster_url} title={item.title} /><span className="anime-poster-shade" /><span className="anime-year">{item.year || 'SERIES'}</span><span className="anime-view">VIEW DETAILS ↗</span></button><div className="anime-card-meta"><div><h3>{item.title}</h3><p>{item.genre || 'Series'}</p></div><button className={`favorite-btn ${favorites.includes(item.id) ? 'is-favorite' : ''}`} onClick={() => void toggleFavorite(item)} aria-label={favorites.includes(item.id) ? `Remove ${item.title} from favourites` : `Add ${item.title} to favourites`} aria-pressed={favorites.includes(item.id)}>{favorites.includes(item.id) ? '♥' : '♡'}</button></div></article>)}</div>
        </section>
        <section className="new-release-row" id="new-releases"><div className="anime-row-heading"><div><span>03 / FRESHLY ADDED</span><h2>NEW RELEASES</h2></div><span className="row-side-note">THE LATEST FROM THE COLLECTION</span></div>
          <div className="anime-release-grid">{filtered.slice(0, 6).map((item) => <article className="anime-release" key={`release-${item.id}`}><button className="release-poster" onClick={() => setSelected(item)} aria-label={`View ${item.title}`}><PosterImage src={item.poster_url} title={item.title} /></button><div><span className="release-label">{item.year || 'NEW'} · {item.genre || 'SERIES'}</span><h3>{item.title}</h3><p>{item.description || 'A new story is waiting in the collection.'}</p><button className="release-link" onClick={() => setSelected(item)}>EXPLORE SHOW <b>⟶</b></button></div></article>)}</div>
        </section>
        <div className="collection-footer"><span>FAVSCREEN · YOUR SCREEN, YOUR STORIES</span><span>MORE STORIES, ALWAYS IN THE MAKING <b>✳</b></span></div>
      </section>
      <div className={`favorite-toast ${favoriteMessage ? 'is-visible' : ''}`} role="status" aria-live="polite"><span>♥</span>{favoriteMessage}<button onClick={() => setFavoriteMessage('')} aria-label="Dismiss favourites message">×</button></div>
      {selected && <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setSelected(null) }}><section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title"><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close">×</button><PosterImage className="detail-poster" src={selected.poster_url} title={selected.title} /><div className="detail-copy"><span className="section-kicker">SERIES SPOTLIGHT</span><h2 id="detail-title">{selected.title}</h2><p className="detail-meta">{selected.year || 'Year unknown'} <span>·</span> {selected.genre || 'Series'}</p><p>{selected.description || 'A story waiting to be discovered.'}</p><button className={`add-show detail-favorite ${favorites.includes(selected.id) ? 'is-favorite' : ''}`} onClick={() => void toggleFavorite(selected)}>{favorites.includes(selected.id) ? '♥ Saved to favourites' : '♡ Add to favourites'}</button></div></section></div>}
      {dialog === 'new' && <div className="series-editor-backdrop"><section className="series-add-page" role="dialog" aria-modal="true" aria-labelledby="form-title"><div className="editor-page-top"><span className="section-kicker">FAVSCREEN · NEW SERIES</span><span className="editor-page-number">CATALOGUE ENTRY / 01</span></div><h2 id="form-title">Add a series.</h2><p className="editor-intro">{session ? 'Add the details below to bring a new story into the collection.' : 'Sign in to add a new story to the collection.'}</p><form onSubmit={saveTitle}><label>Series title<input required autoFocus value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. The Bear" /></label><div className="form-row"><label>Release year<input type="number" min="1900" max="2100" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} placeholder="2024" /></label><label>Theme / genre<input value={form.genre} onChange={(e) => setForm({ ...form, genre: e.target.value })} placeholder="Comedy · Drama" /></label></div><label>Poster image URL<input type="url" value={form.poster_url} onChange={(e) => setForm({ ...form, poster_url: e.target.value })} placeholder="https://…" /></label><label>Short description<textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="What is this series about?" /></label>{!session && <p className="editor-login-note">You can browse the collection without an account. To submit a series, <NavLink to="/login" onClick={() => setDialog(null)}>log in</NavLink>.</p>}<div className="editor-actions"><button className="editor-cancel" type="button" onClick={() => setDialog(null)}>Cancel</button><button className="editor-submit" type="submit" disabled={!session}>＋ Add series</button></div></form></section></div>}
      {dialog && dialog !== 'new' && <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setDialog(null) }}><section className="form-modal" role="dialog" aria-modal="true" aria-labelledby="form-title"><button className="modal-close" onClick={() => setDialog(null)} aria-label="Close">×</button><span className="section-kicker">FAVSCREEN COLLECTION</span><h2 id="form-title">Edit the details.</h2><form onSubmit={saveTitle}><label>Title<input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></label><div className="form-row"><label>Release year<input type="number" min="1900" max="2100" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} /></label><label>Genre<input value={form.genre} onChange={(e) => setForm({ ...form, genre: e.target.value })} /></label></div><label>Poster image URL<input type="url" value={form.poster_url} onChange={(e) => setForm({ ...form, poster_url: e.target.value })} placeholder="https://…" /></label><label>Short description<textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label><button className="add-show submit-show" type="submit">Save changes <span>↗</span></button></form></section></div>}
    </div>
  )
}

function NavUser() {
  const { session } = useAuth()
  return <NavLink className="anime-user" to={session ? '/user' : '/login'}>{session ? 'MY ACCOUNT' : 'LOG IN'} <span>↗</span></NavLink>
}

function PosterImage({ src, title, className = '' }: { src: string | null; title: string; className?: string }) {
  const [failed, setFailed] = useState(!src)
  if (!src || failed) return <span className={`poster-art-fallback ${className}`} aria-label={`${title} poster artwork`}><span className="poster-fallback-mark">✳</span><span>{title}</span></span>
  return <img className={className} src={src} alt={`${title} poster`} loading="lazy" onError={() => setFailed(true)} />
}
