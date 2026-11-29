// src/data/branchCurriculum.js
// MEB Ortaokul 5, 6, 7, 8. Sınıf Branş Kazanımları ve Yapay Zeka Proje Şablonları

export const BRANCHES = [
  { id: 'turkce', name: 'Türkçe', icon: '📚', color: 'from-blue-600 to-indigo-600', lightColor: 'bg-blue-50 text-blue-700 border-blue-200' },
  { id: 'matematik', name: 'Matematik', icon: '📐', color: 'from-amber-500 to-orange-600', lightColor: 'bg-amber-50 text-amber-700 border-amber-200' },
  { id: 'fen', name: 'Fen Bilimleri', icon: '🔬', color: 'from-emerald-600 to-teal-600', lightColor: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { id: 'sosyal', name: 'Sosyal Bilgiler', icon: '🌍', color: 'from-rose-600 to-pink-600', lightColor: 'bg-rose-50 text-rose-700 border-rose-200' },
  { id: 'ingilizce', name: 'İngilizce', icon: '🇬🇧', color: 'from-purple-600 to-violet-600', lightColor: 'bg-purple-50 text-purple-700 border-purple-200' },
  { id: 'din', name: 'Din Kültürü ve Ahlak Bilgisi', icon: '🕊️', color: 'from-cyan-600 to-blue-600', lightColor: 'bg-cyan-50 text-cyan-700 border-cyan-200' },
];

export const PROJECT_TYPES = {
  comic: { id: 'comic', name: 'Resimli Çizgi Hikaye & Kitapçık', icon: '📖', badgeColor: 'bg-amber-100 text-amber-800 border-amber-200' },
  newspaper: { id: 'newspaper', name: 'Dönem Gazetesi & Röportaj', icon: '📰', badgeColor: 'bg-blue-100 text-blue-800 border-blue-200' },
  report: { id: 'report', name: 'Bilim & İcat / Deney Raporu', icon: '🔬', badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  problem_solver: { id: 'problem_solver', name: 'Girişimcilik & Problem Çözme Dosyası', icon: '💡', badgeColor: 'bg-purple-100 text-purple-800 border-purple-200' },
  travel_guide: { id: 'travel_guide', name: 'Dijital Gezi Rehberi & Broşür', icon: '🗺️', badgeColor: 'bg-rose-100 text-rose-800 border-rose-200' }
};

export const BRANCH_CURRICULUM = {
  fen: {
    '5': [
      {
        unit: '1. Ünite: Güneş, Dünya ve Ay',
        outcomes: [
          {
            id: 'fen_5_1_1',
            code: 'F.5.1.1',
            title: 'Güneş’in Yapısı ve Özellikleri',
            description: 'Güneş’in geometrik şeklini ve temel özelliklerini kavrar.',
            templates: [
              {
                id: 'tmpl_fen5_gunes_dergi',
                title: 'Güneş Kâşifleri: Uzay Bilim Dergisi',
                projectType: 'newspaper',
                description: 'Güneş’e sanal keşif gezisi düzenleyen astronot ekibi olarak Güneş’in yapısını ve sıcaklığını anlatan 1 sayfalık bilim dergisi manşeti tasarla.',
                aiPrompt: 'Sen 5. sınıf Fen Bilimleri dersi için Güneş konusunu anlatan eğlenceli bir astrofizikçisin. Öğrencinin Güneşin katmanları, ısısı ve şekli hakkındaki bilgilerini bir gazete/dergi formatına dökeceksin.'
              },
              {
                id: 'tmpl_fen5_gunes_cizgiroman',
                title: 'Ateş Topuna Yolculuk: Bilim Kurgu Çizgi Romanı',
                projectType: 'comic',
                description: 'Öğrenci bir uzay gemisi kaptanı rolüne girer. Güneş lekeleri ve manyetik fırtınalarla karşılaşan mürettebatın 3 sahnelik heyecanlı çizgi romanını AI ile yazar.',
                aiPrompt: 'Sen bir bilimkurgu yazarı ve Fen öğretmenisin. Öğrenciye Güneşin özellikleri hakkında sorular sorarak heyecanlı 3 sahnelik diyaloglar oluşturmasına yardım et.'
              }
            ]
          },
          {
            id: 'fen_5_1_2',
            code: 'F.5.1.2',
            title: 'Ay’ın Yapısı ve Evreleri',
            description: 'Ay’ın temel evrelerini ve Dünya ile etkileşimini modelleştirir.',
            templates: [
              {
                id: 'tmpl_fen5_ay_deney',
                title: 'Karanlıktan Aydınlığa: Ay Evreleri Deney & Gözlem Günlüğü',
                projectType: 'report',
                description: 'Evdeki basit malzemelerle (fener, top vb.) Ay evrelerini simüle eden deney raporu ve uzay gözlem bülteni hazırla.',
                aiPrompt: 'Öğrenciye Ayın 4 ana evresini (Yeni Ay, İlk Dördün, Dolunay, Son Dördün) hatırlatacak sorular sor ve deney adımlarını düzenlemesine yardım et.'
              }
            ]
          }
        ]
      },
      {
        unit: '2. Ünite: Canlılar Dünyası',
        outcomes: [
          {
            id: 'fen_5_2_1',
            code: 'F.5.2.1',
            title: 'Canlıların Sınıflandırılması ve Mikroskobik Canlılar',
            description: 'Canlıları sınıflandırır, mikroskobik canlıların yarar ve zararlarını açıklar.',
            templates: [
              {
                id: 'tmpl_fen5_mikro_cizgiroman',
                title: 'Mikro Evrenin Gizli Kahramanları',
                projectType: 'comic',
                description: 'Sütten yoğurt yapan faydalı bakteriler ile mikroskop altında yaşayan canlıların eğlenceli ve öğretici çizgi hikayesini yaz.',
                aiPrompt: 'Öğrencinin yararlı ve zararlı bakterileri bir süper kahraman hikayesine dönüştürmesine rehberlik et.'
              }
            ]
          }
        ]
      }
    ],
    '6': [
      {
        unit: '2. Ünite: Vücudumuzdaki Sistemler',
        outcomes: [
          {
            id: 'fen_6_2_1',
            code: 'F.6.2.1',
            title: 'Destek ve Hareket Sistemi & Sindirim Sistemi',
            description: 'Kemik, eklem ve kas çeşitlerini açıklar; sindirim sistemi organlarını ve görevlerini modelleştirir.',
            templates: [
              {
                id: 'tmpl_fen6_sindirim_cizgiroman',
                title: 'Bir Lokmanın İnanılmaz Vücut Seyahati',
                projectType: 'comic',
                description: 'Ağızdan başlayıp ince bağırsağa kadar uzanan sindirim yolculuğunu bir elmanın gözünden anlatan resimli macera kitabı hazırla.',
                aiPrompt: 'Öğrenciye sindirim organlarını (mide, pankreas, karaciğer, ince bağırsak) sırasıyla ve görevleriyle kurgulaması için rehberlik et.'
              },
              {
                id: 'tmpl_fen6_kemik_icat',
                title: 'Biyonik İskelet: Geleceğin Destek Zırhı Tasarımı',
                projectType: 'report',
                description: 'İnsan kemik ve eklem yapısından ilham alarak yaralanmış sporcular için biyonik dış iskelet icat raporu tasarla.',
                aiPrompt: 'Biyomimikri ve insan anatomisi prensiplerini kullanarak öğrencinin bir medikal icat raporu kurgulamasına yardım et.'
              }
            ]
          }
        ]
      },
      {
        unit: '4. Ünite: Madde ve Isı',
        outcomes: [
          {
            id: 'fen_6_4_1',
            code: 'F.6.4.1',
            title: 'Isı Yalıtımı ve Yalıtım Malzemeleri',
            description: 'Isı yalıtımının önemini tartışır ve alternatif ısı yalıtım malzemeleri tasarlar.',
            templates: [
              {
                id: 'tmpl_fen6_isi_yapit',
                title: 'Eko-Ev Isı Yalıtım Mühendisliği Dosyası',
                projectType: 'problem_solver',
                description: 'Kutup soğuklarında veya çöl sıcağında enerji harcamadan içeriyi ılık tutan akıllı bir ev yalıtım projesi oluştur.',
                aiPrompt: 'Öğrencinin strafor, yün, ahşap gibi yalıtım malzemelerini kullanarak mimari bir yalıtım projesi hazırlamasına destek ol.'
              }
            ]
          }
        ]
      }
    ],
    '7': [
      {
        unit: '2. Ünite: Hücre ve Bölünmeler',
        outcomes: [
          {
            id: 'fen_7_2_1',
            code: 'F.7.2.1',
            title: 'Hücre ve Organelleri',
            description: 'Bitki ve hayvan hücresini ayırt eder; mitokondri, ribozom, kloroplast gibi organellerin görevlerini kavrar.',
            templates: [
              {
                id: 'tmpl_fen7_hucre_fabrika',
                title: 'Organeller Şehri: Hücre Fabrikası Yönetim Raporu',
                projectType: 'problem_solver',
                description: 'Hücreyi devasa bir kente benzet: Çekirdek (Belediye), Mitokondri (Enerji Santrali), Ribozom (Üretim Bandı). Arıza çıkan bir organeli tamir etme kurgusu yaz.',
                aiPrompt: 'Öğrenciye bitki ve hayvan hücreleri arasındaki farkları ve organel görevlerini analoji yoluyla kavrat.'
              },
              {
                id: 'tmpl_fen7_mitoz_cizgiroman',
                title: 'Mitoz Bölünme: İkizlerin Doğuşu Çizgi Romanı',
                projectType: 'comic',
                description: 'Kromozomların kutuplara çekilişini ve hücre bölünmesini mizahi bir çizgi hikayeyle görselleştir.',
                aiPrompt: 'Mitoz bölünmenin evrelerini aksiyon dolu bir kurguya dönüştür.'
              }
            ]
          }
        ]
      }
    ],
    '8': [
      {
        unit: '2. Ünite: DNA ve Genetik Kod',
        outcomes: [
          {
            id: 'fen_8_2_1',
            code: 'F.8.2.1',
            title: 'DNA, Gen, Nükleotid ve Mutasyon / Modifikasyon',
            description: 'DNA’nın yapısını, nükleotid dizilimini ve mutasyon ile modifikasyon arasındaki farkları analiz eder.',
            templates: [
              {
                id: 'tmpl_fen8_dna_dedektif',
                title: 'Genetik Dedektiflik Dosyası: Mutasyon mu Modifikasyon mu?',
                projectType: 'report',
                description: 'Olay yeri inceleme dedektifi gibi davranarak Van kedisinin gözleri, Himalaya tavşanı ve orak hücre anemisi vakalarını çözen bir genetik vaka raporu hazırla.',
                aiPrompt: 'Öğrenciye nükleotid eşleşmelerini ve çevre şartları ile genetik değişim arasındaki farkı analiz ettir.'
              }
            ]
          }
        ]
      }
    ]
  },
  turkce: {
    '5': [
      {
        unit: '1. Tema: Sözcükte Anlam ve Deyimler',
        outcomes: [
          {
            id: 'turkce_5_1_1',
            code: 'T.5.1.1',
            title: 'Deyim ve Atasözlerinin Metne Katkısı',
            description: 'Deyim ve atasözlerinin metnin anlamına olan katkısını açıklar.',
            templates: [
              {
                id: 'tmpl_turkce5_deyim_cizgiroman',
                title: 'Deyimler Canlanıyor: Resimli Deyim Hikayesi',
                projectType: 'comic',
                description: 'Etekleri zil çalmak, Gözden düşmek veya Pireyi deve yapmak deyimlerinin gerçek olduğu komik bir çizgi hikaye oluştur.',
                aiPrompt: 'Öğrencinin seçtiği 3 deyimi mecaz ve gerçek anlam çelişkisiyle eğlenceli bir hikayeye dönüştürmesine rehberlik et.'
              }
            ]
          }
        ]
      }
    ],
    '6': [
      {
        unit: '2. Tema: Metin Türleri ve Hikaye Unsurları',
        outcomes: [
          {
            id: 'turkce_6_2_1',
            code: 'T.6.2.1',
            title: 'Hikaye Unsurlarını Kullanarak Yazma',
            description: 'Kurgusal metin oluşturur, hikaye unsurlarını dengeli biçimde kullanır.',
            templates: [
              {
                id: 'tmpl_turkce6_kurgu_kitap',
                title: 'Zaman Kapsülü: Resimli Macera Kitapçığı',
                projectType: 'comic',
                description: 'Geçmişten günümüze açılan gizemli bir sandığı bulan iki arkadaşın macerasını serim-düğüm-çözüm bölümleriyle yaz.',
                aiPrompt: 'Öğrenciye karakter tanıtımı, mekan betimlemesi ve olay örgüsü basamaklarında Sokratik sorular sorarak destek ol.'
              }
            ]
          }
        ]
      }
    ],
    '7': [
      {
        unit: '3. Tema: Fikir Yazıları ve Röportaj',
        outcomes: [
          {
            id: 'turkce_7_3_1',
            code: 'T.7.3.1',
            title: 'Röportaj ve Söyleşi Türlerini Kullanma',
            description: 'Bir konuyu araştırarak röportaj ve söyleşi metni kurgular.',
            templates: [
              {
                id: 'tmpl_turkce7_roportaj_gazete',
                title: 'Edebiyat Bülteni: Bir Yazarla Hayali Röportaj',
                projectType: 'newspaper',
                description: 'Ömer Seyfettin veya Halide Edip Adıvar ile hayali bir röportaj yaparak edebiyat bülteni sayfası tasarla.',
                aiPrompt: 'Öğrencinin yazara soracağı soruları derinleştirmesine ve yazarın üslubuna uygun cevaplar türetmesine yardımcı ol.'
              }
            ]
          }
        ]
      }
    ],
    '8': [
      {
        unit: '4. Tema: Mantık, Muhakeme ve Münazara',
        outcomes: [
          {
            id: 'turkce_8_4_1',
            code: 'T.8.4.1',
            title: 'Argüman Üretme ve Düşünceyi Geliştirme',
            description: 'Tanımlama ve karşılaştırmalardan yararlanarak ikna edici metin yazar.',
            templates: [
              {
                id: 'tmpl_turkce8_munazara_dosyasi',
                title: 'Büyük Münazara: Yapay Zeka ve İnsan Yaratıcılığı',
                projectType: 'problem_solver',
                description: 'Karşıt görüşleri çürüten, kanıt ve örneklerle desteklenmiş ikna edici bir savunma ve düşünce yazısı hazırla.',
                aiPrompt: 'Öğrencinin argümanlarını güçlendirmesi için karşıt antitezler sun ve mantık hatalarını düzeltmesini sağla.'
              }
            ]
          }
        ]
      }
    ]
  },
  matematik: {
    '5': [
      {
        unit: '2. Ünite: Kesirler ve Kesirlerle İşlemler',
        outcomes: [
          {
            id: 'mat_5_2_1',
            code: 'M.5.2.1',
            title: 'Birim Kesirler ve Kesirleri Karşılaştırma',
            description: 'Kesir kavramını modeller üzerinden yorumlar, günlük hayatla ilişkilendirir.',
            templates: [
              {
                id: 'tmpl_mat5_pizza_kafe',
                title: 'Matematiksel Pizza & Pasta Kafe Menüsü',
                projectType: 'problem_solver',
                description: 'Öğrenci bir pizza restoranı açar; 1/2, 3/4, 5/8 dilimlik siparişlerin porsiyon ve hesap tablosunu kurgular.',
                aiPrompt: 'Öğrenciye kesirleri görselleştirmesi ve eğlenceli müşteri sipariş problemleri üretmesi için rehberlik et.'
              }
            ]
          }
        ]
      }
    ],
    '6': [
      {
        unit: '3. Ünite: Oran ve Ondalık Gösterim',
        outcomes: [
          {
            id: 'mat_6_3_1',
            code: 'M.6.3.1',
            title: 'Çoklukları Karşılaştırmada Oran Kullanımı',
            description: 'İki çokluğun birbirine oranını belirler ve oranları modeller.',
            templates: [
              {
                id: 'tmpl_mat6_tarif_mimari',
                title: 'Usta Aşçının Gizli Karışım Oranları',
                projectType: 'report',
                description: '20 kişilik bir şölen için yemek tarifindeki oranları matematiksel olarak hesaplayıp menü kartı yap.',
                aiPrompt: 'Öğrencinin oran-orantı problemlerini aşçılık senaryosunda çözmesine destek ver.'
              }
            ]
          }
        ]
      }
    ],
    '7': [
      {
        unit: '4. Ünite: Yüzdeler ve Kâr-Zarar Hesapları',
        outcomes: [
          {
            id: 'mat_7_4_1',
            code: 'M.7.4.1',
            title: 'Yüzde, Kâr, İndirim ve Faiz Hesapları',
            description: 'Yüzde hesaplamalarını gerçek hayat kâr, zarar ve KDV problemlerinde kullanır.',
            templates: [
              {
                id: 'tmpl_mat7_girisimci_kafe',
                title: 'Genç Girişimci: Mağaza Sezon İndirim Kataloğu',
                projectType: 'problem_solver',
                description: 'Bir spor mağazası kur; alış fiyatı, %25 kâr, %10 KDV ve sezon sonu %30 indirimli satış fiyatlarını hesaplayan broşür hazırla.',
                aiPrompt: 'Öğrencinin gerçekçi matematiksel maliyet hesapları yapmasına ve finansal okuryazarlık kazanmasına yardım et.'
              }
            ]
          }
        ]
      }
    ],
    '8': [
      {
        unit: '1. Ünite: Çarpanlar ve Katlar (EBOB - EKOK)',
        outcomes: [
          {
            id: 'mat_8_1_1',
            code: 'M.8.1.1',
            title: 'EBOB ve EKOK Problemleri',
            description: 'İki doğal sayının EBOB ve EKOK değerlerini problem durumlarında kullanır.',
            templates: [
              {
                id: 'tmpl_mat8_ebob_lojistik',
                title: 'Uzay Üssü Lojistik Planı: Sefer Saatleri & Konteyner Eşitleme',
                projectType: 'report',
                description: 'Mars ve Ay üslerine kalkan uzay mekiklerinin aynı anda kalkış saatlerini ve eşit paketleme planını çöz.',
                aiPrompt: 'Öğrencinin EBOB ve EKOK mantığını uzay kargo lojistiği kurgusunda adım adım uygulamasına rehberlik et.'
              }
            ]
          }
        ]
      }
    ]
  },
  sosyal: {
    '5': [
      {
        unit: '2. Ünite: Kültür ve Miras',
        outcomes: [
          {
            id: 'sosyal_5_2_1',
            code: 'SB.5.2.1',
            title: 'Anadolu ve Mezopotamya Uygarlıkları',
            description: 'Sümerler, Hititler, Frigler ve Lidyalıların insanlık tarihine katkılarını değerlendirir.',
            templates: [
              {
                id: 'tmpl_sosyal5_frig_gazete',
                title: 'Antik Çağ Postası: Frigya ve Sümer Günlüğü',
                projectType: 'newspaper',
                description: 'Tarihte ilk parayı basan Lidyalılar veya tekerleği icat eden Sümerlerin yaşadığı dönemin manşet gazetesini hazırla.',
                aiPrompt: 'Öğrenciye antik uygarlıkların buluşlarını gazete haberine dönüştürmesi için rehberlik et.'
              }
            ]
          }
        ]
      }
    ],
    '6': [
      {
        unit: '2. Ünite: Tarihe Yolculuk',
        outcomes: [
          {
            id: 'sosyal_6_2_1',
            code: 'SB.6.2.1',
            title: 'İlk Türk Devletleri ve İpek Yolu',
            description: 'İlk Türk devletlerinin yaşam tarzlarını ve İpek Yolu ticaretinin kültürel etkisini inceler.',
            templates: [
              {
                id: 'tmpl_sosyal6_ipekyolu_rehber',
                title: 'Kervansaraydan Saraya: İpek Yolu Seyahatnamesi',
                projectType: 'travel_guide',
                description: 'Semerkant’tan Buhara’ya giden bir kervan tüccarının gözünden kervansaraylar ve ticaret yollarını tanıtan seyahat rehberi yaz.',
                aiPrompt: 'Öğrencinin İpek Yolu coğrafyasını ve Türk kültürünü görsel betimlemelerle anlatmasını sağla.'
              }
            ]
          }
        ]
      }
    ],
    '7': [
      {
        unit: '2. Ünite: Türk Tarihinde Yolculuk (Osmanlı Devleti)',
        outcomes: [
          {
            id: 'sosyal_7_2_1',
            code: 'SB.7.2.1',
            title: 'Osmanlı Devleti’nin Kuruluş ve Fethi',
            description: 'Osmanlı’nın beylikten imparatorluğa dönüşmesini sağlayan politikaları kavrar.',
            templates: [
              {
                id: 'tmpl_sosyal7_fatih_roportaj',
                title: '1453 Zafer Postası: Fatih Sultan Mehmet ile Özel Röportaj',
                projectType: 'newspaper',
                description: 'İstanbul’un fethinin ertesi sabahı sarayda Fatih Sultan Mehmet ile yapılmış tarihi bir röportaj ve fetih bülteni tasarla.',
                aiPrompt: 'Öğrencinin Şahi topları, gemilerin karadan yürütülmesi konularını soru-cevaplarla aktarmasına yardım et.'
              }
            ]
          }
        ]
      }
    ],
    '8': [
      {
        unit: '2. Ünite: Millî Uyanış: Bağımsızlık Yolunda Adımlar',
        outcomes: [
          {
            id: 'inkilap_8_2_1',
            code: 'İTA.8.2.1',
            title: 'Kurtuluş Savaşı ve Millî Mücadele Dönemi',
            description: 'Kuvâ-yı Millîye’nin oluşumunu ve Kurtuluş Savaşı cephelerindeki kahramanlıkları analiz eder.',
            templates: [
              {
                id: 'tmpl_inkilap8_istiklal_gazete',
                title: 'İstiklal Matbuatı: Cepheden Zafer Manşetleri',
                projectType: 'newspaper',
                description: 'Sakarya Meydan Muharebesi veya Çanakkale Zaferi sırasında cephedeki askerlerin kahramanlığını anlatan tarihi bülten oluştur.',
                aiPrompt: 'Öğrenciye milli mücadele ruhunu ve Mustafa Kemal Paşa’nın liderliğini anlatan derinlikli bir gazete hazırlat.'
              }
            ]
          }
        ]
      }
    ]
  },
  ingilizce: {
    '5': [
      {
        unit: 'Unit 3: Games and Hobbies',
        outcomes: [
          {
            id: 'ing_5_3_1',
            code: 'E.5.3.1',
            title: 'Expressing Likes, Dislikes and Abilities',
            description: 'Hobileri ve yetenekleri (can/can’t) İngilizce ifade eder.',
            templates: [
              {
                id: 'tmpl_ing5_superhero_comic',
                title: 'My Superhero Club: Comic Book in English',
                projectType: 'comic',
                description: 'Create a comic book introducing 3 superheroes with their special skills and hobbies in English.',
                aiPrompt: 'You are an English language tutor for 5th graders. Help student construct correct simple present tense and can/can’t sentences in English.'
              }
            ]
          }
        ]
      }
    ],
    '6': [
      {
        unit: 'Unit 6: Occupations',
        outcomes: [
          {
            id: 'ing_6_6_1',
            code: 'E.6.6.1',
            title: 'Talking about Professions and Daily Routines',
            description: 'Meslekleri ve günlük işleri İngilizce anlatır.',
            templates: [
              {
                id: 'tmpl_ing6_jobs_magazine',
                title: 'Dream Jobs: Careers of the Future Magazine',
                projectType: 'newspaper',
                description: 'Write an English feature article about 3 exciting future professions (Space Doctor, AI Robotic Trainer).',
                aiPrompt: 'Encourage student to use job vocabulary and daily routine expressions in English.'
              }
            ]
          }
        ]
      }
    ],
    '7': [
      {
        unit: 'Unit 7: Dreams and Predictions for the Future',
        outcomes: [
          {
            id: 'ing_7_7_1',
            code: 'E.7.7.1',
            title: 'Making Predictions (Will / Won’t)',
            description: 'Geleceğe dair tahminlerde bulunur ("In 2050, cars will fly").',
            templates: [
              {
                id: 'tmpl_ing7_future_newspaper',
                title: 'Future Times: The Year 2075 News Report',
                projectType: 'newspaper',
                description: 'Design a futuristic English newspaper reporting on flying cars and robot pets using will/won’t.',
                aiPrompt: 'Assist student in using future tense (will/won’t) and creative future vocabulary in proper English.'
              }
            ]
          }
        ]
      }
    ],
    '8': [
      {
        unit: 'Unit 4: On the Phone',
        outcomes: [
          {
            id: 'ing_8_4_1',
            code: 'E.8.4.1',
            title: 'Phone Conversations and Booking',
            description: 'Telefonda randevu alma, bilet ayırtma ve diyalog kurma.',
            templates: [
              {
                id: 'tmpl_ing8_travel_guide',
                title: 'Global Traveler: Hotel Booking & City Guide',
                projectType: 'travel_guide',
                description: 'Create a London or New York travel guide including realistic phone booking dialogues.',
                aiPrompt: 'Guide the 8th grade student to write polite phone dialogues and tourist brochures in English.'
              }
            ]
          }
        ]
      }
    ]
  },
  din: {
    '5': [
      {
        unit: '3. Ünite: Adap ve Nezaket',
        outcomes: [
          {
            id: 'din_5_3_1',
            code: 'DKAB.5.3.1',
            title: 'Nezaket Kuralları ve İletişim Adabı',
            description: 'Selamlaşma ve saygı gibi temel nezaket kurallarını kavrar.',
            templates: [
              {
                id: 'tmpl_din5_nezaket_afis',
                title: 'Gönül Köprüsü: Nezaket ve Sevgi Hareketi Afişi',
                projectType: 'comic',
                description: 'Okulda ve sokakta nezaket kurallarını uygulayan bir çocuğun resimli erdem hikayesini yaz.',
                aiPrompt: 'Öğrencinin nezaket sözcüklerini kurgusal bir hikayede işlemesine rehberlik et.'
              }
            ]
          }
        ]
      }
    ],
    '6': [
      {
        unit: '3. Ünite: Zararlı Alışkanlıklar ve Sağlık',
        outcomes: [
          {
            id: 'din_6_3_1',
            code: 'DKAB.6.3.1',
            title: 'Zararlı Alışkanlıklardan Korunma ve Beden Sağlığı',
            description: 'İslam dininin can ve akıl sağlığını korumaya verdiği önemi analiz eder.',
            templates: [
              {
                id: 'tmpl_din6_saglik_kampanya',
                title: 'Temiz Akıl, Sağlıklı Yaşam: Sosyal Sorumluluk Kampanyası',
                projectType: 'problem_solver',
                description: 'Gençleri zararlı alışkanlıklardan korumayı hedefleyen etkileyici bir kampanya bildirisi tasarla.',
                aiPrompt: 'Öğrencinin akıl ve beden sağlığının korunmasıyla ilgili ayet ve hadisleri sosyal bir projede değerlendirmesine yardım et.'
              }
            ]
          }
        ]
      }
    ],
    '7': [
      {
        unit: '2. Ünite: Hac ve Kurban',
        outcomes: [
          {
            id: 'din_7_2_1',
            code: 'DKAB.7.2.1',
            title: 'Hac İbadetinin Anlamı ve Mekanları',
            description: 'Kâbe, Arafat mekanlarını ve ihram kavramını tanır.',
            templates: [
              {
                id: 'tmpl_din7_hac_rehber',
                title: 'Kutsal İklim: Hac İbadeti Rehberi ve Günlüğü',
                projectType: 'travel_guide',
                description: 'Hacca giden bir hacının Kabe tavafı ve Arafat vakfesini anlattığı manevi seyahatname hazırla.',
                aiPrompt: 'Hac ibadetinin adımlarını ve kardeşlik bilincini anlatan bir rehber yazmasına yardımcı ol.'
              }
            ]
          }
        ]
      }
    ],
    '8': [
      {
        unit: '2. Ünite: Zekât ve Sadaka',
        outcomes: [
          {
            id: 'din_8_2_1',
            code: 'DKAB.8.2.1',
            title: 'Zekât ve Sadakanın Toplumsal Faydaları',
            description: 'Toplumsal dayanışma, yardımlaşma ve infak kültürünü analiz eder.',
            templates: [
              {
                id: 'tmpl_din8_iyilik_vakfi',
                title: 'İyilik Hareketi: Sadaka Taşı ve Paylaşma Vakfı Projesi',
                projectType: 'problem_solver',
                description: 'Osmanlı’daki sadaka taşları geleneğini modern dijital çağa taşıyan bir yardımlaşma projesi ve broşürü tasarla.',
                aiPrompt: 'Öğrencinin sosyal adalet, paylaşma ve infak kavramlarını somut bir projeye dökmesine destek ver.'
              }
            ]
          }
        ]
      }
    ]
  }
};
