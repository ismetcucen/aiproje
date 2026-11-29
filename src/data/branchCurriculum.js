// src/data/branchCurriculum.js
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

export const BRANCH_CURRICULUM = {
  "turkce": {
    "5": [
      {
        "unit": "1. Tema: Oyun Dünyası",
        "intro": "Bu temada öğrencilerin tahmin edebilme, yüzey anlamı ve anahtar kelimeleri belirleyebilme, söz varlığını geliştirebilme ve kullanabilme, akıcı okuyabilme, görselle iletilen anlamı belirleyebilme, süreci yönetebilme, beden dilini kullanabilme, hazırlıksız konuşma yapabilme, sesini uygun şekilde kullanabilme; strateji, yöntem ve teknik seçimlerini yönetebilme; içeriğe ve yapıya yönelik seçimlerini yönetebilme; yazım ve noktalama işaretleriyle ilgili kuralları uygulayabilmelerine yetkinlik düzeyinde ulaşmaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "turkce_5_1_1",
            "code": "T.D.5.3",
            "title": "Dinleyeceğinin/izleyeceğinin içeriğine yönelik tahminde bulunabilme",
            "description": "1. Tema: Oyun Dünyası kapsamında Dinleyeceğinin/izleyeceğinin içeriğine yönelik tahminde bulunabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_d_5_3_1",
                "title": "Oyun Dünyası: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Dinleyeceğinin/izleyeceğinin içeriğine yönelik tahminde bulunabilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_d_5_3_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_5_1_2",
            "code": "T.O.5.2",
            "title": "Akıcı okuyabilme",
            "description": "1. Tema: Oyun Dünyası kapsamında Akıcı okuyabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_o_5_2_1",
                "title": "Oyun Dünyası: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Akıcı okuyabilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_o_5_2_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_5_1_3",
            "code": "T.K.5.1",
            "title": "Konuşma sürecini yönetebilme",
            "description": "1. Tema: Oyun Dünyası kapsamında Konuşma sürecini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_k_5_1_1",
                "title": "Oyun Dünyası: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Konuşma sürecini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_k_5_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_5_1_4",
            "code": "T.Y.5.1",
            "title": "Yazma sürecini yönetebilme",
            "description": "1. Tema: Oyun Dünyası kapsamında Yazma sürecini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_y_5_1_1",
                "title": "Oyun Dünyası: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Yazma sürecini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_y_5_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "2. Tema: Atatürk’ü Tanımak",
        "intro": "Bu temada öğrencilerin materyal seçimini yönetebilme, tahmin edebilme, yüzey anlamı belirleyebilme, akıcı okuyabilme; dinlediğinin/izlediğinin bölümlerini, şiirin biçim özelliklerini belirleyebilme; hikâye unsurlarını, söz sanatlarını belirleyebilme; söz varlığını geliştirebilme ve kullanabilme, süreci yönetebilme ve değerlendirebilme; strateji, yöntem ve teknik seçimlerini yönetebilme; amaca, içeriğe ve yapıya yönelik seçimlerini yönetebilme; uygun bağlantı ifadelerini kullanabilme, yazım ve noktalama işaretleriyle ilgili kuralları uygulayabilmelerine yetkinlik düzeyinde ulaşmaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "turkce_5_2_1",
            "code": "T.D.5.1",
            "title": "Dinlemede/izlemede materyal seçimini yönetebilme",
            "description": "2. Tema: Atatürk’ü Tanımak kapsamında Dinlemede/izlemede materyal seçimini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_d_5_1_1",
                "title": "Atatürk’ü Tanımak: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Dinlemede/izlemede materyal seçimini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_d_5_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_5_2_2",
            "code": "T.O.5.1",
            "title": "Okumada materyal seçimini yönetebilme",
            "description": "2. Tema: Atatürk’ü Tanımak kapsamında Okumada materyal seçimini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_o_5_1_1",
                "title": "Atatürk’ü Tanımak: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Okumada materyal seçimini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_o_5_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_5_2_3",
            "code": "T.K.5.1",
            "title": "Konuşma sürecini yönetebilme",
            "description": "2. Tema: Atatürk’ü Tanımak kapsamında Konuşma sürecini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_k_5_1_1",
                "title": "Atatürk’ü Tanımak: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Konuşma sürecini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_k_5_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_5_2_4",
            "code": "T.Y.5.2",
            "title": "Yazmada strateji, yöntem ve teknik seçimlerini yönetebilme",
            "description": "2. Tema: Atatürk’ü Tanımak kapsamında Yazmada strateji, yöntem ve teknik seçimlerini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_y_5_2_1",
                "title": "Atatürk’ü Tanımak: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Yazmada strateji, yöntem ve teknik seçimlerini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_y_5_2_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "3. Tema: Duygularımı Tanıyorum",
        "intro": "Bu temada öğrencilerin materyal seçimini yönetebilme; hikâye unsurlarını belirleyebilme, tahmin edebilme; sınıflandırabilme; metnin bölümlerini ve çoklu ortam ögelerini belirleyebilme, söz varlığını geliştirebilme ve kullanabilme; yüzey anlamı, derin anlamı belirleyebilme; çoklu ortam ögeleriyle içerik oluşturabilme, süreci değerlendirebilme, düşünceyi geliştirme yollarını belirleyebilme ve kullanabilme, soru sorabilme, yaratıcı konuşabilme, yaratıcı yazı yazabilme, strateji, yöntem ve teknik seçimlerini yönetebilme; içeriğe ve yapıya yönelik seçimlerini yönetebilme; uygun bağlantı ifadelerini kullanabilme, yazım ve noktalama işaretleriyle ilgili kuralları uygulayabilmelerine yetkinlik düzeyinde ulaşmaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "turkce_5_3_1",
            "code": "T.D.5.2",
            "title": "Dinlemede/izlemede strateji, yöntem ve teknik seçimlerini yönetebilme",
            "description": "3. Tema: Duygularımı Tanıyorum kapsamında Dinlemede/izlemede strateji, yöntem ve teknik seçimlerini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_d_5_2_1",
                "title": "Duygularımı Tanıyorum: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Dinlemede/izlemede strateji, yöntem ve teknik seçimlerini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_d_5_2_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_5_3_2",
            "code": "T.O.5.1",
            "title": "Okumada materyal seçimini yönetebilme",
            "description": "3. Tema: Duygularımı Tanıyorum kapsamında Okumada materyal seçimini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_o_5_1_1",
                "title": "Duygularımı Tanıyorum: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Okumada materyal seçimini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_o_5_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_5_3_3",
            "code": "T.K.5.2",
            "title": "Konuşmada yöntem ve teknik seçimlerini yönetebilme",
            "description": "3. Tema: Duygularımı Tanıyorum kapsamında Konuşmada yöntem ve teknik seçimlerini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_k_5_2_1",
                "title": "Duygularımı Tanıyorum: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Konuşmada yöntem ve teknik seçimlerini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_k_5_2_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_5_3_4",
            "code": "T.Y.5.2",
            "title": "Yazmada strateji, yöntem ve teknik seçimlerini yönetebilme",
            "description": "3. Tema: Duygularımı Tanıyorum kapsamında Yazmada strateji, yöntem ve teknik seçimlerini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_y_5_2_1",
                "title": "Duygularımı Tanıyorum: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Yazmada strateji, yöntem ve teknik seçimlerini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_y_5_2_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "4. Tema: Geleneklerimiz",
        "intro": "Bu temada öğrencilerin materyal seçimini yönetebilme, düşünceyi geliştirme yollarını belirleyebilme ve kullanabilme, söz varlığını geliştirebilme ve kullanabilme, tahmin edebilme; sınıflandırabilme; özetleyebilme, yorumlayabilme, karşılaştırabilme, derin anlamı belirleyebilme; çoklu ortam ögeleriyle içerik oluşturabilme, süreci değerlendirebilme; strateji, yöntem ve teknik seçimlerini yönetebilme; içeriğe ve yapıya yönelik seçimlerini yönetebilme; yazım ve noktalama işaretleriyle ilgili kuralları uygulayabilmelerine yetkinlik düzeyin de ulaşmaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "turkce_5_4_1",
            "code": "T.D.5.1",
            "title": "Dinlemede/izlemede materyal seçimini yönetebilme",
            "description": "4. Tema: Geleneklerimiz kapsamında Dinlemede/izlemede materyal seçimini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_d_5_1_1",
                "title": "Geleneklerimiz: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Dinlemede/izlemede materyal seçimini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_d_5_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_5_4_2",
            "code": "T.O.5.3",
            "title": "Okumada strateji, yöntem ve teknik seçimlerini yönetebilme",
            "description": "4. Tema: Geleneklerimiz kapsamında Okumada strateji, yöntem ve teknik seçimlerini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_o_5_3_1",
                "title": "Geleneklerimiz: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Okumada strateji, yöntem ve teknik seçimlerini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_o_5_3_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_5_4_3",
            "code": "T.K.5.2",
            "title": "Konuşmada yöntem ve teknik seçimlerini yönetebilme",
            "description": "4. Tema: Geleneklerimiz kapsamında Konuşmada yöntem ve teknik seçimlerini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_k_5_2_1",
                "title": "Geleneklerimiz: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Konuşmada yöntem ve teknik seçimlerini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_k_5_2_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_5_4_4",
            "code": "T.Y.5.2",
            "title": "Yazmada strateji, yöntem ve teknik seçimlerini yönetebilme",
            "description": "4. Tema: Geleneklerimiz kapsamında Yazmada strateji, yöntem ve teknik seçimlerini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_y_5_2_1",
                "title": "Geleneklerimiz: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Yazmada strateji, yöntem ve teknik seçimlerini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_y_5_2_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "5. Tema: İletişim Ve Sosyal İlişkiler",
        "intro": "Bu temada öğrencilerin materyal seçimini yönetebilme, söz sanatlarını belirleyebilme, söz varlığını geliştirebilme ve kullanabilme, tahmin edebilme; özetleyebilme, yorumlayabilme, karşılaştırabilme, soru sorabilme; derin anlamı, açık ve örtük ifadeleri belirleyebilme; süreci değerlendirebilme; strateji, yöntem ve teknik seçimlerini yönetebilme; içeriğe ve yapıya yönelik seçimlerini yönetebilme; uygun bağlantı ifadelerini kullanabilme, yazım ve noktalama işaretleriyle ilgili kuralları uygulayabilmelerine yetkinlik düzeyinde ulaşmaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "turkce_5_5_1",
            "code": "T.D.5.2",
            "title": "Dinlemede/izlemede strateji, yöntem ve teknik seçimlerini yönetebilme",
            "description": "5. Tema: İletişim Ve Sosyal İlişkiler kapsamında Dinlemede/izlemede strateji, yöntem ve teknik seçimlerini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_d_5_2_1",
                "title": "İletişim Ve Sosyal İlişkiler: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Dinlemede/izlemede strateji, yöntem ve teknik seçimlerini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_d_5_2_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_5_5_2",
            "code": "T.O.5.1",
            "title": "Okumada materyal seçimini yönetebilme",
            "description": "5. Tema: İletişim Ve Sosyal İlişkiler kapsamında Okumada materyal seçimini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_o_5_1_1",
                "title": "İletişim Ve Sosyal İlişkiler: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Okumada materyal seçimini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_o_5_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_5_5_3",
            "code": "T.K.5.4",
            "title": "İletişimi sürdürmek amacıyla soru sorabilme",
            "description": "5. Tema: İletişim Ve Sosyal İlişkiler kapsamında İletişimi sürdürmek amacıyla soru sorabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_k_5_4_1",
                "title": "İletişim Ve Sosyal İlişkiler: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"İletişimi sürdürmek amacıyla soru sorabilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_k_5_4_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_5_5_4",
            "code": "T.Y.5.2",
            "title": "Yazmada strateji, yöntem ve teknik seçimlerini yönetebilme",
            "description": "5. Tema: İletişim Ve Sosyal İlişkiler kapsamında Yazmada strateji, yöntem ve teknik seçimlerini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_y_5_2_1",
                "title": "İletişim Ve Sosyal İlişkiler: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Yazmada strateji, yöntem ve teknik seçimlerini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_y_5_2_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "6. Tema: Sağlıklı Yaşıyorum",
        "intro": "Bu temada öğrencilerin materyal seçimini yönetebilme, söz varlığını geliştirebilme ve kullanabilme, tahmin edebilme, derin anlamı belirleyebilme, süreci yönetebilme ve değerlendirebilme, hazırlıklı konuşma yapabilme, önemli bilgileri belirleyebilme, tartışabilme; strateji, yöntem ve teknik seçimlerini yönetebilme, içerik ve yapıya yönelik seçimlerini yönetebilme, uygun bağlantı ifadelerini kullanabilme, yazım ve noktalama işaretleriyle ilgili kuralları uygulayabilmelerine yetkinlik düzeyinde ulaşmaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "turkce_5_6_1",
            "code": "T.D.5.1",
            "title": "Dinlemede/izlemede materyal seçimini yönetebilme",
            "description": "6. Tema: Sağlıklı Yaşıyorum kapsamında Dinlemede/izlemede materyal seçimini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_d_5_1_1",
                "title": "Sağlıklı Yaşıyorum: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Dinlemede/izlemede materyal seçimini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_d_5_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_5_6_2",
            "code": "T.O.5.3",
            "title": "Okumada strateji, yöntem ve teknik seçimlerini yönetebilme",
            "description": "6. Tema: Sağlıklı Yaşıyorum kapsamında Okumada strateji, yöntem ve teknik seçimlerini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_o_5_3_1",
                "title": "Sağlıklı Yaşıyorum: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Okumada strateji, yöntem ve teknik seçimlerini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_o_5_3_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_5_6_3",
            "code": "T.K.5.14",
            "title": "Sözlü olarak tartışabilme",
            "description": "6. Tema: Sağlıklı Yaşıyorum kapsamında Sözlü olarak tartışabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_k_5_14_1",
                "title": "Sağlıklı Yaşıyorum: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Sözlü olarak tartışabilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_k_5_14_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_5_6_4",
            "code": "T.Y.5.1",
            "title": "Yazma sürecini yönetebilme",
            "description": "6. Tema: Sağlıklı Yaşıyorum kapsamında Yazma sürecini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_y_5_1_1",
                "title": "Sağlıklı Yaşıyorum: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 5. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Yazma sürecini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_y_5_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          }
        ]
      }
    ],
    "6": [
      {
        "unit": "1. Tema: Dilimizin Zenginliği",
        "intro": "Dilimizin zenginliği teması aracılığıyla materyal seçimini yönetebilme, anahtar kelimeleri belirlemeye yönelik çözümleme yapabilme, konuşma ve yazısını zenginleştirecek biçimde söz varlığını kullanabilme gibi öğrenme çıktıları ile saygı, vatanseverlik, estetik gibi değerlerin öğrencilere aktarılması amaçlanmaktadır. Ayrıca öğrencilerde kendine güvenme (öz güven), sorumluluk, yaratıcılık gibi eğilimlerin; kendini tanıma (öz farkındalık), kendini düzenleme (öz düzenleme), iletişim gibi sosyal-duygusal öğrenme becerilerinin ve bilgi okuryazarlığı, dijital okuryazarlık, kültür okuryazarlığı gibi becerilerin de geliştirilmesi hedeflenmektedir. Dersin anlama alan becerileri olan dinleme/izleme ve okuma becerileriyle anlatma becerileri olan konuşma ve yazma becerileri birbiriyle ilişkilendirilmiştir.",
        "outcomes": [
          {
            "id": "turkce_6_1_1",
            "code": "T.D.6.1",
            "title": "Dinlemede/izlemede materyal seçimini yönetebilme",
            "description": "1. Tema: Dilimizin Zenginliği kapsamında Dinlemede/izlemede materyal seçimini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_d_6_1_1",
                "title": "Dilimizin Zenginliği: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Dinlemede/izlemede materyal seçimini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_d_6_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_6_1_2",
            "code": "T.O.6.1",
            "title": "Okumada materyal seçimini yönetebilme",
            "description": "1. Tema: Dilimizin Zenginliği kapsamında Okumada materyal seçimini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_o_6_1_1",
                "title": "Dilimizin Zenginliği: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Okumada materyal seçimini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_o_6_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_6_1_3",
            "code": "T.K.6.1",
            "title": "Konuşma sürecini yönetebilme",
            "description": "1. Tema: Dilimizin Zenginliği kapsamında Konuşma sürecini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_k_6_1_1",
                "title": "Dilimizin Zenginliği: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Konuşma sürecini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_k_6_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_6_1_4",
            "code": "T.Y.6.1",
            "title": "Yazma sürecini yönetebilme",
            "description": "1. Tema: Dilimizin Zenginliği kapsamında Yazma sürecini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_y_6_1_1",
                "title": "Dilimizin Zenginliği: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Yazma sürecini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_y_6_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "2. Tema: Bağımsızlık Yolu",
        "intro": "Bağımsızlık yolu teması aracılığıyla görselle iletilen anlamı belirleyebilme, metinler arası karşılaştırma yapabilme, konuşma ve yazısında uygun tepki verebilme gibi öğrenme çıktıları ile saygı, özgürlük, vatanseverlik gibi değerlerin öğrencilere aktarılması amaçlanmaktadır. Ayrıca öğrencilerde bağımsızlık, sorumluluk, azim ve kararlılık gibi eğilimlerin; sosyal farkındalık, iş birliği, sorumlu karar verme gibi sosyal-duygusal öğrenme becerilerinin ve bilgi okuryazarlığı, görsel okuryazarlık, kültür okuryazarlığı gibi becerilerin de geliştirilmesi hedeflenmektedir. Dersin anlama alan becerileri olan dinleme/izleme ve okuma becerileriyle anlatma becerileri olan konuşma ve yazma becerileri birbiriyle ilişkilendirilmiştir.",
        "outcomes": [
          {
            "id": "turkce_6_2_1",
            "code": "T.D.6.2",
            "title": "Dinlemede/izlemede strateji ve yöntem seçimlerini yönetebilme&nbsp;",
            "description": "2. Tema: Bağımsızlık Yolu kapsamında Dinlemede/izlemede strateji ve yöntem seçimlerini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_d_6_2_1",
                "title": "Bağımsızlık Yolu: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Dinlemede/izlemede strateji ve yöntem seçimlerini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_d_6_2_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_6_2_2",
            "code": "T.O.6.3",
            "title": "Okumada strateji ve yöntem seçimlerini yönetebilme&nbsp;",
            "description": "2. Tema: Bağımsızlık Yolu kapsamında Okumada strateji ve yöntem seçimlerini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_o_6_3_1",
                "title": "Bağımsızlık Yolu: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Okumada strateji ve yöntem seçimlerini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_o_6_3_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_6_2_3",
            "code": "T.K.6.1",
            "title": "Konuşma sürecini yönetebilme",
            "description": "2. Tema: Bağımsızlık Yolu kapsamında Konuşma sürecini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_k_6_1_1",
                "title": "Bağımsızlık Yolu: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Konuşma sürecini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_k_6_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_6_2_4",
            "code": "T.Y.6.1",
            "title": "Yazma sürecini yönetebilme",
            "description": "2. Tema: Bağımsızlık Yolu kapsamında Yazma sürecini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_y_6_1_1",
                "title": "Bağımsızlık Yolu: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Yazma sürecini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_y_6_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "3. Tema: Farklı Dünyalar",
        "intro": "Farklı dünyalar teması aracılığıyla düşünceyi geliştirme yollarını belirlemeye yönelik çözümleme yapabilme, şiirin biçim özelliklerini belirlemeye yönelik çözümleme yapabilme, konuşma ve yazısında sınıflandırma yapabilme gibi öğrenme çıktıları ile saygı, dostluk, estetik gibi değerlerin öğrencilere aktarılması amaçlanmaktadır. Ayrıca öğrencilerde merak, empati, açık fikirlilik gibi eğilimlerin; iletişim, iş birliği, esneklik gibi sosyal-duygusal öğrenme becerilerinin ve kültür okuryazarlığı, dijital okuryazarlık, görsel okuryazarlık gibi becerilerin de geliştirilmesi hedeflenmektedir. Dersin anlama alan becerileri olan dinleme/izleme ve okuma becerileriyle anlatma becerileri olan konuşma ve yazma becerileri birbiriyle ilişkilendirilmiştir.",
        "outcomes": [
          {
            "id": "turkce_6_3_1",
            "code": "T.D.6.1",
            "title": "Dinlemede/izlemede materyal seçimini yönetebilme&nbsp;",
            "description": "3. Tema: Farklı Dünyalar kapsamında Dinlemede/izlemede materyal seçimini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_d_6_1_1",
                "title": "Farklı Dünyalar: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Dinlemede/izlemede materyal seçimini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_d_6_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_6_3_2",
            "code": "T.O.6.1",
            "title": "Okumada materyal seçimini yönetebilme&nbsp;",
            "description": "3. Tema: Farklı Dünyalar kapsamında Okumada materyal seçimini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_o_6_1_1",
                "title": "Farklı Dünyalar: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Okumada materyal seçimini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_o_6_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_6_3_3",
            "code": "T.K.6.1",
            "title": "Konuşma sürecini yönetebilme",
            "description": "3. Tema: Farklı Dünyalar kapsamında Konuşma sürecini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_k_6_1_1",
                "title": "Farklı Dünyalar: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Konuşma sürecini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_k_6_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_6_3_4",
            "code": "T.Y.6.1",
            "title": "Yazma sürecini yönetebilme&nbsp;",
            "description": "3. Tema: Farklı Dünyalar kapsamında Yazma sürecini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_y_6_1_1",
                "title": "Farklı Dünyalar: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Yazma sürecini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_y_6_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "4. Tema: İletişim Ve Sosyal İlişkiler",
        "intro": "İletişim ve sosyal ilişkiler teması aracılığıyla metin yapılarından hareketle önemli bilgileri belirlemeye yönelik çözümleme yapabilme, çoklu ortam ögelerine yönelik çözümleme yapabilme, uygun geçiş ve bağlantı ifadelerini kullanabilme gibi öğrenme çıktıları ile dostluk, saygı, mahremiyet gibi değerlerin öğrencilere aktarılması amaçlanmaktadır. Ayrıca öğrencilerde kendine güvenme (öz güven), empati, sorumluluk gibi eğilimlerin; iletişim, sosyal farkındalık, esneklik gibi sosyal-duygusal öğrenme becerilerinin ve görsel okuryazarlık, dijital okuryazarlık, veri okuryazarlığı gibi becerilerin de geliştirilmesi hedeflenmektedir. Dersin anlama alan becerileri olan dinleme/izleme ve okuma becerileriyle anlatma becerileri olan konuşma ve yazma becerileri birbiriyle ilişkilendirilmiştir.",
        "outcomes": [
          {
            "id": "turkce_6_4_1",
            "code": "T.D.6.1",
            "title": "Dinlemede/izlemede materyal seçimini yönetebilme&nbsp;",
            "description": "4. Tema: İletişim Ve Sosyal İlişkiler kapsamında Dinlemede/izlemede materyal seçimini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_d_6_1_1",
                "title": "İletişim Ve Sosyal İlişkiler: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Dinlemede/izlemede materyal seçimini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_d_6_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_6_4_2",
            "code": "T.O.6.1",
            "title": "Okumada materyal seçimini yönetebilme&nbsp;",
            "description": "4. Tema: İletişim Ve Sosyal İlişkiler kapsamında Okumada materyal seçimini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_o_6_1_1",
                "title": "İletişim Ve Sosyal İlişkiler: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Okumada materyal seçimini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_o_6_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_6_4_3",
            "code": "T.K.6.1",
            "title": "Konuşma sürecini yönetebilme&nbsp;",
            "description": "4. Tema: İletişim Ve Sosyal İlişkiler kapsamında Konuşma sürecini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_k_6_1_1",
                "title": "İletişim Ve Sosyal İlişkiler: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Konuşma sürecini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_k_6_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_6_4_4",
            "code": "T.Y.6.1",
            "title": "Yazma sürecini yönetebilme&nbsp;",
            "description": "4. Tema: İletişim Ve Sosyal İlişkiler kapsamında Yazma sürecini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_y_6_1_1",
                "title": "İletişim Ve Sosyal İlişkiler: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Yazma sürecini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_y_6_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "5. Tema: Bilim Ve Teknoloji",
        "intro": "Dinleme/izleme, okuma metni ya da tema içerisinde yer alan “akranlarla iletişim”, “iletişim becerileri”, “kitle iletişim araçları” vb. kavramlar görsel, işitsel araçların sunumu ve uygun şematik düzenleyicilerin kullanımı ile somutlaştırılır. İletişim problemlerinin yer aldığı görseller sunularak bu görsellerdeki problemler üzerine konuşulması ve problemlere çözüm önerisi sunulması, sonrasında da görsellerin uygun karşılıklarıyla değiştirilmesi sağlanır. Okuma ve yazma çalışmalarında işleyişin nasıl olması gerektiği bire bir anlatılarak süreç öğrenci ile yürütülür.",
        "outcomes": [
          {
            "id": "turkce_6_5_1",
            "code": "T.D.6.2",
            "title": "Dinlemede/izlemede strateji ve yöntem seçimlerini yönetebilme",
            "description": "5. Tema: Bilim Ve Teknoloji kapsamında Dinlemede/izlemede strateji ve yöntem seçimlerini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_d_6_2_1",
                "title": "Bilim Ve Teknoloji: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Dinlemede/izlemede strateji ve yöntem seçimlerini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_d_6_2_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_6_5_2",
            "code": "T.O.6.3",
            "title": "Okumada strateji ve yöntem seçimlerini yönetebilme",
            "description": "5. Tema: Bilim Ve Teknoloji kapsamında Okumada strateji ve yöntem seçimlerini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_o_6_3_1",
                "title": "Bilim Ve Teknoloji: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Okumada strateji ve yöntem seçimlerini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_o_6_3_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_6_5_3",
            "code": "T.K.6.1",
            "title": "Konuşma sürecini yönetebilme&nbsp;",
            "description": "5. Tema: Bilim Ve Teknoloji kapsamında Konuşma sürecini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_k_6_1_1",
                "title": "Bilim Ve Teknoloji: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Konuşma sürecini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_k_6_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_6_5_4",
            "code": "T.Y.6.1",
            "title": "Yazma sürecini yönetebilme",
            "description": "5. Tema: Bilim Ve Teknoloji kapsamında Yazma sürecini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_y_6_1_1",
                "title": "Bilim Ve Teknoloji: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Yazma sürecini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_y_6_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "6. Tema: Lider Ruhlar",
        "intro": "Lider ruhlar teması aracılığıyla metni eleştirebilme, metindeki probleme çözüm üretebilme, sözlü ve yazılı olarak değerlendirebilme gibi öğrenme çıktıları ile çalışkanlık, dürüstlük, özgürlük gibi değerlerin öğrencilere aktarılması amaçlanmaktadır. Ayrıca öğrencilerde bağımsızlık, sorumluluk, özgün düşünme gibi eğilimlerin; kendini tanıma (öz farkındalık), iletişim, sorumlu karar verme gibi sosyal-duygusal öğrenme becerilerinin ve bilgi okuryazarlığı, dijital okuryazarlık, finansal okuryazarlık gibi becerilerin de geliştirilmesi hedeflenmektedir. Dersin anlama alan becerileri olan dinleme/izleme ve okuma becerileriyle anlatma becerileri olan konuşma ve yazma becerileri birbiriyle ilişkilendirilmiştir.",
        "outcomes": [
          {
            "id": "turkce_6_6_1",
            "code": "T.D.6.1",
            "title": "Dinlemede/izlemede materyal seçimini yönetebilme&nbsp;",
            "description": "6. Tema: Lider Ruhlar kapsamında Dinlemede/izlemede materyal seçimini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_d_6_1_1",
                "title": "Lider Ruhlar: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Dinlemede/izlemede materyal seçimini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_d_6_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_6_6_2",
            "code": "T.O.6.1",
            "title": "Okumada materyal seçimini yönetebilme",
            "description": "6. Tema: Lider Ruhlar kapsamında Okumada materyal seçimini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_o_6_1_1",
                "title": "Lider Ruhlar: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Okumada materyal seçimini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_o_6_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_6_6_3",
            "code": "T.K.6.1",
            "title": "Konuşma sürecini yönetebilme",
            "description": "6. Tema: Lider Ruhlar kapsamında Konuşma sürecini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_k_6_1_1",
                "title": "Lider Ruhlar: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Konuşma sürecini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_k_6_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_6_6_4",
            "code": "T.Y.6.1",
            "title": "Yazma sürecini yönetebilme",
            "description": "6. Tema: Lider Ruhlar kapsamında Yazma sürecini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_y_6_1_1",
                "title": "Lider Ruhlar: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 6. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Yazma sürecini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_y_6_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          }
        ]
      }
    ],
    "7": [
      {
        "unit": "1. Tema: Hayat Boyu Gelişim",
        "intro": "Hayat boyu gelişim teması aracılığıyla materyal seçimini yönetebilme, metnin yüzey anlamını belirleyebilme, konuşma ve yazma yöntem ve tekniklerine yönelik seçimlerini yönetebilme gibi öğrenme çıktıları ile sorumluluk, mütevazılık, yardımseverlik gibi değerlerin öğrencilere aktarılması amaçlanmaktadır. Ayrıca öğrencilerde merak, bağımsızlık, kendine inanma (öz yeterlilik) gibi eğilimlerin; esneklik, iş birliği, kendini düzenleme (öz düzenleme) gibi sosyal-duygusal öğrenme becerilerinin ve bilgi okuryazarlığı, dijital okuryazarlık, kültür okuryazarlığı gibi becerilerin de geliştirilmesi hedeflenmektedir. Dersin anlama alan becerileri olan dinleme/izleme ve okuma becerileriyle anlatma becerileri olan konuşma ve yazma becerileri birbiriyle ilişkilendirilmiştir.",
        "outcomes": [
          {
            "id": "turkce_7_1_1",
            "code": "T.D.7.1",
            "title": "Dinlemede/izlemede materyal seçimini yönetebilme",
            "description": "1. Tema: Hayat Boyu Gelişim kapsamında Dinlemede/izlemede materyal seçimini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_d_7_1_1",
                "title": "Hayat Boyu Gelişim: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Dinlemede/izlemede materyal seçimini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_d_7_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_7_1_2",
            "code": "T.O.7.1",
            "title": "Okumada materyal seçimini yönetebilme",
            "description": "1. Tema: Hayat Boyu Gelişim kapsamında Okumada materyal seçimini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_o_7_1_1",
                "title": "Hayat Boyu Gelişim: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Okumada materyal seçimini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_o_7_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_7_1_3",
            "code": "T.K.7.1",
            "title": "Konuşma sürecini yönetebilme",
            "description": "1. Tema: Hayat Boyu Gelişim kapsamında Konuşma sürecini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_k_7_1_1",
                "title": "Hayat Boyu Gelişim: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Konuşma sürecini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_k_7_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_7_1_4",
            "code": "T.Y.7.1",
            "title": "Yazma sürecini yönetebilme",
            "description": "1. Tema: Hayat Boyu Gelişim kapsamında Yazma sürecini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_y_7_1_1",
                "title": "Hayat Boyu Gelişim: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Yazma sürecini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_y_7_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "2. Tema: Bir Hilal Uğruna",
        "intro": "Bir hilal uğruna teması aracılığıyla medya içeriğini değerlendirebilme, metinde kullanılan ikna etme tekniklerini belirlemeye yönelik çözümleme yapabilme, konuşma ve yazısında sınıflandırma yapabilme gibi öğrenme çıktıları ile saygı, özgürlük, vatanseverlik gibi değerlerin öğrencilere aktarılması amaçlanmaktadır. Ayrıca öğrencilerde bağımsızlık, sorumluluk, azim ve kararlılık gibi eğilimlerin; sosyal farkındalık, iş birliği, sorumlu karar verme gibi sosyal-duygusal öğrenme becerilerinin ve bilgi okuryazarlığı, görsel okuryazarlık, kültür okuryazarlığı gibi becerilerin de geliştirilmesi hedeflenmektedir. Dersin anlama alan becerileri olan dinleme/izleme ve okuma becerileriyle anlatma becerileri olan konuşma ve yazma becerileri birbiriyle ilişkilendirilmiştir.",
        "outcomes": [
          {
            "id": "turkce_7_2_1",
            "code": "T.D.7.2",
            "title": "Dinlemede/izlemede strateji ve yöntem seçimlerini yönetebilme&nbsp;",
            "description": "2. Tema: Bir Hilal Uğruna kapsamında Dinlemede/izlemede strateji ve yöntem seçimlerini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_d_7_2_1",
                "title": "Bir Hilal Uğruna: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Dinlemede/izlemede strateji ve yöntem seçimlerini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_d_7_2_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_7_2_2",
            "code": "T.O.7.2",
            "title": "Okumada strateji ve yöntem seçimlerini yönetebilme&nbsp;",
            "description": "2. Tema: Bir Hilal Uğruna kapsamında Okumada strateji ve yöntem seçimlerini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_o_7_2_1",
                "title": "Bir Hilal Uğruna: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Okumada strateji ve yöntem seçimlerini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_o_7_2_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_7_2_3",
            "code": "T.K.7.1",
            "title": "Konuşma sürecini yönetebilme&nbsp;",
            "description": "2. Tema: Bir Hilal Uğruna kapsamında Konuşma sürecini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_k_7_1_1",
                "title": "Bir Hilal Uğruna: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Konuşma sürecini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_k_7_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_7_2_4",
            "code": "T.Y.7.3",
            "title": "Yazısında içerik ve yapıya yönelik seçimlerini yönetebilme",
            "description": "2. Tema: Bir Hilal Uğruna kapsamında Yazısında içerik ve yapıya yönelik seçimlerini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_y_7_3_1",
                "title": "Bir Hilal Uğruna: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Yazısında içerik ve yapıya yönelik seçimlerini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_y_7_3_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "3. Tema: İletişim Ve Sosyal İlişkiler",
        "intro": "İletişim ve sosyal ilişkiler teması aracılığıyla metnin derin anlamını belirlemeye yönelik üst düzey çıkarımlar yapabilme, metnin bölümlerini belirlemeye yönelik çözümleme yapabilme, konuşma ve yazısında düşünceyi geliştirme yollarını kullanabilme gibi öğrenme çıktıları ile dostluk, saygı, mahremiyet gibi değerlerin öğrencilere aktarılması amaçlanmaktadır. Ayrıca öğrencilerde açık fikirlilik, girişkenlik, sorumluluk gibi eğilimlerin; kendini tanıma (öz farkındalık), iletişim, sosyal farkındalık gibi sosyal-duygusal öğrenme becerilerinin ve görsel okuryazarlık, dijital okuryazarlık, kültür okuryazarlığı gibi becerilerin de geliştirilmesi hedeflenmektedir. Dersin anlama alan becerileri olan dinleme/izleme ve okuma becerileriyle anlatma becerileri olan konuşma ve yazma becerileri birbiriyle ilişkilendirilmiştir.",
        "outcomes": [
          {
            "id": "turkce_7_3_1",
            "code": "T.D.7.1",
            "title": "Dinlemede/izlemede materyal seçimini yönetebilme&nbsp;",
            "description": "3. Tema: İletişim Ve Sosyal İlişkiler kapsamında Dinlemede/izlemede materyal seçimini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_d_7_1_1",
                "title": "İletişim Ve Sosyal İlişkiler: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Dinlemede/izlemede materyal seçimini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_d_7_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_7_3_2",
            "code": "T.O.7.1",
            "title": "Okumada materyal seçimini yönetebilme&nbsp;",
            "description": "3. Tema: İletişim Ve Sosyal İlişkiler kapsamında Okumada materyal seçimini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_o_7_1_1",
                "title": "İletişim Ve Sosyal İlişkiler: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Okumada materyal seçimini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_o_7_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_7_3_3",
            "code": "T.K.7.1",
            "title": "Konuşma sürecini yönetebilme&nbsp;",
            "description": "3. Tema: İletişim Ve Sosyal İlişkiler kapsamında Konuşma sürecini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_k_7_1_1",
                "title": "İletişim Ve Sosyal İlişkiler: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Konuşma sürecini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_k_7_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_7_3_4",
            "code": "T.Y.7.1",
            "title": "Yazma sürecini yönetebilme&nbsp;",
            "description": "3. Tema: İletişim Ve Sosyal İlişkiler kapsamında Yazma sürecini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_y_7_1_1",
                "title": "İletişim Ve Sosyal İlişkiler: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Yazma sürecini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_y_7_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "4. Tema: Türk Sanatı",
        "intro": "Türk sanatı teması aracılığıyla metindeki unsurları sınıflandırabilme, çoklu ortam ögelerine yönelik çözümleme yapabilme, konuşmasında açık ve örtük ifadeleri kullanabilme gibi öğrenme çıktıları ile saygı, estetik, vatanseverlik gibi değerlerin öğrencilere aktarılması amaçlanmaktadır. Ayrıca öğrencilerde kendine inanma (öz yeterlilik), özgün düşünme, yaratıcılık gibi eğilimlerin; kendini tanıma (öz farkındalık), sosyal farkındalık, kendini uyarlama (öz yansıtma) gibi sosyal-duygusal öğrenme becerilerinin ve sanat okuryazarlığı, görsel okuryazarlık, kültür okuryazarlığı gibi becerilerin de geliştirilmesi hedeflenmektedir. Dersin anlama alan becerileri olan dinleme/izleme ve okuma becerileriyle anlatma becerileri olan konuşma ve yazma becerileri birbiriyle ilişkilendirilmiştir.",
        "outcomes": [
          {
            "id": "turkce_7_4_1",
            "code": "T.D.7.1",
            "title": "Dinlemede/izlemede materyal seçimini yönetebilme&nbsp;",
            "description": "4. Tema: Türk Sanatı kapsamında Dinlemede/izlemede materyal seçimini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_d_7_1_1",
                "title": "Türk Sanatı: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Dinlemede/izlemede materyal seçimini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_d_7_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_7_4_2",
            "code": "T.O.7.1",
            "title": "Okumada materyal seçimini yönetebilme&nbsp;",
            "description": "4. Tema: Türk Sanatı kapsamında Okumada materyal seçimini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_o_7_1_1",
                "title": "Türk Sanatı: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Okumada materyal seçimini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_o_7_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_7_4_3",
            "code": "T.K.7.1",
            "title": "Konuşma sürecini yönetebilme&nbsp;",
            "description": "4. Tema: Türk Sanatı kapsamında Konuşma sürecini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_k_7_1_1",
                "title": "Türk Sanatı: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Konuşma sürecini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_k_7_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_7_4_4",
            "code": "T.Y.7.3",
            "title": "Yazısında içerik ve yapıya yönelik seçimlerini yönetebilme&nbsp;",
            "description": "4. Tema: Türk Sanatı kapsamında Yazısında içerik ve yapıya yönelik seçimlerini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_y_7_3_1",
                "title": "Türk Sanatı: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Yazısında içerik ve yapıya yönelik seçimlerini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_y_7_3_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "5. Tema: Okuma Kültürü",
        "intro": "Okuma kültürü teması aracılığıyla bilgilendirici metinde anahtar kelimeleri belirlemeye yönelik çözümleme yapabilme, okuduğunu değerlendirebilme, sözlü ve yazılı olarak eleştirebilme gibi öğrenme çıktıları ile çalışkanlık, estetik, özgürlük gibi değerlerin öğrencilere aktarılması amaçlanmaktadır. Ayrıca öğrencilerde merak, eleştirel bakma, uzmanlaşma gibi eğilimlerin; kendini tanıma (öz farkındalık), kendini düzenleme (öz düzenleme), esneklik gibi sosyal-duygusal öğrenme becerilerinin ve bilgi okuryazarlığı, dijital okuryazarlık, görsel okuryazarlık gibi becerilerin de geliştirilmesi hedeflenmektedir. Dersin anlama alan becerileri olan dinleme/izleme ve okuma becerileriyle anlatma becerileri olan konuşma ve yazma becerileri birbiriyle ilişkilendirilmiştir.",
        "outcomes": [
          {
            "id": "turkce_7_5_1",
            "code": "T.D.7.1",
            "title": "Dinlemede/izlemede materyal seçimini yönetebilme&nbsp;",
            "description": "5. Tema: Okuma Kültürü kapsamında Dinlemede/izlemede materyal seçimini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_d_7_1_1",
                "title": "Okuma Kültürü: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Dinlemede/izlemede materyal seçimini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_d_7_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_7_5_2",
            "code": "T.O.7.1",
            "title": "Okumada materyal seçimini yönetebilme&nbsp;",
            "description": "5. Tema: Okuma Kültürü kapsamında Okumada materyal seçimini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_o_7_1_1",
                "title": "Okuma Kültürü: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Okumada materyal seçimini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_o_7_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_7_5_3",
            "code": "T.K.7.1",
            "title": "Konuşma sürecini yönetebilme",
            "description": "5. Tema: Okuma Kültürü kapsamında Konuşma sürecini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_k_7_1_1",
                "title": "Okuma Kültürü: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Konuşma sürecini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_k_7_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_7_5_4",
            "code": "T.Y.7.3",
            "title": "Yazısında içerik ve yapıya yönelik seçimlerini yönetebilme&nbsp;",
            "description": "5. Tema: Okuma Kültürü kapsamında Yazısında içerik ve yapıya yönelik seçimlerini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_y_7_3_1",
                "title": "Okuma Kültürü: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Yazısında içerik ve yapıya yönelik seçimlerini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_y_7_3_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "6. Tema: Hak Ve Sorumluluklar",
        "intro": "Hak ve sorumluluklar teması aracılığıyla hikâye unsurlarını belirlemeye yönelik çözümleme yapabilme, basılı ve dijital medya metinlerini değerlendirebilme, çoklu ortam ögeleriyle içerik oluşturabilme gibi öğrenme çıktıları ile adalet, özgürlük, sorumluluk gibi değerlerin öğrencilere aktarılması amaçlanmaktadır. Ayrıca öğrencilerde kendine güvenme (öz güven), girişkenlik, sorumluluk gibi eğilimlerin; kendini tanıma (öz farkındalık), iletişim, sorumlu karar verme gibi sosyal-duygusal öğrenme becerilerinin ve bilgi okuryazarlığı, dijital okuryazarlık, vatandaşlık okuryazarlığı gibi becerilerin de geliştirilmesi hedeflenmektedir. Dersin anlama alan becerileri olan dinleme/izleme ve okuma becerileriyle anlatma becerileri olan konuşma ve yazma becerileri birbiriyle ilişkilendirilmiştir.",
        "outcomes": [
          {
            "id": "turkce_7_6_1",
            "code": "T.D.7.1",
            "title": "Dinlemede/izlemede materyal seçimini yönetebilme&nbsp;",
            "description": "6. Tema: Hak Ve Sorumluluklar kapsamında Dinlemede/izlemede materyal seçimini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_d_7_1_1",
                "title": "Hak Ve Sorumluluklar: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Dinlemede/izlemede materyal seçimini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_d_7_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_7_6_2",
            "code": "T.O.7.1",
            "title": "Okumada materyal seçimini yönetebilme&nbsp;",
            "description": "6. Tema: Hak Ve Sorumluluklar kapsamında Okumada materyal seçimini yönetebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_o_7_1_1",
                "title": "Hak Ve Sorumluluklar: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Okumada materyal seçimini yönetebilme&nbsp;\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_o_7_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_7_6_3",
            "code": "T.K.7.1",
            "title": "Konuşma sürecini yönetebilme",
            "description": "6. Tema: Hak Ve Sorumluluklar kapsamında Konuşma sürecini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_k_7_1_1",
                "title": "Hak Ve Sorumluluklar: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Konuşma sürecini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_k_7_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_7_6_4",
            "code": "T.Y.7.1",
            "title": "Yazma sürecini yönetebilme",
            "description": "6. Tema: Hak Ve Sorumluluklar kapsamında Yazma sürecini yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_t_y_7_1_1",
                "title": "Hak Ve Sorumluluklar: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 7. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Yazma sürecini yönetebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_y_7_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          }
        ]
      }
    ],
    "8": [
      {
        "unit": "1. Tema: İletişim Ve Sosyal İlişkiler",
        "outcomes": [
          {
            "id": "turkce_8_1_1",
            "code": "T.8.1.1",
            "title": "Metnin ana fikrini ve yardımcı fikirlerini çözümleyebilme",
            "description": "Okuduğu metindeki örtük anlamları ve yazarın bakış açısını değerlendirir.",
            "templates": [
              {
                "id": "tmpl_t_8_1_1_1",
                "title": "İletişim Ve Sosyal İlişkiler: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 8. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Metnin ana fikrini ve yardımcı fikirlerini çözümleyebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_8_1_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_8_1_2",
            "code": "T.8.1.2",
            "title": "Düşünceyi geliştirme yollarını ve anlatım biçimlerini kullanarak metin üretebilme",
            "description": "Tanımlama, karşılaştırma, tanık gösterme gibi yolları etkin kullanır.",
            "templates": [
              {
                "id": "tmpl_t_8_1_2_1",
                "title": "İletişim Ve Sosyal İlişkiler: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 8. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Düşünceyi geliştirme yollarını ve anlatım biçimlerini kullanarak metin üretebilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_8_1_2_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "2. Tema: Millî Mücadele ve Vatan Sevgisi",
        "outcomes": [
          {
            "id": "turkce_8_2_1",
            "code": "T.8.2.1",
            "title": "Tarihî ve edebî metinlerdeki millî ve manevi değerleri yorumlayabilme",
            "description": "Karakterlerin duygu dünyasını ve dönemin şartlarını analiz eder.",
            "templates": [
              {
                "id": "tmpl_t_8_2_1_1",
                "title": "Millî Mücadele ve Vatan Sevgisi: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 8. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Tarihî ve edebî metinlerdeki millî ve manevi değerleri yorumlayabilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_8_2_1_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          },
          {
            "id": "turkce_8_2_2",
            "code": "T.8.2.2",
            "title": "Özgün bir deneme veya hikaye kaleme alabilme",
            "description": "Yazım kurallarına ve anlatım zenginliğine uygun metin kurgular.",
            "templates": [
              {
                "id": "tmpl_t_8_2_2_1",
                "title": "Millî Mücadele ve Vatan Sevgisi: Resimli Öykü & Çizgi Kitapçık",
                "projectType": "comic",
                "description": "Temanın ana fikrini ve erdemlerini vurgulayan, zengin söz varlığı içeren 4 sahneli resimli hikaye yaz.",
                "aiPrompt": "Sen 8. sınıf Türkçe Maarif Modeli öğretmenisin. Öğrencinin \"Özgün bir deneme veya hikaye kaleme alabilme\" becerisi doğrultusunda olay örgüsü, karakterler ve betimlemeler geliştirmesine sokratik sorularla rehberlik et."
              },
              {
                "id": "tmpl_t_8_2_2_2",
                "title": "Kültür & Edebiyat Dergisi: Yazarın Kaleminden",
                "projectType": "newspaper",
                "description": "Metin analizi, kelime hazinesi ve tematik köşe yazısı içeren 1 sayfalık edebiyat bülteni hazırla.",
                "aiPrompt": "Öğrencinin düşüncelerini etkili bir dille ifade etmesine, deyim ve atasözlerini doğru kullanmasına destek ol."
              }
            ]
          }
        ]
      }
    ]
  },
  "matematik": {
    "5": [
      {
        "unit": "1.Tema: Sayılar Ve Nicelikler (1)",
        "intro": "Bu temada öğrencilerin onluk sayı sistemine ilişkin ön bilgilerini çok basamaklı sayılara genelleyerek kullanabilmeleri, doğal sayılarla ilgili gerçek yaşam problemlerini çözebilmeleri ve dört işlem becerilerini çok basamaklı işlemlere yansıtabilmeleri amaçlanmaktadır",
        "outcomes": [
          {
            "id": "matematik_5_1_1",
            "code": "MAT.5.1.1",
            "title": "Altı basamaklı sayıları okuma ve yazmayı çok basamaklı sayılara genelleyebilme",
            "description": "1.Tema: Sayılar Ve Nicelikler (1) kapsamında Altı basamaklı sayıları okuma ve yazmayı çok basamaklı sayılara genelleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_1_1_1",
                "title": "Matematik Dedektifleri: Sayılar Ve Nicelikler (1) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Altı basamaklı sayıları okuma ve yazmayı çok basamaklı sayılara genelleyebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Altı basamaklı sayıları okuma ve yazmayı çok basamaklı sayılara genelleyebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_1_1_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Altı basamaklı sayıları okuma ve yazmayı çok basamaklı sayılara genelleyebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_5_1_2",
            "code": "MAT.5.1.2",
            "title": "Doğal sayılar ve işlemler içeren gerçek yaşam problemlerini çözebilme",
            "description": "1.Tema: Sayılar Ve Nicelikler (1) kapsamında Doğal sayılar ve işlemler içeren gerçek yaşam problemlerini çözebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_1_2_1",
                "title": "Matematik Dedektifleri: Sayılar Ve Nicelikler (1) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Doğal sayılar ve işlemler içeren gerçek yaşam problemlerini çözebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Doğal sayılar ve işlemler içeren gerçek yaşam problemlerini çözebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_1_2_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Doğal sayılar ve işlemler içeren gerçek yaşam problemlerini çözebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "1.Tema: Sayılar Ve Nicelikler (2)",
        "intro": "Bu temada öğrencilerin kesirlerin farklı gösterimlerini temsiller kullanarak yorumlayabilmeleri ve kullanılan temsilleri değerlendirebilmeleri, kesirlerin farklı gösterimlerinin karşılaştırılmasına yönelik çıkarım yapabilmeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "matematik_5_2_1",
            "code": "MAT.5.1.3",
            "title": "Gerçek yaşam durumlarına karşılık gelen kesirleri farklı biçimlerde temsil edebilme",
            "description": "1.Tema: Sayılar Ve Nicelikler (2) kapsamında Gerçek yaşam durumlarına karşılık gelen kesirleri farklı biçimlerde temsil edebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_1_3_1",
                "title": "Matematik Dedektifleri: Sayılar Ve Nicelikler (2) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Gerçek yaşam durumlarına karşılık gelen kesirleri farklı biçimlerde temsil edebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Gerçek yaşam durumlarına karşılık gelen kesirleri farklı biçimlerde temsil edebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_1_3_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Gerçek yaşam durumlarına karşılık gelen kesirleri farklı biçimlerde temsil edebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_5_2_2",
            "code": "MAT.5.1.4",
            "title": "Farklı gösterimlerle ifade edilen kesirlerin karşılaştırılmasına yönelik çıkarım yapabilme",
            "description": "1.Tema: Sayılar Ve Nicelikler (2) kapsamında Farklı gösterimlerle ifade edilen kesirlerin karşılaştırılmasına yönelik çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_1_4_1",
                "title": "Matematik Dedektifleri: Sayılar Ve Nicelikler (2) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Farklı gösterimlerle ifade edilen kesirlerin karşılaştırılmasına yönelik çıkarım yapabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Farklı gösterimlerle ifade edilen kesirlerin karşılaştırılmasına yönelik çıkarım yapabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_1_4_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Farklı gösterimlerle ifade edilen kesirlerin karşılaştırılmasına yönelik çıkarım yapabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "2.Tema: İşlemlerle Cebirsel Düşünme",
        "intro": "Bu temada öğrencilerin eşitliğin korunumuna ve işlem özelliklerine yönelik muhakeme yapabilmeleri, karşılaştığı durumlarda işlem önceliğini yorumlayabilmeleri, verilen bir örüntünün istenen adımlarını oluşturabilmeleri, sözel ve sembolik temsiller aracılığıyla örüntünün kuralına ilişkin çıkarım yapabilmeleri amaçlanmaktadır. Ayrıca temada temel aritmetik işlemler içeren durumlardaki algoritmaları yorumlayabilmeleri de beklenmektedir.",
        "outcomes": [
          {
            "id": "matematik_5_3_1",
            "code": "MAT.5.2.1",
            "title": "Eşitliğin korunumuna ve işlem özelliklerine yönelik çıkarım yapabilme",
            "description": "2.Tema: İşlemlerle Cebirsel Düşünme kapsamında Eşitliğin korunumuna ve işlem özelliklerine yönelik çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_2_1_1",
                "title": "Matematik Dedektifleri: İşlemlerle Cebirsel Düşünme Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Eşitliğin korunumuna ve işlem özelliklerine yönelik çıkarım yapabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Eşitliğin korunumuna ve işlem özelliklerine yönelik çıkarım yapabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_2_1_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Eşitliğin korunumuna ve işlem özelliklerine yönelik çıkarım yapabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_5_3_2",
            "code": "MAT.5.2.2",
            "title": "Karşılaştığı günlük hayat ya da matematiksel durumlarda işlem önceliğini yorumlayabilme",
            "description": "2.Tema: İşlemlerle Cebirsel Düşünme kapsamında Karşılaştığı günlük hayat ya da matematiksel durumlarda işlem önceliğini yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_2_2_1",
                "title": "Matematik Dedektifleri: İşlemlerle Cebirsel Düşünme Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Karşılaştığı günlük hayat ya da matematiksel durumlarda işlem önceliğini yorumlayabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Karşılaştığı günlük hayat ya da matematiksel durumlarda işlem önceliğini yorumlayabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_2_2_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Karşılaştığı günlük hayat ya da matematiksel durumlarda işlem önceliğini yorumlayabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_5_3_3",
            "code": "MAT.5.2.3",
            "title": "Sayı ve şekil örüntülerinin kuralına ilişkin muhakeme yapabilme",
            "description": "2.Tema: İşlemlerle Cebirsel Düşünme kapsamında Sayı ve şekil örüntülerinin kuralına ilişkin muhakeme yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_2_3_1",
                "title": "Matematik Dedektifleri: İşlemlerle Cebirsel Düşünme Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Sayı ve şekil örüntülerinin kuralına ilişkin muhakeme yapabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Sayı ve şekil örüntülerinin kuralına ilişkin muhakeme yapabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_2_3_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Sayı ve şekil örüntülerinin kuralına ilişkin muhakeme yapabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_5_3_4",
            "code": "MAT.5.2.4",
            "title": "Temel aritmetik işlem içeren durumlardaki algoritmaları yorumlayabilme",
            "description": "2.Tema: İşlemlerle Cebirsel Düşünme kapsamında Temel aritmetik işlem içeren durumlardaki algoritmaları yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_2_4_1",
                "title": "Matematik Dedektifleri: İşlemlerle Cebirsel Düşünme Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Temel aritmetik işlem içeren durumlardaki algoritmaları yorumlayabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Temel aritmetik işlem içeren durumlardaki algoritmaları yorumlayabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_2_4_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Temel aritmetik işlem içeren durumlardaki algoritmaları yorumlayabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "3.Tema: Geometrik Şekiller",
        "intro": "Bu temada öğrencilerin temel geometrik çizimleri yapabilmeleri, açıları ölçme ve çokgenin özelliklerini incelemede matematiksel araç ve teknolojiden yararlanabilmeleri, düzlemde kesişen iki çemberin merkezleri ve kesişim noktalarından biri ile inşa edilen üçgenlere yönelik muhakeme yapabilmeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "matematik_5_4_1",
            "code": "MAT.5.3.1",
            "title": "Temel geometrik çizimler için matematiksel araç ve teknolojiden yararlanabilme",
            "description": "3.Tema: Geometrik Şekiller kapsamında Temel geometrik çizimler için matematiksel araç ve teknolojiden yararlanabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_3_1_1",
                "title": "Matematik Dedektifleri: Geometrik Şekiller Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Temel geometrik çizimler için matematiksel araç ve teknolojiden yararlanabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Temel geometrik çizimler için matematiksel araç ve teknolojiden yararlanabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_3_1_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Temel geometrik çizimler için matematiksel araç ve teknolojiden yararlanabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_5_4_2",
            "code": "MAT.5.3.2",
            "title": "Temel geometrik çizimlere dayalı deneyimlerini yansıtabilme",
            "description": "3.Tema: Geometrik Şekiller kapsamında Temel geometrik çizimlere dayalı deneyimlerini yansıtabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_3_2_1",
                "title": "Matematik Dedektifleri: Geometrik Şekiller Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Temel geometrik çizimlere dayalı deneyimlerini yansıtabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Temel geometrik çizimlere dayalı deneyimlerini yansıtabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_3_2_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Temel geometrik çizimlere dayalı deneyimlerini yansıtabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_5_4_3",
            "code": "MAT.5.3.3",
            "title": "Açıları ölçmek için matematiksel araç ve teknolojiden yararlanabilme",
            "description": "3.Tema: Geometrik Şekiller kapsamında Açıları ölçmek için matematiksel araç ve teknolojiden yararlanabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_3_3_1",
                "title": "Matematik Dedektifleri: Geometrik Şekiller Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Açıları ölçmek için matematiksel araç ve teknolojiden yararlanabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Açıları ölçmek için matematiksel araç ve teknolojiden yararlanabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_3_3_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Açıları ölçmek için matematiksel araç ve teknolojiden yararlanabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_5_4_4",
            "code": "MAT.5.3.4",
            "title": "Düzlemde iki veya üç doğrunun birbirine göre durumuna bağlı olarak oluşabilecek açılara dair çıkarım yapabilme",
            "description": "3.Tema: Geometrik Şekiller kapsamında Düzlemde iki veya üç doğrunun birbirine göre durumuna bağlı olarak oluşabilecek açılara dair çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_3_4_1",
                "title": "Matematik Dedektifleri: Geometrik Şekiller Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Düzlemde iki veya üç doğrunun birbirine göre durumuna bağlı olarak oluşabilecek açılara dair çıkarım yapabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Düzlemde iki veya üç doğrunun birbirine göre durumuna bağlı olarak oluşabilecek açılara dair çıkarım yapabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_3_4_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Düzlemde iki veya üç doğrunun birbirine göre durumuna bağlı olarak oluşabilecek açılara dair çıkarım yapabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_5_4_5",
            "code": "MAT.5.3.5",
            "title": "Çokgenleri düzlemde ardışık olarak kesişen doğruların oluşturduğu kapalı şekiller olarak yorumlayabilme",
            "description": "3.Tema: Geometrik Şekiller kapsamında Çokgenleri düzlemde ardışık olarak kesişen doğruların oluşturduğu kapalı şekiller olarak yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_3_5_1",
                "title": "Matematik Dedektifleri: Geometrik Şekiller Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Çokgenleri düzlemde ardışık olarak kesişen doğruların oluşturduğu kapalı şekiller olarak yorumlayabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Çokgenleri düzlemde ardışık olarak kesişen doğruların oluşturduğu kapalı şekiller olarak yorumlayabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_3_5_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Çokgenleri düzlemde ardışık olarak kesişen doğruların oluşturduğu kapalı şekiller olarak yorumlayabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_5_4_6",
            "code": "MAT.5.3.6",
            "title": "Çokgenlerin özellikleri ile ilgili edindiği deneyimleri yansıtabilme",
            "description": "3.Tema: Geometrik Şekiller kapsamında Çokgenlerin özellikleri ile ilgili edindiği deneyimleri yansıtabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_3_6_1",
                "title": "Matematik Dedektifleri: Geometrik Şekiller Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Çokgenlerin özellikleri ile ilgili edindiği deneyimleri yansıtabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Çokgenlerin özellikleri ile ilgili edindiği deneyimleri yansıtabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_3_6_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Çokgenlerin özellikleri ile ilgili edindiği deneyimleri yansıtabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_5_4_7",
            "code": "MAT.5.3.7",
            "title": "Matematiksel araç ve teknoloji yardımıyla düzlemde iki noktada kesişen çember&nbsp; çiftinin merkezleri ve kesişim noktalarından biri ile inşa edilen üçgenlerin kenar özelliklerine yönelik çıkarım yapabilme",
            "description": "3.Tema: Geometrik Şekiller kapsamında Matematiksel araç ve teknoloji yardımıyla düzlemde iki noktada kesişen çember&nbsp; çiftinin merkezleri ve kesişim noktalarından biri ile inşa edilen üçgenlerin kenar özelliklerine yönelik çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_3_7_1",
                "title": "Matematik Dedektifleri: Geometrik Şekiller Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Matematiksel araç ve teknoloji yardımıyla düzlemde iki noktada kesişen çember&nbsp; çiftinin merkezleri ve kesişim noktalarından biri ile inşa edilen üçgenlerin kenar özelliklerine yönelik çıkarım yapabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Matematiksel araç ve teknoloji yardımıyla düzlemde iki noktada kesişen çember&nbsp; çiftinin merkezleri ve kesişim noktalarından biri ile inşa edilen üçgenlerin kenar özelliklerine yönelik çıkarım yapabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_3_7_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Matematiksel araç ve teknoloji yardımıyla düzlemde iki noktada kesişen çember&nbsp; çiftinin merkezleri ve kesişim noktalarından biri ile inşa edilen üçgenlerin kenar özelliklerine yönelik çıkarım yapabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "4.Tema: Geometrik Nicelikler",
        "intro": "Bu temada öğrencilerin dikdörtgenin çevre uzunluğunu, alanını yorumlayabilmeleri ve ilgili problemleri çözebilmeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "matematik_5_5_1",
            "code": "MAT.5.4.1",
            "title": "Kenar uzunlukları doğal sayı olan bir dikdörtgenin çevre uzunluğu verildiğinde kenar uzunluklarını yorumlayabilme",
            "description": "4.Tema: Geometrik Nicelikler kapsamında Kenar uzunlukları doğal sayı olan bir dikdörtgenin çevre uzunluğu verildiğinde kenar uzunluklarını yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_4_1_1",
                "title": "Matematik Dedektifleri: Geometrik Nicelikler Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Kenar uzunlukları doğal sayı olan bir dikdörtgenin çevre uzunluğu verildiğinde kenar uzunluklarını yorumlayabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Kenar uzunlukları doğal sayı olan bir dikdörtgenin çevre uzunluğu verildiğinde kenar uzunluklarını yorumlayabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_4_1_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Kenar uzunlukları doğal sayı olan bir dikdörtgenin çevre uzunluğu verildiğinde kenar uzunluklarını yorumlayabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_5_5_2",
            "code": "MAT.5.4.2",
            "title": "Birim karelerden yola çıkarak dikdörtgenin alanını değerlendirebilme&nbsp;",
            "description": "4.Tema: Geometrik Nicelikler kapsamında Birim karelerden yola çıkarak dikdörtgenin alanını değerlendirebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_4_2_1",
                "title": "Matematik Dedektifleri: Geometrik Nicelikler Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Birim karelerden yola çıkarak dikdörtgenin alanını değerlendirebilme&nbsp;\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Birim karelerden yola çıkarak dikdörtgenin alanını değerlendirebilme&nbsp;\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_4_2_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Birim karelerden yola çıkarak dikdörtgenin alanını değerlendirebilme&nbsp;\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_5_5_3",
            "code": "MAT.5.4.3",
            "title": "Kenar uzunlukları doğal sayı olan bir dikdörtgenin alanının ölçüsü verildiğinde çevre uzunluğunu, çevre uzunluğu verildiğinde alanını yorumlayabilme",
            "description": "4.Tema: Geometrik Nicelikler kapsamında Kenar uzunlukları doğal sayı olan bir dikdörtgenin alanının ölçüsü verildiğinde çevre uzunluğunu, çevre uzunluğu verildiğinde alanını yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_4_3_1",
                "title": "Matematik Dedektifleri: Geometrik Nicelikler Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Kenar uzunlukları doğal sayı olan bir dikdörtgenin alanının ölçüsü verildiğinde çevre uzunluğunu, çevre uzunluğu verildiğinde alanını yorumlayabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Kenar uzunlukları doğal sayı olan bir dikdörtgenin alanının ölçüsü verildiğinde çevre uzunluğunu, çevre uzunluğu verildiğinde alanını yorumlayabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_4_3_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Kenar uzunlukları doğal sayı olan bir dikdörtgenin alanının ölçüsü verildiğinde çevre uzunluğunu, çevre uzunluğu verildiğinde alanını yorumlayabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_5_5_4",
            "code": "MAT.5.4.4",
            "title": "Dikdörtgenin çevre uzunluğu ve alanı ile ilgili problemleri çözebilme",
            "description": "4.Tema: Geometrik Nicelikler kapsamında Dikdörtgenin çevre uzunluğu ve alanı ile ilgili problemleri çözebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_4_4_1",
                "title": "Matematik Dedektifleri: Geometrik Nicelikler Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Dikdörtgenin çevre uzunluğu ve alanı ile ilgili problemleri çözebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Dikdörtgenin çevre uzunluğu ve alanı ile ilgili problemleri çözebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_4_4_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Dikdörtgenin çevre uzunluğu ve alanı ile ilgili problemleri çözebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "5.Tema: İstatistiksel Araştırma Süreci",
        "intro": "Bu temada öğrencilerin kategorik veriye dayalı istatistiksel araştırma gerektiren gerçek yaşam durumlarında istatistiksel araştırma sürecini yürütebilmeleri ve başkaları tarafından oluşturulmuş grafik, görsel, rapor, sonuç, yorum, çıkarım veya tahminler hakkında tartışabilmeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "matematik_5_6_1",
            "code": "MAT.5.5.1",
            "title": "Kategorik veri ile çalışabilme ve veriye dayalı karar verebilme",
            "description": "5.Tema: İstatistiksel Araştırma Süreci kapsamında Kategorik veri ile çalışabilme ve veriye dayalı karar verebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_5_1_1",
                "title": "Matematik Dedektifleri: İstatistiksel Araştırma Süreci Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Kategorik veri ile çalışabilme ve veriye dayalı karar verebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Kategorik veri ile çalışabilme ve veriye dayalı karar verebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_5_1_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Kategorik veri ile çalışabilme ve veriye dayalı karar verebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_5_6_2",
            "code": "MAT.5.5.2",
            "title": "Başkaları tarafından oluşturulan kategorik veriye dayalı istatistiksel sonuç veya yorumları tartışabilme",
            "description": "5.Tema: İstatistiksel Araştırma Süreci kapsamında Başkaları tarafından oluşturulan kategorik veriye dayalı istatistiksel sonuç veya yorumları tartışabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_5_2_1",
                "title": "Matematik Dedektifleri: İstatistiksel Araştırma Süreci Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Başkaları tarafından oluşturulan kategorik veriye dayalı istatistiksel sonuç veya yorumları tartışabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Başkaları tarafından oluşturulan kategorik veriye dayalı istatistiksel sonuç veya yorumları tartışabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_5_2_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Başkaları tarafından oluşturulan kategorik veriye dayalı istatistiksel sonuç veya yorumları tartışabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "6.Tema: Veriden Olasılığa",
        "intro": "Bu temada öğrencilerin bir olayın olasılığını öznel olarak yorumlayabilmeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "matematik_5_7_1",
            "code": "MAT.5.6.1",
            "title": "Herhangi bir olayın olasılığının 0 (imkânsız) ile 1 (kesin) arasında (0 ve 1 dâhil) olduğunu (olasılık spektrumu) yorumlayabilme",
            "description": "6.Tema: Veriden Olasılığa kapsamında Herhangi bir olayın olasılığının 0 (imkânsız) ile 1 (kesin) arasında (0 ve 1 dâhil) olduğunu (olasılık spektrumu) yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_6_1_1",
                "title": "Matematik Dedektifleri: Veriden Olasılığa Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Herhangi bir olayın olasılığının 0 (imkânsız) ile 1 (kesin) arasında (0 ve 1 dâhil) olduğunu (olasılık spektrumu) yorumlayabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Herhangi bir olayın olasılığının 0 (imkânsız) ile 1 (kesin) arasında (0 ve 1 dâhil) olduğunu (olasılık spektrumu) yorumlayabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_6_1_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Herhangi bir olayın olasılığının 0 (imkânsız) ile 1 (kesin) arasında (0 ve 1 dâhil) olduğunu (olasılık spektrumu) yorumlayabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_5_7_2",
            "code": "MAT.5.6.2",
            "title": "Olayları az ya da çok olasılıklı şeklinde yapılandırabilme",
            "description": "6.Tema: Veriden Olasılığa kapsamında Olayları az ya da çok olasılıklı şeklinde yapılandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_5_6_2_1",
                "title": "Matematik Dedektifleri: Veriden Olasılığa Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Olayları az ya da çok olasılıklı şeklinde yapılandırabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 5. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Olayları az ya da çok olasılıklı şeklinde yapılandırabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_5_6_2_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Olayları az ya da çok olasılıklı şeklinde yapılandırabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      }
    ],
    "6": [
      {
        "unit": "1.Tema: Sayılar Ve Nicelikler (1)",
        "intro": "Bu temada öğrencilerin karşılaştığı problem durumlarında bir doğal sayının çarpan ve kat ilişkisine yönelik muhakeme yapabilmeleri, bölünebilme ile ilgili kriterlere ilişkin çıkarımda bulunabilmeleri ve bir doğal sayının asal olma durumunu ve asal çarpanlarını çözümleyebilmeleri beklenmektedir. Ayrıca temada iki doğal sayının ortak kat ve ortak bölenlerini çeşitli problemler üzerinden yorumlayabilmeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "matematik_6_1_1",
            "code": "MAT.6.1.1",
            "title": "Karşılaştığı problem durumlarında bir doğal sayının çarpan ve katlarına yönelik muhakeme yapabilme&nbsp;",
            "description": "1.Tema: Sayılar Ve Nicelikler (1) kapsamında Karşılaştığı problem durumlarında bir doğal sayının çarpan ve katlarına yönelik muhakeme yapabilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_1_1_1",
                "title": "Matematik Dedektifleri: Sayılar Ve Nicelikler (1) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Karşılaştığı problem durumlarında bir doğal sayının çarpan ve katlarına yönelik muhakeme yapabilme&nbsp;\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Karşılaştığı problem durumlarında bir doğal sayının çarpan ve katlarına yönelik muhakeme yapabilme&nbsp;\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_1_1_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Karşılaştığı problem durumlarında bir doğal sayının çarpan ve katlarına yönelik muhakeme yapabilme&nbsp;\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_6_1_2",
            "code": "MAT.6.1.2",
            "title": "Bir doğal sayının 2, 3, 4, 5, 6, 9 ve 10 ile tam bölünebilme kriterlerine ilişkin çıkarım yapabilme",
            "description": "1.Tema: Sayılar Ve Nicelikler (1) kapsamında Bir doğal sayının 2, 3, 4, 5, 6, 9 ve 10 ile tam bölünebilme kriterlerine ilişkin çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_1_2_1",
                "title": "Matematik Dedektifleri: Sayılar Ve Nicelikler (1) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Bir doğal sayının 2, 3, 4, 5, 6, 9 ve 10 ile tam bölünebilme kriterlerine ilişkin çıkarım yapabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Bir doğal sayının 2, 3, 4, 5, 6, 9 ve 10 ile tam bölünebilme kriterlerine ilişkin çıkarım yapabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_1_2_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Bir doğal sayının 2, 3, 4, 5, 6, 9 ve 10 ile tam bölünebilme kriterlerine ilişkin çıkarım yapabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_6_1_3",
            "code": "MAT.6.1.3",
            "title": "Bir doğal sayının asal olma durumunu ve asal çarpanlarını çözümleyebilme&nbsp;",
            "description": "1.Tema: Sayılar Ve Nicelikler (1) kapsamında Bir doğal sayının asal olma durumunu ve asal çarpanlarını çözümleyebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_1_3_1",
                "title": "Matematik Dedektifleri: Sayılar Ve Nicelikler (1) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Bir doğal sayının asal olma durumunu ve asal çarpanlarını çözümleyebilme&nbsp;\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Bir doğal sayının asal olma durumunu ve asal çarpanlarını çözümleyebilme&nbsp;\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_1_3_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Bir doğal sayının asal olma durumunu ve asal çarpanlarını çözümleyebilme&nbsp;\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_6_1_4",
            "code": "MAT.6.1.4",
            "title": "Günlük hayat problemleri ya da matematiksel durumlar üzerinden ortak kat ve ortak böleni yorumlayabilme",
            "description": "1.Tema: Sayılar Ve Nicelikler (1) kapsamında Günlük hayat problemleri ya da matematiksel durumlar üzerinden ortak kat ve ortak böleni yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_1_4_1",
                "title": "Matematik Dedektifleri: Sayılar Ve Nicelikler (1) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Günlük hayat problemleri ya da matematiksel durumlar üzerinden ortak kat ve ortak böleni yorumlayabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Günlük hayat problemleri ya da matematiksel durumlar üzerinden ortak kat ve ortak böleni yorumlayabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_1_4_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Günlük hayat problemleri ya da matematiksel durumlar üzerinden ortak kat ve ortak böleni yorumlayabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "1.Tema:Sayılar Ve Nicelikler (2)",
        "intro": "Bu temada öğrencilerin karşılaştığı gerçek yaşam durumlarında ondalık gösterimlerin basamak değerlerini kesirlerden yararlanarak yorumlayabilmeleri, kesir ve bölme işlemi arasındaki ilişkiye yönelik tümevarımsal akıl yürütebilmeleri beklenmektedir. Ayrıca bu temada, karşılaştığı günlük hayat ya da matematiksel durumlarda uzunluk ölçme birimlerini inceleyerek değerlendirebilmeleri ve gerçek yaşam durumlarında karşılaşılan kesir, ondalık ve yüzde ile ilgili dört işlem gerektiren problemleri çözebilmeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "matematik_6_2_1",
            "code": "MAT.6.1.5",
            "title": "nbsp;Gerçek yaşam durumlarında ondalık gösterimlerin basamak değerlerini kesirlerden yararlanarak yorumlayabilme",
            "description": "1.Tema:Sayılar Ve Nicelikler (2) kapsamında nbsp;Gerçek yaşam durumlarında ondalık gösterimlerin basamak değerlerini kesirlerden yararlanarak yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_1_5_1",
                "title": "Matematik Dedektifleri: Sayılar Ve Nicelikler (2) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"nbsp;Gerçek yaşam durumlarında ondalık gösterimlerin basamak değerlerini kesirlerden yararlanarak yorumlayabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"nbsp;Gerçek yaşam durumlarında ondalık gösterimlerin basamak değerlerini kesirlerden yararlanarak yorumlayabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_1_5_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"nbsp;Gerçek yaşam durumlarında ondalık gösterimlerin basamak değerlerini kesirlerden yararlanarak yorumlayabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_6_2_2",
            "code": "MAT.6.1.6",
            "title": "Kesir ve bölme işlemi arasındaki ilişkiye yönelik tümevarımsal akıl yürütebilme",
            "description": "1.Tema:Sayılar Ve Nicelikler (2) kapsamında Kesir ve bölme işlemi arasındaki ilişkiye yönelik tümevarımsal akıl yürütebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_1_6_1",
                "title": "Matematik Dedektifleri: Sayılar Ve Nicelikler (2) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Kesir ve bölme işlemi arasındaki ilişkiye yönelik tümevarımsal akıl yürütebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Kesir ve bölme işlemi arasındaki ilişkiye yönelik tümevarımsal akıl yürütebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_1_6_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Kesir ve bölme işlemi arasındaki ilişkiye yönelik tümevarımsal akıl yürütebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_6_2_3",
            "code": "MAT.6.1.7",
            "title": "Gerçek yaşam durumlarında karşılaşılan kesir, ondalık ve yüzde gösterimleri ile ilgili dört işlem gerektiren problemleri çözebilme",
            "description": "1.Tema:Sayılar Ve Nicelikler (2) kapsamında Gerçek yaşam durumlarında karşılaşılan kesir, ondalık ve yüzde gösterimleri ile ilgili dört işlem gerektiren problemleri çözebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_1_7_1",
                "title": "Matematik Dedektifleri: Sayılar Ve Nicelikler (2) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Gerçek yaşam durumlarında karşılaşılan kesir, ondalık ve yüzde gösterimleri ile ilgili dört işlem gerektiren problemleri çözebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Gerçek yaşam durumlarında karşılaşılan kesir, ondalık ve yüzde gösterimleri ile ilgili dört işlem gerektiren problemleri çözebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_1_7_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Gerçek yaşam durumlarında karşılaşılan kesir, ondalık ve yüzde gösterimleri ile ilgili dört işlem gerektiren problemleri çözebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_6_2_4",
            "code": "MAT.6.1.8",
            "title": "Karşılaştığı günlük hayat ya da matematiksel durumlarda standart uzunluk ölçme birimlerini değerlendirebilme",
            "description": "1.Tema:Sayılar Ve Nicelikler (2) kapsamında Karşılaştığı günlük hayat ya da matematiksel durumlarda standart uzunluk ölçme birimlerini değerlendirebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_1_8_1",
                "title": "Matematik Dedektifleri: Sayılar Ve Nicelikler (2) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Karşılaştığı günlük hayat ya da matematiksel durumlarda standart uzunluk ölçme birimlerini değerlendirebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Karşılaştığı günlük hayat ya da matematiksel durumlarda standart uzunluk ölçme birimlerini değerlendirebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_1_8_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Karşılaştığı günlük hayat ya da matematiksel durumlarda standart uzunluk ölçme birimlerini değerlendirebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "2.Tema: İşlemlerle Cebirsel Düşünme Ve Değişimler",
        "intro": "Bu temada öğrencilerin gerçek yaşam durumlarındaki bilinmeyen niceliklerin temsiline ve anlamına ilişkin muhakeme yapabilmeleri, cebirsel ifadelerin anlamına yönelik çıkarımda bulunabilmeleri ve cebirsel ifadeler içeren durumlardaki algoritmaları yorumlayabilmeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "matematik_6_3_1",
            "code": "MAT.6.2.1",
            "title": "Gerçek yaşam durumlarında bilinen niceliklerden bilinmeyen niceliklere ilişkin muhakeme yapabilme",
            "description": "2.Tema: İşlemlerle Cebirsel Düşünme Ve Değişimler kapsamında Gerçek yaşam durumlarında bilinen niceliklerden bilinmeyen niceliklere ilişkin muhakeme yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_2_1_1",
                "title": "Matematik Dedektifleri: İşlemlerle Cebirsel Düşünme Ve Değişimler Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Gerçek yaşam durumlarında bilinen niceliklerden bilinmeyen niceliklere ilişkin muhakeme yapabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Gerçek yaşam durumlarında bilinen niceliklerden bilinmeyen niceliklere ilişkin muhakeme yapabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_2_1_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Gerçek yaşam durumlarında bilinen niceliklerden bilinmeyen niceliklere ilişkin muhakeme yapabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_6_3_2",
            "code": "MAT.6.2.2",
            "title": "Sayı ve şekil örüntülerini yorumlayabilme",
            "description": "2.Tema: İşlemlerle Cebirsel Düşünme Ve Değişimler kapsamında Sayı ve şekil örüntülerini yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_2_2_1",
                "title": "Matematik Dedektifleri: İşlemlerle Cebirsel Düşünme Ve Değişimler Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Sayı ve şekil örüntülerini yorumlayabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Sayı ve şekil örüntülerini yorumlayabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_2_2_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Sayı ve şekil örüntülerini yorumlayabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_6_3_3",
            "code": "MAT.6.2.3",
            "title": "Cebirsel ifadeler içeren durumlardaki algoritmaları yorumlayabilme",
            "description": "2.Tema: İşlemlerle Cebirsel Düşünme Ve Değişimler kapsamında Cebirsel ifadeler içeren durumlardaki algoritmaları yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_2_3_1",
                "title": "Matematik Dedektifleri: İşlemlerle Cebirsel Düşünme Ve Değişimler Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Cebirsel ifadeler içeren durumlardaki algoritmaları yorumlayabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Cebirsel ifadeler içeren durumlardaki algoritmaları yorumlayabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_2_3_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Cebirsel ifadeler içeren durumlardaki algoritmaları yorumlayabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "3.Tema: Geometrik Şekiller",
        "intro": "Bu temada öğrencilerin düzlemde iki paralel doğru ve bir kesenle oluşan açıları sınıflandırabilmeleri; iki paralel doğrunun iki kesenle oluşturduğu şekillerin özelliklerine dair çıkarım yapabilmeleri; yamuk, paralelkenar, eşkenar dörtgen, dikdörtgen ve karenin özelliklerini ifade edebilmeleri, üçgen ve dörtgenlerle ilgili problemleri çözebilmeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "matematik_6_4_1",
            "code": "MAT.6.3.1",
            "title": "Düzlemde iki paralel doğru ve bir kesen ile oluşan açıları sınıflandırabilme&nbsp;",
            "description": "3.Tema: Geometrik Şekiller kapsamında Düzlemde iki paralel doğru ve bir kesen ile oluşan açıları sınıflandırabilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_3_1_1",
                "title": "Matematik Dedektifleri: Geometrik Şekiller Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Düzlemde iki paralel doğru ve bir kesen ile oluşan açıları sınıflandırabilme&nbsp;\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Düzlemde iki paralel doğru ve bir kesen ile oluşan açıları sınıflandırabilme&nbsp;\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_3_1_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Düzlemde iki paralel doğru ve bir kesen ile oluşan açıları sınıflandırabilme&nbsp;\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_6_4_2",
            "code": "MAT.6.3.2",
            "title": "Matematiksel araç ve teknolojiden yararlanarak iki paralel doğrunun iki kesenle oluşturduğu şekillerin özelliklerine dair çıkarım yapabilme&nbsp;",
            "description": "3.Tema: Geometrik Şekiller kapsamında Matematiksel araç ve teknolojiden yararlanarak iki paralel doğrunun iki kesenle oluşturduğu şekillerin özelliklerine dair çıkarım yapabilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_3_2_1",
                "title": "Matematik Dedektifleri: Geometrik Şekiller Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Matematiksel araç ve teknolojiden yararlanarak iki paralel doğrunun iki kesenle oluşturduğu şekillerin özelliklerine dair çıkarım yapabilme&nbsp;\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Matematiksel araç ve teknolojiden yararlanarak iki paralel doğrunun iki kesenle oluşturduğu şekillerin özelliklerine dair çıkarım yapabilme&nbsp;\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_3_2_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Matematiksel araç ve teknolojiden yararlanarak iki paralel doğrunun iki kesenle oluşturduğu şekillerin özelliklerine dair çıkarım yapabilme&nbsp;\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_6_4_3",
            "code": "MAT.6.3.3",
            "title": "Matematiksel araç ve teknolojiden yararlanarak birbirlerini ortalayan doğru parçalarını köşegen kabul eden dörtgenlere yönelik çıkarım yapabilme",
            "description": "3.Tema: Geometrik Şekiller kapsamında Matematiksel araç ve teknolojiden yararlanarak birbirlerini ortalayan doğru parçalarını köşegen kabul eden dörtgenlere yönelik çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_3_3_1",
                "title": "Matematik Dedektifleri: Geometrik Şekiller Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Matematiksel araç ve teknolojiden yararlanarak birbirlerini ortalayan doğru parçalarını köşegen kabul eden dörtgenlere yönelik çıkarım yapabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Matematiksel araç ve teknolojiden yararlanarak birbirlerini ortalayan doğru parçalarını köşegen kabul eden dörtgenlere yönelik çıkarım yapabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_3_3_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Matematiksel araç ve teknolojiden yararlanarak birbirlerini ortalayan doğru parçalarını köşegen kabul eden dörtgenlere yönelik çıkarım yapabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_6_4_4",
            "code": "MAT.6.3.4",
            "title": "Üçgen, yamuk, paralelkenar, eşkenar dörtgen, dikdörtgen ve karenin açıları ile ilgili problemleri çözebilme&nbsp;",
            "description": "3.Tema: Geometrik Şekiller kapsamında Üçgen, yamuk, paralelkenar, eşkenar dörtgen, dikdörtgen ve karenin açıları ile ilgili problemleri çözebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_3_4_1",
                "title": "Matematik Dedektifleri: Geometrik Şekiller Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Üçgen, yamuk, paralelkenar, eşkenar dörtgen, dikdörtgen ve karenin açıları ile ilgili problemleri çözebilme&nbsp;\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Üçgen, yamuk, paralelkenar, eşkenar dörtgen, dikdörtgen ve karenin açıları ile ilgili problemleri çözebilme&nbsp;\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_3_4_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Üçgen, yamuk, paralelkenar, eşkenar dörtgen, dikdörtgen ve karenin açıları ile ilgili problemleri çözebilme&nbsp;\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "4.Tema: Geometrik Nicelikler",
        "intro": "Bu temada öğrencilerin uzunluk ve alan ölçme birimleri arasındaki ilişkilere yönelik analojik akıl yürütebilmeleri, dikdörtgenin alan bağıntısından yola çıkarak paralelkenarın ve üçgenin alan bağıntısına ulaşabilmeleri, çemberin uzunluğu ile çap uzunluğu arasında sabit bir ilişki olduğunu fark ederek pi sayısını keşfedebilmeleri, pi sayısını işe koşarak çemberin uzunluğunu hesaplayabilmeleri ve çemberde merkez açı ile gördüğü yay uzunluğu arasındaki ilişkiye dair tümevarımsal akıl yürütebilmeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "matematik_6_5_1",
            "code": "MAT.6.4.1",
            "title": "Uzunluk ve alan ölçme birimleri arasındaki ilişkilerle ilgili analojik akıl yürütebilme",
            "description": "4.Tema: Geometrik Nicelikler kapsamında Uzunluk ve alan ölçme birimleri arasındaki ilişkilerle ilgili analojik akıl yürütebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_4_1_1",
                "title": "Matematik Dedektifleri: Geometrik Nicelikler Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Uzunluk ve alan ölçme birimleri arasındaki ilişkilerle ilgili analojik akıl yürütebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Uzunluk ve alan ölçme birimleri arasındaki ilişkilerle ilgili analojik akıl yürütebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_4_1_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Uzunluk ve alan ölçme birimleri arasındaki ilişkilerle ilgili analojik akıl yürütebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_6_5_2",
            "code": "MAT.6.4.2",
            "title": "Dikdörtgenin alan bağıntısına yönelik deneyimlerini paralelkenar ve üçgenin alan bağıntılarına yansıtabilme&nbsp;",
            "description": "4.Tema: Geometrik Nicelikler kapsamında Dikdörtgenin alan bağıntısına yönelik deneyimlerini paralelkenar ve üçgenin alan bağıntılarına yansıtabilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_4_2_1",
                "title": "Matematik Dedektifleri: Geometrik Nicelikler Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Dikdörtgenin alan bağıntısına yönelik deneyimlerini paralelkenar ve üçgenin alan bağıntılarına yansıtabilme&nbsp;\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Dikdörtgenin alan bağıntısına yönelik deneyimlerini paralelkenar ve üçgenin alan bağıntılarına yansıtabilme&nbsp;\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_4_2_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Dikdörtgenin alan bağıntısına yönelik deneyimlerini paralelkenar ve üçgenin alan bağıntılarına yansıtabilme&nbsp;\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_6_5_3",
            "code": "MAT.6.4.3",
            "title": "Geometrik şekillerin alanları ile modellenen gerçek yaşam durumlarına yönelik problem çözebilme",
            "description": "4.Tema: Geometrik Nicelikler kapsamında Geometrik şekillerin alanları ile modellenen gerçek yaşam durumlarına yönelik problem çözebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_4_3_1",
                "title": "Matematik Dedektifleri: Geometrik Nicelikler Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Geometrik şekillerin alanları ile modellenen gerçek yaşam durumlarına yönelik problem çözebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Geometrik şekillerin alanları ile modellenen gerçek yaşam durumlarına yönelik problem çözebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_4_3_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Geometrik şekillerin alanları ile modellenen gerçek yaşam durumlarına yönelik problem çözebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_6_5_4",
            "code": "MAT.6.4.4",
            "title": "Çemberin uzunluğu ile çap uzunluğu arasındaki ilişkiye yönelik çıkarım yapabilme",
            "description": "4.Tema: Geometrik Nicelikler kapsamında Çemberin uzunluğu ile çap uzunluğu arasındaki ilişkiye yönelik çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_4_4_1",
                "title": "Matematik Dedektifleri: Geometrik Nicelikler Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Çemberin uzunluğu ile çap uzunluğu arasındaki ilişkiye yönelik çıkarım yapabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Çemberin uzunluğu ile çap uzunluğu arasındaki ilişkiye yönelik çıkarım yapabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_4_4_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Çemberin uzunluğu ile çap uzunluğu arasındaki ilişkiye yönelik çıkarım yapabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_6_5_5",
            "code": "MAT.6.4.5",
            "title": "Çap veya yarıçap uzunluğu verilen bir çemberin uzunluğu ile ilgili problemleri çözebilme",
            "description": "4.Tema: Geometrik Nicelikler kapsamında Çap veya yarıçap uzunluğu verilen bir çemberin uzunluğu ile ilgili problemleri çözebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_4_5_1",
                "title": "Matematik Dedektifleri: Geometrik Nicelikler Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Çap veya yarıçap uzunluğu verilen bir çemberin uzunluğu ile ilgili problemleri çözebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Çap veya yarıçap uzunluğu verilen bir çemberin uzunluğu ile ilgili problemleri çözebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_4_5_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Çap veya yarıçap uzunluğu verilen bir çemberin uzunluğu ile ilgili problemleri çözebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_6_5_6",
            "code": "MAT.6.4.6",
            "title": "Çemberde merkez açının ölçüsü ile gördüğü yayın uzunluğu arasındaki ilişkiye dair tümevarımsal akıl yürütebilme",
            "description": "4.Tema: Geometrik Nicelikler kapsamında Çemberde merkez açının ölçüsü ile gördüğü yayın uzunluğu arasındaki ilişkiye dair tümevarımsal akıl yürütebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_4_6_1",
                "title": "Matematik Dedektifleri: Geometrik Nicelikler Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Çemberde merkez açının ölçüsü ile gördüğü yayın uzunluğu arasındaki ilişkiye dair tümevarımsal akıl yürütebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Çemberde merkez açının ölçüsü ile gördüğü yayın uzunluğu arasındaki ilişkiye dair tümevarımsal akıl yürütebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_4_6_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Çemberde merkez açının ölçüsü ile gördüğü yayın uzunluğu arasındaki ilişkiye dair tümevarımsal akıl yürütebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "5.Tema: İstatistiksel Araştırma Süreci",
        "intro": "Bu temada öğrencilerin kategorik veya nicel (kesikli) veriye dayalı istatistiksel araştırma gerektiren gerçek yaşam durumlarında istatistiksel araştırma süreçlerini yürütebilmeleri ve başkaları tarafından oluşturulmuş grafik, görsel, rapor, sonuç, yorum, çıkarım veya tahminler hakkında tartışabilmeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "matematik_6_6_1",
            "code": "MAT.6.5.1",
            "title": "Kategorik veya nicel (kesikli) veri ile çalışabilme ve veriye dayalı karar verebilme",
            "description": "5.Tema: İstatistiksel Araştırma Süreci kapsamında Kategorik veya nicel (kesikli) veri ile çalışabilme ve veriye dayalı karar verebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_5_1_1",
                "title": "Matematik Dedektifleri: İstatistiksel Araştırma Süreci Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Kategorik veya nicel (kesikli) veri ile çalışabilme ve veriye dayalı karar verebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Kategorik veya nicel (kesikli) veri ile çalışabilme ve veriye dayalı karar verebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_5_1_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Kategorik veya nicel (kesikli) veri ile çalışabilme ve veriye dayalı karar verebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_6_6_2",
            "code": "MAT.6.5.2",
            "title": "Başkaları tarafından oluşturulan kategorik veya nicel (kesikli) veriye dayalı istatistiksel sonuç veya yorumları tartışabilme",
            "description": "5.Tema: İstatistiksel Araştırma Süreci kapsamında Başkaları tarafından oluşturulan kategorik veya nicel (kesikli) veriye dayalı istatistiksel sonuç veya yorumları tartışabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_5_2_1",
                "title": "Matematik Dedektifleri: İstatistiksel Araştırma Süreci Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Başkaları tarafından oluşturulan kategorik veya nicel (kesikli) veriye dayalı istatistiksel sonuç veya yorumları tartışabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Başkaları tarafından oluşturulan kategorik veya nicel (kesikli) veriye dayalı istatistiksel sonuç veya yorumları tartışabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_5_2_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Başkaları tarafından oluşturulan kategorik veya nicel (kesikli) veriye dayalı istatistiksel sonuç veya yorumları tartışabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "6.Tema: Veriden Olasılığa",
        "intro": "Bu temada öğrencilerin olasılığı deneysel olarak yorumlayabilmeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "matematik_6_7_1",
            "code": "MAT.6.6.1",
            "title": "Bir olayın olasılığını gözleme dayalı tahmin edebilme",
            "description": "6.Tema: Veriden Olasılığa kapsamında Bir olayın olasılığını gözleme dayalı tahmin edebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_6_6_1_1",
                "title": "Matematik Dedektifleri: Veriden Olasılığa Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Bir olayın olasılığını gözleme dayalı tahmin edebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 6. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Bir olayın olasılığını gözleme dayalı tahmin edebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_6_6_1_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Bir olayın olasılığını gözleme dayalı tahmin edebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      }
    ],
    "7": [
      {
        "unit": "1.Tema: Sayılar Ve Nicelikler (1)",
        "intro": "Bu temada öğrencilerin sayılar hakkındaki bilgilerini doğal sayılardan tam sayılara, tam sayılardan rasyonel sayılara genişletebilmesi, paydası 1 olan rasyonel sayıları tam sayılar olarak yorumlayabilmesi ve tam sayılardan başlayarak rasyonel sayılarla toplama, çıkarma, çarpma ve bölme işlemlerini gerçek yaşam problemlerinden yola çıkarak çözebilmesi amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "matematik_7_1_1",
            "code": "MAT.7.1.1",
            "title": "Gerçek yaşam ya da matematiksel durumlarda doğal sayı, tam sayı ve rasyonel sayıları yorumlayabilme",
            "description": "1.Tema: Sayılar Ve Nicelikler (1) kapsamında Gerçek yaşam ya da matematiksel durumlarda doğal sayı, tam sayı ve rasyonel sayıları yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_1_1_1",
                "title": "Matematik Dedektifleri: Sayılar Ve Nicelikler (1) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Gerçek yaşam ya da matematiksel durumlarda doğal sayı, tam sayı ve rasyonel sayıları yorumlayabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Gerçek yaşam ya da matematiksel durumlarda doğal sayı, tam sayı ve rasyonel sayıları yorumlayabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_1_1_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Gerçek yaşam ya da matematiksel durumlarda doğal sayı, tam sayı ve rasyonel sayıları yorumlayabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_7_1_2",
            "code": "MAT.7.1.2",
            "title": "Gerçek yaşam durumlarında rasyonel sayıların ondalık gösterimlerini yansıtabilme",
            "description": "1.Tema: Sayılar Ve Nicelikler (1) kapsamında Gerçek yaşam durumlarında rasyonel sayıların ondalık gösterimlerini yansıtabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_1_2_1",
                "title": "Matematik Dedektifleri: Sayılar Ve Nicelikler (1) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Gerçek yaşam durumlarında rasyonel sayıların ondalık gösterimlerini yansıtabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Gerçek yaşam durumlarında rasyonel sayıların ondalık gösterimlerini yansıtabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_1_2_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Gerçek yaşam durumlarında rasyonel sayıların ondalık gösterimlerini yansıtabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_7_1_3",
            "code": "MAT.7.1.3",
            "title": "Rasyonel sayıların karşılaştırma ve sıralama ilişkilerini yorumlayabilme&nbsp;",
            "description": "1.Tema: Sayılar Ve Nicelikler (1) kapsamında Rasyonel sayıların karşılaştırma ve sıralama ilişkilerini yorumlayabilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_1_3_1",
                "title": "Matematik Dedektifleri: Sayılar Ve Nicelikler (1) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Rasyonel sayıların karşılaştırma ve sıralama ilişkilerini yorumlayabilme&nbsp;\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Rasyonel sayıların karşılaştırma ve sıralama ilişkilerini yorumlayabilme&nbsp;\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_1_3_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Rasyonel sayıların karşılaştırma ve sıralama ilişkilerini yorumlayabilme&nbsp;\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_7_1_4",
            "code": "MAT.7.1.4",
            "title": "Rasyonel sayılar ve işlemler içeren gerçek yaşam problemlerini çözebilme",
            "description": "1.Tema: Sayılar Ve Nicelikler (1) kapsamında Rasyonel sayılar ve işlemler içeren gerçek yaşam problemlerini çözebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_1_4_1",
                "title": "Matematik Dedektifleri: Sayılar Ve Nicelikler (1) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Rasyonel sayılar ve işlemler içeren gerçek yaşam problemlerini çözebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Rasyonel sayılar ve işlemler içeren gerçek yaşam problemlerini çözebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_1_4_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Rasyonel sayılar ve işlemler içeren gerçek yaşam problemlerini çözebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "1.Tema: Sayılar Ve Nicelikler (2)",
        "intro": "Bu temada öğrencilerin gerçek yaşam bağlamları üzerinden oran ilişkilerine yönelik muhakeme yapabilmeleri, orantılı durumları yorumlayabilmeleri ve gerçek yaşam durumları üzerinden doğru orantılı durumlara ilişkin problemleri çözebilmeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "matematik_7_2_1",
            "code": "MAT.7.1.5",
            "title": "Gerçek yaşam durumları üzerinden oran ilişkileri hakkında muhakeme yapabilme",
            "description": "1.Tema: Sayılar Ve Nicelikler (2) kapsamında Gerçek yaşam durumları üzerinden oran ilişkileri hakkında muhakeme yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_1_5_1",
                "title": "Matematik Dedektifleri: Sayılar Ve Nicelikler (2) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Gerçek yaşam durumları üzerinden oran ilişkileri hakkında muhakeme yapabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Gerçek yaşam durumları üzerinden oran ilişkileri hakkında muhakeme yapabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_1_5_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Gerçek yaşam durumları üzerinden oran ilişkileri hakkında muhakeme yapabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_7_2_2",
            "code": "MAT.7.1.6",
            "title": "Gerçek yaşam durumları üzerinden orantılı durumları yorumlayabilme",
            "description": "1.Tema: Sayılar Ve Nicelikler (2) kapsamında Gerçek yaşam durumları üzerinden orantılı durumları yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_1_6_1",
                "title": "Matematik Dedektifleri: Sayılar Ve Nicelikler (2) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Gerçek yaşam durumları üzerinden orantılı durumları yorumlayabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Gerçek yaşam durumları üzerinden orantılı durumları yorumlayabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_1_6_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Gerçek yaşam durumları üzerinden orantılı durumları yorumlayabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_7_2_3",
            "code": "MAT.7.1.7",
            "title": "Gerçek yaşam durumları üzerinden doğru orantılı durumlara ilişkin problemleri çözebilme&nbsp;",
            "description": "1.Tema: Sayılar Ve Nicelikler (2) kapsamında Gerçek yaşam durumları üzerinden doğru orantılı durumlara ilişkin problemleri çözebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_1_7_1",
                "title": "Matematik Dedektifleri: Sayılar Ve Nicelikler (2) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Gerçek yaşam durumları üzerinden doğru orantılı durumlara ilişkin problemleri çözebilme&nbsp;\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Gerçek yaşam durumları üzerinden doğru orantılı durumlara ilişkin problemleri çözebilme&nbsp;\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_1_7_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Gerçek yaşam durumları üzerinden doğru orantılı durumlara ilişkin problemleri çözebilme&nbsp;\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "2.Tema: İşlemlerle Cebirsel Düşünme Ve Değişimler",
        "intro": "Bu temada öğrencilerin cebirsel ifadelerle toplama, çıkarma ve bir rasyonel sayıyı bir cebirsel ifadeyle çarpma işlemini yorumlayabilmeleri, denklem ve eşitsizlikleri kullanarak matematiksel problemleri çözebilmeleri, sayılar ve özellikleri üzerine muhakeme yapabilmeleri, temel aritmetik ve cebirsel ifadelerle işlem içeren durumlardaki süreci algoritma ifade yöntemlerini kullanarak yapılandırabilmeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "matematik_7_3_1",
            "code": "MAT.7.2.1",
            "title": "Gerçek yaşam durumları ya da matematiksel durumlar üzerinden cebirsel ifadelerle toplama, çıkarma ve bir rasyonel sayıyla çarpma işlemlerini yorumlayabilme",
            "description": "2.Tema: İşlemlerle Cebirsel Düşünme Ve Değişimler kapsamında Gerçek yaşam durumları ya da matematiksel durumlar üzerinden cebirsel ifadelerle toplama, çıkarma ve bir rasyonel sayıyla çarpma işlemlerini yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_2_1_1",
                "title": "Matematik Dedektifleri: İşlemlerle Cebirsel Düşünme Ve Değişimler Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Gerçek yaşam durumları ya da matematiksel durumlar üzerinden cebirsel ifadelerle toplama, çıkarma ve bir rasyonel sayıyla çarpma işlemlerini yorumlayabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Gerçek yaşam durumları ya da matematiksel durumlar üzerinden cebirsel ifadelerle toplama, çıkarma ve bir rasyonel sayıyla çarpma işlemlerini yorumlayabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_2_1_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Gerçek yaşam durumları ya da matematiksel durumlar üzerinden cebirsel ifadelerle toplama, çıkarma ve bir rasyonel sayıyla çarpma işlemlerini yorumlayabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_7_3_2",
            "code": "MAT.7.2.2",
            "title": "Birinci dereceden bir bilinmeyenli denklem ve birinci dereceden bir bilinmeyenli eşitsizlik içeren gerçek yaşam problemlerini çözebilme",
            "description": "2.Tema: İşlemlerle Cebirsel Düşünme Ve Değişimler kapsamında Birinci dereceden bir bilinmeyenli denklem ve birinci dereceden bir bilinmeyenli eşitsizlik içeren gerçek yaşam problemlerini çözebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_2_2_1",
                "title": "Matematik Dedektifleri: İşlemlerle Cebirsel Düşünme Ve Değişimler Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Birinci dereceden bir bilinmeyenli denklem ve birinci dereceden bir bilinmeyenli eşitsizlik içeren gerçek yaşam problemlerini çözebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Birinci dereceden bir bilinmeyenli denklem ve birinci dereceden bir bilinmeyenli eşitsizlik içeren gerçek yaşam problemlerini çözebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_2_2_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Birinci dereceden bir bilinmeyenli denklem ve birinci dereceden bir bilinmeyenli eşitsizlik içeren gerçek yaşam problemlerini çözebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_7_3_3",
            "code": "MAT.7.2.3",
            "title": "Sayılar ve özelliklerini içeren ispatlara ilişkin matematiksel muhakeme yapabilme",
            "description": "2.Tema: İşlemlerle Cebirsel Düşünme Ve Değişimler kapsamında Sayılar ve özelliklerini içeren ispatlara ilişkin matematiksel muhakeme yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_2_3_1",
                "title": "Matematik Dedektifleri: İşlemlerle Cebirsel Düşünme Ve Değişimler Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Sayılar ve özelliklerini içeren ispatlara ilişkin matematiksel muhakeme yapabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Sayılar ve özelliklerini içeren ispatlara ilişkin matematiksel muhakeme yapabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_2_3_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Sayılar ve özelliklerini içeren ispatlara ilişkin matematiksel muhakeme yapabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_7_3_4",
            "code": "MAT.7.2.4",
            "title": "Temel aritmetik ve cebirsel ifadelerle işlem içeren durumlardaki süreci algoritma ifade yöntemlerini kullanarak yapılandırabilme",
            "description": "2.Tema: İşlemlerle Cebirsel Düşünme Ve Değişimler kapsamında Temel aritmetik ve cebirsel ifadelerle işlem içeren durumlardaki süreci algoritma ifade yöntemlerini kullanarak yapılandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_2_4_1",
                "title": "Matematik Dedektifleri: İşlemlerle Cebirsel Düşünme Ve Değişimler Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Temel aritmetik ve cebirsel ifadelerle işlem içeren durumlardaki süreci algoritma ifade yöntemlerini kullanarak yapılandırabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Temel aritmetik ve cebirsel ifadelerle işlem içeren durumlardaki süreci algoritma ifade yöntemlerini kullanarak yapılandırabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_2_4_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Temel aritmetik ve cebirsel ifadelerle işlem içeren durumlardaki süreci algoritma ifade yöntemlerini kullanarak yapılandırabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "3. Tema: Dönüşüm",
        "intro": "Bu temada öğrencilerin şekillerin bir doğruya göre yansıma dönüşümü altındaki görüntülerinin oluşturulmasına dair çıkarım yapabilmeleri ve simetri doğrusuna ilişkin deneyimlerini orta dikme ve açıortay inşalarına yansıtabilmeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "matematik_7_4_1",
            "code": "MAT.7.3.1",
            "title": "Şekillerin yansıma dönüşümü altındaki görüntülerinin oluşturulmasına dair çıkarım yapabilme",
            "description": "3. Tema: Dönüşüm kapsamında Şekillerin yansıma dönüşümü altındaki görüntülerinin oluşturulmasına dair çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_3_1_1",
                "title": "Matematik Dedektifleri: Dönüşüm Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Şekillerin yansıma dönüşümü altındaki görüntülerinin oluşturulmasına dair çıkarım yapabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Şekillerin yansıma dönüşümü altındaki görüntülerinin oluşturulmasına dair çıkarım yapabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_3_1_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Şekillerin yansıma dönüşümü altındaki görüntülerinin oluşturulmasına dair çıkarım yapabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_7_4_2",
            "code": "MAT.7.3.2",
            "title": "Yansıma dönüşümündeki deneyimlerini orta dikme ve açıortay inşasına yansıtabilme",
            "description": "3. Tema: Dönüşüm kapsamında Yansıma dönüşümündeki deneyimlerini orta dikme ve açıortay inşasına yansıtabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_3_2_1",
                "title": "Matematik Dedektifleri: Dönüşüm Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Yansıma dönüşümündeki deneyimlerini orta dikme ve açıortay inşasına yansıtabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Yansıma dönüşümündeki deneyimlerini orta dikme ve açıortay inşasına yansıtabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_3_2_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Yansıma dönüşümündeki deneyimlerini orta dikme ve açıortay inşasına yansıtabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "4. Tema: Geometrik Nicelikler (1)",
        "intro": "Bu temada öğrencilerin geometrik cisimler ve görünümlerini yorumlayabilmeleri, dikdörtgenler prizmaları ile modellenen cisimlerin yüzey alanını ve hacmini hesaplayabilmeleri, hacim ölçme birimleri arasındaki ilişkileri değerlendirebilmeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "matematik_7_5_1",
            "code": "MAT.7.4.1",
            "title": "Eş küplerle oluşturulan yapılar ile görünümleri arasındaki ilişkiyi çözümleyebilme",
            "description": "4. Tema: Geometrik Nicelikler (1) kapsamında Eş küplerle oluşturulan yapılar ile görünümleri arasındaki ilişkiyi çözümleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_4_1_1",
                "title": "Matematik Dedektifleri: Geometrik Nicelikler (1) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Eş küplerle oluşturulan yapılar ile görünümleri arasındaki ilişkiyi çözümleyebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Eş küplerle oluşturulan yapılar ile görünümleri arasındaki ilişkiyi çözümleyebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_4_1_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Eş küplerle oluşturulan yapılar ile görünümleri arasındaki ilişkiyi çözümleyebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_7_5_2",
            "code": "MAT.7.4.2",
            "title": "Dikdörtgenler prizmasının yüzey alanını yorumlayabilme&nbsp;",
            "description": "4. Tema: Geometrik Nicelikler (1) kapsamında Dikdörtgenler prizmasının yüzey alanını yorumlayabilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_4_2_1",
                "title": "Matematik Dedektifleri: Geometrik Nicelikler (1) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Dikdörtgenler prizmasının yüzey alanını yorumlayabilme&nbsp;\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Dikdörtgenler prizmasının yüzey alanını yorumlayabilme&nbsp;\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_4_2_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Dikdörtgenler prizmasının yüzey alanını yorumlayabilme&nbsp;\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_7_5_3",
            "code": "MAT.7.4.3",
            "title": "Dikdörtgenler prizmasının hacmini eş nesneler aracılığıyla yorumlayabilme",
            "description": "4. Tema: Geometrik Nicelikler (1) kapsamında Dikdörtgenler prizmasının hacmini eş nesneler aracılığıyla yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_4_3_1",
                "title": "Matematik Dedektifleri: Geometrik Nicelikler (1) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Dikdörtgenler prizmasının hacmini eş nesneler aracılığıyla yorumlayabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Dikdörtgenler prizmasının hacmini eş nesneler aracılığıyla yorumlayabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_4_3_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Dikdörtgenler prizmasının hacmini eş nesneler aracılığıyla yorumlayabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_7_5_4",
            "code": "MAT.7.4.4",
            "title": "Dikdörtgenler prizmasının hacim bağıntısını değerlendirebilme",
            "description": "4. Tema: Geometrik Nicelikler (1) kapsamında Dikdörtgenler prizmasının hacim bağıntısını değerlendirebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_4_4_1",
                "title": "Matematik Dedektifleri: Geometrik Nicelikler (1) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Dikdörtgenler prizmasının hacim bağıntısını değerlendirebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Dikdörtgenler prizmasının hacim bağıntısını değerlendirebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_4_4_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Dikdörtgenler prizmasının hacim bağıntısını değerlendirebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_7_5_5",
            "code": "MAT.7.4.5",
            "title": "Hacim ölçme birimleri arasındaki ilişkileri değerlendirebilme &nbsp;",
            "description": "4. Tema: Geometrik Nicelikler (1) kapsamında Hacim ölçme birimleri arasındaki ilişkileri değerlendirebilme &nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_4_5_1",
                "title": "Matematik Dedektifleri: Geometrik Nicelikler (1) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Hacim ölçme birimleri arasındaki ilişkileri değerlendirebilme &nbsp;\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Hacim ölçme birimleri arasındaki ilişkileri değerlendirebilme &nbsp;\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_4_5_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Hacim ölçme birimleri arasındaki ilişkileri değerlendirebilme &nbsp;\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_7_5_6",
            "code": "MAT.7.4.6",
            "title": "Günlük hayat durumlarında dikdörtgenler prizmaları ile modellenen cisimlerin yüzey alanı ve hacmine yönelik problem çözebilme&nbsp;",
            "description": "4. Tema: Geometrik Nicelikler (1) kapsamında Günlük hayat durumlarında dikdörtgenler prizmaları ile modellenen cisimlerin yüzey alanı ve hacmine yönelik problem çözebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_4_6_1",
                "title": "Matematik Dedektifleri: Geometrik Nicelikler (1) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Günlük hayat durumlarında dikdörtgenler prizmaları ile modellenen cisimlerin yüzey alanı ve hacmine yönelik problem çözebilme&nbsp;\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Günlük hayat durumlarında dikdörtgenler prizmaları ile modellenen cisimlerin yüzey alanı ve hacmine yönelik problem çözebilme&nbsp;\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_4_6_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Günlük hayat durumlarında dikdörtgenler prizmaları ile modellenen cisimlerin yüzey alanı ve hacmine yönelik problem çözebilme&nbsp;\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "4.Tema: Geometrik Nicelikler (2)",
        "intro": "Bu temada öğrencilerin yamuk, eşkenar dörtgen ve dairenin alan bağıntılarına yönelik çıkarımlar yapabilmeleri ve edindikleri deneyimleri işe koşarak daire, daire dilimi, eşkenar dörtgen ve yamuğun alanına yönelik günlük hayat problemlerini çözebilmeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "matematik_7_6_1",
            "code": "MAT.7.4.7",
            "title": "Dikdörtgenin, paralelkenarın alanına ve çemberin uzunluğuna ilişkin deneyimlerini dairenin alan bağıntısına yansıtabilme",
            "description": "4.Tema: Geometrik Nicelikler (2) kapsamında Dikdörtgenin, paralelkenarın alanına ve çemberin uzunluğuna ilişkin deneyimlerini dairenin alan bağıntısına yansıtabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_4_7_1",
                "title": "Matematik Dedektifleri: Geometrik Nicelikler (2) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Dikdörtgenin, paralelkenarın alanına ve çemberin uzunluğuna ilişkin deneyimlerini dairenin alan bağıntısına yansıtabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Dikdörtgenin, paralelkenarın alanına ve çemberin uzunluğuna ilişkin deneyimlerini dairenin alan bağıntısına yansıtabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_4_7_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Dikdörtgenin, paralelkenarın alanına ve çemberin uzunluğuna ilişkin deneyimlerini dairenin alan bağıntısına yansıtabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_7_6_2",
            "code": "MAT.7.4.8",
            "title": "Çemberde merkez açı ve gördüğü yay uzunluğu arasındaki ilişkiden yola çıkarak daire ve daire diliminin alanları arasındaki ilişkiye yönelik analojik akıl yürütebilme",
            "description": "4.Tema: Geometrik Nicelikler (2) kapsamında Çemberde merkez açı ve gördüğü yay uzunluğu arasındaki ilişkiden yola çıkarak daire ve daire diliminin alanları arasındaki ilişkiye yönelik analojik akıl yürütebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_4_8_1",
                "title": "Matematik Dedektifleri: Geometrik Nicelikler (2) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Çemberde merkez açı ve gördüğü yay uzunluğu arasındaki ilişkiden yola çıkarak daire ve daire diliminin alanları arasındaki ilişkiye yönelik analojik akıl yürütebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Çemberde merkez açı ve gördüğü yay uzunluğu arasındaki ilişkiden yola çıkarak daire ve daire diliminin alanları arasındaki ilişkiye yönelik analojik akıl yürütebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_4_8_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Çemberde merkez açı ve gördüğü yay uzunluğu arasındaki ilişkiden yola çıkarak daire ve daire diliminin alanları arasındaki ilişkiye yönelik analojik akıl yürütebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_7_6_3",
            "code": "MAT.7.4.9",
            "title": "Eşkenar dörtgen ve yamuğun alan bağıntılarına dair çıkarım yapabilme",
            "description": "4.Tema: Geometrik Nicelikler (2) kapsamında Eşkenar dörtgen ve yamuğun alan bağıntılarına dair çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_4_9_1",
                "title": "Matematik Dedektifleri: Geometrik Nicelikler (2) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Eşkenar dörtgen ve yamuğun alan bağıntılarına dair çıkarım yapabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Eşkenar dörtgen ve yamuğun alan bağıntılarına dair çıkarım yapabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_4_9_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Eşkenar dörtgen ve yamuğun alan bağıntılarına dair çıkarım yapabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_7_6_4",
            "code": "MAT.7.4.10",
            "title": "Günlük hayat durumlarında daire, daire dilimi, eşkenar dörtgen ve yamuğun alanına ilişkin problem çözebilme",
            "description": "4.Tema: Geometrik Nicelikler (2) kapsamında Günlük hayat durumlarında daire, daire dilimi, eşkenar dörtgen ve yamuğun alanına ilişkin problem çözebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_4_10_1",
                "title": "Matematik Dedektifleri: Geometrik Nicelikler (2) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Günlük hayat durumlarında daire, daire dilimi, eşkenar dörtgen ve yamuğun alanına ilişkin problem çözebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Günlük hayat durumlarında daire, daire dilimi, eşkenar dörtgen ve yamuğun alanına ilişkin problem çözebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_4_10_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Günlük hayat durumlarında daire, daire dilimi, eşkenar dörtgen ve yamuğun alanına ilişkin problem çözebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "5.Tema: Geometrik Şekiller",
        "intro": "Bu temada öğrencilerin üçgende yardımcı elemanları belirleyebilmeleri ve deneyimlerini üçgenlerde kenarortay inşasına yansıtabilmeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "matematik_7_7_1",
            "code": "MAT.7.5.1",
            "title": "Matematiksel araç ve teknolojiden yararlanarak üçgende kenarortayı, açıortayı ve yüksekliği çözümleyebilme&nbsp;",
            "description": "5.Tema: Geometrik Şekiller kapsamında Matematiksel araç ve teknolojiden yararlanarak üçgende kenarortayı, açıortayı ve yüksekliği çözümleyebilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_5_1_1",
                "title": "Matematik Dedektifleri: Geometrik Şekiller Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Matematiksel araç ve teknolojiden yararlanarak üçgende kenarortayı, açıortayı ve yüksekliği çözümleyebilme&nbsp;\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Matematiksel araç ve teknolojiden yararlanarak üçgende kenarortayı, açıortayı ve yüksekliği çözümleyebilme&nbsp;\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_5_1_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Matematiksel araç ve teknolojiden yararlanarak üçgende kenarortayı, açıortayı ve yüksekliği çözümleyebilme&nbsp;\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_7_7_2",
            "code": "MAT.7.5.2",
            "title": "Orta dikme inşasına yönelik deneyimlerini üçgende kenarortay inşasına yansıtabilme",
            "description": "5.Tema: Geometrik Şekiller kapsamında Orta dikme inşasına yönelik deneyimlerini üçgende kenarortay inşasına yansıtabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_5_2_1",
                "title": "Matematik Dedektifleri: Geometrik Şekiller Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Orta dikme inşasına yönelik deneyimlerini üçgende kenarortay inşasına yansıtabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Orta dikme inşasına yönelik deneyimlerini üçgende kenarortay inşasına yansıtabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_5_2_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Orta dikme inşasına yönelik deneyimlerini üçgende kenarortay inşasına yansıtabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "6.Tema: İstatistiksel Araştırma Süreci",
        "intro": "Bu temada öğrencilerin kategorik veya nicel (sürekli) veriye dayalı istatistiksel araştırma gerektiren gerçek yaşam durumlarında istatistiksel araştırma sürecini yürütebilmeleri ve başkaları tarafından oluşturulmuş grafik, görsel, rapor, sonuç, yorum, çıkarım veya tahminler hakkında tartışabilmeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "matematik_7_8_1",
            "code": "MAT.7.6.1",
            "title": "Kategorik veya nicel (sürekli) veri ile çalışabilme ve veriye dayalı karar verebilme",
            "description": "6.Tema: İstatistiksel Araştırma Süreci kapsamında Kategorik veya nicel (sürekli) veri ile çalışabilme ve veriye dayalı karar verebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_6_1_1",
                "title": "Matematik Dedektifleri: İstatistiksel Araştırma Süreci Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Kategorik veya nicel (sürekli) veri ile çalışabilme ve veriye dayalı karar verebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Kategorik veya nicel (sürekli) veri ile çalışabilme ve veriye dayalı karar verebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_6_1_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Kategorik veya nicel (sürekli) veri ile çalışabilme ve veriye dayalı karar verebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_7_8_2",
            "code": "MAT.7.6.2",
            "title": "Başkaları tarafından oluşturulan kategorik veya nicel (sürekli) veriye dayalı istatistiksel sonuç veya yorumları tartışabilme",
            "description": "6.Tema: İstatistiksel Araştırma Süreci kapsamında Başkaları tarafından oluşturulan kategorik veya nicel (sürekli) veriye dayalı istatistiksel sonuç veya yorumları tartışabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_6_2_1",
                "title": "Matematik Dedektifleri: İstatistiksel Araştırma Süreci Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Başkaları tarafından oluşturulan kategorik veya nicel (sürekli) veriye dayalı istatistiksel sonuç veya yorumları tartışabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Başkaları tarafından oluşturulan kategorik veya nicel (sürekli) veriye dayalı istatistiksel sonuç veya yorumları tartışabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_6_2_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Başkaları tarafından oluşturulan kategorik veya nicel (sürekli) veriye dayalı istatistiksel sonuç veya yorumları tartışabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "7.Tema: Veriden Olasılığa",
        "intro": "Bu temada öğrencilerin ayrık olan ve ayrık olmayan olayları, eşit olasılıklı ve eşit olasılıklı olmayan olayları, tümleyen olay kavramlarını ve bu olayların olasılıklarını teorik olasılıkla inceleyebilmeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "matematik_7_9_1",
            "code": "MAT.7.7.1",
            "title": "Bir olayın ve tümleyeninin olasılığına ilişkin tümevarımsal akıl yürütebilme",
            "description": "7.Tema: Veriden Olasılığa kapsamında Bir olayın ve tümleyeninin olasılığına ilişkin tümevarımsal akıl yürütebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_7_1_1",
                "title": "Matematik Dedektifleri: Veriden Olasılığa Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Bir olayın ve tümleyeninin olasılığına ilişkin tümevarımsal akıl yürütebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Bir olayın ve tümleyeninin olasılığına ilişkin tümevarımsal akıl yürütebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_7_1_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Bir olayın ve tümleyeninin olasılığına ilişkin tümevarımsal akıl yürütebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_7_9_2",
            "code": "MAT.7.7.2",
            "title": "Aynı deneye ait olayların eşit olasılıklı olma durumlarını değerlendirebilme",
            "description": "7.Tema: Veriden Olasılığa kapsamında Aynı deneye ait olayların eşit olasılıklı olma durumlarını değerlendirebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_7_2_1",
                "title": "Matematik Dedektifleri: Veriden Olasılığa Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Aynı deneye ait olayların eşit olasılıklı olma durumlarını değerlendirebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Aynı deneye ait olayların eşit olasılıklı olma durumlarını değerlendirebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_7_2_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Aynı deneye ait olayların eşit olasılıklı olma durumlarını değerlendirebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_7_9_3",
            "code": "MAT.7.7.3",
            "title": "Olayları ayrık olma ve ayrık olmama durumlarına göre sınıflandırabilme",
            "description": "7.Tema: Veriden Olasılığa kapsamında Olayları ayrık olma ve ayrık olmama durumlarına göre sınıflandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_mat_7_7_3_1",
                "title": "Matematik Dedektifleri: Veriden Olasılığa Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Olayları ayrık olma ve ayrık olmama durumlarına göre sınıflandırabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 7. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Olayları ayrık olma ve ayrık olmama durumlarına göre sınıflandırabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_7_7_3_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Olayları ayrık olma ve ayrık olmama durumlarına göre sınıflandırabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      }
    ],
    "8": [
      {
        "unit": "1.Tema: Sayılar Ve Nicelikler (Çarpanlar ve Katlar / Üslü İfadeler)",
        "outcomes": [
          {
            "id": "matematik_8_1_1",
            "code": "MAT.8.1.1",
            "title": "Pozitif tam sayıların çarpanlarını ve asal çarpanlarını belirleyebilme",
            "description": "EBOB ve EKOK kavramlarını gerçek yaşam problemlerinde kullanır.",
            "templates": [
              {
                "id": "tmpl_mat_8_1_1_1",
                "title": "Matematik Dedektifleri: Sayılar Ve Nicelikler (Çarpanlar ve Katlar / Üslü İfadeler) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Pozitif tam sayıların çarpanlarını ve asal çarpanlarını belirleyebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 8. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Pozitif tam sayıların çarpanlarını ve asal çarpanlarını belirleyebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_8_1_1_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Pozitif tam sayıların çarpanlarını ve asal çarpanlarını belirleyebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_8_1_2",
            "code": "MAT.8.1.2",
            "title": "Tam sayıların tam sayı kuvvetlerini hesaplayabilme ve bilimsel gösterimi kullanabilme",
            "description": "Çok büyük ve çok küçük sayıları bilimsel gösterimle ifade eder.",
            "templates": [
              {
                "id": "tmpl_mat_8_1_2_1",
                "title": "Matematik Dedektifleri: Sayılar Ve Nicelikler (Çarpanlar ve Katlar / Üslü İfadeler) Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Tam sayıların tam sayı kuvvetlerini hesaplayabilme ve bilimsel gösterimi kullanabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 8. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Tam sayıların tam sayı kuvvetlerini hesaplayabilme ve bilimsel gösterimi kullanabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_8_1_2_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Tam sayıların tam sayı kuvvetlerini hesaplayabilme ve bilimsel gösterimi kullanabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "2.Tema: Cebirsel Düşünme Ve Değişimler",
        "outcomes": [
          {
            "id": "matematik_8_2_1",
            "code": "MAT.8.2.1",
            "title": "Cebirsel ifadeleri çarpanlarına ayırabilme ve özdeşlikleri modelleyebilme",
            "description": "Tam kare ve iki kare farkı özdeşliklerini geometrik modellerle açıklar.",
            "templates": [
              {
                "id": "tmpl_mat_8_2_1_1",
                "title": "Matematik Dedektifleri: Cebirsel Düşünme Ve Değişimler Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Cebirsel ifadeleri çarpanlarına ayırabilme ve özdeşlikleri modelleyebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 8. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Cebirsel ifadeleri çarpanlarına ayırabilme ve özdeşlikleri modelleyebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_8_2_1_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Cebirsel ifadeleri çarpanlarına ayırabilme ve özdeşlikleri modelleyebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_8_2_2",
            "code": "MAT.8.2.2",
            "title": "Birinci dereceden bir bilinmeyenli denklemleri ve doğrusal ilişkileri çözebilme",
            "description": "Doğrunun eğimi ve grafik yorumlaması yapar.",
            "templates": [
              {
                "id": "tmpl_mat_8_2_2_1",
                "title": "Matematik Dedektifleri: Cebirsel Düşünme Ve Değişimler Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Birinci dereceden bir bilinmeyenli denklemleri ve doğrusal ilişkileri çözebilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 8. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Birinci dereceden bir bilinmeyenli denklemleri ve doğrusal ilişkileri çözebilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_8_2_2_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Birinci dereceden bir bilinmeyenli denklemleri ve doğrusal ilişkileri çözebilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "3.Tema: Geometrik Şekiller ve Nicelikler",
        "outcomes": [
          {
            "id": "matematik_8_3_1",
            "code": "MAT.8.3.1",
            "title": "Üçgenlerde kenarortay, açıortay ve yükseklik bağıntılarını uygulayabilme",
            "description": "Pisagor bağıntısını modelleyerek problem çözer.",
            "templates": [
              {
                "id": "tmpl_mat_8_3_1_1",
                "title": "Matematik Dedektifleri: Geometrik Şekiller ve Nicelikler Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Üçgenlerde kenarortay, açıortay ve yükseklik bağıntılarını uygulayabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 8. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Üçgenlerde kenarortay, açıortay ve yükseklik bağıntılarını uygulayabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_8_3_1_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Üçgenlerde kenarortay, açıortay ve yükseklik bağıntılarını uygulayabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          },
          {
            "id": "matematik_8_3_2",
            "code": "MAT.8.3.2",
            "title": "Geometrik cisimlerin yüzey alanı ve hacim bağıntılarını hesaplayabilme",
            "description": "Dik dairesel silindir, piramit ve koni modellerini inceler.",
            "templates": [
              {
                "id": "tmpl_mat_8_3_2_1",
                "title": "Matematik Dedektifleri: Geometrik Şekiller ve Nicelikler Dosyası",
                "projectType": "problem_solver",
                "description": "Gerçek yaşam senaryosunda \"Geometrik cisimlerin yüzey alanı ve hacim bağıntılarını hesaplayabilme\" becerisini kullanarak adımları analiz et ve çözüm dosyasını hazırla.",
                "aiPrompt": "Sen 8. sınıf Matematik Maarif Modeli koçusun. Öğrenciye \"Geometrik cisimlerin yüzey alanı ve hacim bağıntılarını hesaplayabilme\" becerisini doğrudan formül vermeden, günlük yaşam problemleri üzerinden düşündür."
              },
              {
                "id": "tmpl_mat_8_3_2_2",
                "title": "Sayıların & Geometrinin Dünyası Gazetesi",
                "projectType": "newspaper",
                "description": "Matematiksel kavramın tarihçesini, şaşırtıcı püf noktalarını ve bir bulmacayı içeren gazete sayfası tasarla.",
                "aiPrompt": "Öğrencinin \"Geometrik cisimlerin yüzey alanı ve hacim bağıntılarını hesaplayabilme\" konusuyla ilgili ilginç matematiksel bağıntıları keşfetmesini ve gazeteci gibi haberleştirmesini sağla."
              }
            ]
          }
        ]
      }
    ]
  },
  "fen": {
    "5": [
      {
        "unit": "1. Ünite: Gökyüzündeki Komşularımız Ve Biz",
        "intro": "Bu ünitede Güneş’in yapısı ve dönme hareketinin açıklanması, Ay’ın özellikleri, evreleri, dönme ve dolanma hareketleri ile ilgili çıkarım yapılması, Ay’ın evreleri ile ilgili model hazırlanması amaçlanmaktadır. Bunun yanı sıra Güneş, Dünya ve Ay’ın hacimsel büyüklükleri ile hareketlerini dikkate alarak model hazırlanması amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "fen_5_1_1",
            "code": "FB.5.1.1",
            "title": "Güneş’in yapısı ve dönme hareketi ile ilgili bilgi toplayabilme",
            "description": "1. Ünite: Gökyüzündeki Komşularımız Ve Biz kapsamında Güneş’in yapısı ve dönme hareketi ile ilgili bilgi toplayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_1_1_1",
                "title": "Gökyüzündeki Komşularımız Ve Biz: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Güneş’in yapısı ve dönme hareketi ile ilgili bilgi toplayabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Güneş’in yapısı ve dönme hareketi ile ilgili bilgi toplayabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_1_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: Güneş’in yapısı ve dönme hareketi i...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Güneş’in yapısı ve dönme hareketi ile ilgili bilgi toplayabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_5_1_2",
            "code": "FB.5.1.2",
            "title": "Ay’ın özellikleri, dönme ve dolanma hareketleri ile ilgili bilimsel çıkarım yapabilme",
            "description": "1. Ünite: Gökyüzündeki Komşularımız Ve Biz kapsamında Ay’ın özellikleri, dönme ve dolanma hareketleri ile ilgili bilimsel çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_1_2_1",
                "title": "Gökyüzündeki Komşularımız Ve Biz: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Ay’ın özellikleri, dönme ve dolanma hareketleri ile ilgili bilimsel çıkarım yapabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Ay’ın özellikleri, dönme ve dolanma hareketleri ile ilgili bilimsel çıkarım yapabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_1_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Ay’ın özellikleri, dönme ve dolanma...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Ay’ın özellikleri, dönme ve dolanma hareketleri ile ilgili bilimsel çıkarım yapabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_5_1_3",
            "code": "FB.5.1.3",
            "title": "Ay’ın evrelerini temsil eden bilimsel model oluşturabilme",
            "description": "1. Ünite: Gökyüzündeki Komşularımız Ve Biz kapsamında Ay’ın evrelerini temsil eden bilimsel model oluşturabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_1_3_1",
                "title": "Gökyüzündeki Komşularımız Ve Biz: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Ay’ın evrelerini temsil eden bilimsel model oluşturabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Ay’ın evrelerini temsil eden bilimsel model oluşturabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_1_3_2",
                "title": "Bilim Kurgu Çizgi Romanı: Ay’ın evrelerini temsil eden bilims...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Ay’ın evrelerini temsil eden bilimsel model oluşturabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_5_1_4",
            "code": "FB.5.1.4",
            "title": "Güneş, Dünya ve Ay’ın birbirlerine göre hareketlerini ve hacimsel büyüklüklerini temsil eden bilimsel model oluşturabilme",
            "description": "1. Ünite: Gökyüzündeki Komşularımız Ve Biz kapsamında Güneş, Dünya ve Ay’ın birbirlerine göre hareketlerini ve hacimsel büyüklüklerini temsil eden bilimsel model oluşturabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_1_4_1",
                "title": "Gökyüzündeki Komşularımız Ve Biz: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Güneş, Dünya ve Ay’ın birbirlerine göre hareketlerini ve hacimsel büyüklüklerini temsil eden bilimsel model oluşturabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Güneş, Dünya ve Ay’ın birbirlerine göre hareketlerini ve hacimsel büyüklüklerini temsil eden bilimsel model oluşturabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_1_4_2",
                "title": "Bilim Kurgu Çizgi Romanı: Güneş, Dünya ve Ay’ın birbirlerine ...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Güneş, Dünya ve Ay’ın birbirlerine göre hareketlerini ve hacimsel büyüklüklerini temsil eden bilimsel model oluşturabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      },
      {
        "unit": "2. Ünite: Kuvveti Tanıyalım",
        "intro": "Bu ünitede kuvvetin büyüklüğünün dinamometre ile ölçülmesinin gösterilmesi, Dünya ve Ay’daki kütle ile ağırlık kavramlarının karşılaştırılması, farklı yüzey ve ortamlarda hareketi etkileyen sürtünme kuvveti bileşenlerinin yorumlanması, günlük yaşamda sürtünme kuvvetinin öneminin vurgulanması amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "fen_5_2_1",
            "code": "FB.5.2.1",
            "title": "Kuvveti büyüklüğü ile operasyonel tanımlayabilme",
            "description": "2. Ünite: Kuvveti Tanıyalım kapsamında Kuvveti büyüklüğü ile operasyonel tanımlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_2_1_1",
                "title": "Kuvveti Tanıyalım: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Kuvveti büyüklüğü ile operasyonel tanımlayabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Kuvveti büyüklüğü ile operasyonel tanımlayabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_2_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: Kuvveti büyüklüğü ile operasyonel t...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Kuvveti büyüklüğü ile operasyonel tanımlayabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_5_2_2",
            "code": "FB.5.2.2",
            "title": "Basit araç gereçle bilimsel bir dinamometre modeli oluşturabilme",
            "description": "2. Ünite: Kuvveti Tanıyalım kapsamında Basit araç gereçle bilimsel bir dinamometre modeli oluşturabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_2_2_1",
                "title": "Kuvveti Tanıyalım: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Basit araç gereçle bilimsel bir dinamometre modeli oluşturabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Basit araç gereçle bilimsel bir dinamometre modeli oluşturabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_2_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Basit araç gereçle bilimsel bir din...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Basit araç gereçle bilimsel bir dinamometre modeli oluşturabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_5_2_3",
            "code": "FB.5.2.3",
            "title": "Kütle ve ağırlık kavramlarını karşılaştırabilme",
            "description": "2. Ünite: Kuvveti Tanıyalım kapsamında Kütle ve ağırlık kavramlarını karşılaştırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_2_3_1",
                "title": "Kuvveti Tanıyalım: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Kütle ve ağırlık kavramlarını karşılaştırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Kütle ve ağırlık kavramlarını karşılaştırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_2_3_2",
                "title": "Bilim Kurgu Çizgi Romanı: Kütle ve ağırlık kavramlarını karşı...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Kütle ve ağırlık kavramlarını karşılaştırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_5_2_4",
            "code": "FB.5.2.4",
            "title": "Sürtünme kuvvetinin çeşitli ortamlardaki etkilerine yönelik tümevarımsal akıl yürütebilme",
            "description": "2. Ünite: Kuvveti Tanıyalım kapsamında Sürtünme kuvvetinin çeşitli ortamlardaki etkilerine yönelik tümevarımsal akıl yürütebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_2_4_1",
                "title": "Kuvveti Tanıyalım: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Sürtünme kuvvetinin çeşitli ortamlardaki etkilerine yönelik tümevarımsal akıl yürütebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Sürtünme kuvvetinin çeşitli ortamlardaki etkilerine yönelik tümevarımsal akıl yürütebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_2_4_2",
                "title": "Bilim Kurgu Çizgi Romanı: Sürtünme kuvvetinin çeşitli ortamla...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Sürtünme kuvvetinin çeşitli ortamlardaki etkilerine yönelik tümevarımsal akıl yürütebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      },
      {
        "unit": "3. Ünite: Canlıların Yapısına Yolculuk",
        "intro": "Bu ünitede hücrenin temel kısımlarının açıklanması, bitki ve hayvan hücresi arasındaki benzerlik ve farklılıkların karşılaştırılması, hücre-doku-organ-sistem-organizma ilişkisinin kavranması, destek ve hareket sistemlemine ait yapıların sınıflandırılması ve bu sistemin sağlığı konusunda yapılması gerekenlerin araştırılarak açıklanması amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "fen_5_3_1",
            "code": "FB.5.3.1",
            "title": "Bitki ve hayvan hücrelerini temel kısımları ve özellikleri açısından karşılaştırabilme",
            "description": "3. Ünite: Canlıların Yapısına Yolculuk kapsamında Bitki ve hayvan hücrelerini temel kısımları ve özellikleri açısından karşılaştırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_3_1_1",
                "title": "Canlıların Yapısına Yolculuk: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Bitki ve hayvan hücrelerini temel kısımları ve özellikleri açısından karşılaştırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Bitki ve hayvan hücrelerini temel kısımları ve özellikleri açısından karşılaştırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_3_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: Bitki ve hayvan hücrelerini temel k...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Bitki ve hayvan hücrelerini temel kısımları ve özellikleri açısından karşılaştırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_5_3_2",
            "code": "FB.5.3.2",
            "title": "Hücre-doku-organ-sistem-organizma kavramlarını yapılandırabilme",
            "description": "3. Ünite: Canlıların Yapısına Yolculuk kapsamında Hücre-doku-organ-sistem-organizma kavramlarını yapılandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_3_2_1",
                "title": "Canlıların Yapısına Yolculuk: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Hücre-doku-organ-sistem-organizma kavramlarını yapılandırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Hücre-doku-organ-sistem-organizma kavramlarını yapılandırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_3_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Hücre-doku-organ-sistem-organizma k...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Hücre-doku-organ-sistem-organizma kavramlarını yapılandırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_5_3_3",
            "code": "FB.5.3.3",
            "title": "Destek ve hareket sistemine ait yapıları sınıflandırabilme",
            "description": "3. Ünite: Canlıların Yapısına Yolculuk kapsamında Destek ve hareket sistemine ait yapıları sınıflandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_3_3_1",
                "title": "Canlıların Yapısına Yolculuk: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Destek ve hareket sistemine ait yapıları sınıflandırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Destek ve hareket sistemine ait yapıları sınıflandırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_3_3_2",
                "title": "Bilim Kurgu Çizgi Romanı: Destek ve hareket sistemine ait yap...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Destek ve hareket sistemine ait yapıları sınıflandırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_5_3_4",
            "code": "FB.5.3.4",
            "title": "Destek ve hareket sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme",
            "description": "3. Ünite: Canlıların Yapısına Yolculuk kapsamında Destek ve hareket sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_3_4_1",
                "title": "Canlıların Yapısına Yolculuk: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Destek ve hareket sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Destek ve hareket sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_3_4_2",
                "title": "Bilim Kurgu Çizgi Romanı: Destek ve hareket sisteminin sağlığ...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Destek ve hareket sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      },
      {
        "unit": "4. Ünite: Işığın Dünyası",
        "intro": "Bu ünitede bir ışık kaynağından çıkan ışığın basit ışık ışınları ile çizilmesi, ışığın her yöne ve doğrusal bir yolla yayıldığının açıklanması, maddelerin ışık geçirme durumuna göre sınıflandırılması, tam gölgenin oluşumu gözlemlenerek tam gölgenin basit ışık ışını çizimleri ile gösterilmesi ve tam gölgenin boyunu etkileyen faktörlerin açıklanması amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "fen_5_4_1",
            "code": "FB.5.4.1",
            "title": "Bir kaynaktan çıkan ışığın her yönde doğrusal bir yol izlediğini bilimsel olarak gözlemleyebilme",
            "description": "4. Ünite: Işığın Dünyası kapsamında Bir kaynaktan çıkan ışığın her yönde doğrusal bir yol izlediğini bilimsel olarak gözlemleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_4_1_1",
                "title": "Işığın Dünyası: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Bir kaynaktan çıkan ışığın her yönde doğrusal bir yol izlediğini bilimsel olarak gözlemleyebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Bir kaynaktan çıkan ışığın her yönde doğrusal bir yol izlediğini bilimsel olarak gözlemleyebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_4_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: Bir kaynaktan çıkan ışığın her yönd...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Bir kaynaktan çıkan ışığın her yönde doğrusal bir yol izlediğini bilimsel olarak gözlemleyebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_5_4_2",
            "code": "FB.5.4.2",
            "title": "Maddeleri ışığı geçirme durumlarına göre sınıflandırabilme",
            "description": "4. Ünite: Işığın Dünyası kapsamında Maddeleri ışığı geçirme durumlarına göre sınıflandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_4_2_1",
                "title": "Işığın Dünyası: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Maddeleri ışığı geçirme durumlarına göre sınıflandırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Maddeleri ışığı geçirme durumlarına göre sınıflandırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_4_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Maddeleri ışığı geçirme durumlarına...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Maddeleri ışığı geçirme durumlarına göre sınıflandırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_5_4_3",
            "code": "FB.5.4.3",
            "title": "Tam gölgeyi bilimsel olarak gözlemleyebilme",
            "description": "4. Ünite: Işığın Dünyası kapsamında Tam gölgeyi bilimsel olarak gözlemleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_4_3_1",
                "title": "Işığın Dünyası: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Tam gölgeyi bilimsel olarak gözlemleyebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Tam gölgeyi bilimsel olarak gözlemleyebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_4_3_2",
                "title": "Bilim Kurgu Çizgi Romanı: Tam gölgeyi bilimsel olarak gözleml...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Tam gölgeyi bilimsel olarak gözlemleyebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      },
      {
        "unit": "5. Ünite: Maddenin Doğası",
        "intro": "Bu ünitede maddelerin tanecikli, boşluklu ve hareketli yapısına göre sınıflandırılması, bu sürece yönelik deney tasarlanması, ısı ve sıcaklık arasındaki farkların açıklanması, ısı alışverişinin deney yapılarak gösterilmesi, maddelerin ısı iletimi bakımından sınıflandırılması ve ısı yalıtımı ile ilgili model oluşturulması amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "fen_5_5_1",
            "code": "FB.5.5.1",
            "title": "Maddeleri tanecikli, boşluklu ve hareketli yapısına göre sınıflandırabilme",
            "description": "5. Ünite: Maddenin Doğası kapsamında Maddeleri tanecikli, boşluklu ve hareketli yapısına göre sınıflandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_5_1_1",
                "title": "Maddenin Doğası: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Maddeleri tanecikli, boşluklu ve hareketli yapısına göre sınıflandırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Maddeleri tanecikli, boşluklu ve hareketli yapısına göre sınıflandırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_5_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: Maddeleri tanecikli, boşluklu ve ha...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Maddeleri tanecikli, boşluklu ve hareketli yapısına göre sınıflandırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_5_5_2",
            "code": "FB.5.5.2",
            "title": "Isı ve sıcaklık kavramlarını karşılaştırabilme",
            "description": "5. Ünite: Maddenin Doğası kapsamında Isı ve sıcaklık kavramlarını karşılaştırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_5_2_1",
                "title": "Maddenin Doğası: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Isı ve sıcaklık kavramlarını karşılaştırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Isı ve sıcaklık kavramlarını karşılaştırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_5_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Isı ve sıcaklık kavramlarını karşıl...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Isı ve sıcaklık kavramlarını karşılaştırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_5_5_3",
            "code": "FB.5.5.3",
            "title": "Sıcaklığı farklı olan sıvıların karıştırılması sonucu ısı alışverişi olduğuna yönelik bilimsel çıkarım yapabilme",
            "description": "5. Ünite: Maddenin Doğası kapsamında Sıcaklığı farklı olan sıvıların karıştırılması sonucu ısı alışverişi olduğuna yönelik bilimsel çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_5_3_1",
                "title": "Maddenin Doğası: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Sıcaklığı farklı olan sıvıların karıştırılması sonucu ısı alışverişi olduğuna yönelik bilimsel çıkarım yapabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Sıcaklığı farklı olan sıvıların karıştırılması sonucu ısı alışverişi olduğuna yönelik bilimsel çıkarım yapabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_5_3_2",
                "title": "Bilim Kurgu Çizgi Romanı: Sıcaklığı farklı olan sıvıların kar...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Sıcaklığı farklı olan sıvıların karıştırılması sonucu ısı alışverişi olduğuna yönelik bilimsel çıkarım yapabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_5_5_4",
            "code": "FB.5.5.4",
            "title": "Maddenin ısı etkisiyle hâl değiştirebileceğini bilimsel gözleme dayalı tahmin edebilme",
            "description": "5. Ünite: Maddenin Doğası kapsamında Maddenin ısı etkisiyle hâl değiştirebileceğini bilimsel gözleme dayalı tahmin edebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_5_4_1",
                "title": "Maddenin Doğası: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Maddenin ısı etkisiyle hâl değiştirebileceğini bilimsel gözleme dayalı tahmin edebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Maddenin ısı etkisiyle hâl değiştirebileceğini bilimsel gözleme dayalı tahmin edebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_5_4_2",
                "title": "Bilim Kurgu Çizgi Romanı: Maddenin ısı etkisiyle hâl değiştir...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Maddenin ısı etkisiyle hâl değiştirebileceğini bilimsel gözleme dayalı tahmin edebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_5_5_5",
            "code": "FB.5.5.5",
            "title": "Maddeleri ısı iletimi bakımından sınıflandırabilme",
            "description": "5. Ünite: Maddenin Doğası kapsamında Maddeleri ısı iletimi bakımından sınıflandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_5_5_1",
                "title": "Maddenin Doğası: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Maddeleri ısı iletimi bakımından sınıflandırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Maddeleri ısı iletimi bakımından sınıflandırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_5_5_2",
                "title": "Bilim Kurgu Çizgi Romanı: Maddeleri ısı iletimi bakımından sı...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Maddeleri ısı iletimi bakımından sınıflandırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_5_5_6",
            "code": "FB.5.5.6",
            "title": "Isı yalıtımını gösteren bilimsel model oluşturabilme",
            "description": "5. Ünite: Maddenin Doğası kapsamında Isı yalıtımını gösteren bilimsel model oluşturabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_5_6_1",
                "title": "Maddenin Doğası: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Isı yalıtımını gösteren bilimsel model oluşturabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Isı yalıtımını gösteren bilimsel model oluşturabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_5_6_2",
                "title": "Bilim Kurgu Çizgi Romanı: Isı yalıtımını gösteren bilimsel mo...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Isı yalıtımını gösteren bilimsel model oluşturabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      },
      {
        "unit": "6. Ünite: Yaşamımızdaki Elektrik",
        "intro": "Bu ünitede öğrencilerin bir elektrik devresindeki elemanları sembollerin olup olmamasına göre sınıflandırması, şemasını çizdiği elektrik devresine uygun deney yapması ve ampul parlaklığını etkileyen değişkenlerin neler olduğuna ilişkin hipotez oluşturması amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "fen_5_6_1",
            "code": "FB.5.6.1",
            "title": "Bir elektrik devresindeki elemanları sembollerinin olup olmamasına göre sınıflandırabilme",
            "description": "6. Ünite: Yaşamımızdaki Elektrik kapsamında Bir elektrik devresindeki elemanları sembollerinin olup olmamasına göre sınıflandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_6_1_1",
                "title": "Yaşamımızdaki Elektrik: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Bir elektrik devresindeki elemanları sembollerinin olup olmamasına göre sınıflandırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Bir elektrik devresindeki elemanları sembollerinin olup olmamasına göre sınıflandırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_6_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: Bir elektrik devresindeki elemanlar...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Bir elektrik devresindeki elemanları sembollerinin olup olmamasına göre sınıflandırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_5_6_2",
            "code": "FB.5.6.2",
            "title": "Şemasını çizdiği elektrik devresine uygun deney yapabilme &nbsp;a) Çizdiği elektrik devresine uygun deney düzeneği tasarlar. &nbsp;b) Deney ile ilgili ölçme ve veri analizi yapar.",
            "description": "6. Ünite: Yaşamımızdaki Elektrik kapsamında Şemasını çizdiği elektrik devresine uygun deney yapabilme &nbsp;a) Çizdiği elektrik devresine uygun deney düzeneği tasarlar. &nbsp;b) Deney ile ilgili ölçme ve veri analizi yapar. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_6_2_1",
                "title": "Yaşamımızdaki Elektrik: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Şemasını çizdiği elektrik devresine uygun deney yapabilme &nbsp;a) Çizdiği elektrik devresine uygun deney düzeneği tasarlar. &nbsp;b) Deney ile ilgili ölçme ve veri analizi yapar.\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Şemasını çizdiği elektrik devresine uygun deney yapabilme &nbsp;a) Çizdiği elektrik devresine uygun deney düzeneği tasarlar. &nbsp;b) Deney ile ilgili ölçme ve veri analizi yapar.\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_6_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Şemasını çizdiği elektrik devresine...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Şemasını çizdiği elektrik devresine uygun deney yapabilme &nbsp;a) Çizdiği elektrik devresine uygun deney düzeneği tasarlar. &nbsp;b) Deney ile ilgili ölçme ve veri analizi yapar.\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_5_6_3",
            "code": "FB.5.6.3",
            "title": "Bir elektrik devresindeki ampul parlaklığını etkileyen değişkenlerin neler olduğuna ilişkin hipotez oluşturabilme",
            "description": "6. Ünite: Yaşamımızdaki Elektrik kapsamında Bir elektrik devresindeki ampul parlaklığını etkileyen değişkenlerin neler olduğuna ilişkin hipotez oluşturabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_6_3_1",
                "title": "Yaşamımızdaki Elektrik: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Bir elektrik devresindeki ampul parlaklığını etkileyen değişkenlerin neler olduğuna ilişkin hipotez oluşturabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Bir elektrik devresindeki ampul parlaklığını etkileyen değişkenlerin neler olduğuna ilişkin hipotez oluşturabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_6_3_2",
                "title": "Bilim Kurgu Çizgi Romanı: Bir elektrik devresindeki ampul par...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Bir elektrik devresindeki ampul parlaklığını etkileyen değişkenlerin neler olduğuna ilişkin hipotez oluşturabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      },
      {
        "unit": "7. Ünite: Sürdürülebilir Yaşam Ve Geri Dönüşüm",
        "intro": "Bu ünitede evsel atıklarda geri dönüştürülebilen ve dönüştürülemeyen maddelerin sınıflandırılması, kaynakların etkili kullanımı ile geri dönüşümün önemi konusunda çıkarım yapılması amaçlanmaktadır. Ayrıca öğrencilerin yakın çevrelerinde atık yönetimine özen göstermeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "fen_5_7_1",
            "code": "FB.5.7.1",
            "title": "nbsp;Evsel atıklarda geri dönüştürülebilen ve dönüştürülemeyen maddeleri sınıflandırabilme",
            "description": "7. Ünite: Sürdürülebilir Yaşam Ve Geri Dönüşüm kapsamında nbsp;Evsel atıklarda geri dönüştürülebilen ve dönüştürülemeyen maddeleri sınıflandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_7_1_1",
                "title": "Sürdürülebilir Yaşam Ve Geri Dönüşüm: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"nbsp;Evsel atıklarda geri dönüştürülebilen ve dönüştürülemeyen maddeleri sınıflandırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"nbsp;Evsel atıklarda geri dönüştürülebilen ve dönüştürülemeyen maddeleri sınıflandırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_7_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: nbsp;Evsel atıklarda geri dönüştürü...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"nbsp;Evsel atıklarda geri dönüştürülebilen ve dönüştürülemeyen maddeleri sınıflandırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_5_7_2",
            "code": "FB.5.7.2",
            "title": "Kaynakların etkili kullanımı konusunda geri dönüşümün önemli olduğuna yönelik bilimsel çıkarım yapabilme",
            "description": "7. Ünite: Sürdürülebilir Yaşam Ve Geri Dönüşüm kapsamında Kaynakların etkili kullanımı konusunda geri dönüşümün önemli olduğuna yönelik bilimsel çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_7_2_1",
                "title": "Sürdürülebilir Yaşam Ve Geri Dönüşüm: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Kaynakların etkili kullanımı konusunda geri dönüşümün önemli olduğuna yönelik bilimsel çıkarım yapabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Kaynakların etkili kullanımı konusunda geri dönüşümün önemli olduğuna yönelik bilimsel çıkarım yapabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_7_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Kaynakların etkili kullanımı konusu...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Kaynakların etkili kullanımı konusunda geri dönüşümün önemli olduğuna yönelik bilimsel çıkarım yapabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_5_7_3",
            "code": "FB.5.7.3",
            "title": "Yakın çevresinde atık yönetiminin uygulanabilirliğine ilişkin deneyimlerini yansıtabilme",
            "description": "7. Ünite: Sürdürülebilir Yaşam Ve Geri Dönüşüm kapsamında Yakın çevresinde atık yönetiminin uygulanabilirliğine ilişkin deneyimlerini yansıtabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_5_7_3_1",
                "title": "Sürdürülebilir Yaşam Ve Geri Dönüşüm: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Yakın çevresinde atık yönetiminin uygulanabilirliğine ilişkin deneyimlerini yansıtabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 5. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Yakın çevresinde atık yönetiminin uygulanabilirliğine ilişkin deneyimlerini yansıtabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_5_7_3_2",
                "title": "Bilim Kurgu Çizgi Romanı: Yakın çevresinde atık yönetiminin u...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Yakın çevresinde atık yönetiminin uygulanabilirliğine ilişkin deneyimlerini yansıtabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      }
    ],
    "6": [
      {
        "unit": "1. Ünite: Güneş Sistemi Ve Tutulmalar",
        "intro": "Bu ünitede Güneş sistemindeki gezegenlerin sınıflandırılması, Güneş sistemi ile ilgili model oluşturulup Güneş ve Ay tutulmalarına yönelik çıkarım yapılarak tutulma modeli geliştirilmesi amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "fen_6_1_1",
            "code": "FB.6.1.1",
            "title": "Güneş sistemindeki gezegenleri niteliklerine göre sınıflandırabilme",
            "description": "1. Ünite: Güneş Sistemi Ve Tutulmalar kapsamında Güneş sistemindeki gezegenleri niteliklerine göre sınıflandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_1_1_1",
                "title": "Güneş Sistemi Ve Tutulmalar: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Güneş sistemindeki gezegenleri niteliklerine göre sınıflandırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Güneş sistemindeki gezegenleri niteliklerine göre sınıflandırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_1_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: Güneş sistemindeki gezegenleri nite...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Güneş sistemindeki gezegenleri niteliklerine göre sınıflandırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_1_2",
            "code": "FB.6.1.2",
            "title": "Güneş sistemi ile ilgili bilimsel model oluşturabilme",
            "description": "1. Ünite: Güneş Sistemi Ve Tutulmalar kapsamında Güneş sistemi ile ilgili bilimsel model oluşturabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_1_2_1",
                "title": "Güneş Sistemi Ve Tutulmalar: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Güneş sistemi ile ilgili bilimsel model oluşturabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Güneş sistemi ile ilgili bilimsel model oluşturabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_1_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Güneş sistemi ile ilgili bilimsel m...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Güneş sistemi ile ilgili bilimsel model oluşturabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_1_3",
            "code": "FB.6.1.3",
            "title": "Güneş ve Ay tutulması ile ilgili bilimsel çıkarım yapabilme",
            "description": "1. Ünite: Güneş Sistemi Ve Tutulmalar kapsamında Güneş ve Ay tutulması ile ilgili bilimsel çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_1_3_1",
                "title": "Güneş Sistemi Ve Tutulmalar: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Güneş ve Ay tutulması ile ilgili bilimsel çıkarım yapabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Güneş ve Ay tutulması ile ilgili bilimsel çıkarım yapabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_1_3_2",
                "title": "Bilim Kurgu Çizgi Romanı: Güneş ve Ay tutulması ile ilgili bi...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Güneş ve Ay tutulması ile ilgili bilimsel çıkarım yapabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_1_4",
            "code": "FB.6.1.4",
            "title": "Güneş ve Ay tutulması ile ilgili bilimsel model oluşturabilme",
            "description": "1. Ünite: Güneş Sistemi Ve Tutulmalar kapsamında Güneş ve Ay tutulması ile ilgili bilimsel model oluşturabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_1_4_1",
                "title": "Güneş Sistemi Ve Tutulmalar: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Güneş ve Ay tutulması ile ilgili bilimsel model oluşturabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Güneş ve Ay tutulması ile ilgili bilimsel model oluşturabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_1_4_2",
                "title": "Bilim Kurgu Çizgi Romanı: Güneş ve Ay tutulması ile ilgili bi...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Güneş ve Ay tutulması ile ilgili bilimsel model oluşturabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      },
      {
        "unit": "2. Ünite: Kuvvetin Etkisinde Hareket",
        "intro": "Bu ünitede bir cisme etki eden kuvvetlerin yönü, doğrultusu ve büyüklüğü gözlemlenerek veriler toplanması, toplanan verilerin analiz edilerek bileşke kuvvetin yönünün, doğrultusunun ve büyüklüğünün hesaplanıp tanımlanması, bir cisme etki eden bileşke kuvvetin büyüklüğüne göre dengelenmiş ya da dengelenmemiş olma durumunun belirlenmesi, dengelenmiş ve dengelenmemiş kuvvetlerin bir cismin hareketine olan etkisinin yorumlanması, bir cismin sürati ve hızının karşılaştırılıp niteliklerinin belirlenmesi amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "fen_6_2_1",
            "code": "FB.6.2.1",
            "title": "Bir cisme etki eden aynı doğrultudaki kuvvetler arasındaki ilişkileri açıklayarak bileşke kuvveti yapılandırabilme",
            "description": "2. Ünite: Kuvvetin Etkisinde Hareket kapsamında Bir cisme etki eden aynı doğrultudaki kuvvetler arasındaki ilişkileri açıklayarak bileşke kuvveti yapılandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_2_1_1",
                "title": "Kuvvetin Etkisinde Hareket: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Bir cisme etki eden aynı doğrultudaki kuvvetler arasındaki ilişkileri açıklayarak bileşke kuvveti yapılandırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Bir cisme etki eden aynı doğrultudaki kuvvetler arasındaki ilişkileri açıklayarak bileşke kuvveti yapılandırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_2_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: Bir cisme etki eden aynı doğrultuda...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Bir cisme etki eden aynı doğrultudaki kuvvetler arasındaki ilişkileri açıklayarak bileşke kuvveti yapılandırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_2_2",
            "code": "FB.6.2.2",
            "title": "Dengelenmiş ve dengelenmemiş kuvvetlerin etkisi altındaki bir cismin hareketine yönelik deney yapabilme",
            "description": "2. Ünite: Kuvvetin Etkisinde Hareket kapsamında Dengelenmiş ve dengelenmemiş kuvvetlerin etkisi altındaki bir cismin hareketine yönelik deney yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_2_2_1",
                "title": "Kuvvetin Etkisinde Hareket: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Dengelenmiş ve dengelenmemiş kuvvetlerin etkisi altındaki bir cismin hareketine yönelik deney yapabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Dengelenmiş ve dengelenmemiş kuvvetlerin etkisi altındaki bir cismin hareketine yönelik deney yapabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_2_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Dengelenmiş ve dengelenmemiş kuvvet...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Dengelenmiş ve dengelenmemiş kuvvetlerin etkisi altındaki bir cismin hareketine yönelik deney yapabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_2_3",
            "code": "FB.6.2.3",
            "title": "Sürat ve hız kavramlarını karşılaştırabilme",
            "description": "2. Ünite: Kuvvetin Etkisinde Hareket kapsamında Sürat ve hız kavramlarını karşılaştırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_2_3_1",
                "title": "Kuvvetin Etkisinde Hareket: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Sürat ve hız kavramlarını karşılaştırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Sürat ve hız kavramlarını karşılaştırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_2_3_2",
                "title": "Bilim Kurgu Çizgi Romanı: Sürat ve hız kavramlarını karşılaşt...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Sürat ve hız kavramlarını karşılaştırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      },
      {
        "unit": "3. Ünite: Canlılarda Sistemler",
        "intro": "Bu ünitede eşeyli ve eşeysiz üreme ile bitkilerde üreme, büyüme ve gelişmeye etki eden temel faktörlerin açıklanması, tohumun çimlenmesine etki eden faktörlerin deneyler yapılarak keşfedilmesi, hayvanlarda üreme, büyüme ve gelişmeye etki eden temel faktörlerin yorumlanması amaçlanmaktadır. Bununla beraber, insanda üremeyi sağlayan yapı ve organlar arasındaki ilişkilerin modeller üzerinde açıklanması, sinir sisteminin model üzerinde incelenmesi, iç salgı bezlerinin vücut için öneminin açıklanması, ergenliğe geçişte oluşan bedensel ve ruhsal değişimleri genelleyebilmesi, denetleyici ve düzenleyici sistemlerin sağlığı için yapılması gerekenlerle ilgili bilgi toplanması amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "fen_6_3_1",
            "code": "FB.6.3.1",
            "title": "Eşeyli ve eşeysiz üremeyi karşılaştırabilme",
            "description": "3. Ünite: Canlılarda Sistemler kapsamında Eşeyli ve eşeysiz üremeyi karşılaştırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_3_1_1",
                "title": "Canlılarda Sistemler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Eşeyli ve eşeysiz üremeyi karşılaştırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Eşeyli ve eşeysiz üremeyi karşılaştırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_3_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: Eşeyli ve eşeysiz üremeyi karşılaşt...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Eşeyli ve eşeysiz üremeyi karşılaştırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_3_2",
            "code": "FB.6.3.2",
            "title": "Bitkilerde üreme, büyüme ve gelişme hakkında bilimsel çıkarım yapabilme",
            "description": "3. Ünite: Canlılarda Sistemler kapsamında Bitkilerde üreme, büyüme ve gelişme hakkında bilimsel çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_3_2_1",
                "title": "Canlılarda Sistemler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Bitkilerde üreme, büyüme ve gelişme hakkında bilimsel çıkarım yapabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Bitkilerde üreme, büyüme ve gelişme hakkında bilimsel çıkarım yapabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_3_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Bitkilerde üreme, büyüme ve gelişme...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Bitkilerde üreme, büyüme ve gelişme hakkında bilimsel çıkarım yapabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_3_3",
            "code": "FB.6.3.3",
            "title": "Tohumun çimlenmesine etki eden faktörlere ilişkin hipotez oluşturabilme",
            "description": "3. Ünite: Canlılarda Sistemler kapsamında Tohumun çimlenmesine etki eden faktörlere ilişkin hipotez oluşturabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_3_3_1",
                "title": "Canlılarda Sistemler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Tohumun çimlenmesine etki eden faktörlere ilişkin hipotez oluşturabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Tohumun çimlenmesine etki eden faktörlere ilişkin hipotez oluşturabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_3_3_2",
                "title": "Bilim Kurgu Çizgi Romanı: Tohumun çimlenmesine etki eden fakt...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Tohumun çimlenmesine etki eden faktörlere ilişkin hipotez oluşturabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_3_4",
            "code": "FB.6.3.4",
            "title": "Hayvanlarda üreme, büyüme ve gelişme hakkında bilimsel çıkarım yapabilme",
            "description": "3. Ünite: Canlılarda Sistemler kapsamında Hayvanlarda üreme, büyüme ve gelişme hakkında bilimsel çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_3_4_1",
                "title": "Canlılarda Sistemler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Hayvanlarda üreme, büyüme ve gelişme hakkında bilimsel çıkarım yapabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Hayvanlarda üreme, büyüme ve gelişme hakkında bilimsel çıkarım yapabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_3_4_2",
                "title": "Bilim Kurgu Çizgi Romanı: Hayvanlarda üreme, büyüme ve gelişm...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Hayvanlarda üreme, büyüme ve gelişme hakkında bilimsel çıkarım yapabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_3_5",
            "code": "FB.6.3.5",
            "title": "İnsanda üremeyi sağlayan yapı ve organlar arasındaki ilişkileri çözümleyebilme",
            "description": "3. Ünite: Canlılarda Sistemler kapsamında İnsanda üremeyi sağlayan yapı ve organlar arasındaki ilişkileri çözümleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_3_5_1",
                "title": "Canlılarda Sistemler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"İnsanda üremeyi sağlayan yapı ve organlar arasındaki ilişkileri çözümleyebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"İnsanda üremeyi sağlayan yapı ve organlar arasındaki ilişkileri çözümleyebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_3_5_2",
                "title": "Bilim Kurgu Çizgi Romanı: İnsanda üremeyi sağlayan yapı ve or...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"İnsanda üremeyi sağlayan yapı ve organlar arasındaki ilişkileri çözümleyebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_3_6",
            "code": "FB.6.3.6",
            "title": "Sinir sisteminin görevlerini model üzerinde bilimsel olarak gözlemleyebilme",
            "description": "3. Ünite: Canlılarda Sistemler kapsamında Sinir sisteminin görevlerini model üzerinde bilimsel olarak gözlemleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_3_6_1",
                "title": "Canlılarda Sistemler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Sinir sisteminin görevlerini model üzerinde bilimsel olarak gözlemleyebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Sinir sisteminin görevlerini model üzerinde bilimsel olarak gözlemleyebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_3_6_2",
                "title": "Bilim Kurgu Çizgi Romanı: Sinir sisteminin görevlerini model ...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Sinir sisteminin görevlerini model üzerinde bilimsel olarak gözlemleyebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_3_7",
            "code": "FB.6.3.7",
            "title": "İç salgı bezlerinin vücut için önemini yapılandırabilme",
            "description": "3. Ünite: Canlılarda Sistemler kapsamında İç salgı bezlerinin vücut için önemini yapılandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_3_7_1",
                "title": "Canlılarda Sistemler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"İç salgı bezlerinin vücut için önemini yapılandırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"İç salgı bezlerinin vücut için önemini yapılandırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_3_7_2",
                "title": "Bilim Kurgu Çizgi Romanı: İç salgı bezlerinin vücut için önem...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"İç salgı bezlerinin vücut için önemini yapılandırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_3_8",
            "code": "FB.6.3.8",
            "title": "Çocukluktan ergenliğe geçişte oluşan bedensel ve ruhsal değişimleri genelleyebilme",
            "description": "3. Ünite: Canlılarda Sistemler kapsamında Çocukluktan ergenliğe geçişte oluşan bedensel ve ruhsal değişimleri genelleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_3_8_1",
                "title": "Canlılarda Sistemler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Çocukluktan ergenliğe geçişte oluşan bedensel ve ruhsal değişimleri genelleyebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Çocukluktan ergenliğe geçişte oluşan bedensel ve ruhsal değişimleri genelleyebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_3_8_2",
                "title": "Bilim Kurgu Çizgi Romanı: Çocukluktan ergenliğe geçişte oluşa...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Çocukluktan ergenliğe geçişte oluşan bedensel ve ruhsal değişimleri genelleyebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_3_9",
            "code": "FB.6.3.9",
            "title": "Denetleyici ve düzenleyici sistemlerin sağlığı için yapılması gerekenlerle ilgili bilgi toplayabilme",
            "description": "3. Ünite: Canlılarda Sistemler kapsamında Denetleyici ve düzenleyici sistemlerin sağlığı için yapılması gerekenlerle ilgili bilgi toplayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_3_9_1",
                "title": "Canlılarda Sistemler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Denetleyici ve düzenleyici sistemlerin sağlığı için yapılması gerekenlerle ilgili bilgi toplayabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Denetleyici ve düzenleyici sistemlerin sağlığı için yapılması gerekenlerle ilgili bilgi toplayabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_3_9_2",
                "title": "Bilim Kurgu Çizgi Romanı: Denetleyici ve düzenleyici sistemle...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Denetleyici ve düzenleyici sistemlerin sağlığı için yapılması gerekenlerle ilgili bilgi toplayabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      },
      {
        "unit": "4. Ünite: Işığın Yansıması Ve Renkler",
        "intro": "Bu ünitede ışığın yansımasını gözlemleme, düzgün ve pürüzlü yüzeylerden ışığın yansımasını sınıflandırma, ışığın yansımasında gelen ışın, yansıyan ışın, yüzey normali, gelme ve yansıma açısı arasındaki ilişkinin açıklanması amaçlanmaktadır. Bununla beraber, ayna çeşitlerinin gözlemlenerek görüntü özelliklerinin karşılaştırılması, düz, çukur ve tümsek aynanın kullanım alanlarına günlük yaşamdan örneklerin verilmesi, ışığın cisimler tarafından soğurulmasının açıklanması, gözlemler sonucunda beyaz ışığı oluşturan renklerin neler olduğu çıkarımının yapılması, cisimlerin farklı renkte görülebilmesi için ışığın yansıma ve soğurulma olaylarının açıklanması, günümüzde ve gelecekte güneş enerjisinden yararlanma yolları hakkında yorum yapılması amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "fen_6_4_1",
            "code": "FB.6.4.1",
            "title": "Işığın farklı yüzeylerdeki yansıma olaylarına ilişkin bilimsel çıkarım yapabilme",
            "description": "4. Ünite: Işığın Yansıması Ve Renkler kapsamında Işığın farklı yüzeylerdeki yansıma olaylarına ilişkin bilimsel çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_4_1_1",
                "title": "Işığın Yansıması Ve Renkler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Işığın farklı yüzeylerdeki yansıma olaylarına ilişkin bilimsel çıkarım yapabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Işığın farklı yüzeylerdeki yansıma olaylarına ilişkin bilimsel çıkarım yapabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_4_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: Işığın farklı yüzeylerdeki yansıma ...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Işığın farklı yüzeylerdeki yansıma olaylarına ilişkin bilimsel çıkarım yapabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_4_2",
            "code": "FB.6.4.2",
            "title": "Işığın yansımasında gelen ışın, yansıyan ışın ve yüzeyin normali arasındaki ilişki ile ilgili kanıt kullanabilme",
            "description": "4. Ünite: Işığın Yansıması Ve Renkler kapsamında Işığın yansımasında gelen ışın, yansıyan ışın ve yüzeyin normali arasındaki ilişki ile ilgili kanıt kullanabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_4_2_1",
                "title": "Işığın Yansıması Ve Renkler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Işığın yansımasında gelen ışın, yansıyan ışın ve yüzeyin normali arasındaki ilişki ile ilgili kanıt kullanabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Işığın yansımasında gelen ışın, yansıyan ışın ve yüzeyin normali arasındaki ilişki ile ilgili kanıt kullanabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_4_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Işığın yansımasında gelen ışın, yan...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Işığın yansımasında gelen ışın, yansıyan ışın ve yüzeyin normali arasındaki ilişki ile ilgili kanıt kullanabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_4_3",
            "code": "FB.6.4.3",
            "title": "Günlük hayattaki ayna çeşitlerine ilişkin bilimsel çıkarım yapabilme",
            "description": "4. Ünite: Işığın Yansıması Ve Renkler kapsamında Günlük hayattaki ayna çeşitlerine ilişkin bilimsel çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_4_3_1",
                "title": "Işığın Yansıması Ve Renkler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Günlük hayattaki ayna çeşitlerine ilişkin bilimsel çıkarım yapabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Günlük hayattaki ayna çeşitlerine ilişkin bilimsel çıkarım yapabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_4_3_2",
                "title": "Bilim Kurgu Çizgi Romanı: Günlük hayattaki ayna çeşitlerine i...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Günlük hayattaki ayna çeşitlerine ilişkin bilimsel çıkarım yapabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_4_4",
            "code": "FB.6.4.4",
            "title": "Işığın madde ile etkileşimi sonucunda soğurulabileceğini bilimsel olarak gözlemleyebilme",
            "description": "4. Ünite: Işığın Yansıması Ve Renkler kapsamında Işığın madde ile etkileşimi sonucunda soğurulabileceğini bilimsel olarak gözlemleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_4_4_1",
                "title": "Işığın Yansıması Ve Renkler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Işığın madde ile etkileşimi sonucunda soğurulabileceğini bilimsel olarak gözlemleyebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Işığın madde ile etkileşimi sonucunda soğurulabileceğini bilimsel olarak gözlemleyebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_4_4_2",
                "title": "Bilim Kurgu Çizgi Romanı: Işığın madde ile etkileşimi sonucun...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Işığın madde ile etkileşimi sonucunda soğurulabileceğini bilimsel olarak gözlemleyebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_4_5",
            "code": "FB.6.4.5",
            "title": "Beyaz ışığın tüm ışık renklerinin bileşiminden oluştuğuna ilişkin bilimsel çıkarım yapabilme",
            "description": "4. Ünite: Işığın Yansıması Ve Renkler kapsamında Beyaz ışığın tüm ışık renklerinin bileşiminden oluştuğuna ilişkin bilimsel çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_4_5_1",
                "title": "Işığın Yansıması Ve Renkler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Beyaz ışığın tüm ışık renklerinin bileşiminden oluştuğuna ilişkin bilimsel çıkarım yapabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Beyaz ışığın tüm ışık renklerinin bileşiminden oluştuğuna ilişkin bilimsel çıkarım yapabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_4_5_2",
                "title": "Bilim Kurgu Çizgi Romanı: Beyaz ışığın tüm ışık renklerinin b...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Beyaz ışığın tüm ışık renklerinin bileşiminden oluştuğuna ilişkin bilimsel çıkarım yapabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_4_6",
            "code": "FB.6.4.6",
            "title": "Cisimlerin siyah, beyaz ve renkli görünmesinin nedenini gözlem verileriyle açıklayabilme",
            "description": "4. Ünite: Işığın Yansıması Ve Renkler kapsamında Cisimlerin siyah, beyaz ve renkli görünmesinin nedenini gözlem verileriyle açıklayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_4_6_1",
                "title": "Işığın Yansıması Ve Renkler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Cisimlerin siyah, beyaz ve renkli görünmesinin nedenini gözlem verileriyle açıklayabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Cisimlerin siyah, beyaz ve renkli görünmesinin nedenini gözlem verileriyle açıklayabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_4_6_2",
                "title": "Bilim Kurgu Çizgi Romanı: Cisimlerin siyah, beyaz ve renkli g...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Cisimlerin siyah, beyaz ve renkli görünmesinin nedenini gözlem verileriyle açıklayabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_4_7",
            "code": "FB.6.4.7",
            "title": "Güneş enerjisinin günlük hayat ve teknolojideki yenilikçi uygulamalarına ilişkin eleştirel düşünebilme",
            "description": "4. Ünite: Işığın Yansıması Ve Renkler kapsamında Güneş enerjisinin günlük hayat ve teknolojideki yenilikçi uygulamalarına ilişkin eleştirel düşünebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_4_7_1",
                "title": "Işığın Yansıması Ve Renkler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Güneş enerjisinin günlük hayat ve teknolojideki yenilikçi uygulamalarına ilişkin eleştirel düşünebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Güneş enerjisinin günlük hayat ve teknolojideki yenilikçi uygulamalarına ilişkin eleştirel düşünebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_4_7_2",
                "title": "Bilim Kurgu Çizgi Romanı: Güneş enerjisinin günlük hayat ve t...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Güneş enerjisinin günlük hayat ve teknolojideki yenilikçi uygulamalarına ilişkin eleştirel düşünebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      },
      {
        "unit": "5. Ünite: Maddenin Ayırt Edici Özellikleri",
        "intro": "Bu ünitede maddenin ayırt edici özelliklerinden genleşme ve büzülme ile erime, donma ve kaynama noktasına yönelik deneyler yapılması amaçlanmaktadır. Ayrıca tümdengelimsel akıl yürütülerek maddelerin yoğunluklarının hesaplanması ve maddenin hâllerine göre yoğunluklarının karşılaştırılarak bu durumun canlılar için önemi hakkında çıkarımlarda bulunulması amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "fen_6_5_1",
            "code": "FB.6.5.1",
            "title": "Isı etkisiyle maddelerin genleşip büzüleceğine yönelik bilimsel gözleme dayalı tahmin edebilme",
            "description": "5. Ünite: Maddenin Ayırt Edici Özellikleri kapsamında Isı etkisiyle maddelerin genleşip büzüleceğine yönelik bilimsel gözleme dayalı tahmin edebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_5_1_1",
                "title": "Maddenin Ayırt Edici Özellikleri: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Isı etkisiyle maddelerin genleşip büzüleceğine yönelik bilimsel gözleme dayalı tahmin edebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Isı etkisiyle maddelerin genleşip büzüleceğine yönelik bilimsel gözleme dayalı tahmin edebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_5_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: Isı etkisiyle maddelerin genleşip b...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Isı etkisiyle maddelerin genleşip büzüleceğine yönelik bilimsel gözleme dayalı tahmin edebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_5_2",
            "code": "FB.6.5.2",
            "title": "Maddelerin erime, donma ve kaynama noktasını gösteren deney yapabilme",
            "description": "5. Ünite: Maddenin Ayırt Edici Özellikleri kapsamında Maddelerin erime, donma ve kaynama noktasını gösteren deney yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_5_2_1",
                "title": "Maddenin Ayırt Edici Özellikleri: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Maddelerin erime, donma ve kaynama noktasını gösteren deney yapabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Maddelerin erime, donma ve kaynama noktasını gösteren deney yapabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_5_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Maddelerin erime, donma ve kaynama ...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Maddelerin erime, donma ve kaynama noktasını gösteren deney yapabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_5_3",
            "code": "FB.6.5.3",
            "title": "Yoğunluğa ilişkin hesaplamalar yaparak bilimsel veriye dayalı tahmin edebilme",
            "description": "5. Ünite: Maddenin Ayırt Edici Özellikleri kapsamında Yoğunluğa ilişkin hesaplamalar yaparak bilimsel veriye dayalı tahmin edebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_5_3_1",
                "title": "Maddenin Ayırt Edici Özellikleri: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Yoğunluğa ilişkin hesaplamalar yaparak bilimsel veriye dayalı tahmin edebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Yoğunluğa ilişkin hesaplamalar yaparak bilimsel veriye dayalı tahmin edebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_5_3_2",
                "title": "Bilim Kurgu Çizgi Romanı: Yoğunluğa ilişkin hesaplamalar yapa...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Yoğunluğa ilişkin hesaplamalar yaparak bilimsel veriye dayalı tahmin edebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_5_4",
            "code": "FB.6.5.4",
            "title": "Deneyler sonucunda çeşitli maddelerin yoğunluklarına ilişkin tümdengelimsel akıl yürütebilme",
            "description": "5. Ünite: Maddenin Ayırt Edici Özellikleri kapsamında Deneyler sonucunda çeşitli maddelerin yoğunluklarına ilişkin tümdengelimsel akıl yürütebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_5_4_1",
                "title": "Maddenin Ayırt Edici Özellikleri: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Deneyler sonucunda çeşitli maddelerin yoğunluklarına ilişkin tümdengelimsel akıl yürütebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Deneyler sonucunda çeşitli maddelerin yoğunluklarına ilişkin tümdengelimsel akıl yürütebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_5_4_2",
                "title": "Bilim Kurgu Çizgi Romanı: Deneyler sonucunda çeşitli maddeler...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Deneyler sonucunda çeşitli maddelerin yoğunluklarına ilişkin tümdengelimsel akıl yürütebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_5_5",
            "code": "FB.6.5.5",
            "title": "Suyun katı ve sıvı hâllerine ait yoğunlukları karşılaştırarak bu durumun canlılar için önemi hakkında bilimsel çıkarımlar yapabilme",
            "description": "5. Ünite: Maddenin Ayırt Edici Özellikleri kapsamında Suyun katı ve sıvı hâllerine ait yoğunlukları karşılaştırarak bu durumun canlılar için önemi hakkında bilimsel çıkarımlar yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_5_5_1",
                "title": "Maddenin Ayırt Edici Özellikleri: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Suyun katı ve sıvı hâllerine ait yoğunlukları karşılaştırarak bu durumun canlılar için önemi hakkında bilimsel çıkarımlar yapabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Suyun katı ve sıvı hâllerine ait yoğunlukları karşılaştırarak bu durumun canlılar için önemi hakkında bilimsel çıkarımlar yapabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_5_5_2",
                "title": "Bilim Kurgu Çizgi Romanı: Suyun katı ve sıvı hâllerine ait yo...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Suyun katı ve sıvı hâllerine ait yoğunlukları karşılaştırarak bu durumun canlılar için önemi hakkında bilimsel çıkarımlar yapabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_5_6",
            "code": "FB.6.5.6",
            "title": "Yoğunluk ile ilgili bilimsel model oluşturabilme",
            "description": "5. Ünite: Maddenin Ayırt Edici Özellikleri kapsamında Yoğunluk ile ilgili bilimsel model oluşturabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_5_6_1",
                "title": "Maddenin Ayırt Edici Özellikleri: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Yoğunluk ile ilgili bilimsel model oluşturabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Yoğunluk ile ilgili bilimsel model oluşturabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_5_6_2",
                "title": "Bilim Kurgu Çizgi Romanı: Yoğunluk ile ilgili bilimsel model ...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Yoğunluk ile ilgili bilimsel model oluşturabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      },
      {
        "unit": "6. Ünite: Elektriğin İletimi Ve Direnç",
        "intro": "Bu ünitede; maddelerin elektriği iletme durumlarını gösteren deneyler yapılarak günlük yaşamdaki maddeleri iletkenlik ve yalıtkanlık durumlarına göre sınıflandırılması, bir elektrik devresindeki ampulün parlaklığının bağlı olduğu değişkenlerin test edilmesi, ayarlanabilir direncin ampul parlaklığına etkisine yönelik çıkarım yapılması amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "fen_6_6_1",
            "code": "FB.6.6.1",
            "title": "Maddelerin elektriği iletme durumlarını gösteren deney yapabilme",
            "description": "6. Ünite: Elektriğin İletimi Ve Direnç kapsamında Maddelerin elektriği iletme durumlarını gösteren deney yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_6_1_1",
                "title": "Elektriğin İletimi Ve Direnç: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Maddelerin elektriği iletme durumlarını gösteren deney yapabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Maddelerin elektriği iletme durumlarını gösteren deney yapabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_6_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: Maddelerin elektriği iletme durumla...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Maddelerin elektriği iletme durumlarını gösteren deney yapabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_6_2",
            "code": "FB.6.6.2",
            "title": "Elektrik devresindeki ampulün parlaklığının bağlı olduğu değişkenleri belirlemeye yönelik deney yapabilme",
            "description": "6. Ünite: Elektriğin İletimi Ve Direnç kapsamında Elektrik devresindeki ampulün parlaklığının bağlı olduğu değişkenleri belirlemeye yönelik deney yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_6_2_1",
                "title": "Elektriğin İletimi Ve Direnç: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Elektrik devresindeki ampulün parlaklığının bağlı olduğu değişkenleri belirlemeye yönelik deney yapabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Elektrik devresindeki ampulün parlaklığının bağlı olduğu değişkenleri belirlemeye yönelik deney yapabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_6_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Elektrik devresindeki ampulün parla...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Elektrik devresindeki ampulün parlaklığının bağlı olduğu değişkenleri belirlemeye yönelik deney yapabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_6_3",
            "code": "FB.6.6.3",
            "title": "Ayarlanabilir direncin ampulün parlaklığına etkilerine yönelik bilimsel çıkarım yapabilme",
            "description": "6. Ünite: Elektriğin İletimi Ve Direnç kapsamında Ayarlanabilir direncin ampulün parlaklığına etkilerine yönelik bilimsel çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_6_3_1",
                "title": "Elektriğin İletimi Ve Direnç: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Ayarlanabilir direncin ampulün parlaklığına etkilerine yönelik bilimsel çıkarım yapabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Ayarlanabilir direncin ampulün parlaklığına etkilerine yönelik bilimsel çıkarım yapabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_6_3_2",
                "title": "Bilim Kurgu Çizgi Romanı: Ayarlanabilir direncin ampulün parl...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Ayarlanabilir direncin ampulün parlaklığına etkilerine yönelik bilimsel çıkarım yapabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      },
      {
        "unit": "7. Ünite: Sürdürülebilir Yaşam Ve Etkileşim",
        "intro": "Bu ünitede biyoçeşitliliğin doğal yaşam için öneminin sorgulanıp biyoçeşitliliği tehdit eden faktörlerin araştırma verilerine dayalı olarak tahmin edilebilmesi, ısınma amaçlı yakıt kullanımının insan ve çevre üzerine etkilerinin tartışılarak geçerli fikirler oluşturulabilmesi amaçlanmaktadır. Bunun yanı sıra yakın çevredeki veya ülkemizdeki bir çevre sorununun çözümüne ilişkin önerilerin değerlendirilip insan faaliyetleri sonucunda oluşabilecek çevre sorunlarına yönelik çıkarımlarda bulunabilmesi amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "fen_6_7_1",
            "code": "FB.6.7.1",
            "title": "nbsp; Biyoçeşitliliğin doğal yaşam için önemini sorgulayabilme",
            "description": "7. Ünite: Sürdürülebilir Yaşam Ve Etkileşim kapsamında nbsp; Biyoçeşitliliğin doğal yaşam için önemini sorgulayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_7_1_1",
                "title": "Sürdürülebilir Yaşam Ve Etkileşim: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"nbsp; Biyoçeşitliliğin doğal yaşam için önemini sorgulayabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"nbsp; Biyoçeşitliliğin doğal yaşam için önemini sorgulayabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_7_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: nbsp; Biyoçeşitliliğin doğal yaşam ...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"nbsp; Biyoçeşitliliğin doğal yaşam için önemini sorgulayabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_7_2",
            "code": "FB.6.7.2",
            "title": "nbsp; Biyoçeşitliliği tehdit eden faktörleri araştırma verilerine dayalı tahmin edebilme",
            "description": "7. Ünite: Sürdürülebilir Yaşam Ve Etkileşim kapsamında nbsp; Biyoçeşitliliği tehdit eden faktörleri araştırma verilerine dayalı tahmin edebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_7_2_1",
                "title": "Sürdürülebilir Yaşam Ve Etkileşim: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"nbsp; Biyoçeşitliliği tehdit eden faktörleri araştırma verilerine dayalı tahmin edebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"nbsp; Biyoçeşitliliği tehdit eden faktörleri araştırma verilerine dayalı tahmin edebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_7_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: nbsp; Biyoçeşitliliği tehdit eden f...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"nbsp; Biyoçeşitliliği tehdit eden faktörleri araştırma verilerine dayalı tahmin edebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_7_3",
            "code": "FB.6.7.3",
            "title": "nbsp; Isınma amaçlı yakıt kullanımının insan ve çevre üzerine etkilerini tartışabilme",
            "description": "7. Ünite: Sürdürülebilir Yaşam Ve Etkileşim kapsamında nbsp; Isınma amaçlı yakıt kullanımının insan ve çevre üzerine etkilerini tartışabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_7_3_1",
                "title": "Sürdürülebilir Yaşam Ve Etkileşim: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"nbsp; Isınma amaçlı yakıt kullanımının insan ve çevre üzerine etkilerini tartışabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"nbsp; Isınma amaçlı yakıt kullanımının insan ve çevre üzerine etkilerini tartışabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_7_3_2",
                "title": "Bilim Kurgu Çizgi Romanı: nbsp; Isınma amaçlı yakıt kullanımı...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"nbsp; Isınma amaçlı yakıt kullanımının insan ve çevre üzerine etkilerini tartışabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_6_7_4",
            "code": "FB.6.7.4",
            "title": "Yakın çevresindeki veya ülkemizdeki bir çevre problemini çözebilme",
            "description": "7. Ünite: Sürdürülebilir Yaşam Ve Etkileşim kapsamında Yakın çevresindeki veya ülkemizdeki bir çevre problemini çözebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_6_7_4_1",
                "title": "Sürdürülebilir Yaşam Ve Etkileşim: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Yakın çevresindeki veya ülkemizdeki bir çevre problemini çözebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 6. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Yakın çevresindeki veya ülkemizdeki bir çevre problemini çözebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_6_7_4_2",
                "title": "Bilim Kurgu Çizgi Romanı: Yakın çevresindeki veya ülkemizdeki...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Yakın çevresindeki veya ülkemizdeki bir çevre problemini çözebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      }
    ],
    "7": [
      {
        "unit": "1. Ünite: Uzay Çağı",
        "intro": "Bu ünitede uzay araştırmaları için geliştirilen teknolojilerin sınıflandırılması, uzay gözlemi için model hazırlanması ve uzay çalışmalarının yol açabileceği problemlerin çözülmesine yönelik fikirlerin oluşturulması amaçlanmaktadır. Bunun yanı sıra yıldızların yaşamı, yıldız, galaksi ve evren kavramları arasındaki hiyerarşik ilişkiler ortaya koyularak bir bütün oluşturulması amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "fen_7_1_1",
            "code": "FB.7.1.1",
            "title": "Uzay araştırmaları için geliştirilen teknolojileri karşılaştırabilme",
            "description": "1. Ünite: Uzay Çağı kapsamında Uzay araştırmaları için geliştirilen teknolojileri karşılaştırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_1_1_1",
                "title": "Uzay Çağı: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Uzay araştırmaları için geliştirilen teknolojileri karşılaştırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Uzay araştırmaları için geliştirilen teknolojileri karşılaştırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_1_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: Uzay araştırmaları için geliştirile...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Uzay araştırmaları için geliştirilen teknolojileri karşılaştırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_1_2",
            "code": "FB.7.1.2",
            "title": "Uzay gözlem araçları ile ilgili bilimsel model oluşturabilme",
            "description": "1. Ünite: Uzay Çağı kapsamında Uzay gözlem araçları ile ilgili bilimsel model oluşturabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_1_2_1",
                "title": "Uzay Çağı: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Uzay gözlem araçları ile ilgili bilimsel model oluşturabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Uzay gözlem araçları ile ilgili bilimsel model oluşturabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_1_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Uzay gözlem araçları ile ilgili bil...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Uzay gözlem araçları ile ilgili bilimsel model oluşturabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_1_3",
            "code": "FB.7.1.3",
            "title": "Uzay araştırmalarının yol açabileceği problemleri çözebilme",
            "description": "1. Ünite: Uzay Çağı kapsamında Uzay araştırmalarının yol açabileceği problemleri çözebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_1_3_1",
                "title": "Uzay Çağı: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Uzay araştırmalarının yol açabileceği problemleri çözebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Uzay araştırmalarının yol açabileceği problemleri çözebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_1_3_2",
                "title": "Bilim Kurgu Çizgi Romanı: Uzay araştırmalarının yol açabilece...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Uzay araştırmalarının yol açabileceği problemleri çözebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_1_4",
            "code": "FB.7.1.4",
            "title": "Yıldızların yaşamını açıklayarak yapılandırabilme",
            "description": "1. Ünite: Uzay Çağı kapsamında Yıldızların yaşamını açıklayarak yapılandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_1_4_1",
                "title": "Uzay Çağı: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Yıldızların yaşamını açıklayarak yapılandırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Yıldızların yaşamını açıklayarak yapılandırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_1_4_2",
                "title": "Bilim Kurgu Çizgi Romanı: Yıldızların yaşamını açıklayarak ya...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Yıldızların yaşamını açıklayarak yapılandırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_1_5",
            "code": "FB.7.1.5",
            "title": "Yıldız, galaksi ve evren kavramlarını açıklayarak yapılandırabilme",
            "description": "1. Ünite: Uzay Çağı kapsamında Yıldız, galaksi ve evren kavramlarını açıklayarak yapılandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_1_5_1",
                "title": "Uzay Çağı: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Yıldız, galaksi ve evren kavramlarını açıklayarak yapılandırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Yıldız, galaksi ve evren kavramlarını açıklayarak yapılandırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_1_5_2",
                "title": "Bilim Kurgu Çizgi Romanı: Yıldız, galaksi ve evren kavramları...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Yıldız, galaksi ve evren kavramlarını açıklayarak yapılandırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      },
      {
        "unit": "2. Ünite: Kuvvet Ve Enerjiyi Keşfedelim",
        "intro": "Bu ünitede bir cisme etki eden kuvvet sonucunda fiziksel anlamda yapılan işin bağlı olduğu faktörlere yönelik çıkarım yapılması, günlük yaşamından örnekler üzerinden fiziksel anlamda iş yapma durumlarının analiz edilmesi, fiziksel anlamda yapılan iş ve enerji kavramı arasında ilişki kurulması, kinetik ve potansiyel enerjinin karşılaştırılıp niteliklerinin belirlenmesi, enerjinin korunumundan hareketle kinetik ve potansiyel enerjinin birbirine dönüşümüne yönelik akıl yürütülmesi amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "fen_7_2_1",
            "code": "FB.7.2.1",
            "title": "Fiziksel anlamda yapılan işin bağlı olduğu faktörlere ilişkin bilimsel çıkarım yapabilme",
            "description": "2. Ünite: Kuvvet Ve Enerjiyi Keşfedelim kapsamında Fiziksel anlamda yapılan işin bağlı olduğu faktörlere ilişkin bilimsel çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_2_1_1",
                "title": "Kuvvet Ve Enerjiyi Keşfedelim: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Fiziksel anlamda yapılan işin bağlı olduğu faktörlere ilişkin bilimsel çıkarım yapabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Fiziksel anlamda yapılan işin bağlı olduğu faktörlere ilişkin bilimsel çıkarım yapabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_2_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: Fiziksel anlamda yapılan işin bağlı...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Fiziksel anlamda yapılan işin bağlı olduğu faktörlere ilişkin bilimsel çıkarım yapabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_2_2",
            "code": "FB.7.2.2",
            "title": "Enerji çeşitlerinden kinetik ve potansiyel enerjiyi karşılaştırabilme",
            "description": "2. Ünite: Kuvvet Ve Enerjiyi Keşfedelim kapsamında Enerji çeşitlerinden kinetik ve potansiyel enerjiyi karşılaştırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_2_2_1",
                "title": "Kuvvet Ve Enerjiyi Keşfedelim: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Enerji çeşitlerinden kinetik ve potansiyel enerjiyi karşılaştırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Enerji çeşitlerinden kinetik ve potansiyel enerjiyi karşılaştırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_2_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Enerji çeşitlerinden kinetik ve pot...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Enerji çeşitlerinden kinetik ve potansiyel enerjiyi karşılaştırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_2_3",
            "code": "FB.7.2.3",
            "title": "Enerji dönüşümünden hareketle enerjinin korunduğuna tümevarımsal akıl yürütebilme",
            "description": "2. Ünite: Kuvvet Ve Enerjiyi Keşfedelim kapsamında Enerji dönüşümünden hareketle enerjinin korunduğuna tümevarımsal akıl yürütebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_2_3_1",
                "title": "Kuvvet Ve Enerjiyi Keşfedelim: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Enerji dönüşümünden hareketle enerjinin korunduğuna tümevarımsal akıl yürütebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Enerji dönüşümünden hareketle enerjinin korunduğuna tümevarımsal akıl yürütebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_2_3_2",
                "title": "Bilim Kurgu Çizgi Romanı: Enerji dönüşümünden hareketle enerj...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Enerji dönüşümünden hareketle enerjinin korunduğuna tümevarımsal akıl yürütebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      },
      {
        "unit": "3. Ünite: Vücudumuzdaki Sistemler",
        "intro": "Bu ünitede sindirim, dolaşım, solunum ve boşaltım sistemlerine ait yapı ve organlar ile bu yapı ve organların görevlerinin açıklanması amaçlanmaktadır. Bu sistemlerin sağlığı konusunda yapılması gerekenlerin araştırma verileriyle tartışılarak açıklanması, kan bağışı ve organ bağışının toplumsal dayanışma açısından öneminin tartışılarak fark edilmesi, Yeşilay ve bağımlılık konusunda farkındalık kazandırılması amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "fen_7_3_1",
            "code": "FB.7.3.1",
            "title": "Sindirim sistemini oluşturan yapı ve organların görevlerini model üzerinde gözlemleyebilme",
            "description": "3. Ünite: Vücudumuzdaki Sistemler kapsamında Sindirim sistemini oluşturan yapı ve organların görevlerini model üzerinde gözlemleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_3_1_1",
                "title": "Vücudumuzdaki Sistemler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Sindirim sistemini oluşturan yapı ve organların görevlerini model üzerinde gözlemleyebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Sindirim sistemini oluşturan yapı ve organların görevlerini model üzerinde gözlemleyebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_3_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: Sindirim sistemini oluşturan yapı v...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Sindirim sistemini oluşturan yapı ve organların görevlerini model üzerinde gözlemleyebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_3_2",
            "code": "FB.7.3.2",
            "title": "Sindirim sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme",
            "description": "3. Ünite: Vücudumuzdaki Sistemler kapsamında Sindirim sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_3_2_1",
                "title": "Vücudumuzdaki Sistemler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Sindirim sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Sindirim sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_3_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Sindirim sisteminin sağlığı için ya...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Sindirim sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_3_3",
            "code": "FB.7.3.3",
            "title": "Dolaşım sistemini oluşturan yapı ve organların görevlerini model üzerinde bilimsel olarak gözlemleyebilme",
            "description": "3. Ünite: Vücudumuzdaki Sistemler kapsamında Dolaşım sistemini oluşturan yapı ve organların görevlerini model üzerinde bilimsel olarak gözlemleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_3_3_1",
                "title": "Vücudumuzdaki Sistemler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Dolaşım sistemini oluşturan yapı ve organların görevlerini model üzerinde bilimsel olarak gözlemleyebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Dolaşım sistemini oluşturan yapı ve organların görevlerini model üzerinde bilimsel olarak gözlemleyebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_3_3_2",
                "title": "Bilim Kurgu Çizgi Romanı: Dolaşım sistemini oluşturan yapı ve...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Dolaşım sistemini oluşturan yapı ve organların görevlerini model üzerinde bilimsel olarak gözlemleyebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_3_4",
            "code": "FB.7.3.4",
            "title": "Kan bağışının toplumsal dayanışma açısından önemini tartışabilme",
            "description": "3. Ünite: Vücudumuzdaki Sistemler kapsamında Kan bağışının toplumsal dayanışma açısından önemini tartışabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_3_4_1",
                "title": "Vücudumuzdaki Sistemler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Kan bağışının toplumsal dayanışma açısından önemini tartışabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Kan bağışının toplumsal dayanışma açısından önemini tartışabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_3_4_2",
                "title": "Bilim Kurgu Çizgi Romanı: Kan bağışının toplumsal dayanışma a...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Kan bağışının toplumsal dayanışma açısından önemini tartışabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_3_5",
            "code": "FB.7.3.5",
            "title": "Dolaşım sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme",
            "description": "3. Ünite: Vücudumuzdaki Sistemler kapsamında Dolaşım sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_3_5_1",
                "title": "Vücudumuzdaki Sistemler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Dolaşım sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Dolaşım sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_3_5_2",
                "title": "Bilim Kurgu Çizgi Romanı: Dolaşım sisteminin sağlığı için yap...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Dolaşım sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_3_6",
            "code": "FB.7.3.6",
            "title": "Solunum sistemini oluşturan yapı ve organların görevlerini model üzerinde bilimsel olarak gözlemleyebilme",
            "description": "3. Ünite: Vücudumuzdaki Sistemler kapsamında Solunum sistemini oluşturan yapı ve organların görevlerini model üzerinde bilimsel olarak gözlemleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_3_6_1",
                "title": "Vücudumuzdaki Sistemler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Solunum sistemini oluşturan yapı ve organların görevlerini model üzerinde bilimsel olarak gözlemleyebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Solunum sistemini oluşturan yapı ve organların görevlerini model üzerinde bilimsel olarak gözlemleyebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_3_6_2",
                "title": "Bilim Kurgu Çizgi Romanı: Solunum sistemini oluşturan yapı ve...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Solunum sistemini oluşturan yapı ve organların görevlerini model üzerinde bilimsel olarak gözlemleyebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_3_7",
            "code": "FB.7.3.7",
            "title": "Solunum sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme",
            "description": "3. Ünite: Vücudumuzdaki Sistemler kapsamında Solunum sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_3_7_1",
                "title": "Vücudumuzdaki Sistemler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Solunum sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Solunum sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_3_7_2",
                "title": "Bilim Kurgu Çizgi Romanı: Solunum sisteminin sağlığı için yap...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Solunum sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_3_8",
            "code": "FB.7.3.8",
            "title": "Boşaltım sistemini oluşturan yapı ve organları model üzerinde bilimsel olarak gözlemleyebilme",
            "description": "3. Ünite: Vücudumuzdaki Sistemler kapsamında Boşaltım sistemini oluşturan yapı ve organları model üzerinde bilimsel olarak gözlemleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_3_8_1",
                "title": "Vücudumuzdaki Sistemler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Boşaltım sistemini oluşturan yapı ve organları model üzerinde bilimsel olarak gözlemleyebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Boşaltım sistemini oluşturan yapı ve organları model üzerinde bilimsel olarak gözlemleyebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_3_8_2",
                "title": "Bilim Kurgu Çizgi Romanı: Boşaltım sistemini oluşturan yapı v...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Boşaltım sistemini oluşturan yapı ve organları model üzerinde bilimsel olarak gözlemleyebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_3_9",
            "code": "FB.7.3.9",
            "title": "Boşaltım sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme",
            "description": "3. Ünite: Vücudumuzdaki Sistemler kapsamında Boşaltım sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_3_9_1",
                "title": "Vücudumuzdaki Sistemler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Boşaltım sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Boşaltım sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_3_9_2",
                "title": "Bilim Kurgu Çizgi Romanı: Boşaltım sisteminin sağlığı için ya...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Boşaltım sisteminin sağlığı için yapılması gerekenler konusunda bilgi toplayabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      },
      {
        "unit": "4. Ünite: Işığın Kırılması Ve Mercekler",
        "intro": "Bu ünitede ortam değiştiren ışığın izlediği yolun gözlemlenerek kırılma olayının açıklanması, mercek çeşitlerinin ince ve kalın kenarlı mercek olarak çıkarım yapılması ve merceklerin günlük hayatta kullanım alanlarının örneklerle sınıflandırılması amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "fen_7_4_1",
            "code": "FB.7.4.1",
            "title": "Ortam değiştiren ışığın izlediği yolu gözlemleyerek kırılma olayına yönelik bilimsel çıkarım yapabilme",
            "description": "4. Ünite: Işığın Kırılması Ve Mercekler kapsamında Ortam değiştiren ışığın izlediği yolu gözlemleyerek kırılma olayına yönelik bilimsel çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_4_1_1",
                "title": "Işığın Kırılması Ve Mercekler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Ortam değiştiren ışığın izlediği yolu gözlemleyerek kırılma olayına yönelik bilimsel çıkarım yapabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Ortam değiştiren ışığın izlediği yolu gözlemleyerek kırılma olayına yönelik bilimsel çıkarım yapabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_4_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: Ortam değiştiren ışığın izlediği yo...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Ortam değiştiren ışığın izlediği yolu gözlemleyerek kırılma olayına yönelik bilimsel çıkarım yapabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_4_2",
            "code": "FB.7.4.2",
            "title": "Mercek çeşitlerine yönelik bilimsel çıkarım yapabilme",
            "description": "4. Ünite: Işığın Kırılması Ve Mercekler kapsamında Mercek çeşitlerine yönelik bilimsel çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_4_2_1",
                "title": "Işığın Kırılması Ve Mercekler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Mercek çeşitlerine yönelik bilimsel çıkarım yapabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Mercek çeşitlerine yönelik bilimsel çıkarım yapabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_4_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Mercek çeşitlerine yönelik bilimsel...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Mercek çeşitlerine yönelik bilimsel çıkarım yapabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_4_3",
            "code": "FB.7.4.3",
            "title": "Merceklerin günlük hayatta kullanım alanlarını örneklerle sınıflandırabilme",
            "description": "4. Ünite: Işığın Kırılması Ve Mercekler kapsamında Merceklerin günlük hayatta kullanım alanlarını örneklerle sınıflandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_4_3_1",
                "title": "Işığın Kırılması Ve Mercekler: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Merceklerin günlük hayatta kullanım alanlarını örneklerle sınıflandırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Merceklerin günlük hayatta kullanım alanlarını örneklerle sınıflandırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_4_3_2",
                "title": "Bilim Kurgu Çizgi Romanı: Merceklerin günlük hayatta kullanım...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Merceklerin günlük hayatta kullanım alanlarını örneklerle sınıflandırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      },
      {
        "unit": "5. Ünite: Maddenin Doğasına Yolculuk",
        "intro": "Bu ünitede atomun proton, nötron ve elektrondan oluşan yapısının bilinmesi, saf ve saf olmayan madde temelinde element, bileşik ve karışımların sınıflandırılması, elementlerin sembollerle, moleküler elementlerin ve bileşiklerin formüllerle ifade edilebilmesi, çözünme olayını etkileyen değişkenlerin ve karışımların ayrılmasında kullanılan bazı ayırma tekniklerinin deney yoluyla keşfedilmesi amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "fen_7_5_1",
            "code": "FB.7.5.1",
            "title": "Atomun yapısını ve yapısındaki temel parçacıkları çözümleyebilme",
            "description": "5. Ünite: Maddenin Doğasına Yolculuk kapsamında Atomun yapısını ve yapısındaki temel parçacıkları çözümleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_5_1_1",
                "title": "Maddenin Doğasına Yolculuk: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Atomun yapısını ve yapısındaki temel parçacıkları çözümleyebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Atomun yapısını ve yapısındaki temel parçacıkları çözümleyebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_5_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: Atomun yapısını ve yapısındaki teme...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Atomun yapısını ve yapısındaki temel parçacıkları çözümleyebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_5_2",
            "code": "FB.7.5.2",
            "title": "Geçmişten günümüze atom kavramı ile ilgili bilimsel bilgilerin değişebileceğini sorgulayabilme",
            "description": "5. Ünite: Maddenin Doğasına Yolculuk kapsamında Geçmişten günümüze atom kavramı ile ilgili bilimsel bilgilerin değişebileceğini sorgulayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_5_2_1",
                "title": "Maddenin Doğasına Yolculuk: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Geçmişten günümüze atom kavramı ile ilgili bilimsel bilgilerin değişebileceğini sorgulayabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Geçmişten günümüze atom kavramı ile ilgili bilimsel bilgilerin değişebileceğini sorgulayabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_5_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Geçmişten günümüze atom kavramı ile...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Geçmişten günümüze atom kavramı ile ilgili bilimsel bilgilerin değişebileceğini sorgulayabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_5_3",
            "code": "FB.7.5.3",
            "title": "Farklı moleküllere ait bilimsel model oluşturabilme",
            "description": "5. Ünite: Maddenin Doğasına Yolculuk kapsamında Farklı moleküllere ait bilimsel model oluşturabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_5_3_1",
                "title": "Maddenin Doğasına Yolculuk: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Farklı moleküllere ait bilimsel model oluşturabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Farklı moleküllere ait bilimsel model oluşturabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_5_3_2",
                "title": "Bilim Kurgu Çizgi Romanı: Farklı moleküllere ait bilimsel mod...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Farklı moleküllere ait bilimsel model oluşturabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_5_4",
            "code": "FB.7.5.4",
            "title": "Saf maddeleri element ve bileşik olarak sınıflandırabilme",
            "description": "5. Ünite: Maddenin Doğasına Yolculuk kapsamında Saf maddeleri element ve bileşik olarak sınıflandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_5_4_1",
                "title": "Maddenin Doğasına Yolculuk: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Saf maddeleri element ve bileşik olarak sınıflandırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Saf maddeleri element ve bileşik olarak sınıflandırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_5_4_2",
                "title": "Bilim Kurgu Çizgi Romanı: Saf maddeleri element ve bileşik ol...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Saf maddeleri element ve bileşik olarak sınıflandırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_5_5",
            "code": "FB.7.5.5",
            "title": "Periyodik tablodaki ilk 18 elementin isimlerini sembolleriyle yapılandırabilme",
            "description": "5. Ünite: Maddenin Doğasına Yolculuk kapsamında Periyodik tablodaki ilk 18 elementin isimlerini sembolleriyle yapılandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_5_5_1",
                "title": "Maddenin Doğasına Yolculuk: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Periyodik tablodaki ilk 18 elementin isimlerini sembolleriyle yapılandırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Periyodik tablodaki ilk 18 elementin isimlerini sembolleriyle yapılandırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_5_5_2",
                "title": "Bilim Kurgu Çizgi Romanı: Periyodik tablodaki ilk 18 elementi...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Periyodik tablodaki ilk 18 elementin isimlerini sembolleriyle yapılandırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_5_6",
            "code": "FB.7.5.6",
            "title": "Periyodik tabloda grup ve periyotları karşılaştırabilme",
            "description": "5. Ünite: Maddenin Doğasına Yolculuk kapsamında Periyodik tabloda grup ve periyotları karşılaştırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_5_6_1",
                "title": "Maddenin Doğasına Yolculuk: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Periyodik tabloda grup ve periyotları karşılaştırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Periyodik tabloda grup ve periyotları karşılaştırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_5_6_2",
                "title": "Bilim Kurgu Çizgi Romanı: Periyodik tabloda grup ve periyotla...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Periyodik tabloda grup ve periyotları karşılaştırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_5_7",
            "code": "FB.7.5.7",
            "title": "Bileşiklerin isimlerini formülleriyle yapılandırabilme",
            "description": "5. Ünite: Maddenin Doğasına Yolculuk kapsamında Bileşiklerin isimlerini formülleriyle yapılandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_5_7_1",
                "title": "Maddenin Doğasına Yolculuk: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Bileşiklerin isimlerini formülleriyle yapılandırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Bileşiklerin isimlerini formülleriyle yapılandırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_5_7_2",
                "title": "Bilim Kurgu Çizgi Romanı: Bileşiklerin isimlerini formülleriy...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Bileşiklerin isimlerini formülleriyle yapılandırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_5_8",
            "code": "FB.7.5.8",
            "title": "Karışımları homojen ve heterojen olarak sınıflandırabilme",
            "description": "5. Ünite: Maddenin Doğasına Yolculuk kapsamında Karışımları homojen ve heterojen olarak sınıflandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_5_8_1",
                "title": "Maddenin Doğasına Yolculuk: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Karışımları homojen ve heterojen olarak sınıflandırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Karışımları homojen ve heterojen olarak sınıflandırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_5_8_2",
                "title": "Bilim Kurgu Çizgi Romanı: Karışımları homojen ve heterojen ol...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Karışımları homojen ve heterojen olarak sınıflandırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_5_9",
            "code": "FB.7.5.9",
            "title": "Çözünme hızına etki eden faktörler ile ilgili hipotez oluşturabilme",
            "description": "5. Ünite: Maddenin Doğasına Yolculuk kapsamında Çözünme hızına etki eden faktörler ile ilgili hipotez oluşturabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_5_9_1",
                "title": "Maddenin Doğasına Yolculuk: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Çözünme hızına etki eden faktörler ile ilgili hipotez oluşturabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Çözünme hızına etki eden faktörler ile ilgili hipotez oluşturabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_5_9_2",
                "title": "Bilim Kurgu Çizgi Romanı: Çözünme hızına etki eden faktörler ...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Çözünme hızına etki eden faktörler ile ilgili hipotez oluşturabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_5_10",
            "code": "FB.7.5.10",
            "title": "Karışımları ayırmak için çeşitli deney yapabilme",
            "description": "5. Ünite: Maddenin Doğasına Yolculuk kapsamında Karışımları ayırmak için çeşitli deney yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_5_10_1",
                "title": "Maddenin Doğasına Yolculuk: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Karışımları ayırmak için çeşitli deney yapabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Karışımları ayırmak için çeşitli deney yapabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_5_10_2",
                "title": "Bilim Kurgu Çizgi Romanı: Karışımları ayırmak için çeşitli de...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Karışımları ayırmak için çeşitli deney yapabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      },
      {
        "unit": "6. Ünite: Elektriklenme",
        "intro": "Bu ünitede elektriklenmenin açıklanması, elektrik yükleri arasında itme ve çekme kuvvetlerinin olduğunun farkına vardırılması ve elektriklenme çeşitlerinin gözlemlenebileceği deney yapılabilmesi, cisimlerin elektrik yüklerinin sınıflanması amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "fen_7_6_1",
            "code": "FB.7.6.1",
            "title": "Elektriklenme ile ilgili bilgi toplayabilme",
            "description": "6. Ünite: Elektriklenme kapsamında Elektriklenme ile ilgili bilgi toplayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_6_1_1",
                "title": "Elektriklenme: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Elektriklenme ile ilgili bilgi toplayabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Elektriklenme ile ilgili bilgi toplayabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_6_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: Elektriklenme ile ilgili bilgi topl...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Elektriklenme ile ilgili bilgi toplayabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_6_2",
            "code": "FB.7.6.2",
            "title": "Elektriklenme çeşitlerini belirlemeye yönelik deney yapabilme",
            "description": "6. Ünite: Elektriklenme kapsamında Elektriklenme çeşitlerini belirlemeye yönelik deney yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_6_2_1",
                "title": "Elektriklenme: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Elektriklenme çeşitlerini belirlemeye yönelik deney yapabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Elektriklenme çeşitlerini belirlemeye yönelik deney yapabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_6_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Elektriklenme çeşitlerini belirle...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Elektriklenme çeşitlerini belirlemeye yönelik deney yapabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_6_3",
            "code": "FB.7.6.3",
            "title": "Cisimlerin elektrik yüklerini sınıflandırabilme",
            "description": "6. Ünite: Elektriklenme kapsamında Cisimlerin elektrik yüklerini sınıflandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_6_3_1",
                "title": "Elektriklenme: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Cisimlerin elektrik yüklerini sınıflandırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Cisimlerin elektrik yüklerini sınıflandırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_6_3_2",
                "title": "Bilim Kurgu Çizgi Romanı: Cisimlerin elektrik yüklerini sını...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Cisimlerin elektrik yüklerini sınıflandırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      },
      {
        "unit": "7. Ünite: Sürdürülebilir Yaşam Ve Enerji",
        "intro": "Bu ünitede besin zincirindeki canlılar ve canlılar arasındaki enerji ilişkilerinin açıklanması, sürdürülebilir yaşam için kaynakların tasarruflu kullanılması konusunda özellikle su tasarrufu, atık su ve su ayak izi bağlamında farkındalık kazandırılması ve bu konuda proje geliştirilmesi amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "fen_7_7_1",
            "code": "FB.7.7.1",
            "title": "Besin zincirindeki canlılar arasındaki ilişkileri yapılandırabilme",
            "description": "7. Ünite: Sürdürülebilir Yaşam Ve Enerji kapsamında Besin zincirindeki canlılar arasındaki ilişkileri yapılandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_7_1_1",
                "title": "Sürdürülebilir Yaşam Ve Enerji: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Besin zincirindeki canlılar arasındaki ilişkileri yapılandırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Besin zincirindeki canlılar arasındaki ilişkileri yapılandırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_7_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: Besin zincirindeki canlılar arasınd...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Besin zincirindeki canlılar arasındaki ilişkileri yapılandırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_7_7_2",
            "code": "FB.7.7.2",
            "title": "Kaynakların tasarruflu kullanımının önemini sorgulayabilme .",
            "description": "7. Ünite: Sürdürülebilir Yaşam Ve Enerji kapsamında Kaynakların tasarruflu kullanımının önemini sorgulayabilme . becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_fb_7_7_2_1",
                "title": "Sürdürülebilir Yaşam Ve Enerji: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Kaynakların tasarruflu kullanımının önemini sorgulayabilme .\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 7. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Kaynakların tasarruflu kullanımının önemini sorgulayabilme .\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_7_7_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Kaynakların tasarruflu kullanımının...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Kaynakların tasarruflu kullanımının önemini sorgulayabilme .\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      }
    ],
    "8": [
      {
        "unit": "1. Ünite: Mevsimler Ve İklim",
        "outcomes": [
          {
            "id": "fen_8_1_1",
            "code": "FB.8.1.1",
            "title": "Mevsimlerin oluşumuna yönelik tahmin yürütebilme",
            "description": "Dünya’nın dönme ekseninin eğikliği ve Güneş etrafındaki dolanımı ile mevsimler arasındaki ilişkiyi inceler.",
            "templates": [
              {
                "id": "tmpl_fb_8_1_1_1",
                "title": "Mevsimler Ve İklim: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Mevsimlerin oluşumuna yönelik tahmin yürütebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 8. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Mevsimlerin oluşumuna yönelik tahmin yürütebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_8_1_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: Mevsimlerin oluşumuna yönelik tahmi...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Mevsimlerin oluşumuna yönelik tahmin yürütebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_8_1_2",
            "code": "FB.8.1.2",
            "title": "İklim ve hava olayları arasındaki farkı açıklayabilme",
            "description": "Hava olayları ile iklim arasındaki temel kavramları ve küresel iklim değişikliğini analiz eder.",
            "templates": [
              {
                "id": "tmpl_fb_8_1_2_1",
                "title": "Mevsimler Ve İklim: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"İklim ve hava olayları arasındaki farkı açıklayabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 8. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"İklim ve hava olayları arasındaki farkı açıklayabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_8_1_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: İklim ve hava olayları arasındaki f...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"İklim ve hava olayları arasındaki farkı açıklayabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      },
      {
        "unit": "2. Ünite: Yaşamı Kolaylaştıran Kuvvet",
        "outcomes": [
          {
            "id": "fen_8_2_1",
            "code": "FB.8.2.1",
            "title": "Basit makinelerin sağladığı avantajları modelleyebilme",
            "description": "Kaldıraç, makara, eğik düzlem gibi basit makinelerin kuvvet kazancı ve iş kolaylığını kavrar.",
            "templates": [
              {
                "id": "tmpl_fb_8_2_1_1",
                "title": "Yaşamı Kolaylaştıran Kuvvet: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Basit makinelerin sağladığı avantajları modelleyebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 8. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Basit makinelerin sağladığı avantajları modelleyebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_8_2_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: Basit makinelerin sağladığı avantaj...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Basit makinelerin sağladığı avantajları modelleyebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_8_2_2",
            "code": "FB.8.2.2",
            "title": "Basit makineleri bir araya getirerek bileşik sistem tasarlayabilme",
            "description": "Günlük hayatta kullanılan bileşik makineleri analiz eder ve özgün tasarım önerir.",
            "templates": [
              {
                "id": "tmpl_fb_8_2_2_1",
                "title": "Yaşamı Kolaylaştıran Kuvvet: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Basit makineleri bir araya getirerek bileşik sistem tasarlayabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 8. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Basit makineleri bir araya getirerek bileşik sistem tasarlayabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_8_2_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Basit makineleri bir araya getirere...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Basit makineleri bir araya getirerek bileşik sistem tasarlayabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      },
      {
        "unit": "3. Ünite: Yaşamın Gizemi (DNA ve Genetik Kod)",
        "outcomes": [
          {
            "id": "fen_8_3_1",
            "code": "FB.8.3.1",
            "title": "DNA’nın yapısını ve genetik kod mekanizmasını açıklayabilme",
            "description": "Nükleotid, gen, DNA ve kromozom kavramları arasındaki ilişkiyi şematize eder.",
            "templates": [
              {
                "id": "tmpl_fb_8_3_1_1",
                "title": "Yaşamın Gizemi (DNA ve Genetik Kod): Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"DNA’nın yapısını ve genetik kod mekanizmasını açıklayabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 8. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"DNA’nın yapısını ve genetik kod mekanizmasını açıklayabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_8_3_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: DNA’nın yapısını ve genetik kod mek...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"DNA’nın yapısını ve genetik kod mekanizmasını açıklayabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_8_3_2",
            "code": "FB.8.3.2",
            "title": "Kalıtım ve mutasyon-modifikasyon süreçlerini karşılaştırabilme",
            "description": "Genetik varyasyon, adaptasyon ve doğal seçilim süreçlerine dair çıkarımlarda bulunur.",
            "templates": [
              {
                "id": "tmpl_fb_8_3_2_1",
                "title": "Yaşamın Gizemi (DNA ve Genetik Kod): Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Kalıtım ve mutasyon-modifikasyon süreçlerini karşılaştırabilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 8. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Kalıtım ve mutasyon-modifikasyon süreçlerini karşılaştırabilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_8_3_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Kalıtım ve mutasyon-modifikasyon sü...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Kalıtım ve mutasyon-modifikasyon süreçlerini karşılaştırabilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      },
      {
        "unit": "4. Ünite: Madde ve Periyodik Tablo",
        "outcomes": [
          {
            "id": "fen_8_4_1",
            "code": "FB.8.4.1",
            "title": "Periyodik tablonun tarihsel gelişimini ve özelliklerini değerlendirebilme",
            "description": "Elementlerin periyodik sistemdeki grup ve periyot özelliklerini analiz eder.",
            "templates": [
              {
                "id": "tmpl_fb_8_4_1_1",
                "title": "Madde ve Periyodik Tablo: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Periyodik tablonun tarihsel gelişimini ve özelliklerini değerlendirebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 8. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Periyodik tablonun tarihsel gelişimini ve özelliklerini değerlendirebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_8_4_1_2",
                "title": "Bilim Kurgu Çizgi Romanı: Periyodik tablonun tarihsel gelişim...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Periyodik tablonun tarihsel gelişimini ve özelliklerini değerlendirebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          },
          {
            "id": "fen_8_4_2",
            "code": "FB.8.4.2",
            "title": "Fiziksel ve kimyasal değişimleri ayırt edebilme",
            "description": "Kimyasal tepkimeler ve kütlenin korunumu yasasını deneylerle inceler.",
            "templates": [
              {
                "id": "tmpl_fb_8_4_2_1",
                "title": "Madde ve Periyodik Tablo: Araştırma & Deney Bülteni",
                "projectType": "newspaper",
                "description": "Öğrenci bu kazanıma yönelik \"Fiziksel ve kimyasal değişimleri ayırt edebilme\" konusunu bir bilim dergisi kapağı ve röportajı formatında yapay zeka ile araştırıp sunar.",
                "aiPrompt": "Sen 8. sınıf Fen Bilimleri Maarif Modeli uzmanısın. Öğrenciye \"Fiziksel ve kimyasal değişimleri ayırt edebilme\" konusundaki bilimsel kavramları soru-cevap yoluyla düşündür ve bülten hazırlamasına yardım et."
              },
              {
                "id": "tmpl_fb_8_4_2_2",
                "title": "Bilim Kurgu Çizgi Romanı: Fiziksel ve kimyasal değişimleri ay...",
                "projectType": "comic",
                "description": "Kahramanların bu bilimsel kavramı kullanarak bir problemi çözdüğü 4 sahnelik eğitici çizgi hikaye oluştur.",
                "aiPrompt": "Sen bir fen eğitimcisi ve çizgi roman yazarısın. Öğrencinin \"Fiziksel ve kimyasal değişimleri ayırt edebilme\" konusunu karakterler arası diyaloglarla eğlenceli ve öğretici şekilde kurgulamasına rehberlik et."
              }
            ]
          }
        ]
      }
    ]
  },
  "sosyal": {
    "5": [
      {
        "unit": "1. Öğrenme Alanı: Birlikte Yaşamak",
        "intro": "Bu öğrenme alanında öğrencilerin aile ve yakın çevresindeki gruplara, bu gruplardaki rollerine, bu rollere ait hak ve sorumluluklarına, farklı kültürlere ait özelliklere, bu özelliklere saygı duymanın toplumsal birlik açısından önemine, yardımlaşma ve dayanışma faaliyetlerine katkı sağlamanın toplumsal birliği sürdürmeye etkisine yönelik bilgi ve beceriler kazanması amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "sosyal_5_1_1",
            "code": "SB.5.1.1",
            "title": "Dâhil olduğu gruplar ve bu gruplardaki rolleri arasındaki ilişkileri çözümleyebilme",
            "description": "1. Öğrenme Alanı: Birlikte Yaşamak kapsamında Dâhil olduğu gruplar ve bu gruplardaki rolleri arasındaki ilişkileri çözümleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_5_1_1_1",
                "title": "Tarih & Kültür Gazetesi: Birlikte Yaşamak",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 5. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Dâhil olduğu gruplar ve bu gruplardaki rolleri arasındaki ilişkileri çözümleyebilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_5_1_1_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Dâhil olduğu gruplar ve bu gruplardaki rolleri arasındaki ilişkileri çözümleyebilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_5_1_2",
            "code": "SB.5.1.2",
            "title": "Kültürel özelliklere saygı duymanın birlikte yaşamaya etkisini yorumlayabilme",
            "description": "1. Öğrenme Alanı: Birlikte Yaşamak kapsamında Kültürel özelliklere saygı duymanın birlikte yaşamaya etkisini yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_5_1_2_1",
                "title": "Tarih & Kültür Gazetesi: Birlikte Yaşamak",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 5. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Kültürel özelliklere saygı duymanın birlikte yaşamaya etkisini yorumlayabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_5_1_2_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Kültürel özelliklere saygı duymanın birlikte yaşamaya etkisini yorumlayabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_5_1_3",
            "code": "SB.5.1.3",
            "title": "Toplumsal birliği sürdürmeye yönelik yardımlaşma ve dayanışma faaliyetlerine&nbsp;katkı sağlayabilme",
            "description": "1. Öğrenme Alanı: Birlikte Yaşamak kapsamında Toplumsal birliği sürdürmeye yönelik yardımlaşma ve dayanışma faaliyetlerine&nbsp;katkı sağlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_5_1_3_1",
                "title": "Tarih & Kültür Gazetesi: Birlikte Yaşamak",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 5. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Toplumsal birliği sürdürmeye yönelik yardımlaşma ve dayanışma faaliyetlerine&nbsp;katkı sağlayabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_5_1_3_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Toplumsal birliği sürdürmeye yönelik yardımlaşma ve dayanışma faaliyetlerine&nbsp;katkı sağlayabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "2. Öğrenme Alanı: Evimiz Dünya",
        "intro": "Bu öğrenme alanında öğrencilerin yaşadıkları ilin göreceli konum özellikleri, yaşadıkları ilde doğal ve beşerî çevredeki değişimler, yaşadıkları ilde meydana gelebilecek afetlerin etkilerini azaltmaya yönelik yapılması gerekenler ve ülkemize kara sınırı olan komşu devletlerin temel özellikleri ile ilgili bilgi ve beceriler kazanmaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "sosyal_5_2_1",
            "code": "SB.5.2.1",
            "title": "Yaşadığı ilin göreceli konum özelliklerini algılayabilme",
            "description": "2. Öğrenme Alanı: Evimiz Dünya kapsamında Yaşadığı ilin göreceli konum özelliklerini algılayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_5_2_1_1",
                "title": "Tarih & Kültür Gazetesi: Evimiz Dünya",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 5. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Yaşadığı ilin göreceli konum özelliklerini algılayabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_5_2_1_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Yaşadığı ilin göreceli konum özelliklerini algılayabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_5_2_2",
            "code": "SB.5.2.2",
            "title": "Yaşadığı ilde doğal ve beşerî çevredeki değişimi neden ve sonuçlarıyla yorumlayabilme",
            "description": "2. Öğrenme Alanı: Evimiz Dünya kapsamında Yaşadığı ilde doğal ve beşerî çevredeki değişimi neden ve sonuçlarıyla yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_5_2_2_1",
                "title": "Tarih & Kültür Gazetesi: Evimiz Dünya",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 5. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Yaşadığı ilde doğal ve beşerî çevredeki değişimi neden ve sonuçlarıyla yorumlayabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_5_2_2_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Yaşadığı ilde doğal ve beşerî çevredeki değişimi neden ve sonuçlarıyla yorumlayabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_5_2_3",
            "code": "SB.5.2.3",
            "title": "Yaşadığı ilde meydana gelebilecek afetlerin etkilerini azaltmaya yönelik farkındalık etkinliği fikrini eyleme dönüştürebilme",
            "description": "2. Öğrenme Alanı: Evimiz Dünya kapsamında Yaşadığı ilde meydana gelebilecek afetlerin etkilerini azaltmaya yönelik farkındalık etkinliği fikrini eyleme dönüştürebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_5_2_3_1",
                "title": "Tarih & Kültür Gazetesi: Evimiz Dünya",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 5. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Yaşadığı ilde meydana gelebilecek afetlerin etkilerini azaltmaya yönelik farkındalık etkinliği fikrini eyleme dönüştürebilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_5_2_3_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Yaşadığı ilde meydana gelebilecek afetlerin etkilerini azaltmaya yönelik farkındalık etkinliği fikrini eyleme dönüştürebilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_5_2_4",
            "code": "SB.5.2.4",
            "title": "Ülkemize kara sınırı olan komşu devletler hakkında bilgi toplayabilme",
            "description": "2. Öğrenme Alanı: Evimiz Dünya kapsamında Ülkemize kara sınırı olan komşu devletler hakkında bilgi toplayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_5_2_4_1",
                "title": "Tarih & Kültür Gazetesi: Evimiz Dünya",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 5. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Ülkemize kara sınırı olan komşu devletler hakkında bilgi toplayabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_5_2_4_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Ülkemize kara sınırı olan komşu devletler hakkında bilgi toplayabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "3. Öğrenme Alanı: Ortak Mirasımız",
        "intro": "Bu öğrenme alanında öğrencilerin ortak miras ögeleri ve ortak mirasın korunmasının önemi, Anadolu’nun ilk yerleşim yerlerindeki sosyal hayat, Mezopotamya ve Anadolu medeniyetlerinin ortak mirasa katkıları ile ilgili bilgi ve beceriler kazanmaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "sosyal_5_3_1",
            "code": "SB.5.3.1",
            "title": "Yaşadığı ildeki ortak miras ögelerine ilişkin oluşturduğu ürünü paylaşabilme",
            "description": "3. Öğrenme Alanı: Ortak Mirasımız kapsamında Yaşadığı ildeki ortak miras ögelerine ilişkin oluşturduğu ürünü paylaşabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_5_3_1_1",
                "title": "Tarih & Kültür Gazetesi: Ortak Mirasımız",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 5. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Yaşadığı ildeki ortak miras ögelerine ilişkin oluşturduğu ürünü paylaşabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_5_3_1_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Yaşadığı ildeki ortak miras ögelerine ilişkin oluşturduğu ürünü paylaşabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_5_3_2",
            "code": "SB.5.3.2",
            "title": "Anadolu’da ilk yerleşimleri kuran toplumların sosyal hayatlarına yönelik bakış açısı geliştirebilme",
            "description": "3. Öğrenme Alanı: Ortak Mirasımız kapsamında Anadolu’da ilk yerleşimleri kuran toplumların sosyal hayatlarına yönelik bakış açısı geliştirebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_5_3_2_1",
                "title": "Tarih & Kültür Gazetesi: Ortak Mirasımız",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 5. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Anadolu’da ilk yerleşimleri kuran toplumların sosyal hayatlarına yönelik bakış açısı geliştirebilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_5_3_2_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Anadolu’da ilk yerleşimleri kuran toplumların sosyal hayatlarına yönelik bakış açısı geliştirebilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_5_3_3",
            "code": "SB.5.3.3",
            "title": "Mezopotamya ve Anadolu medeniyetlerinin ortak mirasa katkılarını karşılaştırabilme",
            "description": "3. Öğrenme Alanı: Ortak Mirasımız kapsamında Mezopotamya ve Anadolu medeniyetlerinin ortak mirasa katkılarını karşılaştırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_5_3_3_1",
                "title": "Tarih & Kültür Gazetesi: Ortak Mirasımız",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 5. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Mezopotamya ve Anadolu medeniyetlerinin ortak mirasa katkılarını karşılaştırabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_5_3_3_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Mezopotamya ve Anadolu medeniyetlerinin ortak mirasa katkılarını karşılaştırabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "4. Öğrenme Alanı: Yaşayan Demokrasimiz",
        "intro": "Bu öğrenme alanında öğrencilerin demokrasi ve cumhuriyetin temel niteliklerine, demokrasi ve cumhuriyet kavramı arasındaki ilişkiye, etkin bir vatandaşın özelliklerine, temel hak ve sorumlulukların önemine, toplumsal hayatta karşılaşılabilecek sorunların çözümü için başvurulabilecek kurumlara ilişkin bilgi ve beceriler kazanmaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "sosyal_5_4_1",
            "code": "SB.5.4.1",
            "title": "Demokrasi ve cumhuriyet kavramları arasındaki ilişkiyi çözümleyebilme",
            "description": "4. Öğrenme Alanı: Yaşayan Demokrasimiz kapsamında Demokrasi ve cumhuriyet kavramları arasındaki ilişkiyi çözümleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_5_4_1_1",
                "title": "Tarih & Kültür Gazetesi: Yaşayan Demokrasimiz",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 5. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Demokrasi ve cumhuriyet kavramları arasındaki ilişkiyi çözümleyebilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_5_4_1_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Demokrasi ve cumhuriyet kavramları arasındaki ilişkiyi çözümleyebilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_5_4_2",
            "code": "SB.5.4.2",
            "title": "Toplum düzenine etkisi bakımından etkin vatandaş olmanın önemine yönelik çıkarımda bulunabilme",
            "description": "4. Öğrenme Alanı: Yaşayan Demokrasimiz kapsamında Toplum düzenine etkisi bakımından etkin vatandaş olmanın önemine yönelik çıkarımda bulunabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_5_4_2_1",
                "title": "Tarih & Kültür Gazetesi: Yaşayan Demokrasimiz",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 5. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Toplum düzenine etkisi bakımından etkin vatandaş olmanın önemine yönelik çıkarımda bulunabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_5_4_2_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Toplum düzenine etkisi bakımından etkin vatandaş olmanın önemine yönelik çıkarımda bulunabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_5_4_3",
            "code": "SB.5.4.3",
            "title": "Temel insan hak ve sorumluluklarının önemini sorgulayabilme",
            "description": "4. Öğrenme Alanı: Yaşayan Demokrasimiz kapsamında Temel insan hak ve sorumluluklarının önemini sorgulayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_5_4_3_1",
                "title": "Tarih & Kültür Gazetesi: Yaşayan Demokrasimiz",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 5. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Temel insan hak ve sorumluluklarının önemini sorgulayabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_5_4_3_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Temel insan hak ve sorumluluklarının önemini sorgulayabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_5_4_4",
            "code": "SB.5.4.4",
            "title": "Bir ihtiyaç hâlinde veya sorun karşısında başvuru yapılabilecek kurumlar hakkında bilgi toplayabilme",
            "description": "4. Öğrenme Alanı: Yaşayan Demokrasimiz kapsamında Bir ihtiyaç hâlinde veya sorun karşısında başvuru yapılabilecek kurumlar hakkında bilgi toplayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_5_4_4_1",
                "title": "Tarih & Kültür Gazetesi: Yaşayan Demokrasimiz",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 5. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Bir ihtiyaç hâlinde veya sorun karşısında başvuru yapılabilecek kurumlar hakkında bilgi toplayabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_5_4_4_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Bir ihtiyaç hâlinde veya sorun karşısında başvuru yapılabilecek kurumlar hakkında bilgi toplayabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "5. Öğrenme Alanı: Hayatımızdaki Ekonomi",
        "intro": "Bu öğrenme alanında öğrencilerin kaynakları verimli kullanmanın doğa ve insanlar üzerindeki etkilerine, bütçe planlamanın önemine, yaşadığı ildeki ekonomik faaliyetlere ilişkin bilgi ve beceriler kazanmaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "sosyal_5_5_1",
            "code": "SB.5.5.1",
            "title": "Kaynakları verimli kullanmanın doğa ve insanlar üzerindeki etkisini yorumlayabilme",
            "description": "5. Öğrenme Alanı: Hayatımızdaki Ekonomi kapsamında Kaynakları verimli kullanmanın doğa ve insanlar üzerindeki etkisini yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_5_5_1_1",
                "title": "Tarih & Kültür Gazetesi: Hayatımızdaki Ekonomi",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 5. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Kaynakları verimli kullanmanın doğa ve insanlar üzerindeki etkisini yorumlayabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_5_5_1_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Kaynakları verimli kullanmanın doğa ve insanlar üzerindeki etkisini yorumlayabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_5_5_2",
            "code": "SB.5.5.2",
            "title": "İhtiyaç ve isteklerini karşılamak için gerekli bütçe kaynaklarını yönetebilme",
            "description": "5. Öğrenme Alanı: Hayatımızdaki Ekonomi kapsamında İhtiyaç ve isteklerini karşılamak için gerekli bütçe kaynaklarını yönetebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_5_5_2_1",
                "title": "Tarih & Kültür Gazetesi: Hayatımızdaki Ekonomi",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 5. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"İhtiyaç ve isteklerini karşılamak için gerekli bütçe kaynaklarını yönetebilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_5_5_2_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"İhtiyaç ve isteklerini karşılamak için gerekli bütçe kaynaklarını yönetebilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_5_5_3",
            "code": "SB.5.5.3",
            "title": "Yaşadığı ildeki ekonomik faaliyetleri özetleyebilme",
            "description": "5. Öğrenme Alanı: Hayatımızdaki Ekonomi kapsamında Yaşadığı ildeki ekonomik faaliyetleri özetleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_5_5_3_1",
                "title": "Tarih & Kültür Gazetesi: Hayatımızdaki Ekonomi",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 5. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Yaşadığı ildeki ekonomik faaliyetleri özetleyebilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_5_5_3_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Yaşadığı ildeki ekonomik faaliyetleri özetleyebilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "6. Öğrenme Alanı: Teknoloji Ve Sosyal Bilimler",
        "intro": "Bu öğrenme alanında öğrencilere teknolojik ürünlerin bilinçli kullanımının önemi ile buluşlar ve teknolojik ürünlerin toplum hayatına etkilerine ilişkin bilgi ve becerilerin kazandırılması amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "sosyal_5_6_1",
            "code": "SB.5.6.1",
            "title": "Teknolojik gelişmelerin toplum hayatına etkilerini tartışabilme",
            "description": "6. Öğrenme Alanı: Teknoloji Ve Sosyal Bilimler kapsamında Teknolojik gelişmelerin toplum hayatına etkilerini tartışabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_5_6_1_1",
                "title": "Tarih & Kültür Gazetesi: Teknoloji Ve Sosyal Bilimler",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 5. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Teknolojik gelişmelerin toplum hayatına etkilerini tartışabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_5_6_1_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Teknolojik gelişmelerin toplum hayatına etkilerini tartışabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_5_6_2",
            "code": "SB.5.6.2",
            "title": "Teknolojik ürünlerin bilinçli kullanımının önemine ilişkin oluşturduğu ürünü paylaşabilme&nbsp;",
            "description": "6. Öğrenme Alanı: Teknoloji Ve Sosyal Bilimler kapsamında Teknolojik ürünlerin bilinçli kullanımının önemine ilişkin oluşturduğu ürünü paylaşabilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_5_6_2_1",
                "title": "Tarih & Kültür Gazetesi: Teknoloji Ve Sosyal Bilimler",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 5. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Teknolojik ürünlerin bilinçli kullanımının önemine ilişkin oluşturduğu ürünü paylaşabilme&nbsp;\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_5_6_2_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Teknolojik ürünlerin bilinçli kullanımının önemine ilişkin oluşturduğu ürünü paylaşabilme&nbsp;\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          }
        ]
      }
    ],
    "6": [
      {
        "unit": "2. Öğrenme Alanı: Evimiz Dünya",
        "intro": "Bu öğrenme alanında öğrencilerin ülkemizin, kıtaların ve okyanusların konum özellikleri, doğal ve beşerî çevre özellikleri arasındaki ilişkileri ve ülkemizin Türk dünyasıyla kültürel iş birlikleri ile ilgili bilgi ve beceriler kazanmaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "sosyal_6_2_1",
            "code": "SB.6.2.1",
            "title": "Ülkemizin, kıtaların ve okyanusların konum özelliklerini algılayabilme",
            "description": "2. Öğrenme Alanı: Evimiz Dünya kapsamında Ülkemizin, kıtaların ve okyanusların konum özelliklerini algılayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_6_2_1_1",
                "title": "Tarih & Kültür Gazetesi: Evimiz Dünya",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 6. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Ülkemizin, kıtaların ve okyanusların konum özelliklerini algılayabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_6_2_1_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Ülkemizin, kıtaların ve okyanusların konum özelliklerini algılayabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_6_2_2",
            "code": "SB.6.2.2",
            "title": "Ülkemizin doğal ve beşerî çevre özellikleri arasındaki ilişkiyi çözümleyebilme &nbsp;a) Ülkemizdeki doğal ve beşerî çevre özelliklerini belirler. &nbsp;b) Ülkemizdeki doğal ve beşerî çevre özellikleri arasındaki ilişkiyi belirler. &nbsp;",
            "description": "2. Öğrenme Alanı: Evimiz Dünya kapsamında Ülkemizin doğal ve beşerî çevre özellikleri arasındaki ilişkiyi çözümleyebilme &nbsp;a) Ülkemizdeki doğal ve beşerî çevre özelliklerini belirler. &nbsp;b) Ülkemizdeki doğal ve beşerî çevre özellikleri arasındaki ilişkiyi belirler. &nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_6_2_2_1",
                "title": "Tarih & Kültür Gazetesi: Evimiz Dünya",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 6. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Ülkemizin doğal ve beşerî çevre özellikleri arasındaki ilişkiyi çözümleyebilme &nbsp;a) Ülkemizdeki doğal ve beşerî çevre özelliklerini belirler. &nbsp;b) Ülkemizdeki doğal ve beşerî çevre özellikleri arasındaki ilişkiyi belirler. &nbsp;\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_6_2_2_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Ülkemizin doğal ve beşerî çevre özellikleri arasındaki ilişkiyi çözümleyebilme &nbsp;a) Ülkemizdeki doğal ve beşerî çevre özelliklerini belirler. &nbsp;b) Ülkemizdeki doğal ve beşerî çevre özellikleri arasındaki ilişkiyi belirler. &nbsp;\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_6_2_3",
            "code": "SB.6.2.3",
            "title": "Ülkemizin Türk dünyasıyla kültürel iş birliklerini yorumlayabilme",
            "description": "2. Öğrenme Alanı: Evimiz Dünya kapsamında Ülkemizin Türk dünyasıyla kültürel iş birliklerini yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_6_2_3_1",
                "title": "Tarih & Kültür Gazetesi: Evimiz Dünya",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 6. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Ülkemizin Türk dünyasıyla kültürel iş birliklerini yorumlayabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_6_2_3_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Ülkemizin Türk dünyasıyla kültürel iş birliklerini yorumlayabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "3. Öğrenme Alanı: Ortak Mirasımız",
        "intro": "Bu öğrenme alanında öğrencilerin Türkistan coğrafyasında kurulan ilk Türk devletlerinin medeniyetimize katkıları, VII-XIII. yüzyıllar arasında İslam medeniyetinin eğitim, bilim, hukuk, kültür, sanat ve mimari alanlarında insanlığın ortak mirasına katkıları, İslamiyet’in kabulüyle Türk sosyal ve kültürel hayatında yaşanan değişimler, Anadolu’nun Türkleşmesi ve İslamlaşması sürecinde meydana gelen siyasi mücadeleler ile ilgili bilgi ve beceriler kazanmaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "sosyal_6_3_1",
            "code": "SB.6.3.1",
            "title": "Türkistan’da kurulan ilk Türk devletlerinin medeniyetimize katkılarını sorgulayabilme",
            "description": "3. Öğrenme Alanı: Ortak Mirasımız kapsamında Türkistan’da kurulan ilk Türk devletlerinin medeniyetimize katkılarını sorgulayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_6_3_1_1",
                "title": "Tarih & Kültür Gazetesi: Ortak Mirasımız",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 6. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Türkistan’da kurulan ilk Türk devletlerinin medeniyetimize katkılarını sorgulayabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_6_3_1_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Türkistan’da kurulan ilk Türk devletlerinin medeniyetimize katkılarını sorgulayabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_6_3_2",
            "code": "SB.6.3.2",
            "title": "VII-XIII. yüzyıllar arasında İslam medeniyetinin eğitim, bilim, hukuk, kültür, sanat ve mimari alanlarında insanlığın ortak mirasına katkılarına dair akıl yürütebilme",
            "description": "3. Öğrenme Alanı: Ortak Mirasımız kapsamında VII-XIII. yüzyıllar arasında İslam medeniyetinin eğitim, bilim, hukuk, kültür, sanat ve mimari alanlarında insanlığın ortak mirasına katkılarına dair akıl yürütebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_6_3_2_1",
                "title": "Tarih & Kültür Gazetesi: Ortak Mirasımız",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 6. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"VII-XIII. yüzyıllar arasında İslam medeniyetinin eğitim, bilim, hukuk, kültür, sanat ve mimari alanlarında insanlığın ortak mirasına katkılarına dair akıl yürütebilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_6_3_2_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"VII-XIII. yüzyıllar arasında İslam medeniyetinin eğitim, bilim, hukuk, kültür, sanat ve mimari alanlarında insanlığın ortak mirasına katkılarına dair akıl yürütebilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_6_3_3",
            "code": "SB.6.3.3",
            "title": "İslamiyet’in kabulüyle Türklerin sosyal ve kültürel hayatlarında meydana gelen değişime tarihsel bağlam oluşturabilme",
            "description": "3. Öğrenme Alanı: Ortak Mirasımız kapsamında İslamiyet’in kabulüyle Türklerin sosyal ve kültürel hayatlarında meydana gelen değişime tarihsel bağlam oluşturabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_6_3_3_1",
                "title": "Tarih & Kültür Gazetesi: Ortak Mirasımız",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 6. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"İslamiyet’in kabulüyle Türklerin sosyal ve kültürel hayatlarında meydana gelen değişime tarihsel bağlam oluşturabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_6_3_3_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"İslamiyet’in kabulüyle Türklerin sosyal ve kültürel hayatlarında meydana gelen değişime tarihsel bağlam oluşturabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_6_3_4",
            "code": "SB.6.3.4",
            "title": "XI-XIII. yüzyıllar arasında meydana gelen siyasi faaliyetler ve askerî mücadelelerin Anadolu’nun Türkleşmesi ve İslamlaşmasına etkisini özetleyebilme",
            "description": "3. Öğrenme Alanı: Ortak Mirasımız kapsamında XI-XIII. yüzyıllar arasında meydana gelen siyasi faaliyetler ve askerî mücadelelerin Anadolu’nun Türkleşmesi ve İslamlaşmasına etkisini özetleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_6_3_4_1",
                "title": "Tarih & Kültür Gazetesi: Ortak Mirasımız",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 6. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"XI-XIII. yüzyıllar arasında meydana gelen siyasi faaliyetler ve askerî mücadelelerin Anadolu’nun Türkleşmesi ve İslamlaşmasına etkisini özetleyebilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_6_3_4_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"XI-XIII. yüzyıllar arasında meydana gelen siyasi faaliyetler ve askerî mücadelelerin Anadolu’nun Türkleşmesi ve İslamlaşmasına etkisini özetleyebilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "4. Öğrenme Alanı: Yaşayan Demokrasimiz",
        "intro": "Bu öğrenme alanında öğrencilerin; bireylerin yönetimin karar alma sürecine etkisi, toplumsal hayattaki düzenin sürdürülmesinde hakların ve sorumlulukların önemi, dijitalleşme ve teknolojik gelişmelerin vatandaşlık haklarının kullanımına etkileri ile ilgili bilgi ve beceri kazanmaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "sosyal_6_4_1",
            "code": "SB.6.4.1",
            "title": "Yönetimin karar alma sürecini etkileyen unsurları çözümleyebilme",
            "description": "4. Öğrenme Alanı: Yaşayan Demokrasimiz kapsamında Yönetimin karar alma sürecini etkileyen unsurları çözümleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_6_4_1_1",
                "title": "Tarih & Kültür Gazetesi: Yaşayan Demokrasimiz",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 6. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Yönetimin karar alma sürecini etkileyen unsurları çözümleyebilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_6_4_1_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Yönetimin karar alma sürecini etkileyen unsurları çözümleyebilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_6_4_2",
            "code": "SB.6.4.2",
            "title": "Toplumsal düzenin sürdürülmesinde temel hak ve sorumlulukların önemini yorumlayabilme",
            "description": "4. Öğrenme Alanı: Yaşayan Demokrasimiz kapsamında Toplumsal düzenin sürdürülmesinde temel hak ve sorumlulukların önemini yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_6_4_2_1",
                "title": "Tarih & Kültür Gazetesi: Yaşayan Demokrasimiz",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 6. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Toplumsal düzenin sürdürülmesinde temel hak ve sorumlulukların önemini yorumlayabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_6_4_2_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Toplumsal düzenin sürdürülmesinde temel hak ve sorumlulukların önemini yorumlayabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_6_4_3",
            "code": "SB.6.4.3",
            "title": "Vatandaşlık haklarının kullanımında dijitalleşme ve teknolojik gelişmelerin etkilerini sorgulayabilme",
            "description": "4. Öğrenme Alanı: Yaşayan Demokrasimiz kapsamında Vatandaşlık haklarının kullanımında dijitalleşme ve teknolojik gelişmelerin etkilerini sorgulayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_6_4_3_1",
                "title": "Tarih & Kültür Gazetesi: Yaşayan Demokrasimiz",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 6. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Vatandaşlık haklarının kullanımında dijitalleşme ve teknolojik gelişmelerin etkilerini sorgulayabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_6_4_3_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Vatandaşlık haklarının kullanımında dijitalleşme ve teknolojik gelişmelerin etkilerini sorgulayabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "5. Öğrenme Alanı: Hayatımızdaki Ekonomi",
        "intro": "Bu öğrenme alanında öğrencilerin ülkemizin kaynakları ile ekonomik faaliyetler arasındaki ilişkiyi çözümleyebilme, ekonomik faaliyetler ile meslekler arasındaki ilişkiye yönelik çıkarımda bulunabilme, tasarlanan bir ürünün yatırım ve pazarlama sürecine ilişkin proje hazırlayabilmelerine yönelik bilgi ve beceriler kazanmaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "sosyal_6_5_1",
            "code": "SB.6.5.1",
            "title": "Ülkemizin kaynakları ile ekonomik faaliyetler arasındaki ilişkiyi çözümleyebilme",
            "description": "5. Öğrenme Alanı: Hayatımızdaki Ekonomi kapsamında Ülkemizin kaynakları ile ekonomik faaliyetler arasındaki ilişkiyi çözümleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_6_5_1_1",
                "title": "Tarih & Kültür Gazetesi: Hayatımızdaki Ekonomi",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 6. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Ülkemizin kaynakları ile ekonomik faaliyetler arasındaki ilişkiyi çözümleyebilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_6_5_1_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Ülkemizin kaynakları ile ekonomik faaliyetler arasındaki ilişkiyi çözümleyebilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_6_5_2",
            "code": "SB.6.5.2",
            "title": "Ekonomik faaliyetler ve meslekler arasındaki ilişki hakkında çıkarımda bulunabilme",
            "description": "5. Öğrenme Alanı: Hayatımızdaki Ekonomi kapsamında Ekonomik faaliyetler ve meslekler arasındaki ilişki hakkında çıkarımda bulunabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_6_5_2_1",
                "title": "Tarih & Kültür Gazetesi: Hayatımızdaki Ekonomi",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 6. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Ekonomik faaliyetler ve meslekler arasındaki ilişki hakkında çıkarımda bulunabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_6_5_2_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Ekonomik faaliyetler ve meslekler arasındaki ilişki hakkında çıkarımda bulunabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_6_5_3",
            "code": "SB.6.5.3",
            "title": "Tasarladığı bir ürün için yatırım ve pazarlama proje önerisi hazırlayabilme",
            "description": "5. Öğrenme Alanı: Hayatımızdaki Ekonomi kapsamında Tasarladığı bir ürün için yatırım ve pazarlama proje önerisi hazırlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_6_5_3_1",
                "title": "Tarih & Kültür Gazetesi: Hayatımızdaki Ekonomi",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 6. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Tasarladığı bir ürün için yatırım ve pazarlama proje önerisi hazırlayabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_6_5_3_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Tasarladığı bir ürün için yatırım ve pazarlama proje önerisi hazırlayabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "6. Öğrenme Alanı: Teknoloji Ve Sosyal Bilimler",
        "intro": "Bu öğrenme alanında öğrencilerin ulaşım ve iletişim teknolojilerindeki gelişmelerin kültürel etkileşimdeki rolü ile fikrî mülkiyet hakları ve bu haklara riayetin önemi konularına yönelik bilgi ve beceriler kazanmaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "sosyal_6_6_1",
            "code": "SB.6.6.1",
            "title": "Ulaşım ve iletişim teknolojilerindeki gelişmelerin kültürel etkileşimdeki rolünü&nbsp;yapılandırabilme",
            "description": "6. Öğrenme Alanı: Teknoloji Ve Sosyal Bilimler kapsamında Ulaşım ve iletişim teknolojilerindeki gelişmelerin kültürel etkileşimdeki rolünü&nbsp;yapılandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_6_6_1_1",
                "title": "Tarih & Kültür Gazetesi: Teknoloji Ve Sosyal Bilimler",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 6. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Ulaşım ve iletişim teknolojilerindeki gelişmelerin kültürel etkileşimdeki rolünü&nbsp;yapılandırabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_6_6_1_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Ulaşım ve iletişim teknolojilerindeki gelişmelerin kültürel etkileşimdeki rolünü&nbsp;yapılandırabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_6_6_2",
            "code": "SB.6.6.2",
            "title": "Bir ürün veya fikrin telif ve patent haklarıyla ilgili bilgi toplayabilme",
            "description": "6. Öğrenme Alanı: Teknoloji Ve Sosyal Bilimler kapsamında Bir ürün veya fikrin telif ve patent haklarıyla ilgili bilgi toplayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_6_6_2_1",
                "title": "Tarih & Kültür Gazetesi: Teknoloji Ve Sosyal Bilimler",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 6. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Bir ürün veya fikrin telif ve patent haklarıyla ilgili bilgi toplayabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_6_6_2_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Bir ürün veya fikrin telif ve patent haklarıyla ilgili bilgi toplayabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          }
        ]
      }
    ],
    "7": [
      {
        "unit": "1. Öğrenme Alanı: Birlikte Yaşamak",
        "intro": "Bu öğrenme alanında öğrencilerin dâhil oldukları gruplarda etkili iletişimin önemine, özel gereksinimli bireylere fırsat eşitliği sunmak amacıyla yapılabilecek faaliyetlere ve Türk toplumunun millî meseleler karşısında göstermiş olduğu tutum ve davranışlarına ilişkin beceriler kazanmaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "sosyal_7_1_1",
            "code": "SB.7.1.1",
            "title": "Dâhil olduğu gruplarda ve sosyal hayatta etkili iletişimin önemini sorgulayabilme",
            "description": "1. Öğrenme Alanı: Birlikte Yaşamak kapsamında Dâhil olduğu gruplarda ve sosyal hayatta etkili iletişimin önemini sorgulayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_7_1_1_1",
                "title": "Tarih & Kültür Gazetesi: Birlikte Yaşamak",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 7. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Dâhil olduğu gruplarda ve sosyal hayatta etkili iletişimin önemini sorgulayabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_7_1_1_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Dâhil olduğu gruplarda ve sosyal hayatta etkili iletişimin önemini sorgulayabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_7_1_2",
            "code": "SB.7.1.2",
            "title": "Özel gereksinimli bireyler için fırsat eşitliğini sürdürmeye yönelik fikir üretebilme &nbsp;",
            "description": "1. Öğrenme Alanı: Birlikte Yaşamak kapsamında Özel gereksinimli bireyler için fırsat eşitliğini sürdürmeye yönelik fikir üretebilme &nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_7_1_2_1",
                "title": "Tarih & Kültür Gazetesi: Birlikte Yaşamak",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 7. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Özel gereksinimli bireyler için fırsat eşitliğini sürdürmeye yönelik fikir üretebilme &nbsp;\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_7_1_2_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Özel gereksinimli bireyler için fırsat eşitliğini sürdürmeye yönelik fikir üretebilme &nbsp;\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_7_1_3",
            "code": "SB.7.1.3",
            "title": "Türk toplumunun millî meseleler karşısında &nbsp;gösterdiği tutum ve davranışlara&nbsp; ilişkin çıkarım yapabilme &nbsp;",
            "description": "1. Öğrenme Alanı: Birlikte Yaşamak kapsamında Türk toplumunun millî meseleler karşısında &nbsp;gösterdiği tutum ve davranışlara&nbsp; ilişkin çıkarım yapabilme &nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_7_1_3_1",
                "title": "Tarih & Kültür Gazetesi: Birlikte Yaşamak",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 7. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Türk toplumunun millî meseleler karşısında &nbsp;gösterdiği tutum ve davranışlara&nbsp; ilişkin çıkarım yapabilme &nbsp;\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_7_1_3_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Türk toplumunun millî meseleler karşısında &nbsp;gösterdiği tutum ve davranışlara&nbsp; ilişkin çıkarım yapabilme &nbsp;\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "2. Öğrenme Alanı: Evimiz Dünya",
        "intro": "Bu öğrenme alanında öğrencilerin küreselleşmenin insan ve toplum hayatında meydana getirdiği değişimi, bölgesel ve küresel sorunların çözümünde ülkemizin rolünü girişimci ve insani dış politika ekseninde ifade edebilmelerine yönelik bilgi ve becerileri kazanmaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "sosyal_7_2_1",
            "code": "SB.7.2.2",
            "title": "Bölgesel ve küresel sorunların çözümünde ülkemizin rolünü özetleyebilme",
            "description": "2. Öğrenme Alanı: Evimiz Dünya kapsamında Bölgesel ve küresel sorunların çözümünde ülkemizin rolünü özetleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_7_2_2_1",
                "title": "Tarih & Kültür Gazetesi: Evimiz Dünya",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 7. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Bölgesel ve küresel sorunların çözümünde ülkemizin rolünü özetleyebilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_7_2_2_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Bölgesel ve küresel sorunların çözümünde ülkemizin rolünü özetleyebilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "3. Öğrenme Alanı: Ortak Mirasımız",
        "intro": "Bu öğrenme alanında öğrencilerin Osmanlı Devleti’nin bir siyasi güç olarak ortaya çıkışından cihan devleti hâline gelmesinde etkili olan politikalar, Avrupa merkezli gelişmeler sonucu değişen dünya dengeleri karşısında Osmanlı Devleti’nin uygulamaya koyduğu yenilikler ve Osmanlı kültür ve medeniyetini oluşturan çeşitli unsurlara ilişkin bilgi ve beceriler kazanmaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "sosyal_7_3_1",
            "code": "SB.7.3.1",
            "title": "nbsp;Osmanlı Devleti’nin cihan devleti hâline gelmesini sağlayan politikaları sorgulayabilme&nbsp;",
            "description": "3. Öğrenme Alanı: Ortak Mirasımız kapsamında nbsp;Osmanlı Devleti’nin cihan devleti hâline gelmesini sağlayan politikaları sorgulayabilme&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_7_3_1_1",
                "title": "Tarih & Kültür Gazetesi: Ortak Mirasımız",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 7. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"nbsp;Osmanlı Devleti’nin cihan devleti hâline gelmesini sağlayan politikaları sorgulayabilme&nbsp;\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_7_3_1_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"nbsp;Osmanlı Devleti’nin cihan devleti hâline gelmesini sağlayan politikaları sorgulayabilme&nbsp;\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_7_3_2",
            "code": "SB.7.3.2",
            "title": "Değişen dünya dengeleri karşısında Osmanlı Devleti’nin uyguladığı yenilikleri&nbsp; neden ve sonuçlarıyla yorumlayabilme &nbsp;",
            "description": "3. Öğrenme Alanı: Ortak Mirasımız kapsamında Değişen dünya dengeleri karşısında Osmanlı Devleti’nin uyguladığı yenilikleri&nbsp; neden ve sonuçlarıyla yorumlayabilme &nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_7_3_2_1",
                "title": "Tarih & Kültür Gazetesi: Ortak Mirasımız",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 7. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Değişen dünya dengeleri karşısında Osmanlı Devleti’nin uyguladığı yenilikleri&nbsp; neden ve sonuçlarıyla yorumlayabilme &nbsp;\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_7_3_2_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Değişen dünya dengeleri karşısında Osmanlı Devleti’nin uyguladığı yenilikleri&nbsp; neden ve sonuçlarıyla yorumlayabilme &nbsp;\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_7_3_3",
            "code": "SB.7.3.3",
            "title": "Osmanlı kültür ve medeniyet unsurlarına ilişkin oluşturduğu ürünü paylaşabilme &nbsp;",
            "description": "3. Öğrenme Alanı: Ortak Mirasımız kapsamında Osmanlı kültür ve medeniyet unsurlarına ilişkin oluşturduğu ürünü paylaşabilme &nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_7_3_3_1",
                "title": "Tarih & Kültür Gazetesi: Ortak Mirasımız",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 7. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Osmanlı kültür ve medeniyet unsurlarına ilişkin oluşturduğu ürünü paylaşabilme &nbsp;\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_7_3_3_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Osmanlı kültür ve medeniyet unsurlarına ilişkin oluşturduğu ürünü paylaşabilme &nbsp;\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "4. Öğrenme Alanı: Yaşayan Demokrasimiz",
        "intro": "Bu öğrenme alanında öğrencilerin Türkiye Cumhuriyeti’nin temel niteliklerini özetleyebilmeleri, Türkiye Cumhuriyeti Devleti’nin yönetim yapısını çözümleyebilmeleri, ülkemizde demokrasinin geçmişten günümüze gelişimini demokrasinin temel ilkeleri açısından yorumlayabilmeleri, demokrasinin uygulama sürecinde karşılaşılan sorunları özetleyebilmelerine yönelik bilgi ve beceriler kazanmaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "sosyal_7_4_1",
            "code": "SB.7.4.1",
            "title": "Türkiye Cumhuriyeti’nin temel niteliklerini özetleyebilme",
            "description": "4. Öğrenme Alanı: Yaşayan Demokrasimiz kapsamında Türkiye Cumhuriyeti’nin temel niteliklerini özetleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_7_4_1_1",
                "title": "Tarih & Kültür Gazetesi: Yaşayan Demokrasimiz",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 7. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Türkiye Cumhuriyeti’nin temel niteliklerini özetleyebilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_7_4_1_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Türkiye Cumhuriyeti’nin temel niteliklerini özetleyebilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_7_4_2",
            "code": "SB.7.4.2",
            "title": "Türkiye Cumhuriyeti Devleti’nin yönetim yapısını çözümleyebilme",
            "description": "4. Öğrenme Alanı: Yaşayan Demokrasimiz kapsamında Türkiye Cumhuriyeti Devleti’nin yönetim yapısını çözümleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_7_4_2_1",
                "title": "Tarih & Kültür Gazetesi: Yaşayan Demokrasimiz",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 7. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Türkiye Cumhuriyeti Devleti’nin yönetim yapısını çözümleyebilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_7_4_2_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Türkiye Cumhuriyeti Devleti’nin yönetim yapısını çözümleyebilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_7_4_3",
            "code": "SB.7.4.3",
            "title": "Ülkemizdeki demokrasinin gelişimini, demokrasinin temel ilkeleri açısından yorumlayabilme",
            "description": "4. Öğrenme Alanı: Yaşayan Demokrasimiz kapsamında Ülkemizdeki demokrasinin gelişimini, demokrasinin temel ilkeleri açısından yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_7_4_3_1",
                "title": "Tarih & Kültür Gazetesi: Yaşayan Demokrasimiz",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 7. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Ülkemizdeki demokrasinin gelişimini, demokrasinin temel ilkeleri açısından yorumlayabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_7_4_3_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Ülkemizdeki demokrasinin gelişimini, demokrasinin temel ilkeleri açısından yorumlayabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_7_4_4",
            "code": "SB.7.4.4",
            "title": "Demokrasinin uygulama sürecinde karşılaşılan sorunları özetleyebilme",
            "description": "4. Öğrenme Alanı: Yaşayan Demokrasimiz kapsamında Demokrasinin uygulama sürecinde karşılaşılan sorunları özetleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_7_4_4_1",
                "title": "Tarih & Kültür Gazetesi: Yaşayan Demokrasimiz",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 7. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Demokrasinin uygulama sürecinde karşılaşılan sorunları özetleyebilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_7_4_4_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Demokrasinin uygulama sürecinde karşılaşılan sorunları özetleyebilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "5. Öğrenme Alanı: Hayatımızdaki Ekonomi",
        "intro": "Bu öğrenme alanında öğrencilerin millî kalkınma hamlelerine, ekonomik gelişmişlik ile üretim, dağıtım ve tüketim arasındaki döngüye ilişkin bilgi ve beceri kazanmaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "sosyal_7_5_1",
            "code": "SB.7.5.1",
            "title": "Millî kalkınma hamlelerini neden ve sonuçlarıyla yorumlayabilme",
            "description": "5. Öğrenme Alanı: Hayatımızdaki Ekonomi kapsamında Millî kalkınma hamlelerini neden ve sonuçlarıyla yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_7_5_1_1",
                "title": "Tarih & Kültür Gazetesi: Hayatımızdaki Ekonomi",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 7. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Millî kalkınma hamlelerini neden ve sonuçlarıyla yorumlayabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_7_5_1_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Millî kalkınma hamlelerini neden ve sonuçlarıyla yorumlayabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_7_5_2",
            "code": "SB.7.5.2",
            "title": "Ekonomik gelişmişlik ile üretim, dağıtım ve tüketim döngüsü arasındaki ilişkiyi&nbsp;çözümleyebilme",
            "description": "5. Öğrenme Alanı: Hayatımızdaki Ekonomi kapsamında Ekonomik gelişmişlik ile üretim, dağıtım ve tüketim döngüsü arasındaki ilişkiyi&nbsp;çözümleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_7_5_2_1",
                "title": "Tarih & Kültür Gazetesi: Hayatımızdaki Ekonomi",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 7. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Ekonomik gelişmişlik ile üretim, dağıtım ve tüketim döngüsü arasındaki ilişkiyi&nbsp;çözümleyebilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_7_5_2_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Ekonomik gelişmişlik ile üretim, dağıtım ve tüketim döngüsü arasındaki ilişkiyi&nbsp;çözümleyebilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "6. Öğrenme Alanı: Teknoloji Ve Sosyal Bilimler",
        "intro": "Bu öğrenme alanında öğrencilerin bilimsel ve teknolojik gelişmelerin günümüz ve gelecekte toplumsal hayata etkilerine, sosyal bilimlerin çalışma alanlarına ve toplumsal hayatta karşılaşılabilecek problemlere çözüm üretmeye ilişkin bilgi ve becerilerinin geliştirilmesi amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "sosyal_7_6_1",
            "code": "SB.7.6.1",
            "title": "Bilimsel ve teknolojik gelişmelerin gelecekteki toplum hayatına etkilerine ilişkin&nbsp; öngörüde bulunabilme",
            "description": "6. Öğrenme Alanı: Teknoloji Ve Sosyal Bilimler kapsamında Bilimsel ve teknolojik gelişmelerin gelecekteki toplum hayatına etkilerine ilişkin&nbsp; öngörüde bulunabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_7_6_1_1",
                "title": "Tarih & Kültür Gazetesi: Teknoloji Ve Sosyal Bilimler",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 7. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Bilimsel ve teknolojik gelişmelerin gelecekteki toplum hayatına etkilerine ilişkin&nbsp; öngörüde bulunabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_7_6_1_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Bilimsel ve teknolojik gelişmelerin gelecekteki toplum hayatına etkilerine ilişkin&nbsp; öngörüde bulunabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_7_6_2",
            "code": "SB.7.6.2",
            "title": "Örnek metinler üzerinden sosyal bilimlerin çalışma alanlarına dair genelleme&nbsp; yapabilme &nbsp;",
            "description": "6. Öğrenme Alanı: Teknoloji Ve Sosyal Bilimler kapsamında Örnek metinler üzerinden sosyal bilimlerin çalışma alanlarına dair genelleme&nbsp; yapabilme &nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_7_6_2_1",
                "title": "Tarih & Kültür Gazetesi: Teknoloji Ve Sosyal Bilimler",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 7. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Örnek metinler üzerinden sosyal bilimlerin çalışma alanlarına dair genelleme&nbsp; yapabilme &nbsp;\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_7_6_2_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Örnek metinler üzerinden sosyal bilimlerin çalışma alanlarına dair genelleme&nbsp; yapabilme &nbsp;\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_7_6_3",
            "code": "SB.7.6.3",
            "title": "Toplumsal hayatta karşılaşabileceği bir probleme yönelik bilimsel sorgulama&nbsp; yapabilme",
            "description": "6. Öğrenme Alanı: Teknoloji Ve Sosyal Bilimler kapsamında Toplumsal hayatta karşılaşabileceği bir probleme yönelik bilimsel sorgulama&nbsp; yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_sb_7_6_3_1",
                "title": "Tarih & Kültür Gazetesi: Teknoloji Ve Sosyal Bilimler",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 7. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Toplumsal hayatta karşılaşabileceği bir probleme yönelik bilimsel sorgulama&nbsp; yapabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_sb_7_6_3_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Toplumsal hayatta karşılaşabileceği bir probleme yönelik bilimsel sorgulama&nbsp; yapabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          }
        ]
      }
    ],
    "8": [
      {
        "unit": "1. Ünite: Bir Kahraman Doğuyor (Mustafa Kemal’in Hayatı)",
        "outcomes": [
          {
            "id": "sosyal_8_1_1",
            "code": "İNK.8.1.1",
            "title": "Mustafa Kemal’in çocukluk ve öğrenim hayatının kişilik gelişimine etkisini analiz edebilme",
            "description": "Selanik’in sosyal ve kültürel ortamını ve Mustafa Kemal’in fikir hayatını kavrar.",
            "templates": [
              {
                "id": "tmpl_i_nk_8_1_1_1",
                "title": "Tarih & Kültür Gazetesi: Bir Kahraman Doğuyor (Mustafa Kemal’in Hayatı)",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 8. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Mustafa Kemal’in çocukluk ve öğrenim hayatının kişilik gelişimine etkisini analiz edebilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_i_nk_8_1_1_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Mustafa Kemal’in çocukluk ve öğrenim hayatının kişilik gelişimine etkisini analiz edebilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_8_1_2",
            "code": "İNK.8.1.2",
            "title": "Mustafa Kemal’in askerlik hayatındaki ilk başarılarını değerlendirebilme",
            "description": "Trablusgarp, Balkan Savaşları ve Çanakkale Zaferi’ndeki liderlik rollerini inceler.",
            "templates": [
              {
                "id": "tmpl_i_nk_8_1_2_1",
                "title": "Tarih & Kültür Gazetesi: Bir Kahraman Doğuyor (Mustafa Kemal’in Hayatı)",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 8. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Mustafa Kemal’in askerlik hayatındaki ilk başarılarını değerlendirebilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_i_nk_8_1_2_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Mustafa Kemal’in askerlik hayatındaki ilk başarılarını değerlendirebilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          }
        ]
      },
      {
        "unit": "2. Ünite: Millî Mücadele ve Bağımsızlık Yolu",
        "outcomes": [
          {
            "id": "sosyal_8_2_1",
            "code": "İNK.8.2.1",
            "title": "Mondros Ateşkes Antlaşması ve Kuva-yı Millîye hareketini değerlendirebilme",
            "description": "Genelgeler, kongreler ve TBMM’nin açılış sürecindeki millî iradeyi analiz eder.",
            "templates": [
              {
                "id": "tmpl_i_nk_8_2_1_1",
                "title": "Tarih & Kültür Gazetesi: Millî Mücadele ve Bağımsızlık Yolu",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 8. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Mondros Ateşkes Antlaşması ve Kuva-yı Millîye hareketini değerlendirebilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_i_nk_8_2_1_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Mondros Ateşkes Antlaşması ve Kuva-yı Millîye hareketini değerlendirebilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          },
          {
            "id": "sosyal_8_2_2",
            "code": "İNK.8.2.2",
            "title": "Kurtuluş Savaşı cephelerindeki kahramanlıkları ve antlaşmaları yorumlayabilme",
            "description": "Doğu, Güney ve Batı cephesi muharebeleri ile Lozan Barış Antlaşması’nı kavrar.",
            "templates": [
              {
                "id": "tmpl_i_nk_8_2_2_1",
                "title": "Tarih & Kültür Gazetesi: Millî Mücadele ve Bağımsızlık Yolu",
                "projectType": "newspaper",
                "description": "Dönemin olaylarını, toplumsal değerlerini ve vatandaşlık bilincini ele alan manşet haberi ve röportaj hazırla.",
                "aiPrompt": "Sen 8. sınıf Sosyal Bilgiler Maarif Modeli uzmanısın. Öğrenciye \"Kurtuluş Savaşı cephelerindeki kahramanlıkları ve antlaşmaları yorumlayabilme\" çıktısıyla ilgili tarihsel empati ve eleştirel düşünme soruları sor."
              },
              {
                "id": "tmpl_i_nk_8_2_2_2",
                "title": "Kâşifin Dijital Gezi & Miras Rehberi",
                "projectType": "travel_guide",
                "description": "Coğrafi, kültürel veya demokratik mirasımızı anlatan seyyah gezi rehberi ve tanıtım broşürü tasarla.",
                "aiPrompt": "Öğrencinin \"Kurtuluş Savaşı cephelerindeki kahramanlıkları ve antlaşmaları yorumlayabilme\" konusundaki kültürel ve mekânsal özellikleri keşfederek zengin bir gezi rehberi oluşturmasını sağla."
              }
            ]
          }
        ]
      }
    ]
  },
  "ingilizce": {
    "5": [
      {
        "unit": "Classroom Life",
        "intro": "This theme is centred on the concept of “classroom life” and covers the sub-themes of “classroom rules and language; school subjects; timetables; classroom objects; days of the week; time”. These components (sub-themes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_5_1_1",
            "code": "ENG.5.2.L1",
            "title": "Students can get ready for the listening/watching-comprehension process for the current content on “classroom life with classroom rules and language; school subjects; timetables; classroom objects; days of the week; time” carefully.",
            "description": "Classroom Life kapsamında Students can get ready for the listening/watching-comprehension process for the current content on “classroom life with classroom rules and language; school subjects; timetables; classroom objects; days of the week; time” carefully. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_2_l1_1",
                "title": "English Teen Explorer Magazine: Classroom Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the listening/watc...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the listening/watching-comprehension process for the current content on “classroom life with classroom rules and language; school subjects; timetables; classroom objects; days of the week; time” carefully.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_2_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_5_1_2",
            "code": "ENG.5.2.R1",
            "title": "Students can get ready for the reading-comprehension process about the current content on “classroom life with classroom rules and language; school subjects; timetables; classroom objects; days of the week; time”.",
            "description": "Classroom Life kapsamında Students can get ready for the reading-comprehension process about the current content on “classroom life with classroom rules and language; school subjects; timetables; classroom objects; days of the week; time”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_2_r1_1",
                "title": "English Teen Explorer Magazine: Classroom Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the reading-compre...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the reading-comprehension process about the current content on “classroom life with classroom rules and language; school subjects; timetables; classroom objects; days of the week; time”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_2_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_5_1_3",
            "code": "ENG.5.2.W1",
            "title": "Students can get ready for the writing-expression process about the current content on “classroom life with classroom rules and language; school subjects; timetables; classroom objects; days of the week; time”.",
            "description": "Classroom Life kapsamında Students can get ready for the writing-expression process about the current content on “classroom life with classroom rules and language; school subjects; timetables; classroom objects; days of the week; time”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_2_w1_1",
                "title": "English Teen Explorer Magazine: Classroom Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the writing-expres...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the writing-expression process about the current content on “classroom life with classroom rules and language; school subjects; timetables; classroom objects; days of the week; time”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_2_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_5_1_4",
            "code": "ENG.5.2.S1",
            "title": "Students can get ready for speaking-expression process about the current content on “classroom life with classroom rules and language; school subjects; timetables; classroom objects; days of the week; time”.",
            "description": "Classroom Life kapsamında Students can get ready for speaking-expression process about the current content on “classroom life with classroom rules and language; school subjects; timetables; classroom objects; days of the week; time”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_2_s1_1",
                "title": "English Teen Explorer Magazine: Classroom Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for speaking-expressio...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for speaking-expression process about the current content on “classroom life with classroom rules and language; school subjects; timetables; classroom objects; days of the week; time”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_2_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      },
      {
        "unit": "Family Life",
        "intro": "This theme is centred on the concept of “family life” and covers the sub-themes of “family members’ routines; family members’ hobbies and activities”. These components (sub-themes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_5_2_1",
            "code": "ENG.5.4.L1",
            "title": "Students can get ready for the listening/watching-comprehension process for the current content on “family life with family members’ routines; family members’ hobbies and activities” carefully.",
            "description": "Family Life kapsamında Students can get ready for the listening/watching-comprehension process for the current content on “family life with family members’ routines; family members’ hobbies and activities” carefully. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_4_l1_1",
                "title": "English Teen Explorer Magazine: Family Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the listening/watc...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the listening/watching-comprehension process for the current content on “family life with family members’ routines; family members’ hobbies and activities” carefully.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_4_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_5_2_2",
            "code": "ENG.5.4.R1",
            "title": "Students can get ready for the writing-comprehension process about the current content on “family life with family members’ routines; family members’ hobbies and activities”.",
            "description": "Family Life kapsamında Students can get ready for the writing-comprehension process about the current content on “family life with family members’ routines; family members’ hobbies and activities”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_4_r1_1",
                "title": "English Teen Explorer Magazine: Family Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the writing-compre...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the writing-comprehension process about the current content on “family life with family members’ routines; family members’ hobbies and activities”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_4_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_5_2_3",
            "code": "ENG.5.4.W1",
            "title": "Students can get ready for the writing-expression process about the current content on “family life with family members’ routines; family members’ hobbies and activities”.",
            "description": "Family Life kapsamında Students can get ready for the writing-expression process about the current content on “family life with family members’ routines; family members’ hobbies and activities”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_4_w1_1",
                "title": "English Teen Explorer Magazine: Family Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the writing-expres...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the writing-expression process about the current content on “family life with family members’ routines; family members’ hobbies and activities”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_4_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_5_2_4",
            "code": "ENG.5.4.S1",
            "title": "Students can get ready for speaking-expression process about the current content on “family life with family members’ routines; family members’ hobbies and activities”.",
            "description": "Family Life kapsamında Students can get ready for speaking-expression process about the current content on “family life with family members’ routines; family members’ hobbies and activities”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_4_s1_1",
                "title": "English Teen Explorer Magazine: Family Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for speaking-expressio...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for speaking-expression process about the current content on “family life with family members’ routines; family members’ hobbies and activities”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_4_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      },
      {
        "unit": "Life İn The Neighbourhood &amp; City",
        "intro": "This theme is centred on the concept of “life in the neighbourhood and city” and covers the sub-themes of “places for recreation and attractions in the neighbourhood and city ; different types of houses”. These components (sub- themes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_5_4_1",
            "code": "ENG.5.5.L1",
            "title": "Students can get ready for the listening/watching-comprehension process for the current content on “life in the neighbourhood and city with places for recreation and attractions in the neighbourhood and city ; different types of houses” carefully.",
            "description": "Life İn The Neighbourhood &amp; City kapsamında Students can get ready for the listening/watching-comprehension process for the current content on “life in the neighbourhood and city with places for recreation and attractions in the neighbourhood and city ; different types of houses” carefully. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_5_l1_1",
                "title": "English Teen Explorer Magazine: Life İn The Neighbourhood & City",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the listening/watc...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the listening/watching-comprehension process for the current content on “life in the neighbourhood and city with places for recreation and attractions in the neighbourhood and city ; different types of houses” carefully.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_5_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_5_4_2",
            "code": "ENG.5.5.R1",
            "title": "Students can get ready for the reading-comprehension process about the current content on “life in the neighbourhood and city with places for recreation and attractions in the neighbourhood and city; different types of houses”.",
            "description": "Life İn The Neighbourhood &amp; City kapsamında Students can get ready for the reading-comprehension process about the current content on “life in the neighbourhood and city with places for recreation and attractions in the neighbourhood and city; different types of houses”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_5_r1_1",
                "title": "English Teen Explorer Magazine: Life İn The Neighbourhood & City",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the reading-compre...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the reading-comprehension process about the current content on “life in the neighbourhood and city with places for recreation and attractions in the neighbourhood and city; different types of houses”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_5_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_5_4_3",
            "code": "ENG.5.5.W1",
            "title": "Students can get ready for the writing-expression process about the current content on “life in the neighbourhood and city with places for recreation and attractions in the neighbourhood and city ; different types of houses”.",
            "description": "Life İn The Neighbourhood &amp; City kapsamında Students can get ready for the writing-expression process about the current content on “life in the neighbourhood and city with places for recreation and attractions in the neighbourhood and city ; different types of houses”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_5_w1_1",
                "title": "English Teen Explorer Magazine: Life İn The Neighbourhood & City",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the writing-expres...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the writing-expression process about the current content on “life in the neighbourhood and city with places for recreation and attractions in the neighbourhood and city ; different types of houses”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_5_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_5_4_4",
            "code": "ENG.5.5.S1",
            "title": "Students can get ready for speaking-expression process about the current content on “life in the neighbourhood and city with places for recreation and attractions in the neighbourhood and city ; different types of houses”.",
            "description": "Life İn The Neighbourhood &amp; City kapsamında Students can get ready for speaking-expression process about the current content on “life in the neighbourhood and city with places for recreation and attractions in the neighbourhood and city ; different types of houses”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_5_s1_1",
                "title": "English Teen Explorer Magazine: Life İn The Neighbourhood & City",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for speaking-expressio...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for speaking-expression process about the current content on “life in the neighbourhood and city with places for recreation and attractions in the neighbourhood and city ; different types of houses”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_5_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      },
      {
        "unit": "Life İn The Universe &amp; Future",
        "intro": "This theme is centred on the concept of “life in the universe and future” and covers the sub-themes of “planet Earth; holidays; school holidays, places, activities, and plans for holidays”. These components (sub-themes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_5_5_1",
            "code": "ENG.5.8.L1",
            "title": "Students can get ready for the listening/watching-comprehension process for the current content on “life in the universe and future with planet Earth; holidays; school holidays, places, activities, and plans for holidays” carefully.",
            "description": "Life İn The Universe &amp; Future kapsamında Students can get ready for the listening/watching-comprehension process for the current content on “life in the universe and future with planet Earth; holidays; school holidays, places, activities, and plans for holidays” carefully. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_8_l1_1",
                "title": "English Teen Explorer Magazine: Life İn The Universe & Future",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the listening/watc...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the listening/watching-comprehension process for the current content on “life in the universe and future with planet Earth; holidays; school holidays, places, activities, and plans for holidays” carefully.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_8_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_5_5_2",
            "code": "ENG.5.8.R1",
            "title": "Students can get ready for the reading-comprehension process about the current content on “life in the universe and future with planet Earth; holidays; school holidays, places, activities, and plans for holidays”.",
            "description": "Life İn The Universe &amp; Future kapsamında Students can get ready for the reading-comprehension process about the current content on “life in the universe and future with planet Earth; holidays; school holidays, places, activities, and plans for holidays”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_8_r1_1",
                "title": "English Teen Explorer Magazine: Life İn The Universe & Future",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the reading-compre...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the reading-comprehension process about the current content on “life in the universe and future with planet Earth; holidays; school holidays, places, activities, and plans for holidays”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_8_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_5_5_3",
            "code": "ENG.5.8.W1",
            "title": "Students can get ready for the writing-expression process about the current content on “life in the universe and future with planet Earth; holidays; school holidays, places, activities, and plans for holidays”.",
            "description": "Life İn The Universe &amp; Future kapsamında Students can get ready for the writing-expression process about the current content on “life in the universe and future with planet Earth; holidays; school holidays, places, activities, and plans for holidays”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_8_w1_1",
                "title": "English Teen Explorer Magazine: Life İn The Universe & Future",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the writing-expres...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the writing-expression process about the current content on “life in the universe and future with planet Earth; holidays; school holidays, places, activities, and plans for holidays”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_8_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_5_5_4",
            "code": "ENG.5.8.S1",
            "title": "Students can get ready for speaking-expression process about the current content on “life in the universe and future with planet Earth; holidays; school holidays, places, activities, and plans for holidays”.",
            "description": "Life İn The Universe &amp; Future kapsamında Students can get ready for speaking-expression process about the current content on “life in the universe and future with planet Earth; holidays; school holidays, places, activities, and plans for holidays”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_8_s1_1",
                "title": "English Teen Explorer Magazine: Life İn The Universe & Future",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for speaking-expressio...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for speaking-expression process about the current content on “life in the universe and future with planet Earth; holidays; school holidays, places, activities, and plans for holidays”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_8_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      },
      {
        "unit": "Life İn The World",
        "intro": "This theme is centred on the concept of “life in the world” and covers the sub- themes of “basic food types; ordering in a restaurant; food events in the city”. These components (sub-themes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_5_6_1",
            "code": "ENG.5.6.L1",
            "title": "Students can get ready for the listening/watching-comprehension process for the current content on “life in the world with basic food types; ordering in a restaurant; food events in the city” carefully.",
            "description": "Life İn The World kapsamında Students can get ready for the listening/watching-comprehension process for the current content on “life in the world with basic food types; ordering in a restaurant; food events in the city” carefully. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_6_l1_1",
                "title": "English Teen Explorer Magazine: Life İn The World",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the listening/watc...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the listening/watching-comprehension process for the current content on “life in the world with basic food types; ordering in a restaurant; food events in the city” carefully.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_6_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_5_6_2",
            "code": "ENG.5.6.R1",
            "title": "Students can get ready for the reading-comprehension process about the current content on “life in the world with basic food types; ordering in a restaurant; food events in the city”.",
            "description": "Life İn The World kapsamında Students can get ready for the reading-comprehension process about the current content on “life in the world with basic food types; ordering in a restaurant; food events in the city”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_6_r1_1",
                "title": "English Teen Explorer Magazine: Life İn The World",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the reading-compre...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the reading-comprehension process about the current content on “life in the world with basic food types; ordering in a restaurant; food events in the city”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_6_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_5_6_3",
            "code": "ENG.5.6.W1",
            "title": "Students can get ready for the writing-expression process about the current content on “life in the world with basic food types; ordering in a restaurant; food events in the city”.",
            "description": "Life İn The World kapsamında Students can get ready for the writing-expression process about the current content on “life in the world with basic food types; ordering in a restaurant; food events in the city”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_6_w1_1",
                "title": "English Teen Explorer Magazine: Life İn The World",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the writing-expres...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the writing-expression process about the current content on “life in the world with basic food types; ordering in a restaurant; food events in the city”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_6_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_5_6_4",
            "code": "ENG.5.6.S1",
            "title": "Students can get ready for speaking-expression process about the current content on “life in the world with basic food types; ordering in a restaurant; food events in the city”.",
            "description": "Life İn The World kapsamında Students can get ready for speaking-expression process about the current content on “life in the world with basic food types; ordering in a restaurant; food events in the city”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_6_s1_1",
                "title": "English Teen Explorer Magazine: Life İn The World",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for speaking-expressio...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for speaking-expression process about the current content on “life in the world with basic food types; ordering in a restaurant; food events in the city”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_6_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      },
      {
        "unit": "Personal Life",
        "intro": "This theme is centred on the concept of “personal life” and covers the sub- themes of “basic body parts and physical features; clothes; daily routines and activities”. These components (sub-themes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_5_7_1",
            "code": "ENG.5.3.L1",
            "title": "Students can get ready for the listening/watching-comprehension process for the current content on “personal life with basic body parts and physical features; clothes; daily routines and activities” carefully.",
            "description": "Personal Life kapsamında Students can get ready for the listening/watching-comprehension process for the current content on “personal life with basic body parts and physical features; clothes; daily routines and activities” carefully. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_3_l1_1",
                "title": "English Teen Explorer Magazine: Personal Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the listening/watc...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the listening/watching-comprehension process for the current content on “personal life with basic body parts and physical features; clothes; daily routines and activities” carefully.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_3_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_5_7_2",
            "code": "ENG.5.3.R1",
            "title": "Students can get ready for the reading-comprehension process about the current content on “personal life with basic body parts and physical features; clothes; daily routines and activities”.",
            "description": "Personal Life kapsamında Students can get ready for the reading-comprehension process about the current content on “personal life with basic body parts and physical features; clothes; daily routines and activities”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_3_r1_1",
                "title": "English Teen Explorer Magazine: Personal Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the reading-compre...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the reading-comprehension process about the current content on “personal life with basic body parts and physical features; clothes; daily routines and activities”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_3_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_5_7_3",
            "code": "ENG.5.3.W1",
            "title": "Students can get ready for the writing-expression process about the current content on “personal life with basic body parts and physical features; clothes; daily routines and activities”.",
            "description": "Personal Life kapsamında Students can get ready for the writing-expression process about the current content on “personal life with basic body parts and physical features; clothes; daily routines and activities”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_3_w1_1",
                "title": "English Teen Explorer Magazine: Personal Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the writing-expres...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the writing-expression process about the current content on “personal life with basic body parts and physical features; clothes; daily routines and activities”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_3_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_5_7_4",
            "code": "ENG.5.3.S1",
            "title": "Students can get ready for speaking-expression process about the current content on “personal life with basic body parts and physical features; clothes; daily routines and activities”.",
            "description": "Personal Life kapsamında Students can get ready for speaking-expression process about the current content on “personal life with basic body parts and physical features; clothes; daily routines and activities”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_3_s1_1",
                "title": "English Teen Explorer Magazine: Personal Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for speaking-expressio...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for speaking-expression process about the current content on “personal life with basic body parts and physical features; clothes; daily routines and activities”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_3_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      },
      {
        "unit": "School Life",
        "intro": "This theme is centred on the concept of “school life” and covers the subthemes of “school life with people, places and rules at school; school clubs; countries; national days and celebrations”. These components (sub-themes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_5_8_1",
            "code": "ENG.5.1.L1",
            "title": "Students can get ready for the listening/watching-comprehension process for the current content on “school life with people, places and rules at school; school clubs; countries; national days and celebrations” carefully.",
            "description": "School Life kapsamında Students can get ready for the listening/watching-comprehension process for the current content on “school life with people, places and rules at school; school clubs; countries; national days and celebrations” carefully. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_1_l1_1",
                "title": "English Teen Explorer Magazine: School Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the listening/watc...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the listening/watching-comprehension process for the current content on “school life with people, places and rules at school; school clubs; countries; national days and celebrations” carefully.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_1_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_5_8_2",
            "code": "ENG.5.1.R1",
            "title": "Students can get ready for the reading-comprehension process about the current content on “school life with people, places and rules at school; school clubs; countries; national days and celebrations”.",
            "description": "School Life kapsamında Students can get ready for the reading-comprehension process about the current content on “school life with people, places and rules at school; school clubs; countries; national days and celebrations”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_1_r1_1",
                "title": "English Teen Explorer Magazine: School Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the reading-compre...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the reading-comprehension process about the current content on “school life with people, places and rules at school; school clubs; countries; national days and celebrations”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_1_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_5_8_3",
            "code": "ENG.5.1.W1",
            "title": "Students can get ready for the writing-expression process about the current content on “school life with people, places and rules at school; school clubs; countries; national days and celebrations”.",
            "description": "School Life kapsamında Students can get ready for the writing-expression process about the current content on “school life with people, places and rules at school; school clubs; countries; national days and celebrations”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_1_w1_1",
                "title": "English Teen Explorer Magazine: School Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the writing-expres...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the writing-expression process about the current content on “school life with people, places and rules at school; school clubs; countries; national days and celebrations”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_1_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_5_8_4",
            "code": "ENG.5.1.S1",
            "title": "Students can get ready for speaking-expression process about the current content on “school life with people, places and rules at school; school clubs; countries; national days and celebrations”.",
            "description": "School Life kapsamında Students can get ready for speaking-expression process about the current content on “school life with people, places and rules at school; school clubs; countries; national days and celebrations”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_5_1_s1_1",
                "title": "English Teen Explorer Magazine: School Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for speaking-expressio...\".",
                "aiPrompt": "You are an encouraging English coach for 5th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for speaking-expression process about the current content on “school life with people, places and rules at school; school clubs; countries; national days and celebrations”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_5_1_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      }
    ],
    "6": [
      {
        "unit": "Classroom Life",
        "intro": "This theme is centred on the concept of “classroom life” and covers the subthemes of “daily and study routines; learning activities in the classroom; cardinal numbers 100-500; ordinal numbers 1-50”. These components (subthemes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_6_1_1",
            "code": "ENG.6.2.L1",
            "title": "Students can get ready for the listening/watching-comprehension process for the current content on “classroom life with daily and study routines; learning activities in the classroom; cardinal numbers 100-500; ordinal numbers 1-50” carefully.",
            "description": "Classroom Life kapsamında Students can get ready for the listening/watching-comprehension process for the current content on “classroom life with daily and study routines; learning activities in the classroom; cardinal numbers 100-500; ordinal numbers 1-50” carefully. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_2_l1_1",
                "title": "English Teen Explorer Magazine: Classroom Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the listening/watc...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the listening/watching-comprehension process for the current content on “classroom life with daily and study routines; learning activities in the classroom; cardinal numbers 100-500; ordinal numbers 1-50” carefully.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_2_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_1_2",
            "code": "ENG.6.2.R1",
            "title": "Students can get ready for the reading-comprehension process about the current content on “classroom life with daily and study routines; learning activities in the classroom; cardinal numbers 100-500; ordinal numbers 1-50”.",
            "description": "Classroom Life kapsamında Students can get ready for the reading-comprehension process about the current content on “classroom life with daily and study routines; learning activities in the classroom; cardinal numbers 100-500; ordinal numbers 1-50”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_2_r1_1",
                "title": "English Teen Explorer Magazine: Classroom Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the reading-compre...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the reading-comprehension process about the current content on “classroom life with daily and study routines; learning activities in the classroom; cardinal numbers 100-500; ordinal numbers 1-50”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_2_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_1_3",
            "code": "ENG.6.2.W1",
            "title": "Students can get ready for the writing-expression process about the current content on “classroom life with daily and study routines; learning activities in the classroom; cardinal numbers 100-500; ordinal numbers 1-50”.",
            "description": "Classroom Life kapsamında Students can get ready for the writing-expression process about the current content on “classroom life with daily and study routines; learning activities in the classroom; cardinal numbers 100-500; ordinal numbers 1-50”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_2_w1_1",
                "title": "English Teen Explorer Magazine: Classroom Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the writing-expres...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the writing-expression process about the current content on “classroom life with daily and study routines; learning activities in the classroom; cardinal numbers 100-500; ordinal numbers 1-50”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_2_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_1_4",
            "code": "ENG.6.2.S1",
            "title": "Students can get ready for speaking-expression process about the current content on “classroom life with daily and study routines; learning activities in the classroom; cardinal numbers 100-500; ordinal numbers 1-50”.",
            "description": "Classroom Life kapsamında Students can get ready for speaking-expression process about the current content on “classroom life with daily and study routines; learning activities in the classroom; cardinal numbers 100-500; ordinal numbers 1-50”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_2_s1_1",
                "title": "English Teen Explorer Magazine: Classroom Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for speaking-expressio...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for speaking-expression process about the current content on “classroom life with daily and study routines; learning activities in the classroom; cardinal numbers 100-500; ordinal numbers 1-50”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_2_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      },
      {
        "unit": "Family Life",
        "intro": "This theme is centred on the concept of “family life” and covers the subthemes of “family members’ jobs, working places, and job routines; different types of family homes and houses”. These components (sub-themes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_6_2_1",
            "code": "ENG.6.4.L1",
            "title": "Students can get ready for the listening/watching-comprehension process for the current content on “family life with family members’ jobs, working places, and job routines; different types of family homes and houses” carefully.",
            "description": "Family Life kapsamında Students can get ready for the listening/watching-comprehension process for the current content on “family life with family members’ jobs, working places, and job routines; different types of family homes and houses” carefully. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_4_l1_1",
                "title": "English Teen Explorer Magazine: Family Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the listening/watc...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the listening/watching-comprehension process for the current content on “family life with family members’ jobs, working places, and job routines; different types of family homes and houses” carefully.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_4_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_2_2",
            "code": "ENG.6.4.R1",
            "title": "Students can get ready for the reading-comprehension process about the current content on “family life with family members’ jobs, working places, and job routines; different types of family homes and houses”.",
            "description": "Family Life kapsamında Students can get ready for the reading-comprehension process about the current content on “family life with family members’ jobs, working places, and job routines; different types of family homes and houses”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_4_r1_1",
                "title": "English Teen Explorer Magazine: Family Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the reading-compre...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the reading-comprehension process about the current content on “family life with family members’ jobs, working places, and job routines; different types of family homes and houses”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_4_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_2_3",
            "code": "ENG.6.4.W1",
            "title": "Students can get ready for the writing-expression process about the current content on “family life with family members’ jobs, working places, and job routines; different types of family homes and houses”.",
            "description": "Family Life kapsamında Students can get ready for the writing-expression process about the current content on “family life with family members’ jobs, working places, and job routines; different types of family homes and houses”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_4_w1_1",
                "title": "English Teen Explorer Magazine: Family Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the writing-expres...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the writing-expression process about the current content on “family life with family members’ jobs, working places, and job routines; different types of family homes and houses”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_4_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_2_4",
            "code": "ENG.6.4.S1",
            "title": "Students can get ready for speaking-expression process about the current content on “family life with family members’ jobs, working places, and job routines; different types of family homes and houses”.",
            "description": "Family Life kapsamında Students can get ready for speaking-expression process about the current content on “family life with family members’ jobs, working places, and job routines; different types of family homes and houses”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_4_s1_1",
                "title": "English Teen Explorer Magazine: Family Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for speaking-expressio...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for speaking-expression process about the current content on “family life with family members’ jobs, working places, and job routines; different types of family homes and houses”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_4_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      },
      {
        "unit": "Life İn Nature &amp; Global Problems",
        "intro": "This theme is centred on the concept of “life in nature and global problems” and covers the sub-themes of “activities in nature; environmental problems in the world and solutions”. These components (sub-themes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_6_3_1",
            "code": "ENG.6.7.L1",
            "title": "Students can get ready for the listening/watching-comprehension process for the current content on “life in nature and global problems with activities in nature; environmental problems in the world and solutions” carefully.",
            "description": "Life İn Nature &amp; Global Problems kapsamında Students can get ready for the listening/watching-comprehension process for the current content on “life in nature and global problems with activities in nature; environmental problems in the world and solutions” carefully. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_7_l1_1",
                "title": "English Teen Explorer Magazine: Life İn Nature & Global Problems",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the listening/watc...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the listening/watching-comprehension process for the current content on “life in nature and global problems with activities in nature; environmental problems in the world and solutions” carefully.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_7_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_3_2",
            "code": "ENG.6.7.R1",
            "title": "Students can get ready for the reading-comprehension process about the current content on “life in nature and global problems with activities in nature; environmental problems in the world and solutions”.",
            "description": "Life İn Nature &amp; Global Problems kapsamında Students can get ready for the reading-comprehension process about the current content on “life in nature and global problems with activities in nature; environmental problems in the world and solutions”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_7_r1_1",
                "title": "English Teen Explorer Magazine: Life İn Nature & Global Problems",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the reading-compre...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the reading-comprehension process about the current content on “life in nature and global problems with activities in nature; environmental problems in the world and solutions”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_7_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_3_3",
            "code": "ENG.6.7.W1",
            "title": "Students can get ready for the writing-expression process about the current content on “life in nature and global problems with activities in nature; environmental problems in the world and solutions”.",
            "description": "Life İn Nature &amp; Global Problems kapsamında Students can get ready for the writing-expression process about the current content on “life in nature and global problems with activities in nature; environmental problems in the world and solutions”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_7_w1_1",
                "title": "English Teen Explorer Magazine: Life İn Nature & Global Problems",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the writing-expres...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the writing-expression process about the current content on “life in nature and global problems with activities in nature; environmental problems in the world and solutions”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_7_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_3_4",
            "code": "ENG.6.7.S1",
            "title": "Students can get ready for speaking-expression process about the current content on “life in nature and global problems with activities in nature; environmental problems in the world and solutions”.&nbsp;",
            "description": "Life İn Nature &amp; Global Problems kapsamında Students can get ready for speaking-expression process about the current content on “life in nature and global problems with activities in nature; environmental problems in the world and solutions”.&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_7_s1_1",
                "title": "English Teen Explorer Magazine: Life İn Nature & Global Problems",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for speaking-expressio...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for speaking-expression process about the current content on “life in nature and global problems with activities in nature; environmental problems in the world and solutions”.&nbsp;\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_7_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      },
      {
        "unit": "Life İn The Neighbourhood &amp; City",
        "intro": "This theme is centred on the concept of “life in the neighbourhood and the city” and covers the sub-themes of “festivals and events (sports, music, arts) in the neighbourhood and city; transportation in the neighbourhood and the city”. These components (sub-themes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_6_4_1",
            "code": "ENG.6.5.L1",
            "title": "Students can get ready for the listening/watching-comprehension process for the current content on “life in the neighbourhood and the city with festivals and events (sports, music, arts) in the neighbourhood and city; transportation in the neighbourhood and the city” carefully.",
            "description": "Life İn The Neighbourhood &amp; City kapsamında Students can get ready for the listening/watching-comprehension process for the current content on “life in the neighbourhood and the city with festivals and events (sports, music, arts) in the neighbourhood and city; transportation in the neighbourhood and the city” carefully. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_5_l1_1",
                "title": "English Teen Explorer Magazine: Life İn The Neighbourhood & City",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the listening/watc...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the listening/watching-comprehension process for the current content on “life in the neighbourhood and the city with festivals and events (sports, music, arts) in the neighbourhood and city; transportation in the neighbourhood and the city” carefully.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_5_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_4_2",
            "code": "ENG.6.5.R1",
            "title": "Students can get ready for the reading-comprehension process about the current content on “life in the neighbourhood and the city with festivals and events (sports, music, arts) in the neighbourhood and city; transportation in the neighbourhood and the city”.",
            "description": "Life İn The Neighbourhood &amp; City kapsamında Students can get ready for the reading-comprehension process about the current content on “life in the neighbourhood and the city with festivals and events (sports, music, arts) in the neighbourhood and city; transportation in the neighbourhood and the city”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_5_r1_1",
                "title": "English Teen Explorer Magazine: Life İn The Neighbourhood & City",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the reading-compre...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the reading-comprehension process about the current content on “life in the neighbourhood and the city with festivals and events (sports, music, arts) in the neighbourhood and city; transportation in the neighbourhood and the city”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_5_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_4_3",
            "code": "ENG.6.5.W1",
            "title": "Students can get ready for the writing-expression process about the current content on “life in the neighbourhood and the city with festivals and events (sports, music, arts) in the neighbourhood and city; transportation in the neighbourhood and the city”.",
            "description": "Life İn The Neighbourhood &amp; City kapsamında Students can get ready for the writing-expression process about the current content on “life in the neighbourhood and the city with festivals and events (sports, music, arts) in the neighbourhood and city; transportation in the neighbourhood and the city”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_5_w1_1",
                "title": "English Teen Explorer Magazine: Life İn The Neighbourhood & City",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the writing-expres...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the writing-expression process about the current content on “life in the neighbourhood and the city with festivals and events (sports, music, arts) in the neighbourhood and city; transportation in the neighbourhood and the city”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_5_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_4_4",
            "code": "ENG.6.5.S1",
            "title": "Students can get ready for speaking-expression process about the current content on “life in the neighbourhood and the city with festivals and events (sports, music, arts) in the neighbourhood and city; transportation in the neighbourhood and the city”.",
            "description": "Life İn The Neighbourhood &amp; City kapsamında Students can get ready for speaking-expression process about the current content on “life in the neighbourhood and the city with festivals and events (sports, music, arts) in the neighbourhood and city; transportation in the neighbourhood and the city”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_5_s1_1",
                "title": "English Teen Explorer Magazine: Life İn The Neighbourhood & City",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for speaking-expressio...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for speaking-expression process about the current content on “life in the neighbourhood and the city with festivals and events (sports, music, arts) in the neighbourhood and city; transportation in the neighbourhood and the city”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_5_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      },
      {
        "unit": "Life İn The Universe &amp; Future",
        "intro": "This theme is centred on the concept of “life in the universe and future” and covers the sub-themes of “planets and the Earth as a planet; life on Earth in the future”. These components (sub-themes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_6_5_1",
            "code": "ENG.6.8.L1",
            "title": "Students can get ready for the listening/watching-comprehension process for the current content on “life in the universe and future with planets and the Earth as a planet; life on Earth in the future” carefully.",
            "description": "Life İn The Universe &amp; Future kapsamında Students can get ready for the listening/watching-comprehension process for the current content on “life in the universe and future with planets and the Earth as a planet; life on Earth in the future” carefully. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_8_l1_1",
                "title": "English Teen Explorer Magazine: Life İn The Universe & Future",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the listening/watc...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the listening/watching-comprehension process for the current content on “life in the universe and future with planets and the Earth as a planet; life on Earth in the future” carefully.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_8_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_5_2",
            "code": "ENG.6.8.R1",
            "title": "Students can get ready for the reading-comprehension process about the current content on “life in the universe and future with planets and the Earth as a planet; life on Earth in the future”.",
            "description": "Life İn The Universe &amp; Future kapsamında Students can get ready for the reading-comprehension process about the current content on “life in the universe and future with planets and the Earth as a planet; life on Earth in the future”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_8_r1_1",
                "title": "English Teen Explorer Magazine: Life İn The Universe & Future",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the reading-compre...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the reading-comprehension process about the current content on “life in the universe and future with planets and the Earth as a planet; life on Earth in the future”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_8_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_5_3",
            "code": "ENG.6.8.W1",
            "title": "Students can get ready for the writing-expression process about the current content on “life in the universe and future with planets and the Earth as a planet; life on Earth in the future”.",
            "description": "Life İn The Universe &amp; Future kapsamında Students can get ready for the writing-expression process about the current content on “life in the universe and future with planets and the Earth as a planet; life on Earth in the future”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_8_w1_1",
                "title": "English Teen Explorer Magazine: Life İn The Universe & Future",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the writing-expres...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the writing-expression process about the current content on “life in the universe and future with planets and the Earth as a planet; life on Earth in the future”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_8_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_5_4",
            "code": "ENG.6.8.S1",
            "title": "Students can get ready for speaking-expression process about the current content on “life in the universe and future with planets and the Earth as a planet; life on Earth in the future”.",
            "description": "Life İn The Universe &amp; Future kapsamında Students can get ready for speaking-expression process about the current content on “life in the universe and future with planets and the Earth as a planet; life on Earth in the future”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_8_s1_1",
                "title": "English Teen Explorer Magazine: Life İn The Universe & Future",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for speaking-expressio...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for speaking-expression process about the current content on “life in the universe and future with planets and the Earth as a planet; life on Earth in the future”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_8_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      },
      {
        "unit": "Life İn The World &amp; Culture",
        "intro": "This theme is centred on the concept of “life in the world and culture” and covers the sub-themes of “countries, nationalities, and languages in the world; food types and events from different parts of the world”. These components (subthemes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_6_6_1",
            "code": "ENG.6.6.L1",
            "title": "Students can get ready for the listening/watching-comprehension process for the current content on “life in the world and culture with countries, nationalities, and languages in the world; food types and events from different parts of the world” carefully.",
            "description": "Life İn The World &amp; Culture kapsamında Students can get ready for the listening/watching-comprehension process for the current content on “life in the world and culture with countries, nationalities, and languages in the world; food types and events from different parts of the world” carefully. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_6_l1_1",
                "title": "English Teen Explorer Magazine: Life İn The World & Culture",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the listening/watc...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the listening/watching-comprehension process for the current content on “life in the world and culture with countries, nationalities, and languages in the world; food types and events from different parts of the world” carefully.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_6_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_6_2",
            "code": "ENG.6.6.R1",
            "title": "Students can get ready for the reading-comprehension process about the current content on “life in the world and culture with countries, nationalities, and languages in the world; food types and events from different parts of the world”.",
            "description": "Life İn The World &amp; Culture kapsamında Students can get ready for the reading-comprehension process about the current content on “life in the world and culture with countries, nationalities, and languages in the world; food types and events from different parts of the world”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_6_r1_1",
                "title": "English Teen Explorer Magazine: Life İn The World & Culture",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the reading-compre...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the reading-comprehension process about the current content on “life in the world and culture with countries, nationalities, and languages in the world; food types and events from different parts of the world”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_6_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_6_3",
            "code": "ENG.6.6.W1",
            "title": "Students can get ready for the writing-expression process about the current content on “life in the world and culture with countries, nationalities, and languages in the world; food types and events from different parts of the world”.",
            "description": "Life İn The World &amp; Culture kapsamında Students can get ready for the writing-expression process about the current content on “life in the world and culture with countries, nationalities, and languages in the world; food types and events from different parts of the world”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_6_w1_1",
                "title": "English Teen Explorer Magazine: Life İn The World & Culture",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the writing-expres...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the writing-expression process about the current content on “life in the world and culture with countries, nationalities, and languages in the world; food types and events from different parts of the world”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_6_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_6_4",
            "code": "ENG.6.6.S1",
            "title": "Students can get ready for speaking-expression process about the current content on “life in the world and culture with countries, nationalities, and languages in the world; food types and events from different parts of the world”.",
            "description": "Life İn The World &amp; Culture kapsamında Students can get ready for speaking-expression process about the current content on “life in the world and culture with countries, nationalities, and languages in the world; food types and events from different parts of the world”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_6_s1_1",
                "title": "English Teen Explorer Magazine: Life İn The World & Culture",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for speaking-expressio...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for speaking-expression process about the current content on “life in the world and culture with countries, nationalities, and languages in the world; food types and events from different parts of the world”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_6_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      },
      {
        "unit": "Personal Life",
        "intro": "This theme is centred on the concept of “personal life” and covers the subthemes of “body parts, physical appearance and clothes; personality and character”. These components (sub-themes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_6_7_1",
            "code": "ENG.6.3.L1",
            "title": "Students can get ready for the listening/watching-comprehension process for the current content on “personal life with body parts, physical appearance and clothes; personality and character” carefully.",
            "description": "Personal Life kapsamında Students can get ready for the listening/watching-comprehension process for the current content on “personal life with body parts, physical appearance and clothes; personality and character” carefully. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_3_l1_1",
                "title": "English Teen Explorer Magazine: Personal Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the listening/watc...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the listening/watching-comprehension process for the current content on “personal life with body parts, physical appearance and clothes; personality and character” carefully.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_3_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_7_2",
            "code": "ENG.6.3.R1",
            "title": "Students can get ready for the reading-comprehension process about the current content on “personal life with body parts, physical appearance and clothes; personality and character”.",
            "description": "Personal Life kapsamında Students can get ready for the reading-comprehension process about the current content on “personal life with body parts, physical appearance and clothes; personality and character”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_3_r1_1",
                "title": "English Teen Explorer Magazine: Personal Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the reading-compre...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the reading-comprehension process about the current content on “personal life with body parts, physical appearance and clothes; personality and character”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_3_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_7_3",
            "code": "ENG.6.3.W1",
            "title": "Students can get ready for the writing-expression process about the current content on “personal life with body parts, physical appearance and clothes; personality and character”.",
            "description": "Personal Life kapsamında Students can get ready for the writing-expression process about the current content on “personal life with body parts, physical appearance and clothes; personality and character”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_3_w1_1",
                "title": "English Teen Explorer Magazine: Personal Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the writing-expres...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the writing-expression process about the current content on “personal life with body parts, physical appearance and clothes; personality and character”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_3_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_7_4",
            "code": "ENG.6.3.S1",
            "title": "Students can get ready for speaking-expression process about the current content on “personal life with body parts, physical appearance and clothes; personality and character”.",
            "description": "Personal Life kapsamında Students can get ready for speaking-expression process about the current content on “personal life with body parts, physical appearance and clothes; personality and character”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_3_s1_1",
                "title": "English Teen Explorer Magazine: Personal Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for speaking-expressio...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for speaking-expression process about the current content on “personal life with body parts, physical appearance and clothes; personality and character”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_3_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      },
      {
        "unit": "School Life",
        "intro": "This theme is centred on the concept of “school life” and covers the sub-themes of “roles, and responsibilities at school; school routines; national days and celebrations”. These components (sub-themes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_6_8_1",
            "code": "ENG.6.1.L1",
            "title": "Students can get ready for the listening/watching-comprehension process for the current content on “school life with roles, and responsibilities at school; school routines; national days and celebrations” carefully.",
            "description": "School Life kapsamında Students can get ready for the listening/watching-comprehension process for the current content on “school life with roles, and responsibilities at school; school routines; national days and celebrations” carefully. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_1_l1_1",
                "title": "English Teen Explorer Magazine: School Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the listening/watc...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the listening/watching-comprehension process for the current content on “school life with roles, and responsibilities at school; school routines; national days and celebrations” carefully.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_1_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_8_2",
            "code": "ENG.6.1.R1",
            "title": "Students can get ready for the reading-comprehension process about the current content on “school life with roles, and responsibilities at school; school routines; national days and celebrations”.",
            "description": "School Life kapsamında Students can get ready for the reading-comprehension process about the current content on “school life with roles, and responsibilities at school; school routines; national days and celebrations”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_1_r1_1",
                "title": "English Teen Explorer Magazine: School Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the reading-compre...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the reading-comprehension process about the current content on “school life with roles, and responsibilities at school; school routines; national days and celebrations”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_1_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_8_3",
            "code": "ENG.6.1.W1",
            "title": "Students can get ready for the writing-expression process about the current content on “school life with roles, and responsibilities at school; school routines; national days and celebrations”.",
            "description": "School Life kapsamında Students can get ready for the writing-expression process about the current content on “school life with roles, and responsibilities at school; school routines; national days and celebrations”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_1_w1_1",
                "title": "English Teen Explorer Magazine: School Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for the writing-expres...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for the writing-expression process about the current content on “school life with roles, and responsibilities at school; school routines; national days and celebrations”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_1_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_6_8_4",
            "code": "ENG.6.1.S1",
            "title": "Students can get ready for speaking-expression process about the current content on “school life with roles, and responsibilities at school; school routines; national days and celebrations”.",
            "description": "School Life kapsamında Students can get ready for speaking-expression process about the current content on “school life with roles, and responsibilities at school; school routines; national days and celebrations”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_6_1_s1_1",
                "title": "English Teen Explorer Magazine: School Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can get ready for speaking-expressio...\".",
                "aiPrompt": "You are an encouraging English coach for 6th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can get ready for speaking-expression process about the current content on “school life with roles, and responsibilities at school; school routines; national days and celebrations”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_6_1_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      }
    ],
    "7": [
      {
        "unit": "Theme 1: School Lıfe &amp; Educatıon",
        "intro": "This theme is centred on the concept of “school life and education” and covers the sub-themes of “extra-curricular activities at school; competitions and celebrations at school; national days and celebrations”. These components (subthemes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_7_1_1",
            "code": "ENG.7.1.L1",
            "title": "Students can prepare and get ready for listening (to)/watching about the current content&nbsp;on “school life and education with extra-curricular activities at school; competitions and&nbsp;celebrations at school; national days and celebrations”.",
            "description": "Theme 1: School Lıfe &amp; Educatıon kapsamında Students can prepare and get ready for listening (to)/watching about the current content&nbsp;on “school life and education with extra-curricular activities at school; competitions and&nbsp;celebrations at school; national days and celebrations”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_1_l1_1",
                "title": "English Teen Explorer Magazine: Theme 1: School Lıfe & Educatıon",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare and get ready for listen...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare and get ready for listening (to)/watching about the current content&nbsp;on “school life and education with extra-curricular activities at school; competitions and&nbsp;celebrations at school; national days and celebrations”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_1_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_1_2",
            "code": "ENG.7.1.R1",
            "title": "Students can prepare for reading the content on “school life and education with extra-curricular&nbsp;activities at school; competitions and celebrations at school; national days and celebrations”&nbsp;efficiently and effectively.",
            "description": "Theme 1: School Lıfe &amp; Educatıon kapsamında Students can prepare for reading the content on “school life and education with extra-curricular&nbsp;activities at school; competitions and celebrations at school; national days and celebrations”&nbsp;efficiently and effectively. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_1_r1_1",
                "title": "English Teen Explorer Magazine: Theme 1: School Lıfe & Educatıon",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare for reading the content ...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare for reading the content on “school life and education with extra-curricular&nbsp;activities at school; competitions and celebrations at school; national days and celebrations”&nbsp;efficiently and effectively.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_1_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_1_3",
            "code": "ENG.7.1.W1",
            "title": "Students can prepare for writing efficiently and accurately based on the current content about “school life and education with extra-curricular activities at school; competitions and celebrations at school; national days and celebrations”.&nbsp;",
            "description": "Theme 1: School Lıfe &amp; Educatıon kapsamında Students can prepare for writing efficiently and accurately based on the current content about “school life and education with extra-curricular activities at school; competitions and celebrations at school; national days and celebrations”.&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_1_w1_1",
                "title": "English Teen Explorer Magazine: Theme 1: School Lıfe & Educatıon",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare for writing efficiently ...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare for writing efficiently and accurately based on the current content about “school life and education with extra-curricular activities at school; competitions and celebrations at school; national days and celebrations”.&nbsp;\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_1_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_1_4",
            "code": "ENG.7.1.S1",
            "title": "Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “school life and education with extra-curricular activities at school; competitions and celebrations at school; national days and celebrations”.",
            "description": "Theme 1: School Lıfe &amp; Educatıon kapsamında Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “school life and education with extra-curricular activities at school; competitions and celebrations at school; national days and celebrations”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_1_s1_1",
                "title": "English Teen Explorer Magazine: Theme 1: School Lıfe & Educatıon",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare themselves to speak mean...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “school life and education with extra-curricular activities at school; competitions and celebrations at school; national days and celebrations”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_1_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      },
      {
        "unit": "Theme 2: Classroom Lıfe &amp; Learnıng",
        "intro": "This theme is centred on the concept of “classroom life and learning” and covers the sub-themes of “technological tools for learning; learning activities in the classroom; cardinal numbers (500-1000); ordinal numbers (50-100)”. These components (sub-themes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_7_2_1",
            "code": "ENG.7.2.L1",
            "title": "Students can prepare and get ready for listening (to)/watching about the current content on “classroom life and learning with technological tools for learning; learning activities in the classroom; cardinal numbers (500-1000); ordinal numbers (50-100)”.",
            "description": "Theme 2: Classroom Lıfe &amp; Learnıng kapsamında Students can prepare and get ready for listening (to)/watching about the current content on “classroom life and learning with technological tools for learning; learning activities in the classroom; cardinal numbers (500-1000); ordinal numbers (50-100)”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_2_l1_1",
                "title": "English Teen Explorer Magazine: Theme 2: Classroom Lıfe & Learnıng",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare and get ready for listen...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare and get ready for listening (to)/watching about the current content on “classroom life and learning with technological tools for learning; learning activities in the classroom; cardinal numbers (500-1000); ordinal numbers (50-100)”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_2_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_2_2",
            "code": "ENG.7.2.R1",
            "title": "Students can prepare for reading the content on “classroom life and learning with technological tools for learning; learning activities in the classroom; cardinal numbers (500-1000); ordinal numbers (50-100)” efficiently and effectively.",
            "description": "Theme 2: Classroom Lıfe &amp; Learnıng kapsamında Students can prepare for reading the content on “classroom life and learning with technological tools for learning; learning activities in the classroom; cardinal numbers (500-1000); ordinal numbers (50-100)” efficiently and effectively. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_2_r1_1",
                "title": "English Teen Explorer Magazine: Theme 2: Classroom Lıfe & Learnıng",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare for reading the content ...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare for reading the content on “classroom life and learning with technological tools for learning; learning activities in the classroom; cardinal numbers (500-1000); ordinal numbers (50-100)” efficiently and effectively.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_2_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_2_3",
            "code": "ENG.7.2.W1",
            "title": "Students can prepare for writing efficiently and accurately based on the current content about “classroom life and learning with technological tools for learning; learning activities in the classroom; cardinal numbers (500-1000); ordinal numbers (50-100)”.",
            "description": "Theme 2: Classroom Lıfe &amp; Learnıng kapsamında Students can prepare for writing efficiently and accurately based on the current content about “classroom life and learning with technological tools for learning; learning activities in the classroom; cardinal numbers (500-1000); ordinal numbers (50-100)”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_2_w1_1",
                "title": "English Teen Explorer Magazine: Theme 2: Classroom Lıfe & Learnıng",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare for writing efficiently ...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare for writing efficiently and accurately based on the current content about “classroom life and learning with technological tools for learning; learning activities in the classroom; cardinal numbers (500-1000); ordinal numbers (50-100)”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_2_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_2_4",
            "code": "ENG.7.2.S1",
            "title": "Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “classroom life and learning with technological tools for learning; learning activities in the classroom; cardinal numbers (500-1000); ordinal numbers (50-100)”.",
            "description": "Theme 2: Classroom Lıfe &amp; Learnıng kapsamında Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “classroom life and learning with technological tools for learning; learning activities in the classroom; cardinal numbers (500-1000); ordinal numbers (50-100)”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_2_s1_1",
                "title": "English Teen Explorer Magazine: Theme 2: Classroom Lıfe & Learnıng",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare themselves to speak mean...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “classroom life and learning with technological tools for learning; learning activities in the classroom; cardinal numbers (500-1000); ordinal numbers (50-100)”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_2_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      },
      {
        "unit": "Theme 3: Personal Lıfe &amp; Well-Beıng",
        "intro": "This theme is centred on the concept of “personal life and well-being” and covers the sub-themes of “body parts, illnesses, and keeping good health; the place of technology in people’s lives”. These components (sub-themes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_7_3_1",
            "code": "ENG.7.3.L1",
            "title": "Students can prepare and get ready for listening (to)/watching about the current content on “personal life and well-being with body parts, illnesses, and keeping good health; the place of technology in people’s lives”.",
            "description": "Theme 3: Personal Lıfe &amp; Well-Beıng kapsamında Students can prepare and get ready for listening (to)/watching about the current content on “personal life and well-being with body parts, illnesses, and keeping good health; the place of technology in people’s lives”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_3_l1_1",
                "title": "English Teen Explorer Magazine: Theme 3: Personal Lıfe & Well-Beıng",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare and get ready for listen...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare and get ready for listening (to)/watching about the current content on “personal life and well-being with body parts, illnesses, and keeping good health; the place of technology in people’s lives”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_3_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_3_2",
            "code": "ENG.7.3.R1",
            "title": "Students can prepare for reading the content on “personal life and well-being with body parts, illnesses, and keeping good health; the place of technology in people’s lives” efficiently and effectively.",
            "description": "Theme 3: Personal Lıfe &amp; Well-Beıng kapsamında Students can prepare for reading the content on “personal life and well-being with body parts, illnesses, and keeping good health; the place of technology in people’s lives” efficiently and effectively. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_3_r1_1",
                "title": "English Teen Explorer Magazine: Theme 3: Personal Lıfe & Well-Beıng",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare for reading the content ...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare for reading the content on “personal life and well-being with body parts, illnesses, and keeping good health; the place of technology in people’s lives” efficiently and effectively.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_3_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_3_3",
            "code": "ENG.7.3.W1",
            "title": "Students can prepare for writing efficiently and accurately based on the current content about “personal life and well-being with body parts, illnesses, and keeping good health; the place of technology in people’s lives”.",
            "description": "Theme 3: Personal Lıfe &amp; Well-Beıng kapsamında Students can prepare for writing efficiently and accurately based on the current content about “personal life and well-being with body parts, illnesses, and keeping good health; the place of technology in people’s lives”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_3_w1_1",
                "title": "English Teen Explorer Magazine: Theme 3: Personal Lıfe & Well-Beıng",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare for writing efficiently ...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare for writing efficiently and accurately based on the current content about “personal life and well-being with body parts, illnesses, and keeping good health; the place of technology in people’s lives”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_3_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_3_4",
            "code": "ENG.7.3.S1",
            "title": "Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “personal life and well-being with body parts, illnesses, and keeping good health; the place of technology in people’s lives”.",
            "description": "Theme 3: Personal Lıfe &amp; Well-Beıng kapsamında Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “personal life and well-being with body parts, illnesses, and keeping good health; the place of technology in people’s lives”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_3_s1_1",
                "title": "English Teen Explorer Magazine: Theme 3: Personal Lıfe & Well-Beıng",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare themselves to speak mean...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “personal life and well-being with body parts, illnesses, and keeping good health; the place of technology in people’s lives”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_3_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      },
      {
        "unit": "Theme 4: Famıly Lıfe &amp; Home",
        "intro": "This theme is centred on the concept of “family life and home” and covers the sub-themes of “family members’ hobbies (sports , books, films, music, cooking); generation gap in the family: problems and solutions”. These components (subthemes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_7_4_1",
            "code": "ENG.7.4.L1",
            "title": "Students can prepare and get ready for listening (to)/watching about the current content on “family life and home with family members’ hobbies (sports, books, films, music, cooking); generation gap in the family: problems and solutions”.",
            "description": "Theme 4: Famıly Lıfe &amp; Home kapsamında Students can prepare and get ready for listening (to)/watching about the current content on “family life and home with family members’ hobbies (sports, books, films, music, cooking); generation gap in the family: problems and solutions”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_4_l1_1",
                "title": "English Teen Explorer Magazine: Theme 4: Famıly Lıfe & Home",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare and get ready for listen...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare and get ready for listening (to)/watching about the current content on “family life and home with family members’ hobbies (sports, books, films, music, cooking); generation gap in the family: problems and solutions”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_4_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_4_2",
            "code": "ENG.7.4.R1",
            "title": "Students can prepare for reading the content on “family life and home with family members’ hobbies (sports, books, films, music, cooking); generation gap in the family: problems and solutions” efficiently and effectively.",
            "description": "Theme 4: Famıly Lıfe &amp; Home kapsamında Students can prepare for reading the content on “family life and home with family members’ hobbies (sports, books, films, music, cooking); generation gap in the family: problems and solutions” efficiently and effectively. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_4_r1_1",
                "title": "English Teen Explorer Magazine: Theme 4: Famıly Lıfe & Home",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare for reading the content ...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare for reading the content on “family life and home with family members’ hobbies (sports, books, films, music, cooking); generation gap in the family: problems and solutions” efficiently and effectively.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_4_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_4_3",
            "code": "ENG.7.4.W1",
            "title": "Students can prepare for writing efficiently and accurately based on the current content about “family life and home with family members’ hobbies (sports, books, films, music, cooking); generation gap in the family: problems and solutions”.",
            "description": "Theme 4: Famıly Lıfe &amp; Home kapsamında Students can prepare for writing efficiently and accurately based on the current content about “family life and home with family members’ hobbies (sports, books, films, music, cooking); generation gap in the family: problems and solutions”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_4_w1_1",
                "title": "English Teen Explorer Magazine: Theme 4: Famıly Lıfe & Home",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare for writing efficiently ...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare for writing efficiently and accurately based on the current content about “family life and home with family members’ hobbies (sports, books, films, music, cooking); generation gap in the family: problems and solutions”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_4_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_4_4",
            "code": "ENG.7.4.S1",
            "title": "Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “family life and home with family members’ hobbies (sports, books, films, music, cooking); generation gap in the family: problems and solutions”.",
            "description": "Theme 4: Famıly Lıfe &amp; Home kapsamında Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “family life and home with family members’ hobbies (sports, books, films, music, cooking); generation gap in the family: problems and solutions”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_4_s1_1",
                "title": "English Teen Explorer Magazine: Theme 4: Famıly Lıfe & Home",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare themselves to speak mean...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “family life and home with family members’ hobbies (sports, books, films, music, cooking); generation gap in the family: problems and solutions”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_4_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      },
      {
        "unit": "Theme 5: Lıfe In The Neıghbourhood &amp; Cıty And Socıal Lıfe",
        "intro": "This theme is centred on the concept of “life in the neighbourhood and city and social life” and covers the sub-themes of “public services in the neighbourhood and city; life in different kinds of cities”. These components (sub-themes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_7_5_1",
            "code": "ENG.7.5.L1",
            "title": "Students can prepare and get ready for listening (to)/watching about the current content on “life in the neighbourhood and city including social life with public services in the neighbourhood and city; life in different kinds of cities”.",
            "description": "Theme 5: Lıfe In The Neıghbourhood &amp; Cıty And Socıal Lıfe kapsamında Students can prepare and get ready for listening (to)/watching about the current content on “life in the neighbourhood and city including social life with public services in the neighbourhood and city; life in different kinds of cities”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_5_l1_1",
                "title": "English Teen Explorer Magazine: Theme 5: Lıfe In The Neıghbourhood & Cıty And Socıal Lıfe",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare and get ready for listen...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare and get ready for listening (to)/watching about the current content on “life in the neighbourhood and city including social life with public services in the neighbourhood and city; life in different kinds of cities”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_5_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_5_2",
            "code": "ENG.7.5.R1",
            "title": "Students can prepare for reading the content on “life in the neighbourhood and city including social life with public services in the neighbourhood and city; life in different kinds of cities” efficiently and effectively.",
            "description": "Theme 5: Lıfe In The Neıghbourhood &amp; Cıty And Socıal Lıfe kapsamında Students can prepare for reading the content on “life in the neighbourhood and city including social life with public services in the neighbourhood and city; life in different kinds of cities” efficiently and effectively. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_5_r1_1",
                "title": "English Teen Explorer Magazine: Theme 5: Lıfe In The Neıghbourhood & Cıty And Socıal Lıfe",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare for reading the content ...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare for reading the content on “life in the neighbourhood and city including social life with public services in the neighbourhood and city; life in different kinds of cities” efficiently and effectively.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_5_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_5_3",
            "code": "ENG.7.5.W1",
            "title": "Students can prepare for writing efficiently and accurately based on the current content about “life in the neighbourhood and city including social life with public services in the neighbourhood and city; life in different kinds of cities”.",
            "description": "Theme 5: Lıfe In The Neıghbourhood &amp; Cıty And Socıal Lıfe kapsamında Students can prepare for writing efficiently and accurately based on the current content about “life in the neighbourhood and city including social life with public services in the neighbourhood and city; life in different kinds of cities”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_5_w1_1",
                "title": "English Teen Explorer Magazine: Theme 5: Lıfe In The Neıghbourhood & Cıty And Socıal Lıfe",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare for writing efficiently ...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare for writing efficiently and accurately based on the current content about “life in the neighbourhood and city including social life with public services in the neighbourhood and city; life in different kinds of cities”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_5_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_5_4",
            "code": "ENG.7.5.S1",
            "title": "Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “life in the neighbourhood and city including social life with public services in the neighbourhood and city; life in different kinds of cities”.",
            "description": "Theme 5: Lıfe In The Neıghbourhood &amp; Cıty And Socıal Lıfe kapsamında Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “life in the neighbourhood and city including social life with public services in the neighbourhood and city; life in different kinds of cities”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_5_s1_1",
                "title": "English Teen Explorer Magazine: Theme 5: Lıfe In The Neıghbourhood & Cıty And Socıal Lıfe",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare themselves to speak mean...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “life in the neighbourhood and city including social life with public services in the neighbourhood and city; life in different kinds of cities”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_5_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      },
      {
        "unit": "Theme 6: Lıfe In The World &amp; Culture",
        "intro": "This theme is centred on the concept of “life in the world and culture” and covers the sub-themes of “capitals, landmarks, famous places, and activities in capitals; sports events in different parts of the world”. These components (subthemes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_7_6_1",
            "code": "ENG.7.6.L1",
            "title": "Students can prepare and get ready for listening (to)/watching about the current content on “life in the world and culture with capitals, landmarks, famous places, and activities in capitals; sports events in different parts of the world”.",
            "description": "Theme 6: Lıfe In The World &amp; Culture kapsamında Students can prepare and get ready for listening (to)/watching about the current content on “life in the world and culture with capitals, landmarks, famous places, and activities in capitals; sports events in different parts of the world”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_6_l1_1",
                "title": "English Teen Explorer Magazine: Theme 6: Lıfe In The World & Culture",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare and get ready for listen...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare and get ready for listening (to)/watching about the current content on “life in the world and culture with capitals, landmarks, famous places, and activities in capitals; sports events in different parts of the world”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_6_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_6_2",
            "code": "ENG.7.6.R1",
            "title": "Students can prepare for reading the content on “life in the world and culture with capitals, landmarks, famous places, and activities in capitals; sports events in different parts of the world” efficiently and effectively.",
            "description": "Theme 6: Lıfe In The World &amp; Culture kapsamında Students can prepare for reading the content on “life in the world and culture with capitals, landmarks, famous places, and activities in capitals; sports events in different parts of the world” efficiently and effectively. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_6_r1_1",
                "title": "English Teen Explorer Magazine: Theme 6: Lıfe In The World & Culture",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare for reading the content ...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare for reading the content on “life in the world and culture with capitals, landmarks, famous places, and activities in capitals; sports events in different parts of the world” efficiently and effectively.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_6_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_6_3",
            "code": "ENG.7.6.W1",
            "title": "Students can prepare for writing efficiently and accurately based on the current content about “life in the world and culture with capitals, landmarks, famous places, and activities in capitals; sports events in different parts of the world” .",
            "description": "Theme 6: Lıfe In The World &amp; Culture kapsamında Students can prepare for writing efficiently and accurately based on the current content about “life in the world and culture with capitals, landmarks, famous places, and activities in capitals; sports events in different parts of the world” . becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_6_w1_1",
                "title": "English Teen Explorer Magazine: Theme 6: Lıfe In The World & Culture",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare for writing efficiently ...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare for writing efficiently and accurately based on the current content about “life in the world and culture with capitals, landmarks, famous places, and activities in capitals; sports events in different parts of the world” .\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_6_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_6_4",
            "code": "ENG.7.6.S1",
            "title": "Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “life in the world and culture with capitals, landmarks, famous places, and activities in capitals; sports events in different parts of the world”.",
            "description": "Theme 6: Lıfe In The World &amp; Culture kapsamında Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “life in the world and culture with capitals, landmarks, famous places, and activities in capitals; sports events in different parts of the world”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_6_s1_1",
                "title": "English Teen Explorer Magazine: Theme 6: Lıfe In The World & Culture",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare themselves to speak mean...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “life in the world and culture with capitals, landmarks, famous places, and activities in capitals; sports events in different parts of the world”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_6_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      },
      {
        "unit": "Theme 7: Lıfe In Nature",
        "intro": "This theme is centred on the concept of “life in nature” and covers the subthemes of “animals and natural resources in nature; protecting animals and nature”. These components (sub-themes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_7_7_1",
            "code": "ENG.7.7.L1",
            "title": "Students can prepare and get ready for listening (to)/watching about the current content on “life in nature with animals and natural resources in nature; protecting animals and nature”.",
            "description": "Theme 7: Lıfe In Nature kapsamında Students can prepare and get ready for listening (to)/watching about the current content on “life in nature with animals and natural resources in nature; protecting animals and nature”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_7_l1_1",
                "title": "English Teen Explorer Magazine: Theme 7: Lıfe In Nature",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare and get ready for listen...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare and get ready for listening (to)/watching about the current content on “life in nature with animals and natural resources in nature; protecting animals and nature”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_7_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_7_2",
            "code": "ENG.7.7.R1",
            "title": "Students can prepare for reading the content on “life in nature with animals and natural resources in nature; protecting animals and nature” efficiently and effectively.",
            "description": "Theme 7: Lıfe In Nature kapsamında Students can prepare for reading the content on “life in nature with animals and natural resources in nature; protecting animals and nature” efficiently and effectively. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_7_r1_1",
                "title": "English Teen Explorer Magazine: Theme 7: Lıfe In Nature",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare for reading the content ...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare for reading the content on “life in nature with animals and natural resources in nature; protecting animals and nature” efficiently and effectively.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_7_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_7_3",
            "code": "ENG.7.7.W1",
            "title": "Students can prepare for writing efficiently and accurately based on the current content about “life in nature with animals and natural resources in nature; protecting animals and nature”.",
            "description": "Theme 7: Lıfe In Nature kapsamında Students can prepare for writing efficiently and accurately based on the current content about “life in nature with animals and natural resources in nature; protecting animals and nature”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_7_w1_1",
                "title": "English Teen Explorer Magazine: Theme 7: Lıfe In Nature",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare for writing efficiently ...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare for writing efficiently and accurately based on the current content about “life in nature with animals and natural resources in nature; protecting animals and nature”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_7_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_7_4",
            "code": "ENG.7.7.S1",
            "title": "Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “life in nature with animals and natural resources in nature; protecting animals and nature”.",
            "description": "Theme 7: Lıfe In Nature kapsamında Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “life in nature with animals and natural resources in nature; protecting animals and nature”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_7_s1_1",
                "title": "English Teen Explorer Magazine: Theme 7: Lıfe In Nature",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare themselves to speak mean...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “life in nature with animals and natural resources in nature; protecting animals and nature”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_7_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      },
      {
        "unit": "Theme 8: Lıfe In The Unıverse &amp; Future",
        "intro": "This theme is centred on the concept of “life in the universe and future” and covers the sub-themes of “space technology; life in the future with robots”. These components (sub-themes) are integrated into the learning process through the contextualised use of target vocabulary, grammatical structures, phonological features, and social language expressions. The learning and teaching activities are designed to be meaningful, collaborative, and communicative, and are tailored to align with the learners’ developmental level, interests, needs, and preferences. The ultimate aim of this theme is to equip learners with the knowledge, skills, and experiences needed to effectively use English in their daily lives, both within and beyond the school environment.",
        "outcomes": [
          {
            "id": "ingilizce_7_8_1",
            "code": "ENG.7.8.L1",
            "title": "Students can prepare and get ready for listening (to)/watching about the current content on “life in the universe and future with space technology; life in the future with robots”.",
            "description": "Theme 8: Lıfe In The Unıverse &amp; Future kapsamında Students can prepare and get ready for listening (to)/watching about the current content on “life in the universe and future with space technology; life in the future with robots”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_8_l1_1",
                "title": "English Teen Explorer Magazine: Theme 8: Lıfe In The Unıverse & Future",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare and get ready for listen...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare and get ready for listening (to)/watching about the current content on “life in the universe and future with space technology; life in the future with robots”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_8_l1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_8_2",
            "code": "ENG.7.8.R1",
            "title": "Students can prepare for reading the content on “life in the universe and future with space technology; life in the future with robots” efficiently and effectively.",
            "description": "Theme 8: Lıfe In The Unıverse &amp; Future kapsamında Students can prepare for reading the content on “life in the universe and future with space technology; life in the future with robots” efficiently and effectively. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_8_r1_1",
                "title": "English Teen Explorer Magazine: Theme 8: Lıfe In The Unıverse & Future",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare for reading the content ...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare for reading the content on “life in the universe and future with space technology; life in the future with robots” efficiently and effectively.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_8_r1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_8_3",
            "code": "ENG.7.8.W1",
            "title": "Students can prepare for writing efficiently and accurately based on the current content about “life in the universe and future with space technology; life in the future with robots”.",
            "description": "Theme 8: Lıfe In The Unıverse &amp; Future kapsamında Students can prepare for writing efficiently and accurately based on the current content about “life in the universe and future with space technology; life in the future with robots”. becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_8_w1_1",
                "title": "English Teen Explorer Magazine: Theme 8: Lıfe In The Unıverse & Future",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare for writing efficiently ...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare for writing efficiently and accurately based on the current content about “life in the universe and future with space technology; life in the future with robots”.\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_8_w1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_7_8_4",
            "code": "ENG.7.8.S1",
            "title": "Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “life in the universe and future with space technology; life in the future with robots”.&nbsp;",
            "description": "Theme 8: Lıfe In The Unıverse &amp; Future kapsamında Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “life in the universe and future with space technology; life in the future with robots”.&nbsp; becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_eng_7_8_s1_1",
                "title": "English Teen Explorer Magazine: Theme 8: Lıfe In The Unıverse & Future",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can prepare themselves to speak mean...\".",
                "aiPrompt": "You are an encouraging English coach for 7th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can prepare themselves to speak meaningfully, fluently, and efficiently about the current content on “life in the universe and future with space technology; life in the future with robots”.&nbsp;\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_7_8_s1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      }
    ],
    "8": [
      {
        "unit": "Theme 1: Friendship & Personal Life",
        "outcomes": [
          {
            "id": "ingilizce_8_1_1",
            "code": "ENG.8.1.1",
            "title": "Students can accept and refuse invitations giving reasons",
            "description": "Making offers, accepting and refusing politely in personal communication.",
            "templates": [
              {
                "id": "tmpl_eng_8_1_1_1",
                "title": "English Teen Explorer Magazine: Theme 1: Friendship & Personal Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can accept and refuse invitations gi...\".",
                "aiPrompt": "You are an encouraging English coach for 8th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can accept and refuse invitations giving reasons\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_8_1_1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          },
          {
            "id": "ingilizce_8_1_2",
            "code": "ENG.8.1.2",
            "title": "Students can describe personal characteristics and habits",
            "description": "Expressing preferences and personal traits in everyday English.",
            "templates": [
              {
                "id": "tmpl_eng_8_1_2_1",
                "title": "English Teen Explorer Magazine: Theme 1: Friendship & Personal Life",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can describe personal characteristic...\".",
                "aiPrompt": "You are an encouraging English coach for 8th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can describe personal characteristics and habits\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_8_1_2_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      },
      {
        "unit": "Theme 2: Teen Life & Science",
        "outcomes": [
          {
            "id": "ingilizce_8_2_1",
            "code": "ENG.8.2.1",
            "title": "Students can discuss scientific achievements and technological inventions",
            "description": "Expressing opinions about science, future inventions, and daily routines.",
            "templates": [
              {
                "id": "tmpl_eng_8_2_1_1",
                "title": "English Teen Explorer Magazine: Theme 2: Teen Life & Science",
                "projectType": "newspaper",
                "description": "Create an illustrated English newsletter with articles, dialogues, and fun facts related to \"Students can discuss scientific achievements ...\".",
                "aiPrompt": "You are an encouraging English coach for 8th grade students following the Maarif Model. Help the student practice target vocabulary and expressions for \"Students can discuss scientific achievements and technological inventions\" through friendly interactive questions."
              },
              {
                "id": "tmpl_eng_8_2_1_2",
                "title": "Illustrated English Comic Strip: Everyday Conversations",
                "projectType": "comic",
                "description": "Write a 4-panel English dialogue between characters applying the theme's key phrases.",
                "aiPrompt": "Guide the student to write authentic, level-appropriate English dialogues and captions without writing it for them."
              }
            ]
          }
        ]
      }
    ]
  },
  "din": {
    "5": [
      {
        "unit": "1. Ünite: Allah İnancı",
        "intro": "Bu ünitenin teması inançtır. Ünitede İslam dininin temeli olan Allah (cc) inancı konusu ele alınmaktadır. Öğrencilerin evrendeki mükemmel düzene ilişkin akıl yürütmeleri, bu düzeni fark ederek Allah’ın (cc) varlığı ve birliği hakkında gözleme dayalı tahminde bulunmaları, tevhit kavramı ve Allah’ın (cc) güzel isimleri hakkında kaynaklardan bilgi toplamaları amaçlanmaktadır. İhlas suresini ve bu surenin anlamını okuyarak yorumlamaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "din_5_1_1",
            "code": "DKAB.5.1.1",
            "title": "Evrendeki mükemmel düzene ilişkin akıl yürütebilme",
            "description": "1. Ünite: Allah İnancı kapsamında Evrendeki mükemmel düzene ilişkin akıl yürütebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_5_1_1_1",
                "title": "Allah İnancı Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Evrendeki mükemmel düzene ilişkin akıl yürütebilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Evrendeki mükemmel düzene ilişkin akıl yürütebilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_5_1_1_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Evrendeki mükemmel düzene ilişkin akıl yürütebilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_5_1_2",
            "code": "DKAB.5.1.2",
            "title": "Evrendeki mükemmel düzeni gözlem yoluyla fark edip Allah’ın (cc) varlığı ve birliğini gözleme dayalı tahmin edebilme",
            "description": "1. Ünite: Allah İnancı kapsamında Evrendeki mükemmel düzeni gözlem yoluyla fark edip Allah’ın (cc) varlığı ve birliğini gözleme dayalı tahmin edebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_5_1_2_1",
                "title": "Allah İnancı Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Evrendeki mükemmel düzeni gözlem yoluyla fark edip Allah’ın (cc) varlığı ve birliğini gözleme dayalı tahmin edebilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Evrendeki mükemmel düzeni gözlem yoluyla fark edip Allah’ın (cc) varlığı ve birliğini gözleme dayalı tahmin edebilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_5_1_2_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Evrendeki mükemmel düzeni gözlem yoluyla fark edip Allah’ın (cc) varlığı ve birliğini gözleme dayalı tahmin edebilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_5_1_3",
            "code": "DKAB.5.1.3",
            "title": "Allah’ın (cc) güzel isimleri hakkında bilgi toplayabilme",
            "description": "1. Ünite: Allah İnancı kapsamında Allah’ın (cc) güzel isimleri hakkında bilgi toplayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_5_1_3_1",
                "title": "Allah İnancı Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Allah’ın (cc) güzel isimleri hakkında bilgi toplayabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Allah’ın (cc) güzel isimleri hakkında bilgi toplayabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_5_1_3_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Allah’ın (cc) güzel isimleri hakkında bilgi toplayabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_5_1_4",
            "code": "DKAB.5.1.4",
            "title": "İhlas suresini ve bu surenin anlamını okuyarak yorumlayabilme",
            "description": "1. Ünite: Allah İnancı kapsamında İhlas suresini ve bu surenin anlamını okuyarak yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_5_1_4_1",
                "title": "Allah İnancı Araştırma Dosyası",
                "projectType": "report",
                "description": "\"İhlas suresini ve bu surenin anlamını okuyarak yorumlayabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"İhlas suresini ve bu surenin anlamını okuyarak yorumlayabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_5_1_4_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"İhlas suresini ve bu surenin anlamını okuyarak yorumlayabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "2. Ünite: Namaz",
        "intro": "Ünitenin teması ibadettir. Bu ünitede İslam’ın ibadet esasları içerisinde yer alan namaz konusu ele alınmaktadır. Öğrencilerin namaz ibadetini özetlemeleri, namaza hazırlık ve namazın kılınış şartlarını inceleyerek namazın kılınışını gözlemlemeleri, namaz ibadetinin insana kazandırdığı değerler hakkında düşünmeleri amaçlanmaktadır. Tahiyyat duasını ve bu duanın anlamını okuyarak yorumlamaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "din_5_2_1",
            "code": "DKAB.5.2.1",
            "title": "Namaz ibadetini özetleyebilme",
            "description": "2. Ünite: Namaz kapsamında Namaz ibadetini özetleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_5_2_1_1",
                "title": "Namaz Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Namaz ibadetini özetleyebilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Namaz ibadetini özetleyebilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_5_2_1_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Namaz ibadetini özetleyebilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_5_2_2",
            "code": "DKAB.5.2.2",
            "title": "Namazın kılınışını gözlemleyebilme",
            "description": "2. Ünite: Namaz kapsamında Namazın kılınışını gözlemleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_5_2_2_1",
                "title": "Namaz Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Namazın kılınışını gözlemleyebilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Namazın kılınışını gözlemleyebilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_5_2_2_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Namazın kılınışını gözlemleyebilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_5_2_3",
            "code": "DKAB.5.2.3",
            "title": "Namazın insan hayatına etkileri hakkında düşünebilme",
            "description": "2. Ünite: Namaz kapsamında Namazın insan hayatına etkileri hakkında düşünebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_5_2_3_1",
                "title": "Namaz Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Namazın insan hayatına etkileri hakkında düşünebilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Namazın insan hayatına etkileri hakkında düşünebilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_5_2_3_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Namazın insan hayatına etkileri hakkında düşünebilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_5_2_4",
            "code": "DKAB.5.2.4",
            "title": "Tahiyyat duasını ve bu duanın anlamını okuyarak yorumlayabilme",
            "description": "2. Ünite: Namaz kapsamında Tahiyyat duasını ve bu duanın anlamını okuyarak yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_5_2_4_1",
                "title": "Namaz Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Tahiyyat duasını ve bu duanın anlamını okuyarak yorumlayabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Tahiyyat duasını ve bu duanın anlamını okuyarak yorumlayabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_5_2_4_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Tahiyyat duasını ve bu duanın anlamını okuyarak yorumlayabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "3. Ünite: Kur’an-ı Kerim",
        "intro": "Ünitenin teması din ve hayattır. Bu ünitede Kur’an-ı Kerim’in tanımı, iç düzeni, temel özellikleri ve ana konuları ele alınmaktadır. Öğrencilerin Kur’an-ı Kerim’in iç düzenini çözümlemeleri, temel konuları hakkında bilgi toplamaları, ana konularını sınıflandırılmaları amaçlanmaktadır. Kevser suresini ve bu surenin anlamını okuyarak yorumlamaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "din_5_3_1",
            "code": "DKAB.5.3.1",
            "title": "Kur’an-ı Kerim’in iç düzenini çözümleyebilme",
            "description": "3. Ünite: Kur’an-ı Kerim kapsamında Kur’an-ı Kerim’in iç düzenini çözümleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_5_3_1_1",
                "title": "Kur’an-ı Kerim Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Kur’an-ı Kerim’in iç düzenini çözümleyebilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Kur’an-ı Kerim’in iç düzenini çözümleyebilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_5_3_1_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Kur’an-ı Kerim’in iç düzenini çözümleyebilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_5_3_2",
            "code": "DKAB.5.3.2",
            "title": "Kur’an-ı Kerim’in temel özellikleri hakkında bilgi toplayabilme",
            "description": "3. Ünite: Kur’an-ı Kerim kapsamında Kur’an-ı Kerim’in temel özellikleri hakkında bilgi toplayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_5_3_2_1",
                "title": "Kur’an-ı Kerim Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Kur’an-ı Kerim’in temel özellikleri hakkında bilgi toplayabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Kur’an-ı Kerim’in temel özellikleri hakkında bilgi toplayabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_5_3_2_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Kur’an-ı Kerim’in temel özellikleri hakkında bilgi toplayabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_5_3_3",
            "code": "DKAB.5.3.3",
            "title": "Kuran-ı Kerim’in ana konularını sınıflandırabilme",
            "description": "3. Ünite: Kur’an-ı Kerim kapsamında Kuran-ı Kerim’in ana konularını sınıflandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_5_3_3_1",
                "title": "Kur’an-ı Kerim Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Kuran-ı Kerim’in ana konularını sınıflandırabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Kuran-ı Kerim’in ana konularını sınıflandırabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_5_3_3_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Kuran-ı Kerim’in ana konularını sınıflandırabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_5_3_4",
            "code": "DKAB.5.3.4",
            "title": "Kevser suresini ve bu surenin anlamını okuyarak yorumlayabilme",
            "description": "3. Ünite: Kur’an-ı Kerim kapsamında Kevser suresini ve bu surenin anlamını okuyarak yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_5_3_4_1",
                "title": "Kur’an-ı Kerim Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Kevser suresini ve bu surenin anlamını okuyarak yorumlayabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Kevser suresini ve bu surenin anlamını okuyarak yorumlayabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_5_3_4_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Kevser suresini ve bu surenin anlamını okuyarak yorumlayabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "4. Ünite: Peygamber Kıssaları",
        "intro": "Bu ünitenin teması Kur’an ve peygamberdir. Ünitede peygamber kıssaları ele alınmaktadır. Öğrencilerin peygamberlik hakkında akıl yürütmeleri; Hz. Nuh, Hz. İbrahim, Hz. Musa ve Hz. İsa’nın kıssalarını sentezlemeleri amaçlanmaktadır. Kureyş suresini ve bu surenin anlamını okuyarak yorumlamaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "din_5_4_1",
            "code": "DKAB.5.4.1",
            "title": "Peygamberlik hakkında akıl yürütebilme",
            "description": "4. Ünite: Peygamber Kıssaları kapsamında Peygamberlik hakkında akıl yürütebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_5_4_1_1",
                "title": "Peygamber Kıssaları Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Peygamberlik hakkında akıl yürütebilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Peygamberlik hakkında akıl yürütebilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_5_4_1_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Peygamberlik hakkında akıl yürütebilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_5_4_2",
            "code": "DKAB.5.4.2",
            "title": "Peygamber kıssalarında verilen öğütleri sentezleyebilme",
            "description": "4. Ünite: Peygamber Kıssaları kapsamında Peygamber kıssalarında verilen öğütleri sentezleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_5_4_2_1",
                "title": "Peygamber Kıssaları Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Peygamber kıssalarında verilen öğütleri sentezleyebilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Peygamber kıssalarında verilen öğütleri sentezleyebilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_5_4_2_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Peygamber kıssalarında verilen öğütleri sentezleyebilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_5_4_3",
            "code": "DKAB.5.4.3",
            "title": "Kureyş suresini ve bu surenin anlamını okuyarak yorumlayabilme",
            "description": "4. Ünite: Peygamber Kıssaları kapsamında Kureyş suresini ve bu surenin anlamını okuyarak yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_5_4_3_1",
                "title": "Peygamber Kıssaları Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Kureyş suresini ve bu surenin anlamını okuyarak yorumlayabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Kureyş suresini ve bu surenin anlamını okuyarak yorumlayabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_5_4_3_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Kureyş suresini ve bu surenin anlamını okuyarak yorumlayabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "5. Ünite: Mimarimizde Dinî Motifler",
        "intro": "Bu ünitenin teması kültürdür. Ünitede mimarimizde dinî motifler ele alınmaktadır. Öğrencilerin dinin mimariye etkisini çözümlemeleri, camilerin iç ve dış bölümlerini sınıflandırmaları ve kültürümüzde yer alan cami örneklerini karşılaştırmaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "din_5_5_1",
            "code": "DKAB.5.5.1",
            "title": "Dinin mimarimize etkisini çözümleyebilme",
            "description": "5. Ünite: Mimarimizde Dinî Motifler kapsamında Dinin mimarimize etkisini çözümleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_5_5_1_1",
                "title": "Mimarimizde Dinî Motifler Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Dinin mimarimize etkisini çözümleyebilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Dinin mimarimize etkisini çözümleyebilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_5_5_1_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Dinin mimarimize etkisini çözümleyebilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_5_5_2",
            "code": "DKAB.5.5.2",
            "title": "Camilerin bölümlerini tanıyabilme",
            "description": "5. Ünite: Mimarimizde Dinî Motifler kapsamında Camilerin bölümlerini tanıyabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_5_5_2_1",
                "title": "Mimarimizde Dinî Motifler Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Camilerin bölümlerini tanıyabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Camilerin bölümlerini tanıyabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_5_5_2_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Camilerin bölümlerini tanıyabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_5_5_3",
            "code": "DKAB.5.5.3",
            "title": "Kültürümüzde yer alan cami örneklerini karşılaştırabilme",
            "description": "5. Ünite: Mimarimizde Dinî Motifler kapsamında Kültürümüzde yer alan cami örneklerini karşılaştırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_5_5_3_1",
                "title": "Mimarimizde Dinî Motifler Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Kültürümüzde yer alan cami örneklerini karşılaştırabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Kültürümüzde yer alan cami örneklerini karşılaştırabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_5_5_3_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Kültürümüzde yer alan cami örneklerini karşılaştırabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          }
        ]
      }
    ],
    "6": [
      {
        "unit": "1. Ünite: Peygamber Ve İlahi Kitap İnancı",
        "intro": "Bu ünitenin teması inançtır. Ünitede İslam’ın temel esaslarından peygamber ve ilahi kitap inancı konusu ele alınmaktadır. Öğrencilerin; peygamberlerin görevleri ve özellikleri hakkında bilgi toplamaları, peygamberlerin insanlara örnek olması ve vahyin gönderiliş amacı konularını yapılandırmaları, ilahi kitaplar ve bu kitapların indirildiği peygamberler hakkındaki bilgileri çözümlemeleri amaçlanmaktadır. Felak suresini ve bu surenin anlamını okuyarak yorumlamaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "din_6_1_1",
            "code": "DKAB.6.1.1",
            "title": "Peygamberlerin insanlara rehber olarak gönderilmesi hakkında bilgi toplayabilme",
            "description": "1. Ünite: Peygamber Ve İlahi Kitap İnancı kapsamında Peygamberlerin insanlara rehber olarak gönderilmesi hakkında bilgi toplayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_6_1_1_1",
                "title": "Peygamber Ve İlahi Kitap İnancı Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Peygamberlerin insanlara rehber olarak gönderilmesi hakkında bilgi toplayabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Peygamberlerin insanlara rehber olarak gönderilmesi hakkında bilgi toplayabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_6_1_1_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Peygamberlerin insanlara rehber olarak gönderilmesi hakkında bilgi toplayabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_6_1_2",
            "code": "DKAB.6.1.2",
            "title": "Vahiylerin insanlara ilettiği mesajları yapılandırabilme",
            "description": "1. Ünite: Peygamber Ve İlahi Kitap İnancı kapsamında Vahiylerin insanlara ilettiği mesajları yapılandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_6_1_2_1",
                "title": "Peygamber Ve İlahi Kitap İnancı Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Vahiylerin insanlara ilettiği mesajları yapılandırabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Vahiylerin insanlara ilettiği mesajları yapılandırabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_6_1_2_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Vahiylerin insanlara ilettiği mesajları yapılandırabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_6_1_3",
            "code": "DKAB.6.1.3",
            "title": "İlahi kitaplarla ilgili bilgileri çözümleyebilme",
            "description": "1. Ünite: Peygamber Ve İlahi Kitap İnancı kapsamında İlahi kitaplarla ilgili bilgileri çözümleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_6_1_3_1",
                "title": "Peygamber Ve İlahi Kitap İnancı Araştırma Dosyası",
                "projectType": "report",
                "description": "\"İlahi kitaplarla ilgili bilgileri çözümleyebilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"İlahi kitaplarla ilgili bilgileri çözümleyebilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_6_1_3_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"İlahi kitaplarla ilgili bilgileri çözümleyebilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_6_1_4",
            "code": "DKAB.6.1.4",
            "title": "Felak suresini ve bu surenin anlamını okuyarak yorumlayabilme",
            "description": "1. Ünite: Peygamber Ve İlahi Kitap İnancı kapsamında Felak suresini ve bu surenin anlamını okuyarak yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_6_1_4_1",
                "title": "Peygamber Ve İlahi Kitap İnancı Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Felak suresini ve bu surenin anlamını okuyarak yorumlayabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Felak suresini ve bu surenin anlamını okuyarak yorumlayabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_6_1_4_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Felak suresini ve bu surenin anlamını okuyarak yorumlayabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "2. Ünite: Ramazan Ve Oruç",
        "intro": "Bu ünitenin teması ibadettir. Ünitede, ramazan ayı ve oruç ibadeti ele alınmaktadır. Öğrencilerin ramazan ayının oruç ve Kur’an ayı olduğunu çözümlemeleri, oruç ibadeti ve önemi ile ilgili bilgi toplamaları, oruç ibadetinin bireye ve topluma kazandırdıklarını yapılandırmaları amaçlanmaktadır. İftar duasını ve bu duanın anlamını okuyarak yorumlamaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "din_6_2_1",
            "code": "DKAB.6.2.1",
            "title": "Ramazan ayının oruç ve Kur’an ayı olduğunu çözümleyebilme",
            "description": "2. Ünite: Ramazan Ve Oruç kapsamında Ramazan ayının oruç ve Kur’an ayı olduğunu çözümleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_6_2_1_1",
                "title": "Ramazan Ve Oruç Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Ramazan ayının oruç ve Kur’an ayı olduğunu çözümleyebilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Ramazan ayının oruç ve Kur’an ayı olduğunu çözümleyebilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_6_2_1_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Ramazan ayının oruç ve Kur’an ayı olduğunu çözümleyebilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_6_2_2",
            "code": "DKAB.6.2.2",
            "title": "Oruç ibadeti hakkında bilgi toplayabilme",
            "description": "2. Ünite: Ramazan Ve Oruç kapsamında Oruç ibadeti hakkında bilgi toplayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_6_2_2_1",
                "title": "Ramazan Ve Oruç Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Oruç ibadeti hakkında bilgi toplayabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Oruç ibadeti hakkında bilgi toplayabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_6_2_2_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Oruç ibadeti hakkında bilgi toplayabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_6_2_3",
            "code": "DKAB.6.2.3",
            "title": "Oruç ibadetinin insana kazandırdıklarını yapılandırabilme",
            "description": "2. Ünite: Ramazan Ve Oruç kapsamında Oruç ibadetinin insana kazandırdıklarını yapılandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_6_2_3_1",
                "title": "Ramazan Ve Oruç Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Oruç ibadetinin insana kazandırdıklarını yapılandırabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Oruç ibadetinin insana kazandırdıklarını yapılandırabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_6_2_3_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Oruç ibadetinin insana kazandırdıklarını yapılandırabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_6_2_4",
            "code": "DKAB.6.2.4",
            "title": "İftar duasını ve bu duanın anlamını okuyarak yorumlayabilme",
            "description": "2. Ünite: Ramazan Ve Oruç kapsamında İftar duasını ve bu duanın anlamını okuyarak yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_6_2_4_1",
                "title": "Ramazan Ve Oruç Araştırma Dosyası",
                "projectType": "report",
                "description": "\"İftar duasını ve bu duanın anlamını okuyarak yorumlayabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"İftar duasını ve bu duanın anlamını okuyarak yorumlayabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_6_2_4_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"İftar duasını ve bu duanın anlamını okuyarak yorumlayabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "3. Ünite: Ahlaki Davranışlar",
        "intro": "Bu ünitenin teması din ve hayattır. Ünitede ahlaki davranışlar ele alınmaktadır. Öğrencilerin; doğru sözlü olmayı kendi hayatlarına yansıtmaları, merhametli olmanın bireysel ve toplumsal faydalarını yorumlamaları, adap ve nezaket kurallarını özetlemeleri, vatanı sevmenin önemi hakkında çıkarım yapmaları amaçlanmaktadır. Kunut dualarını ve bu duaların anlamlarını okuyarak yorumlamaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "din_6_3_1",
            "code": "DKAB.6.3.1",
            "title": "Doğru sözlü olmayı kendi hayatına yansıtabilme",
            "description": "3. Ünite: Ahlaki Davranışlar kapsamında Doğru sözlü olmayı kendi hayatına yansıtabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_6_3_1_1",
                "title": "Ahlaki Davranışlar Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Doğru sözlü olmayı kendi hayatına yansıtabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Doğru sözlü olmayı kendi hayatına yansıtabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_6_3_1_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Doğru sözlü olmayı kendi hayatına yansıtabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_6_3_2",
            "code": "DKAB.6.3.2",
            "title": "Merhametli olmayı yorumlayabilme",
            "description": "3. Ünite: Ahlaki Davranışlar kapsamında Merhametli olmayı yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_6_3_2_1",
                "title": "Ahlaki Davranışlar Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Merhametli olmayı yorumlayabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Merhametli olmayı yorumlayabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_6_3_2_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Merhametli olmayı yorumlayabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_6_3_3",
            "code": "DKAB.6.3.3",
            "title": "Adap ve nezaket kurallarını özetleyebilme",
            "description": "3. Ünite: Ahlaki Davranışlar kapsamında Adap ve nezaket kurallarını özetleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_6_3_3_1",
                "title": "Ahlaki Davranışlar Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Adap ve nezaket kurallarını özetleyebilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Adap ve nezaket kurallarını özetleyebilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_6_3_3_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Adap ve nezaket kurallarını özetleyebilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_6_3_4",
            "code": "DKAB.6.3.4",
            "title": "Vatanını sevmenin önemi hakkında çıkarım yapabilme",
            "description": "3. Ünite: Ahlaki Davranışlar kapsamında Vatanını sevmenin önemi hakkında çıkarım yapabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_6_3_4_1",
                "title": "Ahlaki Davranışlar Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Vatanını sevmenin önemi hakkında çıkarım yapabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Vatanını sevmenin önemi hakkında çıkarım yapabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_6_3_4_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Vatanını sevmenin önemi hakkında çıkarım yapabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_6_3_5",
            "code": "DKAB.6.3.5",
            "title": "Kunut dualarını ve bu duaların anlamlarını okuyarak yorumlayabilme",
            "description": "3. Ünite: Ahlaki Davranışlar kapsamında Kunut dualarını ve bu duaların anlamlarını okuyarak yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_6_3_5_1",
                "title": "Ahlaki Davranışlar Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Kunut dualarını ve bu duaların anlamlarını okuyarak yorumlayabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Kunut dualarını ve bu duaların anlamlarını okuyarak yorumlayabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_6_3_5_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Kunut dualarını ve bu duaların anlamlarını okuyarak yorumlayabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "4. Ünite: Peygamberliğinden Önce Hz. Muhammed",
        "intro": "Bu ünitenin teması Kur’an ve peygamberdir. Ünitede Hz. Muhammed’in (sav) doğduğu çevre, çocukluğu, gençliği ve ailesiyle ilgili konular tarihsel bağlamda ele alınmaktadır. Öğrencilerin; Hz. Muhammed’in (sav) doğumu ve çocukluk yıllarını yorumlamaları, Hz. Muhammed’in (sav) gençlik yıllarını yapılandırmaları amaçlanmaktadır. Fil suresini ve bu surenin anlamını okuyarak yorumlamaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "din_6_4_1",
            "code": "DKAB.6.4.1",
            "title": "Hz. Muhammed’in (sav) doğduğu çevreyi tarihsel bağlamda değerlendirebilme",
            "description": "4. Ünite: Peygamberliğinden Önce Hz. Muhammed kapsamında Hz. Muhammed’in (sav) doğduğu çevreyi tarihsel bağlamda değerlendirebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_6_4_1_1",
                "title": "Peygamberliğinden Önce Hz. Muhammed Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Hz. Muhammed’in (sav) doğduğu çevreyi tarihsel bağlamda değerlendirebilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Hz. Muhammed’in (sav) doğduğu çevreyi tarihsel bağlamda değerlendirebilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_6_4_1_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Hz. Muhammed’in (sav) doğduğu çevreyi tarihsel bağlamda değerlendirebilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_6_4_2",
            "code": "DKAB.6.4.2",
            "title": "Hz. Muhammed’in (sav) çocukluk yılları hakkında verilen bilgileri yorumlayabilme",
            "description": "4. Ünite: Peygamberliğinden Önce Hz. Muhammed kapsamında Hz. Muhammed’in (sav) çocukluk yılları hakkında verilen bilgileri yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_6_4_2_1",
                "title": "Peygamberliğinden Önce Hz. Muhammed Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Hz. Muhammed’in (sav) çocukluk yılları hakkında verilen bilgileri yorumlayabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Hz. Muhammed’in (sav) çocukluk yılları hakkında verilen bilgileri yorumlayabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_6_4_2_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Hz. Muhammed’in (sav) çocukluk yılları hakkında verilen bilgileri yorumlayabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_6_4_3",
            "code": "DKAB.6.4.3",
            "title": "Hz. Muhammed’in (sav) gençlik yılları hakkında verilen bilgileri yapılandırabilme",
            "description": "4. Ünite: Peygamberliğinden Önce Hz. Muhammed kapsamında Hz. Muhammed’in (sav) gençlik yılları hakkında verilen bilgileri yapılandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_6_4_3_1",
                "title": "Peygamberliğinden Önce Hz. Muhammed Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Hz. Muhammed’in (sav) gençlik yılları hakkında verilen bilgileri yapılandırabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Hz. Muhammed’in (sav) gençlik yılları hakkında verilen bilgileri yapılandırabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_6_4_3_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Hz. Muhammed’in (sav) gençlik yılları hakkında verilen bilgileri yapılandırabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_6_4_4",
            "code": "DKAB.6.4.4",
            "title": "Fil suresini ve bu surenin anlamını okuyarak yorumlayabilme",
            "description": "4. Ünite: Peygamberliğinden Önce Hz. Muhammed kapsamında Fil suresini ve bu surenin anlamını okuyarak yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_6_4_4_1",
                "title": "Peygamberliğinden Önce Hz. Muhammed Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Fil suresini ve bu surenin anlamını okuyarak yorumlayabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Fil suresini ve bu surenin anlamını okuyarak yorumlayabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_6_4_4_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Fil suresini ve bu surenin anlamını okuyarak yorumlayabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "5. Ünite: Kültürümüzdeki Dinî Motifler",
        "intro": "Bu ünitenin teması kültürdür. Ünitede dinin kültüre etkisi ele alınmaktadır. Öğrencilerin gelenek, edebiyat ve musikide dinin etkilerini özetlemeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "din_6_5_1",
            "code": "DKAB.6.5.1",
            "title": "Geleneğimizde, edebiyatımızda ve musikimizde dinin izlerini özetleyebilme",
            "description": "5. Ünite: Kültürümüzdeki Dinî Motifler kapsamında Geleneğimizde, edebiyatımızda ve musikimizde dinin izlerini özetleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_6_5_1_1",
                "title": "Kültürümüzdeki Dinî Motifler Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Geleneğimizde, edebiyatımızda ve musikimizde dinin izlerini özetleyebilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Geleneğimizde, edebiyatımızda ve musikimizde dinin izlerini özetleyebilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_6_5_1_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Geleneğimizde, edebiyatımızda ve musikimizde dinin izlerini özetleyebilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          }
        ]
      }
    ],
    "7": [
      {
        "unit": "1. Ünite: Melek Ve Ahiret İnancı",
        "intro": "Ünitenin teması inançtır. Bu ünitede İslam’ın inanç esasları arasında yer alan melek ve ahiret inancı ele alınmaktadır. Öğrencilerin; Allah’ın (cc) yarattığı varlıklar arasından melekleri sınıflandırmaları, ahiret hayatının aşamalarını çözümlemeleri, melek ve ahiret inancının insan davranışına etkisi hakkında düşünmeleri amaçlanmaktadır. Nâs suresini ve bu surenin anlamını okuyarak yorumlamaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "din_7_1_1",
            "code": "DKAB.7.1.1",
            "title": "Melekleri sınıflandırabilme",
            "description": "1. Ünite: Melek Ve Ahiret İnancı kapsamında Melekleri sınıflandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_7_1_1_1",
                "title": "Melek Ve Ahiret İnancı Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Melekleri sınıflandırabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Melekleri sınıflandırabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_7_1_1_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Melekleri sınıflandırabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_7_1_2",
            "code": "DKAB.7.1.2",
            "title": "Ahiret hayatının aşamalarını çözümleyebilme",
            "description": "1. Ünite: Melek Ve Ahiret İnancı kapsamında Ahiret hayatının aşamalarını çözümleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_7_1_2_1",
                "title": "Melek Ve Ahiret İnancı Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Ahiret hayatının aşamalarını çözümleyebilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Ahiret hayatının aşamalarını çözümleyebilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_7_1_2_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Ahiret hayatının aşamalarını çözümleyebilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_7_1_3",
            "code": "DKAB.7.1.3",
            "title": "Melek ve ahiret inancının insan davranışına etkisi hakkında düşünebilme",
            "description": "1. Ünite: Melek Ve Ahiret İnancı kapsamında Melek ve ahiret inancının insan davranışına etkisi hakkında düşünebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_7_1_3_1",
                "title": "Melek Ve Ahiret İnancı Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Melek ve ahiret inancının insan davranışına etkisi hakkında düşünebilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Melek ve ahiret inancının insan davranışına etkisi hakkında düşünebilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_7_1_3_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Melek ve ahiret inancının insan davranışına etkisi hakkında düşünebilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_7_1_4",
            "code": "DKAB.7.1.4",
            "title": "Nâs suresini ve bu surenin anlamını okuyarak yorumlayabilme",
            "description": "1. Ünite: Melek Ve Ahiret İnancı kapsamında Nâs suresini ve bu surenin anlamını okuyarak yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_7_1_4_1",
                "title": "Melek Ve Ahiret İnancı Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Nâs suresini ve bu surenin anlamını okuyarak yorumlayabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Nâs suresini ve bu surenin anlamını okuyarak yorumlayabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_7_1_4_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Nâs suresini ve bu surenin anlamını okuyarak yorumlayabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "2. Ünite: Hac, Umre Ve Kurban",
        "intro": "Bu ünitenin teması ibadettir. Ünitede hac, umre ve kurban ibadetleri ele alınmaktadır. Öğrencilerin; hacla ilgili kavramlar ve mekânlar hakkında bilgi toplamaları, bu ibadetleri çözümlemeleri, kurbanı Allah’a (cc) yakınlaşma ve yardımlaşma ibadeti olarak tanımlamaları, bu ibadetin kazandırdığı değerleri yapılandırmaları, gözlemlerinden yola çıkarak haccın ve kurbanın kültürümüze yansımaları hakkında tahminde bulunmaları amaçlanmaktadır. Kâfirun suresini ve bu surenin anlamını okuyarak yorumlamaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "din_7_2_1",
            "code": "DKAB.7.2.1",
            "title": "Hac ve umre ibadetlerini inceleyebilme",
            "description": "2. Ünite: Hac, Umre Ve Kurban kapsamında Hac ve umre ibadetlerini inceleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_7_2_1_1",
                "title": "Hac, Umre Ve Kurban Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Hac ve umre ibadetlerini inceleyebilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Hac ve umre ibadetlerini inceleyebilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_7_2_1_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Hac ve umre ibadetlerini inceleyebilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_7_2_2",
            "code": "DKAB.7.2.2",
            "title": "Kurban ibadetini yapılandırabilme",
            "description": "2. Ünite: Hac, Umre Ve Kurban kapsamında Kurban ibadetini yapılandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_7_2_2_1",
                "title": "Hac, Umre Ve Kurban Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Kurban ibadetini yapılandırabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Kurban ibadetini yapılandırabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_7_2_2_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Kurban ibadetini yapılandırabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_7_2_3",
            "code": "DKAB.7.2.3",
            "title": "Hac ve kurban ibadetinin kültürümüze yansımalarını gözleme dayalı tahmin edebilme",
            "description": "2. Ünite: Hac, Umre Ve Kurban kapsamında Hac ve kurban ibadetinin kültürümüze yansımalarını gözleme dayalı tahmin edebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_7_2_3_1",
                "title": "Hac, Umre Ve Kurban Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Hac ve kurban ibadetinin kültürümüze yansımalarını gözleme dayalı tahmin edebilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Hac ve kurban ibadetinin kültürümüze yansımalarını gözleme dayalı tahmin edebilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_7_2_3_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Hac ve kurban ibadetinin kültürümüze yansımalarını gözleme dayalı tahmin edebilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_7_2_4",
            "code": "DKAB.7.2.4",
            "title": "Kâfirun suresini ve bu surenin anlamını okuyarak yorumlayabilme",
            "description": "2. Ünite: Hac, Umre Ve Kurban kapsamında Kâfirun suresini ve bu surenin anlamını okuyarak yorumlayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_7_2_4_1",
                "title": "Hac, Umre Ve Kurban Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Kâfirun suresini ve bu surenin anlamını okuyarak yorumlayabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Kâfirun suresini ve bu surenin anlamını okuyarak yorumlayabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_7_2_4_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Kâfirun suresini ve bu surenin anlamını okuyarak yorumlayabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "3. Ünite: İslam Düşüncesinde Yorumlar",
        "intro": "Bu ünitenin teması din ve hayattır. Ünitede İslam düşüncesinde yorumlar konusu nesnel ve betimleyici bir yaklaşımla ele alınmaktadır. Öğrencilerin; din ve din anlayışı arasındaki farkları belirlemeleri, bu farklılıkların sebeplerini sorgulamaları amaçlanmaktadır. İslam düşüncesindeki yorum biçimlerini itikadi, fıkhi ve tasavvufi yorumlar olarak sınıflandırmaları, kültürümüzdeki tasavvufi yorumları çözümlemeleri, Alevilik Bektaşilik ile ilgili temel kavramlar ve erkânlar hakkında bilgi toplamaları amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "din_7_3_1",
            "code": "DKAB.7.3.1",
            "title": "Din anlayışındaki yorum farklılıklarının sebeplerini sorgulayabilme",
            "description": "3. Ünite: İslam Düşüncesinde Yorumlar kapsamında Din anlayışındaki yorum farklılıklarının sebeplerini sorgulayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_7_3_1_1",
                "title": "İslam Düşüncesinde Yorumlar Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Din anlayışındaki yorum farklılıklarının sebeplerini sorgulayabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Din anlayışındaki yorum farklılıklarının sebeplerini sorgulayabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_7_3_1_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Din anlayışındaki yorum farklılıklarının sebeplerini sorgulayabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_7_3_2",
            "code": "DKAB.7.3.2",
            "title": "İslam düşüncesindeki yorum biçimlerini sınıflandırabilme",
            "description": "3. Ünite: İslam Düşüncesinde Yorumlar kapsamında İslam düşüncesindeki yorum biçimlerini sınıflandırabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_7_3_2_1",
                "title": "İslam Düşüncesinde Yorumlar Araştırma Dosyası",
                "projectType": "report",
                "description": "\"İslam düşüncesindeki yorum biçimlerini sınıflandırabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"İslam düşüncesindeki yorum biçimlerini sınıflandırabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_7_3_2_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"İslam düşüncesindeki yorum biçimlerini sınıflandırabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_7_3_3",
            "code": "DKAB.7.3.3",
            "title": "Kültürümüzdeki tasavvufi yorumları çözümleyebilme",
            "description": "3. Ünite: İslam Düşüncesinde Yorumlar kapsamında Kültürümüzdeki tasavvufi yorumları çözümleyebilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_7_3_3_1",
                "title": "İslam Düşüncesinde Yorumlar Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Kültürümüzdeki tasavvufi yorumları çözümleyebilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Kültürümüzdeki tasavvufi yorumları çözümleyebilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_7_3_3_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Kültürümüzdeki tasavvufi yorumları çözümleyebilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_7_3_4",
            "code": "DKAB.7.3.4",
            "title": "Alevilik Bektaşilik ile ilgili temel kavramlar ve cem erkânları hakkında bilgi toplayabilme",
            "description": "3. Ünite: İslam Düşüncesinde Yorumlar kapsamında Alevilik Bektaşilik ile ilgili temel kavramlar ve cem erkânları hakkında bilgi toplayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_7_3_4_1",
                "title": "İslam Düşüncesinde Yorumlar Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Alevilik Bektaşilik ile ilgili temel kavramlar ve cem erkânları hakkında bilgi toplayabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Alevilik Bektaşilik ile ilgili temel kavramlar ve cem erkânları hakkında bilgi toplayabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_7_3_4_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Alevilik Bektaşilik ile ilgili temel kavramlar ve cem erkânları hakkında bilgi toplayabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "5. Ünite: Yaşayan Dünya Dinleri",
        "intro": "Bu ünitenin teması kültürdür. Ünitede yaşayan dünya dinleri ele alınmaktadır. Öğrencilerin; Yahudilik, Hristiyanlık, Hinduizm ve Budizm dinleri hakkında bilgi toplamaları, edindiği bilgilerden hareketle dünyada farklı dinleri bir olgu olarak kabul etmeleri ve her dinin kendine has özellikleri olduğunu fark etmeleri amaçlanmaktadır.",
        "outcomes": [
          {
            "id": "din_7_5_1",
            "code": "DKAB.7.5.1",
            "title": "Yahudilik, Hristiyanlık, Hinduizm ve Budizm dinleri hakkında bilgi toplayabilme",
            "description": "5. Ünite: Yaşayan Dünya Dinleri kapsamında Yahudilik, Hristiyanlık, Hinduizm ve Budizm dinleri hakkında bilgi toplayabilme becerisini kapsar.",
            "templates": [
              {
                "id": "tmpl_dkab_7_5_1_1",
                "title": "Yaşayan Dünya Dinleri Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Yahudilik, Hristiyanlık, Hinduizm ve Budizm dinleri hakkında bilgi toplayabilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Yahudilik, Hristiyanlık, Hinduizm ve Budizm dinleri hakkında bilgi toplayabilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_7_5_1_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Yahudilik, Hristiyanlık, Hinduizm ve Budizm dinleri hakkında bilgi toplayabilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          }
        ]
      }
    ],
    "8": [
      {
        "unit": "1. Ünite: Kader İnancı",
        "outcomes": [
          {
            "id": "din_8_1_1",
            "code": "DKAB.8.1.1",
            "title": "Kader ve kaza kavramlarını evrendeki yasalarla ilişkilendirebilme",
            "description": "Fiziksel, biyolojik ve toplumsal yasaların evrendeki düzenle ilişkisini değerlendirir.",
            "templates": [
              {
                "id": "tmpl_dkab_8_1_1_1",
                "title": "Kader İnancı Araştırma Dosyası",
                "projectType": "report",
                "description": "\"Kader ve kaza kavramlarını evrendeki yasalarla ilişkilendirebilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"Kader ve kaza kavramlarını evrendeki yasalarla ilişkilendirebilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_8_1_1_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"Kader ve kaza kavramlarını evrendeki yasalarla ilişkilendirebilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          },
          {
            "id": "din_8_1_2",
            "code": "DKAB.8.1.2",
            "title": "İnsanın iradesi ve kader arasındaki ilişkiyi çözümleyebilme",
            "description": "Tevekkül, rızık, ecel ve ömür kavramlarını doğru anlayarak açıklar.",
            "templates": [
              {
                "id": "tmpl_dkab_8_1_2_1",
                "title": "Kader İnancı Araştırma Dosyası",
                "projectType": "report",
                "description": "\"İnsanın iradesi ve kader arasındaki ilişkiyi çözümleyebilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"İnsanın iradesi ve kader arasındaki ilişkiyi çözümleyebilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_8_1_2_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"İnsanın iradesi ve kader arasındaki ilişkiyi çözümleyebilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          }
        ]
      },
      {
        "unit": "2. Ünite: Zekât ve Sadaka",
        "outcomes": [
          {
            "id": "din_8_2_1",
            "code": "DKAB.8.2.1",
            "title": "İslam’ın paylaşma ve yardımlaşmaya verdiği önemi değerlendirebilme",
            "description": "Zekât, infak ve sadakanın bireysel ve toplumsal faydalarını analiz eder.",
            "templates": [
              {
                "id": "tmpl_dkab_8_2_1_1",
                "title": "Zekât ve Sadaka Araştırma Dosyası",
                "projectType": "report",
                "description": "\"İslam’ın paylaşma ve yardımlaşmaya verdiği önemi değerlendirebilme\" konusunda ayet, hadis ve ahlaki ilkeler ışığında örnek olay analizi ve çıkarım raporu hazırla.",
                "aiPrompt": "Sen Din Kültürü ve Ahlak Bilgisi Maarif Modeli eğitimcisisin. Öğrencinin \"İslam’ın paylaşma ve yardımlaşmaya verdiği önemi değerlendirebilme\" çıktısı doğrultusunda erdem, adalet ve sevgi değerlerini içselleştirmesine rehberlik et."
              },
              {
                "id": "tmpl_dkab_8_2_1_2",
                "title": "Medeniyet & Kültür Mirası Broşürü",
                "projectType": "travel_guide",
                "description": "İslam medeniyetinin mimari, insani ve ahlaki değerlerini tanıtan eğitici bir bülten veya gezi rehberi hazırla.",
                "aiPrompt": "Öğrencinin \"İslam’ın paylaşma ve yardımlaşmaya verdiği önemi değerlendirebilme\" konusunda kültürel ve manevi zenginlikleri keşfederek anlatmasına yardımcı ol."
              }
            ]
          }
        ]
      }
    ]
  }
};
