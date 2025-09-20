'use client'; // Must be at the top for client-side interactivity

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignUp() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const router = useRouter();

  const handleSignUp = async () => {
    if (!username || !password || !whatsapp) {
      alert('Please fill all fields');
      return;
    }

    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password, whatsapp }),
    });

    const data = await res.json();

    if (res.ok) {
      alert('Sign up successful! Please login.');
      router.push('/login');
    } else {
      alert(data.error || 'Sign up failed');
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <h2>Sign Up</h2>
      <input
        className="form-control mb-2"
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
      />
      <input
        className="form-control mb-2"
        placeholder="WhatsApp Number"
        value={whatsapp}
        onChange={e => setWhatsapp(e.target.value)}
      />
      <input
        className="form-control mb-2"
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button className="btn btn-primary w-100" onClick={handleSignUp}>
        Sign Up
      </button>
    </div>
  );
}
