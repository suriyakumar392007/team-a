import { Eye, EyeOff, Film, LockKeyhole, Mail, UserRound } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'

type Props = { mode: 'login' | 'signup' }

export default function AuthPage({ mode }: Props) {
  const isSignup = mode === 'signup'
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [message, setMessage] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    if (isSignup && formData.get('password') !== formData.get('confirmPassword')) {
      setMessage('Those passwords don’t match. Give it another try.')
      return
    }
    setMessage(isSignup ? 'Your account is ready for its opening scene. (Demo only)' : 'Welcome back. Your next story is waiting. (Demo only)')
  }

  return (
    <div className="auth-page">
      <div className="auth-backdrop" />
      <div className="auth-card">
        <Link to="/" className="auth-brand"><span className="brand-mark"><Film size={19} /></span><span>Cine<span>Verse</span></span></Link>
        <div className="auth-heading"><span className="small-kicker">{isSignup ? 'YOUR FRONT ROW STARTS HERE' : 'GOOD TO HAVE YOU BACK'}</span><h1>{isSignup ? <>Create your <span>account.</span></> : <>Welcome <span>back.</span></>}</h1><p>{isSignup ? 'A universe of stories, one account away.' : 'Pick up right where the story left off.'}</p></div>
        <form className="auth-form" onSubmit={submit}>
          {isSignup && <label className="field"><span>Full name</span><div className="input-wrap"><UserRound size={17} /><input type="text" name="name" placeholder="How should we call you?" required autoComplete="name" /></div></label>}
          <label className="field"><span>Email address</span><div className="input-wrap"><Mail size={17} /><input type="email" name="email" placeholder="you@example.com" required autoComplete="email" /></div></label>
          <label className="field"><span>Password</span><div className="input-wrap"><LockKeyhole size={17} /><input type={showPassword ? 'text' : 'password'} name="password" placeholder="At least 8 characters" minLength={8} required autoComplete={isSignup ? 'new-password' : 'current-password'} /><button className="password-toggle" type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>
          {isSignup && <label className="field"><span>Confirm password</span><div className="input-wrap"><LockKeyhole size={17} /><input type={showConfirm ? 'text' : 'password'} name="confirmPassword" placeholder="Type your password again" minLength={8} required autoComplete="new-password" /><button className="password-toggle" type="button" aria-label={showConfirm ? 'Hide password' : 'Show password'} onClick={() => setShowConfirm(!showConfirm)}>{showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>}
          {isSignup ? <label className="check-row terms-check"><input type="checkbox" required /><span>I agree to the <a href="#terms" onClick={(event) => { event.preventDefault(); setMessage('Terms are part of this demo experience.') }}>terms of service</a> and privacy policy.</span></label> :
            <div className="auth-options"><label className="check-row"><input type="checkbox" name="remember" /><span>Remember me</span></label><button type="button" className="text-button" onClick={() => setMessage('Password reset is a demo interaction and is not connected to email.')}>Forgot password?</button></div>}
          <button className="button button-primary auth-submit" type="submit">{isSignup ? 'Create account' : 'Log in'} <span>→</span></button>
        </form>
        {message && <p className={`auth-message${message.includes('don’t match') ? ' auth-error' : ''}`} role="status">{message}</p>}
        <p className="auth-switch">{isSignup ? 'Already part of the story?' : 'New to CineVerse?'} <Link to={isSignup ? '/login' : '/signup'}>{isSignup ? 'Log in' : 'Create an account'}</Link></p>
        <p className="auth-disclaimer">For the love of movies. This is a frontend demo — no real accounts are created.</p>
      </div>
    </div>
  )
}
