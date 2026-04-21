import '@/index.css';
import { AppProvider, useApp, Tab } from '@/app/context/AppContext';
import ProjectsTab from '@/app/tabs/ProjectsTab';
import AttendanceTab from '@/app/tabs/AttendanceTab';
import AlmTab from '@/app/tabs/AlmTab';
import DashboardTab from '@/app/tabs/DashboardTab';

const TABS: { id: Tab; label: string }[] = [
  { id: 'projects',    label: '📋 Projects'       },
  { id: 'attendance',  label: '📡 Attendance'      },
  { id: 'alm',         label: '🧠 Active Learning' },
  { id: 'dashboard',   label: '📊 Dashboard'       },
];

function AppShell() {
  const { activeTab, setActiveTab } = useApp();

  return (
    <div className="min-h-screen bg-slate-100 print:bg-white">
      {/* Top nav */}
      <nav className="sticky top-0 z-[100] bg-[#003366] shadow-lg print:hidden">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-1 overflow-x-auto">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-sm font-semibold whitespace-nowrap transition-colors border-b-2 ${
                activeTab === tab.id
                  ? 'text-[#b08d57] border-[#b08d57]'
                  : 'text-slate-300 border-transparent hover:text-white hover:border-slate-500'
              }`}>
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Tab content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'projects'   && <ProjectsTab />}
        {activeTab === 'attendance' && <AttendanceTab />}
        {activeTab === 'alm'        && <AlmTab />}
        {activeTab === 'dashboard'  && <DashboardTab />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
