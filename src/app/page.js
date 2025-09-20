'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [info, setInfo] = useState({});
  const router = useRouter();

  useEffect(() => {
    fetch('/api/marketing')
      .then(res => res.json())
      .then(setInfo);
  }, []);

  return (
    <div className="container mt-5">
      <h1>Dhan Kuber Cooperative Society</h1>
      <p>{info?.description || 'Welcome to our society!'}</p>
      <p><b>Address:</b> {info?.address || 'Society Address here'}</p>
      <p><b>Schemes:</b> {info?.schemes || 'List of schemes...'}</p>

      {/* Button to navigate to dashboard */}
      <button
        className="btn btn-primary mt-3"
        onClick={() => router.push('/dashboard')}
      >
        Go to Dashboard
      </button>
    </div>
  );
}
