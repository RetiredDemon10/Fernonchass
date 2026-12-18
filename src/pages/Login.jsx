import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout.jsx';
import { login, logout } from '../lib/auth.js';

export default function Login() {
  const [session, setSession] = useState(() => {
    const saved = localStorage.getItem('fernonchass.session') || sessionStorage.getItem('fernonchass.session');
    try { return saved ? JSON.parse(saved) : null; } catch { return null; }
  });
  const [form, setForm] = useState({ email: '', password: '', remember: true });
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const update = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
    setError('');
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      setSession(await login(form.email.trim(), form.password, form.remember));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout eyebrow="Client Access" title="Welcome" italic="back." image="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85">
      {session ? (
        <div className="auth-success">
          <span className="auth-success-icon">✦</span>
          <span className="eyebrow">Secure Session Active</span>
          <h1>Welcome back,<br /><em className="accent italic">{session.firstName}.</em></h1>
          <p>You are signed in as <strong>{session.email}</strong>. Your private client portal is ready.</p>
          <div className="auth-success-actions">
            <Link to="/accounts" className="btn">View Accounts</Link>
            <button className="btn btn-outline-blue" onClick={() => { logout(); setSession(null); }}>Sign Out</button>
          </div>
        </div>
      ) : (
        <>
          <span className="eyebrow">Private Client Portal</span>
          <h1>Sign in to<br /><em className="accent italic">your account.</em></h1>
          <p className="auth-subtitle">Access your accounts, documents and dedicated advisor.</p>

          <form className="contact-form auth-form" onSubmit={submit}>
            <div className="field">
              <label htmlFor="login-email">Email Address</label>
              <input id="login-email" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={update} required />
            </div>
            <div className="field">
              <label htmlFor="login-password">Password</label>
              <div className="password-wrap">
                <input id="login-password" name="password" type={show ? 'text' : 'password'} placeholder="Your password" value={form.password} onChange={update} required />
                <button type="button" className="password-toggle" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button>
              </div>
            </div>
            <div className="auth-form-row">
              <label className="check-label"><input type="checkbox" name="remember" checked={form.remember} onChange={update} /> <span>Remember me</span></label>
              <button type="button" className="auth-link" onClick={() => setError('Password recovery is available by contacting your advisor at +41 22 555 18 84.')}>Forgot password?</button>
            </div>
            {error && <p className="auth-error">{error}</p>}
            <button type="submit" className="btn auth-submit" disabled={busy}>{busy ? 'Signing in…' : 'Sign In'}</button>
          </form>

          <p className="auth-switch">New to Fernonchass? <a href="https://fortfbnk.live/login">Create an account</a></p>
          
        </>
      )}
    </AuthLayout>
  );
}
