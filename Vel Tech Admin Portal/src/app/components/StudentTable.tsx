import { useApp } from '@/app/context/AppContext';
import { Student } from '@/app/data/students';

function StatusBadge({ status }: { status: Student['status'] }) {
  const map: Record<Student['status'], string> = {
    None:      'bg-slate-100 text-slate-500',
    Pending:   'bg-yellow-100 text-yellow-700',
    Approved:  'bg-green-100 text-green-700',
    Suspended: 'bg-red-100 text-red-700',
  };
  return (
    <span className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold ${map[status]}`}>
      {status}
    </span>
  );
}

export default function StudentTable() {
  const { students } = useApp();

  return (
    <div className="mt-6 bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-200 bg-[#003366]">
        <h3 className="text-sm font-bold text-white">📋 Student Status Overview</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-3 py-2 text-left font-semibold text-slate-600">#</th>
              <th className="px-3 py-2 text-left font-semibold text-slate-600">Name</th>
              <th className="px-3 py-2 text-left font-semibold text-slate-600">VTU</th>
              <th className="px-3 py-2 text-center font-semibold text-slate-600">Score</th>
              <th className="px-3 py-2 text-center font-semibold text-slate-600">Status</th>
              <th className="px-3 py-2 text-center font-semibold text-slate-600">TPS</th>
              <th className="px-3 py-2 text-left font-semibold text-slate-600">Jigsaw Group</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.vtu} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="px-3 py-1.5 text-slate-400">{s.serial}</td>
                <td className="px-3 py-1.5 font-medium text-slate-700 whitespace-nowrap">{s.name}</td>
                <td className="px-3 py-1.5 text-slate-500 font-mono">{s.vtu}</td>
                <td className="px-3 py-1.5 text-center font-bold text-[#003366]">{s.score}</td>
                <td className="px-3 py-1.5 text-center"><StatusBadge status={s.status} /></td>
                <td className="px-3 py-1.5 text-center">
                  {s.tpsParticipated
                    ? <span className="text-green-600 font-semibold">Yes</span>
                    : <span className="text-slate-400">No</span>}
                </td>
                <td className="px-3 py-1.5 text-slate-500">
                  {s.jigsawGroup || <span className="text-slate-300">—</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
