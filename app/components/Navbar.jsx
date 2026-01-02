'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

// ✅ SAFE JWT DECODER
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

export default function Navbar() {
  const [role, setRole] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    const payload = decodeJwt(token);
    if (payload?.role) {
      setRole(payload.role);
    }
  }, []);

  // ✅ LOGOUT HANDLER
  function logout() {
    localStorage.removeItem('token');
    setRole(null);
    router.push('/login');
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand fw-bold" href="/">
        🎟 EventSys
      </Link>

      <div className="ms-auto d-flex gap-2">
        <Link href="/events" className="btn btn-outline-light btn-sm">
          Events
        </Link>

        {/* ADMIN DASHBOARD */}
        {role === 'admin' && (
          <Link
            href="/admin/dashboard"
            className="btn btn-danger btn-sm"
          >
            Admin Dashboard
          </Link>
        )}

        {role && (
          <button
            className="btn btn-outline-warning btn-sm"
            onClick={logout}
          >
            Logout
          </button>
        )}

        {/* AUTH BUTTONS */}
        {!role && (
          <>
            <Link href="/login" className="btn btn-outline-light btn-sm">
              Login
            </Link>
            <Link href="/register" className="btn btn-warning btn-sm">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
