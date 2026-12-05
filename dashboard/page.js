'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Shield, LogOut, Search, Copy, Check, KeyRound,
  User, Zap, AlertTriangle, Layers
} from 'lucide-react';

const API_BASE = 'https://medusa-jwt-api.onrender.com';

export default function Dashboard() {
  const router = useRouter();
  const [uid, setUid] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && localStorage.getItem('medusa_auth') !== 'true') {
      router.push('/');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('medusa_auth');
    router.push('/');
  };

  const handleFetch = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);

    try {
      const url = `${API_BASE}/token?uid=${encodeURIComponent(uid)}&password=${encodeURIComponent(password)}`;
      const res = await fetch(url, { method: 'GET', cache: 'no-store' });
      const text = await res.text();

      let data;
      try { data = JSON.parse(text); } catch { data = { raw: text }; }

      if (!res.ok) {
        setError(data?.message || data?.error || `API Error (${res.status})`);
      } else {
        setResult(data);
      }
    } catch (err) {
      setError('Network error. Failed to reach the API server.');
    } finally {
      setLoading(false);
    }
  };

  const extractToken = (data) => {
    if (!data) return '';
    if (typeof data === 'string') return data;
    return data.token || data.jwt || data.access_token || data.data?.token || JSON.stringify(data, null, 2);
  };

  const copyToken = () => {
    const token = extractToken(result);
    if (!token) return;
    navigator.clipboard.writeText(token);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="dash-container">
      <header className="dash-header">
        <div className="dash-brand">
          <div className="dash-brand-icon"><Shield size={22} color="white" /></div>
          <div>
            <div className="dash-brand-text">Medusa JWT API</div>
            <div className="dash-brand-sub">Premium Dashboard</div>
          </div>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={14} style={{ display: 'inline', marginRight: 6 }} />
          Logout
        </button>
      </header>

      <div className="panel">
        <div className="panel-title">
          <KeyRound size={18} color="#a78bfa" />
          Generate JWT Token
        </div>
        <form onSubmit={handleFetch}>
          <div className="form-row">
            <div>
              <label className="label">
                <User size={12} style={{ display: 'inline', marginRight: 6 }} />UID
              </label>
              <input type="text" className="input" placeholder="e.g. 123456789"
                value={uid} onChange={(e) => setUid(e.target.value)} required />
            </div>
            <div>
              <label className="label">
                <KeyRound size={12} style={{ display: 'inline', marginRight: 6 }} />Password
              </label>
              <input type="text" className="input" placeholder="Enter password"
                value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button type="submit" className="btn" style={{ width: 'auto', padding: '14px 28px' }} disabled={loading}>
              {loading ? <span className="spinner" /> : (<><Search size={16} /> Fetch</>)}
            </button>
          </div>
        </form>

        {error && (
          <div className="error-box" style={{ marginTop: 20, marginBottom: 0 }}>
            <AlertTriangle size={14} style={{ display: 'inline', marginRight: 6 }} />
            {error}
          </div>
        )}
      </div>

      {result ? (
        <>
          <div className="panel">
            <div className="panel-title">
              <Zap size={18} color="#10b981" /> Response Summary
            </div>
            <div className="result-grid">
              <div className="stat-card">
                <div className="stat-label">Status</div>
                <div className="stat-value success">● Success</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">UID</div>
                <div className="stat-value accent">{uid}</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Response Type</div>
                <div className="stat-value">
                  {result.token || result.jwt || result.access_token ? 'JWT Token' : 'JSON Object'}
                </div>
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-title">
              <Layers size={18} color="#a78bfa" /> Token / Response Data
            </div>
            <div className="token-box">
              <div className="token-box-label">Raw Output</div>
              <pre className="token-text">{extractToken(result)}</pre>
              <button className="copy-btn" onClick={copyToken}>
                {copied ? <><Check size={12} /> Copied!</> : <><Copy size={12} /> Copy</>}
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="panel">
          <div className="empty-state">
            <div className="empty-icon"><Search size={28} /></div>
            <div style={{ fontWeight: 600, marginBottom: 6 }}>No results yet</div>
            <div style={{ fontSize: 13 }}>Enter UID and password above to fetch your JWT token</div>
          </div>
        </div>
      )}
    </div>
  );
}
