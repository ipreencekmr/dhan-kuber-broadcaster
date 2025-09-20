'use client';
import { useState } from 'react';

export default function BroadcastDialog({ records, onClose }) {
  const [template, setTemplate] = useState('');
  const [variables, setVariables] = useState('');

  const handleBroadcast = async () => {
    await fetch('/api/broadcast', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ records, template, variables }),
    });
    onClose();
  };

  return (
    <div className="modal d-block" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Broadcast Message</h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <select className="form-select mb-2" onChange={e => setTemplate(e.target.value)}>
              <option value="">Select Template</option>
              <option value="greeting">Greeting</option>
              <option value="reminder">Reminder</option>
            </select>
            <input className="form-control" placeholder="Variable values (comma separated)" value={variables} onChange={e => setVariables(e.target.value)} />
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" onClick={handleBroadcast}>Send</button>
          </div>
        </div>
      </div>
    </div>
  );
}
