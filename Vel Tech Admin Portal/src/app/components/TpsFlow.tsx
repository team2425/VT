import { useState } from 'react';
import { useApp } from '@/app/context/AppContext';

export default function TpsFlow() {
  const { students, submitTps, tpsSubmissions } = useApp();
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(1);
  const [selectedVtu, setSelectedVtu] = useState('');
  const [ideaText, setIdeaText] = useState('');
  const [partnerName, setPartnerName] = useState('');
  const [finalAnswer, setFinalAnswer] = useState('');
  const [toast, setToast] = useState('');

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  }

  function reset() {
    setStarted(false);
    setStep(1);
    setSelectedVtu('');
    setIdeaText('');
    setPartnerName('');
    setFinalAnswer('');
  }

  function handleSubmit() {
    if (!finalAnswer.trim()) { showToast('⚠️ Please fill the final answer.'); return; }
    const student = students.find(s => s.vtu === selectedVtu);
    if (!student) return;
    submitTps({
      student_id: selectedVtu,
      name: student.name,
      idea_text: ideaText,
      partner_name: partnerName,
      final_answer: finalAnswer,
    });
    showToast(`✅ TPS submitted for ${student.name}!`);
    reset();
  }

  const participated = tpsSubmissions.map(s => s.student_id);

  return (
    <div className="space-y-4">
      {toast && (
        <div className="fixed bottom-4 right-4 z-[200] bg-slate-800 text-white text-sm px-4 py-2 rounded-lg shadow-lg">
          {toast}
        </div>
      )}

      {/* Student flow */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h4 className="text-sm font-bold text-[#003366] mb-3">🎓 Student Flow — Think–Pair–Share</h4>

        {!started ? (
          <div className="text-center py-4">
            <p className="text-xs text-slate-500 mb-3">
              Student selects their name and starts the TPS activity.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 justify-center items-center">
              <select
                value={selectedVtu}
                onChange={e => setSelectedVtu(e.target.value)}
                className="border border-slate-200 rounded-lg px-3 py-1.5 text-sm text-slate-700 bg-white w-full sm:w-64">
                <option value="">Select your name…</option>
                {students.map(s => (
                  <option key={s.vtu} value={s.vtu} disabled={participated.includes(s.vtu)}>
                    {s.name} ({s.vtu}){participated.includes(s.vtu) ? ' ✓' : ''}
                  </option>
                ))}
              </select>
              <button
                onClick={() => { if (selectedVtu) setStarted(true); else showToast('⚠️ Select your name first.'); }}
                className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg">
                ▶ Start TPS Activity
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Step indicators */}
            <div className="flex gap-2 mb-2">
              {[1, 2, 3].map(n => (
                <div key={n} className={`flex-1 py-1 rounded text-center text-xs font-bold ${step >= n ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                  Step {n}
                </div>
              ))}
            </div>

            {step === 1 && (
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-600">
                  💭 Step 1: Think — Write your idea about the topic
                </label>
                <textarea
                  value={ideaText}
                  onChange={e => setIdeaText(e.target.value)}
                  rows={3}
                  placeholder="Write your initial idea or understanding…"
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-300"
                />
                <div className="flex gap-2">
                  <button onClick={reset} className="px-3 py-1.5 text-xs text-slate-500 hover:text-red-500 font-semibold">Cancel</button>
                  <button
                    onClick={() => { if (ideaText.trim()) setStep(2); else showToast('⚠️ Please write your idea.'); }}
                    className="flex-1 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg">
                    Next →
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-600">
                  🤝 Step 2: Pair — Enter your partner's name
                </label>
                <input
                  value={partnerName}
                  onChange={e => setPartnerName(e.target.value)}
                  placeholder="Partner's full name…"
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
                />
                <div className="flex gap-2">
                  <button onClick={() => setStep(1)} className="px-3 py-1.5 text-xs text-slate-500 hover:text-slate-700 font-semibold">← Back</button>
                  <button
                    onClick={() => { if (partnerName.trim()) setStep(3); else showToast('⚠️ Enter partner name.'); }}
                    className="flex-1 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg">
                    Next →
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-600">
                  🗣️ Step 3: Share — Write your final combined answer
                </label>
                <textarea
                  value={finalAnswer}
                  onChange={e => setFinalAnswer(e.target.value)}
                  rows={4}
                  placeholder="Your final shared answer after discussing with partner…"
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-300"
                />
                <div className="flex gap-2">
                  <button onClick={() => setStep(2)} className="px-3 py-1.5 text-xs text-slate-500 hover:text-slate-700 font-semibold">← Back</button>
                  <button
                    onClick={handleSubmit}
                    className="flex-1 py-1.5 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-lg">
                    ✅ Submit TPS
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Teacher panel */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-4 py-2.5 bg-[#003366] flex items-center justify-between">
          <h4 className="text-sm font-bold text-white">👩‍🏫 Teacher Panel — TPS Submissions</h4>
          <span className="text-xs text-slate-300">{tpsSubmissions.length} submissions</span>
        </div>
        {tpsSubmissions.length === 0 ? (
          <p className="text-center text-xs text-slate-400 py-6">No TPS submissions yet.</p>
        ) : (
          <>
            <div className="px-4 py-2 bg-amber-50 border-b border-amber-200">
              <p className="text-xs text-amber-700 font-medium">
                💡 Use the existing <strong>Marks system</strong> (Projects tab → Unlock Editing) to assign participation marks based on these submissions.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="px-3 py-2 text-left font-semibold text-slate-600">Student</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-600">VTU</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-600">Idea (Think)</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-600">Partner</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-600">Final Answer (Share)</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-600">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {tpsSubmissions.map((s, i) => (
                    <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="px-3 py-2 font-medium text-slate-700 whitespace-nowrap">{s.name}</td>
                      <td className="px-3 py-2 font-mono text-slate-500">{s.student_id}</td>
                      <td className="px-3 py-2 text-slate-600 max-w-[140px]"><div className="line-clamp-2">{s.idea_text}</div></td>
                      <td className="px-3 py-2 text-slate-600 whitespace-nowrap">{s.partner_name}</td>
                      <td className="px-3 py-2 text-slate-600 max-w-[160px]"><div className="line-clamp-2">{s.final_answer}</div></td>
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
