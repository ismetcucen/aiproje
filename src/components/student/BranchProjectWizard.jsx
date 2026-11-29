import { useState, useEffect, useRef } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { PROJECT_TYPES, BRANCHES } from '../../data/branchCurriculum'
import { submitBranchProject } from '../../firebase/schema'
import { generateContentWithFallback } from '../../utils/geminiService'

export default function BranchProjectWizard({ assignment, initialSubmission, onClose, onSubmitted }) {
  const { user, profile } = useAuth()
  const [currentStep, setCurrentStep] = useState(1) // 1: Fikir & Chat, 2: İçerik, 3: Tasarım & Önizleme, 4: Teslim & PDF
  const [saving, setSaving] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)

  // Proje Türü Bilgisi
  const projectTypeInfo = PROJECT_TYPES[assignment.projectType] || PROJECT_TYPES.report
  const branchObj = BRANCHES.find(b => b.id === assignment.branch)

  // 1. İstasyon: Sohbet State'i
  const [chatMessages, setChatMessages] = useState(() => {
    if (initialSubmission?.aiChatLog && initialSubmission.aiChatLog.length > 0) {
      return initialSubmission.aiChatLog
    }
    return [
      {
        role: 'model',
        text: `Merhaba ${profile?.fullName?.split(' ')[0] || 'Genç Kâşif'}! 👋 Ben senin bu projedeki Yapay Zeka Düşünce Ortağınım.\n\nBugün seninle **${assignment.branchName || 'Ders'}** dersinde **"${assignment.outcomeTitle}"** kazanımı doğrultusunda harika bir **"${assignment.title}"** projesi üreteceğiz!\n\nProjeye başlamadan önce aklında nasıl bir fikir var? Kahramanlar kim olsun ya da nasıl bir olay örgüsü kuralım? İstersen aşağıdaki hızlı sorulardan birine tıklayabilirsin.`
      }
    ]
  })
  const [userInput, setUserInput] = useState('')
  const [isAiTyping, setIsAiTyping] = useState(false)
  const chatBottomRef = useRef(null)

  // 2. & 3. İstasyon: Proje İçeriği
  const [projectContent, setProjectContent] = useState(() => {
    if (initialSubmission?.content) {
      return initialSubmission.content
    }
    // Varsayılan taslak yapısı
    if (assignment.projectType === 'comic') {
      return {
        title: assignment.title,
        subtitle: `${assignment.branchName} Dersi Resimli Hikayesi`,
        theme: 'blue',
        sections: [
          { heading: '1. Sahne: Başlangıç ve Merak', body: 'Karakterimiz laboratuvarda garip bir keşif yapar...', caption: 'Karakter: "Burada neler oluyor böyle?"' },
          { heading: '2. Sahne: Olayın Gelişimi ve Sorun', body: 'Deney esnasında beklenmedik bir durum gerçekleşir...', caption: 'Karakter: "Bunu çözmek için bilimi kullanmalıyız!"' },
          { heading: '3. Sahne: Bilimsel Çözüm ve Büyük Keşif', body: 'Öğrendiğimiz kural sayesinde problem çözülür...', caption: 'Karakter: "İşte şimdi her şey netleşti!"' },
          { heading: '4. Sahne: Sonuç ve Kazanım Özeti', body: 'Kahramanlarımız öğrendikleri bilgiyi herkesle paylaşır.', caption: 'Karakter: "Bilim her zaman yol gösterir!"' }
        ]
      }
    } else if (assignment.projectType === 'newspaper') {
      return {
        title: assignment.title,
        subtitle: 'BİLİM VE GELECEK GAZETESİ - ÖZEL BASKI',
        theme: 'amber',
        sections: [
          { heading: 'Manşet Haberi: Yüzyılın Keşfi', body: 'Bugün bilim dünyasını sarsan büyük bir gelişme yaşandı...' },
          { heading: 'Uzman Röportajı', body: 'Muhabirimiz konunun uzmanı ile görüştü: "Bu kazanım insanlık için büyük bir dönüm noktası..."' },
          { heading: 'Biliyor Muydunuz? (İlginç Bilgiler Köşesi)', body: 'Bu konu ile ilgili en şaşırtıcı 3 gerçek...' },
          { heading: 'Geleceğe Dair Öngörüler', body: 'Gelecekte bu bilginin hayatımızı nasıl değiştireceği tartışılıyor.' }
        ]
      }
    } else if (assignment.projectType === 'problem_solver') {
      return {
        title: assignment.title,
        subtitle: 'Yenilikçi Çözüm ve Girişim Dosyası',
        theme: 'purple',
        sections: [
          { heading: '1. Belirlenen Problem ve Gözlemler', body: 'Çevremizde veya okulumuzda fark ettiğimiz temel sorun...' },
          { heading: '2. Problemin Nedenleri ve Analizi', body: 'Bu sorunun altında yatan etkenler ve etkilediği kitle...' },
          { heading: '3. Yapay Zeka Destekli Çözüm Önerimiz', body: 'Geliştirdiğimiz özgün fikir, algoritma veya yöntem...' },
          { heading: '4. Uygulama Adımları ve Beklenen Fayda', body: 'Bu çözüm hayata geçtiğinde elde edilecek somut kazanımlar...' }
        ]
      }
    } else if (assignment.projectType === 'travel_guide') {
      return {
        title: assignment.title,
        subtitle: 'Kâşifin Seyahat Rehberi ve Haritası',
        theme: 'rose',
        sections: [
          { heading: 'Rota ve Keşif Bölgesi', body: 'Hedeflenen zaman veya mekânın coğrafi/tarihsel konumu...' },
          { heading: 'Mutlaka Görülmesi Gereken Duraklar', body: 'Bu bölgede karşılaşacağımız en önemli 3 özellik veya yapı...' },
          { heading: 'Gezginlere Hayati Tavsiyeler', body: 'Oraya giderken yanınıza almanız gerekenler ve dikkat edilecek kurallar...' },
          { heading: 'Kültürel ve Bilimsel Miras', body: 'Bu gezinin bize öğrettiği en temel hayat dersi...' }
        ]
      }
    } else {
      // report (default)
      return {
        title: assignment.title,
        subtitle: `${assignment.outcomeCode} Araştırma ve Gözlem Raporu`,
        theme: 'emerald',
        sections: [
          { heading: '1. Araştırma Sorusu ve Amaç', body: 'Bu çalışmada neyi test etmek veya öğrenmek istiyoruz?' },
          { heading: '2. Hipotez (Ön Tahmin)', body: 'Olay gerçekleşmeden önceki tahminimiz ve bilimsel dayanağımız...' },
          { heading: '3. Bulgular ve Veri Analizi', body: 'Gözlemlenen olaylar, elde edilen veriler ve deney sonuçları...' },
          { heading: '4. Sonuç ve Kazanım Çıkarımı', body: 'Elde edilen sonuçlar hipotezimizi doğruladı mı? Ne öğrendik?' }
        ]
      }
    }
  })

  // Bölüm ekleme/çıkarma
  function handleAddSection() {
    setProjectContent(prev => ({
      ...prev,
      sections: [...prev.sections, { heading: `Yeni Bölüm ${prev.sections.length + 1}`, body: '' }]
    }))
  }

  function handleRemoveSection(index) {
    if (projectContent.sections.length <= 1) return
    setProjectContent(prev => ({
      ...prev,
      sections: prev.sections.filter((_, i) => i !== index)
    }))
  }

  function handleSectionChange(index, field, value) {
    setProjectContent(prev => {
      const next = [...prev.sections]
      next[index] = { ...next[index], [field]: value }
      return { ...prev, sections: next }
    })
  }

  // Scroll to bottom of chat
  useEffect(() => {
    if (currentStep === 1) {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [chatMessages, currentStep])

  // AI Chat Mesaj Gönderimi
  async function handleSendChatMessage(textToSend) {
    const text = (textToSend || userInput).trim()
    if (!text || isAiTyping) return

    const newMessages = [...chatMessages, { role: 'user', text }]
    setChatMessages(newMessages)
    setUserInput('')
    setIsAiTyping(true)

    try {
      const systemInstruction = `Sen Türkiye MEB müfredatına tam hakim, öğrenci dostu, heyecan verici ve Sokratik yöntem uygulayan bir yapay zeka eğitim asistanısın.
Öğrenci Adı: ${profile?.fullName || 'Öğrenci'}
Ders: ${assignment.branchName} (${assignment.grade}. Sınıf)
Kazanım Kodu & Adı: ${assignment.outcomeCode} - ${assignment.outcomeTitle}
Kazanım Açıklaması: ${assignment.description || ''}
Proje Formatı: ${projectTypeInfo.name} (${assignment.title})
Öğretmen Özel Notu: ${assignment.note || 'Yok'}

KURALLAR:
1. Öğrencinin yerine ödevi YAPMA! Ona düşündürücü sorular sor.
2. Öğrencinin fikirlerini MEB kazanımındaki bilimsel veya akademik kavramlarla harmanlamasına yardımcı ol.
3. Samimi, enerjik, ortaokul seviyesine uygun teşvik edici bir ton kullan (emojiler ekle).
4. Yanıtlarını 2-3 kısa paragraf veya madde imi ile sınırla, öğrenciyi sıkma.
5. Öğrenci içerik aşamasına geçmek istediğinde onu cesaretlendir ve fikirlerini özetle.`

      const historyFormatted = newMessages.map(m => `${m.role === 'user' ? 'Öğrenci' : 'Yapay Zeka Koçu'}: ${m.text}`).join('\n\n')
      const prompt = `İşte sohbet geçmişi:\n${historyFormatted}\n\nLütfen öğrencinin son mesajına uygun Sokratik koçluk cevabını üret.`

      const response = await generateContentWithFallback({
        prompt,
        systemInstruction
      })

      if (response && response.text) {
        setChatMessages(prev => [...prev, { role: 'model', text: response.text }])
      }
    } catch (err) {
      console.error(err)
      setChatMessages(prev => [
        ...prev,
        { role: 'model', text: 'Bağlantı esnasında ufak bir aksaklık oldu ama sorun değil! Fikrini düşünmeye devam et, tekrar deneyebilirsin.' }
      ])
    } finally {
      setIsAiTyping(false)
    }
  }

  // AI ile İçerik Taslağı Üretme / Zenginleştirme
  const [aiDrafting, setAiDrafting] = useState(false)
  async function handleAiDraftContent() {
    setAiDrafting(true)
    try {
      const chatSummary = chatMessages.slice(-6).map(m => `${m.role}: ${m.text}`).join('\n')
      const prompt = `Sen ${assignment.grade}. sınıf ${assignment.branchName} dersi için bir içerik düzenleyicisin.
Kazanım: ${assignment.outcomeCode} - ${assignment.outcomeTitle}
Proje Türü: ${projectTypeInfo.name}
Proje Başlığı: ${assignment.title}

Öğrenci ile yapılan beyin fırtınası özeti:
${chatSummary}

GÖREV:
Bu projeye uygun, ortaokul öğrencisinin dilinden yazılmış, yaratıcı bir taslak oluştur.
SADECE geçerli bir JSON formatında çıktı ver (markdown kod bloğu veya başka metin ekleme):
{
  "title": "${projectContent.title || assignment.title}",
  "subtitle": "Kısa ve ilgi çekici alt başlık",
  "sections": [
    { "heading": "Bölüm Başlığı", "body": "İçerik metni (2-3 cümle)..." },
    { "heading": "İkinci Bölüm", "body": "İçerik metni..." },
    { "heading": "Üçüncü Bölüm", "body": "İçerik metni..." },
    { "heading": "Dördüncü Bölüm", "body": "İçerik metni..." }
  ]
}`

      const res = await generateContentWithFallback({
        prompt,
        systemInstruction: 'Sadece geçerli bir JSON döndür. Başka hiçbir açıklama yapma.'
      })

      let jsonStr = res.text.trim()
      if (jsonStr.startsWith('```json')) jsonStr = jsonStr.replace(/^```json/, '').replace(/```$/, '').trim()
      else if (jsonStr.startsWith('```')) jsonStr = jsonStr.replace(/^```/, '').replace(/```$/, '').trim()

      const parsed = JSON.parse(jsonStr)
      if (parsed.sections && Array.isArray(parsed.sections)) {
        setProjectContent(prev => ({
          ...prev,
          title: parsed.title || prev.title,
          subtitle: parsed.subtitle || prev.subtitle,
          sections: parsed.sections
        }))
        alert('✨ Yapay zeka sohbetinizdeki fikirleri derleyip harika bir taslak hazırladı! İstediğin gibi düzenleyebilirsin.')
      }
    } catch (err) {
      console.error(err)
      alert('Taslak oluşturulurken bir hata oluştu: ' + err.message)
    } finally {
      setAiDrafting(false)
    }
  }

  // Bölümü AI ile Geliştirme
  const [improvingIdx, setImprovingIdx] = useState(null)
  async function handleImproveSection(index) {
    const sec = projectContent.sections[index]
    if (!sec || !sec.body) {
      return alert('Lütfen önce bu bölüme bir miktar metin yazın.')
    }
    setImprovingIdx(index)
    try {
      const prompt = `Sen ${assignment.grade}. sınıf ${assignment.branchName} öğretmenisin.
Kazanım: ${assignment.outcomeCode} - ${assignment.outcomeTitle}
Bölüm Başlığı: ${sec.heading}
Öğrencinin Yazdığı Metin: "${sec.body}"

GÖREV:
Bu metni ortaokul öğrencisinin özgün dilini bozmadan, MEB kazanımına uygun terimler ve yaratıcı betimlemeler ekleyerek geliştir.
Yanıt olarak SADECE geliştirilmiş metni ver, başka hiçbir selamlama veya açıklama yazma.`

      const res = await generateContentWithFallback({
        prompt,
        systemInstruction: 'Sadece öğrencinin geliştirdiğin metnini yaz.'
      })

      if (res && res.text) {
        handleSectionChange(index, 'body', res.text.trim())
      }
    } catch (err) {
      console.error(err)
      alert('Geliştirme yapılırken hata oluştu.')
    } finally {
      setImprovingIdx(null)
    }
  }

  // Projeyi Kaydet / Teslim Et
  async function handleSaveSubmission(status = 'submitted') {
    setSaving(true)
    setSaveSuccess(false)
    try {
      const submissionData = {
        assignmentId: assignment.id,
        studentId: user.uid,
        studentName: profile?.fullName || 'Öğrenci',
        studentUsername: profile?.username || '',
        schoolCode: profile?.schoolCode || 'OHEP',
        branch: assignment.branch,
        branchName: assignment.branchName || branchObj?.name || 'Branş',
        grade: String(assignment.grade),
        targetSection: assignment.targetSection || profile?.section || '',
        projectTitle: assignment.title,
        projectType: assignment.projectType,
        outcomeCode: assignment.outcomeCode,
        outcomeTitle: assignment.outcomeTitle,
        content: projectContent,
        aiChatLog: chatMessages,
        status: status, // 'draft' veya 'submitted'
        submittedAt: new Date().toISOString()
      }

      await submitBranchProject(submissionData)
      setSaveSuccess(true)
      if (onSubmitted) onSubmitted()
      if (status === 'submitted') {
        alert('🎉 Harika iş çıkardın! Projen başarıyla branş öğretmenine teslim edildi.')
      } else {
        alert('💾 Taslağın kaydedildi! Dilediğin zaman kaldığın yerden devam edebilirsin.')
      }
    } catch (err) {
      console.error(err)
      alert('Kaydedilirken hata oluştu: ' + err.message)
    } finally {
      setSaving(false)
    }
  }

  // Renk Temaları
  const THEMES = [
    { id: 'blue', name: 'ÖHEP Mavisi', border: 'border-blue-500', headerBg: 'bg-blue-600', text: 'text-blue-700', bgLight: 'bg-blue-50/50' },
    { id: 'emerald', name: 'Zümrüt Bilim', border: 'border-emerald-500', headerBg: 'bg-emerald-600', text: 'text-emerald-700', bgLight: 'bg-emerald-50/50' },
    { id: 'amber', name: 'Güneş Sarısı', border: 'border-amber-500', headerBg: 'bg-amber-500', text: 'text-amber-800', bgLight: 'bg-amber-50/50' },
    { id: 'purple', name: 'Galaksi Moru', border: 'border-purple-500', headerBg: 'bg-purple-600', text: 'text-purple-700', bgLight: 'bg-purple-50/50' },
    { id: 'rose', name: 'Tarih & Keşif', border: 'border-rose-500', headerBg: 'bg-rose-600', text: 'text-rose-700', bgLight: 'bg-rose-50/50' }
  ]
  const currentThemeObj = THEMES.find(t => t.id === projectContent.theme) || THEMES[0]

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-md flex items-center justify-center p-2 md:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-5xl h-[95vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-slate-200">
        
        {/* ÜST BAŞLIK VE İSTASYON ÇUBUĞU */}
        <header className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 flex-shrink-0">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-500/30 text-indigo-200 border border-indigo-400/30">
                {assignment.branchName} · {assignment.grade}. Sınıf
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/10 text-slate-200">
                {projectTypeInfo.icon} {projectTypeInfo.name}
              </span>
            </div>
            <h2 className="text-lg md:text-xl font-black truncate max-w-xl text-white">
              {assignment.title}
            </h2>
            <p className="text-xs text-indigo-300 truncate">
              🎯 Kazanım: {assignment.outcomeCode} - {assignment.outcomeTitle}
            </p>
          </div>

          {/* İstasyon Adım Düğmeleri */}
          <div className="flex items-center bg-white/10 p-1 rounded-2xl border border-white/10 self-center md:self-auto">
            <button
              onClick={() => setCurrentStep(1)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                currentStep === 1 ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-300 hover:text-white'
              }`}
            >
              <span>💡</span> 1. Fikir & AI
            </button>
            <button
              onClick={() => setCurrentStep(2)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                currentStep === 2 ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-300 hover:text-white'
              }`}
            >
              <span>✍️</span> 2. İçerik
            </button>
            <button
              onClick={() => setCurrentStep(3)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                currentStep === 3 ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-300 hover:text-white'
              }`}
            >
              <span>🎨</span> 3. Tasarım
            </button>
            <button
              onClick={() => setCurrentStep(4)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                currentStep === 4 ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-300 hover:text-white'
              }`}
            >
              <span>🚀</span> 4. Teslim & PDF
            </button>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center font-bold transition-colors self-end md:self-auto"
            title="Kapat"
          >
            ✕
          </button>
        </header>

        {/* ORTA GÖVDE: ADIMLARA GÖRE İÇERİK */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-slate-50">
          
          {/* ======================================================== */}
          {/* 1. İSTASYON: FİKİR & SOKRATİK AI DÜŞÜNCE ORTAĞI */}
          {/* ======================================================== */}
          {currentStep === 1 && (
            <div className="max-w-4xl mx-auto h-full flex flex-col gap-4">
              {/* Kazanım Bilgi Kartı */}
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-4 border border-indigo-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 shadow-sm">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xl">🎯</span>
                    <span className="font-bold text-sm text-indigo-950">Hedef MEB Kazanımı:</span>
                    <span className="text-xs font-mono font-bold bg-indigo-200/60 text-indigo-900 px-2 py-0.5 rounded">
                      {assignment.outcomeCode}
                    </span>
                  </div>
                  <p className="text-xs text-indigo-800 font-medium">
                    {assignment.outcomeTitle}
                  </p>
                  {assignment.note && (
                    <p className="text-xs text-amber-800 mt-1.5 bg-amber-100/70 p-2 rounded-lg border border-amber-200">
                      📌 <strong>Öğretmenin Notu:</strong> {assignment.note}
                    </p>
                  )}
                </div>

                <button
                  onClick={() => setCurrentStep(2)}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-600/20 flex items-center gap-2 transition-all flex-shrink-0 self-stretch md:self-auto justify-center"
                >
                  <span>İçeriği Tasarla</span>
                  <span>➡️</span>
                </button>
              </div>

              {/* Sohbet Kutusu */}
              <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden min-h-[420px]">
                {/* Sohbet Akışı */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {chatMessages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {msg.role !== 'user' && (
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center flex-shrink-0 text-sm shadow">
                          🤖
                        </div>
                      )}
                      <div
                        className={`max-w-xl p-3.5 rounded-2xl text-xs md:text-sm leading-relaxed whitespace-pre-wrap ${
                          msg.role === 'user'
                            ? 'bg-indigo-600 text-white rounded-tr-none shadow-md'
                            : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200/80 shadow-sm'
                        }`}
                      >
                        {msg.text}
                      </div>
                      {msg.role === 'user' && (
                        <div className="w-8 h-8 rounded-xl bg-slate-800 text-white flex items-center justify-center flex-shrink-0 text-xs font-bold shadow">
                          {profile?.fullName ? profile.fullName.charAt(0) : 'Ö'}
                        </div>
                      )}
                    </div>
                  ))}

                  {isAiTyping && (
                    <div className="flex gap-3 justify-start items-center text-slate-400 text-xs italic p-2">
                      <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center animate-spin">
                        ⚙️
                      </div>
                      <span>Yapay Zeka düşünüyor ve yanıt hazırlıyor...</span>
                    </div>
                  )}
                  <div ref={chatBottomRef} />
                </div>

                {/* Hızlı Öneri Çipleri */}
                <div className="px-4 py-2 bg-slate-50 border-t border-slate-100 flex flex-wrap gap-1.5 overflow-x-auto">
                  <span className="text-[11px] font-bold text-slate-400 self-center mr-1">Hızlı Sor:</span>
                  <button
                    onClick={() => handleSendChatMessage('Bana bu kazanımla ilgili 3 harika ve yaratıcı proje fikri verir misin?')}
                    className="px-2.5 py-1 rounded-lg bg-white hover:bg-indigo-50 border border-slate-200 text-indigo-700 text-xs font-medium transition-all"
                  >
                    💡 3 Yaratıcı Fikir Öner
                  </button>
                  <button
                    onClick={() => handleSendChatMessage('Bu konuda hikaye veya projeme ekleyebileceğim en ilginç bilgi nedir?')}
                    className="px-2.5 py-1 rounded-lg bg-white hover:bg-indigo-50 border border-slate-200 text-indigo-700 text-xs font-medium transition-all"
                  >
                    🔍 Şaşırtıcı Bilimsel Bilgi
                  </button>
                  <button
                    onClick={() => handleSendChatMessage('Projem için dikkat çekici bir başlık ve karakterler önerir misin?')}
                    className="px-2.5 py-1 rounded-lg bg-white hover:bg-indigo-50 border border-slate-200 text-indigo-700 text-xs font-medium transition-all"
                  >
                    🎭 Başlık ve Karakterler
                  </button>
                </div>

                {/* Mesaj Giriş Alanı */}
                <div className="p-3 bg-white border-t border-slate-200 flex gap-2">
                  <input
                    type="text"
                    value={userInput}
                    onChange={e => setUserInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSendChatMessage()}
                    placeholder="Fikrini buraya yaz veya yapay zekaya bir soru sor..."
                    className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    onClick={() => handleSendChatMessage()}
                    disabled={!userInput.trim() || isAiTyping}
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs md:text-sm font-bold transition-all shadow-md flex items-center gap-1.5"
                  >
                    <span>Gönder</span>
                    <span>📤</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* 2. İSTASYON: İÇERİK ÜRETİMİ & YAZMA */}
          {/* ======================================================== */}
          {currentStep === 2 && (
            <div className="max-w-4xl mx-auto space-y-6">
              
              {/* Üst Yardımcı Banner */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-black text-slate-800 flex items-center gap-2">
                    <span>✍️</span> Proje Bölümlerini Düzenle
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    1. İstasyonda tartıştığın fikirleri burada bölümlere dök. İstersen yapay zekadan taslağı otomatik oluşturmasını isteyebilirsin.
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={handleAiDraftContent}
                    disabled={aiDrafting}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs font-bold shadow-md shadow-purple-600/20 flex items-center gap-1.5 transition-all"
                  >
                    <span>✨</span>
                    <span>{aiDrafting ? 'Taslak Hazırlanıyor...' : 'AI ile Taslak Üret'}</span>
                  </button>
                  <button
                    onClick={() => setCurrentStep(3)}
                    className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-600/20 flex items-center gap-1.5 transition-all"
                  >
                    <span>Tasarım Önizleme</span>
                    <span>➡️</span>
                  </button>
                </div>
              </div>

              {/* Başlık ve Alt Başlık */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Proje Başlığı
                  </label>
                  <input
                    type="text"
                    value={projectContent.title}
                    onChange={e => setProjectContent({ ...projectContent, title: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="Örn: Güneş Kâşifleri Bilim Bülteni"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Alt Başlık / Slogan
                  </label>
                  <input
                    type="text"
                    value={projectContent.subtitle}
                    onChange={e => setProjectContent({ ...projectContent, subtitle: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl border border-slate-200 text-xs text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="Örn: 5/A Sınıfı Fen Bilimleri Özel Araştırması"
                  />
                </div>
              </div>

              {/* Bölümler Listesi */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
                    Bölümler ({projectContent.sections.length})
                  </h4>
                  <button
                    onClick={handleAddSection}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1 transition-colors"
                  >
                    <span>➕</span> Yeni Bölüm Ekle
                  </button>
                </div>

                {projectContent.sections.map((sec, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3 relative group">
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={sec.heading}
                        onChange={e => handleSectionChange(idx, 'heading', e.target.value)}
                        className="font-bold text-sm text-slate-800 px-2 py-1 rounded border border-transparent hover:border-slate-200 focus:border-indigo-500 focus:outline-none w-2/3"
                        placeholder="Bölüm Başlığı"
                      />
                      
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleImproveSection(idx)}
                          disabled={improvingIdx === idx}
                          className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold flex items-center gap-1 transition-colors"
                          title="Yapay zekanın bu metni geliştirmesini sağla"
                        >
                          <span>{improvingIdx === idx ? '⏳' : '🤖'}</span>
                          <span>{improvingIdx === idx ? 'Geliştiriliyor...' : 'AI ile Geliştir'}</span>
                        </button>

                        {projectContent.sections.length > 1 && (
                          <button
                            onClick={() => handleRemoveSection(idx)}
                            className="p-1 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                            title="Bölümü Sil"
                          >
                            🗑️
                          </button>
                        )}
                      </div>
                    </div>

                    <textarea
                      value={sec.body}
                      onChange={e => handleSectionChange(idx, 'body', e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs md:text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-y leading-relaxed"
                      placeholder="Bu bölümün detaylarını, diyaloglarını veya bulgularını yazın..."
                    />

                    {assignment.projectType === 'comic' && (
                      <input
                        type="text"
                        value={sec.caption || ''}
                        onChange={e => handleSectionChange(idx, 'caption', e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg bg-amber-50/70 border border-amber-200 text-xs text-amber-900 focus:outline-none"
                        placeholder="💭 Karakter Konuşma Balonu veya Sahne Notu..."
                      />
                    )}
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* ======================================================== */}
          {/* 3. İSTASYON: TASARIM & GÖRSEL ŞABLON (ÖNİZLEME) */}
          {/* ======================================================== */}
          {currentStep === 3 && (
            <div className="max-w-4xl mx-auto space-y-6">
              
              {/* Tema Seçici ve Kontroller */}
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">Renk Teması:</span>
                  <div className="flex items-center gap-2">
                    {THEMES.map(theme => (
                      <button
                        key={theme.id}
                        onClick={() => setProjectContent({ ...projectContent, theme: theme.id })}
                        className={`w-7 h-7 rounded-full ${theme.headerBg} flex items-center justify-center text-white text-xs font-bold transition-transform ${
                          projectContent.theme === theme.id ? 'ring-4 ring-indigo-200 scale-110' : 'opacity-70 hover:opacity-100'
                        }`}
                        title={theme.name}
                      >
                        {projectContent.theme === theme.id ? '✓' : ''}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                  >
                    ⬅️ Metinleri Düzenle
                  </button>
                  <button
                    onClick={() => setCurrentStep(4)}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-600/20 flex items-center gap-1.5 transition-all"
                  >
                    <span>Teslim Et & Yazdır</span>
                    <span>➡️</span>
                  </button>
                </div>
              </div>

              {/* CANLI YAYIN TASARIMI (A4 BENZERİ ÖNİZLEME KARTI) */}
              <div className={`bg-white rounded-3xl p-6 md:p-8 border-2 ${currentThemeObj.border} shadow-xl space-y-6`}>
                
                {/* Antet / Gazete & Rapor Başlığı */}
                <div className={`p-6 rounded-2xl ${currentThemeObj.headerBg} text-white shadow-lg`}>
                  <div className="flex items-center justify-between text-xs opacity-90 border-b border-white/20 pb-2 mb-3">
                    <span className="font-bold tracking-wider uppercase">ÖHEP OKULLARI · YAPAY ZEKA DERS PROJESİ</span>
                    <span>{new Date().toLocaleDateString('tr-TR')}</span>
                  </div>
                  <h1 className="text-2xl md:text-3xl font-black tracking-tight text-center">
                    {projectContent.title}
                  </h1>
                  <p className="text-center text-xs md:text-sm opacity-90 italic mt-1">
                    {projectContent.subtitle}
                  </p>
                  <div className="mt-4 pt-3 border-t border-white/20 flex flex-wrap items-center justify-between text-xs font-medium">
                    <span>👤 <strong>Hazırlayan:</strong> {profile?.fullName || 'Öğrenci'} {profile?.section ? `(${profile.gradeNumber || assignment.grade}/${profile.section})` : ''}</span>
                    <span>📚 <strong>Ders:</strong> {assignment.branchName}</span>
                    <span>🎯 <strong>Kazanım:</strong> {assignment.outcomeCode}</span>
                  </div>
                </div>

                {/* PROJE TÜRÜNE ÖZEL İÇERİK DÜZENİ */}

                {/* 1) ÇİZGİ ROMAN DÜZENİ */}
                {assignment.projectType === 'comic' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {projectContent.sections.map((sec, idx) => (
                      <div key={idx} className="bg-amber-50/40 rounded-2xl p-4 border-2 border-amber-300 shadow-sm flex flex-col justify-between min-h-[160px] relative">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-black px-2 py-0.5 rounded bg-amber-400 text-amber-950 uppercase tracking-wide">
                            {sec.heading}
                          </span>
                          <span className="text-sm">💬</span>
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed italic my-2">
                          "{sec.body}"
                        </p>
                        {sec.caption && (
                          <div className="mt-2 bg-white p-2.5 rounded-xl border border-amber-200 text-xs font-bold text-amber-950 shadow-inner flex items-center gap-2">
                            <span>🗨️</span>
                            <span>{sec.caption}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* 2) GAZETE DÜZENİ */}
                {assignment.projectType === 'newspaper' && (
                  <div className="space-y-4">
                    {projectContent.sections[0] && (
                      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
                        <h3 className="text-lg font-black text-slate-800 border-b border-slate-300 pb-2 mb-2">
                          📢 {projectContent.sections[0].heading}
                        </h3>
                        <p className="text-xs md:text-sm text-slate-700 leading-relaxed font-serif first-letter:text-3xl first-letter:font-bold first-letter:float-left first-letter:mr-2">
                          {projectContent.sections[0].body}
                        </p>
                      </div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {projectContent.sections.slice(1).map((sec, idx) => (
                        <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                          <h4 className="font-bold text-xs uppercase tracking-wider text-indigo-900 mb-1.5 border-b border-indigo-100 pb-1">
                            {sec.heading}
                          </h4>
                          <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-wrap">
                            {sec.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 3) BİLİMSEL RAPOR VE DİĞERLERİ */}
                {assignment.projectType !== 'comic' && assignment.projectType !== 'newspaper' && (
                  <div className="space-y-4">
                    {projectContent.sections.map((sec, idx) => (
                      <div key={idx} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                        <div className="flex items-center gap-2 mb-2">
                          <div className={`w-6 h-6 rounded-lg ${currentThemeObj.headerBg} text-white flex items-center justify-center text-xs font-bold`}>
                            {idx + 1}
                          </div>
                          <h4 className="font-bold text-sm text-slate-800">
                            {sec.heading}
                          </h4>
                        </div>
                        <p className="text-xs md:text-sm text-slate-700 leading-relaxed whitespace-pre-wrap pl-8">
                          {sec.body}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Dipnot / Rozet Bölümü */}
                <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-400">
                  <span>💡 Bu proje, MEB müfredatı ve ÖHEP AI İstasyonu işbirliği ile hazırlanmıştır.</span>
                  <span className="font-mono">ÖHEP-AI-PROJ-{assignment.outcomeCode}</span>
                </div>

              </div>

            </div>
          )}

          {/* ======================================================== */}
          {/* 4. İSTASYON: TESLİM ET & PDF ÇIKTISI AL */}
          {/* ======================================================== */}
          {currentStep === 4 && (
            <div className="max-w-2xl mx-auto space-y-6">
              
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-3xl mx-auto shadow-inner">
                  🎉
                </div>

                <h3 className="text-xl font-black text-slate-800">
                  Projen Tamamlandı!
                </h3>
                <p className="text-xs md:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Harika bir çalışma ortaya koydun. Şimdi projenin çıktısını alabilir veya doğrudan branş öğretmeninin değerlendirmesine sunabilirsin.
                </p>

                {/* Özet Kartı */}
                <div className="bg-slate-50 rounded-2xl p-4 text-left border border-slate-200 text-xs space-y-2">
                  <div className="flex justify-between border-b border-slate-200 pb-1.5">
                    <span className="text-slate-500">Ders:</span>
                    <span className="font-bold text-slate-800">{assignment.branchName}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-1.5">
                    <span className="text-slate-500">MEB Kazanımı:</span>
                    <span className="font-bold text-slate-800">{assignment.outcomeCode} - {assignment.outcomeTitle}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-1.5">
                    <span className="text-slate-500">Proje Türü:</span>
                    <span className="font-bold text-indigo-700">{projectTypeInfo.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-1.5">
                    <span className="text-slate-500">Bölüm Sayısı:</span>
                    <span className="font-bold text-slate-800">{projectContent.sections.length} Bölüm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Yapay Zeka Sohbet Kaydı:</span>
                    <span className="font-bold text-emerald-600">{chatMessages.length} Mesaj Paslaşması</span>
                  </div>
                </div>

                {/* Eylemler */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                  <button
                    onClick={() => {
                      setCurrentStep(3)
                      setTimeout(() => window.print(), 300)
                    }}
                    className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs md:text-sm flex items-center justify-center gap-2 transition-colors border border-slate-200"
                  >
                    <span>🖨️</span>
                    <span>A4 PDF İndir / Yazdır</span>
                  </button>

                  <button
                    onClick={() => handleSaveSubmission('submitted')}
                    disabled={saving}
                    className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs md:text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-600/30 disabled:opacity-50"
                  >
                    <span>{saving ? '⏳' : '🚀'}</span>
                    <span>{saving ? 'Teslim Ediliyor...' : 'Öğretmene Teslim Et'}</span>
                  </button>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => handleSaveSubmission('draft')}
                    disabled={saving}
                    className="text-xs text-slate-500 hover:text-indigo-600 underline font-medium"
                  >
                    💾 Şimdilik Taslak Olarak Kaydet (Daha Sonra Bitir)
                  </button>
                </div>
              </div>

              {/* Eğer önceden notlandırılmışsa notu göster */}
              {initialSubmission && initialSubmission.score !== undefined && (
                <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-200 text-emerald-950">
                  <div className="flex items-center gap-2 mb-2 font-bold text-sm">
                    <span>🏆</span>
                    <span>Öğretmen Değerlendirmesi: {initialSubmission.score} / 100</span>
                  </div>
                  {initialSubmission.feedback && (
                    <p className="text-xs italic bg-white/70 p-3 rounded-xl border border-emerald-200">
                      "{initialSubmission.feedback}"
                    </p>
                  )}
                </div>
              )}

            </div>
          )}

        </div>

      </div>
    </div>
  )
}
