import { useState, type FormEvent } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Clapperboard, Menu, Search, X } from 'lucide-react'

export default function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    setSearchOpen(false)
    setMobileOpen(false)
  }

  const navClass = ({ isActive }: { isActive: boolean }) => `nav-link${isActive ? ' active' : ''}`

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <NavLink to="/" className="brand" aria-label="CineVerse home">
          <span className="brand-mark"><Clapperboard size={19} strokeWidth={2.2} /></span>
          <span>Cine<span>Verse</span></span>
        </NavLink>
        <button className="mobile-menu icon-button" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <div className={`nav-content${mobileOpen ? ' nav-open' : ''}`}>
          <div className="nav-links">
            <NavLink to="/" end className={navClass} onClick={() => setMobileOpen(false)}>Home</NavLink>
            <NavLink to="/movies" className={navClass} onClick={() => setMobileOpen(false)}>Movies</NavLink>
            <NavLink to="/web-series" className={navClass} onClick={() => setMobileOpen(false)}>Web Series</NavLink>
            <NavLink to="/anime" className={navClass} onClick={() => setMobileOpen(false)}>Anime</NavLink>
          </div>
          <div className="nav-actions">
            {searchOpen && (
              <form className="nav-search" onSubmit={submitSearch}>
                <Search size={16} />
                <input autoFocus aria-label="Search titles" placeholder="Search titles..." value={query} onChange={(event) => setQuery(event.target.value)} />
                <button aria-label="Close search" type="button" onClick={() => setSearchOpen(false)}><X size={15} /></button>
              </form>
            )}
            <button className="icon-button search-trigger" aria-label="Open search" onClick={() => setSearchOpen(!searchOpen)}><Search size={19} /></button>
            <NavLink to="/login" className="login-link">Log in</NavLink>
            <NavLink to="/signup" className="button button-small button-primary">Sign up</NavLink>
          </div>
        </div>
      </nav>
    </header>
  )
}
