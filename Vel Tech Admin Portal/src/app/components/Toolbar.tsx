import { useState } from 'react';
import { useApp } from '@/app/context/AppContext';

const BIN_ID = '69ce413036566621a8711893';
const API_KEY = '$2a$10$HLEMgnQsts3RFweN3IBAquyWYY1YYmd3TL54haXmWiE/TgOjMwMIG';

interface Props {
  onSort: (mode: 'score' | 'vtu') => void;
}

export default function Toolbar({ onSort }: Props) {
  const { authenticated, setAuthenticated, setSyncStatus, syncStatus, students } = useApp();

  function authenticate() {
    const pass = window.prompt('Admin Password:');
    if (pass === 'Admin@2425') {
      setAuthenticated(true);
    } else {
      alert('Access Denied');
    }
  }

  async function loadCloud() {
    setSyncStatus('📡 Syncing...');
    try {
      const res = await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}/latest`, {
        headers: { 'X-Master-Key': API_KEY },
      });
      const data = await res.json();
      setSyncStatus('✅ Global Data Synced.');
      return data.record as Record<string, number>;
    } catch {
      setSyncStatus('❌ Sync Error.');
      return null;
    }
  }

  function downloadExcel() {
    const rows = students.map(s => ({
      Serial: s.serial,
      VTU: s.vtu,
      Name: s.name,
      Title: s.title,
      Score: s.score,
      Status: s.status,
      'TPS Participated': s.tpsParticipated ? 'Yes' : 'No',
      'Jigsaw Group': s.jigsawGroup || '',
    }));
    const headers = Object.keys(rows[0]);
    const csv = [headers.join(','), ...rows.map(r => headers.map(h => `"${String(r[h as keyof typeof r]).replace(/"/g, '""')}"`).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'VelTech_Review_Scores.csv'; a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-wrap gap-2 justify-center print:hidden">
      <button
        onClick={authenticate}
        className={`px-4 py-2 rounded-md text-white text-sm font-semibold transition-colors ${authenticated ? 'bg-emerald-500' : 'bg-red-500 hover:bg-red-600'}`}>
        {authenticated ? '🔓 Editing Enabled' : '🔒 Unlock Editing'}
      </button>
      <button onClick={() => onSort('score')}
        className="px-4 py-2 rounded-md bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold">
        🏆 Leaderboard
      </button>
      <button onClick={() => onSort('vtu')}
        className="px-4 py-2 rounded-md bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold">
        🔢 Sort by VTU
      </button>
      <button onClick={() => window.print()}
        className="px-4 py-2 rounded-md bg-slate-500 hover:bg-slate-600 text-white text-sm font-semibold">
        🖨️ Print PDF
      </button>
      <button onClick={downloadExcel}
        className="px-4 py-2 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold">
        📊 Export CSV
      </button>
      <span className="self-center text-xs text-slate-500">{syncStatus}</span>
    </div>
  );
}
