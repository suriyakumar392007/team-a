import { ArrowRight, Bookmark, Film, Settings2, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Profile({ count }: { count: number }) {
  return (
    <div className="profile-page">
      <span className="small-kicker">YOUR CINEVERSE</span>
      <h1>Your profile<span>.</span></h1>
      <p className="profile-lead">Your personal corner of the cinema universe.</p>
      <section className="profile-card">
        <div className="profile-avatar"><UserRound size={30} /></div>
        <div className="profile-user"><span className="small-kicker">VIEWER</span><h2>Movie Lover</h2><p>Here for the plot twists.</p></div>
        <button className="icon-button profile-settings" aria-label="Profile settings"><Settings2 size={18} /></button>
      </section>
      <div className="profile-stats"><div><Bookmark size={18} /><strong>{count}</strong><span>Saved titles</span></div><div><Film size={18} /><strong>∞</strong><span>Stories to discover</span></div></div>
      <section className="profile-watchlist"><div><span className="small-kicker">PICK UP WHERE YOU LEFT OFF</span><h2>Your watchlist</h2><p>Keep all your must-watch titles close at hand.</p></div><Link to="/watchlist" className="button button-glass">Open watchlist <ArrowRight size={15} /></Link></section>
    </div>
  )
}
