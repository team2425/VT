import React, { createContext, useContext, useState, useCallback } from 'react';
import { Student, INITIAL_STUDENTS } from '@/app/data/students';

export type Tab = 'projects' | 'attendance' | 'alm' | 'dashboard';

export interface AttendanceEntry {
  vtu: string;
  name: string;
  serial: number;
  status: 'Pending' | 'Approved' | 'Suspended';
  joinedAt: string;
}

export interface TpsSubmission {
  student_id: string;
  name: string;
  idea_text: string;
  partner_name: string;
  final_answer: string;
  timestamp: string;
}

export interface JigsawSubmission {
  student_id: string;
  name: string;
  group: string;
  contribution_text: string;
  teaching_summary: string;
  timestamp: string;
}

interface AppContextValue {
  students: Student[];
  activeTab: Tab;
  authenticated: boolean;
  syncStatus: string;
  // Attendance
  attendanceList: AttendanceEntry[];
  entryClosed: boolean;
  scannedVtus: Set<string>;
  // ALM
  tpsSubmissions: TpsSubmission[];
  jigsawSubmissions: JigsawSubmission[];
  // Setters
  setActiveTab: (tab: Tab) => void;
  setAuthenticated: (v: boolean) => void;
  setSyncStatus: (v: string) => void;
  // Student updates
  updateScore: (vtu: string, score: number) => void;
  updateStudentStatus: (vtu: string, status: Student['status']) => void;
  updateStudentTps: (vtu: string) => void;
  updateStudentJigsaw: (vtu: string, group: string) => void;
  // Attendance actions
  scanNextStudent: () => void;
  stopEntry: () => void;
  approveAttendance: (vtu: string) => void;
  suspendAttendance: (vtu: string) => void;
  revokeAttendance: (vtu: string) => void;
  // ALM actions
  submitTps: (submission: Omit<TpsSubmission, 'timestamp'>) => void;
  submitJigsaw: (submission: Omit<JigsawSubmission, 'timestamp'>) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [students, setStudents] = useState<Student[]>(
    JSON.parse(JSON.stringify(INITIAL_STUDENTS))
  );
  const [activeTab, setActiveTab] = useState<Tab>('projects');
  const [authenticated, setAuthenticated] = useState(false);
  const [syncStatus, setSyncStatus] = useState('📡 Connecting...');

  // Attendance state
  const [attendanceList, setAttendanceList] = useState<AttendanceEntry[]>([]);
  const [entryClosed, setEntryClosed] = useState(false);
  const [scannedVtus, setScannedVtus] = useState<Set<string>>(new Set());

  // ALM state
  const [tpsSubmissions, setTpsSubmissions] = useState<TpsSubmission[]>([]);
  const [jigsawSubmissions, setJigsawSubmissions] = useState<JigsawSubmission[]>([]);

  // Student field updates
  const updateScore = useCallback((vtu: string, score: number) => {
    setStudents(prev => prev.map(s => s.vtu === vtu ? { ...s, score } : s));
  }, []);

  const updateStudentStatus = useCallback((vtu: string, status: Student['status']) => {
    setStudents(prev => prev.map(s => s.vtu === vtu ? { ...s, status } : s));
  }, []);

  const updateStudentTps = useCallback((vtu: string) => {
    setStudents(prev => prev.map(s => s.vtu === vtu ? { ...s, tpsParticipated: true } : s));
  }, []);

  const updateStudentJigsaw = useCallback((vtu: string, group: string) => {
    setStudents(prev => prev.map(s => s.vtu === vtu ? { ...s, jigsawGroup: group } : s));
  }, []);

  // Attendance actions
  const scanNextStudent = useCallback(() => {
    if (entryClosed) return;
    const unscanned = students.find(s => !scannedVtus.has(s.vtu));
    if (!unscanned) return;
    const now = new Date().toLocaleTimeString();
    const entry: AttendanceEntry = {
      vtu: unscanned.vtu,
      name: unscanned.name,
      serial: unscanned.serial,
      status: 'Pending',
      joinedAt: now,
    };
    setScannedVtus(prev => new Set([...prev, unscanned.vtu]));
    setAttendanceList(prev => [...prev, entry]);
    updateStudentStatus(unscanned.vtu, 'Pending');
  }, [entryClosed, students, scannedVtus, updateStudentStatus]);

  const stopEntry = useCallback(() => {
    setEntryClosed(true);
  }, []);

  const approveAttendance = useCallback((vtu: string) => {
    setAttendanceList(prev =>
      prev.map(e => e.vtu === vtu ? { ...e, status: 'Approved' } : e)
    );
    updateStudentStatus(vtu, 'Approved');
  }, [updateStudentStatus]);

  const suspendAttendance = useCallback((vtu: string) => {
    setAttendanceList(prev =>
      prev.map(e => e.vtu === vtu ? { ...e, status: 'Suspended' } : e)
    );
    updateStudentStatus(vtu, 'Suspended');
  }, [updateStudentStatus]);

  const revokeAttendance = useCallback((vtu: string) => {
    setAttendanceList(prev =>
      prev.map(e => e.vtu === vtu ? { ...e, status: 'Pending' } : e)
    );
    updateStudentStatus(vtu, 'Pending');
  }, [updateStudentStatus]);

  // ALM actions
  const submitTps = useCallback((sub: Omit<TpsSubmission, 'timestamp'>) => {
    setTpsSubmissions(prev => [...prev, { ...sub, timestamp: new Date().toLocaleString() }]);
    updateStudentTps(sub.student_id);
  }, [updateStudentTps]);

  const submitJigsaw = useCallback((sub: Omit<JigsawSubmission, 'timestamp'>) => {
    setJigsawSubmissions(prev => [...prev, { ...sub, timestamp: new Date().toLocaleString() }]);
    updateStudentJigsaw(sub.student_id, sub.group);
  }, [updateStudentJigsaw]);

  return (
    <AppContext.Provider value={{
      students, activeTab, authenticated, syncStatus,
      attendanceList, entryClosed, scannedVtus,
      tpsSubmissions, jigsawSubmissions,
      setActiveTab, setAuthenticated, setSyncStatus,
      updateScore, updateStudentStatus, updateStudentTps, updateStudentJigsaw,
      scanNextStudent, stopEntry, approveAttendance, suspendAttendance, revokeAttendance,
      submitTps, submitJigsaw,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
