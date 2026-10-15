import { useState } from 'react'
import type { FormEvent } from 'react'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Please enter a valid email address.'); setMessage(''); return }
    setError(''); setMessage('You are on the list. Welcome to SOLE.'); setEmail('')
  }
  return <section className="newsletter" id="newsletter"><div><p className="eyebrow">STAY IN THE LOOP</p><h2>Good things,<br /><em>in motion.</em></h2></div><div className="newsletter-form"><p>New drops, considered edits, and a little inspiration for the road ahead.</p><form onSubmit={handleSubmit}><label className="sr-only" htmlFor="email">Email address</label><input id="email" type="email" value={email} onChange={(event) => { setEmail(event.target.value); setError(''); setMessage('') }} placeholder="Your email address" /><button type="submit" aria-label="Join the SOLE mailing list">↗</button></form>{error && <small className="form-error">{error}</small>}{message && <small className="form-success">{message}</small>}</div></section>
}
