import { Clapperboard, Instagram, Send, Youtube } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="brand"><span className="brand-mark"><Clapperboard size={18} /></span><span>Cine<span>Verse</span></span></Link>
          <p>Stories worth staying in for.</p>
        </div>
        <div className="footer-links">
          <div><h3>Explore</h3><Link to="/movies">Movies</Link><Link to="/web-series">Web Series</Link><Link to="/anime">Anime</Link></div>
          <div><h3>Your space</h3><Link to="/watchlist">My watchlist</Link><Link to="/profile">Profile</Link><Link to="/login">Sign in</Link></div>
          <div><h3>Follow the story</h3><div className="social-links"><a href="https://instagram.com" aria-label="Instagram"><Instagram size={17} /></a><a href="https://youtube.com" aria-label="YouTube"><Youtube size={18} /></a><a href="https://tiktok.com" aria-label="TikTok"><Send size={16} /></a></div></div>
        </div>
      </div>
      <div className="footer-bottom"><span>© 2025 CineVerse. Made for the love of stories.</span><span>Demo experience · No subscriptions, just cinema.</span></div>
    </footer>
  )
}
