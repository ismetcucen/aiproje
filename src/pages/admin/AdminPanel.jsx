import { useState, useEffect } from 'react'
import { useAuth } from '../../hooks/useAuth'
import NotificationBell from '../../components/NotificationBell'
import RobotAnnouncer from '../../components/teacher/RobotAnnouncer'
import CodingGames from '../../components/student/CodingGames'
import LessonTools from '../../components/student/LessonTools'
import HighSchoolAILab from '../../components/student/HighSchoolAILab'
import AIEducationTools from '../../components/admin/AIEducationTools'
import UserManager from '../../components/admin/UserManager'
import RoboticProjects from '../../components/admin/RoboticProjects'
import TubitakProjects from '../../components/admin/TubitakProjects'
import CalendarPlanner from '../../components/CalendarPlanner'
import Announcements from '../../components/admin/Announcements'
import ShowcaseGallery from '../../components/ShowcaseGallery'
import LiveChatInbox from '../../components/teacher/LiveChatInbox'
import Stats from '../../components/admin/Stats'
import ClassManager from '../../components/admin/ClassManager'
import CurriculumEditor from '../../components/admin/CurriculumEditor'
import CurriculumAssigner from '../../components/teacher/CurriculumAssigner'
import SubmissionsList from '../../components/teacher/SubmissionsList'
import ClassSettings from '../../components/teacher/ClassSettings'
import ClassDojoBoard from '../../components/teacher/ClassDojoBoard'
import LiveClassControl from '../../components/teacher/LiveClassControl'
import Attendance from '../../components/teacher/Attendance'
import DigitalBoardSettings from '../../components/admin/DigitalBoardSettings'
import AuditLogs from '../../components/admin/AuditLogs'
import AILogs from '../../components/admin/AILogs'
import FocusTracker from '../../components/student/FocusTracker'
import RandomStudentWheel from '../../components/teacher/RandomStudentWheel'
import CountdownTimer from '../../components/teacher/CountdownTimer'
import BlocklyEditor from '../../components/robotics/BlocklyEditor'
import TeknofestAssistant from '../../components/projectAssistant/TeknofestAssistant'
import BranchProjectManager from '../../components/teacher/BranchProjectManager'
import MyProjects from '../../components/student/MyProjects'

const MENU = [
  { id: 'branch_projects', label: 'Ders & Kazanım Projeleri (Maarif AI)', icon: '🎯' },
  { id: 'my_projects', label: 'Öğrenci Projeleri (Arşiv & PDF)', icon: '📁' },
  { id: 'teknofest',  label: 'TEKNOFEST Asistanı', icon: '🚀' },
  { id: 'calendar',   label: 'Ajanda', icon: '📅' },
  { id: 'tools', label: 'Araçlar', icon: '🛠️' },
  { id: 'wheel', label: 'Seçici Çark', icon: '🎡' },
  { id: 'timer', label: 'Geri Sayım', icon: '⏱️' },
  { id: 'settings',   label: 'Ayarlar',      icon: '⚙️' },
  { id: 'live',       label: 'Canlı Sınıf',  icon: '📡' },
  { id: 'announcements', label: 'Duyurular', icon: '📢' },
  { id: 'digital_board', label: 'Dijital Pano', icon: '🖥️' },
  { id: 'audit_logs', label: 'Sistem Kayıtları', icon: '🕵️‍♂️' },
  { id: 'ai_logs', label: 'AI Kayıtları', icon: '🧠' },
  { id: 'aiedu', label: 'Eğitimde YZ', icon: '🏫' },
  { id: 'stats',      label: 'İstatistikler', icon: '📊' },
  { id: 'users',      label: 'Kullanıcılar',  icon: '👥' },
  { id: 'ailab', label: 'Lise AI Lab', icon: '🧠' },
  { id: 'curriculum', label: 'Müfredat İçeriği', icon: '📚' },
  { id: 'assign_curriculum', label: 'Görev Ata', icon: '🚀' },
  { id: 'submissions', label: 'Üretimler', icon: '📝' },
  { id: 'games', label: 'Kodlama Alıştırmaları', icon: '🎮' },
  { id: 'robotic',    label: 'Robotik Projeler', icon: '🦾' },
  { id: 'classes',    label: 'Sınıflar',      icon: '🏫' },
  { id: 'dojo',       label: 'Sınıf Yıldızları', icon: '🌟' },
  { id: 'tubitak',    label: 'Tübitak & Teknofest', icon: '🏆' },
  { id: 'showcase', label: 'Vitrin', icon: '🏆' },
  { id: 'attendance', label: 'Yoklama',      icon: '✅' },
  { id: 'robotics', label: 'ESP32 Robotik', icon: '🤖' },
]

export default function AdminPanel() {
  const { profile, logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 768)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  useEffect(() => {
    const handleResize = () => { if (window.innerWidth >= 768) setIsMobileMenuOpen(false); else setSidebarOpen(false); }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])
  const [active, setActive] = useState('branch_projects')
  const [selectedDraftForEdit, setSelectedDraftForEdit] = useState(null)

  return (
    <div className="h-screen bg-[#f4f7fc] flex overflow-hidden relative w-full">
      <aside className={`bg-[#faf8f5] border-r border-amber-900/10 flex flex-col transition-all duration-300 shadow-2xl relative z-20 overflow-hidden z-50 flex-shrink-0 transition-all duration-300 ${sidebarOpen ? "w-64" : "w-20"} ${isMobileMenuOpen ? "absolute h-full left-0 shadow-2xl" : "hidden md:flex relative h-full"}`}>
        <div className="p-5 border-b border-amber-900/10 flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-red-500/20 border border-red-400/20">
            <img src="/ohep.jpeg" alt="Logo" className="w-6 h-6 object-contain rounded-md" />
          </div>
          {sidebarOpen && (
            <div className="overflow-hidden">
              <p className="text-slate-800 text-sm font-bold tracking-wide leading-tight whitespace-nowrap">ÖHEP AI Studio</p>
              <p className="text-slate-500 text-xs font-medium mt-0.5 whitespace-nowrap">Sistem Yöneticisi</p>
            </div>
          )}
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto custom-scrollbar">
          {MENU.map(item => (
            <button key={item.id} onClick={() => { setActive(item.id); if(window.innerWidth < 768) setIsMobileMenuOpen(false); }}
              title={!sidebarOpen ? item.label : ""}
              className={`w-full flex items-center justify-start px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                active === item.id
                  ? 'bg-white text-indigo-700 border border-slate-200/60 shadow-sm'
                  : 'text-slate-600 hover:text-indigo-700 hover:bg-white/60 border border-transparent'
              }`}>
              <span className={`text-lg flex-shrink-0 transition-transform duration-200 ${active === item.id ? 'scale-110' : 'group-hover:scale-110'}`}>{item.icon}</span>
              {sidebarOpen && <span className="ml-3 truncate">{item.label}</span>}
            </button>
          ))}
        </nav>



        <div className="p-4 border-t border-amber-900/10 bg-amber-900/5 relative z-10">
          <div className="px-2 mb-3">
            <p className="text-slate-800 text-sm font-bold truncate">{profile?.fullName}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">Yetkili Hesap</p>
            </div>
          </div>
          <button onClick={logout}
            title={!sidebarOpen ? "Çıkış Yap" : ""}
            className={`w-full flex items-center ${sidebarOpen ? "justify-start px-3" : "justify-center px-0"} px-3 py-2.5 rounded-xl text-red-500 hover:text-red-700 hover:bg-red-50 text-sm font-medium transition-all group border border-transparent hover:border-red-200`}>
            <span className="text-lg flex-shrink-0 group-hover:scale-110 transition-transform">🚪</span>
            {sidebarOpen && <span className="ml-3">Çıkış Yap</span>}
          </button>
        </div>
      </aside>

      {isMobileMenuOpen && <div className="md:hidden fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40" onClick={() => setIsMobileMenuOpen(false)}></div>}
      <main className="flex-1 flex flex-col overflow-hidden w-full h-full">
        <FocusTracker />
        <header className="bg-white border-b border-slate-200 px-4 md:px-6 py-4 flex items-center justify-between shadow-sm shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => { if(window.innerWidth < 768) setIsMobileMenuOpen(!isMobileMenuOpen); else setSidebarOpen(!sidebarOpen); }} className="p-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-600 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
          <h1 className="text-slate-800 font-semibold text-base md:text-lg truncate">{MENU.find(m => m.id === active)?.label}</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs bg-red-50 text-red-500 border border-red-200 px-2 py-1 rounded-full">Admin Erişimi</span>
            <RobotAnnouncer />
            <NotificationBell />
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-4 md:p-6 custom-scrollbar">
          {active === 'branch_projects' && <BranchProjectManager />}
          {active === 'my_projects' && (
            <MyProjects 
              onOpenProject={(proj) => {
                setSelectedDraftForEdit(proj);
                setActive('teknofest');
              }}
              onNewProject={() => {
                setSelectedDraftForEdit(null);
                setActive('teknofest');
              }}
            />
          )}
          {active === 'teknofest'  && <TeknofestAssistant isTeacher={true} initialDraft={selectedDraftForEdit} />}
          {active === 'stats'      && <Stats />}
          {active === 'classes'    && <ClassManager schoolCode={profile?.schoolCode} />}
          {active === 'curriculum' && <CurriculumEditor />}
          {active === 'assign_curriculum' && <CurriculumAssigner />}
          {active === 'submissions' && <SubmissionsList />}
          {active === 'users'      && <UserManager />}
          {active === 'robotic'    && <RoboticProjects />}
          {active === 'tubitak'    && <TubitakProjects />}
          {active === 'calendar'   && <CalendarPlanner />}
          {active === 'announcements' && <Announcements />}
          {active === 'digital_board' && <DigitalBoardSettings />}
          {active === 'audit_logs' && <AuditLogs />}
          {active === 'ai_logs' && <AILogs />}
          {active === 'qna'           && <LiveChatInbox />}
          {active === 'showcase'      && <ShowcaseGallery />}
          {active === 'attendance' && <Attendance />}
          {active === 'games'       && <CodingGames />}
          {active === 'tools'       && <LessonTools />}
          {active === 'ailab'       && <HighSchoolAILab />}
          {active === 'aiedu'       && <AIEducationTools />}
          {active === 'settings'   && <ClassSettings />}
          {active === 'live'       && <LiveClassControl />}
          {active === 'dojo'       && <ClassDojoBoard />}
          {active === 'wheel'       && <RandomStudentWheel />}
          {active === 'timer'       && <CountdownTimer />}
          {active === 'robotics'    && <BlocklyEditor />}
        </div>
      </main>
    </div>
  )
}
