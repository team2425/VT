import { useState, useEffect } from 'react';
import { useApp } from '@/app/context/AppContext';
import ProjectCard from '@/app/components/ProjectCard';
import StudentTable from '@/app/components/StudentTable';
import Toolbar from '@/app/components/Toolbar';
import { Student } from '@/app/data/students';

const BIN_ID = '69ce413036566621a8711893';
const API_KEY = '$2a$10$HLEMgnQsts3RFweN3IBAquyWYY1YYmd3TL54haXmWiE/TgOjMwMIG';

export default function ProjectsTab() {
  const { students, updateScore, setSyncStatus } = useApp();
  const [sorted, setSorted] = useState<Student[]>([]);
  const [sortMode, setSortMode] = useState<'original' | 'score' | 'vtu'>('original');
  const [ranked, setRanked] = useState(false);

  // Load cloud scores on mount
  useEffect(() => {
    (async () => {
      setSyncStatus('📡 Connecting...');
      try {
        const res = await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}/latest`, {
          headers: { 'X-Master-Key': API_KEY },
        });
        const data = await res.json();
        const scores = data.record as Record<string, number>;
        Object.entries(scores).forEach(([vtu, score]) => {
          updateScore(vtu, Number(score));
        });
        setSyncStatus('✅ Global Data Synced.');
      } catch {
        setSyncStatus('❌ Sync Error.');
      }
    })();
  }, []);

  useEffect(() => {
    if (sortMode === 'score') {
      const copy = [...students].sort((a, b) => b.score - a.score);
      setSorted(copy);
      setRanked(true);
    } else if (sortMode === 'vtu') {
      const copy = [...students].sort((a, b) => a.vtu.localeCompare(b.vtu));
      setSorted(copy);
      setRanked(false);
    } else {
      setSorted([...students].sort((a, b) => a.serial - b.serial));
      setRanked(false);
    }
  }, [students, sortMode]);

  function handleSort(mode: 'score' | 'vtu') {
    setSortMode(mode);
  }

  const topThree = ranked ? sorted.slice(0, 3).map(s => s.vtu) : [];

  return (
    <div>
      {/* Header */}
      <div className="text-center mb-5">
        <h2 className="text-2xl font-bold text-[#003366]">Vel Tech R&D Institute</h2>
        <p className="text-sm font-bold tracking-widest" style={{ color: '#b08d57' }}>
          PROJECT REVIEW 01 | TOTAL: 53
        </p>
      </div>

      {/* Sticky toolbar */}
      <div className="sticky top-2 z-50 bg-white rounded-xl shadow-md px-4 py-3 mb-6 print:hidden">
        <Toolbar onSort={handleSort} />
      </div>

      {/* Project Grid */}
      <div className="grid gap-5" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
        {sorted.map((student, idx) => (
          <ProjectCard
            key={student.vtu}
            student={student}
            rank={ranked && idx < 3 ? idx + 1 : undefined}
          />
        ))}
      </div>

      {/* Student Status Table */}
      <StudentTable />
    </div>
  );
}
