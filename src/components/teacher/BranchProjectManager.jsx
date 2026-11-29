import { useState, useEffect } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { 
  BRANCHES, 
  BRANCH_CURRICULUM, 
  PROJECT_TYPES 
} from '../../data/branchCurriculum'
import { 
  assignBranchProject, 
  getBranchProjectsForTeacher, 
  getBranchSubmissionsForSchool, 
  gradeBranchSubmission, 
  deleteBranchProjectAssignment,
  getClassesBySchool
} from '../../firebase/schema'
import { generateContentWithFallback } from '../../utils/geminiService'
import { collection, query, where, getDocs } from 'firebase/firestore'
import { db } from '../../firebase/config'

export default function BranchProjectManager() {
  const { profile } = useAuth()
  const [activeTab, setActiveTab] = useState('curriculum') // 'curriculum', 'assignments', 'submissions'
  
  // Branş ve Sınıf Seçimi
  const initialBranch = (() => {
    const profBranch = (profile?.branch || '').toLowerCase()
    if (profBranch.includes('fen')) return 'fen'
    if (profBranch.includes('mat')) return 'matematik'
    if (profBranch.includes('türk') || profBranch.includes('turk')) return 'turkce'
    if (profBranch.includes('sosyal') || profBranch.includes('tarih')) return 'sosyal'
    if (profBranch.includes('ing') || profBranch.includes('ingilizce')) return 'ingilizce'
    if (profBranch.includes('din')) return 'din'
    return 'fen'
  })()

  const [selectedBranch, setSelectedBranch] = useState(initialBranch)
  const [selectedGrade, setSelectedGrade] = useState('5')

  // Veriler
  const [classes, setClasses] = useState([])
  const [classStudents, setClassStudents] = useState({})
  const [assignments, setAssignments] = useState([])
  const [submissions, setSubmissions] = useState([])
  const [loading, setLoading] = useState(false)

  // AI ile yeni proje türetme state'i
  const [aiGeneratingFor, setAiGeneratingFor] = useState(null)
  const [customTemplates, setCustomTemplates] = useState({})

  // Atama Modalı State'i
  const [assignModal, setAssignModal] = useState({
    isOpen: false,
    template: null,
    outcome: null,
    selectedClassId: '',
    targetMode: 'ALL', // 'ALL' or 'CUSTOM'
    selectedStudentIds: [],
    note: ''
  })

  // İnceleme & Notlandırma Modalı State'i
  const [reviewModal, setReviewModal] = useState({
    isOpen: false,
    submission: null,
    score: '',
    feedback: '',
    isShowcase: false
  })

  // Sınıfları ve öğrencileri yükle
  useEffect(() => {
    async function loadSchoolData() {
      if (!profile?.schoolCode) return
      try {
        const cls = await getClassesBySchool(profile.schoolCode)
        setClasses(cls)

        // Sınıf öğrencilerini çek
        const [usersSnap, csSnap] = await Promise.all([
          getDocs(query(collection(db, 'users'), where('role', '==', 'student'), where('schoolCode', '==', profile.schoolCode))),
          getDocs(collection(db, 'class_students'))
        ])

        const usersMap = {}
        usersSnap.docs.forEach(d => { usersMap[d.id] = { id: d.id, ...d.data() } })

        const cStudents = {}
        csSnap.docs.forEach(doc => {
          const { classId, userId } = doc.data()
          if (!cStudents[classId]) cStudents[classId] = []
          if (usersMap[userId]) cStudents[classId].push(usersMap[userId])
        })
        setClassStudents(cStudents)
      } catch (err) {
        console.error('Error loading classes:', err)
      }
    }
    loadSchoolData()
  }, [profile?.schoolCode])

  // Atamaları yükle
  const loadAssignments = async () => {
    if (!profile?.schoolCode) return
    setLoading(true)
    try {
      const data = await getBranchProjectsForTeacher(profile.uid, profile.schoolCode)
      setAssignments(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  // Teslimleri yükle
  const loadSubmissions = async () => {
    if (!profile?.schoolCode) return
    setLoading(true)
    try {
      const data = await getBranchSubmissionsForSchool(profile.schoolCode, selectedBranch)
      setSubmissions(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (activeTab === 'assignments') loadAssignments()
    if (activeTab === 'submissions') loadSubmissions()
  }, [activeTab, profile?.schoolCode, selectedBranch])

  // AI ile yeni proje fikri üretme
  async function handleGenerateAiIdeas(outcome) {
    setAiGeneratingFor(outcome.id)
    try {
      const branchObj = BRANCHES.find(b => b.id === selectedBranch)
      const prompt = `Sen ${selectedGrade}. sınıf ${branchObj?.name} dersi MEB müfredatı uzmanısın.
Kazanım Kodu: ${outcome.code}
Kazanım Başlığı: ${outcome.title}
Açıklama: ${outcome.description}

GÖREV:
Bu kazanıma uygun, ortaokul öğrencisinin yapay zeka ile işbirliği yaparak üretebileceği 2 ADET YARATICI PROJE ŞABLONU üret.
Çıktıyı SADECE geçerli bir JSON array formatında ver (başka hiçbir metin veya markdown olmadan):
[
  {
    "id": "ai_gen_${Date.now()}_1",
    "title": "Proje Başlığı",
    "projectType": "comic" (veya "newspaper", "report", "problem_solver", "travel_guide"),
    "description": "Öğrencinin ne yapacağını açıklayan 1-2 cümlelik heyecan verici yönerge.",
    "aiPrompt": "Öğrenciye sokratik rehberlik edecek AI sistem talimatı."
  },
  {
    "id": "ai_gen_${Date.now()}_2",
    "title": "İkinci Proje Başlığı",
    "projectType": "report",
    "description": "Açıklama...",
    "aiPrompt": "AI sistem talimatı..."
  }
]`

      const res = await generateContentWithFallback({
        prompt,
        systemInstruction: 'Sen yaratıcı bir eğitim teknolojisi tasarımcısısın. Sadece saf JSON formatında çıktı üret.'
      })

      let jsonStr = res.text.trim()
      if (jsonStr.startsWith('```json')) jsonStr = jsonStr.replace(/^```json/, '').replace(/```$/, '').trim()
      else if (jsonStr.startsWith('```')) jsonStr = jsonStr.replace(/^```/, '').replace(/```$/, '').trim()

      const parsed = JSON.parse(jsonStr)
      if (Array.isArray(parsed)) {
        setCustomTemplates(prev => ({
          ...prev,
          [outcome.id]: [...(prev[outcome.id] || []), ...parsed]
        }))
        alert('✨ Yapay zeka bu kazanıma özel 2 yeni proje fikri hazırladı!')
      }
    } catch (err) {
      console.error(err)
      alert('Yapay zeka proje fikirleri üretilirken bir sorun oluştu: ' + err.message)
    } finally {
      setAiGeneratingFor(null)
    }
  }

  // Atama modalını aç
  function openAssignModal(template, outcome) {
    const defaultClass = classes.find(c => String(c.grade) === String(selectedGrade))
    setAssignModal({
      isOpen: true,
      template,
      outcome,
      selectedClassId: defaultClass?.id || (classes[0]?.id || ''),
      targetMode: 'ALL',
      selectedStudentIds: [],
      note: ''
    })
  }

  // Projeyi ata
  async function handleConfirmAssign() {
    if (!assignModal.selectedClassId) {
      return alert('Lütfen projeyi atayacağınız sınıfı seçin.')
    }
    const targetClass = classes.find(c => c.id === assignModal.selectedClassId)
    const branchObj = BRANCHES.find(b => b.id === selectedBranch)

    const payload = {
      title: assignModal.template.title,
      branch: selectedBranch,
      branchName: branchObj?.name || 'Branş',
      grade: String(selectedGrade),
      unit: assignModal.outcome.unit || '',
      outcomeCode: assignModal.outcome.code,
      outcomeTitle: assignModal.outcome.title,
      projectType: assignModal.template.projectType,
      description: assignModal.template.description,
      aiPrompt: assignModal.template.aiPrompt || '',
      assignedBy: profile.uid,
      teacherName: profile.fullName || 'Branş Öğretmeni',
      schoolCode: profile.schoolCode,
      targetClassId: assignModal.selectedClassId,
      targetSection: targetClass?.section || 'ALL',
      targetStudentIds: assignModal.targetMode === 'ALL' ? [] : assignModal.selectedStudentIds,
      note: assignModal.note
    }

    try {
      await assignBranchProject(payload)
      setAssignModal({ isOpen: false, template: null, outcome: null, selectedClassId: '', targetMode: 'ALL', selectedStudentIds: [], note: '' })
      alert(`🎉 "${payload.title}" projesi ${targetClass?.grade}/${targetClass?.section} sınıfına başarıyla atandı! Öğrencilerin paneline anında düştü.`)
      if (activeTab === 'assignments') loadAssignments()
    } catch (err) {
      console.error(err)
      alert('Proje atanırken hata oluştu: ' + err.message)
    }
  }

  // Atama sil
  async function handleDeleteAssignment(id) {
    if (!window.confirm('Bu proje atamasını silmek istediğinize emin misiniz?')) return
    try {
      await deleteBranchProjectAssignment(id)
      setAssignments(prev => prev.filter(a => a.id !== id))
      alert('Proje ataması silindi.')
    } catch (err) {
      alert('Hata: ' + err.message)
    }
  }

  // Notlandırma kaydet
  async function handleSaveGrade() {
    if (!reviewModal.submission) return
    try {
      await gradeBranchSubmission(
        reviewModal.submission.id,
        reviewModal.score,
        reviewModal.feedback,
        reviewModal.isShowcase
      )
      setSubmissions(prev => prev.map(s => s.id === reviewModal.submission.id ? {
        ...s,
        score: reviewModal.score !== '' ? Number(reviewModal.score) : null,
        feedback: reviewModal.feedback,
        isShowcase: reviewModal.isShowcase
      } : s))
      setReviewModal({ isOpen: false, submission: null, score: '', feedback: '', isShowcase: false })
      alert('Öğrenci projesi başarıyla notlandırıldı ve geri bildirim kaydedildi!')
    } catch (err) {
      alert('Hata: ' + err.message)
    }
  }

  const currentCurriculum = BRANCH_CURRICULUM[selectedBranch]?.[selectedGrade] || []
  const activeBranchObj = BRANCHES.find(b => b.id === selectedBranch)

  return (
    <div className="max-w-7xl mx-auto pb-16">
      
      {/* BAŞLIK & BİLGİ ALANI */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl mb-8 relative overflow-hidden border border-indigo-900/50">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
                <span>🎯</span> MEB Kazanım Odaklı Yapay Zeka Atölyesi
              </span>
              {profile?.branch && (
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-bold px-3 py-1 rounded-full">
                  Branş: {profile.branch}
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Ders & Kazanım Projeleri Kumandası</h1>
            <p className="text-slate-400 text-sm mt-1 max-w-2xl">
              MEB kazanımını seçin, hazır yapay zeka proje formatını belirleyin ve tek tıkla öğrencilerinize atayın. Aynı sınıfta farklı öğrencilere farklı yaratıcı projeler verebilirsiniz.
            </p>
          </div>

          {/* TABLAR */}
          <div className="flex bg-slate-800/80 p-1.5 rounded-2xl border border-slate-700">
            <button
              onClick={() => setActiveTab('curriculum')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'curriculum' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>📚</span> Proje Kütüphanesi
            </button>
            <button
              onClick={() => setActiveTab('assignments')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'assignments' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>📋</span> Atanan Projeler ({assignments.length})
            </button>
            <button
              onClick={() => setActiveTab('submissions')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'submissions' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>📝</span> Öğrenci Teslimleri ({submissions.length})
            </button>
          </div>
        </div>
      </div>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* 1. SEKME: KAZANIM & PROJE KÜTÜPHANESİ */}
      {/* ───────────────────────────────────────────────────────────── */}
      {activeTab === 'curriculum' && (
        <div className="space-y-6">
          
          {/* BRANŞ VE SINIF SEÇİCİ BAR */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Branş Butonları */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              {BRANCHES.map(b => (
                <button
                  key={b.id}
                  onClick={() => setSelectedBranch(b.id)}
                  className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                    selectedBranch === b.id
                      ? 'bg-slate-900 text-white shadow-md scale-105'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  <span>{b.icon}</span>
                  <span>{b.name}</span>
                </button>
              ))}
            </div>

            {/* Sınıf Seviyesi Butonları */}
            <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl">
              {['5', '6', '7', '8'].map(g => (
                <button
                  key={g}
                  onClick={() => setSelectedGrade(g)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    selectedGrade === g
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {g}. Sınıf
                </button>
              ))}
            </div>
          </div>

          {/* KAZANIM VE PROJE LİSTESİ */}
          <div className="space-y-6">
            {currentCurriculum.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-slate-200">
                <span className="text-4xl block mb-2">{activeBranchObj?.icon}</span>
                <p className="text-slate-600 font-bold">Bu sınıf düzeyi için henüz kayıtlı kazanım bulunmuyor.</p>
              </div>
            ) : (
              currentCurriculum.map((unitGroup, uIdx) => (
                <div key={uIdx} className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
                  
                  {/* Ünite Başlığı */}
                  <div className="border-b border-slate-100 pb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg">
                      {activeBranchObj?.name} · {selectedGrade}. Sınıf
                    </span>
                    <h2 className="text-xl font-black text-slate-800 mt-2">{unitGroup.unit}</h2>
                  </div>

                  {/* Ünitedeki Kazanımlar */}
                  <div className="space-y-8">
                    {unitGroup.outcomes.map(outcome => {
                      const allTemplates = [
                        ...outcome.templates,
                        ...(customTemplates[outcome.id] || [])
                      ]

                      return (
                        <div key={outcome.id} className="bg-slate-50/70 border border-slate-200/80 rounded-2xl p-5 sm:p-6 space-y-4">
                          
                          {/* Kazanım Başlığı ve Kod */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="bg-slate-800 text-white font-mono text-xs font-bold px-2.5 py-0.5 rounded-md">
                                  {outcome.code}
                                </span>
                                <h3 className="font-bold text-slate-800 text-base sm:text-lg">{outcome.title}</h3>
                              </div>
                              <p className="text-slate-500 text-xs sm:text-sm mt-1">{outcome.description}</p>
                            </div>

                            {/* AI ile Yeni Proje İste Butonu */}
                            <button
                              onClick={() => handleGenerateAiIdeas(outcome)}
                              disabled={aiGeneratingFor === outcome.id}
                              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-sm flex items-center justify-center gap-1.5 transition-all flex-shrink-0 disabled:opacity-50"
                            >
                              <span>{aiGeneratingFor === outcome.id ? '⏳' : '✨'}</span>
                              <span>{aiGeneratingFor === outcome.id ? 'Fikir Üretiliyor...' : 'Yapay Zekadan Yeni Proje İste'}</span>
                            </button>
                          </div>

                          {/* Proje Şablonları Kartları */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                            {allTemplates.map(tmpl => {
                              const typeInfo = PROJECT_TYPES[tmpl.projectType] || PROJECT_TYPES.report

                              return (
                                <div key={tmpl.id} className="bg-white border border-slate-200 hover:border-indigo-400 rounded-2xl p-5 shadow-sm transition-all flex flex-col justify-between group">
                                  <div>
                                    <div className="flex items-center justify-between gap-2 mb-2">
                                      <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border flex items-center gap-1 ${typeInfo.badgeColor}`}>
                                        <span>{typeInfo.icon}</span>
                                        <span>{typeInfo.name}</span>
                                      </span>
                                    </div>
                                    <h4 className="font-black text-slate-800 text-base group-hover:text-indigo-600 transition-colors">
                                      {tmpl.title}
                                    </h4>
                                    <p className="text-slate-500 text-xs sm:text-sm mt-1 leading-relaxed">
                                      {tmpl.description}
                                    </p>
                                  </div>

                                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                                    <span className="text-[11px] text-slate-400 font-medium">4 Adımlı AI Atölyesi</span>
                                    <button
                                      onClick={() => openAssignModal(tmpl, { ...outcome, unit: unitGroup.unit })}
                                      className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm flex items-center gap-1.5 transition-all"
                                    >
                                      <span>🚀</span> Projeyi Ata
                                    </button>
                                  </div>
                                </div>
                              )
                            })}
                          </div>

                        </div>
                      )
                    })}
                  </div>

                </div>
              ))
            )}
          </div>

        </div>
      )}

      {/* ───────────────────────────────────────────────────────────── */}
      {/* 2. SEKME: ATANAN PROJELERİM */}
      {/* ───────────────────────────────────────────────────────────── */}
      {activeTab === 'assignments' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
              <span>📋</span> Sınıflara Atadığınız Projeler ({assignments.length})
            </h2>
            <button onClick={loadAssignments} className="text-xs font-bold text-indigo-600 hover:underline">
              Yenile
            </button>
          </div>

          {loading ? (
            <div className="py-16 text-center text-slate-400 font-medium">Yükleniyor...</div>
          ) : assignments.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200">
              <span className="text-4xl block mb-2">📁</span>
              <p className="text-slate-600 font-bold">Henüz atanmış bir proje bulunmuyor.</p>
              <p className="text-slate-400 text-xs mt-1">Proje Kütüphanesinden dilediğiniz kazanımı seçip öğrencilerinize atayabilirsiniz.</p>
            </div>
          ) : (
            assignments.map(assign => (
              <div key={assign.id} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-indigo-300 transition-colors">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2.5 py-0.5 rounded-md">
                      {assign.branchName} · {assign.grade}. Sınıf
                    </span>
                    <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2.5 py-0.5 rounded-md">
                      Hedef: {assign.targetSection ? `${assign.grade}/${assign.targetSection}` : 'Tüm Sınıf'}
                      {assign.targetStudentIds?.length > 0 && ` (${assign.targetStudentIds.length} Öğrenci)`}
                    </span>
                    <span className="text-slate-400 text-xs font-mono">{assign.outcomeCode}</span>
                  </div>
                  <h3 className="font-bold text-slate-800 text-lg">{assign.title}</h3>
                  <p className="text-slate-500 text-xs max-w-2xl">{assign.description}</p>
                </div>

                <div className="flex items-center gap-2 self-end md:self-center">
                  <button
                    onClick={() => {
                      setActiveTab('submissions')
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors flex items-center gap-1.5"
                  >
                    <span>👀</span> Teslimleri Gör
                  </button>
                  <button
                    onClick={() => handleDeleteAssignment(assign.id)}
                    className="w-9 h-9 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 font-bold flex items-center justify-center transition-colors"
                    title="Atamayı Sil"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ───────────────────────────────────────────────────────────── */}
      {/* 3. SEKME: ÖĞRENCİ TESLİMLERİ & NOTLANDIRMA */}
      {/* ───────────────────────────────────────────────────────────── */}
      {activeTab === 'submissions' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
              <span>📝</span> Tamamlanan Öğrenci Projeleri ({submissions.length})
            </h2>
            <button onClick={loadSubmissions} className="text-xs font-bold text-indigo-600 hover:underline">
              Yenile
            </button>
          </div>

          {loading ? (
            <div className="py-16 text-center text-slate-400 font-medium">Yükleniyor...</div>
          ) : submissions.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200">
              <span className="text-4xl block mb-2">📬</span>
              <p className="text-slate-600 font-bold">Henüz teslim edilmiş bir öğrenci projesi bulunmuyor.</p>
              <p className="text-slate-400 text-xs mt-1">Öğrenciler projelerini tamamlayıp teslim ettiklerinde burada listelenecektir.</p>
            </div>
          ) : (
            submissions.map(sub => (
              <div key={sub.id} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-emerald-300 transition-colors">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-md">
                      {sub.studentName} {sub.studentSection ? `(${sub.gradeNumber}/${sub.studentSection})` : ''}
                    </span>
                    <span className="bg-slate-100 text-slate-600 text-xs font-bold px-2.5 py-0.5 rounded-md">
                      {sub.branch}
                    </span>
                    {sub.score !== null && sub.score !== undefined ? (
                      <span className="bg-green-100 text-green-800 text-xs font-bold px-2.5 py-0.5 rounded-md">
                        ⭐ {sub.score} Puan
                      </span>
                    ) : (
                      <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-0.5 rounded-md">
                        ⏳ Not Bekliyor
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-slate-800 text-base sm:text-lg">{sub.projectTitle || sub.content?.title || 'Ders Projesi'}</h3>
                  <p className="text-slate-500 text-xs">{sub.content?.subtitle || 'Öğrenci yapay zeka ile başarıyla tamamladı.'}</p>
                </div>

                <div className="flex items-center gap-2 self-end md:self-center">
                  <button
                    onClick={() => {
                      setReviewModal({
                        isOpen: true,
                        submission: sub,
                        score: sub.score !== null && sub.score !== undefined ? String(sub.score) : '',
                        feedback: sub.feedback || '',
                        isShowcase: !!sub.isShowcase
                      })
                    }}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm flex items-center gap-1.5 transition-all"
                  >
                    <span>🔍</span> İncele & Notlandır
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ───────────────────────────────────────────────────────────── */}
      {/* ATAMA MODALI */}
      {/* ───────────────────────────────────────────────────────────── */}
      {assignModal.isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 space-y-5 animate-fade-in max-h-[90vh] overflow-y-auto custom-scrollbar">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-indigo-600 text-xs font-bold uppercase tracking-wider">Projeyi Sınıfa Ata</span>
                <h3 className="text-xl font-black text-slate-800 mt-0.5">{assignModal.template?.title}</h3>
              </div>
              <button
                onClick={() => setAssignModal({ ...assignModal, isOpen: false })}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </div>

            {/* Sınıf Seçimi */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                Hedef Sınıf / Şube
              </label>
              <select
                value={assignModal.selectedClassId}
                onChange={e => setAssignModal({ ...assignModal, selectedClassId: e.target.value, selectedStudentIds: [] })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {classes
                  .filter(c => String(c.grade) === String(selectedGrade))
                  .map(c => (
                    <option key={c.id} value={c.id}>
                      {c.grade}/{c.section} Şubesi ({classStudents[c.id]?.length || 0} Öğrenci)
                    </option>
                  ))}
              </select>
            </div>

            {/* Kime Atansın? (Tüm Sınıf veya Seçili Öğrenciler) */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2">
                Hedef Öğrenci Grubu
              </label>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <button
                  type="button"
                  onClick={() => setAssignModal({ ...assignModal, targetMode: 'ALL', selectedStudentIds: [] })}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all text-center ${
                    assignModal.targetMode === 'ALL'
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  🌟 Tüm Şubeye Ata
                </button>
                <button
                  type="button"
                  onClick={() => setAssignModal({ ...assignModal, targetMode: 'CUSTOM' })}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all text-center ${
                    assignModal.targetMode === 'CUSTOM'
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  👥 Öğrenci Seçerek Ata
                </button>
              </div>

              {/* Özel Öğrenci Seçimi Checkbox Listesi */}
              {assignModal.targetMode === 'CUSTOM' && (
                <div className="border border-slate-200 rounded-2xl p-3 max-h-48 overflow-y-auto space-y-1.5 custom-scrollbar bg-slate-50">
                  {(classStudents[assignModal.selectedClassId] || []).length === 0 ? (
                    <p className="text-xs text-slate-400 p-2 text-center">Bu şubeye kayıtlı öğrenci bulunamadı.</p>
                  ) : (
                    (classStudents[assignModal.selectedClassId] || []).map(stu => {
                      const isChecked = assignModal.selectedStudentIds.includes(stu.id)
                      return (
                        <label
                          key={stu.id}
                          className={`flex items-center gap-2.5 p-2 rounded-xl text-xs font-medium cursor-pointer transition-colors ${
                            isChecked ? 'bg-indigo-50 text-indigo-900 font-bold' : 'hover:bg-white text-slate-700'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {
                              const ids = [...assignModal.selectedStudentIds]
                              if (ids.includes(stu.id)) {
                                setAssignModal({ ...assignModal, selectedStudentIds: ids.filter(i => i !== stu.id) })
                              } else {
                                ids.push(stu.id)
                                setAssignModal({ ...assignModal, selectedStudentIds: ids })
                              }
                            }}
                            className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                          />
                          <span>{stu.fullName}</span>
                        </label>
                      )
                    })
                  )}
                </div>
              )}
            </div>

            {/* Öğretmen Notu */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                Öğretmen Notu / Yönergesi (İsteğe Bağlı)
              </label>
              <textarea
                value={assignModal.note}
                onChange={e => setAssignModal({ ...assignModal, note: e.target.value })}
                placeholder="Örn: Lab dersinde 3'erli gruplar halinde de çalışabilirsiniz..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none h-16"
              />
            </div>

            {/* Butonlar */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setAssignModal({ ...assignModal, isOpen: false })}
                className="flex-1 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors text-sm"
              >
                Vazgeç
              </button>
              <button
                type="button"
                onClick={handleConfirmAssign}
                className="flex-1 py-3 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/30 text-sm"
              >
                🚀 Projeyi Ata
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ───────────────────────────────────────────────────────────── */}
      {/* İNCELEME & NOTLAMA MODALI */}
      {/* ───────────────────────────────────────────────────────────── */}
      {reviewModal.isOpen && reviewModal.submission && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 space-y-6 animate-fade-in max-h-[90vh] overflow-y-auto custom-scrollbar">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-emerald-600 text-xs font-bold uppercase tracking-wider">Öğrenci Proje İncelemesi</span>
                <h3 className="text-xl font-black text-slate-800 mt-0.5">
                  {reviewModal.submission.projectTitle || reviewModal.submission.content?.title}
                </h3>
                <p className="text-slate-500 text-xs">
                  {reviewModal.submission.studentName} · {reviewModal.submission.branch}
                </p>
              </div>
              <button
                onClick={() => setReviewModal({ ...reviewModal, isOpen: false })}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </div>

            {/* Proje İçeriği */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
              <div className="text-center pb-4 border-b border-slate-200">
                <h4 className="text-xl font-black text-slate-800">{reviewModal.submission.content?.title}</h4>
                <p className="text-slate-500 text-sm italic mt-1">{reviewModal.submission.content?.subtitle}</p>
                <p className="text-xs text-indigo-600 font-bold mt-2">Hazırlayan: {reviewModal.submission.studentName}</p>
              </div>

              {/* Bölümler */}
              <div className="space-y-4">
                {(reviewModal.submission.content?.sections || []).map((sec, sIdx) => (
                  <div key={sIdx} className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm">
                    <h5 className="font-bold text-slate-800 text-sm mb-1">{sec.heading || `Bölüm ${sIdx + 1}`}</h5>
                    <p className="text-slate-700 text-sm whitespace-pre-wrap leading-relaxed">{sec.body}</p>
                  </div>
                ))}
              </div>

              {/* Yapay Zeka Sohbet / Paslaşma Geçmişi */}
              {reviewModal.submission.aiChatLog && reviewModal.submission.aiChatLog.length > 0 && (
                <div className="pt-4 border-t border-slate-200">
                  <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <span>🤖</span> Öğrencinin Yapay Zeka ile Paslaşma Günlüğü
                  </h5>
                  <div className="space-y-2 max-h-48 overflow-y-auto p-3 bg-white rounded-xl border border-slate-200 text-xs">
                    {reviewModal.submission.aiChatLog.map((chat, cIdx) => (
                      <div key={cIdx} className={`p-2 rounded-lg ${chat.role === 'user' ? 'bg-indigo-50 text-indigo-900 font-medium' : 'bg-slate-50 text-slate-700'}`}>
                        <strong>{chat.role === 'user' ? 'Öğrenci:' : 'AI Koç:'}</strong> {chat.text}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Notlandırma ve Geri Bildirim Formu */}
            <div className="space-y-4 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Puan (0 - 100)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={reviewModal.score}
                    onChange={e => setReviewModal({ ...reviewModal, score: e.target.value })}
                    placeholder="Örn: 95"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div className="flex items-center gap-2 pt-6">
                  <label className="flex items-center gap-2 cursor-pointer text-sm font-bold text-slate-700">
                    <input
                      type="checkbox"
                      checked={reviewModal.isShowcase}
                      onChange={e => setReviewModal({ ...reviewModal, isShowcase: e.target.checked })}
                      className="w-5 h-5 text-indigo-600 rounded"
                    />
                    <span>🌟 Okul Dijital Panosunda Sergile</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Öğretmen Geri Bildirimi & Yorumu
                </label>
                <textarea
                  value={reviewModal.feedback}
                  onChange={e => setReviewModal({ ...reviewModal, feedback: e.target.value })}
                  placeholder="Harika bir yaratıcılık sergilemişsin, organel benzetmelerin çok yerinde olmuş!"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none h-20"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => window.print()}
                className="py-3 px-4 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors text-sm flex items-center gap-1.5"
              >
                <span>📥</span> PDF Yazdır
              </button>
              <button
                type="button"
                onClick={handleSaveGrade}
                className="flex-1 py-3 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/30 text-sm"
              >
                💾 Notu ve Yorumu Kaydet
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  )
}
