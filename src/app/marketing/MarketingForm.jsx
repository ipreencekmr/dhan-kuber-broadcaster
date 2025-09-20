'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function MarketingForm() {
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [schemes, setSchemes] = useState('');
  const router = useRouter();

  useEffect(() => {
    fetch('/api/marketing')
      .then(res => res.json())
      .then(data => {
        setDescription(data.description || '');
        setAddress(data.address || '');
        setSchemes(data.schemes || '');
      });
  }, []);

  const handleSave = async () => {
    const res = await fetch('/api/marketing', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ description, address, schemes }),
    });
    if (res.ok) {
      alert('Marketing info updated successfully');
      router.push('/');
    } else {
      alert('Failed to update');
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '600px' }}>
      <h2>Update Marketing Information</h2>
      <div className="mb-3">
        <label className="form-label">Description</label>
        <textarea
          className="form-control"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Address</label>
        <input
          className="form-control"
          value={address}
          onChange={e => setAddress(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Schemes</label>
        <textarea
          className="form-control"
          value={schemes}
          onChange={e => setSchemes(e.target.value)}
        />
      </div>
      <button className="btn btn-primary" onClick={handleSave}>
        Save
      </button>
    </div>
  );
}
