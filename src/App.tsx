import { useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './lib/auth'
import Navbar from './components/Navbar'
import SiteFooter from './components/SiteFooter'
import AuthPage from './pages/AuthPage'
import Browse from './pages/Browse'
import Home from './pages/Home'
import Search from './pages/Search'
import Details from './pages/Details'
import Profile from './pages/Profile'
import WebSeries from './pages/WebSeries'
import { titles } from './data'
import './App.css'

export default function App() {
  const [watchlist, setWatchlist] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('cineverse-watchlist') ?? '[]') as string[]
    } catch {
      return []
    }
  })

  function toggleWatchlist(id: string) {
    setWatchlist((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
      localStorage.setItem('cineverse-watchlist', JSON.stringify(next))
      return next
    })
  }

  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Navbar />
          <main className="page">
            <Routes>
              <Route path="/" element={<Home watchlist={watchlist} onToggleWatchlist={toggleWatchlist} />} />
              <Route path="/movies" element={<Browse category="movie" watchlist={watchlist} onToggleWatchlist={toggleWatchlist} />} />
              <Route path="/web-series" element={<WebSeries />} />
              <Route path="/anime" element={<Browse category="anime" watchlist={watchlist} onToggleWatchlist={toggleWatchlist} />} />
              <Route path="/search" element={<Search watchlist={watchlist} onToggleWatchlist={toggleWatchlist} />} />
              <Route path="/title/:id" element={<Details watchlist={watchlist} onToggleWatchlist={toggleWatchlist} />} />
              <Route path="/watchlist" element={<Browse category="watchlist" watchlist={watchlist} onToggleWatchlist={toggleWatchlist} />} />
              <Route path="/profile" element={<Profile count={watchlist.length} />} />
              <Route path="/user" element={<Navigate to="/profile" replace />} />
              <Route path="/login" element={<AuthPage mode="login" />} />
              <Route path="/signup" element={<AuthPage mode="signup" />} />
              <Route path="*" element={<Home watchlist={watchlist} onToggleWatchlist={toggleWatchlist} />} />
            </Routes>
          </main>
          <SiteFooter />
          <span className="sr-only">{titles.length} titles available</span>
        </div>
      </BrowserRouter>
    </AuthProvider>
  )
}
