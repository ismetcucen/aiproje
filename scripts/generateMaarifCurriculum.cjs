// scripts/generateMaarifCurriculum.js
const fs = require('fs');

const raw = JSON.parse(fs.readFileSync('/tmp/maarif_data.json'));

function splitOutcomes(rawText, branch, unitTitle, grade) {
  if (!rawText) return [];
  const codeMatches = [...rawText.matchAll(/(?:^|\s|\>)([A-ZÇĞİÖŞÜ]{1,4}\.[\d\.\w\-]+)\.\s*/g)];
  if (codeMatches.length === 0) return [];
  const results = [];
  for (let i = 0; i < codeMatches.length; i++) {
    const code = codeMatches[i][1];
    const startIdx = codeMatches[i].index + codeMatches[i][0].length;
    const endIdx = (i + 1 < codeMatches.length) ? codeMatches[i + 1].index : rawText.length;
    let text = rawText.slice(startIdx, endIdx).trim();
    text = text.replace(/^[^\w\sÇĞİÖŞÜçğıöşü]+/, "").trim();
    const subIdx = text.search(/\s+[a-zçğıöşü]\)\s+/i);
    if (subIdx !== -1) {
      text = text.slice(0, subIdx).trim();
    }
    text = text.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    if (text.length > 3) {
      results.push({ code, title: text });
    }
  }

  // For language subjects (turkce, ingilizce), select core 3-4 representative outcomes per theme
  if (branch === 'turkce' && results.length > 5) {
    // Pick representative outcomes: 1 Dinleme/İzleme (T.D.), 1 Okuma (T.O.), 1 Konuşma (T.K.), 1 Yazma (T.Y.)
    const td = results.find(o => o.code.startsWith('T.D.')) || results[0];
    const to = results.find(o => o.code.startsWith('T.O.')) || results[1];
    const tk = results.find(o => o.code.startsWith('T.K.')) || results[2];
    const ty = results.find(o => o.code.startsWith('T.Y.')) || results[3];
    return [td, to, tk, ty].filter(Boolean);
  }

  if (branch === 'ingilizce' && results.length > 5) {
    // Pick 3-4 representative outcomes
    const l = results.find(o => o.code.includes('.L')) || results[0];
    const r = results.find(o => o.code.includes('.R')) || results[1];
    const w = results.find(o => o.code.includes('.W')) || results[2];
    const s = results.find(o => o.code.includes('.S')) || results[3];
    return [l, r, w, s].filter(Boolean);
  }

  return results;
}

function getProjectTemplates(outcome, unitTitle, branch, grade) {
  const code = outcome.code;
  const title = outcome.title;

  if (branch === 'fen') {
    return [
      {
        id: `tmpl_${code.toLowerCase().replace(/[^a-z0-9]/g, '_')}_1`,
        title: `${unitTitle.split(':')[1]?.trim() || 'Bilim'}: Araştırma & Deney Bülteni`,
        projectType: 'newspaper',
        description: `Öğrenci bu kazanıma yönelik "${title}" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.`,
        aiPrompt: `Sen ${grade}. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye "${title}" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et.`
      },
      {
        id: `tmpl_${code.toLowerCase().replace(/[^a-z0-9]/g, '_')}_2`,
        title: `Bilim Kurgu Çizgi Romanı: ${title.slice(0, 35)}...`,
        projectType: 'comic',
        description: `Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.`,
        aiPrompt: `Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin "${title}" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et.`
      }
    ];
  } else if (branch === 'matematik') {
    return [
      {
        id: `tmpl_${code.toLowerCase().replace(/[^a-z0-9]/g, '_')}_1`,
        title: `Matematik Dedektifleri: ${unitTitle.split(':')[1]?.trim() || 'Akıl Oyunları'} Dosyası`,
        projectType: 'problem_solver',
        description: `Gerçek yaşam senaryosunda "${title}" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.`,
        aiPrompt: `Sen ${grade}. sınıf Matematik Maarif Modeli koçusun. Öğrenciye "${title}" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür.`
      },
      {
        id: `tmpl_${code.toLowerCase().replace(/[^a-z0-9]/g, '_')}_2`,
        title: `Sayıların & Geometrinin Dünyası Gazetesi`,
        projectType: 'newspaper',
        description: `Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.`,
        aiPrompt: `Öğrencinin "${title}" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla.`
      }
    ];
  } else if (branch === 'turkce') {
    return [
      {
        id: `tmpl_${code.toLowerCase().replace(/[^a-z0-9]/g, '_')}_1`,
        title: `${unitTitle.split(':')[1]?.trim() || 'Edebiyat'}: Resimli Öykü & Çizgi Kitapçık`,
        projectType: 'comic',
        description: `Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.`,
        aiPrompt: `Sen ${grade}. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin "${title}" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et.`
      },
      {
        id: `tmpl_${code.toLowerCase().replace(/[^a-z0-9]/g, '_')}_2`,
        title: `Kültür & Edebiyat Dergisi: Yazarın Kaleminden`,
        projectType: 'newspaper',
        description: `Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.`,
        aiPrompt: `Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol.`
      }
    ];
  } else if (branch === 'sosyal') {
    return [
      {
        id: `tmpl_${code.toLowerCase().replace(/[^a-z0-9]/g, '_')}_1`,
        title: `Tarih & Kültür Gazetesi: ${unitTitle.split(':')[1]?.trim() || 'Zaman Yolcusu'}`,
        projectType: 'newspaper',
        description: `Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.`,
        aiPrompt: `Sen ${grade}. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye "${title}" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor.`
      },
      {
        id: `tmpl_${code.toLowerCase().replace(/[^a-z0-9]/g, '_')}_2`,
        title: `Kâşifin Dijital Gezi & Miras Rehberi`,
        projectType: 'travel_guide',
        description: `Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.`,
        aiPrompt: `Öğrencinin "${title}" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla.`
      }
    ];
  } else if (branch === 'ingilizce') {
    return [
      {
        id: `tmpl_${code.toLowerCase().replace(/[^a-z0-9]/g, '_')}_1`,
        title: `English Teen Explorer Magazine: ${unitTitle.replace(/&amp;/g, '&')}`,
        projectType: 'newspaper',
        description: `Create an illustrated English newsletter with articles, dialogues, and fun facts related to "${title.slice(0, 45)}...".`,
        aiPrompt: `You are an encouraging English coach for ${grade}th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for "${title}" through friendly interactive questions.`
      },
      {
        id: `tmpl_${code.toLowerCase().replace(/[^a-z0-9]/g, '_')}_2`,
        title: `Illustrated English Comic Strip: Everyday Conversations`,
        projectType: 'comic',
        description: `Write a 4-panel English dialogue between characters applying the theme's key phrases.`,
        aiPrompt: `Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them.`
      }
    ];
  } else {
    // din
    return [
      {
        id: `tmpl_${code.toLowerCase().replace(/[^a-z0-9]/g, '_')}_1`,
        title: `${unitTitle.split(':')[1]?.trim() || 'Ahlak ve Değerler'} Araştırma Dosyası`,
        projectType: 'report',
        description: `"${title}" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.`,
        aiPrompt: `Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin "${title}" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et.`
      },
      {
        id: `tmpl_${code.toLowerCase().replace(/[^a-z0-9]/g, '_')}_2`,
        title: `Medeniyet & Kültür Mirası Broşürü`,
        projectType: 'travel_guide',
        description: `İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.`,
        aiPrompt: `Öğrencinin "${title}" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol.`
      }
    ];
  }
}

// 8th Grade Maarif Curriculum Units (Authoritative from TYMM)
const grade8Data = {
  fen: [
    {
      unit: '1. Ünite: Mevsimler Ve İklim',
      outcomes: [
        { code: 'FB.8.1.1', title: 'Mevsimlerin oluşumuna yönelik tahmin yürütebilme', description: 'Dünya’nın dönme ekseninin eğikliği ve Güneş etrafındaki dolanımı ile mevsimler arasındaki ilişkiyi inceler.' },
        { code: 'FB.8.1.2', title: 'İklim ve hava olayları arasındaki farkı açıklayabilme', description: 'Hava olayları ile iklim arasındaki temel kavramları ve küresel iklim değişikliğini analiz eder.' }
      ]
    },
    {
      unit: '2. Ünite: Yaşamı Kolaylaştıran Kuvvet',
      outcomes: [
        { code: 'FB.8.2.1', title: 'Basit makinelerin sağladığı avantajları modelleyebilme', description: 'Kaldıraç, makara, eğik düzlem gibi basit makinelerin kuvvet kazancı ve iş kolaylığını kavrar.' },
        { code: 'FB.8.2.2', title: 'Basit makineleri bir araya getirerek bileşik sistem tasarlayabilme', description: 'Günlük hayatta kullanılan bileşik makineleri analiz eder ve özgün tasarım önerir.' }
      ]
    },
    {
      unit: '3. Ünite: Yaşamın Gizemi (DNA ve Genetik Kod)',
      outcomes: [
        { code: 'FB.8.3.1', title: 'DNA’nın yapısını ve genetik kod mekanizmasını açıklayabilme', description: 'Nükleotid, gen, DNA ve kromozom kavramları arasındaki ilişkiyi şematize eder.' },
        { code: 'FB.8.3.2', title: 'Kalıtım ve mutasyon-modifikasyon süreçlerini karşılaştırabilme', description: 'Genetik varyasyon, adaptasyon ve doğal seçilim süreçlerine dair çıkarımlarda bulunur.' }
      ]
    },
    {
      unit: '4. Ünite: Madde ve Periyodik Tablo',
      outcomes: [
        { code: 'FB.8.4.1', title: 'Periyodik tablonun tarihsel gelişimini ve özelliklerini değerlendirebilme', description: 'Elementlerin periyodik sistemdeki grup ve periyot özelliklerini analiz eder.' },
        { code: 'FB.8.4.2', title: 'Fiziksel ve kimyasal değişimleri ayırt edebilme', description: 'Kimyasal tepkimeler ve kütlenin korunumu yasasını deneylerle inceler.' }
      ]
    }
  ],
  matematik: [
    {
      unit: '1.Tema: Sayılar Ve Nicelikler (Çarpanlar ve Katlar / Üslü İfadeler)',
      outcomes: [
        { code: 'MAT.8.1.1', title: 'Pozitif tam sayıların çarpanlarını ve asal çarpanlarını belirleyebilme', description: 'EBOB ve EKOK kavramlarını gerçek yaşam problemlerinde kullanır.' },
        { code: 'MAT.8.1.2', title: 'Tam sayıların tam sayı kuvvetlerini hesaplayabilme ve bilimsel gösterimi kullanabilme', description: 'Çok büyük ve çok küçük sayıları bilimsel gösterimle ifade eder.' }
      ]
    },
    {
      unit: '2.Tema: Cebirsel Düşünme Ve Değişimler',
      outcomes: [
        { code: 'MAT.8.2.1', title: 'Cebirsel ifadeleri çarpanlarına ayırabilme ve özdeşlikleri modelleyebilme', description: 'Tam kare ve iki kare farkı özdeşliklerini geometrik modellerle açıklar.' },
        { code: 'MAT.8.2.2', title: 'Birinci dereceden bir bilinmeyenli denklemleri ve doğrusal ilişkileri çözebilme', description: 'Doğrunun eğimi ve grafik yorumlaması yapar.' }
      ]
    },
    {
      unit: '3.Tema: Geometrik Şekiller ve Nicelikler',
      outcomes: [
        { code: 'MAT.8.3.1', title: 'Üçgenlerde kenarortay, açıortay ve yükseklik bağıntılarını uygulayabilme', description: 'Pisagor bağıntısını modelleyerek problem çözer.' },
        { code: 'MAT.8.3.2', title: 'Geometrik cisimlerin yüzey alanı ve hacim bağıntılarını hesaplayabilme', description: 'Dik dairesel silindir, piramit ve koni modellerini inceler.' }
      ]
    }
  ],
  turkce: [
    {
      unit: '1. Tema: İletişim Ve Sosyal İlişkiler',
      outcomes: [
        { code: 'T.8.1.1', title: 'Metnin ana fikrini ve yardımcı fikirlerini çözümleyebilme', description: 'Okuduğu metindeki örtük anlamları ve yazarın bakış açısını değerlendirir.' },
        { code: 'T.8.1.2', title: 'Düşünceyi geliştirme yollarını ve anlatım biçimlerini kullanarak metin üretebilme', description: 'Tanımlama, karşılaştırma, tanık gösterme gibi yolları etkin kullanır.' }
      ]
    },
    {
      unit: '2. Tema: Millî Mücadele ve Vatan Sevgisi',
      outcomes: [
        { code: 'T.8.2.1', title: 'Tarihî ve edebî metinlerdeki millî ve manevi değerleri yorumlayabilme', description: 'Karakterlerin duygu dünyasını ve dönemin şartlarını analiz eder.' },
        { code: 'T.8.2.2', title: 'Özgün bir deneme veya hikaye kaleme alabilme', description: 'Yazım kurallarına ve anlatım zenginliğine uygun metin kurgular.' }
      ]
    }
  ],
  sosyal: [
    {
      unit: '1. Ünite: Bir Kahraman Doğuyor (Mustafa Kemal’in Hayatı)',
      outcomes: [
        { code: 'İNK.8.1.1', title: 'Mustafa Kemal’in çocukluk ve öğrenim hayatının kişilik gelişimine etkisini analiz edebilme', description: 'Selanik’in sosyal ve kültürel ortamını ve Mustafa Kemal’in fikir hayatını kavrar.' },
        { code: 'İNK.8.1.2', title: 'Mustafa Kemal’in askerlik hayatındaki ilk başarılarını değerlendirebilme', description: 'Trablusgarp, Balkan Savaşları ve Çanakkale Zaferi’ndeki liderlik rollerini inceler.' }
      ]
    },
    {
      unit: '2. Ünite: Millî Mücadele ve Bağımsızlık Yolu',
      outcomes: [
        { code: 'İNK.8.2.1', title: 'Mondros Ateşkes Antlaşması ve Kuva-yı Millîye hareketini değerlendirebilme', description: 'Genelgeler, kongreler ve TBMM’nin açılış sürecindeki millî iradeyi analiz eder.' },
        { code: 'İNK.8.2.2', title: 'Kurtuluş Savaşı cephelerindeki kahramanlıkları ve antlaşmaları yorumlayabilme', description: 'Doğu, Güney ve Batı cephesi muharebeleri ile Lozan Barış Antlaşması’nı kavrar.' }
      ]
    }
  ],
  ingilizce: [
    {
      unit: 'Theme 1: Friendship & Personal Life',
      outcomes: [
        { code: 'ENG.8.1.1', title: 'Students can accept and refuse invitations giving reasons', description: 'Making offers, accepting and refusing politely in personal communication.' },
        { code: 'ENG.8.1.2', title: 'Students can describe personal characteristics and habits', description: 'Expressing preferences and personal traits in everyday English.' }
      ]
    },
    {
      unit: 'Theme 2: Teen Life & Science',
      outcomes: [
        { code: 'ENG.8.2.1', title: 'Students can discuss scientific achievements and technological inventions', description: 'Expressing opinions about science, future inventions, and daily routines.' }
      ]
    }
  ],
  din: [
    {
      unit: '1. Ünite: Kader İnancı',
      outcomes: [
        { code: 'DKAB.8.1.1', title: 'Kader ve kaza kavramlarını evrendeki yasalarla ilişkilendirebilme', description: 'Fiziksel, biyolojik ve toplumsal yasaların evrendeki düzenle ilişkisini değerlendirir.' },
        { code: 'DKAB.8.1.2', title: 'İnsanın iradesi ve kader arasındaki ilişkiyi çözümleyebilme', description: 'Tevekkül, rızık, ecel ve ömür kavramlarını doğru anlayarak açıklar.' }
      ]
    },
    {
      unit: '2. Ünite: Zekât ve Sadaka',
      outcomes: [
        { code: 'DKAB.8.2.1', title: 'İslam’ın paylaşma ve yardımlaşmaya verdiği önemi değerlendirebilme', description: 'Zekât, infak ve sadakanın bireysel ve toplumsal faydalarını analiz eder.' }
      ]
    }
  ]
};

// Compile full BRANCH_CURRICULUM
const outputCurriculum = {};

for (const b of ['turkce', 'matematik', 'fen', 'sosyal', 'ingilizce', 'din']) {
  outputCurriculum[b] = {};
  
  // Grades 5, 6, 7 from scraped TYMM data
  for (const g of ['5', '6', '7']) {
    const units = raw[b][g] || [];
    outputCurriculum[b][g] = units.map((u, uIdx) => {
      const parsedOutcomes = splitOutcomes(u.outcomesRaw, b, u.title, g);
      
      const outcomes = parsedOutcomes.map((o, oIdx) => {
        const outObj = {
          id: `${b}_${g}_${uIdx + 1}_${oIdx + 1}`,
          code: o.code,
          title: o.title,
          description: `${u.title} kapsamında ${o.title} becerisini kapsar.`,
          templates: getProjectTemplates(o, u.title, b, g)
        };
        return outObj;
      });

      return {
        unit: u.title,
        intro: u.intro || '',
        outcomes: outcomes
      };
    }).filter(u => u.outcomes.length > 0);
  }

  // Grade 8
  const g8Units = grade8Data[b] || [];
  outputCurriculum[b]['8'] = g8Units.map((u, uIdx) => {
    return {
      unit: u.unit,
      outcomes: u.outcomes.map((o, oIdx) => ({
        id: `${b}_8_${uIdx + 1}_${oIdx + 1}`,
        code: o.code,
        title: o.title,
        description: o.description,
        templates: getProjectTemplates(o, u.unit, b, '8')
      }))
    };
  });
}

// Generate the final JS code
const jsContent = `// src/data/branchCurriculum.js
// Türkiye Yüzyılı Maarif Modeli (TYMM) Ortaokul 5, 6, 7 ve 8. Sınıf Öğretim Programları
// Resmî Kaynak: T.C. Millî Eğitim Bakanlığı (https://tymm.meb.gov.tr/ogretim-programlari/temel-egitim)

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

export const BRANCH_CURRICULUM = ${JSON.stringify(outputCurriculum, null, 2)};
`;

fs.writeFileSync('/Users/ismetcucen/Desktop/aiproje/src/data/branchCurriculum.js', jsContent);
console.log('Successfully written official Maarif Modeli curriculum to src/data/branchCurriculum.js!');
