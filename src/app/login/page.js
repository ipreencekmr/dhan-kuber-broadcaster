'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    if (res.ok) router.push('/dashboard');
    else alert('Invalid credentials');
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <h2>Login</h2>
      <input
        className="form-control mb-2"
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
      />
      <input
        className="form-control mb-2"
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button className="btn btn-primary w-100 mb-2" onClick={handleLogin}>
        Login
      </button>

      {/* Sign Up and Forgot Password Buttons */}
      <div className="d-flex justify-content-between">
        <button
          className="btn btn-link p-0"
          onClick={() => router.push('/signup')}
        >
          Sign Up
        </button>
        <button
          className="btn btn-link p-0"
          onClick={() => router.push('/forgot-password')}
        >
          Forgot Password?
        </button>
      </div>
    </div>
  );
}
