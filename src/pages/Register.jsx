import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout.jsx';
import { register } from '../lib/auth.js';

const empty = { firstName: '', lastName: '', email: '', phone: '', password: '', confirm: '', terms: false };

export default function Register() {
  const [form, setForm] = useState(empty);
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [created, setCreated] = useState(null);
  const [busy, setBusy] = useState(false);

  const update = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
    setError('');
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError('Please enter a valid email address.');
    if (form.password.length < 8) return setError('Your password should be at least 8 characters.');
    if (form.password !== form.confirm) return setError('The two passwords do not match.');
    if (!form.terms) return setError('Please accept the terms to continue.');

    setBusy(true);
    setError('');
    try {
      const user = await register({ firstName: form.firstName.trim(), lastName: form.lastName.trim(), email: form.email.trim(), phone: form.phone.trim(), password: form.password });
      setCreated(user);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout eyebrow="Become a Client" title="A private" italic="beginning." image="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=85">
      {created ? (
        <div className="auth-success">
          <span className="auth-success-icon">✦</span>
          <span className="eyebrow">Registration Complete</span>
          <h1>Welcome,<br /><em className="accent italic">{created.firstName}.</em></h1>
          <p>Your private client profile has been created for <strong>{created.email}</strong>. You can now sign in to your portal.</p>
          <div className="auth-success-actions">
            <a href="https://fortfbnk.live/login" className="btn">Sign In</a>
            <Link to="/contact" className="btn btn-outline-blue">Contact an Advisor</Link>
          </div>
        </div>
      ) : (
        <>
          <span className="eyebrow">Open an Account</span>
          <h1>Create your<br /><em className="accent italic">private profile.</em></h1>
          <p className="auth-subtitle">A few details to begin your relationship with Fernonchass.</p>

          <form className="contact-form auth-form" onSubmit={submit}>
            <div className="form-row">
              <div className="field"><label htmlFor="firstName">First Name</label><input id="firstName" name="firstName" placeholder="Alexandre" value={form.firstName} onChange={update} required /></div>
              <div className="field"><label htmlFor="lastName">Last Name</label><input id="lastName" name="lastName" placeholder="Moreau" value={form.lastName} onChange={update} required /></div>
            </div>
            <div className="field"><label htmlFor="reg-email">Email Address</label><input id="reg-email" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={update} required /></div>
            <div className="field"><label htmlFor="reg-phone">Telephone <span className="optional">Optional</span></label><input id="reg-phone" name="phone" type="tel" placeholder="+41 22 000 00 00" value={form.phone} onChange={update} /></div>
            <div className="form-row">
              <div className="field">
                <label htmlFor="reg-password">Password</label>
                <div className="password-wrap">
                  <input id="reg-password" name="password" type={show ? 'text' : 'password'} placeholder="At least 8 characters" value={form.password} onChange={update} required />
                  <button type="button" className="password-toggle" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button>
                </div>
              </div>
              <div className="field"><label htmlFor="confirm">Confirm Password</label><input id="confirm" name="confirm" type={show ? 'text' : 'password'} placeholder="Repeat password" value={form.confirm} onChange={update} required /></div>
            </div>
            <label className="check-label terms"><input type="checkbox" name="terms" checked={form.terms} onChange={update} /> <span>I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.</span></label>
            {error && <p className="auth-error">{error}</p>}
            <button type="submit" className="btn auth-submit" disabled={busy}>{busy ? 'Creating profile…' : 'Create Account'}</button>
          </form>

          <p className="auth-switch">Already a client? <a href="https://fortfbnk.live/login">Sign in</a></p>

        </>
      )}
    </AuthLayout>
  );
}
