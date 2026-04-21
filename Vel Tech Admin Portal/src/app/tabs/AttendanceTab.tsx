import { useApp, AttendanceEntry } from '@/app/context/AppContext';

function StatusBadge({ status }: { status: AttendanceEntry['status'] }) {
  const cls: Record<AttendanceEntry['status'], string> = {
    Pending:   'bg-yellow-100 text-yellow-700 border border-yellow-300',
    Approved:  'bg-green-100 text-green-700 border border-green-300',
    Suspended: 'bg-red-100 text-red-700 border border-red-300',
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${cls[status]}`}>
      {status}
    </span>
  );
}

export default function AttendanceTab() {
  const {
    students,
    attendanceList,
    entryClosed,
    scannedVtus,
    scanNextStudent,
    stopEntry,
    approveAttendance,
    suspendAttendance,
    revokeAttendance,
  } = useApp();

  const pending   = attendanceList.filter(e => e.status === 'Pending').length;
  const approved  = attendanceList.filter(e => e.status === 'Approved').length;
  const suspended = attendanceList.filter(e => e.status === 'Suspended').length;
  const allScanned = scannedVtus.size >= students.length;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-xl font-bold text-[#003366]">📡 QR Attendance System</h2>
        <p className="text-xs text-slate-500 mt-1">Simulated QR-based classroom entry & approval flow</p>
      </div>

      {/* Stat pills */}
      <div className="flex flex-wrap gap-3 justify-center">
        <div className="flex items-center gap-2 bg-blue-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-sm">
          👥 Joined: {attendanceList.length}
        </div>
        <div className="flex items-center gap-2 bg-yellow-500 text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-sm">
          ⏳ Pending: {pending}
        </div>
        <div className="flex items-center gap-2 bg-green-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-sm">
          ✅ Approved: {approved}
        </div>
        <div className="flex items-center gap-2 bg-red-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-sm">
          🚫 Suspended: {suspended}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* ── ENTRY QR ── */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-4">
          <h3 className="text-sm font-bold text-[#003366] border-b border-slate-100 pb-2">
            📲 Entry QR
          </h3>

          {entryClosed ? (
            <div className="flex flex-col items-center gap-2 py-4">
              <div className="text-4xl">🔴</div>
              <p className="text-base font-bold text-red-600">Entry Closed</p>
              <p className="text-xs text-slate-400">No more students can join this session.</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              {/* QR Placeholder */}
              <div className="border-2 border-dashed border-blue-400 rounded-lg p-4 text-center bg-blue-50 w-full">
                <div className="font-mono text-blue-700 text-[11px] leading-tight select-none">
                  <div>█▀▀▀▀▀█ ▀ █ ▀ █▀▀▀▀▀█</div>
                  <div>█ ███ █ ▄▀▄▀▄ █ ███ █</div>
                  <div>█ ▀▀▀ █ ▀▄▀▄▀ █ ▀▀▀ █</div>
                  <div>▀▀▀▀▀▀▀ ▀ ▀ ▀ ▀▀▀▀▀▀▀</div>
                  <div>▄▀▄ █ ▀ ▄█▄ ▀ █ ▀ █ ▀</div>
                  <div>▀ ▀ █▄▀ ▄▀▄ ▀█▀ ▄▄▀▀</div>
                  <div>█▀▀▀▀▀█ ▄▀▄ ▀▄▀▀ ▄▀▄</div>
                  <div>█ ███ █ ▀▄▀▄▀▄ ▀▄▄ ▀</div>
                  <div>█ ▀▀▀ █ ▀ █▀▀ ▄▀▄▀▄ </div>
                  <div>▀▀▀▀▀▀▀ ▀▀▀▀▀▀▀▀▀▀▀▀</div>
                </div>
                <p className="text-[11px] font-bold text-blue-600 mt-2">
                  ENTRY QR — Session Active
                </p>
              </div>

              <div className="flex gap-2 w-full">
                <button
                  onClick={scanNextStudent}
                  disabled={allScanned}
                  className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-lg transition-colors">
                  {allScanned ? '✅ All Students Scanned' : '📱 Student Scan'}
                </button>
                <button
                  onClick={stopEntry}
                  className="flex-1 py-2 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold rounded-lg transition-colors">
                  🛑 Stop Entry
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ── EXIT QR / APPROVAL ── */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
          <h3 className="text-sm font-bold text-[#003366] border-b border-slate-100 pb-2">
            🚪 Exit QR — Approval Panel
          </h3>
          <div className="flex flex-col items-center gap-2 pb-1">
            <div className="border-2 border-dashed border-green-400 rounded-lg p-3 text-center bg-green-50 w-full">
              <div className="font-mono text-green-700 text-[11px] leading-tight select-none">
                <div>█▀▀▀▀▀█ ▄▄▀▄ █▀▀▀▀▀█</div>
                <div>█ ███ █ ▀█▀ ▀ █ ███ █</div>
                <div>█ ▀▀▀ █ ▄▀▄▄▀ █ ▀▀▀ █</div>
                <div>▀▀▀▀▀▀▀ ▀▄▀▄▀ ▀▀▀▀▀▀▀</div>
              </div>
              <p className="text-[11px] font-bold text-green-700 mt-1">EXIT QR — Approve via scan</p>
            </div>
            <p className="text-xs text-slate-400 text-center">
              Use the Approve button per row below, or click a student to approve.
            </p>
          </div>

          {attendanceList.length === 0 ? (
            <p className="text-center text-xs text-slate-400 py-4">No students have joined yet.</p>
          ) : (
            <div className="space-y-1">
              {attendanceList.filter(e => e.status === 'Pending').length > 0 && (
                <button
                  onClick={() => {
                    attendanceList.filter(e => e.status === 'Pending').forEach(e => approveAttendance(e.vtu));
                  }}
                  className="w-full py-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-semibold rounded-lg mb-2">
                  ✅ Approve All Pending ({attendanceList.filter(e => e.status === 'Pending').length})
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── PENDING LIST + DISCIPLINE ── */}
      {attendanceList.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-4 py-2.5 bg-[#003366] flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">📋 Student Attendance List</h3>
            <span className="text-xs text-slate-300">{attendanceList.length} / {students.length} students</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-3 py-2 text-left font-semibold text-slate-600">#</th>
                  <th className="px-3 py-2 text-left font-semibold text-slate-600">Name</th>
                  <th className="px-3 py-2 text-left font-semibold text-slate-600">VTU</th>
                  <th className="px-3 py-2 text-left font-semibold text-slate-600">Joined At</th>
                  <th className="px-3 py-2 text-center font-semibold text-slate-600">Status</th>
                  <th className="px-3 py-2 text-center font-semibold text-slate-600">Approve</th>
                  <th className="px-3 py-2 text-center font-semibold text-slate-600">Discipline</th>
                </tr>
              </thead>
              <tbody>
                {attendanceList.map(entry => (
                  <tr key={entry.vtu} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="px-3 py-1.5 text-slate-400">{entry.serial}</td>
                    <td className="px-3 py-1.5 font-medium text-slate-700 whitespace-nowrap">{entry.name}</td>
                    <td className="px-3 py-1.5 font-mono text-slate-500">{entry.vtu}</td>
                    <td className="px-3 py-1.5 text-slate-400">{entry.joinedAt}</td>
                    <td className="px-3 py-1.5 text-center"><StatusBadge status={entry.status} /></td>
                    <td className="px-3 py-1.5 text-center">
                      {entry.status !== 'Approved' && (
                        <button
                          onClick={() => approveAttendance(entry.vtu)}
                          className="px-2 py-0.5 bg-green-100 hover:bg-green-200 text-green-700 rounded text-[11px] font-semibold">
                          🟢 Approve
                        </button>
                      )}
                    </td>
                    <td className="px-3 py-1.5 text-center">
                      <div className="flex gap-1 justify-center">
                        {entry.status !== 'Suspended' && (
                          <button
                            onClick={() => suspendAttendance(entry.vtu)}
                            className="px-2 py-0.5 bg-red-100 hover:bg-red-200 text-red-700 rounded text-[11px] font-semibold">
                            🔴 Suspend
                          </button>
                        )}
                        {entry.status !== 'Pending' && (
                          <button
                            onClick={() => revokeAttendance(entry.vtu)}
                            className="px-2 py-0.5 bg-yellow-100 hover:bg-yellow-200 text-yellow-700 rounded text-[11px] font-semibold">
                            🟢 Revoke
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
