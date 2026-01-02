'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiRequest } from '../../utils/api';

// ✅ SAFE JWT DECODE FUNCTION
function decodeJwt(token) {
  try {
    const base64Url = token.split('.')[1];
    if (!base64Url) return null;

    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const padded =
      base64 + '='.repeat((4 - (base64.length % 4)) % 4);

    return JSON.parse(atob(padded));
  } catch {
    return null;
  }
}

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleLogin() {
    setError('');

    const res = await apiRequest('/auth/login', 'POST', {
      email,
      password,
    });

    // ❌ LOGIN FAILED
    if (!res?.access_token) {
      setError('Invalid email or password');
      return;
    }

    localStorage.setItem('token', res.access_token);

    const payload = decodeJwt(res.access_token);
    if (!payload) {
      setError('Authentication error');
      return;
    }

    if (payload.role === 'admin') {
      window.location.href = '/admin/dashboard';
    } else {
      window.location.href = '/events';
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-5">
        <div className="card shadow-lg border-0">
          <div className="card-body p-4">
            <h3 className="text-center mb-4">🔐 Login</h3>

            {error && (
              <div className="alert alert-danger">{error}</div>
            )}

            <label className="form-label">Email</label>
            <input
              className="form-control mb-3"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />

            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control mb-4"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />

            <button
              className="btn btn-primary w-100"
              onClick={handleLogin}
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
