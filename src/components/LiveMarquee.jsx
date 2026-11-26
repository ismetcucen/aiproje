import { useState, useEffect } from 'react'
import { getLatestAnnouncements } from '../firebase/schema'
import { useAuth } from '../hooks/useAuth'

export default function LiveMarquee() {
  const { profile } = useAuth()
  const [announcements, setAnnouncements] = useState([])

  useEffect(() => {
    // allow fetching if not logged in
    loadData()
    const interval = setInterval(loadData, 60000) // 1 dakikada bir yenile
    return () => clearInterval(interval)
  }, [profile])

  async function loadData() {
    try {
      const data = await getLatestAnnouncements(profile?.role || 'all')
      console.log("Fetched announcements:", data)
      setAnnouncements(data)
    } catch(err) {
      console.error("Error fetching announcements:", err)
      setAnnouncements([{ id: 'err', message: 'Veri çekilirken hata oluştu: ' + err.message }]);
    }
  }

  const displayAnnouncements = announcements.length > 0 ? announcements : [{ id: 'empty', message: 'Şu an aktif bir duyuru bulunmamaktadır.' }];

  return (
    <div className="w-full bg-slate-950/95 backdrop-blur-xl border-t border-cyan-500/20 text-slate-200 overflow-hidden shadow-2xl flex items-center relative z-50 h-9 sm:h-10">
      {/* Sol Sabit Kısım (Cyber Haber Bülteni Tarzı) */}
      <div className="flex-shrink-0 h-full bg-gradient-to-r from-red-600 via-rose-600 to-red-700 flex items-center px-3 sm:px-4 relative z-10 shadow-[5px_0_15px_rgba(239,68,68,0.4)]">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="relative flex h-2 sm:h-2.5 w-2 sm:w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 sm:h-2.5 w-2 sm:w-2.5 bg-white"></span>
          </span>
          <span className="font-black text-white text-[10px] sm:text-xs tracking-widest font-mono uppercase">
            ÖHEP DUYURU AKIŞI
          </span>
        </div>
        {/* Sağa doğru teknolojik kesim */}
        <div className="absolute top-0 -right-3 w-0 h-0 border-y-[18px] sm:border-y-[20px] border-y-transparent border-l-[12px] border-l-red-700"></div>
      </div>

      {/* Kayan Yazı Alanı */}
      <div className="flex-1 overflow-hidden whitespace-nowrap relative ml-4 sm:ml-5">
        <div className="inline-block animate-[marquee_25s_linear_infinite] hover:pause pl-4">
          {displayAnnouncements.map((a, i) => (
            <span key={a.id} className="inline-flex items-center">
              <span className="text-xs sm:text-sm font-semibold text-slate-100 tracking-wider">
                {a.message}
              </span>
              {i !== displayAnnouncements.length - 1 && (
                <span className="mx-8 sm:mx-10 text-cyan-400 font-mono font-bold text-xs">⚡ //</span>
              )}
            </span>
          ))}
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(100vw); }
          100% { transform: translateX(-100%); }
        }
        .hover\:pause:hover { animation-play-state: paused; }
      `}} />
    </div>
  )
}
