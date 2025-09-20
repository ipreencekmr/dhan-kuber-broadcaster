'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import BroadcastDialog from '../../../components/BroadcastDialog';

export default function BroadcastPage() {
  const [records, setRecords] = useState([]);
  const router = useRouter();

  useEffect(() => {
    // Fetch dashboard records to broadcast
    fetch('/api/upload')
      .then(res => res.json())
      .then(setRecords);
  }, []);

  // Close modal navigates back to dashboard
  const handleClose = () => router.push('/dashboard');

  return (
    <div>
      <BroadcastDialog records={records} onClose={handleClose} />
    </div>
  );
}
