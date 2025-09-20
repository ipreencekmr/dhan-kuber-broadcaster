'use client';
import { useState } from 'react';

export default function UploadTable({ records }) {
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(5);
  const paginated = records.slice((page - 1) * perPage, page * perPage);

  return (
    <div>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Serial No</th>
            <th>Account Number</th>
            <th>Name</th>
            <th>WhatsApp Number</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((r, i) => (
            <tr key={i}>
              <td>{i + 1 + (page - 1) * perPage}</td>
              <td>{r.account}</td>
              <td>{r.name}</td>
              <td>{r.whatsapp}</td>
              <td>{r.date || '-'}</td>
              <td>{r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="d-flex justify-content-between align-items-center">
        <select className="form-select w-auto" onChange={e => setPerPage(Number(e.target.value))}>
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="20">20</option>
        </select>
        <div>
          <button className="btn btn-secondary me-2" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</button>
          <button className="btn btn-secondary" disabled={page * perPage >= records.length} onClick={() => setPage(p => p + 1)}>Next</button>
        </div>
      </div>
    </div>
  );
}
