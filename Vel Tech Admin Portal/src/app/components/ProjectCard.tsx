import { useState } from 'react';
import { useApp } from '@/app/context/AppContext';
import { Student } from '@/app/data/students';

const BIN_ID = '69ce413036566621a8711893';
const API_KEY = '$2a$10$HLEMgnQsts3RFweN3IBAquyWYY1YYmd3TL54haXmWiE/TgOjMwMIG';

interface Props {
  student: Student;
  rank?: number; // 1=gold, 2=silver, 3=bronze
}

const MEDAL: Record<number, { border: string; label: string; bg: string; text: string }> = {
  1: { border: 'border-yellow-400', label: '🥇 GOLD', bg: 'bg-yellow-400', text: 'text-black' },
  2: { border: 'border-slate-400', label: '🥈 SILVER', bg: 'bg-slate-400', text: 'text-white' },
  3: { border: 'border-amber-700', label: '🥉 BRONZE', bg: 'bg-amber-700', text: 'text-white' },
};

export default function ProjectCard({ student, rank }: Props) {
  const { authenticated, setSyncStatus, students, updateScore } = useApp();
  const [localScore, setLocalScore] = useState(student.score);

  const medal = rank ? MEDAL[rank] : null;

  async function handleScoreChange(val: string) {
    const num = parseFloat(val);
    if (isNaN(num)) return;
    setLocalScore(num);
    updateScore(student.vtu, num);
    setSyncStatus('⏳ Saving...');
    const data: Record<string, number | string> = {};
    students.forEach(s => { data[s.vtu] = s.vtu === student.vtu ? num : s.score; });
    try {
      await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'X-Master-Key': API_KEY },
        body: JSON.stringify(data),
      });
      setSyncStatus('✅ Saved to Cloud!');
    } catch {
      setSyncStatus('❌ Cloud Save Error');
    }
  }

  return (
    <div className={`bg-white rounded-xl overflow-hidden border flex flex-col transition-transform duration-200 relative ${medal ? `${medal.border} border-2 ${rank === 1 ? 'scale-[1.02] z-10' : ''}` : 'border-slate-200 border'}`}>
      {/* Card Header with image */}
      <div className="h-32 bg-cover bg-center relative flex-shrink-0"
        style={{ backgroundImage: `url('${student.img}')` }}>
        {medal && (
          <span className={`absolute top-[70px] left-2 px-3 py-1 rounded text-xs font-black ${medal.bg} ${medal.text}`}>
            {medal.label}
          </span>
        )}
        <div className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold text-white border-2 border-white"
          style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}>
          {student.serial}
        </div>
        {/* Score bar */}
        <div className="absolute bottom-0 w-full px-2 py-1 flex justify-around items-center text-white text-xs font-semibold"
          style={{ background: 'rgba(0,51,102,0.85)' }}>
          <span>MARKS</span>
          <span className="font-bold">{student.score}</span>
          <input
            type="number"
            step={0.5}
            value={localScore}
            disabled={!authenticated}
            onChange={e => handleScoreChange(e.target.value)}
            className="w-12 rounded border border-white text-center font-bold text-[#003366] bg-white text-xs disabled:bg-slate-200 disabled:border-none px-1"
          />
        </div>
      </div>

      {/* Card Body */}
      <div className="p-3 flex-grow flex flex-col">
        <h4 className="text-[13px] font-semibold text-[#003366] mb-2 leading-snug line-clamp-2 min-h-[2.5rem]">
          {student.title}
        </h4>
        <p className="text-xs text-slate-500 mb-3 flex-grow">
          <strong>{student.name}</strong><br />{student.vtu}
        </p>
        <div className="flex gap-2 mt-auto">
          <a href={student.github} target="_blank" rel="noreferrer"
            className="flex-1 text-center text-xs font-semibold text-[#003366] border-[1.5px] border-[#003366] py-1.5 rounded hover:bg-[#003366] hover:text-white transition-colors">
            🔗 GitHub
          </a>
          <a href="#" target="_blank" rel="noreferrer"
            className="flex-1 text-center text-xs font-semibold text-[#003366] border-[1.5px] border-[#003366] py-1.5 rounded hover:bg-[#003366] hover:text-white transition-colors">
            📂 PPT
          </a>
        </div>
      </div>
    </div>
  );
}
