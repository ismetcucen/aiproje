import { useState, useEffect } from 'react'
import { getDigitalBoardSettings, getLatestAnnouncements } from '../firebase/schema'
import { doc, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase/config'
import LiveMarquee from '../components/LiveMarquee'
import confetti from 'canvas-confetti'
import { getTodaysLunchMenu } from '../data/weeklyMenu'

const PAGE_LOAD_TIME = Date.now();

export default function DigitalBoardViewer() {
  const [settings, setSettings] = useState(null)
  const [time, setTime] = useState(new Date())
  const [weather, setWeather] = useState(null)
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)
  const [showAchievements, setShowAchievements] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)

  // Kiosk Lock State
  const [isKioskLocked, setIsKioskLocked] = useState(() => {
    return localStorage.getItem('ohep_kiosk_locked') === 'true'
  })
  const [kioskPin, setKioskPin] = useState(() => {
    return localStorage.getItem('ohep_kiosk_pin') || '1923'
  })
  const [showPinModal, setShowPinModal] = useState(false)
  const [pinInput, setPinInput] = useState('')
  const [pinError, setPinError] = useState('')
  const [showChangePin, setShowChangePin] = useState(false)
  const [newPin, setNewPin] = useState('')
  const [pinSuccessMsg, setPinSuccessMsg] = useState('')

  // Config: 'OHEP' is the default school code
  const schoolCode = 'OHEP'

  useEffect(() => {
    const handleFs = () => {
      const isFs = !!document.fullscreenElement
      setIsFullscreen(isFs)
      if (isFs && isKioskLocked) {
        if (navigator.keyboard?.lock) {
          navigator.keyboard.lock(['Escape']).catch(() => {})
        }
      } else if (!isFs) {
        if (navigator.keyboard?.unlock) {
          navigator.keyboard.unlock()
        }
      }
    }
    document.addEventListener('fullscreenchange', handleFs)
    return () => document.removeEventListener('fullscreenchange', handleFs)
  }, [isKioskLocked])

  // Screen Wake Lock: Ekranın kapanmasını / uyku moduna geçmesini tarayıcı seviyesinde engelle
  useEffect(() => {
    let wakeLock = null
    const requestWakeLock = async () => {
      try {
        if ('wakeLock' in navigator) {
          wakeLock = await navigator.wakeLock.request('screen')
        }
      } catch (err) {
        // İzin yoksa veya pil kritikse yut
      }
    }

    requestWakeLock()

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        requestWakeLock()
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    document.addEventListener('fullscreenchange', requestWakeLock)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      document.removeEventListener('fullscreenchange', requestWakeLock)
      if (wakeLock !== null) {
        wakeLock.release().catch(() => {})
      }
    }
  }, [])

  const toggleFullscreen = () => {
    if (isKioskLocked) {
      setShowPinModal(true)
      return
    }
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {})
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {})
    }
  }

  const handleUnlockAttempt = (enteredPin) => {
    const pinToTest = enteredPin !== undefined ? enteredPin : pinInput
    if (pinToTest === kioskPin) {
      setIsKioskLocked(false)
      localStorage.setItem('ohep_kiosk_locked', 'false')
      setShowPinModal(false)
      setPinInput('')
      setPinError('')
      if (navigator.keyboard?.unlock) {
        navigator.keyboard.unlock()
      }
    } else {
      setPinError('Hatalı PIN! Lütfen tekrar deneyin.')
      setPinInput('')
    }
  }

  const handleLockKiosk = () => {
    setIsKioskLocked(true)
    localStorage.setItem('ohep_kiosk_locked', 'true')
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => {
        if (navigator.keyboard?.lock) {
          navigator.keyboard.lock(['Escape']).catch(() => {})
        }
      }).catch(() => {})
    } else {
      if (navigator.keyboard?.lock) {
        navigator.keyboard.lock(['Escape']).catch(() => {})
      }
    }
  }

  const handleSaveNewPin = (e) => {
    e?.preventDefault()
    if (newPin.length !== 4 || isNaN(Number(newPin))) {
      setPinError('PIN 4 haneli rakam olmalıdır.')
      return
    }
    setKioskPin(newPin)
    localStorage.setItem('ohep_kiosk_pin', newPin)
    setPinSuccessMsg('Yeni PIN kaydedildi: ' + newPin)
    setNewPin('')
    setPinError('')
    setTimeout(() => {
      setPinSuccessMsg('')
      setShowChangePin(false)
    }, 2000)
  }

  // Kiosk Koruma Listener'ları: Sağ tık, klavye kısayolları ve sayfayı kapatma engelleri
  useEffect(() => {
    if (!isKioskLocked) return

    const handleContextMenu = (e) => {
      e.preventDefault()
      return false
    }

    const handleKeyDown = (e) => {
      const key = e.key
      const ctrlOrCmd = e.ctrlKey || e.metaKey

      // ESC Tuşunu Engelle (Tam ekrandan çıkış yapılmasını engeller)
      if (key === 'Escape' && !showPinModal) {
        e.preventDefault()
        e.stopPropagation()
        return false
      }

      // F12 ve Tarayıcı İnceleme Araçları (Ctrl+Shift+I, J, C vb.)
      if (
        key === 'F12' ||
        (ctrlOrCmd && e.shiftKey && ['i', 'I', 'j', 'J', 'c', 'C'].includes(key))
      ) {
        e.preventDefault()
        e.stopPropagation()
        return false
      }

      // Sayfa Yenileme Engeli (F5, Ctrl+R, Cmd+R) - Shift tuşuna basılıysa (Cmd+Shift+R) yönetici sert yenilemesine izin ver
      if (!e.shiftKey && (key === 'F5' || (ctrlOrCmd && (key === 'r' || key === 'R')))) {
        e.preventDefault()
        e.stopPropagation()
        return false
      }

      // Mac ve Windows: Sekme/Pencere Kapatma, Çıkış, Küçültme, Gizleme
      // Cmd+W (Kapat), Cmd+Q (Çık), Cmd+M (Küçült), Cmd+H (Gizle), Cmd+T (Yeni Sekme), Cmd+N (Yeni Pencere)
      if (ctrlOrCmd && ['w', 'W', 'q', 'Q', 'm', 'M', 'h', 'H', 't', 'T', 'n', 'N'].includes(key)) {
        e.preventDefault()
        e.stopPropagation()
        return false
      }

      // Mac Tam Ekran Kısayolu (Cmd+Ctrl+F)
      if (ctrlOrCmd && e.ctrlKey && (key === 'f' || key === 'F')) {
        e.preventDefault()
        e.stopPropagation()
        return false
      }

      // Kaynak Kodu, Kaydetme, Yazdırma, vb. (Ctrl+U, S, P, A)
      if (ctrlOrCmd && ['u', 'U', 's', 'S', 'p', 'P', 'a', 'A'].includes(key)) {
        e.preventDefault()
        e.stopPropagation()
        return false
      }

      // F11 (Tarayıcı varsayılan tam ekran tuşu)
      if (key === 'F11') {
        e.preventDefault()
        return false
      }
    }

    const handleBeforeUnload = (e) => {
      e.preventDefault()
      e.returnValue = 'Kiosk kilidi açık. Sayfayı kapatmak istediğinize emin misiniz?'
      return e.returnValue
    }

    window.addEventListener('contextmenu', handleContextMenu, true)
    window.addEventListener('keydown', handleKeyDown, true)
    window.addEventListener('beforeunload', handleBeforeUnload)

    return () => {
      window.removeEventListener('contextmenu', handleContextMenu, true)
      window.removeEventListener('keydown', handleKeyDown, true)
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  }, [isKioskLocked])

  // Otomatik Güncelleme Kontrolü (Kiosk koridor ekranının yeni versiyonda otomatik yenilenmesi)
  useEffect(() => {
    let currentVersion = null;

    const checkVersion = async () => {
      try {
        const res = await fetch('/version.json?t=' + Date.now(), { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (data && data.version) {
            if (currentVersion && currentVersion !== data.version) {
              const lastReload = Number(sessionStorage.getItem('last_auto_reload') || 0);
              if (Date.now() - lastReload > 30000) {
                sessionStorage.setItem('last_auto_reload', String(Date.now()));
                window.location.reload();
              }
            } else {
              currentVersion = data.version;
            }
          }
        }
      } catch (err) {
        // Ağ hatasında sessiz kal
      }
    };

    checkVersion();
    const interval = setInterval(checkVersion, 60000); // 60 saniyede bir kontrol et
    return () => clearInterval(interval);
  }, []);

  // PIN modal açıkken klavyeden doğrudan yazma desteği
  useEffect(() => {
    if (!showPinModal) return

    const handleModalKey = (e) => {
      if (e.key === 'Escape') {
        setShowPinModal(false)
        setPinInput('')
        setPinError('')
      } else if (e.key === 'Backspace') {
        setPinInput(prev => prev.slice(0, -1))
        setPinError('')
      } else if (/^[0-9]$/.test(e.key)) {
        setPinInput(prev => {
          if (prev.length < 4) {
            const next = prev + e.key
            if (next.length === 4) {
              setTimeout(() => {
                if (next === kioskPin) {
                  setIsKioskLocked(false)
                  localStorage.setItem('ohep_kiosk_locked', 'false')
                  setShowPinModal(false)
                  setPinInput('')
                  setPinError('')
                } else {
                  setPinError('Hatalı PIN! Lütfen tekrar deneyin.')
                  setPinInput('')
                }
              }, 150)
            }
            return next
          }
          return prev
        })
        setPinError('')
      }
    }

    window.addEventListener('keydown', handleModalKey)
    return () => window.removeEventListener('keydown', handleModalKey)
  }, [showPinModal, kioskPin])

  const handlePageClick = () => {
    if (isKioskLocked && !document.fullscreenElement && !showPinModal) {
      document.documentElement.requestFullscreen().catch(() => {})
    }
  }


  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'school_settings', `digital_board_${schoolCode}`), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setSettings(data);
        
        // Handle Live Events
        if (data.liveEvent && data.liveEvent.timestamp > PAGE_LOAD_TIME) {
           if (!window.lastLiveEventTimestamp || data.liveEvent.timestamp > window.lastLiveEventTimestamp) {
             window.lastLiveEventTimestamp = data.liveEvent.timestamp;
             
             if (data.liveEvent.type === 'confetti') {
               confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 }, zIndex: 999999 });
             } else if (data.liveEvent.type === 'announcement') {
               try {
                 const u = new SpeechSynthesisUtterance(data.liveEvent.payload);
                 u.lang = 'tr-TR';
                 u.pitch = 1.2;
                 u.rate = 0.9;
                 window.speechSynthesis.speak(u);
               } catch(err) {
                 console.error("Speech error", err)
               }
             } else if (data.liveEvent.type === 'reload') {
               window.location.reload();
             }
           }
        }
      }
    });
    
    return () => unsub();
  }, [])

  // Hava durumu çek (Alanya)
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=36.5438&longitude=31.9998&current_weather=true&timezone=Europe%2FIstanbul')
        const data = await res.json()
        setWeather(data.current_weather)
      } catch (e) {
        console.error("Hava durumu hatası", e)
      }
    }
    fetchWeather()
    const weatherInterval = setInterval(fetchWeather, 1800000) // 30 mins
    return () => clearInterval(weatherInterval)
  }, [])

  // Clock tick every second
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])




  // Slayt Gösterisi (Background Rotation)
  useEffect(() => {
    if (!settings?.backgroundImages || settings.backgroundImages.length <= 1) return;
    const slideTimer = setInterval(() => {
      setCurrentSlideIndex(prev => (prev + 1) % settings.backgroundImages.length)
    }, 15000) // Change every 15 seconds
    return () => clearInterval(slideTimer)
  }, [settings?.backgroundImages])



  // Calculate Full Countdowns
  const getCountdown = (targetDate) => {
    if (!targetDate) return null
    const target = new Date(targetDate)
    const now = new Date()
    const diff = target - now
    if (diff <= 0) return { expired: true }
    
    const d = Math.floor(diff / (1000 * 60 * 60 * 24))
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24)
    const m = Math.floor((diff / 1000 / 60) % 60)
    return { d, h, m, expired: false }
  }
  
  const renderCountdown = (targetDate) => {
    const cd = getCountdown(targetDate)
    if (!cd) return <span className="text-sm font-mono text-slate-500">-</span>
    if (cd.expired) return <span className="text-sm lg:text-base font-black text-emerald-400 font-mono animate-pulse">BAŞLADI!</span>
    
    return (
      <div className="flex items-center gap-1 sm:gap-1.5 font-mono">
        <div className="flex flex-col items-center justify-center bg-slate-950/80 px-2 py-0.5 sm:py-1 rounded-lg border border-white/10 min-w-[2.2rem] sm:min-w-[2.6rem] shadow-inner">
          <span className="text-sm sm:text-base lg:text-lg font-black text-white tabular-nums leading-none tracking-tight">{cd.d}</span>
          <span className="text-[8px] font-bold text-slate-400 mt-0.5 tracking-wider">GÜN</span>
        </div>
        <span className="text-xs sm:text-sm font-bold text-cyan-400/60 animate-pulse">:</span>
        <div className="flex flex-col items-center justify-center bg-slate-950/80 px-2 py-0.5 sm:py-1 rounded-lg border border-white/10 min-w-[2.2rem] sm:min-w-[2.6rem] shadow-inner">
          <span className="text-sm sm:text-base lg:text-lg font-black text-white tabular-nums leading-none tracking-tight">{cd.h}</span>
          <span className="text-[8px] font-bold text-slate-400 mt-0.5 tracking-wider">SAAT</span>
        </div>
        <span className="text-xs sm:text-sm font-bold text-cyan-400/60 animate-pulse">:</span>
        <div className="flex flex-col items-center justify-center bg-slate-950/80 px-2 py-0.5 sm:py-1 rounded-lg border border-white/10 min-w-[2.2rem] sm:min-w-[2.6rem] shadow-inner">
          <span className="text-sm sm:text-base lg:text-lg font-black text-white tabular-nums leading-none tracking-tight">{cd.m}</span>
          <span className="text-[8px] font-bold text-slate-400 mt-0.5 tracking-wider">DK</span>
        </div>
      </div>
    )
  }

  // Akıllı Menü Kurs Türü Belirleme
  const getCourseMeta = (item, index) => {
    const lower = item.toLowerCase();
    // 1. ÇORBA
    if (lower.includes('çorba')) {
      return { tag: 'ÇORBA', color: 'from-amber-400 to-orange-500', border: 'border-amber-400/30', badge: 'bg-amber-400/15 text-amber-300' };
    }
    // 2. SALATA
    if (lower.includes('salata')) {
      return { tag: 'SALATA', color: 'from-lime-400 to-emerald-500', border: 'border-lime-400/30', badge: 'bg-lime-400/15 text-lime-300' };
    }
    // 3. TAMAMLAYICI (Tatlı, Helva, Meyve, Yoğurt, İçecek)
    if (lower.includes('yoğurt') || lower.includes('cacık') || lower.includes('ayran') || lower.includes('tatlı') || lower.includes('helva') || lower.includes('meyve') || lower.includes('muhallebi') || lower.includes('şekerpare')) {
      return { tag: 'TAMAMLAYICI', color: 'from-indigo-400 to-purple-500', border: 'border-indigo-400/30', badge: 'bg-indigo-400/15 text-indigo-300' };
    }
    // 4. GARNİTÜR (Pilav, Makarna, Erişte, Bulgur, Şehriye, Sebze)
    if (lower.includes('pilav') || lower.includes('makarna') || lower.includes('erişte') || lower.includes('bulgur') || lower.includes('şehriye') || lower.includes('kök sebze')) {
      return { tag: 'GARNİTÜR', color: 'from-emerald-400 to-teal-500', border: 'border-emerald-400/30', badge: 'bg-emerald-400/15 text-emerald-300' };
    }
    // 5. ANA YEMEK (Et, Tavuk, Balık, Bakliyat, Sebze Yemeği)
    if (lower.includes('köfte') || lower.includes('tavuk') || lower.includes('baget') || lower.includes('kebab') || lower.includes('et') || lower.includes('dolma') || lower.includes('fasulye') || lower.includes('nohut') || lower.includes('balık') || lower.includes('fileto') || lower.includes('sote') || lower.includes('barbunya') || lower.includes('pırasa')) {
      return { tag: 'ANA YEMEK', color: 'from-cyan-400 to-blue-500', border: 'border-cyan-400/30', badge: 'bg-cyan-400/15 text-cyan-300' };
    }
    // 6. Sıraya Göre Akıllı Varsayılan
    if (index === 0) return { tag: 'ÇORBA', color: 'from-amber-400 to-orange-500', border: 'border-amber-400/30', badge: 'bg-amber-400/15 text-amber-300' };
    if (index === 1) return { tag: 'ANA YEMEK', color: 'from-cyan-400 to-blue-500', border: 'border-cyan-400/30', badge: 'bg-cyan-400/15 text-cyan-300' };
    if (index === 2) return { tag: 'GARNİTÜR', color: 'from-emerald-400 to-teal-500', border: 'border-emerald-400/30', badge: 'bg-emerald-400/15 text-emerald-300' };
    return { tag: 'TAMAMLAYICI', color: 'from-indigo-400 to-purple-500', border: 'border-indigo-400/30', badge: 'bg-indigo-400/15 text-indigo-300' };
  }

  // Achievement Wall Logic
  useEffect(() => {
    const showWall = () => {
      setShowAchievements(true)
      setTimeout(() => setShowAchievements(false), 20000) // Show for 20 seconds
    }
    
    const initialWallTimer = setTimeout(showWall, 60000) // First show after 1 min
    const intervalWallTimer = setInterval(showWall, 300000) // Then every 5 minutes
    
    return () => {
      clearTimeout(initialWallTimer)
      clearInterval(intervalWallTimer)
    }
  }, [])

  if (!settings) {
    return <div className="h-screen bg-slate-900 flex items-center justify-center text-white">Yükleniyor...</div>
  }

  // Check current timetable
  const currentMinutes = time.getHours() * 60 + time.getMinutes()

  // Default timetable if Firestore is empty
  const defaultTimetable = [
    { label: '1. Ders', time: '08:30 - 09:10' },
    { label: 'Teneffüs', time: '09:10 - 09:20' },
    { label: '2. Ders', time: '09:20 - 10:00' },
    { label: 'Teneffüs', time: '10:00 - 10:15' },
    { label: '3. Ders', time: '10:15 - 10:55' },
    { label: 'Teneffüs', time: '10:55 - 11:05' },
    { label: '4. Ders', time: '11:05 - 11:45' },
    { label: 'Öğle Yemeği', time: '11:45 - 12:35' },
    { label: '5. Ders', time: '12:35 - 13:15' },
    { label: 'Teneffüs', time: '13:15 - 13:25' },
    { label: '6. Ders', time: '13:25 - 14:05' },
    { label: 'Teneffüs', time: '14:05 - 14:15' },
    { label: '7. Ders', time: '14:15 - 14:55' },
    { label: '8. Ders', time: '15:05 - 15:45' }
  ]
  const activeTimetable = (settings?.timetable && settings.timetable.length > 0)
    ? settings.timetable
    : defaultTimetable

  // Get active lunch menu (from settings if customized, otherwise official weekly schedule)
  const todaysLunch = getTodaysLunchMenu(settings?.dailyMenu, settings?.dailyMenuCalorie, time)

  const getWeatherIcon = (code) => {
    if (code === 0) return '☀️' // clear
    if (code === 1 || code === 2 || code === 3) return '⛅' // partly cloudy
    if (code >= 45 && code <= 48) return '🌫️' // fog
    if (code >= 51 && code <= 67) return '🌧️' // rain/drizzle
    if (code >= 71 && code <= 77) return '❄️' // snow
    if (code >= 80 && code <= 82) return '🌦️' // rain showers
    if (code >= 95) return '⛈️' // thunderstorm
    return '🌡️'
  }

  
  // Get active background image (Default to uploaded school campus photo)
  const validBackgrounds = (settings?.backgroundImages || [])
    .filter(url => typeof url === 'string' && url.trim().length > 0 && !url.includes('photo-1541339907198') && !url.includes('unsplash'))

  const activeBg = validBackgrounds.length > 0
    ? validBackgrounds[currentSlideIndex % validBackgrounds.length]
    : '/ohep-campus.jpg?v=7'

  return (
    <div 
      onClick={handlePageClick}
      onDragStart={isKioskLocked ? (e) => e.preventDefault() : undefined}
      className={`fixed inset-0 w-full overflow-hidden text-white font-sans flex flex-col ${isKioskLocked ? 'select-none' : ''}`}
      style={{
        backgroundImage: `url('${activeBg}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        transition: 'background-image 1.5s ease-in-out',
        userSelect: isKioskLocked ? 'none' : 'auto',
        WebkitUserSelect: isKioskLocked ? 'none' : 'auto'
      }}
    >
      {/* Cyber-Atmosphere Overlays: Deep Obsidian Gradient + Tech Blueprint Grid + Cyber Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-900/90 to-slate-950/95 z-0"></div>
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none z-0"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(6, 182, 212, 0.4) 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      ></div>
      {/* Ambient Cyber Neon Orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[300px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[300px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none z-0"></div>

      
      {/* BAŞARI DUVARI OVERLAY */}
      {showAchievements && settings?.achievements && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/90 backdrop-blur-xl animate-[fadeIn_0.5s_ease-out]">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-50 animate-blob"></div>
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-yellow-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-50 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-32 left-1/2 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-50 animate-blob animation-delay-4000"></div>
          </div>
          
          <div className="relative z-10 w-full max-w-6xl p-8 text-center animate-[slideUp_0.8s_ease-out]">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-yellow-300 drop-shadow-[0_0_25px_rgba(253,224,71,0.7)] mb-4 tracking-tight">
              🏆 HAFTANIN YILDIZLARI 🏆
            </h2>
            <p className="text-2xl text-slate-300 mb-16 tracking-widest  font-light">ÖHEP AI STUDİO GURUR TABLOSU</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl shadow-2xl transform hover:scale-105 transition-all">
                <div className="text-6xl mb-4">💻</div>
                <h3 className="text-xl font-bold text-indigo-300  tracking-wider mb-2">HAFTANIN KODLAYICISI</h3>
                <p className="text-3xl font-black text-white">{settings.achievements.coderOfTheWeek}</p>
              </div>
              
              <div className="bg-gradient-to-b from-amber-500/20 to-yellow-500/10 backdrop-blur-md border border-yellow-500/30 p-10 rounded-3xl shadow-[0_0_50px_rgba(245,158,11,0.2)] transform scale-110 z-10">
                <div className="text-7xl mb-4 animate-bounce">🌟</div>
                <h3 className="text-2xl font-bold text-yellow-300  tracking-wider mb-2">HAFTANIN ÖĞRENCİSİ</h3>
                <p className="text-4xl font-black text-white">{settings.achievements.studentOfTheWeek}</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl shadow-2xl transform hover:scale-105 transition-all">
                <div className="text-6xl mb-4">🤖</div>
                <h3 className="text-xl font-bold text-emerald-300  tracking-wider mb-2">HAFTANIN ROBOTİK PROJESİ</h3>
                <p className="text-3xl font-black text-white">{settings.achievements.roboticProject}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl flex items-center justify-center gap-6">
                <div className="text-5xl">🧠</div>
                <div className="text-left">
                  <h3 className="text-sm font-bold text-purple-300  tracking-wider mb-1">PROBLEM ÇÖZÜCÜ</h3>
                  <p className="text-2xl font-black text-white">{settings.achievements.problemSolver}</p>
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl flex items-center justify-center gap-6">
                <div className="text-5xl">📈</div>
                <div className="text-left">
                  <h3 className="text-sm font-bold text-blue-300  tracking-wider mb-1">EN ÇOK GELİŞİM GÖSTEREN</h3>
                  <p className="text-2xl font-black text-white">{settings.achievements.mostImproved}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Kiosk Mode: Fullscreen Barrier Shield if student exited fullscreen */}
      {isKioskLocked && !isFullscreen && !showPinModal && (
        <div 
          onClick={(e) => {
            e.stopPropagation()
            document.documentElement.requestFullscreen().then(() => {
              if (navigator.keyboard?.lock) {
                navigator.keyboard.lock(['Escape']).catch(() => {})
              }
            }).catch(() => {})
          }}
          className="fixed inset-0 z-[80] bg-slate-950/90 backdrop-blur-md flex flex-col items-center justify-center cursor-pointer p-6 text-center select-none"
        >
          <div className="w-20 h-20 bg-red-600/20 text-red-500 border-2 border-red-500/40 rounded-3xl flex items-center justify-center text-4xl mb-4 animate-bounce">
            🔒
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-2 tracking-wide">
            KİOSK KİLİTLİ
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-md mb-6 leading-relaxed">
            Pano tam ekran modunda kilitlidir. Yayına devam etmek için lütfen ekranda herhangi bir yere dokunun veya tıklayın.
          </p>
          <div className="bg-red-600 hover:bg-red-500 text-white font-bold px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-2 text-sm sm:text-base transition-all active:scale-95">
            <span>⛶</span>
            <span>Tam Ekrana Geri Dön</span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation()
              setShowPinModal(true)
            }}
            className="mt-6 text-xs text-slate-400 hover:text-white underline underline-offset-4"
          >
            Yönetici Girişi (PIN ile Kilidi Aç)
          </button>
        </div>
      )}

      {/* Top Right Control Bar: Cyber Glass Buttons */}
      <div 
        onClick={(e) => e.stopPropagation()} 
        className="absolute top-2 right-2 sm:right-3 z-50 flex items-center gap-1.5 sm:gap-2"
      >
        <button 
          onClick={() => window.location.reload()}
          title="Panoyu Yenile"
          className="bg-slate-950/80 hover:bg-slate-900 active:scale-95 text-cyan-300 hover:text-white px-2 sm:px-2.5 py-1.5 rounded-xl border border-cyan-500/30 backdrop-blur-md transition-all text-xs font-bold shadow-lg flex items-center gap-1 hover:border-cyan-400"
        >
          <span className="text-sm">🔄</span>
          <span className="hidden sm:inline">Yenile</span>
        </button>

        <button 
          onClick={toggleFullscreen}
          title={isFullscreen ? "Tam Ekrandan Çık" : "Tam Ekran Yap (F11 - Çubukları Gizler)"}
          className="bg-cyan-600/80 hover:bg-cyan-500 active:scale-95 text-white px-2.5 sm:px-3 py-1.5 rounded-xl border border-cyan-400/50 backdrop-blur-md transition-all flex items-center gap-1.5 text-xs font-bold shadow-[0_0_15px_rgba(6,182,212,0.4)] animate-pulse"
        >
          <span className="text-sm">{isFullscreen ? '✕' : '⛶'}</span>
          <span className="hidden sm:inline">{isFullscreen ? 'Pencere' : 'Tam Ekran'}</span>
        </button>

        {isKioskLocked ? (
          <button 
            onClick={() => {
              setPinInput('')
              setPinError('')
              setShowPinModal(true)
            }}
            title="Kiosk Modu Kilitli"
            className="bg-red-600/85 hover:bg-red-500 active:scale-95 text-white px-2.5 py-1.5 rounded-xl border border-red-400/40 text-xs font-bold shadow-lg flex items-center gap-1"
          >
            <span>🔒</span>
            <span className="hidden sm:inline">Kilitli</span>
          </button>
        ) : (
          <>
            <button 
              onClick={handleLockKiosk}
              title="Kiosk Kilitle"
              className="bg-emerald-600/80 hover:bg-emerald-500 active:scale-95 text-white px-2.5 py-1.5 rounded-xl border border-emerald-400/40 text-xs font-bold shadow-lg flex items-center gap-1"
            >
              <span>🔓</span>
              <span className="hidden sm:inline">Kilitle</span>
            </button>
            <button 
              onClick={() => {
                setShowChangePin(!showChangePin)
                setPinError('')
                setPinSuccessMsg('')
              }}
              title="PIN Değiştir"
              className="bg-slate-900/80 hover:bg-slate-800 text-slate-300 px-2 py-1.5 rounded-xl border border-white/20 text-xs font-bold shadow-lg flex items-center gap-1"
            >
              <span>⚙️</span>
            </button>
          </>
        )}
      </div>

      {/* PIN Unlock Modal */}
      {showPinModal && (
        <div 
          onClick={(e) => e.stopPropagation()}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-[fadeIn_0.2s_ease-out]"
        >
          <div className="bg-slate-900 border border-slate-700/80 rounded-3xl p-6 sm:p-7 max-w-xs w-full shadow-2xl text-center relative">
            <button 
              onClick={() => {
                setShowPinModal(false)
                setPinInput('')
                setPinError('')
              }}
              className="absolute top-3.5 right-3.5 text-slate-400 hover:text-white text-base p-1.5 rounded-full hover:bg-white/10 transition-colors"
            >
              ✕
            </button>

            <div className="w-12 h-12 bg-red-500/20 text-red-400 border border-red-500/30 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-3">
              🔒
            </div>

            <h3 className="text-lg font-black text-white mb-1 tracking-wide">Kiosk Kilidini Aç</h3>
            <p className="text-[11px] text-slate-400 mb-4 leading-relaxed">
              Müdahaleleri engellemek için ekran kilitlendi. Kilidi açmak için 4 haneli PIN kodunuzu girin.
            </p>

            {/* PIN Dots */}
            <div className="flex justify-center gap-2.5 mb-3">
              {[0, 1, 2, 3].map(idx => (
                <div 
                  key={idx}
                  className={`w-10 h-11 rounded-xl border-2 flex items-center justify-center text-xl font-black transition-all ${
                    pinInput.length > idx 
                      ? 'border-indigo-500 bg-indigo-500/25 text-white shadow-[0_0_10px_rgba(99,102,241,0.5)]' 
                      : 'border-slate-700 bg-slate-800 text-slate-500'
                  }`}
                >
                  {pinInput.length > idx ? '●' : ''}
                </div>
              ))}
            </div>

            {pinError && (
              <div className="text-xs font-semibold text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-lg py-1 px-2 mb-3">
                {pinError}
              </div>
            )}

            {/* Virtual Numpad */}
            <div className="grid grid-cols-3 gap-2 mb-4 max-w-[210px] mx-auto">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    if (pinInput.length < 4) {
                      const next = pinInput + num
                      setPinInput(next)
                      setPinError('')
                      if (next.length === 4) {
                        setTimeout(() => handleUnlockAttempt(next), 150)
                      }
                    }
                  }}
                  className="h-10 rounded-xl bg-slate-800 hover:bg-slate-700 active:bg-indigo-600 text-base font-bold text-white border border-slate-700/60 shadow transition-all active:scale-95"
                >
                  {num}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setPinInput('')
                  setPinError('')
                }}
                className="h-10 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-[10px] font-bold text-slate-400 border border-slate-700/60 active:scale-95"
              >
                SİL
              </button>
              <button
                type="button"
                onClick={() => {
                  if (pinInput.length < 4) {
                    const next = pinInput + '0'
                    setPinInput(next)
                    setPinError('')
                    if (next.length === 4) {
                      setTimeout(() => handleUnlockAttempt(next), 150)
                    }
                  }
                }}
                className="h-10 rounded-xl bg-slate-800 hover:bg-slate-700 active:bg-indigo-600 text-base font-bold text-white border border-slate-700/60 shadow transition-all active:scale-95"
              >
                0
              </button>
              <button
                type="button"
                onClick={() => {
                  setPinInput(prev => prev.slice(0, -1))
                  setPinError('')
                }}
                className="h-10 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-xs font-bold text-rose-400 border border-slate-700/60 active:scale-95 flex items-center justify-center"
              >
                ⌫
              </button>
            </div>

            <p className="text-[10px] text-slate-500 font-mono">
              Varsayılan PIN: <span className="text-indigo-300 font-bold">1923</span>
            </p>
          </div>
        </div>
      )}

      {/* Change PIN Modal */}
      {showChangePin && !isKioskLocked && (
        <div 
          onClick={(e) => e.stopPropagation()}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-[fadeIn_0.2s_ease-out]"
        >
          <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6 max-w-xs w-full shadow-2xl text-center relative">
            <button 
              onClick={() => {
                setShowChangePin(false)
                setNewPin('')
                setPinError('')
                setPinSuccessMsg('')
              }}
              className="absolute top-3.5 right-3.5 text-slate-400 hover:text-white text-base p-1.5 rounded-full hover:bg-white/10"
            >
              ✕
            </button>
            <div className="w-12 h-12 bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-3">
              🔑
            </div>
            <h3 className="text-base font-bold text-white mb-1">PIN Kodunu Değiştir</h3>
            <p className="text-xs text-slate-400 mb-3">Mevcut PIN: <span className="font-mono text-indigo-300 font-bold">{kioskPin}</span></p>

            <form onSubmit={handleSaveNewPin} className="space-y-3">
              <div>
                <input 
                  type="password"
                  maxLength={4}
                  value={newPin}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, '').slice(0, 4)
                    setNewPin(val)
                    setPinError('')
                  }}
                  placeholder="Yeni PIN (4 Rakam)"
                  className="w-full text-center tracking-[0.4em] text-xl font-mono py-2 px-3 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-indigo-500 placeholder:tracking-normal placeholder:text-xs"
                />
              </div>

              {pinError && <p className="text-xs text-rose-400 font-medium">{pinError}</p>}
              {pinSuccessMsg && <p className="text-xs text-emerald-400 font-medium">{pinSuccessMsg}</p>}

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowChangePin(false)}
                  className="flex-1 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  disabled={newPin.length !== 4}
                  className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold transition-all"
                >
                  Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 min-h-0 flex flex-col px-2.5 sm:px-5 py-1.5 sm:py-2.5 box-border overflow-hidden w-full justify-between">
        
        {/* Header HUD: Futuristic Command Center Title */}
        <header className="flex flex-col justify-center items-center mb-1 shrink-0 w-full relative">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
            </span>
            <span className="text-[9px] sm:text-[10px] font-mono tracking-[0.25em] text-cyan-300 uppercase">AKILLI KAMPÜS SİSTEMİ v2.5</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black tracking-[0.2em] text-white drop-shadow-[0_0_25px_rgba(6,182,212,0.8)]">
              CEV ÖHEP OKULLARI
            </h1>
            <p className="text-[9px] sm:text-xs md:text-sm font-semibold text-cyan-200/80 tracking-[0.35em] mt-0.5 uppercase">DİJİTAL BİLGİ VE YÖNETİM EKRANI</p>
          </div>
        </header>

        {/* 3-Column Layout: 3 (Smart Cafeteria) - 6 (Cyber Clock) - 3 (Mission Countdowns) */}
        <div className="flex-1 grid grid-cols-12 gap-2.5 sm:gap-3.5 lg:gap-5 min-h-0 items-stretch">
          
          {/* LEFT: Smart Cafeteria HUD (25% Width) */}
          <div className="col-span-12 md:col-span-3 lg:col-span-3 xl:col-span-3 flex flex-col min-h-0">
            <div className="bg-slate-950/90 backdrop-blur-xl rounded-2xl lg:rounded-3xl p-2.5 sm:p-3.5 border border-amber-500/30 shadow-[0_0_25px_rgba(245,158,11,0.12)] relative overflow-hidden flex-1 flex flex-col justify-between">
              {/* Köşe HUD Aksanları */}
              <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-amber-400/70 pointer-events-none"></div>
              <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-amber-400/70 pointer-events-none"></div>

              <div className="flex-1 flex flex-col">
                {/* Menü Başlığı */}
                <div className="flex items-center justify-between gap-1 mb-2 sm:mb-2.5 pb-1.5 border-b border-amber-500/20 relative z-10">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm sm:text-base text-amber-400">🍽️</span>
                    <h2 className="text-xs sm:text-sm font-black tracking-wider text-amber-200 uppercase">GÜNÜN MENÜSÜ</h2>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-200 border border-amber-400/40">
                      {todaysLunch.dayName}
                    </span>
                    {todaysLunch.calorie && (
                      <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                        {todaysLunch.calorie}
                      </span>
                    )}
                  </div>
                </div>

                {/* Yemek Listesi */}
                <ul className="flex-1 flex flex-col justify-around gap-1 sm:gap-1.5 relative z-10 my-0.5">
                  {(todaysLunch?.items || []).map((item, idx) => {
                    const itemStr = typeof item === 'string' ? item : (item?.name || String(item || ''))
                    if (!itemStr) return null;

                    const isHoliday = itemStr.toUpperCase().includes('CUMHURİYET') || itemStr.toUpperCase().includes('BAYRAM')
                    const isNoService = itemStr.toLowerCase().includes('bulunmamaktadır')

                    if (isHoliday) {
                      return (
                        <li key={idx} className="flex flex-col items-center justify-center text-center p-3 rounded-xl bg-red-950/70 border border-red-500/50 text-red-100 shadow-[0_0_20px_rgba(239,68,68,0.3)] my-auto">
                          <span className="text-2xl mb-1 animate-bounce">🇹🇷</span>
                          <span className="text-xs sm:text-sm font-black text-white">{itemStr}</span>
                          <span className="text-[9px] text-red-200 mt-0.5 font-mono uppercase tracking-wider">RESMİ TATİL</span>
                        </li>
                      )
                    }

                    if (isNoService) {
                      return (
                        <li key={idx} className="flex items-center justify-center p-3 rounded-xl bg-slate-900/60 border border-white/10 text-slate-300 italic text-xs text-center my-auto">
                          <span>ℹ️ {itemStr}</span>
                        </li>
                      )
                    }

                    const meta = getCourseMeta(itemStr, idx)

                    return (
                      <li key={idx} className="group flex items-center justify-between p-1.5 sm:p-2 px-2.5 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 border border-white/10 hover:border-amber-400/40 transition-all shadow-sm">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className={`w-1 h-5 rounded-full bg-gradient-to-b ${meta.color} shrink-0`}></div>
                          <span className="text-xs sm:text-sm font-bold text-white tracking-wide truncate">{itemStr}</span>
                        </div>
                        <span className={`text-[8px] sm:text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${meta.badge} border ${meta.border} shrink-0 ml-1.5`}>
                          {meta.tag}
                        </span>
                      </li>
                    )
                  })}
                  {(!todaysLunch?.items || todaysLunch.items.length === 0) && (
                    <p className="text-slate-400 italic bg-white/5 p-3 rounded-xl text-center text-xs">Günün menüsü henüz girilmedi.</p>
                  )}
                </ul>
              </div>

              {/* Alt Bilgi */}
              <div className="pt-1.5 border-t border-white/5 flex items-center justify-between text-[8px] sm:text-[9px] text-slate-400 font-mono">
                <span>HAMDULLAH EMİN PAŞA</span>
                <span className="text-amber-400/80">BESLENME PROGRAMI</span>
              </div>
            </div>
          </div>

          {/* MIDDLE: Weather & Cyber Mission Clock (50% Width) */}
          <div className="col-span-12 md:col-span-6 lg:col-span-6 xl:col-span-6 flex flex-col gap-2 sm:gap-2.5 min-h-0 justify-between">
            {/* Cyber Hava Durumu İstasyonu */}
            <div className="bg-slate-950/90 backdrop-blur-xl rounded-2xl p-2 sm:p-2.5 px-3 sm:px-4 border border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.15)] flex items-center justify-between shrink-0 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-cyan-400 to-blue-500"></div>
              <div className="pl-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-cyan-400">📍</span>
                  <h2 className="text-xs sm:text-sm font-black tracking-widest text-cyan-200 uppercase">ALANYA KAMPÜS</h2>
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">HAVA İSTASYONU</span>
                </div>
              </div>
              {weather ? (
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="text-2xl sm:text-3xl drop-shadow-[0_0_10px_rgba(255,200,0,0.5)]">{getWeatherIcon(weather.weathercode)}</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl sm:text-3xl font-black text-white leading-none tabular-nums drop-shadow">{Math.round(weather.temperature)}°C</span>
                    <span className="text-cyan-300 text-[10px] font-mono font-bold bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-500/30">{weather.windspeed} km/s</span>
                  </div>
                </div>
              ) : (
                <span className="text-slate-400 text-xs font-mono">Sensör Verisi Alınıyor...</span>
              )}
            </div>
            
            {/* CYBER MISSION CLOCK (Ekranın Merkez Odak Noktası) */}
            <div className="bg-slate-950/95 backdrop-blur-2xl rounded-2xl lg:rounded-3xl p-3 sm:p-5 lg:p-6 border border-cyan-500/40 shadow-[0_0_40px_rgba(6,182,212,0.2)] flex-1 flex flex-col items-center justify-center relative overflow-hidden group">
              {/* Köşe HUD Aksanları */}
              <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-cyan-400/80 pointer-events-none"></div>
              <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-cyan-400/80 pointer-events-none"></div>
              <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-cyan-400/80 pointer-events-none"></div>
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-cyan-400/80 pointer-events-none"></div>

              {/* Ortam Parlaması */}
              <div className="absolute w-72 h-72 sm:w-[26rem] sm:h-[26rem] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none animate-pulse"></div>

              {/* Dev Saat */}
              <div 
                className="relative z-10 flex items-baseline justify-center font-black tabular-nums tracking-tighter leading-none text-white whitespace-nowrap"
                style={{ fontSize: 'clamp(4.2rem, 9.2vw, 11rem)' }}
              >
                <span className="text-white drop-shadow-[0_0_35px_rgba(6,182,212,0.9)]">
                  {time.getHours().toString().padStart(2, '0')}
                </span>
                <span className="text-cyan-400 mx-1 sm:mx-1.5 animate-pulse drop-shadow-[0_0_20px_#06b6d4]">:</span>
                <span className="text-white drop-shadow-[0_0_35px_rgba(6,182,212,0.9)]">
                  {time.getMinutes().toString().padStart(2, '0')}
                </span>
                <div className="flex flex-col ml-2 sm:ml-3">
                  <span 
                    className="text-cyan-300 font-mono font-black drop-shadow-[0_0_15px_#06b6d4] opacity-95 leading-none"
                    style={{ fontSize: 'clamp(1.6rem, 3.2vw, 3.8rem)' }}
                  >
                    {time.getSeconds().toString().padStart(2, '0')}
                  </span>
                  <span className="text-[9px] font-mono tracking-widest text-cyan-400/80 text-right mt-0.5">SN</span>
                </div>
              </div>

              {/* Siber Tarih Kapsülü */}
              <div className="relative z-10 mt-3 sm:mt-4 lg:mt-5 px-4 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-400/40 shadow-[0_0_20px_rgba(6,182,212,0.25)] flex items-center gap-2">
                <span className="text-cyan-400 text-xs sm:text-sm">⚡</span>
                <span className="text-xs sm:text-sm md:text-base font-black text-cyan-100 tracking-[0.25em] uppercase font-mono">
                  {time.toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
              </div>
            </div>

            {/* Günün Sözü (Kompakt) */}
            {settings.quoteOfTheDay && (
              <div className="bg-slate-950/70 backdrop-blur-xl rounded-2xl p-2 sm:p-2.5 border border-indigo-500/30 shadow-lg text-center relative overflow-hidden shrink-0">
                 <p className="text-[11px] sm:text-xs font-medium text-slate-200 italic leading-snug px-3">
                   "{settings.quoteOfTheDay}"
                 </p>
              </div>
            )}
          </div>

          {/* RIGHT: Exam Mission Countdown HUD (25% Width) */}
          <div className="col-span-12 md:col-span-3 lg:col-span-3 xl:col-span-3 flex flex-col min-h-0">
            <div className="bg-slate-950/90 backdrop-blur-xl rounded-2xl lg:rounded-3xl p-2.5 sm:p-3.5 border border-fuchsia-500/30 shadow-[0_0_25px_rgba(217,70,239,0.12)] flex-1 flex flex-col justify-between relative overflow-hidden">
              {/* Köşe HUD Aksanları */}
              <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-fuchsia-400/70 pointer-events-none"></div>
              <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-fuchsia-400/70 pointer-events-none"></div>

              {/* Başlık */}
              <div className="flex items-center justify-between mb-2 sm:mb-2.5 pb-1.5 border-b border-fuchsia-500/20 relative z-10">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm sm:text-base text-fuchsia-400">🎯</span>
                  <h2 className="text-xs sm:text-sm font-black tracking-wider text-fuchsia-200 uppercase">SINAV GERİ SAYIM</h2>
                </div>
                <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30">
                  HEDEF 2027
                </span>
              </div>

              {/* Sınavlar Listesi */}
              <div className="flex flex-col gap-1.5 sm:gap-2 flex-1 justify-around my-0.5">
                {/* LGS */}
                <div className="bg-slate-900/60 rounded-xl p-1.5 sm:p-2 px-2.5 flex items-center justify-between border border-fuchsia-500/30 hover:border-fuchsia-400 shadow-sm transition-all">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-6 bg-gradient-to-b from-fuchsia-500 to-pink-500 rounded-full shadow-[0_0_8px_#ec4899]"></div>
                    <div className="flex flex-col">
                      <span className="text-xs sm:text-sm font-black text-white tracking-wider">LGS</span>
                      <span className="text-[8px] font-mono text-fuchsia-300">LİSE GİRİŞ</span>
                    </div>
                  </div>
                  {renderCountdown(settings.examDates?.lgs || '2027-06-13T09:00')}
                </div>

                {/* TYT */}
                <div className="bg-slate-900/60 rounded-xl p-1.5 sm:p-2 px-2.5 flex items-center justify-between border border-cyan-500/30 hover:border-cyan-400 shadow-sm transition-all">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-6 bg-gradient-to-b from-cyan-400 to-teal-400 rounded-full shadow-[0_0_8px_#06b6d4]"></div>
                    <div className="flex flex-col">
                      <span className="text-xs sm:text-sm font-black text-white tracking-wider">TYT</span>
                      <span className="text-[8px] font-mono text-cyan-300">YKS 1. OTURUM</span>
                    </div>
                  </div>
                  {renderCountdown(settings.examDates?.tyt || '2027-06-19T10:15')}
                </div>

                {/* AYT */}
                <div className="bg-slate-900/60 rounded-xl p-1.5 sm:p-2 px-2.5 flex items-center justify-between border border-blue-500/30 hover:border-blue-400 shadow-sm transition-all">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-6 bg-gradient-to-b from-blue-500 to-indigo-500 rounded-full shadow-[0_0_8px_#3b82f6]"></div>
                    <div className="flex flex-col">
                      <span className="text-xs sm:text-sm font-black text-white tracking-wider">AYT</span>
                      <span className="text-[8px] font-mono text-blue-300">ALAN YETERLİLİK</span>
                    </div>
                  </div>
                  {renderCountdown(settings.examDates?.ayt || '2027-06-20T10:15')}
                </div>

                {/* YDT */}
                <div className="bg-slate-900/60 rounded-xl p-1.5 sm:p-2 px-2.5 flex items-center justify-between border border-amber-500/30 hover:border-amber-400 shadow-sm transition-all">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-6 bg-gradient-to-b from-amber-400 to-orange-400 rounded-full shadow-[0_0_8px_#f59e0b]"></div>
                    <div className="flex flex-col">
                      <span className="text-xs sm:text-sm font-black text-white tracking-wider">YDT</span>
                      <span className="text-[8px] font-mono text-amber-300">YABANCI DİL</span>
                    </div>
                  </div>
                  {renderCountdown(settings.examDates?.ydt || '2027-06-20T15:45')}
                </div>
              </div>

              {/* Alt Bilgi */}
              <div className="pt-1.5 border-t border-white/5 flex items-center justify-between text-[8px] sm:text-[9px] text-slate-400 font-mono">
                <span>ÖSYM & MEB</span>
                <span className="text-fuchsia-400/80">CANLI SAYAÇ</span>
              </div>
            </div>
          </div>
          
        </div>
      </div>


      {/* UNIFIED FOOTER: Cyber Timetable + Marquee */}
      <div className="w-full shrink-0 bg-slate-950/95 backdrop-blur-2xl border-t border-cyan-500/20 z-50 flex flex-col shadow-[0_-10px_35px_rgba(0,0,0,0.7)]">
        <div className="w-full px-2 sm:px-3 py-1 sm:py-1.5 flex items-center gap-2">
          <div className="shrink-0 flex items-center gap-1.5 pr-2 border-r border-white/10">
            <span className="text-base sm:text-lg text-cyan-400 animate-pulse">⏱️</span>
            <div className="hidden md:flex flex-col">
              <span className="text-[9px] font-black tracking-wider text-cyan-300 uppercase font-mono">DERS</span>
              <span className="text-[7px] font-bold text-slate-400 font-mono">ZAMANI</span>
            </div>
          </div>
          
          <div className="flex-1 min-w-0 flex items-center gap-1 sm:gap-1.5 w-full justify-between">
            {activeTimetable.map((t, idx) => {
              let isCurrent = false;
              const isLunch = t.label && (t.label.toLowerCase().includes('yemek') || t.label.toLowerCase().includes('öğle'));
              const isBreak = t.label && (t.label.toLowerCase().includes('teneffüs') || isLunch);
              
              if (t.time && t.time.includes('-')) {
                const [startStr, endStr] = t.time.split('-').map(s => s.trim())
                const [sh, sm] = startStr.split(':').map(Number)
                const [eh, em] = endStr.split(':').map(Number)
                if (!isNaN(sh) && !isNaN(eh)) {
                  const startMin = sh * 60 + sm
                  const endMin = eh * 60 + em
                  if (currentMinutes >= startMin && currentMinutes <= endMin) {
                    isCurrent = true;
                  }
                }
              }
              
              let boxClass = 'bg-slate-900/50 border border-white/5';
              let textClass = 'text-slate-300';
              let timeClass = 'text-slate-400 font-mono';
              
              if (isCurrent && isLunch) {
                 boxClass = 'bg-gradient-to-r from-orange-500 to-amber-500 border-2 border-yellow-300 shadow-[0_0_20px_#f59e0b] scale-105 transform z-20 relative animate-pulse ring-2 ring-yellow-400';
                 textClass = 'text-white font-black';
                 timeClass = 'text-yellow-100 font-mono font-black';
              } else if (isCurrent && isBreak) {
                 boxClass = 'bg-gradient-to-r from-emerald-600 to-teal-500 border-2 border-emerald-300 shadow-[0_0_20px_#10b981] scale-105 transform z-20 relative animate-pulse ring-2 ring-emerald-400';
                 textClass = 'text-white font-black';
                 timeClass = 'text-emerald-100 font-mono font-black';
              } else if (isCurrent) {
                 boxClass = 'bg-gradient-to-r from-cyan-600 to-blue-600 border-2 border-cyan-300 shadow-[0_0_20px_#06b6d4] scale-105 transform z-20 relative animate-pulse ring-2 ring-cyan-400';
                 textClass = 'text-white font-black';
                 timeClass = 'text-cyan-100 font-mono font-black';
              } else if (isLunch) {
                 boxClass = 'bg-amber-950/30 border border-amber-500/30';
                 textClass = 'text-amber-200';
                 timeClass = 'text-amber-300/80 font-mono';
              } else if (isBreak) {
                 boxClass = 'bg-emerald-950/30 border border-emerald-500/30';
                 textClass = 'text-emerald-200';
                 timeClass = 'text-emerald-300/80 font-mono';
              }

              return (
                <div key={idx} className={`flex-1 min-w-0 flex flex-col items-center justify-center py-0.5 sm:py-1 px-0.5 rounded-lg transition-all duration-300 text-center ${boxClass}`}>
                  <span className={`font-bold text-[8px] sm:text-[9px] md:text-[10px] whitespace-nowrap truncate max-w-full ${textClass}`}>{t.label}</span>
                  <span className={`text-[8px] sm:text-[9px] md:text-[10px] tracking-tight whitespace-nowrap ${timeClass}`}>{t.time}</span>
                </div>
              )
            })}
          </div>
        </div>
        {/* Marquee Banner */}
        <div className="w-full border-t border-cyan-500/20 relative z-20">
          <LiveMarquee />
        </div>
      </div>

    </div>
  )
}
