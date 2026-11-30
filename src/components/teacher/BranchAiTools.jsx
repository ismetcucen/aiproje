import { useState, useMemo } from 'react'
import { useAuth } from '../../hooks/useAuth'

const BRANCH_AI_DATA = [
  {
    id: 'fen',
    name: 'Fen Bilimleri',
    icon: '🧪',
    color: 'from-emerald-500 to-teal-600',
    accentColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    description: 'Fizik, Kimya, Biyoloji, laboratuvar simülasyonları, 3D modelleme ve bilimsel veri analizi araçları.',
    categories: [
      {
        title: '🔬 Sanal Laboratuvar & Simülasyon',
        desc: 'Tehlikesiz ve etkileşimli deney ortamları',
        tools: [
          { name: 'PhET Interactive', url: 'https://phet.colorado.edu/tr/', desc: 'Colorado Üniversitesi interaktif fen ve fizik simülasyonları', tag: 'Ücretsiz', icon: '⚛️' },
          { name: 'Labster', url: 'https://www.labster.com/', desc: 'Gerçekçi 3D lise ve ortaokul sanal laboratuvarı', tag: 'Freemium', icon: '🧪' },
          { name: 'PraxiLabs', url: 'https://praxilabs.com/', desc: '3D fen deneyleri ve interaktif simülatörler', tag: 'Simülasyon', icon: '🥽' },
          { name: 'Tracker Video', url: 'https://physlets.org/tracker/', desc: 'Gerçek deney videolarından hareket ve grafik analizi', tag: 'Açık Kaynak', icon: '📹' }
        ]
      },
      {
        title: '🧬 3D Biyoloji, Anatomi & Çizim',
        desc: 'Hücre, organ ve ekosistem görselleştirme',
        tools: [
          { name: 'BioRender', url: 'https://biorender.com/', desc: 'Bilimsel şekil, hücre ve biyolojik diyagram çizim aracı', tag: 'Görselleme', icon: '🧬' },
          { name: 'Zygote Body', url: 'https://www.zygotebody.com/', desc: '3D tam katmanlı insan anatomisi inceleme', tag: '3D Anatomi', icon: '🫀' },
          { name: 'Merge EDU', url: 'https://mergeedu.com/', desc: 'Arttırılmış gerçeklik (AR) ile fen kavramları', tag: 'AR / VR', icon: '👓' }
        ]
      },
      {
        title: '📚 Bilimsel Araştırma & Literatür',
        desc: 'Bilimsel gerçekleri doğrulama ve makale özetleme',
        tools: [
          { name: 'SciSpace', url: 'https://typeset.io/', desc: 'Bilimsel makaleleri yapay zekaya sorarak özetleme', tag: 'YZ Araştırma', icon: '📑' },
          { name: 'Consensus AI', url: 'https://consensus.app/', desc: 'Bilimsel sorulara hakemli makalelerden kanıtlı cevaplar', tag: 'Kanıt Temelli', icon: '🔍' },
          { name: 'Perplexity AI', url: 'https://www.perplexity.ai/', desc: 'Kaynak referanslı derin bilimsel arama motoru', tag: 'AI Arama', icon: '🌐' }
        ]
      },
      {
        title: '📝 Ders Sunumu & Soru Hazırlama',
        desc: 'Etkileşimli fen dersi içerikleri',
        tools: [
          { name: 'Curipod AI', url: 'https://curipod.com/', desc: 'Saniyeler içinde interaktif anketli fen sunumu üretici', tag: 'Ders Sunumu', icon: '📊' },
          { name: 'Diffit', url: 'https://web.diffit.me/', desc: 'Her fen konusuna uygun seviyeli okuma ve soru kağıdı', tag: 'Öğretmen Dostu', icon: '📄' },
          { name: 'MagicSchool AI', url: 'https://www.magicschool.ai/', desc: 'Deney planı ve fen rubriği hazırlama asistanı', tag: 'Eğitim AI', icon: '🪄' }
        ]
      }
    ],
    prompts: [
      {
        title: '🧪 Güvenli Laboratuvar Deney Planı',
        desc: 'Kazanımla ilgili evde veya okulda uygulanabilir deney yönergesi üretir.',
        text: 'Ortaokul Fen Bilimleri dersinde "[KAZANIM_KODU_VE_ADI]" kazanımı için; öğrencilerin laboratuvar veya ev ortamında kolay bulunan malzemelerle yapabileceği güvenli, eğlenceli ve hipotez kurma odaklı bir deney föyü hazırla. Adım adım yönerge, güvenlik uyarıları ve deney sonu tartışma soruları içersin.'
      },
      {
        title: '🪐 Kavram Yanılgısı Avcısı (Sokratik)',
        desc: 'Öğrencilerin bu konudaki yaygın hatalarını ortaya çıkaracak mini senaryo.',
        text: 'Fen Bilimleri "[KONU_ADI]" konusunda ortaokul öğrencilerinin en sık düştüğü 3 yaygın kavram yanılgısını açıkla. Her yanılgı için öğrencilerin sınıf tartışmasında kendi çelişkilerini keşfetmelerini sağlayacak 1 adet Sokratik soru ve günlük hayat örneği yaz.'
      },
      {
        title: '📊 Fen Bilimsel Rapor Rubriği (Değerlendirme)',
        desc: 'Öğrencilerin deney raporlarını puanlamak için analitik rubrik oluşturur.',
        text: 'Fen Bilimleri dersi proje teslimi için 4 seviyeli (Başlangıç, Gelişmekte, Yetkin, İleri) analitik bir değerlendirme rubriği hazırla. Kriterler: Bilimsel Açıklama Doğruluğu, Yaratıcı Çözüm, Hipotez-Sonuç İlişkisi ve Sunum Düzeni.'
      }
    ]
  },
  {
    id: 'matematik',
    name: 'Matematik',
    icon: '📐',
    color: 'from-blue-600 to-indigo-700',
    accentColor: 'text-blue-700 bg-blue-50 border-blue-200',
    description: 'Geometri görselleştirme, 3D modelleme, adım adım denklem çözücüleri ve gerçek hayat problemleri.',
    categories: [
      {
        title: '📐 Geometri & Dinamik Görselleştirme',
        desc: 'Soyut kavramları somutlaştıran grafik araçları',
        tools: [
          { name: 'GeoGebra', url: 'https://www.geogebra.org/', desc: 'Geometri, cebir, 3D çizim ve dinamik matematik laboratuvarı', tag: 'Ücretsiz / MEB', icon: '📐' },
          { name: 'Desmos Graphing', url: 'https://www.desmos.com/calculator', desc: 'Hızlı grafik hesap makinesi ve animasyonlu fonksiyonlar', tag: 'Görselleştirme', icon: '📈' },
          { name: 'GeoGebra 3D', url: 'https://www.geogebra.org/3d', desc: 'Geometrik cisimler, hacim ve uzay geometri modelleme', tag: '3D Matematik', icon: '🧊' }
        ]
      },
      {
        title: '🧮 Adım Adım Problem Çözümü',
        desc: 'Çözüm yollarını açıklayan akıllı matematik motorları',
        tools: [
          { name: 'Wolfram Alpha', url: 'https://www.wolframalpha.com/', desc: 'Dünyanın en güçlü hesaplamalı bilgi motoru ve adım adım çözüm', tag: 'Akademik', icon: '🧠' },
          { name: 'Photomath', url: 'https://photomath.com/', desc: 'Kamerayla çekilen matematik denklemlerini adım adım çözer', tag: 'Adım Adım', icon: '📷' },
          { name: 'Symbolab', url: 'https://www.symbolab.com/', desc: 'Cebir, kesirler ve denklemler için pratik hesaplayıcı', tag: 'Matematik Motoru', icon: '🔢' }
        ]
      },
      {
        title: '🎮 Oyunlaştırma & Kavram Pekiştirme',
        desc: 'Matematik korkusunu yenen etkileşimli platformlar',
        tools: [
          { name: 'Brilliant.org', url: 'https://brilliant.org/', desc: 'Görsel mantık ve problem çözme odaklı interaktif kurslar', tag: 'Mantık & Akıl', icon: '💡' },
          { name: 'Mathletics', url: 'https://www.mathletics.com/', desc: 'Dünya çapında matematik yarışmaları ve alıştırma ligi', tag: 'Oyunlaştırma', icon: '🏆' },
          { name: 'Curipod AI Math', url: 'https://curipod.com/', desc: 'Matematik soru-cevap anketli canlı sınıf sunumları', tag: 'Canlı Sınıf', icon: '🎯' }
        ]
      }
    ],
    prompts: [
      {
        title: '🏙️ Gerçek Hayat Problem Senaryosu',
        desc: 'Öğrencinin "Bu matematik nerede işime yarayacak?" sorusuna yanıt veren hikayeler.',
        text: 'Ortaokul Matematik dersi "[KONU_ADI]" konusu için (Örn: Kesirler, Yüzdeler, Olasılık, Veri Analizi) öğrencilerin günlük hayatta karşılaşabileceği (Alışveriş, mimari tasarım, futbol istatistikleri, bütçe planlama) 3 farklı seviyede (Kolay, Orta, Beceri Temelli Yeni Nesil) gerçek yaşam problemi yaz.'
      },
      {
        title: '🧩 Matematiksel Hata Dedektifi',
        desc: 'Kasıtlı hatalı çözülmüş soru hazırlayarak öğrencinin hatayı bulmasını sağlar.',
        text: 'Matematik dersi "[KONU_ADI]" konusunda doğru bilinen yanlışları test eden bir "Hata Dedektifi" sorusu hazırla. Bir hayali öğrencinin adım adım çözümü olsun ve çözümün 3. adımında tipik bir işlem/kavram hatası yapılsın. Öğrenciden hatayı bulup doğru çözümü gerekçesiyle yazması istensin.'
      },
      {
        title: '🎲 Sınıf İçi Matematik Oyunu Taslağı',
        desc: 'Kağıt, zar veya sınıf ortamında oynanabilecek 15 dakikalık oyun.',
        text: '"[KONU_ADI]" konusunu pekiştirmek için sınıfta 15 dakikada gruplar halinde oynanabilecek, kart veya zar tabanlı bir matematik oyunu kurgula. Kuralları, kazanma şartını ve gerekli malzemeleri net bir dille belirt.'
      }
    ]
  },
  {
    id: 'turkce',
    name: 'Türkçe',
    icon: '🇹🇷',
    color: 'from-rose-500 to-red-700',
    accentColor: 'text-rose-700 bg-rose-50 border-rose-200',
    description: 'Yazma becerileri, okuma anlama, dilbilgisi, yaratıcı yazarlık ve metin analizi araçları.',
    categories: [
      {
        title: '✍️ Yazma, Düzeltme & Kelime Dağarcığı',
        desc: 'Yazılı anlatımı güçlendiren dil işleme araçları',
        tools: [
          { name: 'LanguageTool', url: 'https://languagetool.org/tr', desc: 'Türkçe yazım ve dilbilgisi denetleyicisi', tag: 'Ücretsiz / Türkçe', icon: '✏️' },
          { name: 'Quillbot', url: 'https://quillbot.com/', desc: 'Metin yeniden yazma, özetleme ve eşanlamlı kelime önerici', tag: 'Yazarlık', icon: '🪶' },
          { name: 'DeepL Write', url: 'https://www.deepl.com/write', desc: 'Cümle akışını ve anlatım bozukluklarını iyileştirme', tag: 'Akıcı Dil', icon: '📖' },
          { name: 'Smodin Türkçe', url: 'https://smodin.io/tr', desc: 'Paragraf oluşturucu, özetleyici ve kompozisyon asistanı', tag: 'Metin Üretici', icon: '📝' }
        ]
      },
      {
        title: '📄 Okuma & Belge Analizi',
        desc: 'Uzun metinleri ve hikayeleri soru-cevapla keşfetme',
        tools: [
          { name: 'ChatPDF', url: 'https://www.chatpdf.com/', desc: 'Herhangi bir Türkçe hikaye veya PDF belgesiyle sohbet etme', tag: 'PDF Soru-Cevap', icon: '💬' },
          { name: 'Humata AI', url: 'https://www.humata.ai/', desc: 'Metinleri hızlıca özetleyen ve ana fikir çıkaran asistan', tag: 'Özet Çıkarıcı', icon: '📑' },
          { name: 'Speechify', url: 'https://speechify.com/', desc: 'Yazılı metinleri doğal insan sesiyle Türkçe seslendirir', tag: 'Metin-Ses', icon: '🔊' }
        ]
      },
      {
        title: '🎨 Yaratıcı Hikaye & Dijital Eser',
        desc: 'Görsel hikaye kitapları ve yaratıcı yazarlık',
        tools: [
          { name: 'Canva Magic Story', url: 'https://www.canva.com/', desc: 'Resimli hikaye kitapları ve çizgi roman şablonları', tag: 'Tasarım', icon: '🎨' },
          { name: 'Storyteller AI', url: 'https://www.storyteller.ai/', desc: 'Öğrencinin belirlediği kahramanlarla interaktif masal kurgulayıcı', tag: 'Kurgu', icon: '🧚' },
          { name: 'Gamma App', url: 'https://gamma.app/', desc: 'Bir konu başlığından görsel metin bülteni ve e-dergi üretici', tag: 'Bülten / Dergi', icon: '📰' }
        ]
      }
    ],
    prompts: [
      {
        title: '📖 Yaratıcı Yazarlık Hikaye Başlatıcı (Story Starter)',
        desc: 'Öğrencilerin yazma tıkanıklığını kıran heyecanlı olay örgüsü.',
        text: 'Ortaokul Türkçe dersi için "[TEMA_VEYA_KAVRAM]" (Örn: Dostluk, Bilimkurgu, Tarih, Doğa) temalı, merak uyandırıcı 1 paragraflık bir "Giriş" bölümü yaz. Ardından öğrencinin hikayeyi tamamlaması için cevaplaması gereken 3 kritik soru ve kullanması zorunlu 4 deyim listele.'
      },
      {
        title: '🧐 5N1K ve Çıkarım Yapma Soru Seti',
        desc: 'Okuduğunu anlama ve satır arası anlam çıkarma soruları.',
        text: 'Ortaokul Türkçe dersi düzeyinde, milli kültürümüzü veya etik değerleri yansıtan 200 kelimelik özgün bir bilgilendirici metin yaz. Metnin ardından Bloom taksonomisine uygun: 2 adet doğrudan metinde bulunan (5N1K) soru, 2 adet örtük anlam/çıkarım sorusu ve 1 adet metnin ana fikri sorusu hazırla.'
      },
      {
        title: '🎭 Deyim & Atasözü Canlandırma Senaryosu',
        desc: 'Deyimlerin anlamını dramayla kavratacak kısa diyalog.',
        text: '"[DEYİM_VEYA_ATASÖZÜ]" (Örn: Küplere binmek, Etekleri zil çalmak) ifadesinin anlamını yanlış anlamalar üzerinden mizahi ve öğretici şekilde anlatan, 2 ortaokul öğrencisi arasında geçen 1 dakikalık kısa bir tiyatro/drama diyaloğu yaz.'
      }
    ]
  },
  {
    id: 'sosyal',
    name: 'Sosyal Bilgiler',
    icon: '🌍',
    color: 'from-amber-600 to-orange-700',
    accentColor: 'text-amber-800 bg-amber-50 border-amber-200',
    description: 'Tarihsel simülasyonlar, coğrafi harita ve bilgi sistemleri, vatandaşlık ve kültürel miras.',
    categories: [
      {
        title: '🗺️ Harita, Coğrafya & CBS',
        desc: 'Mekansal analiz ve interaktif dünya haritaları',
        tools: [
          { name: 'Google Earth Studio', url: 'https://www.google.com/earth/studio/', desc: '3D coğrafi keşif ve animasyonlu rota oluşturma', tag: '3D Keşif', icon: '🌐' },
          { name: 'ArcGIS Online', url: 'https://www.arcgis.com/', desc: 'Coğrafi Bilgi Sistemleri (CBS) ve tematik haritalar', tag: 'CBS / Harita', icon: '🗺️' },
          { name: 'Chronas', url: 'https://chronas.org/', desc: 'Tarih boyunca dünya sınırları ve olay haritası', tag: 'Tarihsel Harita', icon: '⏳' }
        ]
      },
      {
        title: '🏛️ Tarih & Kültürel Miras',
        desc: 'Geçmiş uygarlıklar ve tarihi şahsiyetlerle etkileşim',
        tools: [
          { name: 'Google Arts & Culture', url: 'https://artsandculture.google.com/', desc: 'Dünya müzelerini ve tarihi eserleri 360° sanal gezme', tag: 'Sanal Müze', icon: '🏛️' },
          { name: 'Historical Timeline AI', url: 'https://www.google.com/search?q=historical+timeline+generator+ai', desc: 'Tarihsel kronoloji ve neden-sonuç şemaları oluşturucu', tag: 'Zaman Tüneli', icon: '📜' },
          { name: 'Quizlet AI', url: 'https://quizlet.com/', desc: 'Tarih ve coğrafya kavram kartları ve hafıza oyunları', tag: 'Flashcard', icon: '🃏' }
        ]
      }
    ],
    prompts: [
      {
        title: '👑 Tarihi Kişi ile Sanal Röportaj Simülasyonu',
        desc: 'Öğrencilerin tarihi lider veya kaşiflerle soru-cevap yapması için prompt.',
        text: 'Sen [TARİHİ_KİŞİ_VEYA_UYGARLIK_LİDERİ] (Örn: Fatih Sultan Mehmet, İbn-i Sina, Piri Reis, Bilge Kağan)\'sin. Ortaokul öğrencisinin soracağı sorulara kendi döneminin bakış açısıyla, bilgece ve tarihi belgelere sadık kalarak yanıt ver. Öğrenciyle sohbet başlatmak için ilk olarak kendini tanıt ve dönemindeki en büyük hedefini söyle.'
      },
      {
        title: '🧭 Coğrafi Keşif & Seyahatname Görevi',
        desc: 'Öğrenciyi tarihi bir seyyah veya kaşif rolüne sokan yönerge.',
        text: 'Sosyal Bilgiler dersi "[ÜNİTE_ADI]" için bir seyahatname proje yönergesi hazırla. Öğrenci bir seyyah (Örn: Evliya Çelebi veya İbn Battuta) rolüne bürünsün; gittiği bölgenin iklimini, bitki örtüsünü, ekonomik faaliyetlerini ve insan yaşamını günlüğüne aktarsın. Puanlama kriterlerini de ekle.'
      }
    ]
  },
  {
    id: 'ingilizce',
    name: 'İngilizce (Yabancı Dil)',
    icon: '🇬🇧',
    color: 'from-violet-600 to-purple-700',
    accentColor: 'text-violet-700 bg-violet-50 border-violet-200',
    description: 'Speaking pratiği, yapay zeka telaffuz koçları, metin seviyelendirme ve dinleme materyalleri.',
    categories: [
      {
        title: '🗣️ Speaking & Canlı Konuşma Pratiği',
        desc: 'Utanmadan, 7/24 İngilizce konuşma arkadaşı',
        tools: [
          { name: 'TalkPal AI', url: 'https://talkpal.ai/', desc: 'GPT destekli dil öğrenme ve serbest diyalog sohbet arkadaşı', tag: 'Speaking', icon: '🎙️' },
          { name: 'Pi.ai', url: 'https://pi.ai/', desc: 'Sonsuz sabırla İngilizce konuşan ve sesli yanıt veren kişisel AI', tag: 'Sesli Sohbet', icon: '🎧' },
          { name: 'Gliglish', url: 'https://gliglish.com/', desc: 'Aksan ve telaffuz geribildirimi veren yapay zeka dil öğretmeni', tag: 'Diyalog', icon: '💬' }
        ]
      },
      {
        title: '🎯 Telaffuz & Aksan Koçu',
        desc: 'Öğrencinin konuşmasını hece hece analiz eden araçlar',
        tools: [
          { name: 'ELSA Speak', url: 'https://elsaspeak.com/', desc: 'Dünyanın en iyi yapay zeka telaffuz ve fonetik analiz aracı', tag: 'Telaffuz', icon: '🎯' },
          { name: 'SpeechCoach.io', url: 'https://speechcoach.io/', desc: 'Akıcılık, duraklama ve konuşma hızı analizi', tag: 'Akıcılık', icon: '⏱️' }
        ]
      },
      {
        title: '📑 Seviyelendirilmiş Materyal Üretimi',
        desc: 'A1-A2-B1 seviyesine göre anında okuma parçası',
        tools: [
          { name: 'Diffit for Teachers', url: 'https://web.diffit.me/', desc: 'Herhangi bir konuyu CEFR (A1, A2, B1) seviyesine göre uyarlar', tag: 'Seviye Uyarlama', icon: '📊' },
          { name: 'Twee', url: 'https://twee.com/', desc: 'İngilizce öğretmenleri için YouTube videosundan anında test ve boşluk doldurma', tag: 'Video-Test', icon: '🎬' },
          { name: 'ElevenLabs', url: 'https://elevenlabs.io/', desc: 'Doğal ana dili İngilizce olan farklı aksanlarda dinleme parçası üretimi', tag: 'Listening', icon: '🔊' }
        ]
      }
    ],
    prompts: [
      {
        title: '☕ Real-Life Roleplay (Cafe / Airport / Hotel)',
        desc: 'Öğrenciyle A2 seviyesinde İngilizce rol yapma diyaloğu.',
        text: 'You are a friendly British waiter at a London cafe. The student is an A2-level English learner ordering lunch. Speak in short, clear sentences. Ask what they want to eat and drink. If they make a grammar mistake, gently correct them in parentheses and keep the conversation going!'
      },
      {
        title: '📝 Leveled Reading Passage with Vocabulary (A2 Level)',
        desc: 'Konuyla ilgili hedef kelimeleri içeren okuma ve alıştırma.',
        text: 'Write an engaging 150-word reading passage suitable for 6th grade Turkish students (CEFR A2 Level) about "[TOPIC]" (e.g. Extreme Sports, Animals, Space Travel). Bold 6 target vocabulary words. Follow the passage with 4 comprehension questions (True/False & Multiple Choice) and a vocabulary matching exercise.'
      }
    ]
  },
  {
    id: 'din',
    name: 'Din Kültürü ve Ahlak Bilgisi',
    icon: '🕌',
    color: 'from-cyan-600 to-blue-800',
    accentColor: 'text-cyan-800 bg-cyan-50 border-cyan-200',
    description: 'Değerler eğitimi, ahlaki muhakeme, kıssalar, infografik ve kavram haritaları.',
    categories: [
      {
        title: '📖 Değerler Eğitimi & Kıssalar',
        desc: 'Ahlaki ikilemler ve değer analizi',
        tools: [
          { name: 'Canva Education', url: 'https://www.canva.com/education/', desc: 'Ahlak ve değerler temalı infografik ve pano tasarımı', tag: 'Görsel Tasarım', icon: '🎨' },
          { name: 'Gamma App', url: 'https://gamma.app/', desc: 'Peygamberlerin hayatı ve güzel ahlak bültenleri', tag: 'Bülten / Sunum', icon: '📜' },
          { name: 'Kahoot AI', url: 'https://kahoot.com/', desc: 'Kavram ve bilgi yarışmaları hazırlayıcı', tag: 'İnteraktif Yarışma', icon: '🏆' }
        ]
      }
    ],
    prompts: [
      {
        title: '⚖️ Ahlaki İkilem ve Değerler Tartışması',
        desc: 'Öğrencileri adalet, dürüstlük ve empati üzerine düşündüren olay.',
        text: 'Ortaokul Din Kültürü ve Ahlak Bilgisi dersi "[KAZANIM_ADI]" için öğrencilerin sınıfta tartışabileceği günlük hayattan gerçekçi bir "Ahlaki İkilem Senaryosu" yaz. Senaryonun ardından öğrencilerin vicdan, empati ve dürüstlük çerçevesinde tartışması için 3 düşündürücü soru ekle.'
      },
      {
        title: '🌱 Güzel Ahlak ve Dayanışma Projesi',
        desc: 'Öğrencilerin okulda veya çevresinde uygulayabileceği iyilik projesi.',
        text: '"Yardımlaşma ve Paylaşma" konusu doğrultusunda, ortaokul öğrencilerinin 1 hafta boyunca okulda veya ailelerinde uygulayabileceği somut bir "İyilik Günlüğü / Paylaşma Kumbarası" etkinlik planı hazırla.'
      }
    ]
  },
  {
    id: 'bilisim',
    name: 'Bilişim & Robotik',
    icon: '💻',
    color: 'from-slate-700 to-indigo-900',
    accentColor: 'text-indigo-800 bg-indigo-50 border-indigo-200',
    description: 'Blok tabanlı yapay zeka modelleri, kod editörleri, robotik simülatörler ve yaratıcı içerik.',
    categories: [
      {
        title: '🤖 Blok Tabanlı Yapay Zeka & Model Eğitimi',
        desc: 'Kamera ve sesle çalışan yapay zeka projeleri',
        tools: [
          { name: 'Teachable Machine', url: 'https://teachablemachine.withgoogle.com/', desc: 'Google ile kodsuz görüntü, ses ve poz tanıma modeli eğitme', tag: 'Google / Ücretsiz', icon: '👁️' },
          { name: 'PictoBlox AI', url: 'https://pictoblox.ai/', desc: 'Scratch tabanlı yapay zeka, görüntü işleme ve robotik blokları', tag: 'Blok Kodlama', icon: '🧩' },
          { name: 'mBlock AI', url: 'https://mblock.makeblock.com/', desc: 'Arduino ve yapay zeka blokları ile akıllı sistemler', tag: 'Robotik', icon: '🦾' }
        ]
      },
      {
        title: '🕹️ Robotik Simülasyon & Kodlama',
        desc: 'Fiziksel kite ihtiyaç duymadan sanal robot programlama',
        tools: [
          { name: 'VEXcode VR', url: 'https://vr.vex.com/', desc: 'Sanal 3D oyun alanında sensörlü robot programlama', tag: 'Simülasyon', icon: '🏎️' },
          { name: 'Tinkercad Circuits', url: 'https://www.tinkercad.com/circuits', desc: 'Arduino, LED ve sensör devre simülatörü', tag: 'Devre Tasarımı', icon: '⚡' },
          { name: 'Replit AI', url: 'https://replit.com/', desc: 'Tarayıcı üzerinden çalışan yapay zeka destekli kodlama ortamı', tag: 'Python / Web', icon: '💻' }
        ]
      }
    ],
    prompts: [
      {
        title: '🧩 Algoritmik Problem Çözme Görevi',
        desc: 'Öğrencinin adım adım algoritma ve akış şeması kurmasını sağlayan senaryo.',
        text: 'Ortaokul Bilişim dersinde "[KODLAMA_KAVRAMI]" (Örn: Döngüler, Koşul İfadeleri, Değişkenler) konusunu pekiştirmek için günlük hayattan bir algoritma problemi (Örn: Akıllı Trafik Işığı veya Otomatik Sera Sulama) kurgula. Öğrencinin yazması gereken sözde kod (pseudocode) adımlarını ve test durumlarını belirle.'
      }
    ]
  }
]

export default function BranchAiTools() {
  const { profile } = useAuth()
  const isAdmin = profile?.role === 'admin' || profile?.email === 'vildan@ohep.edu.tr'

  // Öğretmenin branşını tespit et
  const detectedBranchId = useMemo(() => {
    const profBranch = (profile?.branch || '').toLowerCase()
    if (!profBranch) return null
    if (profBranch.includes('fen')) return 'fen'
    if (profBranch.includes('mat')) return 'matematik'
    if (profBranch.includes('türk') || profBranch.includes('turk')) return 'turkce'
    if (profBranch.includes('sosyal') || profBranch.includes('tarih')) return 'sosyal'
    if (profBranch.includes('ing') || profBranch.includes('ingilizce')) return 'ingilizce'
    if (profBranch.includes('din')) return 'din'
    if (profBranch.includes('bilişim') || profBranch.includes('bilisim') || profBranch.includes('robot')) return 'bilisim'
    return null
  }, [profile?.branch])

  // Admin veya branşı atanmamış kullanıcılar için sekme seçimi
  const [activeTabBranchId, setActiveTabBranchId] = useState(null)

  // Aktif branş ID: Branş öğretmeni ise doğrudan tespit edilen branş; Admin/branşsız ise seçilen sekme
  const selectedBranchId = useMemo(() => {
    if (!isAdmin && detectedBranchId) {
      return detectedBranchId
    }
    return activeTabBranchId || detectedBranchId || 'fen'
  }, [isAdmin, detectedBranchId, activeTabBranchId])

  const [searchTerm, setSearchTerm] = useState('')
  const [copiedPromptIdx, setCopiedPromptIdx] = useState(null)

  const activeBranch = useMemo(() => {
    return BRANCH_AI_DATA.find(b => b.id === selectedBranchId) || BRANCH_AI_DATA[0]
  }, [selectedBranchId])

  // Arama filtreleme
  const filteredCategories = useMemo(() => {
    if (!activeBranch || !activeBranch.categories) return []
    if (!searchTerm.trim()) return activeBranch.categories

    const query = searchTerm.toLowerCase()
    return activeBranch.categories.map(cat => {
      const matchingTools = (cat.tools || []).filter(t => 
        (t.name || '').toLowerCase().includes(query) || 
        (t.desc || '').toLowerCase().includes(query) || 
        (t.tag || '').toLowerCase().includes(query)
      )
      return {
        ...cat,
        tools: matchingTools
      }
    }).filter(cat => cat.tools && cat.tools.length > 0)
  }, [activeBranch, searchTerm])

  const handleCopyPrompt = async (text, idx) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
      } else {
        throw new Error('Clipboard API unavailable')
      }
    } catch {
      try {
        const textarea = document.createElement('textarea')
        textarea.value = text
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      } catch (err) {
        console.warn('Clipboard copy failed:', err)
      }
    }
    setCopiedPromptIdx(idx)
    setTimeout(() => setCopiedPromptIdx(null), 2500)
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-16">
      
      {/* Üst Karşılama Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-indigo-900/50">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
                <span>🤖</span> Branşa Özel Yapay Zeka Eğitim Kütüphanesi
              </span>
              {profile?.branch && (
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-bold px-3 py-1 rounded-full">
                  Branşınız: {profile.branch}
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Eğitimde Yapay Zeka Araçları & Prompt Merkezi
            </h1>
            <p className="text-slate-400 text-sm max-w-2xl leading-relaxed">
              Derslerinizde kullanabileceğiniz en güncel simülasyon, görselleştirme, metin analizi ve soru üretici araçları. Kendi branşınızın araçlarını inceleyebilir veya diğer branşların interaktif içeriklerini keşfedebilirsiniz.
            </p>
          </div>

          {/* Hızlı Arama */}
          <div className="w-full md:w-72 bg-white/10 backdrop-blur-md p-1.5 rounded-2xl border border-white/20">
            <input 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Araç veya kavram ara... (Örn: 3D, ses, test)"
              className="w-full bg-transparent text-white placeholder-slate-400 text-xs sm:text-sm px-3 py-2 outline-none"
            />
          </div>
        </div>

        {/* Branş Seçim Butonları / Sabit Branş Bilgisi */}
        <div className="flex items-center gap-2 overflow-x-auto pt-6 custom-scrollbar pb-1">
          {isAdmin || !detectedBranchId ? (
            BRANCH_AI_DATA.map(branch => {
              const isSelected = branch.id === selectedBranchId
              const isTeacherBranch = branch.id === detectedBranchId
              return (
                <button
                  key={branch.id}
                  onClick={() => { setActiveTabBranchId(branch.id); setSearchTerm(''); }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap border ${
                    isSelected
                      ? 'bg-white text-slate-900 border-white shadow-lg shadow-indigo-500/20 scale-105'
                      : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <span>{branch.icon}</span>
                  <span>{branch.name}</span>
                  {isTeacherBranch && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isSelected ? 'bg-indigo-100 text-indigo-700' : 'bg-emerald-500/20 text-emerald-300'}`}>
                      Sizin Branş
                    </span>
                  )}
                </button>
              )
            })
          ) : (
            <div className="flex items-center gap-2.5 px-5 py-2.5 bg-white text-slate-900 border border-white rounded-2xl font-bold text-xs sm:text-sm shadow-md">
              <span className="text-xl">{activeBranch?.icon}</span>
              <span>Branşınız: {activeBranch?.name}</span>
              <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-semibold">
                Aktif Ders
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Aktif Branş Başlığı */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${activeBranch?.color || 'from-indigo-600 to-purple-600'} flex items-center justify-center text-2xl text-white shadow-md`}>
            {activeBranch?.icon}
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-800">{activeBranch?.name} İçin Yapay Zeka Araçları</h2>
            <p className="text-xs text-slate-500">{activeBranch?.description}</p>
          </div>
        </div>

        <div className="text-xs text-slate-500 font-medium bg-slate-100 px-3 py-1.5 rounded-xl self-start sm:self-auto">
          ↗ Bağlantılar yeni sekmede açılır
        </div>
      </div>

      {/* ARAÇ KARTLARI */}
      {filteredCategories.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
          <span className="text-4xl block mb-2">🔍</span>
          <p className="text-slate-700 font-bold">Aradığınız kriterde araç bulunamadı.</p>
          <p className="text-slate-400 text-xs mt-1">Lütfen farklı bir anahtar kelime ile deneyin veya aramayı temizleyin.</p>
          <button 
            onClick={() => setSearchTerm('')} 
            className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors"
          >
            Aramayı Temizle
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredCategories.map((category, catIdx) => (
            <div key={catIdx} className="space-y-4">
              <div className="flex items-center gap-2">
                <h3 className="font-black text-slate-800 text-base md:text-lg">{category.title}</h3>
                <span className="text-xs text-slate-400">({category.desc})</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.tools.map((tool, toolIdx) => (
                  <div 
                    key={toolIdx}
                    className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2.5">
                          <span className="text-2xl p-2 rounded-xl bg-slate-50 group-hover:bg-indigo-50 transition-colors">{tool.icon}</span>
                          <div>
                            <h4 className="font-bold text-slate-800 text-sm group-hover:text-indigo-600 transition-colors">{tool.name}</h4>
                            <span className="text-[10px] font-semibold text-slate-400">{tool.tag}</span>
                          </div>
                        </div>
                        <span className="text-xs text-slate-300 group-hover:text-indigo-500 transition-colors font-bold">↗</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed mb-4">
                        {tool.desc}
                      </p>
                    </div>

                    <a 
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full text-center py-2 px-3 rounded-xl bg-slate-50 hover:bg-indigo-600 text-slate-700 hover:text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 border border-slate-100 hover:border-indigo-600 shadow-sm"
                    >
                      <span>Araca Git</span>
                      <span className="text-[10px]">↗</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* BRANŞA ÖZEL HAZIR PROMPT (KOMUT) ŞABLONLARI */}
      {activeBranch?.prompts && activeBranch.prompts.length > 0 && (
        <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-slate-50 rounded-3xl p-6 sm:p-8 border border-indigo-100 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🪄</span>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-slate-800">
                {activeBranch?.name} Dersi İçin Hazır AI Prompt (Komut) Şablonları
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                ChatGPT, Gemini veya Claude'a yapıştırarak saniyeler içinde zengin eğitim içerikleri üretebilirsiniz. Tek tıkla kopyalayın ve köşeli parantezli alanları kendi konunuza göre düzenleyin.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeBranch.prompts.map((p, pIdx) => (
              <div key={pIdx} className="bg-white rounded-2xl p-5 border border-indigo-100 shadow-sm flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-slate-800 text-sm mb-1.5 flex items-center gap-1.5">
                    <span>💡</span> {p.title}
                  </h4>
                  <p className="text-xs text-slate-500 mb-3 leading-relaxed">
                    {p.desc}
                  </p>
                  <div className="bg-slate-50 rounded-xl p-3 text-[11px] text-slate-700 font-mono border border-slate-200/60 leading-relaxed mb-4 max-h-36 overflow-y-auto custom-scrollbar">
                    {p.text}
                  </div>
                </div>

                <button
                  onClick={() => handleCopyPrompt(p.text, pIdx)}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm ${
                    copiedPromptIdx === pIdx
                      ? 'bg-emerald-600 text-white'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white active:scale-95'
                  }`}
                >
                  <span>{copiedPromptIdx === pIdx ? '✓' : '📋'}</span>
                  <span>{copiedPromptIdx === pIdx ? 'Panoya Kopyalandı!' : 'Komutu Kopyala'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  )
}
