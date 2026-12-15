import { NavLink } from 'react-router-dom'
import { useAuth } from '../lib/auth'

const links = [
  { to: '/movies', label: 'Movies' },
  { to: '/anime', label: 'Anime' },
  { to: '/web-series', label: 'Web Series' },
]

export default function Navbar() {
  const { session } = useAuth()
  return (
    <nav className="navbar">
      <NavLink to="/" className="brand">FavScreen</NavLink>
      <div className="nav-links">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to}>{l.label}</NavLink>
        ))}
      </div>
      <NavLink to={session ? '/user' : '/login'} className="user-btn">
        {session ? 'User info' : 'Log in'}
      </NavLink>
    </nav>
  )
}
