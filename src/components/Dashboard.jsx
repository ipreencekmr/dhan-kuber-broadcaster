'use client';

import { useState, useEffect, useRef } from 'react';
import UploadTable from './UploadTable';
import BroadcastDialog from './BroadcastDialog';
import ClearRecordsModal from './ClearRecordsModal';
import Navbar from './Navbar';
import ExcelJS from 'exceljs';

export default function Dashboard() {
  const [records, setRecords] = useState([]);
  const [filter, setFilter] = useState({ status: '', date: '' });
  const [showDialog, setShowDialog] = useState(false);
  const [segment, setSegment] = useState('valid'); // valid | invalid | all
  const [showClearModal, setShowClearModal] = useState(false);
  const [file, setFile] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchRecords();
  }, []);

  useEffect(() => {
    loadRecords();
  }, [file]);

  useEffect(() => {
     clearFile();
  }, [records]);

  const fetchRecords = async () => {
    try {
      const res = await fetch('/api/upload');
      if (!res.ok) {
        throw new Error(`Error ${res.status}`);
      }
      const data = await res.json();

      // Ensure records is always an array
      if (Array.isArray(data)) {
        setRecords(data);
      } else {
        console.error('Invalid data format from API:', data);
        setRecords([]);
      }
    } catch (err) {
      console.error('❌ Failed to fetch records:', err);
      setRecords([]);
    }
  };

  const clearFile = () => {
      setFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
  }

  const loadRecords = async () => {
    if (!file) return;

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.load(await file.arrayBuffer());

    const worksheet = workbook.worksheets[0];
    const uploadedRecords = [];

    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return; // skip header
      const account = row.getCell(1).text;
      const name = row.getCell(2).text;
      const whatsapp = row.getCell(3).text;
      uploadedRecords.push({ account, name, whatsapp, status: 'pending', date: null });
    });

    setRecords(uploadedRecords);
  }

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleFileUpload = async (e) => {
    if(!records.length) return;

    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ records: records }),
    });

    const result = await res.json();

    if (result.invalid?.length) {
      console.warn("⚠️ Invalid records skipped:", result.invalid);
    }

    fetchRecords();
  };

  const handleDownloadTemplate = async () => {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Template');
    sheet.addRow(['Account Number', 'Name', 'WhatsApp Number']);
    sheet.addRow(['12345', 'John Doe', '9876543210']);
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'WhatsApp_Upload_Template.xlsx';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Filter valid/invalid entries
  const isValid = (r) => r.account && r.name && /^\d{10}$/.test(r.whatsapp);

  let displayedRecords = records.filter((r) => {
    if (segment === 'valid') return isValid(r);
    if (segment === 'invalid') return !isValid(r);
    return true; // all
  });

  // Apply additional status/date filter
  displayedRecords = displayedRecords.filter(
    (r) =>
      (!filter.status || r.status === filter.status) &&
      (!filter.date || r.date?.slice(0, 10) === filter.date)
  );

  // Counts for segmented bar
  const validCount = records.filter(isValid).length;
  const invalidCount = records.filter((r) => !isValid(r)).length;
  const allCount = records.length;

  return (
    <>
    <Navbar />
    <div className="container mt-4">
      <h2>Dashboard</h2>

      <div className='d-flex justify-content-between'>
      {/* Segmented bar */}
      <div className="btn-group mb-3" role="group">
        <button
          className={`btn ${segment === 'valid' ? 'btn-primary' : 'btn-outline-primary'}`}
          onClick={() => setSegment('valid')}
        >
          Valid ({validCount})
        </button>
        <button
          className={`btn ${segment === 'invalid' ? 'btn-primary' : 'btn-outline-primary'}`}
          onClick={() => setSegment('invalid')}
        >
          Invalid ({invalidCount})
        </button>
        <button
          className={`btn ${segment === 'all' ? 'btn-primary' : 'btn-outline-primary'}`}
          onClick={() => setSegment('all')}
        >
          All ({allCount})
        </button>
      </div>

      {/* Template Download */}
      <div className="mb-3">
        <button className="btn btn-outline-primary me-2" onClick={handleDownloadTemplate}>
          Download Excel Template
        </button>
      </div>
      </div>

      {/* Upload Excel */}
      <div className="mb-3 d-flex flex-start">
        <input
          ref={fileInputRef}
          type="file"
          accept=".xlsx"
          onChange={handleFileChange}
        />
        <button
          className="btn btn-primary ms-2"
          onClick={handleFileUpload}
          disabled={!records?.length}
        >
          Upload
        </button>
      </div>

      {/* Filters */}
      <div className="d-flex mb-3">
        <select
          className="form-select me-2"
          onChange={(e) => setFilter({ ...filter, status: e.target.value })}
        >
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="progress">In Progress</option>
          <option value="delivered">Delivered</option>
          <option value="undelivered">Undelivered</option>
        </select>
        <input
          type="date"
          className="form-control"
          onChange={(e) => setFilter({ ...filter, date: e.target.value })}
        />
      </div>

      {/* Broadcast button */}
      <div className="mb-3">
        <button
          className="btn btn-success"
          onClick={() => setShowDialog(true)}
        >
          Broadcast Message
        </button>

        <button
          className="btn btn-danger mx-2"
          onClick={() => setShowClearModal(true)}
        >
          Clear Records
        </button>
      </div>

      {/* Table */}
      <UploadTable records={displayedRecords} />

      {/* Broadcast Modal */}
      {showDialog && (
        <BroadcastDialog
          records={displayedRecords}
          onClose={() => setShowDialog(false)}
        />
      )}

      <ClearRecordsModal
        show={showClearModal}
        onClose={() => setShowClearModal(false)}
        onConfirm={async () => {
          await fetch('/api/upload', { method: 'DELETE' });
          setShowClearModal(false);
          fetchRecords();
        }}
      />

    </div>
    </>
  );
}
