import { useApp } from '@/app/context/AppContext';

interface StatCardProps {
  icon: string;
  label: string;
  value: number;
  color: string;
  textColor: string;
  bgColor: string;
}

function StatCard({ icon, label, value, color, textColor, bgColor }: StatCardProps) {
  return (
    <div className={`rounded-xl p-4 ${bgColor} border ${color} flex flex-col gap-1`}>
      <div className="text-2xl">{icon}</div>
      <div className={`text-4xl font-black ${textColor}`}>{value}</div>
      <div className={`text-xs font-semibold ${textColor} opacity-80`}>{label}</div>
    </div>
  );
}

export default function DashboardTab() {
  const { attendanceList, tpsSubmissions, jigsawSubmissions, students } = useApp();

  const joined    = attendanceList.length;
  const pending   = attendanceList.filter(e => e.status === 'Pending').length;
  const approved  = attendanceList.filter(e => e.status === 'Approved').length;
  const suspended = attendanceList.filter(e => e.status === 'Suspended').length;
  const tpsCount  = tpsSubmissions.length;
  const jigsawCount = jigsawSubmissions.length;
  const lastUpdated = new Date().toLocaleString();

  const totalStudents = students.length;
  const tpsParticipated = students.filter(s => s.tpsParticipated).length;
  const jigsawParticipated = new Set(jigsawSubmissions.map(s => s.student_id)).size;

  const cards: StatCardProps[] = [
    { icon: '👥', label: 'Students Joined',       value: joined,       color: 'border-blue-200',   textColor: 'text-blue-700',   bgColor: 'bg-blue-50'   },
    { icon: '⏳', label: 'Pending Approval',       value: pending,      color: 'border-yellow-200', textColor: 'text-yellow-700', bgColor: 'bg-yellow-50' },
    { icon: '✅', label: 'Approved',               value: approved,     color: 'border-green-200',  textColor: 'text-green-700',  bgColor: 'bg-green-50'  },
    { icon: '🚫', label: 'Suspended',              value: suspended,    color: 'border-red-200',    textColor: 'text-red-700',    bgColor: 'bg-red-50'    },
    { icon: '💡', label: 'TPS Submissions',        value: tpsCount,     color: 'border-purple-200', textColor: 'text-purple-700', bgColor: 'bg-purple-50' },
    { icon: '🧩', label: 'Jigsaw Participants',    value: jigsawCount,  color: 'border-indigo-200', textColor: 'text-indigo-700', bgColor: 'bg-indigo-50' },
  ];

  return (
    <div className="space-y-5">
      <div className="text-center">
        <h2 className="text-xl font-bold text-[#003366]">📊 Session Dashboard</h2>
        <p className="text-xs text-slate-500 mt-1">Live overview — all values update in real-time</p>
      </div>

      {/* Main stat grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {cards.map(c => <StatCard key={c.label} {...c} />)}
      </div>

      {/* Progress bars */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-4">
        <h3 className="text-sm font-bold text-[#003366]">📈 Participation Progress</h3>

        <div className="space-y-1">
          <div className="flex justify-between text-xs text-slate-600">
            <span>📡 Attendance ({joined}/{totalStudents})</span>
            <span>{totalStudents ? Math.round((joined / totalStudents) * 100) : 0}%</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 rounded-full transition-all duration-500"
              style={{ width: `${totalStudents ? (joined / totalStudents) * 100 : 0}%` }} />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs text-slate-600">
            <span>💡 TPS Participation ({tpsParticipated}/{totalStudents})</span>
            <span>{totalStudents ? Math.round((tpsParticipated / totalStudents) * 100) : 0}%</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-purple-500 rounded-full transition-all duration-500"
              style={{ width: `${totalStudents ? (tpsParticipated / totalStudents) * 100 : 0}%` }} />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs text-slate-600">
            <span>🧩 Jigsaw Participation ({jigsawParticipated}/{totalStudents})</span>
            <span>{totalStudents ? Math.round((jigsawParticipated / totalStudents) * 100) : 0}%</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500 rounded-full transition-all duration-500"
              style={{ width: `${totalStudents ? (jigsawParticipated / totalStudents) * 100 : 0}%` }} />
          </div>
        </div>
      </div>

      {/* Breakdown tables side by side */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Attendance breakdown */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-4 py-2.5 bg-[#003366]">
            <h4 className="text-sm font-bold text-white">📡 Attendance Breakdown</h4>
          </div>
          <div className="p-3 space-y-2">
            {[
              { label: 'Joined', count: joined,    bg: 'bg-blue-500'   },
              { label: 'Pending', count: pending,  bg: 'bg-yellow-500' },
              { label: 'Approved', count: approved, bg: 'bg-green-500' },
              { label: 'Suspended', count: suspended, bg: 'bg-red-500' },
            ].map(row => (
              <div key={row.label} className="flex items-center gap-2">
                <span className="text-xs text-slate-500 w-20">{row.label}</span>
                <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${row.bg} rounded-full transition-all duration-500`}
                    style={{ width: `${joined ? (row.count / joined) * 100 : 0}%` }} />
                </div>
                <span className="text-xs font-bold text-slate-700 w-6 text-right">{row.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Jigsaw group breakdown */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-4 py-2.5 bg-[#003366]">
            <h4 className="text-sm font-bold text-white">🧩 Jigsaw Group Breakdown</h4>
          </div>
          <div className="p-3 space-y-2">
            {['Frontend', 'Backend (Spring Boot)', 'Database', 'API Integration'].map(g => {
              const cnt = jigsawSubmissions.filter(s => s.group === g).length;
              return (
                <div key={g} className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 w-36 truncate">{g}</span>
                  <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 rounded-full transition-all duration-500"
                      style={{ width: `${jigsawCount ? (cnt / jigsawCount) * 100 : 0}%` }} />
                  </div>
                  <span className="text-xs font-bold text-slate-700 w-6 text-right">{cnt}</span>
                </div>
              );
            })}
            {jigsawCount === 0 && <p className="text-xs text-slate-400 text-center py-2">No submissions yet.</p>}
          </div>
        </div>
      </div>

      {/* Last updated */}
      <p className="text-center text-xs text-slate-400">🕐 Last refreshed: {lastUpdated}</p>
    </div>
  );
}
