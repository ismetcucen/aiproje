import { useState, useEffect } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { BRANCHES, PROJECT_TYPES } from '../../data/branchCurriculum'
import { 
  getBranchProjectsForStudent, 
  getStudentBranchSubmissions 
} from '../../firebase/schema'
import BranchProjectWizard from './BranchProjectWizard'

export default function StudentBranchProjects() {
  const { user, profile } = useAuth()
  const [projects, setProjects] = useState([])
  const [submissions, setSubmissions] = useState([])
  const [loading, setLoading] = useState(true)

  // Filtreler
  const [selectedBranch, setSelectedBranch] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all') // 'all', 'pending', 'submitted', 'graded'

  // Seçili Proje (Sihirbaz Modalı)
  const [activeWizardProject, setActiveWizardProject] = useState(null)

  useEffect(() => {
    if (user?.uid && profile?.schoolCode) {
      loadProjects()
    }
  }, [user?.uid, profile?.schoolCode])

  async function loadProjects() {
    setLoading(true)
    try {
      const grade = profile.gradeNumber || profile.grade || (profile.className ? profile.className.split('/')[0] : null)
      const section = profile.section || (profile.className ? profile.className.split('/')[1] : null)

      const [projs, subs] = await Promise.all([
        getBranchProjectsForStudent(user.uid, profile.schoolCode, grade, section),
        getStudentBranchSubmissions(user.uid)
      ])

      setProjects(projs)
      setSubmissions(subs)
    } catch (err) {
      console.error('Error loading branch projects:', err)
    } finally {
      setLoading(false)
    }
  }

  function getSubmission(assignmentId) {
    return submissions.find(s => s.assignmentId === assignmentId) || null
  }

  function getStatus(assignmentId) {
    const sub = getSubmission(assignmentId)
    if (!sub) return 'not_started'
    if (sub.score !== undefined && sub.score !== null && sub.score !== '') return 'graded'
    if (sub.status === 'draft') return 'draft'
    return 'submitted'
  }

  // Filtreleme
  const filteredProjects = projects.filter(proj => {
    if (selectedBranch !== 'all' && proj.branch !== selectedBranch) return false
    const status = getStatus(proj.id)
    if (selectedStatus === 'pending' && (status === 'submitted' || status === 'graded')) return false
    if (selectedStatus === 'submitted' && status !== 'submitted') return false
    if (selectedStatus === 'graded' && status !== 'graded') return false
    return true
  })

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      
      {/* ÜST BİLGİ BANNERI (KAZANIM & İSTASYON REHBERİ) */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 rounded-3xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-white/5 transform skew-x-12 pointer-events-none" />
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/20 text-white backdrop-blur-sm border border-white/20">
              🎓 MEB Branş & Kazanım Projeleri
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-400 text-amber-950">
              ⚡ 4 İstasyonlu AI Studio
            </span>
          </div>

          <h1 className="text-2xl md:text-3xl font-black tracking-tight">
            Ders Projeleri & Yapay Zeka Atölyesi
          </h1>
          <p className="text-slate-200 text-xs md:text-sm max-w-2xl leading-relaxed">
            Branş öğretmenlerinin atadığı ders projelerini yapay zekayı bir düşünce ortağı olarak kullanarak tamamla.
            Fikirlerini gazete, çizgi hikaye, araştırma raporu veya broşür formatına dönüştürüp A4 PDF olarak indirebilir ve öğretmenine gönderebilirsin.
          </p>

          {/* 4 İstasyon Akış Çizgisi */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
            <div className="bg-white/10 backdrop-blur-sm p-3 rounded-2xl border border-white/10 text-center">
              <span className="text-xl block mb-1">💡</span>
              <p className="font-bold text-xs">1. İstasyon</p>
              <p className="text-[11px] text-indigo-200">AI Fikir Ortağı</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-3 rounded-2xl border border-white/10 text-center">
              <span className="text-xl block mb-1">✍️</span>
              <p className="font-bold text-xs">2. İstasyon</p>
              <p className="text-[11px] text-indigo-200">İçerik Üretimi</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-3 rounded-2xl border border-white/10 text-center">
              <span className="text-xl block mb-1">🎨</span>
              <p className="font-bold text-xs">3. İstasyon</p>
              <p className="text-[11px] text-indigo-200">Görsel Düzen</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-3 rounded-2xl border border-white/10 text-center">
              <span className="text-xl block mb-1">🚀</span>
              <p className="font-bold text-xs">4. İstasyon</p>
              <p className="text-[11px] text-indigo-200">PDF & Teslim</p>
            </div>
          </div>
        </div>
      </div>

      {/* FİLTRE ÇUBUĞU */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Branş Seçimi */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          <button
            onClick={() => setSelectedBranch('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
              selectedBranch === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Tüm Dersler
          </button>
          {BRANCHES.map(b => (
            <button
              key={b.id}
              onClick={() => setSelectedBranch(b.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                selectedBranch === b.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span>{b.icon}</span>
              <span>{b.name}</span>
            </button>
          ))}
        </div>

        {/* Durum Seçimi */}
        <div className="flex items-center gap-1.5 self-end md:self-auto">
          <button
            onClick={() => setSelectedStatus('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              selectedStatus === 'all' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Tümü ({projects.length})
          </button>
          <button
            onClick={() => setSelectedStatus('pending')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              selectedStatus === 'pending' ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Bekleyenler
          </button>
          <button
            onClick={() => setSelectedStatus('submitted')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              selectedStatus === 'submitted' ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Teslim Edilenler
          </button>
          <button
            onClick={() => setSelectedStatus('graded')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              selectedStatus === 'graded' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Notlananlar
          </button>
        </div>

      </div>

      {/* PROJE KARTLARI LİSTESİ */}
      {loading ? (
        <div className="py-20 text-center text-slate-400">
          <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-sm font-medium">Projeler yükleniyor...</p>
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm space-y-3">
          <span className="text-5xl block mb-2">🎉</span>
          <h3 className="text-lg font-bold text-slate-800">
            {selectedBranch !== 'all' ? 'Bu branşa ait atanmış proje bulunmuyor' : 'Henüz sana atanmış bir proje yok!'}
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Öğretmenin ders kazanımıyla ilgili yeni bir proje atadığında anında bu ekranda görünecektir.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredProjects.map(proj => {
            const sub = getSubmission(proj.id)
            const status = getStatus(proj.id)
            const branch = BRANCHES.find(b => b.id === proj.branch)
            const typeInfo = PROJECT_TYPES[proj.projectType] || PROJECT_TYPES.report

            return (
              <div
                key={proj.id}
                className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
              >
                <div>
                  {/* Üst Rozetler */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="text-lg">{branch?.icon || '📚'}</span>
                      <span className="text-xs font-bold text-slate-700">
                        {proj.branchName || branch?.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${typeInfo.badgeColor}`}>
                        {typeInfo.name}
                      </span>
                    </div>
                  </div>

                  {/* Proje Başlığı */}
                  <h3 className="text-base font-black text-slate-800 leading-snug">
                    {proj.title}
                  </h3>

                  {/* Kazanım Bilgisi */}
                  <div className="mt-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                    <p className="text-xs font-mono font-bold text-indigo-700">
                      🎯 {proj.outcomeCode}
                    </p>
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {proj.outcomeTitle}
                    </p>
                  </div>

                  {/* Öğretmen Notu */}
                  {proj.note && (
                    <p className="text-xs text-amber-800 bg-amber-50 p-2 rounded-xl border border-amber-200 mt-2">
                      📌 <strong>Öğretmen:</strong> {proj.note}
                    </p>
                  )}

                  {/* Not ve Geri Bildirim (varsa) */}
                  {status === 'graded' && sub && (
                    <div className="mt-3 p-3 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-emerald-900 flex items-center gap-1">
                          🏆 Puan: {sub.score} / 100
                        </span>
                        {sub.isShowcase && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400 text-amber-950">
                            🌟 Vitrinde!
                          </span>
                        )}
                      </div>
                      {sub.feedback && (
                        <p className="text-xs text-emerald-800 italic">
                          "{sub.feedback}"
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Alt Kısım: Durum ve Eylem Butonu */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    {status === 'not_started' && (
                      <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                        <span>⏳</span> Başlanmadı
                      </span>
                    )}
                    {status === 'draft' && (
                      <span className="text-xs font-bold text-amber-600 flex items-center gap-1">
                        <span>✏️</span> Taslak Kaydedildi
                      </span>
                    )}
                    {status === 'submitted' && (
                      <span className="text-xs font-bold text-blue-600 flex items-center gap-1">
                        <span>📤</span> Teslim Edildi
                      </span>
                    )}
                    {status === 'graded' && (
                      <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                        <span>✅</span> Değerlendirildi
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => setActiveWizardProject(proj)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 ${
                      status === 'not_started'
                        ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/20'
                        : status === 'draft'
                        ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-600/20'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    <span>
                      {status === 'not_started' ? '🚀 Projeye Başla' : status === 'draft' ? '✍️ Devam Et' : '👀 İncele / PDF'}
                    </span>
                  </button>
                </div>

              </div>
            )
          })}
        </div>
      )}

      {/* SİHİRBAZ MODALI */}
      {activeWizardProject && (
        <BranchProjectWizard
          assignment={activeWizardProject}
          initialSubmission={getSubmission(activeWizardProject.id)}
          onClose={() => setActiveWizardProject(null)}
          onSubmitted={() => {
            loadProjects()
            setActiveWizardProject(null)
          }}
        />
      )}

    </div>
  )
}
