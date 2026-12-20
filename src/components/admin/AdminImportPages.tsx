'use client';

import React, { useEffect, useState } from 'react';
import { Upload, FileSpreadsheet, Download, CheckCircle, AlertCircle } from 'lucide-react';
import { adminFetch, getDownloadReportUrl } from './adminApi';

export function AdminImportsPage() {
  const [file, setFile] = useState<File | null>(null);
  const [dishDelimiter, setDishDelimiter] = useState('|');
  const [preview, setPreview] = useState<any>(null);
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [jobs, setJobs] = useState<any[]>([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const loadJobs = () => adminFetch('/admin/imports/jobs').then((d) => setJobs(d.jobs));
  useEffect(() => { loadJobs(); }, []);

  async function handlePreview(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    setError('');
    setMessage('');
    try {
      const form = new FormData();
      form.append('file', file);
      form.append('dishDelimiter', dishDelimiter);
      const res = await adminFetch('/admin/imports/preview', { method: 'POST', body: form });
      setPreview(res.preview);
      setSelectedRows(res.preview.rows.filter((r: any) => r.action !== 'invalid').map((r: any) => r.rowNumber));
    } catch (err: any) {
      setError(err.message);
    }
  }

  async function handleCommit() {
    if (!preview) return;
    setError('');
    try {
      const res = await adminFetch('/admin/imports/commit', {
        method: 'POST',
        body: JSON.stringify({ previewId: preview.previewId, selectedRowNumbers: selectedRows })
      });
      setMessage(`Commit finished (${res.job.status}): +${res.job.createdCount} created, ~${res.job.updatedCount} updated, !${res.job.errorCount} errors.`);
      setPreview(null);
      loadJobs();
    } catch (err: any) {
      setError(err.message);
    }
  }

  function downloadTemplateCsv() {
    const csv = [
      'ID,Restaurant Name,City,Locality,Google Maps Link,Rating,Favorite Dishes,Editorial Review,Cuisines,Dietary Tags,Clear Fields',
      ',Sample Coastal Kitchen,Mumbai,Bandra West,https://maps.google.com/?q=Sample+Coastal+Kitchen+Mumbai,9.1,Prawn Curry|Appam,Vibrant coastal dining.,Coastal Seafood,Seafood,'
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'savo_catalog_import_template.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, flexWrap: 'wrap', gap: 10 }}>
        <div>
          <span className="adm-pill adm-pill-gold" style={{ marginBottom: 8 }}>ADM-07 / ADM-08 / ADM-09 Bulk Importer</span>
          <h2 className="editorial" style={{ margin: 0, fontSize: 26 }}>Catalog Upload, Preview & Reports</h2>
        </div>
        <button className="adm-btn" onClick={downloadTemplateCsv}><FileSpreadsheet size={15} /> Download Approved Template</button>
      </div>

      {error && <div className="adm-card adm-pill-danger" style={{ marginBottom: 16 }}>{error}</div>}
      {message && <div className="adm-card adm-pill-success" style={{ marginBottom: 16 }}>{message}</div>}

      <form onSubmit={handlePreview} className="adm-card" style={{ marginBottom: 20 }}>
        <h3 style={{ marginTop: 0, fontSize: 15 }}>ADM-07 Upload & Mapping (.xlsx / .csv)</h3>
        <div className="adm-form-grid" style={{ alignItems: 'end' }}>
          <div>
            <label className="adm-field-label">Spreadsheet File (.xlsx or .csv)</label>
            <input className="adm-input" type="file" accept=".xlsx,.xls,.csv" onChange={(e) => setFile(e.target.files?.[0] || null)} required />
          </div>
          <div>
            <label className="adm-field-label">Favorite Dishes Delimiter</label>
            <input className="adm-input" value={dishDelimiter} onChange={(e) => setDishDelimiter(e.target.value)} />
          </div>
          <button className="adm-btn adm-btn-primary" type="submit" disabled={!file}>
            <Upload size={15} /> Parse & Preview Matches
          </button>
        </div>
      </form>

      {preview && (
        <div className="adm-card" style={{ marginBottom: 20, borderColor: 'var(--adm-gold)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
            <div>
              <h3 style={{ margin: 0 }}>ADM-08 Import Preview: {preview.filename}</h3>
              <div style={{ fontSize: 13, color: 'var(--adm-muted)', marginTop: 4 }}>
                Creates: <b>{preview.creates}</b> · Updates: <b>{preview.updates}</b> · Invalid/Conflicts: <b>{preview.invalid}</b>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="adm-btn adm-btn-primary" onClick={handleCommit} disabled={selectedRows.length === 0}>
                <CheckCircle size={15} /> Commit {selectedRows.length} Valid Rows
              </button>
              <button className="adm-btn" onClick={() => setPreview(null)}>Discard</button>
            </div>
          </div>

          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Include</th>
                  <th>Row</th>
                  <th>Action</th>
                  <th>Match Method</th>
                  <th>Venue & City</th>
                  <th>Validation / Conflicts</th>
                </tr>
              </thead>
              <tbody>
                {preview.rows.map((r: any) => (
                  <tr key={r.rowNumber}>
                    <td>
                      <input
                        type="checkbox"
                        disabled={r.action === 'invalid'}
                        checked={selectedRows.includes(r.rowNumber)}
                        onChange={(e) => {
                          if (e.target.checked) setSelectedRows([...selectedRows, r.rowNumber]);
                          else setSelectedRows(selectedRows.filter((n) => n !== r.rowNumber));
                        }}
                      />
                    </td>
                    <td>{r.rowNumber}</td>
                    <td>
                      <span className={`adm-pill ${r.action === 'create' ? 'adm-pill-success' : r.action === 'update' ? 'adm-pill-gold' : 'adm-pill-danger'}`}>
                        {r.action}
                      </span>
                    </td>
                    <td style={{ fontSize: 12 }}>{r.matchMethod || 'new'}</td>
                    <td><strong>{r.data.name || '—'}</strong> ({r.data.cityId || '?'}, {r.data.locality})</td>
                    <td style={{ color: r.errors.length ? 'var(--adm-danger)' : 'var(--adm-muted)' }}>
                      {r.errors.length ? r.errors.join('; ') : 'Ready'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="adm-card adm-table-wrap">
        <h3 style={{ marginTop: 0, fontSize: 15 }}>ADM-09 Import Results & Downloadable Row Reports</h3>
        <table className="adm-table">
          <thead>
            <tr>
              <th>Job Time</th>
              <th>File</th>
              <th>Status</th>
              <th>Created</th>
              <th>Updated</th>
              <th>Skipped</th>
              <th>Errors</th>
              <th>Report</th>
            </tr>
          </thead>
          <tbody>
            {jobs.length === 0 ? (
              <tr><td colSpan={8} style={{ color: 'var(--adm-muted)' }}>No import jobs committed yet.</td></tr>
            ) : (
              jobs.map((j) => (
                <tr key={j.id}>
                  <td>{new Date(j.createdAt).toLocaleString()}</td>
                  <td>{j.filename}</td>
                  <td>
                    <span className={`adm-pill ${j.status === 'completed' ? 'adm-pill-success' : 'adm-pill-warning'}`}>
                      {j.errorCount > 0 ? <AlertCircle size={12} /> : null} {j.status}
                    </span>
                  </td>
                  <td>{j.createdCount}</td>
                  <td>{j.updatedCount}</td>
                  <td>{j.skippedCount}</td>
                  <td>{j.errorCount}</td>
                  <td>
                    <a className="adm-btn adm-btn-sm" href={getDownloadReportUrl(j.id)} target="_blank" rel="noreferrer">
                      <Download size={13} /> CSV
                    </a>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
