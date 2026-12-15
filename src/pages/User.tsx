import { Navigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/auth'

export default function User() {
  const { session, loading } = useAuth()
  if (loading) return <p>Loading…</p>
  if (!session) return <Navigate to="/login" replace />

  return (
    <section>
      <h1>User info</h1>
      <p>Email: {session.user.email}</p>
      <button onClick={() => supabase?.auth.signOut()}>Log out</button>
    </section>
  )
}
