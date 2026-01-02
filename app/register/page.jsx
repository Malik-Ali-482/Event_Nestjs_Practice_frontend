'use client';

import { useState } from 'react';
import { apiRequest } from '../../utils/api';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function register() {
    await apiRequest('/auth/register', 'POST', {
      name,
      email,
      password,
    });
    alert('Account created successfully!');
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card shadow-lg border-0">
          <div className="card-body p-4">
            <h3 className="text-center mb-4">📝 Create Account</h3>

            <input
              className="form-control mb-3"
              placeholder="Full Name"
              onChange={e => setName(e.target.value)}
            />

            <input
              className="form-control mb-3"
              placeholder="Email Address"
              onChange={e => setEmail(e.target.value)}
            />

            <input
              type="password"
              className="form-control mb-4"
              placeholder="Password"
              onChange={e => setPassword(e.target.value)}
            />

            <button className="btn btn-success w-100" onClick={register}>
            Register
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
