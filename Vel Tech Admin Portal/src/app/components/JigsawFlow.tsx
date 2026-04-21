import { useState } from 'react';
import { useApp } from '@/app/context/AppContext';

const GROUPS = ['Frontend', 'Backend (Spring Boot)', 'Database', 'API Integration'] as const;
type Group = typeof GROUPS[number];

const GROUP_COLORS: Record<Group, string> = {
  'Frontend':             'bg-blue-600 hover:bg-blue-700',
  'Backend (Spring Boot)':'bg-purple-600 hover:bg-purple-700',
  'Database':             'bg-amber-600 hover:bg-amber-700',
  'API Integration':      'bg-teal-600 hover:bg-teal-700',
};
const GROUP_BADGE: Record<Group, string> = {
  'Frontend':             'bg-blue-100 text-blue-700',
  'Backend (Spring Boot)':'bg-purple-100 text-purple-700',
  'Database':             'bg-amber-100 text-amber-700',
  'API Integration':      'bg-teal-100 text-teal-700',
};

export default function JigsawFlow() {
  const { students, submitJigsaw, jigsawSubmissions } = useApp();
  const [selectedVtu, setSelectedVtu] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<Group | ''>('');
  const [learned, setLearned] = useState('');
  const [taught, setTaught] = useState('');
  const [toast, setToast] = useState('');
  const [filterGroup, setFilterGroup] = useState<Group | 'All'>('All');

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  }

  function handleSubmit() {
    if (!selectedVtu) { showToast('⚠️ Select your name.'); return; }
    if (!selectedGroup) { showToast('⚠️ Select a group.'); return; }
    if (!learned.trim()) { showToast('⚠️ Fill in what you learned.'); return; }
    if (!taught.trim()) { showToast('⚠️ Fill in what you taught others.'); return; }
    const student = students.find(s => s.vtu === selectedVtu)!;
    submitJigsaw({
      student_id: selectedVtu,
      name: student.name,
      group: selectedGroup,
      contribution_text: learned,
      teaching_summary: taught,
    });
    showToast(`✅ Jigsaw submitted for ${student.name} — ${selectedGroup}!`);
    setSelectedVtu('');
    setSelectedGroup('');
    setLearned('');
    setTaught('');
  }

  const submitted = jigsawSubmissions.map(s => s.student_id);
  const filtered = filterGroup === 'All'
    ? jigsawSubmissions
    : jigsawSubmissions.filter(s => s.group === filterGroup);

  return (
    <div className="space-y-4">
      {toast && (
        <div className="fixed bottom-4 right-4 z-[200] bg-slate-800 text-white text-sm px-4 py-2 rounded-lg shadow-lg">
          {toast}
        </div>
      )}

      {/* Student flow */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-4">
        <h4 className="text-sm font-bold text-[#003366]">🧩 Student Flow — Jigsaw Method</h4>

        {/* Student selector */}
        <div>
          <label className="text-xs font-semibold text-slate-600 block mb-1">Your Name</label>
          <select
            value={selectedVtu}
            onChange={e => setSelectedVtu(e.target.value)}
            className="w-full border border-slate-200 rounded-lg px-3 py-1.5 text-sm text-slate-700 bg-white">
            <option value="">Select your name…</option>
            {students.map(s => (
              <option key={s.vtu} value={s.vtu} disabled={submitted.includes(s.vtu)}>
                {s.name} ({s.vtu}){submitted.includes(s.vtu) ? ' ✓' : ''}
              </option>
            ))}
          </select>
        </div>

        {/* Group selector */}
        <div>
          <label className="text-xs font-semibold text-slate-600 block mb-2">Choose Your Expert Group</label>
          <div className="grid grid-cols-2 gap-2">
            {GROUPS.map(g => (
              <button
                key={g}
                onClick={() => setSelectedGroup(g)}
                className={`py-2 rounded-lg text-xs font-semibold text-white transition-all ${
                  selectedGroup === g
                    ? `${GROUP_COLORS[g]} ring-2 ring-offset-1 ring-current`
                    : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                }`}>
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Contribution fields */}
        <div>
          <label className="text-xs font-semibold text-slate-600 block mb-1">📖 What did you learn?</label>
          <textarea
            value={learned}
            onChange={e => setLearned(e.target.value)}
            rows={3}
            placeholder="Describe what you learned from your expert group…"
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-purple-300"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600 block mb-1">🗣️ What did you teach others?</label>
          <textarea
            value={taught}
            onChange={e => setTaught(e.target.value)}
            rows={3}
            placeholder="Explain what you shared with your home group…"
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-purple-300"
          />
        </div>

        <button
          onClick={handleSubmit}
          className="w-full py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold rounded-lg transition-colors">
          ✅ Submit Jigsaw Contribution
        </button>
      </div>

      {/* Teacher panel */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-4 py-2.5 bg-[#003366] flex items-center justify-between">
          <h4 className="text-sm font-bold text-white">👩‍🏫 Teacher Panel — Jigsaw Contributions</h4>
          <span className="text-xs text-slate-300">{jigsawSubmissions.length} submissions</span>
        </div>

        {jigsawSubmissions.length === 0 ? (
          <p className="text-center text-xs text-slate-400 py-6">No Jigsaw submissions yet.</p>
        ) : (
          <>
            <div className="px-4 py-2 bg-amber-50 border-b border-amber-200">
              <p className="text-xs text-amber-700 font-medium">
                💡 Assign marks manually via the <strong>Marks system</strong> (Projects tab). Evaluate understanding, explanation quality & collaboration.
              </p>
            </div>
            {/* Group filter */}
            <div className="px-4 py-2 flex flex-wrap gap-2 border-b border-slate-100">
              <button
                onClick={() => setFilterGroup('All')}
                className={`px-3 py-1 rounded-full text-xs font-semibold ${filterGroup === 'All' ? 'bg-slate-700 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                All
              </button>
              {GROUPS.map(g => (
                <button
                  key={g}
                  onClick={() => setFilterGroup(g)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${filterGroup === g ? GROUP_COLORS[g] + ' text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                  {g} ({jigsawSubmissions.filter(s => s.group === g).length})
                </button>
              ))}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="px-3 py-2 text-left font-semibold text-slate-600">Student</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-600">VTU</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-600">Group</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-600">What Learned</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-600">What Taught</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-600">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((s, i) => (
                    <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="px-3 py-2 font-medium text-slate-700 whitespace-nowrap">{s.name}</td>
                      <td className="px-3 py-2 font-mono text-slate-500">{s.student_id}</td>
                      <td className="px-3 py-2">
                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${GROUP_BADGE[s.group as Group] ?? 'bg-slate-100 text-slate-600'}`}>
                          {s.group}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-slate-600 max-w-[150px]"><div className="line-clamp-2">{s.contribution_text}</div></td>
                      <td className="px-3 py-2 text-slate-600 max-w-[150px]"><div className="line-clamp-2">{s.teaching_summary}</div></td>
                      <td className="px-3 py-2 text-slate-400 whitespace-nowrap">{s.timestamp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
