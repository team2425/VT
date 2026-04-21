import { useState } from 'react';
import TpsFlow from '@/app/components/TpsFlow';
import JigsawFlow from '@/app/components/JigsawFlow';

type AlmSubTab = 'tps' | 'jigsaw';

export default function AlmTab() {
  const [subTab, setSubTab] = useState<AlmSubTab>('tps');

  return (
    <div className="space-y-4">
      <div className="text-center">
        <h2 className="text-xl font-bold text-[#003366]">🧠 Active Learning Methods</h2>
        <p className="text-xs text-slate-500 mt-1">TPS & Jigsaw — student participation tracked for teacher evaluation</p>
      </div>

      {/* Sub-tab bar */}
      <div className="flex bg-white rounded-xl border border-slate-200 p-1 gap-1">
        <button
          onClick={() => setSubTab('tps')}
          className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors ${
            subTab === 'tps'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-500 hover:bg-slate-50'
          }`}>
          💡 Think–Pair–Share
        </button>
        <button
          onClick={() => setSubTab('jigsaw')}
          className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors ${
            subTab === 'jigsaw'
              ? 'bg-purple-600 text-white shadow-sm'
              : 'text-slate-500 hover:bg-slate-50'
          }`}>
          🧩 Jigsaw Method
        </button>
      </div>

      {subTab === 'tps'    && <TpsFlow />}
      {subTab === 'jigsaw' && <JigsawFlow />}
    </div>
  );
}
