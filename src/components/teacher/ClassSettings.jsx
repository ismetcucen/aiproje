import { useState, useEffect } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { getSchoolSettings, updateSchoolSettings } from '../../firebase/schema'

export default function ClassSettings() {
  const { profile } = useAuth()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [settings, setSettings] = useState({ codingModuleEnabled: false, aiAssistantEnabled: false, messagingEnabled: false })

  useEffect(() => {
    loadSettings()
  }, [profile])

  async function loadSettings() {
    try {
      const data = await getSchoolSettings("global_school")
      setSettings(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function toggleAiAssistant() {
    setSaving(true)
    try {
      const newVal = !settings.aiAssistantEnabled
      await updateSchoolSettings("global_school", { aiAssistantEnabled: newVal })
      setSettings(prev => ({ ...prev, aiAssistantEnabled: newVal }))
    } catch (err) {
      console.error(err)
    }
    setSaving(false)
  }

    async function toggleMessaging() {
    setSaving(true)
    try {
      const newVal = !settings.messagingEnabled
      await updateSchoolSettings("global_school", { messagingEnabled: newVal })
      setSettings(prev => ({ ...prev, messagingEnabled: newVal }))
    } catch (err) {
      console.error(err)
    }
    setSaving(false)
  }

  async function toggleCodingModule() {
    setSaving(true)
    try {
      const newVal = !settings.codingModuleEnabled
      await updateSchoolSettings("global_school", { codingModuleEnabled: newVal })
      setSettings(prev => ({ ...prev, codingModuleEnabled: newVal }))
    } catch (err) {
      console.error(err)
      alert("Hata oluştu: " + err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="p-10 text-slate-500">Yükleniyor...</div>

  const canEdit = profile?.role === 'admin' || profile?.email === 'vildan@ohep.edu.tr' || profile?.branch === 'Yönetim'

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-black text-slate-800">Sınıf ve Modül Ayarları</h2>
          <p className="text-xs text-slate-500 mt-1">Okul genelindeki sistem modülleri ve yapay zeka entegrasyonu</p>
        </div>
        {!canEdit && (
          <span className="bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm">
            <span>🔒</span> Salt Okunur (Yetki Gerekir)
          </span>
        )}
      </div>

      {!canEdit && (
        <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-sm flex items-center gap-3">
          <span className="text-xl">⚠️</span>
          <div>
            <p className="font-bold">Ayar Düzenleme Kısıtlaması</p>
            <p className="text-xs text-amber-800 mt-0.5">
              Okul geneli ve yapay zeka ayarları yalnızca Bilişim Yöneticisi ve Okul Müdürü tarafından değiştirilebilir. Bu ekranı inceleyebilirsiniz.
            </p>
          </div>
        </div>
      )}
      
      <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
        <div className="flex items-center justify-between gap-6">
          <div className="flex gap-6 items-start">
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-indigo-500/20 flex-shrink-0">
              🎮
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Kodlama Alıştırmaları ve Ders Araçları Modülü</h3>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xl mb-4">
                Bu modülü açtığınızda, 3. ve 4. sınıf (veya daha küçük yaş) öğrencilerinizin panelinde 
                <strong> "Kodlama Alıştırmaları"</strong> ve <strong> "Araçlar"</strong> sekmeleri belirir. Bu alanda Blockly Games, Scratch (TurboWarp), MakeCode (Micro:bit) ve Çizim Araçları gibi 
                eğitici mini oyunlar bulunur. Görevlere odaklanmalarını istediğinizde bu modülü kapatabilirsiniz.
              </p>
              <div className="flex gap-2 items-center">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${settings.codingModuleEnabled ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-500 border border-slate-200'}`}>
                  {settings.codingModuleEnabled ? 'Aktif - Açık' : 'Pasif - Kapalı'}
                </span>
              </div>
            </div>
          </div>
          
          <button 
            onClick={toggleCodingModule}
            disabled={saving || !canEdit}
            title={!canEdit ? 'Yetkiniz bulunmuyor' : ''}
            className={`relative inline-flex h-10 w-20 items-center rounded-full transition-colors focus:outline-none ${settings.codingModuleEnabled ? 'bg-emerald-500' : 'bg-slate-300'} ${!canEdit ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <span
              className={`inline-block h-8 w-8 transform rounded-full bg-white transition-transform ${settings.codingModuleEnabled ? 'translate-x-11' : 'translate-x-1'}`}
            />
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm mt-6">
        <div className="flex items-center justify-between gap-6">
          <div className="flex gap-6 items-start">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-blue-500/20 flex-shrink-0">
              🤖
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">OHEP AI Modülü</h3>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xl mb-4">
                Öğrenci panelindeki yapay zeka sohbet asistanını (OHEP AI) açıp kapatır. Kapalı olduğunda öğrenciler asistan sekmesini göremez. Dikkat dağınıklığını önlemek veya sınav anlarında kapatmak için kullanabilirsiniz.
              </p>
              <div className="flex gap-2 items-center">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${settings.aiAssistantEnabled ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-500 border border-slate-200'}`}>
                  {settings.aiAssistantEnabled ? 'Aktif - Açık' : 'Pasif - Kapalı'}
                </span>
              </div>
            </div>
          </div>
          
          <button 
            onClick={toggleAiAssistant}
            disabled={saving || !canEdit}
            title={!canEdit ? 'Yetkiniz bulunmuyor' : ''}
            className={`relative inline-flex h-10 w-20 items-center rounded-full transition-colors focus:outline-none ${settings.aiAssistantEnabled ? 'bg-emerald-500' : 'bg-slate-300'} ${!canEdit ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <span
              className={`inline-block h-8 w-8 transform rounded-full bg-white transition-transform ${settings.aiAssistantEnabled ? 'translate-x-11' : 'translate-x-1'}`}
            />
          </button>
        </div>
      </div>

      {/* GEMINI API ANAHTARI VE TEST ALANI */}
      <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm mt-6">
        <div className="flex gap-6 items-start">
          <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-rose-600 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-amber-500/20 flex-shrink-0 text-white">
            🔑
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-slate-800 mb-2">Google Gemini API Anahtarı Yönetimi</h3>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xl mb-4">
              TEKNOFEST Asistanı ve OHEP AI'ın kesintisiz çalışması için Google AI Studio anahtarınızı buradan güncelleyebilir ve canlı olarak test edebilirsiniz.
            </p>

            <div className="max-w-xl space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Aktif Gemini API Anahtarı
                </label>
                <div className="flex gap-2">
                  <input
                    type="password"
                    placeholder="AIzaSy... (Boş bırakılırsa .env anahtarı kullanılır)"
                    defaultValue={settings.geminiApiKey || ''}
                    id="geminiKeyInput"
                    disabled={!canEdit}
                    className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-slate-100 disabled:cursor-not-allowed"
                  />
                  <button
                    onClick={async () => {
                      if (!canEdit) return;
                      const input = document.getElementById('geminiKeyInput');
                      const val = input ? input.value.trim() : '';
                      setSaving(true);
                      try {
                        await updateSchoolSettings('global_school', { geminiApiKey: val });
                        setSettings(prev => ({ ...prev, geminiApiKey: val }));
                        alert('API anahtarı başarıyla kaydedildi!');
                      } catch (e) {
                        alert('Hata: ' + e.message);
                      } finally {
                        setSaving(false);
                      }
                    }}
                    disabled={saving || !canEdit}
                    className={`px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors ${!canEdit ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    Kaydet
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
