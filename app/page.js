'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, Shield, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== 'undefined' && localStorage.getItem('medusa_auth') === 'true') {
      router.push('/dashboard');
    }
  }, [router]);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      if (password === 'medusa') {
        localStorage.setItem('medusa_auth', 'true');
        router.push('/dashboard');
      } else {
        setError('Invalid access password. Please try again.');
        setLoading(false);
      }
    }, 600);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="logo-badge">
          <Shield size={36} color="white" strokeWidth={2.2} />
        </div>
        <h1 className="title">Medusa JWT API</h1>
        <p className="subtitle">Secure access gateway — enter your password</p>

        <form onSubmit={handleLogin}>
          {error && <div className="error-box">{error}</div>}

          <div className="input-group">
            <label className="label">
              <Lock size={12} style={{ display: 'inline', marginRight: 6 }} />
              Access Password
            </label>
            <input
              type="password"
              className="input"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
              required
            />
          </div>

          <button type="submit" className="btn" disabled={loading}>
            {loading ? <span className="spinner" /> : (
              <>Enter Dashboard <ArrowRight size={16} /></>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
