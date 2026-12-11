// src/data/maarifProjectBank.js
// Türkiye Yüzyılı Maarif Modeli (TYMM) Ortaokul 5, 6 ve 7. Sınıf Proje Kataloğu
// 6 Ana Branş (Türkçe, Matematik, Fen, Sosyal, İngilizce, Din) x 3 Sınıf Seviyesi (5, 6, 7) x En Az 10 Özgün Proje
// Toplam 180 Yapay Zeka Destekli Öğrenci Projesi

export const MAARIF_PROJECT_BANK = {
  "turkce": {
    "5": [
      {
        "id": "prj_tr5_1",
        "title": "Unutulmuş Sokak Oyunları Çizgi Hikayesi",
        "unit": "1. Tema: Oyun Dünyası",
        "outcomeCode": "T.D.5.3",
        "projectType": "comic",
        "description": "Misket, seksek ve saklambaç gibi geleneksel oyunları unutan bir mahalle çocuğunun dedesinin anlattıklarıyla heyecan dolu bir oyun turnuvası başlatmasını anlatan 4 sahneli resimli hikaye hazırla.",
        "aiPrompt": "Sen 5. sınıf Türkçe öğretmenisin. Öğrencinin \"Oyun Dünyası\" teması kapsamında kurgusal olay örgüsü, zengin söz varlığı ve karakter betimlemeleri yapmasına yardımcı ol. Her sahne için diyalog ve görsel ipuçları sun.",
        "expectedOutput": "4 sahneli renkli diyaloglu çizgi roman sayfası ve karakter profili"
      },
      {
        "id": "prj_tr5_2",
        "title": "29 Ekim 1923: Cumhuriyet İlan Edildi Manşet Gazetesi",
        "unit": "2. Tema: Atatürk’ü Tanımak",
        "outcomeCode": "T.D.5.1",
        "projectType": "newspaper",
        "description": "Cumhuriyetin ilan edildiği tarihi günde Ankara sokaklarında dolaşan bir çocuk muhabir olarak manşet haber, meclis önü röportajı ve Atatürk'ün vizyonunu anlatan başyazı hazırla.",
        "aiPrompt": "Öğrencinin tarihî olayları kronolojik ve etkileyici bir anlatımla gazete haberine dönüştürmesine, Atatürk'ün sözlerini doğru bağlamda kullanmasına rehberlik et.",
        "expectedOutput": "Manşet, 2 alt haber, röportaj ve tarihi görsel içeren 1 sayfalık dönem gazetesi"
      },
      {
        "id": "prj_tr5_3",
        "title": "Duygular Ormanı: Empati ve Öfke Yönetimi Kitapçığı",
        "unit": "3. Tema: Duygularımı Tanıyorum",
        "outcomeCode": "T.D.5.2",
        "projectType": "comic",
        "description": "Öfke, sevinç, korku ve heyecan duygularının birer sevimli karaktere büründüğü masalsı bir ormanda çatışmaları empati kurarak çözen bir kahramanın resimli macerası.",
        "aiPrompt": "Öğrencinin duyguları isimlendirmesine, neden-sonuç bağları kurarak yapıcı çözümler üretmesine destek ol.",
        "expectedOutput": "4 karelik diyaloglu resimli hikaye ve empati sözlüğü"
      },
      {
        "id": "prj_tr5_4",
        "title": "Anadolu Masalları ve Nasreddin Hoca Kültür Broşürü",
        "unit": "4. Tema: Geleneklerimiz",
        "outcomeCode": "T.O.5.3",
        "projectType": "travel_guide",
        "description": "Nasreddin Hoca fıkralarının derin anlamlarını, Keloğlan masallarını ve geleneksel bayram adetlerini tanıtan turistler ve akranlar için eğlenceli bir kültür gezi rehberi tasarla.",
        "aiPrompt": "Öğrencinin kültürel ögeleri betimleyici ve davetkar bir dille broşüre dökmesine, deyim ve atasözlerini ustaca kullanmasına katkı sağla.",
        "expectedOutput": "3 katlı dijital tanıtım broşürü ve mini mizah köşesi"
      },
      {
        "id": "prj_tr5_5",
        "title": "Zorbalığa Karşı Nezaket Dili ve Çözüm Kılavuzu",
        "unit": "5. Tema: İletişim Ve Sosyal İlişkiler",
        "outcomeCode": "T.K.5.1",
        "projectType": "problem_solver",
        "description": "Okulda veya dijital ortamda karşılaşılan nezaketsiz davranışlara karşı \"ben dili\" kullanan, barışçıl ve akran arabuluculuğu ilkelerini içeren bir davranış rehberi hazırla.",
        "aiPrompt": "Öğrencinin etkili iletişim kurallarını, nezaket ifadelerini ve çatışma çözme adımlarını maddeler halinde formüle etmesine rehberlik et.",
        "expectedOutput": "5 maddelik eylem planı, örnek vaka analizi ve iletişim rehberi"
      },
      {
        "id": "prj_tr5_6",
        "title": "Genç Sağlık ve Spor Dergisi: Dijital Denge",
        "unit": "6. Tema: Sağlıklı Yaşıyorum",
        "outcomeCode": "T.Y.5.2",
        "projectType": "newspaper",
        "description": "Fazla ekran süresine karşı doğa sporlarını ve dengeli beslenmeyi savunan köşe yazıları, bir diyetisyenle yapılmış hayali röportaj ve sağlıklı atıştırmalık tarifleri içeren bülten yaz.",
        "aiPrompt": "Öğrencinin bilgilendirici metin kurallarına uygun olarak veri ve örneklerle desteklenmiş ikna edici yazılar oluşturmasını sağla.",
        "expectedOutput": "Sağlık köşesi, uzman röportajı ve bilgilendirici infografik içeren dergi sayfası"
      },
      {
        "id": "prj_tr5_7",
        "title": "Deyimlerin Gizemli Hikayeleri: Küplere Binmekten Etekleri Zil Çalmaya",
        "unit": "1. Tema: Oyun Dünyası",
        "outcomeCode": "T.O.5.2",
        "projectType": "comic",
        "description": "Seçtiğin 3 Türkçe deyimin ortaya çıkış hikayesini araştır veya hayal et; mecaz anlamıyla gerçek anlamı arasındaki komik tezatı 4 sahneli bir çizgi romanda canlandır.",
        "aiPrompt": "Öğrencinin deyimlerin gerçek ve mecaz anlamlarını doğru kavramasına ve mizahi bir anlatımla görselleştirmesine destek ver.",
        "expectedOutput": "3 deyim için hikaye panosu ve görselleştirilmiş çizgi roman"
      },
      {
        "id": "prj_tr5_8",
        "title": "Fablların Yeniden Doğuşu: Karakter Analiz Dosyası",
        "unit": "3. Tema: Duygularımı Tanıyorum",
        "outcomeCode": "T.Y.5.1",
        "projectType": "report",
        "description": "Klasik bir fablı (örneğin Ağustos Böceği ile Karınca) 21. yüzyıl teknolojilerine uyarlayarak yeniden kurgula; karakterlerin kişilik özelliklerini, haklı ve haksız yönlerini bilimsel rapor gibi tarafsızca analiz et.",
        "aiPrompt": "Öğrencinin edebi metin inceleme basamaklarını (serim, düğüm, çözüm, tema, ana fikir) uygulayarak derinlikli karakter çözümlemesi yapmasına rehberlik et.",
        "expectedOutput": "Yeniden yazılmış modern fabl ve 2 sayfalık analitik karakter raporu"
      },
      {
        "id": "prj_tr5_9",
        "title": "Doğa ve Çocuk Şairleri Edebiyat Gazetesi",
        "unit": "4. Tema: Geleneklerimiz",
        "outcomeCode": "T.Y.5.3",
        "projectType": "newspaper",
        "description": "Doğa sevgisi, vatan ve çocukluk üzerine yazılmış 2 özgün şiir, kafiye-redif şemaları incelemesi ve Türk edebiyatından bir çocuk şairiyle (ör. Cahit Sıtkı Tarancı) söyleşi içeren edebiyat sayfası tasarla.",
        "aiPrompt": "Öğrencinin ahenk ögelerini (ölçü, kafiye, aliterasyon) kavramasına ve duygusal yoğunluğu yüksek şiirsel metinler üretmesine yardımcı ol.",
        "expectedOutput": "2 özgün şiir, şair biyografisi ve edebi inceleme köşesi içeren edebiyat bülteni"
      },
      {
        "id": "prj_tr5_10",
        "title": "Evdeki Dostumuz: Evcil Hayvan Bakım ve Sorumluluk Rehberi",
        "unit": "6. Tema: Sağlıklı Yaşıyorum",
        "outcomeCode": "T.Y.5.4",
        "projectType": "travel_guide",
        "description": "Kedi, köpek veya muhabbet kuşu sahiplenmek isteyen bir arkadaşına rehberlik edecek; günlük bakım, beslenme, sevgi ihtiyacı ve veteriner sorumluluklarını anlatan resimli dijital el kitabı hazırla.",
        "aiPrompt": "Öğrencinin emir kipi, gereklilik kipi ve açıklayıcı anlatım tekniklerini kullanarak maddeli, net ve sevgi dolu bir rehber yazmasına destek ol.",
        "expectedOutput": "Resimli 4 bölümlü rehber broşürü ve günlük bakım çizelgesi"
      }
    ],
    "6": [
      {
        "id": "prj_tr6_1",
        "title": "Kelimelerin İzinde: Öz Türkçe Söz Varlığı Gazetesi",
        "unit": "1. Tema: Dilimizin Zenginliği",
        "outcomeCode": "T.D.6.1",
        "projectType": "newspaper",
        "description": "Yabancı dillerden dilimize girmiş kelimelerin yerine Türkçe karşılıklarını (örneğin self-servis yerine seçal, online yerine çevrim içi) teşvik eden yaratıcı reklamlar, köşe yazıları ve dil bulmacaları içeren gazete hazırla.",
        "aiPrompt": "Öğrencinin Türkçenin kök ve ek zenginliğini kavramasına, dil bilincini artıran ikna edici makaleler yazmasına rehberlik et.",
        "expectedOutput": "Manşet haber, dil köşesi, Türkçe karşılıklar sözlüğü ve kelime bulmacası"
      },
      {
        "id": "prj_tr6_2",
        "title": "Kurtuluşun Çocuk Kahramanları Çizgi Romanı",
        "unit": "2. Tema: Bağımsızlık Yolu",
        "outcomeCode": "T.O.6.3",
        "projectType": "comic",
        "description": "Milli Mücadele yıllarında cepheye mermi taşıyan, telgraf memurluğu yapan veya istihbarat sağlayan cesur çocukların gerçek kahramanlık öyküsünü 4 sahneli duygusal ve epik bir çizgi hikayeye dönüştür.",
        "aiPrompt": "Tarihî gerçekliğe sadık kalarak vatanseverlik, cesaret ve fedakarlık temalarını işleyen diyaloglar ve sahne tasarımları kurgulamasına yardımcı ol.",
        "expectedOutput": "4 sahneli resimli tarihi çizgi roman ve kahramanların biyografik notları"
      },
      {
        "id": "prj_tr6_3",
        "title": "2100 Yılında Bir Gün: Fütüristik Bilim Kurgu Kitapçığı",
        "unit": "3. Tema: Farklı Dünyalar",
        "outcomeCode": "T.Y.6.1",
        "projectType": "comic",
        "description": "Uçan otobüsler, yapay zeka dostlar ve su altı şehirlerinde geçen bir günde kaybolan bir robot evcil hayvanı arayan iki çocuğun heyecanlı serüvenini resimli öykü olarak yaz.",
        "aiPrompt": "Öğrencinin hayal gücünü bilimsel mantıkla harmanlayarak betimleyici ve akıcı bir bilimkurgu anlatısı oluşturmasına öncülük et.",
        "expectedOutput": "4 karelik bilimkurgu çizgi romanı ve fütüristik teknoloji sözlüğü"
      },
      {
        "id": "prj_tr6_4",
        "title": "Dezenformasyon Avcısı: Dijital Doğrulama El Kitabı",
        "unit": "4. Tema: İletişim Ve Sosyal İlişkiler",
        "outcomeCode": "T.K.6.2",
        "projectType": "problem_solver",
        "description": "Sosyal medyada yayılan sahte haberleri (fake news) tespit etmek için 5 adımlı \"doğrulama kontrol listesi\" ve örnek bir yanıltıcı haber incelemesi içeren genç gazeteciler kılavuzu hazırla.",
        "aiPrompt": "Öğrencinin eleştirel düşünme, kaynak sorgulama ve tersine görsel arama gibi teyit yöntemlerini Türkçe kurallarına uygun olarak formüle etmesini sağla.",
        "expectedOutput": "5 maddelik doğrulama algoritması ve örnek vaka analiz raporu"
      },
      {
        "id": "prj_tr6_5",
        "title": "İslam Altın Çağı Bilginleri ile Sanal Röportaj Gazetesi",
        "unit": "5. Tema: Bilim Ve Teknoloji",
        "outcomeCode": "T.O.6.2",
        "projectType": "newspaper",
        "description": "Robotik mekanizmaların babası El-Cezeri ve tıp dehası İbn-i Sina ile zamanda yolculuk yaparak yapılmış röportajlar, buluşlarının şemaları ve günümüz bilimine etkileri bülteni tasarla.",
        "aiPrompt": "Öğrencinin tarihi şahsiyetlerin diline ve dönemine uygun sorular ve yanıtlar üretmesine, bilimsel terimleri anlaşılır kılmasına yardımcı ol.",
        "expectedOutput": "2 ana röportaj, icat çizimleri ve bilim tarihi zaman çizelgesi"
      },
      {
        "id": "prj_tr6_6",
        "title": "Cumhuriyetin Öncü Kadınları Biyografi Dosyası",
        "unit": "6. Tema: Lider Ruhlar",
        "outcomeCode": "T.Y.6.2",
        "projectType": "report",
        "description": "İlk kadın pilot Sabiha Gökçen, ilk kadın tarih profesörü Afet İnan ve ilk kadın tiyatrocu Afife Jale'nin hayatlarını, karşılaştıkları engelleri ve başarılarını inceleyen akademik tarzda biyografi dosyası yaz.",
        "aiPrompt": "Öğrencinin araştırma basamaklarını izleyerek kronolojik, tarafsız ve ilham verici bir biyografik metin oluşturmasına destek ol.",
        "expectedOutput": "3 biyografik inceleme, tarihi fotoğraflar ve liderlik özellikleri analizi"
      },
      {
        "id": "prj_tr6_7",
        "title": "Özne ve Yüklemin Dedektiflik Bürosu Çizgi Serisi",
        "unit": "1. Tema: Dilimizin Zenginliği",
        "outcomeCode": "T.D.6.2",
        "projectType": "comic",
        "description": "Cümlenin ana kahramanları olan Özne ve Yüklemin, gizemli bir cümlede kaybolan Nesne ve Tümleçleri aramasını anlatan eğlenceli ve öğretici bir gramer çizgi romanı tasarla.",
        "aiPrompt": "Öğrencinin dil bilgisi kurallarını (cümlenin ögeleri) esprili karakterlere ve mantıklı olay örgüsüne dökmesine yardım et.",
        "expectedOutput": "4 sahneli mizahi dil bilgisi çizgi romanı ve öge bulma alıştırması"
      },
      {
        "id": "prj_tr6_8",
        "title": "Konuşan Ağaçlar ve Rüzgarın Şarkısı Edebiyat Dergisi",
        "unit": "3. Tema: Farklı Dünyalar",
        "outcomeCode": "T.O.6.1",
        "projectType": "newspaper",
        "description": "Teşhis (kişileştirme), İntak (konuşturma) ve Tezat (karşıtlık) sanatlarının ustaca kullanıldığı şiirler, doğanın ağzından yazılmış mektuplar ve edebi tahliller içeren dergi eki hazırla.",
        "aiPrompt": "Öğrencinin söz sanatlarını tanımasına ve bu sanatları kendi özgün edebi metinlerinde estetik şekilde kullanmasına rehberlik et.",
        "expectedOutput": "Özgün intak masalı, söz sanatları tablosu ve edebi eleştiri köşesi"
      },
      {
        "id": "prj_tr6_9",
        "title": "Tarihin Yaşayan Mirası: Safranbolu Evleri Gezi Rehberi",
        "unit": "2. Tema: Bağımsızlık Yolu",
        "outcomeCode": "T.Y.6.3",
        "projectType": "travel_guide",
        "description": "Geleneksel ahşap mimarisi, Arnavut kaldırımlı sokakları ve lokum kültürüyle ünlü Safranbolu'yu tanıtan, betimleyici sıfatlar ve 5 duyu organına hitap eden zengin dille yazılmış seyahat broşürü oluştur.",
        "aiPrompt": "Öğrencinin gezi yazısı türünün özelliklerini (gözlem, betimleme, kişisel izlenimler) uygulayarak ilgi çekici bir rehber yazmasını sağla.",
        "expectedOutput": "Görsel destekli 3 panelli seyahat broşürü ve gezgin tavsiyeleri"
      },
      {
        "id": "prj_tr6_10",
        "title": "Münazara Raporu: Kitap Okumak mı, Belgesel İzlemek mi?",
        "unit": "4. Tema: İletişim Ve Sosyal İlişkiler",
        "outcomeCode": "T.K.6.1",
        "projectType": "report",
        "description": "\"Bilgiye ulaşmada kitap okumak mı daha etkilidir, belgesel izlemek mi?\" tezini iki grup açısından tarafsızca savunan, tez-antitez kanıtları ve jüri değerlendirme kriterleri içeren resmi münazara raporu yaz.",
        "aiPrompt": "Öğrencinin ikna edici konuşma ve yazma stratejilerini (kanıt sunma, istatistik gösterme, karşı tezi çürütme) yapılandırmasına yardım et.",
        "expectedOutput": "Tez-antitez karşılaştırma tablosu, kanıt analizleri ve sentez raporu"
      }
    ],
    "7": [
      {
        "id": "prj_tr7_1",
        "title": "Geleceğin Becerileri ve Meslekleri Araştırma Raporu",
        "unit": "1. Tema: Hayat Boyu Gelişim",
        "outcomeCode": "T.D.7.1",
        "projectType": "report",
        "description": "Yapay zeka etiği uzmanlığı, iklim mühendisliği ve biyoteknoloji gibi geleceğin mesleklerini inceleyen; ortaokul öğrencilerinin hangi kişisel ve akademik becerileri geliştirmesi gerektiğini gösteren kapsamlı araştırma raporu hazırla.",
        "aiPrompt": "Öğrencinin 21. yüzyıl becerilerini, hayat boyu öğrenme kavramını ve analitik yazma stilini kullanarak bilimsel nitelikte rapor hazırlamasına destek ol.",
        "expectedOutput": "Grafikli 3 bölümlü araştırma raporu, anket sonuçları ve kariyer önerileri"
      },
      {
        "id": "prj_tr7_2",
        "title": "18 Mart 1915: Çanakkale Zaferi Cephe Gazetesi",
        "unit": "2. Tema: Bir Hilal Uğruna",
        "outcomeCode": "T.O.7.2",
        "projectType": "newspaper",
        "description": "Seyit Onbaşı'nın top mermisini kaldırdığı an, Mustafa Kemal'in Conkbayırı emri ve cepheden memlekete yazılan fedakarane asker mektuplarını içeren, tarihsel duygu yoğunluğu yüksek bir zafer gazetesi tasarla.",
        "aiPrompt": "Öğrencinin dönemin diline, ruhuna ve vatanseverlik değerlerine uygun etkileyici makale ve röportajlar kaleme almasına rehberlik et.",
        "expectedOutput": "Manşet haber, mektup arşivi, cephe haritası ve başyazı içeren dönem gazetesi"
      },
      {
        "id": "prj_tr7_3",
        "title": "Beden Dili ve Etkili İletişim Usta Rehberi",
        "unit": "3. Tema: İletişim Ve Sosyal İlişkiler",
        "outcomeCode": "T.K.7.1",
        "projectType": "problem_solver",
        "description": "Göz teması, duruş, jest ve mimiklerin iletişimdeki %55'lik etkisini gösteren; sınıfta sunum yaparken veya mülakatta ikna edici olmayı sağlayan pratik bir iletişim koçluğu kılavuzu hazırla.",
        "aiPrompt": "Öğrencinin beden dili göstergelerini çözümlemesine ve akranlarına yönelik somut tüyolar içeren uygulanabilir bir el kitabı yazmasına destek ver.",
        "expectedOutput": "Resimli beden dili ipuçları, yaygın hatalar ve 7 günlük iletişim meydan okuması"
      },
      {
        "id": "prj_tr7_4",
        "title": "Göz Nuru Türk Sanatları: Ebru, Hat ve Minyatür Broşürü",
        "unit": "4. Tema: Türk Sanatı",
        "outcomeCode": "T.O.7.1",
        "projectType": "travel_guide",
        "description": "Geleneksel sanatlarımız olan su üstünde dans eden Ebru, sabır timsali Hat sanatı ve hikaye anlatan Minyatürün inceliklerini tanıtan; bir sanat atölyesi gezisini betimleyen estetik broşür tasarla.",
        "aiPrompt": "Öğrencinin Türk sanat terminolojisini (öd, kitre, kamış kalem, tezhip) doğru kullanmasına ve sanatsal üslup ile yazmasına yardımcı ol.",
        "expectedOutput": "3 panelli görsel ağırlıklı sanat rehberi ve atölye deneyimi günlüğü"
      },
      {
        "id": "prj_tr7_5",
        "title": "Genç Eleştirmenler: Dünya Klasikleri İnceleme Dergisi",
        "unit": "5. Tema: Okuma Kültürü",
        "outcomeCode": "T.Y.7.1",
        "projectType": "newspaper",
        "description": "Antoine de Saint-Exupéry'nin Küçük Prens veya Jack London'ın Beyaz Diş eserini derinlemesine tahlil eden; yazarın dünya görüşü, karakterlerin simgesel anlamları ve ana fikir üzerine eleştirel makale içeren edebiyat bülteni yaz.",
        "aiPrompt": "Öğrencinin eleştirel okuma ve analiz becerilerini geliştirerek ezberden uzak, özgün bir edebi inceleme kaleme almasına rehberlik et.",
        "expectedOutput": "Kitap eleştiri makalesi, yazar profili, alıntılar köşesi ve puanlama kartı"
      },
      {
        "id": "prj_tr7_6",
        "title": "Okul Meclisi ve Haklarımızı Arama Çizgi Macerası",
        "unit": "6. Tema: Hak Ve Sorumluluklar",
        "outcomeCode": "T.D.7.2",
        "projectType": "comic",
        "description": "Okul kütüphanesine yeni bilim kitapları kazandırmak için dilekçe yazan, meclis toplayan ve demokratik yollarla hak arayan öğrencilerin dayanışmasını anlatan 4 karelik çizgi öykü oluştur.",
        "aiPrompt": "Öğrencinin hak, özgürlük, dilekçe hakkı ve sorumluluk kavramlarını yaşantısal bir senaryoyla kurgulamasına destek ol.",
        "expectedOutput": "4 panelli çizgi roman ve örnek dilekçe/başvuru belgesi eki"
      },
      {
        "id": "prj_tr7_7",
        "title": "Zaman Makinesinde Fiil Kipleri Macerası",
        "unit": "1. Tema: Hayat Boyu Gelişim",
        "outcomeCode": "T.Y.7.2",
        "projectType": "comic",
        "description": "Haber kipleri (geçmiş, şimdiki, gelecek, geniş) ve Dilek kipleri (gereklilik, şart, istek, emir) ile çalışan bir zaman makinesini tamir etmeye çalışan çılgın bir dilbilimcinin çizgi serüveni.",
        "aiPrompt": "Öğrencinin fiil kiplerini olay örgüsünün bir parçası haline getirerek hem eğlenceli hem de gramer kurallarını pekiştiren diyaloglar yazmasını sağla.",
        "expectedOutput": "4 sahneli zaman yolculuğu çizgi romanı ve fiil çekim tablosu"
      },
      {
        "id": "prj_tr7_8",
        "title": "Yapay Zeka vs İnsan Yazar: Anlatım Biçimleri Tahlil Raporu",
        "unit": "5. Tema: Okuma Kültürü",
        "outcomeCode": "T.O.7.3",
        "projectType": "report",
        "description": "Aynı tema üzerine bir yapay zekaya ve ünlü bir Türk yazara (ör. Sait Faik) ait iki öyküyü; betimleme, öyküleme, benzetme ve duygu derinliği açısından karşılaştıran nesnel bir edebi araştırma raporu hazırla.",
        "aiPrompt": "Öğrencinin düşünceyi geliştirme yollarını ve anlatım biçimlerini analitik kriterlerle kıyaslamasına rehberlik et.",
        "expectedOutput": "Karşılaştırmalı analiz tablosu, alıntı tahlilleri ve sonuç bildirgesi"
      },
      {
        "id": "prj_tr7_9",
        "title": "Genç Bakış: Toplumsal Meseleler Köşe Yazısı Bülteni",
        "unit": "6. Tema: Hak Ve Sorumluluklar",
        "outcomeCode": "T.Y.7.3",
        "projectType": "newspaper",
        "description": "Çevre kirliliği, hayvan hakları veya sokak nezaketi konularında samimi, düşündürücü ve kanıtlara dayanan 2 adet köşe yazısı (fıkra/deneme) ve okur mektupları içeren haftalık fikir gazetesi sayfası tasarla.",
        "aiPrompt": "Öğrencinin deneme/fıkra türünün samimi, akıcı ve fikir aşılayan üslubunu yakalamasına destek ol.",
        "expectedOutput": "2 köşe yazısı, karikatür köşesi ve okur mektupları sütunu"
      },
      {
        "id": "prj_tr7_10",
        "title": "Nobel'e Uzanan Yol: Aziz Sancar'ın Başarı Atlası",
        "unit": "1. Tema: Hayat Boyu Gelişim",
        "outcomeCode": "T.Y.7.4",
        "projectType": "travel_guide",
        "description": "Mardin Savur'dan Nobel Kimya Ödülü'ne uzanan zorlu ve ilham verici bilim yolculuğunu duraklar halinde (Savur, İstanbul Tıp, Teksas, Kuzey Karolina) haritalandıran motive edici biyografi rehberi oluştur.",
        "aiPrompt": "Öğrencinin otobiyografik ve biyografik unsurları coğrafi ve bilimsel duraklarla birleştirerek etkileyici bir yaşam rehberi yazmasını sağla.",
        "expectedOutput": "Haritalı yaşam rotası, Aziz Sancar'ın gençlere tavsiyeleri ve ilham panosu"
      }
    ]
  },
  "matematik": {
    "5": [
      {
        "id": "prj_mat5_1",
        "title": "Galaksiler Arası Bütçe ve Sayı Gazetesi: Milyonlarca Işık Yılı",
        "unit": "1.Tema: Sayılar Ve Nicelikler (1)",
        "outcomeCode": "MAT.5.1.1",
        "projectType": "newspaper",
        "description": "Gezegenler arası mesafeleri, uzay istasyonu maliyetlerini ve yıldız sayılarını içeren; 9 basamaklı doğal sayıları basamak ve bölük değerleriyle haberleştiren astronomik bilim gazetesi hazırla.",
        "aiPrompt": "Öğrencinin büyük sayıları okuma, yazma ve basamak çözümleme becerilerini uzay temalı eğlenceli manşetlerle birleştirmesine yardımcı ol.",
        "expectedOutput": "Milyonlu sayı tabloları, uzay bütçesi manşeti ve sayı bulmacası"
      },
      {
        "id": "prj_mat5_2",
        "title": "Sınıf Kermesi Kâr-Zarar ve Gelir Optimizasyonu Dosyası",
        "unit": "1.Tema: Sayılar Ve Nicelikler (1)",
        "outcomeCode": "MAT.5.1.2",
        "projectType": "problem_solver",
        "description": "Kütüphaneye kitap almak için düzenlenen kermeste kek, limonata ve kitap satışlarının maliyetini, satış gelirini ve net kârını hesaplayan; 4 işlem algoritmalarıyla çalışan bir işletme planı tasarla.",
        "aiPrompt": "Öğrencinin zihinden ve yazılı dört işlem stratejilerini, tahmin becerilerini gerçek yaşam kâr-zarar senaryosuna dönüştürmesine rehberlik et.",
        "expectedOutput": "Gelir-gider tablosu, birim maliyet hesapları ve net kâr raporu"
      },
      {
        "id": "prj_mat5_3",
        "title": "Usta Şef Kesirler: Gizli Pizza ve Pasta Tarifi",
        "unit": "2.Tema: Sayılar Ve Nicelikler (2)",
        "outcomeCode": "MAT.5.2.1",
        "projectType": "comic",
        "description": "Bir pizza şefinin çırağına malzemeleri 3/8, 1/4 ve 5/16 oranlarında paylaştırarak en lezzetli pizzayı yapmayı öğrettiği; payda eşitleme ve kesir toplamasını görselleştiren 4 sahneli resimli hikaye yaz.",
        "aiPrompt": "Öğrencinin kesirlerin sadeleştirilmesi, denk kesirler ve kesir işlemlerini mutfak modelleriyle somutlaştırmasına destek ver.",
        "expectedOutput": "4 karelik diyaloglu aşçılık çizgi romanı ve resimli kesir tarifi"
      },
      {
        "id": "prj_mat5_4",
        "title": "Olimpiyat Saliseleri: Yüzme ve Koşu Rekorları Spor Bülteni",
        "unit": "2.Tema: Sayılar Ve Nicelikler (2)",
        "outcomeCode": "MAT.5.2.2",
        "projectType": "newspaper",
        "description": "100 metre yüzme ve koşu finişinde 0.05 saniye farkla kazanılan zaferleri, sporcuların derecelerini ondalık gösterimle sıralayan ve basamak değerlerini açıklayan heyecanlı bir spor gazetesi hazırla.",
        "aiPrompt": "Öğrencinin ondalık gösterimleri sıralama, onda birler ve yüzde birler basamağını karşılaştırma becerisini spor spikeri coşkusuyla işlemesini sağla.",
        "expectedOutput": "Ondalık sıralama skor tahtası, sporcu analizleri ve fotofiniş manşeti"
      },
      {
        "id": "prj_mat5_5",
        "title": "Süpermarket İndirim Dedektifi: Gerçekten Kârlı mı?",
        "unit": "2.Tema: Sayılar Ve Nicelikler (2)",
        "outcomeCode": "MAT.5.2.3",
        "projectType": "problem_solver",
        "description": "%25 indirim mi yoksa \"3 al 2 öde\" mi daha hesaplı? Farklı ürünlerdeki yüzde indirimlerini hesaplayarak aileleri yanıltıcı reklamlardan koruyan bilinçli tüketici rehberi oluştur.",
        "aiPrompt": "Öğrencinin bir çokluğun belirtilen yüzdesini bulma formüllerini pratik alışveriş örnekleriyle çözmesine rehberlik et.",
        "expectedOutput": "Karşılaştırmalı indirim hesaplama tablosu ve tasarruf tüyoları dosyası"
      },
      {
        "id": "prj_mat5_6",
        "title": "Geometri Şehri Mimarlık Rehberi: Doğru, Işın ve Açılar",
        "unit": "3.Tema: Geometrik Şekiller",
        "outcomeCode": "MAT.5.3.1",
        "projectType": "travel_guide",
        "description": "İstanbul'daki Boğaziçi Köprüsü'nün paralel halatları, ışık kulelerinin ışınları ve Galata Kulesi'nin dar-geniş açılarını turistlere matematik gözlüğüyle tanıtan mimari bir gezi broşürü hazırla.",
        "aiPrompt": "Öğrencinin temel geometrik kavramları (doğru, doğru parçası, ışın, dik-dar-geniş açı) çevresindeki gerçek mimari yapılarda keşfetmesini sağla.",
        "expectedOutput": "3 katlı fotoğraflı mimari geometri broşürü ve açı ölçüm haritası"
      },
      {
        "id": "prj_mat5_7",
        "title": "Origami Sanatıyla Üçgenin İç Açıları Kanıt Raporu",
        "unit": "3.Tema: Geometrik Şekiller",
        "outcomeCode": "MAT.5.3.2",
        "projectType": "report",
        "description": "Farklı üçgen türlerini (dar, dik, geniş açılı) renkli kağıtlardan katlayarak köşelerini birleştiren ve iç açılar toplamının neden her zaman 180 derece olduğunu kanıtlayan bilimsel deney raporu hazırla.",
        "aiPrompt": "Öğrencinin geometrik akıl yürütme basamaklarını, açıölçer (iletki) kullanımını ve somut kanıtlama adımlarını raporlaştırmasına rehberlik et.",
        "expectedOutput": "Fotoğraflı origami katlama adımları, açı ölçüm tablosu ve kanıt özeti"
      },
      {
        "id": "prj_mat5_8",
        "title": "Türkiye Turu Kilometre ve Zaman Seyahat Planlayıcısı",
        "unit": "4.Tema: Geometrik Nicelikler",
        "outcomeCode": "MAT.5.4.1",
        "projectType": "travel_guide",
        "description": "Ankara-Kapadokya-Antalya rotasında mesafe dönüşümleri (km, m, cm), molalar ve ortalama hız ile varış saatlerini hesaplayan aileler için kusursuz bir yolculuk planı rehberi oluştur.",
        "aiPrompt": "Öğrencinin uzunluk ve zaman ölçü birimlerini birbirine dönüştürme ve problem çözme becerisini gezi planlamasıyla pekiştirmesine yardımcı ol.",
        "expectedOutput": "Yolculuk rota haritası, saat-dakika çizelgesi ve mesafe bütçesi"
      },
      {
        "id": "prj_mat5_9",
        "title": "Hayalimdeki Gençlik Odası Alan ve Bütçe Tasarımı",
        "unit": "4.Tema: Geometrik Nicelikler",
        "outcomeCode": "MAT.5.4.2",
        "projectType": "problem_solver",
        "description": "16 metrekarelik bir odanın tabanına parke, duvarlarına boya ve içine yatak-çalışma masası yerleştirmek için dikdörtgen ve karelerin alanlarını hesaplayıp en uygun bütçeyi çıkaran tasarım dosyası hazırla.",
        "aiPrompt": "Öğrencinin alan formüllerini (en x boy), metrekare ve birim kare kavramlarını oda mimarisiyle birleştirmesine destek ver.",
        "expectedOutput": "Kareli kağıda çizilmiş ölçekli oda planı ve malzeme metrekare maliyet tablosu"
      },
      {
        "id": "prj_mat5_10",
        "title": "Okul Kantini Beslenme Alışkanlıkları İstatistik Raporu",
        "unit": "5.Tema: İstatistiksel Araştırma Süreci",
        "outcomeCode": "MAT.5.5.1",
        "projectType": "report",
        "description": "50 öğrenciye kantinden en çok aldıkları yiyecekler üzerine anket uygulayan; verileri çetele tablosu, sıklık tablosu ve renkli sütun grafiği ile analiz eden okul yönetimi araştırma raporu yaz.",
        "aiPrompt": "Öğrencinin araştırma sorusu oluşturma, veri toplama, sıklık tablosu ve sütun grafiği çizip yorumlama adımlarını bilimselce atmasına öncülük et.",
        "expectedOutput": "Anket soruları, çetele/sıklık tablosu, sütun grafiği ve kantin iyileştirme tavsiyeleri"
      }
    ],
    "6": [
      {
        "id": "prj_mat6_1",
        "title": "Kargo Deposu Akıllı Koli Paketleme Algoritması (EBOB-EKOK)",
        "unit": "1.Tema: Sayılar Ve Nicelikler (1)",
        "outcomeCode": "MAT.6.1.1",
        "projectType": "problem_solver",
        "description": "Boyutları 24 cm ve 36 cm olan kutuları hiç boşluk kalmayacak şekilde en büyük kare tabanlı kolilere yerleştirmek için çarpanlar ve katlar prensibiyle lojistik tasarruf dosyası hazırla.",
        "aiPrompt": "Öğrencinin çarpanlar, ortak bölenler ve ortak katlar mantığını somut kargo ve paketleme senaryosunda adım adım çözmesine yardımcı ol.",
        "expectedOutput": "Bölen listesi, koli yerleşim şeması ve minimum koli maliyet analizi"
      },
      {
        "id": "prj_mat6_2",
        "title": "Ajan Asal ve Eratosthenes Kalburu Kripto Operasyonu",
        "unit": "1.Tema: Sayılar Ve Nicelikler (1)",
        "outcomeCode": "MAT.6.1.2",
        "projectType": "comic",
        "description": "Antik Yunan'dan günümüz siber güvenliğine uzanan bir şifre kırma görevinde; Eratosthenes kalburunu kullanarak 1-100 arasındaki asal sayıları tespit eden Ajan Asal'ın heyecanlı çizgi romanı.",
        "aiPrompt": "Öğrencinin asal sayı tanımını, bölünebilme kurallarını (2, 3, 5, 9) ve asal sayıların şifrelemedeki gücünü kurgusal bir ajan hikayesinde kullanmasını sağla.",
        "expectedOutput": "4 panelli şifre çözme çizgi romanı ve 1-100 arası renkli kalbur tablosu"
      },
      {
        "id": "prj_mat6_3",
        "title": "Okul Kulüpleri Venn Şeması ve Kesişim Gazetesi",
        "unit": "1.Tema: Sayılar Ve Nicelikler (1)",
        "outcomeCode": "MAT.6.1.3",
        "projectType": "newspaper",
        "description": "Robotik Kulübü ve Tiyatro Kulübü üyelerinin listelerini küme gösterimi (liste ve Venn şeması) ile inceleyen; her iki kulüpte de yer alan \"kesişim\" öğrencilerini manşete taşıyan okul kulüp bülteni tasarla.",
        "aiPrompt": "Öğrencinin küme elemanı, birleşim, kesişim ve boş küme sembollerini okul sosyal yaşamına uyarlayarak gazetecilik formatında sunmasına yardım et.",
        "expectedOutput": "Venn şemalı kulüp infografiği, röportajlar ve küme sembolleri rehberi"
      },
      {
        "id": "prj_mat6_4",
        "title": "Denizaltı Kaptanı ile Dağcının Sayı Doğrusu Karşılaşması",
        "unit": "1.Tema: Sayılar Ve Nicelikler (1)",
        "outcomeCode": "MAT.6.1.4",
        "projectType": "comic",
        "description": "Denizin 200 metre altında (-200) görev yapan denizaltı kaptanı ile Ağrı Dağı'nın zirvesine (+5137) tırmanan dağcının telsiz konuşmasını; tam sayılar ve mutlak değer kavramlarıyla anlatan çizgi hikaye oluştur.",
        "aiPrompt": "Öğrencinin negatif tam sayılar, başlangıç noktası (sıfır), yönlü sayılar ve mutlak değerin uzaklık olduğunu çizgi diyaloglarla kavramasına rehberlik et.",
        "expectedOutput": "4 sahneli dikey sayı doğrusu çizgi romanı ve sıcaklık/rakım karşılaştırma kartı"
      },
      {
        "id": "prj_mat6_5",
        "title": "Kimya Laboratuvarında Kesirli Dozajlama ve Solüsyon Raporu",
        "unit": "2.Tema: Sayılar Ve Nicelikler (2)",
        "outcomeCode": "MAT.6.2.1",
        "projectType": "report",
        "description": "Bir ilacın etken maddesini 2/3 oranında sulandırmak ve 3/4 litrelik şişeleri 1/8 litrelik tüplere paylaştırmak için kesirlerle çarpma ve bölme işlemlerini kullanan laboratuvar deney raporu hazırla.",
        "aiPrompt": "Öğrencinin kesirlerle çarpmanın bir şeyin bir parçasını bulmak, bölmenin ise kaç tane sığdığını bulmak olduğunu deney diliyle aktarmasını sağla.",
        "expectedOutput": "Dozaj hesaplama tablosu, kesir modelleme çizimleri ve deney sonuç özeti"
      },
      {
        "id": "prj_mat6_6",
        "title": "Döviz Kurları ve Yurt Dışı Alışveriş Bütçe Simülatörü",
        "unit": "2.Tema: Sayılar Ve Nicelikler (2)",
        "outcomeCode": "MAT.6.2.2",
        "projectType": "problem_solver",
        "description": "Yurt dışından alınacak bir teleskobun fiyatını döviz kuruyla (ör. 1 USD = 34.25 TL) çarparak ve kargo vergisini ondalık sayılarla hesaplayarak en ekonomik alışverişi planlayan finansal simülasyon dosyası oluştur.",
        "aiPrompt": "Öğrencinin ondalık sayılarda virgül kaydırma, basamak genişletme ve yuvarlama yöntemlerini pratik bütçe analiziyle çözmesine rehberlik et.",
        "expectedOutput": "Döviz dönüşüm hesap tablosu, komisyon analizi ve nihai alışveriş maliyeti"
      },
      {
        "id": "prj_mat6_7",
        "title": "Mimar Sinan'ın Altın Oranı ve Minyatür Maket Ölçeği",
        "unit": "2.Tema: Sayılar Ve Nicelikler (2)",
        "outcomeCode": "MAT.6.2.3",
        "projectType": "report",
        "description": "Selimiye Camii'nin kubbe çapı ile minare boyu arasındaki oranı inceleyen ve 1/100 ölçekli bir maket yapmak için gerekli ölçüleri birimli ve birimsiz oranla hesaplayan mimari matematik raporu yaz.",
        "aiPrompt": "Öğrencinin oran kavramını, birimli oran (km/saat gibi) ile birimsiz oranı ayırt etmesini ve ölçek küçültme mantığını kavramasına destek ol.",
        "expectedOutput": "Ölçekli mimari çizim, oran-orantı hesaplamaları ve Mimar Sinan analiz raporu"
      },
      {
        "id": "prj_mat6_8",
        "title": "Bilinmeyen \"x\" Kasabasının Gizemi: Cebirsel İfadeler",
        "unit": "2.Tema: Sayılar Ve Nicelikler (2)",
        "outcomeCode": "MAT.6.2.4",
        "projectType": "comic",
        "description": "Her şeyin bir kurala bağlı olduğu \"x\" kasabasında bir taksinin açılış ücreti 20 TL ve her km için 5 TL olduğunu öğrenen bir dedektifin (20 + 5x) denklemini çözerek gizli kulübe ulaşmasını anlatan çizgi öykü.",
        "aiPrompt": "Öğrencinin sözel ifadeleri cebirsel ifadelere dönüştürme ve değişkene verilen değer için cebirsel ifadenin değerini hesaplama becerisini hikayeleştirmesini sağla.",
        "expectedOutput": "4 panelli dedektiflik çizgi romanı ve sözelden cebirsele dönüşüm tablosu"
      },
      {
        "id": "prj_mat6_9",
        "title": "Havalimanı İniş Pistleri ve Uçuş Koridorları Açı Rehberi",
        "unit": "3.Tema: Geometrik Şekiller",
        "outcomeCode": "MAT.6.3.1",
        "projectType": "travel_guide",
        "description": "Pilotların iniş yaparken kullandığı süzülüş açılarını, komşu, tümler, bütünler ve ters açı prensipleriyle açıklayan; hava trafik kontrolörlerinin güvenli uçuş kılavuzunu hazırlayan havacılık broşürü tasarla.",
        "aiPrompt": "Öğrencinin tümler (90°) ve bütünler (180°) açı bağıntılarını uçak rotaları ve pist kesişimlerinde görselleştirmesine destek ver.",
        "expectedOutput": "Havalimanı pist krokisi, açı denklemleri tablosu ve pilot güvenlik kılavuzu"
      },
      {
        "id": "prj_mat6_10",
        "title": "Basketbol Takımı Oyuncu İstatistikleri ve MVP Seçim Gazetesi",
        "unit": "4.Tema: İstatistiksel Araştırma Süreci",
        "outcomeCode": "MAT.6.4.1",
        "projectType": "newspaper",
        "description": "Sezon boyunca oynanan 10 maçta iki oyuncunun attığı sayıların aritmetik ortalamasını ve açıklığını (en büyük değer - en küçük değer) hesaplayarak istikrarlı olanı \"En Değerli Oyuncu\" seçen spor analitiği sayfası hazırla.",
        "aiPrompt": "Öğrencinin aritmetik ortalama ile veri yayılım ölçüsü olan açıklığı yorumlama, istikrarı analiz etme becerisini spor haberciliğiyle pekiştirmesine rehberlik et.",
        "expectedOutput": "Maç skor grafikleri, ortalama ve açıklık hesapları, MVP manşet haberi"
      }
    ],
    "7": [
      {
        "id": "prj_mat7_1",
        "title": "Kutup İstasyonunda Termometreler: Tam Sayılarla Çarpma ve Bölme",
        "unit": "1.Tema: Sayılar Ve Nicelikler (1)",
        "outcomeCode": "MAT.7.1.1",
        "projectType": "comic",
        "description": "Antarktika araştırma üssünde sıcaklığın her saat 3 derece düşmesi durumunda (-3 x 5 = -15) donan cihazları kurtarmaya çalışan bilim insanlarının eksi ile eksinin çarpımının neden artı olduğunu keşfettiği çizgi macera.",
        "aiPrompt": "Öğrencinin tam sayılarda işaret kurallarını ezberlemeden mantıksal modellemelerle (borcun azalması vb.) kavramasına ve çizgi diyaloglara dökmesine destek ol.",
        "expectedOutput": "4 sahneli kutup macerası çizgi romanı ve işaret çarpım kural tablosu"
      },
      {
        "id": "prj_mat7_2",
        "title": "Borsa Endeksleri ve Hisse Dalgalanmaları Finans Raporu",
        "unit": "1.Tema: Sayılar Ve Nicelikler (1)",
        "outcomeCode": "MAT.7.1.2",
        "projectType": "report",
        "description": "Yeşil enerji ve teknoloji hisselerinin haftalık değişimlerini rasyonel sayılar (ör. -3/4 puan düşüş, +1.25 artış) ve devirli ondalık sayılarla analiz eden genç yatırımcı piyasa raporu yaz.",
        "aiPrompt": "Öğrencinin rasyonel sayıları sayı doğrusunda gösterme, devirli ondalıkları kesre çevirme ve büyüklük karşılaştırmalarını finansal verilerle uygulamasına yardımcı ol.",
        "expectedOutput": "Hisse senedi değişim tablosu, sayı doğrusu grafiği ve yatırım analiz raporu"
      },
      {
        "id": "prj_mat7_3",
        "title": "Merdivenli İşlemleri Çözen Akıllı Algoritma Kılavuzu",
        "unit": "1.Tema: Sayılar Ve Nicelikler (1)",
        "outcomeCode": "MAT.7.1.3",
        "projectType": "problem_solver",
        "description": "Rasyonel sayılarla çok adımlı (merdivenli) kesir işlemlerini hata yapmadan en dipten yukarıya doğru basamak basamak çözen bir akış şeması ve akran destek kılavuzu tasarla.",
        "aiPrompt": "Öğrencinin işlem önceliği kurallarını (parantez, üs, çarpma/bölme, toplama/çıkarma) sistematik adımlara dökerek akış diyagramı oluşturmasına rehberlik et.",
        "expectedOutput": "Renkli akış diyagramı (flowchart), 3 örnek adım adım çözüm ve hata kontrol listesi"
      },
      {
        "id": "prj_mat7_4",
        "title": "Adil Fatura ve Ev Arkadaşlığı Maliyet Denklemleri Dosyası",
        "unit": "2.Tema: Cebirsel Düşünme",
        "outcomeCode": "MAT.7.2.1",
        "projectType": "problem_solver",
        "description": "İnternet, elektrik ve kira faturalarını oda büyüklüğüne ve kullanım süresine göre paylaştıran; birinci dereceden bir bilinmeyenli denklemler kurup (ör. 3x + 150 = 1200) çözen adil yönetim dosyası hazırla.",
        "aiPrompt": "Öğrencinin problem durumunu denklem olarak ifade etme ve eşitliğin korunumu ilkesiyle x bilinmeyenini yalnız bırakma basamaklarını çözmesine yardımcı ol.",
        "expectedOutput": "Fatura denklemleri modellemesi, çözüm aşamaları ve adil paylaştırma tablosu"
      },
      {
        "id": "prj_mat7_5",
        "title": "Güneş Paneli Sayısı ve Enerji Verimliliği Doğru/Ters Orantı Raporu",
        "unit": "2.Tema: Cebirsel Düşünme",
        "outcomeCode": "MAT.7.2.2",
        "projectType": "report",
        "description": "Güneş paneli sayısı arttıkça üretilen elektriğin artmasını (doğru orantı) ve işçi sayısı arttıkça montaj süresinin kısalmasını (ters orantı / k sabiti) grafiklerle kanıtlayan yeşil enerji raporu hazırla.",
        "aiPrompt": "Öğrencinin doğru orantıda bölümün (y/x=k), ters orantıda çarpımın (x.y=k) sabit olduğunu tablolar ve grafiklerle yorumlamasını sağla.",
        "expectedOutput": "Orantı sabitleri analizi, karşılaştırmalı grafikler ve enerji kurulum fizibilitesi"
      },
      {
        "id": "prj_mat7_6",
        "title": "Genç Girişimci Ekonomi Gazetesi: Startup Finansmanı ve KDV",
        "unit": "2.Tema: Cebirsel Düşünme",
        "outcomeCode": "MAT.7.2.3",
        "projectType": "newspaper",
        "description": "Yeni bir yazılım şirketi kuran gençlerin ürün maliyetine %20 KDV, %30 kâr marjı eklemesini ve yılbaşı kampanyasında %15 indirim uygulamasını haberleştiren girişimcilik gazetesi tasarla.",
        "aiPrompt": "Öğrencinin yüzde hesaplarını, kâr-zarar, indirim ve KDV problemlerini ticari hayattaki gerçek senaryolarla çözmesine rehberlik et.",
        "expectedOutput": "Fiyatlandırma stratejisi manşeti, KDV analiz tablosu ve girişimci röportajı"
      },
      {
        "id": "prj_mat7_7",
        "title": "Köprü Mühendisliği ve \"Z-U-M\" Kuralları Gezi Rehberi",
        "unit": "3.Tema: Geometrik Şekiller",
        "outcomeCode": "MAT.7.3.1",
        "projectType": "travel_guide",
        "description": "Çanakkale 1915 Köprüsü ve Eyfel Kulesi'ndeki paralel demir kirişleri kesen doğruların oluşturduğu iç ters (Z), karşı durumlu (U) ve yöndeş açıları turistlere anlatan yapı mühendisliği broşürü hazırla.",
        "aiPrompt": "Öğrencinin iki paralel doğruyu kesen bir doğrunun oluşturduğu açı ilişkilerini modern mimarlık ve köprü yapılarıyla bağdaştırmasını sağla.",
        "expectedOutput": "Köprü teknik çizimi, Z-U-M açı şemaları ve mühendislik gözlem broşürü"
      },
      {
        "id": "prj_mat7_8",
        "title": "Arıların Petek Mucizesi: Minimum Çevre, Maksimum Alan Raporu",
        "unit": "3.Tema: Geometrik Şekiller",
        "outcomeCode": "MAT.7.3.2",
        "projectType": "report",
        "description": "Arıların bal peteklerini neden daire veya kare değil de düzgün altıgen yaptıklarını; düzgün çokgenlerin iç açıları formülü (n-2).180/n ve alan optimizasyonu ile açıklayan matematiksel biyoloji raporu yaz.",
        "aiPrompt": "Öğrencinin düzgün çokgenlerin kenar, köşe, iç açı ve dış açı bağıntılarını doğadaki tasarım harikalarıyla ispatlamasına yardımcı ol.",
        "expectedOutput": "Çokgen açı hesaplama formülleri, balmumu tasarruf geometrisi ve analiz raporu"
      },
      {
        "id": "prj_mat7_9",
        "title": "Center Pivot Dairesel Tarım Sulama Verimlilik Dosyası",
        "unit": "4.Tema: Geometrik Nicelikler (1)",
        "outcomeCode": "MAT.7.4.1",
        "projectType": "problem_solver",
        "description": "Konya Ovası'nda merkezden dönerek sulama yapan sistemlerin (Center Pivot) daire dilimi alanı (pi.r^2.a/360) ve yay uzunluğunu hesaplayarak kuraklıkla mücadele eden akıllı tarım projesi hazırla.",
        "aiPrompt": "Öğrencinin çemberin çevresi (2.pi.r), dairenin alanı ve daire diliminin alan hesaplamalarını su tasarrufu mühendisliğinde kullanmasını sağla.",
        "expectedOutput": "Dairesel tarla yarıçap hesapları, sulanan alan metrekare tablosu ve su tasarruf planı"
      },
      {
        "id": "prj_mat7_10",
        "title": "Şehrin Enerji Haritası: Daire ve Çizgi Grafiği Gazetesi",
        "unit": "6.Tema: İstatistiksel Araştırma Süreci",
        "outcomeCode": "MAT.7.6.1",
        "projectType": "newspaper",
        "description": "Bir şehrin elektrik üretiminde kömür, hidroelektrik, rüzgar ve güneşin payını 360 derecelik daire grafiğinde merkez açılarla paylaştıran; son 5 yıllık emisyon düşüşünü çizgi grafiğiyle gösteren çevre gazetesi hazırla.",
        "aiPrompt": "Öğrencinin verileri daire grafiğine dönüştürürken oran kurma ve açı hesaplama becerisini, zaman içindeki değişimi çizgi grafiğiyle sunmasını pekiştir.",
        "expectedOutput": "Daire grafiği dilim açıları, 5 yıllık trend çizgi grafiği ve temiz enerji manşeti"
      }
    ]
  },
  "fen": {
    "5": [
      {
        "id": "prj_fen5_1",
        "title": "Güneş Kâşifleri: Uzay Bilim Dergisi Manşeti",
        "unit": "1. Ünite: Gökyüzündeki Komşularımız Ve Biz",
        "outcomeCode": "FB.5.1.1",
        "projectType": "newspaper",
        "description": "Güneş'in katmanlarını, yüzeyindeki koyu renkli Güneş lekelerini ve geometrik küresel yapısını inceleyen bir uzay sondasının gönderdiği fotoğraflarla hazırlanan 1 sayfalık bilim dergisi manşeti tasarla.",
        "aiPrompt": "Sen eğlenceli bir astrofizikçisin. Öğrencinin Güneş'in yapısı, sıcaklığı ve dönme hareketi hakkındaki bilimsel gerçekleri manşet haber ve infografik formatına dönüştürmesine yardım et.",
        "expectedOutput": "Güneş katmanları infografiği, Güneş lekeleri keşif haberi ve bilimsel köşe yazısı"
      },
      {
        "id": "prj_fen5_2",
        "title": "29 Günlük Ay Takvimi ve Simülasyon Gözlem Günlüğü",
        "unit": "1. Ünite: Gökyüzündeki Komşularımız Ve Biz",
        "outcomeCode": "FB.5.1.2",
        "projectType": "report",
        "description": "Evde karanlık odada el feneri ve pinpon topu kullanarak Ay'ın ana evrelerini (Yeni Ay, İlk Dördün, Dolunay, Son Dördün) simüle eden ve gökyüzü gözlem takvimi çıkaran deney raporu hazırla.",
        "aiPrompt": "Öğrencinin Ay'ın evrelerinin Dünya ve Güneş'e göre konumundan kaynaklandığını gözlem ve modellemeyle açıklamasını sağla.",
        "expectedOutput": "Evre fotoğrafları/çizimleri, 29 günlük gözlem çizelgesi ve deney sonuç raporu"
      },
      {
        "id": "prj_fen5_3",
        "title": "Kışın Kaymayan Süper Kış Ayakkabısı İnovasyonu",
        "unit": "2. Ünite: Kuvveti Tanıyalım",
        "outcomeCode": "FB.5.2.1",
        "projectType": "problem_solver",
        "description": "Buzlu ve karlı zeminlerde sürtünme kuvvetini artırarak kaymayı ve düşmeleri önleyen, doğadaki hayvan patilerinden (ör. kutup ayısı) ilham alan inovatif bir taban tasarım dosyası hazırla.",
        "aiPrompt": "Öğrencinin sürtünme kuvvetinin olumlu/olumsuz etkilerini, yüzey pürüzlülüğü ilişkisini mühendislik tasarımıyla çözmesine öncülük et.",
        "expectedOutput": "Ayakkabı tabanı prototip çizimi, malzeme sürtünme katsayısı analizi ve ürün dosyası"
      },
      {
        "id": "prj_fen5_4",
        "title": "Evdeki Malzemelerle Akıllı Dinamometre İcadı",
        "unit": "2. Ünite: Kuvveti Tanıyalım",
        "outcomeCode": "FB.5.2.2",
        "projectType": "report",
        "description": "Paket lastiği veya çelik yay, cetvel ve ataş kullanarak kendi dinamometresini üreten; farklı ağırlıktaki cisimleri (elma, kitap) Newton cinsinden ölçen bilimsel deney raporu hazırla.",
        "aiPrompt": "Öğrencinin yayların esneklik özelliği ile uygulanan kuvvet arasındaki doğru orantıyı ölçüm tablosuyla kanıtlamasına destek ver.",
        "expectedOutput": "Dinamometre yapım aşamaları şeması, uzama miktarı-kuvvet grafiği ve deney raporu"
      },
      {
        "id": "prj_fen5_5",
        "title": "Mikro Evrene Safari Rehberi: Mikroskobik Canlılar ve Mantarlar",
        "unit": "3. Ünite: Canlıların Yapısına Yolculuk",
        "outcomeCode": "FB.5.3.1",
        "projectType": "travel_guide",
        "description": "Bir su damlasındaki amipleri, paramesyumları ve ormandaki maya/küf mantarlarını turistlere tanıtan; yararlı ve zararlı mikroorganizmaları açıklayan heyecan verici bir biyoloji safari broşürü hazırla.",
        "aiPrompt": "Öğrencinin mikroskobik canlıların ve mantarların bitki olmadığını, besin zincirindeki ve insan sağlığındaki rollerini eğlenceli dille sunmasına yardım et.",
        "expectedOutput": "3 katlı mikro dünya gezi broşürü, yararlı/zararlı mikroorganizma sınıflandırması"
      },
      {
        "id": "prj_fen5_6",
        "title": "Gölge Oyunu ve Işığın Doğrusal Yolculuğu Çizgi Romanı",
        "unit": "4. Ünite: Işığın Dünyası",
        "outcomeCode": "FB.5.4.1",
        "projectType": "comic",
        "description": "Karagöz ve Hacivat'ın perde arkasında ışık kaynağına yaklaşıp uzaklaşarak gölgelerinin nasıl büyüyüp küçüldüğünü; ışığın doğrusal yayıldığını keşfettiği 4 sahneli resimli hikaye yaz.",
        "aiPrompt": "Öğrencinin ışığın doğrusal yayılması, tam gölge oluşumu ve opak/saydam madde özelliklerini geleneksel gölge oyunu karakterleriyle işlemesini sağla.",
        "expectedOutput": "4 karelik renkli çizgi roman ve gölge boyu değişim deneyi panosu"
      },
      {
        "id": "prj_fen5_7",
        "title": "Kutup Buzulları Eriyor: Hâl Değişimi ve İklim Gazetesi",
        "unit": "5. Ünite: Maddenin Doğası",
        "outcomeCode": "FB.5.5.1",
        "projectType": "newspaper",
        "description": "Erime, donma, buharlaşma, yoğuşma ve süblimleşme kavramlarını küresel ısınma ve kutup buzulları üzerinden inceleyen; su döngüsünü manşet habere taşıyan çevre gazetesi hazırla.",
        "aiPrompt": "Öğrencinin ısınma ve soğuma süreçlerinde maddenin tanecikli yapısındaki hâl değişimlerini çevre bilinciyle ilişkilendirmesine rehberlik et.",
        "expectedOutput": "Hâl değişimi şeması, kutup ayıları röportajı ve çevre eylem manşeti"
      },
      {
        "id": "prj_fen5_8",
        "title": "Gizemli Sıvının Kaynama Noktası ve Yoğunluk Dedektifi",
        "unit": "5. Ünite: Maddenin Doğası",
        "outcomeCode": "FB.5.5.2",
        "projectType": "report",
        "description": "Laboratuvarda etiketi kaybolmuş renksiz üç sıvının (su, etil alkol, zeytinyağı) kaynama noktası ve erime noktası gibi ayırt edici özelliklerini test ederek kimliklerini çözen dedektiflik raporu yaz.",
        "aiPrompt": "Öğrencinin saf maddelerin ayırt edici özelliklerini (erime, donma ve kaynama sıcaklıkları) bilimsel yöntem basamaklarıyla raporlamasına destek ol.",
        "expectedOutput": "Sıcaklık-zaman grafikleri, ayırt edici özellik tablosu ve dedektif sonuç tutanağı"
      },
      {
        "id": "prj_fen5_9",
        "title": "Deprem Anında Yanan Acil Durum Aydınlatma Devresi",
        "unit": "6. Ünite: Yaşamımızdaki Elektrik",
        "outcomeCode": "FB.5.6.1",
        "projectType": "problem_solver",
        "description": "Pil, ampul, anahtar ve iletken kablolar kullanarak sarsıntı anında sarkaç gibi hareket edip devreyi tamamlayarak yanan acil durum deprem aydınlatma prototip dosyası tasarla.",
        "aiPrompt": "Öğrencinin basit elektrik devresi elemanlarını, devre şeması çizimini ve açık/kapalı devre mantığını hayat kurtaran bir projede kullanmasını sağla.",
        "expectedOutput": "Devre şeması çizimi, sarsıntı anahtarı mekanizma planı ve prototip test dosyası"
      },
      {
        "id": "prj_fen5_10",
        "title": "Okulumuz İçin Sıfır Atık ve Biyo-Gübre Eylem Rehberi",
        "unit": "7. Ünite: Sürdürülebilir Yaşam Ve Geri Dönüşüm",
        "outcomeCode": "FB.5.7.1",
        "projectType": "travel_guide",
        "description": "Kantin organik atıklarından kompost (biyo-gübre) üretimi, kağıt ve plastiklerin geri dönüşüm yolculuğunu anlatan; okul bahçesini yeşillendiren adım adım sürdürülebilirlik kılavuzu oluştur.",
        "aiPrompt": "Öğrencinin geri dönüşümün doğal kaynakları koruma ve enerji tasarrufundaki önemini akranlarını harekete geçiren bir rehberle anlatmasına destek ver.",
        "expectedOutput": "Kompost yapım infografiği, geri dönüşüm kutuları haritası ve eko-okul manifestosu"
      }
    ],
    "6": [
      {
        "id": "prj_fen6_1",
        "title": "Gezegenler Arası Turizm Acentesi: Mars ve Jüpiter Seyahat Rehberi",
        "unit": "1. Ünite: Güneş Sistemi Ve Tutulmalar",
        "outcomeCode": "FB.6.1.1",
        "projectType": "travel_guide",
        "description": "İç gezegenler (Merkür, Venüs, Dünya, Mars) ve Dış gezegenlerin (Jüpiter, Satürn, Uranüs, Neptün) yüzey sıcaklıkları, uyduları ve halkalarını turistlere anlatan galaktik gezi broşürü hazırla.",
        "aiPrompt": "Öğrencinin gezegenlerin Güneş'e yakınlık sıralamasını, büyüklüklerini ve karasal/gazsal yapılarını hayali bir uzay seyahati broşüründe sunmasını sağla.",
        "expectedOutput": "Gezegenler karşılaştırma kartı, yerçekimi ve sıcaklık grafiği, uzay turizmi broşürü"
      },
      {
        "id": "prj_fen6_2",
        "title": "Gündüzün Geceye Döndüğü An: Tam Güneş Tutulması Özel Sayısı",
        "unit": "1. Ünite: Güneş Sistemi Ve Tutulmalar",
        "outcomeCode": "FB.6.1.3",
        "projectType": "newspaper",
        "description": "Ay'ın Dünya ile Güneş arasına girmesiyle oluşan Tam Güneş Tutulması anını ve Ay Tutulması'nı gökbilimciler, kuşlar ve halkın gözünden anlatan görsel ağırlıklı bir bilim gazetesi tasarla.",
        "aiPrompt": "Öğrencinin Güneş ve Ay tutulmalarının geometrik konumlarını (ışığın doğrusal yayılması, gölge konisi) gazete haberinde doğru açıklamasına rehberlik et.",
        "expectedOutput": "Tutulma modelleri şeması, teleskop gözlem haberleri ve uzman astronom röportajı"
      },
      {
        "id": "prj_fen6_3",
        "title": "Halat Çekme Turnuvası ve Dengelenmiş Kuvvet Analiz Dosyası",
        "unit": "2. Ünite: Kuvvetin Etkisinde Hareket",
        "outcomeCode": "FB.6.2.1",
        "projectType": "problem_solver",
        "description": "Sınıflar arası halat çekme yarışmasında sağa ve sola uygulanan kuvvetleri vektörel olarak çizen; bileşke kuvveti (Net kuvvet) sıfır ve sıfırdan farklı durumlarda inceleyen strateji kılavuzu hazırla.",
        "aiPrompt": "Öğrencinin kuvvetin yönü, doğrultusu, büyüklüğü ve dengelenmiş/dengelenmemiş kuvvetlerin hareket durumuna etkisini spor müsabakasıyla kavramasına destek ol.",
        "expectedOutput": "Vektörel kuvvet diyagramları, net kuvvet hesaplama tablosu ve kazanma taktiği"
      },
      {
        "id": "prj_fen6_4",
        "title": "Hızlı Tren Yol-Zaman ve Sürat Performans Raporu",
        "unit": "2. Ünite: Kuvvetin Etkisinde Hareket",
        "outcomeCode": "FB.6.2.3",
        "projectType": "report",
        "description": "Ankara-İstanbul yüksek hızlı treninin istasyonlar arası aldığı yol ve geçen zaman verilerini kullanarak Yol-Zaman ve Sürat-Zaman grafiklerini çizen bilimsel mühendislik raporu yaz.",
        "aiPrompt": "Öğrencinin sabit süratli hareketin özelliklerini, Sürat = Yol / Zaman formülünü ve grafik okuma/çizme yeteneklerini pekiştirmesine rehberlik et.",
        "expectedOutput": "Yol-Zaman grafiği, Sürat-Zaman grafiği ve tren hız optimizasyon raporu"
      },
      {
        "id": "prj_fen6_5",
        "title": "Bir Tohumun Çimlenme Günlüğü: Hangi Koşullar Gerekli?",
        "unit": "3. Ünite: Canlılarda Sistemler",
        "outcomeCode": "FB.6.3.3",
        "projectType": "report",
        "description": "Fasulye veya nohut tohumlarını farklı koşullarda (su/susuz, ışık/karanlık, sıcak/soğuk) çimlendirerek hipotez kurduğun, gözlem verilerini günlük tablosuna işlediğin deney raporu hazırla.",
        "aiPrompt": "Öğrencinin tohumun çimlenmesini etkileyen faktörlerle ilgili hipotez kurmasına, kontrol edilen/değiştirilen değişkenleri belirlemesine ve verilerinden sonuç çıkarmasına sokratik rehberlik et.",
        "expectedOutput": "Hipotez formu, günlük gözlem tablosu, çimlenme grafiği ve sonuç raporu"
      },
      {
        "id": "prj_fen6_6",
        "title": "Komuta Merkezi Beyin ve Hormonlar: Ergenlik Rehberi",
        "unit": "3. Ünite: Canlılarda Sistemler",
        "outcomeCode": "FB.6.3.6",
        "projectType": "comic",
        "description": "Refleks ve istemli hareketleri sinir sistemi modeliyle anlatan, iç salgı bezlerinin ve ergenlikte yaşanan bedensel-ruhsal değişimlerin sağlıklı yaşamla ilişkisini işleyen çizgi roman/bilgi kitapçığı hazırla.",
        "aiPrompt": "Öğrencinin sinir sisteminin görevlerini, iç salgı bezlerinin önemini ve ergenlik dönemi değişimlerini bilimsel ve duyarlı bir dille çizgi hikayede kurgulamasına destek ol.",
        "expectedOutput": "4 panelli çizgi roman, sinir sistemi modeli çizimi ve sağlıklı yaşam önerileri listesi"
      },
      {
        "id": "prj_fen6_7",
        "title": "Çukur Ayna ile Güneş Ocağı İcadı ve Pişirme Dosyası",
        "unit": "4. Ünite: Işığın Yansıması Ve Renkler",
        "outcomeCode": "FB.6.4.3",
        "projectType": "problem_solver",
        "description": "Çukur aynanın paralel gelen ışınları odak noktasında toplama özelliğini kullanarak kampçılar için elektrik ve ateşsiz yemek pişiren solar güneş fırını inovasyon dosyası hazırla.",
        "aiPrompt": "Öğrencinin düz, çukur ve tümsek aynaların kullanım alanlarını ve odak noktası ışık yansıması kurallarını yenilikçi bir cihaz tasarımında kullanmasını sağla.",
        "expectedOutput": "Çukur ayna odak ışın şeması, güneş ocağı prototip çizimi ve sıcaklık test verileri"
      },
      {
        "id": "prj_fen6_8",
        "title": "Renkli Sıvı Kulesi ve Yoğunluk (d=m/V) Deney Dosyası",
        "unit": "5. Ünite: Maddenin Ayırt Edici Özellikleri",
        "outcomeCode": "FB.6.5.3",
        "projectType": "report",
        "description": "Bal, bulaşık deterjanı, su, sıvı yağ ve alkolü aynı dereceli silindire dökerek yoğunluklarına göre katmanlaşmalarını sağlayan; kütle ve hacim ölçerek d=m/V hesabını kanıtlayan deney raporu yaz.",
        "aiPrompt": "Öğrencinin yoğunluk kavramını, birbirine karışmayan sıvıların dizilimini ve yoğunluğun saf maddeler için ayırt edici niteliğini bilimsel deneyle sunmasını sağla.",
        "expectedOutput": "Katmanlı sıvı kulesi fotoğrafı, kütle-hacim-yoğunluk tablosu ve sonuç raporu"
      },
      {
        "id": "prj_fen6_9",
        "title": "Kısa Devre Çetesi vs Yalıtkan Muhafızlar Çizgi Serisi",
        "unit": "6. Ünite: Elektriğin İletimi Ve Direnç",
        "outcomeCode": "FB.6.6.1",
        "projectType": "comic",
        "description": "Evdeki prizleri ve elektrik kablolarını koruyan plastik/kauçuk Yalıtkan Muhafızların, tuzlu su ve metal çivilerle kısa devre yapmaya çalışan Kısa Devre Çetesini durdurduğu macera.",
        "aiPrompt": "Öğrencinin elektriği ileten (tuzlu su, bakır, limon suyu) ve iletmeyen (saf su, plastik, porselen) maddeleri eğlenceli süper kahraman çatışmasıyla kurgulamasına destek ol.",
        "expectedOutput": "4 sahneli elektrik güvenliği çizgi romanı ve iletken-yalıtkan test listesi"
      },
      {
        "id": "prj_fen6_10",
        "title": "Yaşam Ağı: Biyoçeşitlilik Koruma Gazetesi",
        "unit": "7. Ünite: Sürdürülebilir Yaşam Ve Etkileşim",
        "outcomeCode": "FB.6.7.2",
        "projectType": "newspaper",
        "description": "Yaşadığın bölgedeki ya da ülkemizdeki nesli tehlike altındaki bir canlıyı ve biyoçeşitliliği tehdit eden faktörleri (habitat kaybı, kirlilik, avcılık) araştırma verileriyle haberleştiren, çözüm önerileri sunan çevre gazetesi tasarla.",
        "aiPrompt": "Öğrencinin biyoçeşitliliğin önemini, tehdit eden faktörleri ve yakın çevresindeki bir çevre problemine çözüm önerisini verilere dayanarak gazetecilik üslubuyla aktarmasını sağla.",
        "expectedOutput": "Biyoçeşitlilik haritası, tehdit faktörleri grafiği, uzman röportajı ve çözüm önerileri"
      }
    ],
    "7": [
      {
        "id": "prj_fen7_1",
        "title": "James Webb Derin Uzay Gazetesi: Ötegezegenlerde Yaşam İzi",
        "unit": "1. Ünite: Uzay Çağı",
        "outcomeCode": "FB.7.1.1",
        "projectType": "newspaper",
        "description": "James Webb Uzay Teleskobu'nun çektiği en uzak galaksi fotoğraflarını, teleskopların optik yapısını ve uzay araştırmalarının günlük hayatımıza kazandırdığı icatları (teflon, cırt cırt, bebek maması) anlatan gazete hazırla.",
        "aiPrompt": "Öğrencinin teleskop türlerini (aynallı, mercekli, uzay teleskopları) ve uzay araştırmalarının insanlığa faydalarını bilim haberciliği diliyle kurgulamasına rehberlik et.",
        "expectedOutput": "Derin uzay manşeti, teleskop optik şeması ve uzay teknolojisi ürün kataloğu"
      },
      {
        "id": "prj_fen7_2",
        "title": "Yörünge Temizleyici (Space Cleaner) İnovasyon Dosyası",
        "unit": "1. Ünite: Uzay Çağı",
        "outcomeCode": "FB.7.1.2",
        "projectType": "problem_solver",
        "description": "Dünya yörüngesinde dönen ömrü tükenmiş uydular ve roket parçalarının yarattığı uzay kirliliğini lazer veya manyetik robotik ağlarla toplayıp atmosfere iterek yok eden mühendislik projesi tasarla.",
        "aiPrompt": "Öğrencinin uzay kirliliğinin nedenlerini, gelecekteki uzay görevlerine tehdidini ve yaratıcı bir teknolojik çözüm tasarımını yapılandırmasına yardımcı ol.",
        "expectedOutput": "Uzay kirliliği haritası, Space Cleaner robot şeması ve operasyon eylem planı"
      },
      {
        "id": "prj_fen7_3",
        "title": "Mikroskobik Metropol: Bitki ve Hayvan Hücresi Gezi Rehberi",
        "unit": "3. Ünite: Vücudumuzdaki Sistemler",
        "outcomeCode": "FB.7.3.1",
        "projectType": "travel_guide",
        "description": "Hücreyi bir şehre benzeten; Çekirdeği belediye binası, Mitokondriyi elektrik santrali, Ribozomu protein fabrikası, Kloroplastı güneş enerjisi paneli olarak tanıtan büyüleyici bir hücre turu broşürü hazırla.",
        "aiPrompt": "Öğrencinin hücre organellerinin görevlerini, bitki hücresi ile hayvan hücresi arasındaki farkları (hücre duvarı, kloroplast, sentriyol) analoji yöntemiyle açıklamasını sağla.",
        "expectedOutput": "Hücre metropol haritası, organel görev kartları ve bitki-hayvan hücresi kıyaslama tablosu"
      },
      {
        "id": "prj_fen7_4",
        "title": "Kromozomların Dansı: Mitoz ve Mayoz Macerası Çizgi Romanı",
        "unit": "3. Ünite: Vücudumuzdaki Sistemler",
        "outcomeCode": "FB.7.3.2",
        "projectType": "comic",
        "description": "Vücudumuzdaki bir yaranın mitozla onarılmasını ve mayoz bölünmedeki parça değişimi (crossing-over) sayesinde kardeşlerin neden birbirine tıpatıp benzemediğini anlatan 4 karelik genetik çizgi romanı oluştur.",
        "aiPrompt": "Öğrencinin mitoz bölünmenin evrelerini, kromozom sayısının sabit kalışını ve mayozun genetik çeşitlilik sağlama mekanizmasını diyaloglarla resmetmesine destek ver.",
        "expectedOutput": "4 panelli bölünme evreleri çizgi romanı ve mitoz-mayoz karşılaştırma tablosu"
      },
      {
        "id": "prj_fen7_5",
        "title": "Gezegenler Arası Kütle ve Ağırlık Dinamometre Raporu",
        "unit": "2. Ünite: Kuvvet Ve Enerjiyi Keşfedelim",
        "outcomeCode": "FB.7.2.1",
        "projectType": "report",
        "description": "60 kg kütleli bir astronotun Dünya, Ay, Jüpiter ve uzay boşluğundaki kütlesini ve dinamometre ile ölçülen ağırlığını (G=m.g) karşılaştıran; kütle-ağırlık farkını kanıtlayan fizik laboratuvarı raporu yaz.",
        "aiPrompt": "Öğrencinin kütlenin değişmeyen madde miktarı olduğunu (kg), ağırlığın ise yerçekimi kuvveti olduğunu (N) matematiksel hesaplamalar ve deney diliyle sunmasına rehberlik et.",
        "expectedOutput": "Gezegen yerçekimi ivmesi tablosu, kütle-ağırlık grafiği ve analitik çıkarım raporu"
      },
      {
        "id": "prj_fen7_6",
        "title": "Sonsuz Hız Roller Coaster: Enerji Dönüşümü Mühendislik Dosyası",
        "unit": "2. Ünite: Kuvvet Ve Enerjiyi Keşfedelim",
        "outcomeCode": "FB.7.2.2",
        "projectType": "problem_solver",
        "description": "Lunaparktaki hız treninin en tepedeki çekim potansiyel enerjisini en dipte maksimum kinetik enerjiye dönüştürdüğü; sürtünme olmasaydı mekanik enerjinin nasıl korunacağını modelleyen lunapark projesi tasarla.",
        "aiPrompt": "Öğrencinin kinetik enerji (kütle ve sürat bağıntısı) ile çekim potansiyel enerjisi (kütle ve yükseklik bağıntısı) arasındaki dönüşümleri hesaplamasına öncülük et.",
        "expectedOutput": "Roller coaster pist kesiti çizimi, potansiyel-kinetik enerji grafikleri ve mühendislik dosyası"
      },
      {
        "id": "prj_fen7_7",
        "title": "Göz Kusurları ve İnce/Kalın Kenarlı Mercek Deney Dosyası",
        "unit": "4. Ünite: Işığın Kırılması Ve Mercekler",
        "outcomeCode": "FB.7.4.1",
        "projectType": "report",
        "description": "Miyop (uzağı görememe) ve Hipermetrop (yakını görememe) göz kusurlarını optik kutuda simüle eden; kalın ve ince kenarlı merceklerin ışığı kırarak görüntüyü sarı lekeye odaklamasını kanıtlayan rapor hazırla.",
        "aiPrompt": "Öğrencinin ışığın kırılması kanunlarını, az yoğundan çok yoğuna geçişi ve merceklerin odaklama özelliklerini optik deney raporu formatında yapılandırmasına yardım et.",
        "expectedOutput": "Mercek ışın kırılma şemaları, göz kusuru simülasyon çizimleri ve optisyenlik raporu"
      },
      {
        "id": "prj_fen7_8",
        "title": "Proton, Nötron ve Elektronun Çekirdek Çatışması Çizgi Serisi",
        "unit": "5. Ünite: Maddenin Tanecikli Yapısı",
        "outcomeCode": "FB.7.5.1",
        "projectType": "comic",
        "description": "Atom çekirdeğindeki pozitif yüklü Proton ve yüksüz Nötron ile katmanlarda ışık hızıyla dönen yaramaz negatif Elektronların kimyasal bağ kurma serüvenini anlatan mizahi atom çizgi romanı.",
        "aiPrompt": "Öğrencinin atomun yapısını, atom altı parçacıkların kütle ve yüklerini, geçmişten günümüze atom modellerini (Dalton, Thomson, Rutherford, Bohr) çizgi öyküyle pekiştirmesini sağla.",
        "expectedOutput": "4 sahneli atom altı dünyası çizgi romanı ve tarihsel atom modelleri zaman şeridi"
      },
      {
        "id": "prj_fen7_9",
        "title": "Deniz Suyunu İçme Suyuna Dönüştürme: Karışımları Ayırma Gazetesi",
        "unit": "5. Ünite: Maddenin Tanecikli Yapısı",
        "outcomeCode": "FB.7.5.2",
        "projectType": "newspaper",
        "description": "Homojen ve heterojen karışımları inceleyen; kuraklık tehdidine karşı deniz suyunu basit ve ayrımsal damıtma (buharlaştırma-yoğuşturma) ile içme suyuna dönüştüren arıtma tesisini anlatan çevre manşeti hazırla.",
        "aiPrompt": "Öğrencinin çözelti, çözücü, çözünen kavramları ile karışımları ayırma yöntemlerini (buharlaştırma, yoğunluk farkı, süzme, damıtma) sanayi ve ekoloji haberciliğiyle birleştirmesine destek ver.",
        "expectedOutput": "Damıtma düzeneği şeması, arıtma tesisi röportajı ve su tasarruf manşeti"
      },
      {
        "id": "prj_fen7_10",
        "title": "Akıllı Ev Elektrik Mimarisi: Seri ve Paralel Devre Tasarımı",
        "unit": "6. Ünite: Yaşamımızdaki Elektrik",
        "outcomeCode": "FB.7.6.1",
        "projectType": "problem_solver",
        "description": "Bir odadaki ampul patladığında diğer odaların sönmemesi için paralel bağlı akıllı ev devresi tasarlayan; seri ve paralel bağlamada eşdeğer direnç ve ampul parlaklıklarını test eden elektrik tesisat dosyası oluştur.",
        "aiPrompt": "Öğrencinin seri ve paralel bağlamada akım, gerilim ve direnç (Ohm Kanunu) ilişkilerini ev tesisatı mühendisliği perspektifinde çözmesine rehberlik et.",
        "expectedOutput": "Ev elektrik tesisat planı, seri-paralel karşılaştırma tablosu ve parlaklık test raporu"
      }
    ]
  },
  "sosyal": {
    "5": [
      {
        "id": "prj_sb5_1",
        "title": "Rollerim ve Haklarım Çizgi Romanı: Evde Evlat, Okulda Öğrenci",
        "unit": "1. Öğrenme Alanı: Birlikte Yaşamak",
        "outcomeCode": "SB.5.1.1",
        "projectType": "comic",
        "description": "Aynı gün içinde ailede evlat, okulda sınıf başkanı, basketbol takımında kaptan olan bir çocuğun farklı gruplardaki rollerini, hak ve sorumluluklarını anlatan 4 karelik renkli çizgi hikaye oluştur.",
        "aiPrompt": "Öğrencinin birey, grup, rol, hak ve sorumluluk kavramları arasındaki bağı günlük hayatından somut örneklerle kurgulamasına yardımcı ol.",
        "expectedOutput": "4 panelli diyaloglu çizgi roman ve roller-sorumluluklar tablosu"
      },
      {
        "id": "prj_sb5_2",
        "title": "Yedi Bölge Yedi Renk: Kültürel Zenginliklerimiz Gezi Broşürü",
        "unit": "1. Öğrenme Alanı: Birlikte Yaşamak",
        "outcomeCode": "SB.5.1.2",
        "projectType": "travel_guide",
        "description": "Karadeniz'in horonundan Ege'nin zeybeğine, Gaziantep mutfağından Erzurum barına kadar Türkiye'nin somut ve somut olmayan kültürel miras ögelerini tanıtan zengin içerikli bir gezi rehberi hazırla.",
        "aiPrompt": "Öğrencinin kültürel farklılıkların ayrılık değil zenginlik olduğunu vurgulayan, saygı ve hoşgörü aşılayan bir üslup kullanmasını sağla.",
        "expectedOutput": "Görsel destekli 3 katlı kültürel miras broşürü ve yöresel gelenekler haritası"
      },
      {
        "id": "prj_sb5_3",
        "title": "Yaşadığımız İlin Coğrafi Özellikleri ve İklimi Gazetesi",
        "unit": "2. Öğrenme Alanı: Evimiz Dünya",
        "outcomeCode": "SB.5.2.1",
        "projectType": "newspaper",
        "description": "Yaşadığın ilin dağları, ovaları, akarsuları ve iklim tipinin insanların giyimine, konut tiplerine ve ekonomik faaliyetlerine etkisini haberleştiren yerel bir coğrafya gazetesi tasarla.",
        "aiPrompt": "Öğrencinin fiziki harita işaretlerini (renkler ve yükselti basamakları) ve göreceli konum özelliklerini yerel haber diliyle aktarmasına rehberlik et.",
        "expectedOutput": "Fiziki harita krokisi, hava durumu köşesi ve yerel ekonomiye coğrafi etki manşeti"
      },
      {
        "id": "prj_sb5_4",
        "title": "Mahallemiz İçin Deprem ve Sel Acil Eylem Kılavuzu",
        "unit": "2. Öğrenme Alanı: Evimiz Dünya",
        "outcomeCode": "SB.5.2.2",
        "projectType": "problem_solver",
        "description": "Doğal afetlere karşı mahalle toplanma alanlarını haritalandıran, afet çantasında bulunması gerekenleri listeleyen ve panik yapmadan tahliye planı sunan sivil savunma rehberi hazırla.",
        "aiPrompt": "Öğrencinin doğal afetlerin nedenlerini, insan faktörünün afetlerdeki rolünü ve afet bilincini uygulanabilir eylem planına dönüştürmesine destek ver.",
        "expectedOutput": "Afet toplanma alanı krokisi, deprem çantası kontrol listesi ve aile acil durum planı"
      },
      {
        "id": "prj_sb5_5",
        "title": "Antik Anadolu Uygarlıkları Gezi Rehberi: Hitit, Frig ve Urartular",
        "unit": "3. Öğrenme Alanı: Ortak Mirasımız",
        "outcomeCode": "SB.5.3.1",
        "projectType": "travel_guide",
        "description": "Hattuşa'da Hitit tabletlerini, Gordion'da Frig fibulalarını ve Van Kalesi'nde Urartu su kanallarını keşfeden bir arkeolog gibi turistlere yönelik tarihi seyahat broşürü oluştur.",
        "aiPrompt": "Öğrencinin Anadolu uygarlıklarının insanlık mirasına katkılarını (ilk yazılı antlaşma Kadeş, tarım kanunları, madencilik) ilgi çekici bir rehberle sunmasını sağla.",
        "expectedOutput": "3 panelli tarihi uygarlıklar broşürü, arkeolojik eser fotoğrafları ve antik rota haritası"
      },
      {
        "id": "prj_sb5_6",
        "title": "Tarihî Miras Muhafızları: Definecilere Karşı Müzecilik Gazetesi",
        "unit": "3. Öğrenme Alanı: Ortak Mirasımız",
        "outcomeCode": "SB.5.3.2",
        "projectType": "newspaper",
        "description": "Tarihi eser kaçakçılığını önleyen güvenlik güçleri, müzelerin önemi ve restorasyon çalışmalarını manşete taşıyan; tarihi mirası koruma bilinci aşılayan bülten tasarla.",
        "aiPrompt": "Öğrencinin ortak kültürel mirasın korunması gerektiğini, tarihi eserlerin geçmişle gelecek arasındaki köprü olduğunu vurgulamasına destek ol.",
        "expectedOutput": "Manşet haber, müze müdürü ile röportaj ve tarihi miras koruma manifestosu"
      },
      {
        "id": "prj_sb5_7",
        "title": "Sınıf Başkanlığı Seçimi ve Sandığın Gücü Çizgi Romanı",
        "unit": "4. Öğrenme Alanı: Yaşayan Demokrasimiz",
        "outcomeCode": "SB.5.4.1",
        "projectType": "comic",
        "description": "Okulda yapılan başkanlık seçiminde adayların propaganda konuşmaları, gizli oy açık sayım ilkeleri ve seçilen adayı tebrik eden arkadaşlarının demokratik olgunluğunu anlatan çizgi hikaye.",
        "aiPrompt": "Öğrencinin demokrasi, cumhuriyet, seçme ve seçilme hakkı kavramlarını okul yaşamındaki pratikle içselleştirmesine yardımcı ol.",
        "expectedOutput": "4 karelik seçim macerası çizgi romanı ve demokratik değerler sözlüğü"
      },
      {
        "id": "prj_sb5_8",
        "title": "Küçük Tasarruflarla Büyük Gelecek: Aile Bütçe Yönetim Planı",
        "unit": "5. Öğrenme Alanı: Hayatımızdaki Ekonomi",
        "outcomeCode": "SB.5.5.1",
        "projectType": "problem_solver",
        "description": "İstek ve ihtiyaç ayrımını netleştiren, aylık gelir-gider dengesini kuran, faturalarda elektrik ve su tasarrufuyla yılda bir bilgisayar parası biriktiren aile bütçe kılavuzu hazırla.",
        "aiPrompt": "Öğrencinin bilinçli tüketici davranışlarını, tasarrufun aile ve ülke ekonomisine katkısını matematiksel bütçe tablosuyla kurgulamasına destek ver.",
        "expectedOutput": "Aylık aile bütçe şablonu, istek-ihtiyaç kartları ve tasarruf eylem planı"
      },
      {
        "id": "prj_sb5_9",
        "title": "Okulda İsraf Avcıları: Su ve Enerji Verimlilik Raporu",
        "unit": "5. Öğrenme Alanı: Hayatımızdaki Ekonomi",
        "outcomeCode": "SB.5.5.2",
        "projectType": "report",
        "description": "Okul tuvaletlerinde damlatan muslukları ve boş sınıflarda açık kalan lambaları tespit edip okul idaresine somut tasarruf rakamları sunan çevre ve ekonomi denetim raporu yaz.",
        "aiPrompt": "Öğrencinin kaynakların sınırlı olduğu gerçeğini, israfın doğal kaynaklara zararını araştırma ve raporlama basamaklarıyla belgelemesini sağla.",
        "expectedOutput": "İsraf takip tablosu, fotoğraf kanıtları ve okul idaresine tasarruf öneri raporu"
      },
      {
        "id": "prj_sb5_10",
        "title": "Eski Mahalle Oyunları vs Akıllı Telefonlar Gazetesi",
        "unit": "6. Öğrenme Alanı: Teknoloji Ve Sosyal Bilimler",
        "outcomeCode": "SB.5.6.1",
        "projectType": "newspaper",
        "description": "Teknolojinin hayatımıza getirdiği kolaylıklar ile yüz yüze iletişimi ve sokak komşuluğunu azaltması gibi olumsuz etkilerini dedeler ve torunlar üzerinden tartışan bir gazete hazırlığı yap.",
        "aiPrompt": "Öğrencinin teknolojinin sosyalleşme, kültür ve günlük yaşam üzerindeki olumlu/olumsuz etkilerini nesnel ve dengeli bir bakış açısıyla haberleştirmesine rehberlik et.",
        "expectedOutput": "Kuşaklar arası röportaj manşeti, dijital bağımlılık anketi ve teknoloji etik köşesi"
      }
    ],
    "6": [
      {
        "id": "prj_sb6_1",
        "title": "Kıtaları Birleştiren Köprü: Türkiye Jeopolitik Rehberi",
        "unit": "2. Öğrenme Alanı: Evimiz Dünya",
        "outcomeCode": "SB.6.2.1",
        "projectType": "travel_guide",
        "description": "Türkiye'nin Asya ve Avrupa arasındaki stratejik konumunu, İstanbul ve Çanakkale boğazlarını, enerji koridoru (boru hatları) rolünü yabancı diplomatlara anlatan jeopolitik broşür hazırla.",
        "aiPrompt": "Öğrencinin kıtalar, okyanuslar, paralel ve meridyen kavramlarını Türkiye'nin mutlak ve göreceli konumuyla harmanlamasına destek ol.",
        "expectedOutput": "Jeopolitik konum haritası, boğazlar ticaret hacmi grafiği ve 3 katlı tanıtım broşürü"
      },
      {
        "id": "prj_sb6_2",
        "title": "Üç İklim Üç Yaşam: Karadeniz, Akdeniz ve Karasal Tarım Raporu",
        "unit": "2. Öğrenme Alanı: Evimiz Dünya",
        "outcomeCode": "SB.6.2.2",
        "projectType": "report",
        "description": "Çay ve fındıktan narenciyeye, buğdaydan pamuğa kadar Türkiye'deki iklim tiplerinin bitki örtüsü ve tarımsal üretime etkisini inceleyen ziraat ve coğrafya araştırma raporu yaz.",
        "aiPrompt": "Öğrencinin iklimin insan yaşamına, konut tipine (ahşap, taş, kerpiç) ve ekonomik faaliyetlere doğrudan etkisini neden-sonuç bağıyla raporlaştırmasına öncülük et.",
        "expectedOutput": "İklim-bitki örtüsü karşılaştırma tablosu, yağış grafikleri ve tarım analiz raporu"
      },
      {
        "id": "prj_sb6_3",
        "title": "Orhun Abideleri'nin İzinde: Bilge Kağan'ın Öğütleri Çizgi Romanı",
        "unit": "3. Öğrenme Alanı: Ortak Mirasımız",
        "outcomeCode": "SB.6.3.1",
        "projectType": "comic",
        "description": "Orhun Yazıtları'nı taşa kazıyan Yollug Tigin'in tanıklığında; Bilge Kağan ve Kültigin'in Türk milletine birlik, adalet ve bağımsızlık öğütlerini anlatan tarihi epik çizgi roman tasarla.",
        "aiPrompt": "Öğrencinin ilk Türk devletlerinin (Hun, Kök Türk, Uygur) sosyal yapısını, kurultay meclisini, töre kavramını ve konargöçer yaşamını kurgulamasına rehberlik et.",
        "expectedOutput": "4 sahneli tarihi çizgi roman ve Orhun alfabesiyle yazılmış mini kitabe eki"
      },
      {
        "id": "prj_sb6_4",
        "title": "Bağdat Beytülhikme Bilim Gazetesi: Sıfırın ve Cebirin Keşfi",
        "unit": "3. Öğrenme Alanı: Ortak Mirasımız",
        "outcomeCode": "SB.6.3.2",
        "projectType": "newspaper",
        "description": "7-13. yüzyıllar arasında İslam medeniyetinin bilim başkenti Bağdat'taki Bilgelik Evi'ni (Beytülhikme); Harezmi, Biruni ve İbni Heysem'in buluşlarını anlatan bilim tarihi gazetesi hazırla.",
        "aiPrompt": "Öğrencinin İslam medeniyetinin insanlığın ortak bilim, tıp, astronomi ve felsefe mirasına katkılarını somut delillerle haberleştirmesine yardımcı ol.",
        "expectedOutput": "Beytülhikme manşeti, Harezmi ile cebir röportajı ve astronomi rasathane çizimi"
      },
      {
        "id": "prj_sb6_5",
        "title": "İpek Yolu Kervansarayları ve Selçuklu Ticaret Rehberi",
        "unit": "3. Öğrenme Alanı: Ortak Mirasımız",
        "outcomeCode": "SB.6.3.3",
        "projectType": "travel_guide",
        "description": "Selçuklular döneminde tüccarların 3 gün ücretsiz konakladığı kervansarayları, sigorta sistemini ve ahi loncalarını tanıtan tarihi İpek Yolu gezgin broşürü oluştur.",
        "aiPrompt": "Öğrencinin Türk-İslam devletlerinde ticaretin geliştirilmesi için alınan önlemleri ve sosyal devlet anlayışını broşür formatında sunmasını sağla.",
        "expectedOutput": "İpek Yolu kervansaray güzergahı haritası, ahi kuralları ve seyahat broşürü"
      },
      {
        "id": "prj_sb6_6",
        "title": "Zaman Yolcusunun Yönetim Biçimleri Karşılaştırma Kitapçığı",
        "unit": "4. Öğrenme Alanı: Yaşayan Demokrasimiz",
        "outcomeCode": "SB.6.4.1",
        "projectType": "comic",
        "description": "Monarşi krallığından teokrasi tapınağına, oligarşi meclisinden cumhuriyet sandığına ışınlanan bir zaman yolcusunun halkın egemenliği ve insan hakları açısından cumhuriyetin üstünlüğünü gördüğü çizgi serüven.",
        "aiPrompt": "Öğrencinin monarşi, oligarşi, teokrasi ve cumhuriyet yönetim sistemlerini vatandaşlık hakları ve kuvvetler ayrılığı yönünden kıyaslamasına destek ver.",
        "expectedOutput": "4 panelli yönetim biçimleri çizgi romanı ve karşılaştırmalı analitik tablo"
      },
      {
        "id": "prj_sb6_7",
        "title": "Tüketici Hakem Heyeti Başvuru ve Ayıplı Mal Çözüm Dosyası",
        "unit": "4. Öğrenme Alanı: Yaşayan Demokrasimiz",
        "outcomeCode": "SB.6.4.2",
        "projectType": "problem_solver",
        "description": "Satın aldığı bozuk bir tableti iade etmeyen mağazaya karşı e-Devlet üzerinden Tüketici Hakem Heyetine resmi dilekçe yazan ve hakkını geri alan bilinçli tüketici dosyası hazırla.",
        "aiPrompt": "Öğrencinin temel hak ve özgürlüklerini koruma yollarını, yasal hak arama mekanizmalarını (Tüketici Hakem Heyeti, CİMER) uygulayarak öğrenmesini sağla.",
        "expectedOutput": "Resmi dilekçe örneği, fatura ve garanti belgesi analizi, hak arama yol haritası"
      },
      {
        "id": "prj_sb6_8",
        "title": "Türkiye'nin Yer Altı Zenginlikleri ve Bor Madeni Raporu",
        "unit": "5. Öğrenme Alanı: Hayatımızdaki Ekonomi",
        "outcomeCode": "SB.6.5.1",
        "projectType": "report",
        "description": "Dünya bor rezervlerinin %73'üne sahip Türkiye'nin bor madenini batarya, cam ve savunma sanayisinde nasıl katma değerli ürüne dönüştürebileceğini inceleyen madencilik ve ekonomi raporu yaz.",
        "aiPrompt": "Öğrencinin Türkiye'nin maden kaynakları, enerji potansiyeli ve ham madde ihracatı yerine işlenmiş ürün stratejisini analiz etmesine rehberlik et.",
        "expectedOutput": "Maden yatakları haritası, bor kullanım alanları infografiği ve milli ekonomi raporu"
      },
      {
        "id": "prj_sb6_9",
        "title": "Geleceğin Kariyer Rehberi: Hangi Meslek Sana Göre?",
        "unit": "5. Öğrenme Alanı: Hayatımızdaki Ekonomi",
        "outcomeCode": "SB.6.5.2",
        "projectType": "newspaper",
        "description": "Yapay zeka eğiticisi, dikey tarım uzmanı ve yenilenebilir enerji teknikeri gibi 2035'in popüler mesleklerini tanıtan; öğrencilerin ilgi ve yeteneklerine uygun meslek testi içeren kariyer gazetesi tasarla.",
        "aiPrompt": "Öğrencinin meslek seçiminde ilgi, yetenek ve ekonomik ihtiyaç dengesini kurmasına, geleceğin çalışma dünyasını vizyoner şekilde yorumlamasına yardım et.",
        "expectedOutput": "Meslekler manşet haberi, uzmanlarla kariyer mülakatları ve kişilik-meslek eşleştirme testi"
      },
      {
        "id": "prj_sb6_10",
        "title": "Korsana Karşı Emeğin Savunması: Patent ve Telif Kılavuzu",
        "unit": "6. Öğrenme Alanı: Teknoloji Ve Sosyal Bilimler",
        "outcomeCode": "SB.6.6.1",
        "projectType": "problem_solver",
        "description": "Yeni bir icat yapan veya kitap yazan genç mucitler için Türk Patent ve Marka Kurumuna patent başvuru adımlarını, intihal (aşırma) yapmamanın ahlaki kurallarını anlatan fikri mülkiyet dosyası hazırla.",
        "aiPrompt": "Öğrencinin bilimsel etik, telif hakkı ve korsan ürünlerle mücadelenin emeğe saygı ve inovasyon ekosistemi için önemini kavramasına destek ol.",
        "expectedOutput": "Örnek patent başvuru formu, telif hakkı sembolleri rehberi ve korsanla mücadele planı"
      }
    ],
    "7": [
      {
        "id": "prj_sb7_1",
        "title": "Sen Dili vs Ben Dili: Çatışmaları Önleyen İletişim Çizgi Romanı",
        "unit": "1. Öğrenme Alanı: Birlikte Yaşamak",
        "outcomeCode": "SB.7.1.1",
        "projectType": "comic",
        "description": "\"Odanı hiç toplamıyorsun!\" (Sen dili) yerine \"Odan dağınık olunca yoruluyorum ve üzülüyorum\" (Ben dili) demenin aile ve akran çatışmalarını nasıl çözdüğünü anlatan 4 karelik psikolojik çizgi hikaye.",
        "aiPrompt": "Öğrencinin olumlu ve olumsuz iletişim tutumlarını (önyargı, empati, beden dili, aktif dinleme) günlük diyaloglarda dönüştürmesine rehberlik et.",
        "expectedOutput": "4 panelli karşılaştırmalı diyalog çizgi romanı ve empati iletişim rehberi"
      },
      {
        "id": "prj_sb7_2",
        "title": "Tıklama Tuzağına (Clickbait) Düşme: Doğru Medya Okurluğu Gazetesi",
        "unit": "1. Öğrenme Alanı: Birlikte Yaşamak",
        "outcomeCode": "SB.7.1.2",
        "projectType": "newspaper",
        "description": "Sansasyonel ve yalan haberlerin internette yayılma hızını inceleyen; RTÜK, basın ahlak esasları ve doğru bilgiye ulaşma filtrelerini anlatan eleştirel bir medya okuryazarlığı bülteni tasarla.",
        "aiPrompt": "Öğrencinin medyanın kamuoyu oluşturmadaki gücünü, kitle iletişim özgürlüğü ve özel hayatın gizliliği dengesini gazetecilik diliyle irdelemesine destek ver.",
        "expectedOutput": "Clickbait analizi manşeti, basın ilkeleri köşesi ve güvenilir haber doğrulama kılavuzu"
      },
      {
        "id": "prj_sb7_3",
        "title": "Söğüt'ten Cihan Devletine: Osmanlı Hoşgörü Politikası Broşürü",
        "unit": "3. Öğrenme Alanı: Ortak Mirasımız",
        "outcomeCode": "SB.7.3.1",
        "projectType": "travel_guide",
        "description": "Osmanlı Devleti'nin kısa sürede beylikten imparatorluğa dönüşmesini sağlayan İstimalet (hoşgörü) ve İskan (yerleştirme) politikalarını Balkanlar'daki izleri üzerinden anlatan tarihi gezi rehberi oluştur.",
        "aiPrompt": "Öğrencinin Osmanlı'nın fethedilen topraklardaki gayrimüslim halkın inanç ve geleneklerine saygı göstermesinin kalıcılıktaki rolünü kavramasını sağla.",
        "expectedOutput": "3 katlı tarihi gezi broşürü, İskan ve İstimalet haritası ve Ahi teşkilatı notları"
      },
      {
        "id": "prj_sb7_4",
        "title": "29 Mayıs 1453: İstanbul'un Fethi Özel Zafer Manşeti",
        "unit": "3. Öğrenme Alanı: Ortak Mirasımız",
        "outcomeCode": "SB.7.3.2",
        "projectType": "newspaper",
        "description": "Fatih Sultan Mehmet'in gemileri karadan yürütme dehası, şahi toplarının dökümü ve fethin Türk ve dünya tarihi açısından sonuçlarını (Orta Çağ'ın kapanışı) anlatan tarihi gazete sayfası hazırla.",
        "aiPrompt": "Öğrencinin fethin askeri, siyasi, ekonomik ve kültürel sonuçlarını dönemin tarihi atmosferine uygun başlık ve röportajlarla canlandırmasına rehberlik et.",
        "expectedOutput": "Şahi topları ve surlar manşeti, Fatih'in fermanı ve fethin dünya tarihi sonuç tablosu"
      },
      {
        "id": "prj_sb7_5",
        "title": "Baharat Yolu Bittiğinde: Coğrafi Keşifler ve Rönesans Çizgi Serisi",
        "unit": "3. Öğrenme Alanı: Ortak Mirasımız",
        "outcomeCode": "SB.7.3.3",
        "projectType": "comic",
        "description": "Pusulanın geliştirilmesiyle okyanuslara açılan denizcilerin yeni kıtaları bulmasını, matbaanın yayılmasıyla Rönesans'ta bilimin canlanmasını anlatan 4 karelik tarihi çizgi serüven.",
        "aiPrompt": "Öğrencinin Avrupa'daki Coğrafi Keşifler, Rönesans, Reform ve Aydınlanma Çağı'nın Osmanlı ticaret yollarına ve bilimine etkilerini kurgulamasına destek ol.",
        "expectedOutput": "4 sahneli keşifler ve matbaa çizgi romanı, ticaret yolları değişim haritası"
      },
      {
        "id": "prj_sb7_6",
        "title": "İlk Türk Matbaasından Telgrafa: Osmanlı'da Islahat Raporu",
        "unit": "3. Öğrenme Alanı: Ortak Mirasımız",
        "outcomeCode": "SB.7.3.4",
        "projectType": "report",
        "description": "Lale Devri'nde İbrahim Müteferrika'nın matbaası, çiçek aşısı, itfaiye teşkilatı (tulumbacılar) ve Tanzimat Dönemi yeniliklerini inceleyen medeniyet ve ıslahat araştırma raporu yaz.",
        "aiPrompt": "Öğrencinin Osmanlı Devleti'nin değişen dünya dengeleri karşısında Batı'nın askeri ve teknik üstünlüğünü kabul ederek yaptığı modernleşme adımlarını analiz etmesini sağla.",
        "expectedOutput": "Islahatlar zaman çizelgesi, matbaanın basılı kitap etkileri grafiği ve tahlil raporu"
      },
      {
        "id": "prj_sb7_7",
        "title": "Beyin Göçünden Kentsel Dönüşüme: Türkiye Nüfus Analiz Dosyası",
        "unit": "2. Öğrenme Alanı: Evimiz Dünya",
        "outcomeCode": "SB.7.2.1",
        "projectType": "report",
        "description": "Türkiye'de nüfusun kıyı bölgelerde ve sanayi kentlerinde yoğunlaşma nedenlerini, iç göçlerin getirdiği altyapı sorunlarını ve beyin göçünü tersine çevirme stratejilerini içeren demografi raporu hazırla.",
        "aiPrompt": "Öğrencinin nüfus yoğunluğu, göç türleri (iç, dış, mevsimlik, beyin) ve nüfus piramitlerini coğrafi verilerle yorumlamasına yardımcı ol.",
        "expectedOutput": "Türkiye nüfus yoğunluğu haritası, göç neden-sonuç analizi ve göç yönetimi çözüm raporu"
      },
      {
        "id": "prj_sb7_8",
        "title": "Sened-i İttifak'tan Cumhuriyete Türk Demokrasi Kroniği",
        "unit": "4. Öğrenme Alanı: Yaşayan Demokrasimiz",
        "outcomeCode": "SB.7.4.1",
        "projectType": "newspaper",
        "description": "Padişahın yetkilerini sınırlayan Sened-i İttifak, kanun önünde eşitlik getiren Tanzimat Fermanı, ilk anayasa Kanun-i Esasi ve TBMM'nin açılışıyla taçlanan milli egemenlik tarihini manşetleştiren gazete tasarla.",
        "aiPrompt": "Öğrencinin Türk milletinin demokrasi ve anayasal düzene geçiş adımlarını kronolojik bir gelişim çizgisi olarak kavramasına rehberlik et.",
        "expectedOutput": "Tanzimat ve Meclis manşet haberi, tarihi anayasa maddeleri ve meclis kürsüsü röportajı"
      },
      {
        "id": "prj_sb7_9",
        "title": "Güneydoğu'da Yeşil Devrim: GAP ve Akıllı Tarım Girişimi",
        "unit": "5. Öğrenme Alanı: Hayatımızdaki Ekonomi",
        "outcomeCode": "SB.7.5.1",
        "projectType": "problem_solver",
        "description": "Güneydoğu Anadolu Projesi (GAP) ile Fırat ve Dicle'nin sularıyla canlanan Şanlıurfa ve Harran Ovası'nda damla sulama ve güneş enerjisiyle pamuk verimini 2 katına çıkaran kalkınma dosyası hazırla.",
        "aiPrompt": "Öğrencinin bölgesel kalkınma projelerinin (GAP, DAP, DOKAP, KOP) sanayi, tarım, istihdam ve refah seviyesine etkilerini yatırımcı gözüyle planlamasına destek ver.",
        "expectedOutput": "GAP baraj ve sulama haritası, tarımsal verim artış grafiği ve akıllı sulama projesi"
      },
      {
        "id": "prj_sb7_10",
        "title": "Eriyen Buzullar ve Kuruyan Göller: Küresel İmdat Gezi Rehberi",
        "unit": "2. Öğrenme Alanı: Evimiz Dünya",
        "outcomeCode": "SB.7.2.2",
        "projectType": "travel_guide",
        "description": "Aral Gölü'nün kurumasından Alpler'deki eriyen buzullara, Türkiye'deki Salda ve Tuz Gölü su seviyelerine kadar küresel çevre krizini yerinde belgeleyen eko-turizm ve farkındalık rehberi oluştur.",
        "aiPrompt": "Öğrencinin küresel sorunların (iklim değişikliği, kuraklık, çevre kirliliği) sadece tek bir ülkeyi değil tüm insanlığı tehdit ettiğini ve uluslararası iş birliği gerektirdiğini aktarmasını sağla.",
        "expectedOutput": "3 katlı küresel ısınma broşürü, yok olan doğal alanlar haritası ve bireysel karbon ayak izi tüyoları"
      }
    ]
  },
  "ingilizce": {
    "5": [
      {
        "id": "prj_eng5_1",
        "title": "A Day at Magic School: Timetable & Classroom Rules Comic",
        "unit": "Classroom Life",
        "outcomeCode": "ENG.5.1",
        "projectType": "comic",
        "description": "Create a 4-scene illustrated comic strip about a student at a magical wizard school describing their timetable, school subjects (Potions, History of Magic) and classroom rules using \"Must\" and imperatives.",
        "aiPrompt": "You are an engaging English teacher. Guide the student to use daily routines, telling the time, days of the week and school subjects in simple present tense and imperatives with creative dialogues.",
        "expectedOutput": "4-panel illustrated comic with dialogue bubbles and weekly timetable schedule"
      },
      {
        "id": "prj_eng5_2",
        "title": "The Daily Family Chronicle: Who Does What at Home?",
        "unit": "Family Life",
        "outcomeCode": "ENG.5.2",
        "projectType": "newspaper",
        "description": "Design a 1-page newspaper featuring articles about your family members' occupations, their daily household chores and hobbies using the Present Simple tense and adverbs of frequency.",
        "aiPrompt": "Help the student describe family relationships, professions (doctor, teacher, engineer) and daily routines using \"likes/dislikes\" and \"he/she works at...\".",
        "expectedOutput": "Newspaper headline, family interviews, photo captions, and daily chore chart"
      },
      {
        "id": "prj_eng5_3",
        "title": "Wild Safari Pocket Guide: Animals and Their Habitats",
        "unit": "Life In Nature",
        "outcomeCode": "ENG.5.3",
        "projectType": "travel_guide",
        "description": "Create a 3-fold tourist brochure introducing wild and domestic animals (lions, dolphins, camels), describing what they can/cannot do, their diet (carnivore/herbivore) and where they live.",
        "aiPrompt": "Guide the student to use \"can / can't\" for abilities, descriptive adjectives (dangerous, friendly, huge) and habitat vocabulary (jungle, desert, ocean).",
        "expectedOutput": "3-fold colorful safari brochure with animal fact cards and conservation tips"
      },
      {
        "id": "prj_eng5_4",
        "title": "My Dream Town Map: Asking & Giving Directions Guide",
        "unit": "Life In The Neighbourhood & City",
        "outcomeCode": "ENG.5.4",
        "projectType": "travel_guide",
        "description": "Draw a town map with public buildings (bakery, library, pharmacy, toy shop) and write a practical guide explaining how to get from the train station to the museum using prepositions of place and direction phrases.",
        "aiPrompt": "Assist the student in using \"Go straight ahead, turn right, opposite, next to, between\" correctly in communicative dialogues.",
        "expectedOutput": "Town map layout, 4 direction dialogues, and tourist landmarks index"
      },
      {
        "id": "prj_eng5_5",
        "title": "Doctor AI’s First-Aid Guide: Remedies for Common Illnesses",
        "unit": "Family Life",
        "outcomeCode": "ENG.5.5",
        "projectType": "problem_solver",
        "description": "Write a health guide with practical advice for illnesses (the flu, toothache, fever, cough) using \"should / shouldn't\" (e.g. \"You have a cold; you should drink warm mint tea and rest\").",
        "aiPrompt": "Help the student learn health vocabulary, body parts, expressing feelings and giving gentle recommendations using should/shouldn't.",
        "expectedOutput": "Illness-remedy matching chart, dialogue roleplay cards, and doctor advice handbook"
      },
      {
        "id": "prj_eng5_6",
        "title": "Junior Movie Magazine: Cartoon Reviews & Movie Types",
        "unit": "Life In The Neighbourhood & City",
        "outcomeCode": "ENG.5.6",
        "projectType": "newspaper",
        "description": "Create a fun movie bulletin reviewing favorite animation characters, stating movie genres (comedy, fantasy, adventure) and expressing opinions like \"I think it is thrilling and funny\".",
        "aiPrompt": "Guide the student in expressing opinions, movie preferences and adjective descriptions (brave, evil, humorous, magical).",
        "expectedOutput": "Movie review poster, character rating stars, and interview with a cartoon hero"
      },
      {
        "id": "prj_eng5_7",
        "title": "The Ultimate Birthday Party Planner & Invitation Card",
        "unit": "Life In The Neighbourhood & City",
        "outcomeCode": "ENG.5.7",
        "projectType": "travel_guide",
        "description": "Design a birthday party brochure with invitation cards, guest lists, shopping lists for food & drinks (balloons, candles, cake) and expressing obligation using \"must / need to\".",
        "aiPrompt": "Support the student with party vocabulary, asking for permission, numbers 1-100, and writing formal/informal party invitations.",
        "expectedOutput": "Decorated invitation card, budget shopping list, and party program schedule"
      },
      {
        "id": "prj_eng5_8",
        "title": "Weekend Champions: Can You Play Guitar? Comic Strip",
        "unit": "Classroom Life",
        "outcomeCode": "ENG.5.1",
        "projectType": "comic",
        "description": "Draw a 4-scene comic about friends forming a talent club where each character demonstrates their skills (singing, skateboarding, playing chess) using \"can/can't\" with funny mishaps.",
        "aiPrompt": "Encourage the student to write humorous dialogues using ability verbs, hobbies, and musical instruments.",
        "expectedOutput": "4-scene talent show comic strip and club registration profile"
      },
      {
        "id": "prj_eng5_9",
        "title": "Healthy Breakfast Club: Yummy Menu & Global Recipes",
        "unit": "Family Life",
        "outcomeCode": "ENG.5.2",
        "projectType": "newspaper",
        "description": "Publish a school food newspaper showing traditional Turkish breakfast foods (olives, honey, cheese, simit) versus world breakfasts, expressing likes/dislikes and ordering food politely.",
        "aiPrompt": "Help the student use \"I like/I don't like, Would you like some...? Do you want...?\" in polite dining conversations.",
        "expectedOutput": "Breakfast menu price list, healthy nutrition article, and student food survey"
      },
      {
        "id": "prj_eng5_10",
        "title": "Future Space Explorers: Life in the Universe Story",
        "unit": "Life In The Universe & Future",
        "outcomeCode": "ENG.5.8",
        "projectType": "comic",
        "description": "Write a sci-fi comic story of an astronaut discovering an alien school on Mars, comparing Earth habits with Martian habits using simple descriptive language.",
        "aiPrompt": "Guide the student to imagine futuristic items, planets, and alien daily routines in simple present sentences.",
        "expectedOutput": "4-panel sci-fi comic strip with illustrated alien characters"
      }
    ],
    "6": [
      {
        "id": "prj_eng6_1",
        "title": "Life After 3 PM: My Busy Weekly Routine Comic",
        "unit": "School Life",
        "outcomeCode": "ENG.6.1",
        "projectType": "comic",
        "description": "Create an illustrated 4-panel comic strip about a middle school student juggling after-school activities: folk dancing, coding club, football training and taking care of a pet.",
        "aiPrompt": "Guide the student in using Simple Present Tense (third person -s), days of the week, telling exact times, and frequency expressions (twice a week, every Monday).",
        "expectedOutput": "4-scene comic strip and weekly activity calendar"
      },
      {
        "id": "prj_eng6_2",
        "title": "Breakfasts Around the World: Turkish vs English vs Japanese",
        "unit": "Life In Nature & Global Problems",
        "outcomeCode": "ENG.6.2",
        "projectType": "travel_guide",
        "description": "Design a cultural culinary brochure comparing morning breakfast foods across 3 countries, explaining countable/uncountable nouns (some cheese, a glass of milk, three eggs) and nutritious choices.",
        "aiPrompt": "Help the student master quantifiers (some, any, a lot of, a few), food vocabulary, and cultural dining etiquette.",
        "expectedOutput": "3-fold international food brochure with photos and healthy recipe cards"
      },
      {
        "id": "prj_eng6_3",
        "title": "City Life vs Village Life: Which One is Noisier? Newspaper",
        "unit": "Life In The Neighbourhood & City",
        "outcomeCode": "ENG.6.4",
        "projectType": "newspaper",
        "description": "Write a newspaper comparison issue debating whether living downtown is better than living in a quiet village, applying comparative adjectives (busier, greener, more crowded, cleaner).",
        "aiPrompt": "Guide the student to correctly form regular and irregular comparative adjectives (better, worse, noisier, more peaceful) in persuasive articles.",
        "expectedOutput": "Comparative pros & cons infographic, street interview, and photo editorial"
      },
      {
        "id": "prj_eng6_4",
        "title": "Global Weather Forecast & Moody Seasons Bulletin",
        "unit": "Life In Nature & Global Problems",
        "outcomeCode": "ENG.6.5",
        "projectType": "newspaper",
        "description": "Create a worldwide meteorological report detailing weather conditions (freezing, stormy, hail, humid, foggy) in London, Istanbul, Tokyo and Cairo, linking weather to human feelings.",
        "aiPrompt": "Assist the student with weather terms, temperature in Celsius, feelings (anxious, depressed, cheerful, sleepy), and making seasonal suggestions.",
        "expectedOutput": "World weather forecast map, mood meter column, and clothing recommendation guide"
      },
      {
        "id": "prj_eng6_5",
        "title": "Mega Funfair Carnival Guide: Roller Coasters & Ferris Wheels",
        "unit": "Life In The Neighbourhood & City",
        "outcomeCode": "ENG.6.6",
        "projectType": "travel_guide",
        "description": "Design an amusement park map and brochure describing rides (bumper cars, ghost train, carousel) and expressing personal feelings using adjectives: thrilling, terrified, amazing, boring.",
        "aiPrompt": "Help the student express agreement and disagreement (I agree, I don't think so) and justify ride choices.",
        "expectedOutput": "Funfair park map with safety rules, ride ratings, and ticket pricing guide"
      },
      {
        "id": "prj_eng6_6",
        "title": "My Unforgettable Summer Camp: A Travel Postcard Journal",
        "unit": "Life In The Neighbourhood & City",
        "outcomeCode": "ENG.6.7",
        "projectType": "travel_guide",
        "description": "Write a travel postcard booklet about a past vacation (hiking in the mountains, swimming, visiting ancient ruins) using the Simple Past Tense with regular and irregular verbs.",
        "aiPrompt": "Guide the student in practicing past tense verb forms (visited, went, swam, saw, ate) and past time markers (yesterday, last July, two days ago).",
        "expectedOutput": "3 decorated travel postcards with past holiday memories and photo descriptions"
      },
      {
        "id": "prj_eng6_7",
        "title": "Historical Jobs Detective: Inventions of Great Minds Comic",
        "unit": "Personal Life",
        "outcomeCode": "ENG.6.8",
        "projectType": "comic",
        "description": "Draw a comic where a detective travels back in time and interviews famous historical figures about their jobs (architect Sinan, Marie Curie, Thomas Edison) and what they designed.",
        "aiPrompt": "Help the student use past tense questions: \"When was he born? What did she invent? Where did he study?\" in natural dialogues.",
        "expectedOutput": "4-panel historical comic strip and inventors' career fact sheets"
      },
      {
        "id": "prj_eng6_8",
        "title": "The Mystery of the Stolen Painting: Police Crime Report",
        "unit": "Life In The Neighbourhood & City",
        "outcomeCode": "ENG.6.9",
        "projectType": "newspaper",
        "description": "Act as a lead detective investigating an art museum burglary; write a crime bulletin with suspect witness statements, exact times, and clues using Past Simple interrogatives.",
        "aiPrompt": "Support the student with crime investigation vocabulary, interrogative pronouns (who, where, what time, why), and chronological storytelling.",
        "expectedOutput": "Police report bulletin, suspect interrogation transcripts, and clue evidence board"
      },
      {
        "id": "prj_eng6_9",
        "title": "Green School Manifesto: Reduce, Reuse, Recycle! Action Plan",
        "unit": "Life In Nature & Global Problems",
        "outcomeCode": "ENG.6.10",
        "projectType": "problem_solver",
        "description": "Develop an eco-friendly action handbook for your school proposing solutions to save energy, reduce water waste, plant trees, and stop plastic pollution using imperatives and modal verbs.",
        "aiPrompt": "Guide the student to use environmental vocabulary (air pollution, fossil fuels, global warming, eco-friendly) and persuasive slogans (Save water, unplug chargers!).",
        "expectedOutput": "Eco-audit checklist, recycling station map, and 5-step green action charter"
      },
      {
        "id": "prj_eng6_10",
        "title": "The School Presidency Campaign: Speeches & Ballot Box Comic",
        "unit": "School Life",
        "outcomeCode": "ENG.6.11",
        "projectType": "comic",
        "description": "Illustrate the democratic election process for student council president: candidates give election speeches, make promises, students cast secret ballots, and announce the winner.",
        "aiPrompt": "Help the student understand democracy terms (candidate, speech, ballot box, election, vote) and use future intent phrases in dialogues.",
        "expectedOutput": "4-panel campaign comic strip, election poster, and candidate pledge list"
      }
    ],
    "7": [
      {
        "id": "prj_eng7_1",
        "title": "Celebrity Spotlight: Physical Appearance & Personality Magazine",
        "unit": "Theme 3: Personal Lıfe &amp; Well-Beıng",
        "outcomeCode": "ENG.7.3",
        "projectType": "newspaper",
        "description": "Produce a teen magazine profile comparing celebrities and athletes in terms of appearance (tall, slim, curly hair, freckles) and personality traits (generous, honest, stubborn, outgoing, clumsy).",
        "aiPrompt": "Help the student apply comparative structures (more outgoing than, friendlier than) and rich personality adjectives in writing engaging articles.",
        "expectedOutput": "Magazine front cover, 2 celebrity profiles, personality test quiz, and photo spread"
      },
      {
        "id": "prj_eng7_2",
        "title": "Nikola Tesla’s Electric Life: The Story of a Genius Biography",
        "unit": "Theme 1: School Lıfe &amp; Educatıon",
        "outcomeCode": "ENG.7.1",
        "projectType": "newspaper",
        "description": "Publish a biographical science newspaper chronicling Nikola Tesla's life from his childhood in Smiljan to inventing the alternating current motor, noting exact dates and milestones in Past Simple.",
        "aiPrompt": "Guide the student in structuring chronological biographical texts with connectors (first, then, later, in 1884, finally) and scientific vocabulary.",
        "expectedOutput": "Biographical feature article, timeline of inventions, and archival photo gallery"
      },
      {
        "id": "prj_eng7_3",
        "title": "Extreme Sports & Fitness Guide: How Often Do You Train?",
        "unit": "Theme 1: School Lıfe &amp; Educatıon",
        "outcomeCode": "ENG.7.1",
        "projectType": "travel_guide",
        "description": "Create an adrenaline sports guidebook (scuba diving, paragliding, rock climbing) explaining needed gear (helmet, goggles, parachute), safety precautions, and workout frequency (once a week, daily).",
        "aiPrompt": "Support the student with sports terminology, frequency adverbs (always, rarely, never) and expressions of necessity/obligation.",
        "expectedOutput": "3-fold extreme sports brochure, sports equipment checklist, and training log"
      },
      {
        "id": "prj_eng7_4",
        "title": "Endangered Species Emergency Plan: Save the Giant Panda & Polar Bear",
        "unit": "Theme 7: Lıfe In Nature",
        "outcomeCode": "ENG.7.7",
        "projectType": "problem_solver",
        "description": "Formulate an international wildlife rescue dossier analyzing why species become endangered (poaching, deforestation, habitat loss) and presenting concrete action steps to protect them.",
        "aiPrompt": "Help the student use environmental cause-and-effect language, modals of warning (we must stop, we should protect), and wildlife facts.",
        "expectedOutput": "Threatened species data dossier, habitat threat map, and conservation action pledge"
      },
      {
        "id": "prj_eng7_5",
        "title": "Prime Time TV Guide: Documentaries vs Reality Shows",
        "unit": "Theme 2: Classroom Lıfe &amp; Learnıng",
        "outcomeCode": "ENG.7.2",
        "projectType": "newspaper",
        "description": "Write a TV review column comparing educational documentaries, sitcoms, and reality shows, utilizing \"prefer... to...\" (e.g. \"I prefer science documentaries to soap operas because they are informative\").",
        "aiPrompt": "Guide the student to practice the grammatical structure \"prefer doing X to doing Y\" and provide reasoned justifications for media preferences.",
        "expectedOutput": "Weekly TV program schedule, TV critic reviews, and student television survey chart"
      },
      {
        "id": "prj_eng7_6",
        "title": "Global Festivals & Celebrations Around the World Brochure",
        "unit": "Theme 1: School Lıfe &amp; Educatıon",
        "outcomeCode": "ENG.7.1",
        "projectType": "travel_guide",
        "description": "Design a multicultural celebrations guide detailing New Year festivities, Chinese Dragon Festival, and Thanksgiving, describing traditions, traditional costumes, special food, and decorations.",
        "aiPrompt": "Help the student use cultural celebration vocabulary, sequence markers, and express invitations and arrangements.",
        "expectedOutput": "3-fold world festivals travel brochure with festival dates and celebration customs"
      },
      {
        "id": "prj_eng7_7",
        "title": "My Life in 2050: Flying Cars & Robotic Friends Sci-Fi Comic",
        "unit": "Theme 8: Lıfe In The Unıverse &amp; Future",
        "outcomeCode": "ENG.7.8",
        "projectType": "comic",
        "description": "Draw a 4-panel futuristic comic illustrating life in the year 2050, making bold predictions using \"will / won't / definitely / probably\" regarding robotic teachers, flying vehicles, and underwater cities.",
        "aiPrompt": "Guide the student in using future tense \"will\" for predictions and expressing hopes and dreams with modal adverbs.",
        "expectedOutput": "4-panel sci-fi comic strip with futuristic technology dialogues and prediction list"
      },
      {
        "id": "prj_eng7_8",
        "title": "City Services Directory: Where to Buy Medicine and Post Letters?",
        "unit": "Theme 5: Lıfe In The Neıghbourhood &amp; Cıty And Socıal Lıfe",
        "outcomeCode": "ENG.7.5",
        "projectType": "travel_guide",
        "description": "Create an expat city survival guide linking city public buildings (municipality, chemist's, police station, bakery, post office) with their purposes using infinitive of purpose: \"Go to the bakery to buy fresh bread\".",
        "aiPrompt": "Help the student practice the \"to + infinitive\" for purpose (to buy, to report, to send) and civic services vocabulary.",
        "expectedOutput": "City center service map, essential phone numbers directory, and public building guide"
      },
      {
        "id": "prj_eng7_9",
        "title": "Solar Power Revolution: Clean Energy vs Global Warming Report",
        "unit": "Theme 7: Lıfe In Nature",
        "outcomeCode": "ENG.7.7",
        "projectType": "report",
        "description": "Draft a scientific environmental report on renewable energy solutions (wind turbines, solar panels, geothermal) to prevent climate change, containing facts, graphs, and actionable school green policies.",
        "aiPrompt": "Assist the student in using formal expository English, passive voice examples, and clear data presentation for science reports.",
        "expectedOutput": "Clean energy comparative chart, carbon emissions analysis, and green school policy report"
      },
      {
        "id": "prj_eng7_10",
        "title": "Mission to the Outer Planets: Solar System Comparison Report",
        "unit": "Theme 8: Lıfe In The Unıverse &amp; Future",
        "outcomeCode": "ENG.7.8",
        "projectType": "report",
        "description": "Write an astronomical comparative dossier analyzing planet sizes, distances from the Sun, orbit durations, and moon numbers using superlative adjectives: the largest, the hottest, the farthest.",
        "aiPrompt": "Guide the student in forming and applying superlative adjectives (the most dangerous, the fastest, the coldest) with exact scientific facts.",
        "expectedOutput": "Solar system planet ranking chart, orbital speed infographics, and astronaut mission report"
      }
    ]
  },
  "din": {
    "5": [
      {
        "id": "prj_dkab5_1",
        "title": "Evrendeki Kusursuz Denge ve İlahi Sanat Gözlem Raporu",
        "unit": "1. Ünite: Allah İnancı",
        "outcomeCode": "DKAB.5.1.1",
        "projectType": "report",
        "description": "Dünya'nın Güneş'e olan kusursuz mesafesi, su döngüsü ve gece-gündüzün ardı ardına gelmesi gibi evrendeki nizamı ayetler ve fen bilgisi gözlemleriyle sentezleyen bir araştırma raporu hazırla.",
        "aiPrompt": "Öğrencinin \"akıl yürütme\" ve \"gözleme dayalı delil getirme\" becerilerini kullanarak Allah'ın varlığı, birliği ve yaratma sanatını bilimsel ve dini kanıtlarla işlemesine rehberlik et.",
        "expectedOutput": "Gözlem fotoğrafları, ayet mealleri ve evrendeki ölçü analizi içeren 2 sayfalık rapor"
      },
      {
        "id": "prj_dkab5_2",
        "title": "Esma-i Hüsna'nın İzinde: Merhamet ve İlim Gazetesi",
        "unit": "1. Ünite: Allah İnancı",
        "outcomeCode": "DKAB.5.1.2",
        "projectType": "newspaper",
        "description": "Allah'ın güzel isimlerinden er-Rahman, er-Rahim, el-Alim ve es-Semi' isimlerinin anlamlarını ve günlük hayatımızda merhametli, bilgili ve adil olmaya yansımalarını anlatan bir ahlak gazetesi tasarla.",
        "aiPrompt": "Öğrencinin Esma-ül Hüsna'nın sadece ezberlenmesi değil, insanın karakterine ve davranışlarına rehber olması gerektiğini anlatan köşe yazıları yazmasına yardım et.",
        "expectedOutput": "İsimler ve anlamları manşeti, şefkat ve merhamet hikayesi, Esma bulmacası"
      },
      {
        "id": "prj_dkab5_3",
        "title": "Günde Beş Vakit Huzur: Namazın Anlamı ve Kılınışı Rehberi",
        "unit": "2. Ünite: Namaz",
        "outcomeCode": "DKAB.5.2.1",
        "projectType": "travel_guide",
        "description": "Namazın şartlarını (abdest, kıble vb.), rükünlerini (kıyam, rüku, secde) ve insanın ruhuna kazandırdığı huzuru, zaman yönetimi ve temizlik disiplinini anlatan resimli bir ibadet broşürü oluştur.",
        "aiPrompt": "Öğrencinin namaz ibadetinin beden ve ruh sağlığına faydalarını, farz ve sünnet aşamalarını görsel infografik diliyle aktarmasına destek ver.",
        "expectedOutput": "3 katlı resimli namaz kılınışı broşürü, abdest alma şeması ve namaz duaları"
      },
      {
        "id": "prj_dkab5_4",
        "title": "Cuma ve Bayram Namazları: Birlik ve Kardeşlik Gazetesi",
        "unit": "2. Ünite: Namaz",
        "outcomeCode": "DKAB.5.2.2",
        "projectType": "newspaper",
        "description": "Cami avlusunda zengin-fakir, genç-yaşlı herkesin aynı safta omuz omuza durduğu Cuma ve bayram namazlarının toplumsal dayanışma ve kaynaşmaya katkısını anlatan bir manşet gazetesi hazırla.",
        "aiPrompt": "Öğrencinin cemaatle namazın sosyolojik faydalarını, küslüklerin sona ermesini ve bayramlaşma kültürünü muhabir gözüyle röportajlaştırmasına yardımcı ol.",
        "expectedOutput": "Bayram namazı manşet haberi, cami cemaatiyle röportajlar ve kardeşlik başyazısı"
      },
      {
        "id": "prj_dkab5_5",
        "title": "Ayet, Sure ve Cüz: Kur'an-ı Kerim'in İç Düzen Analiz Dosyası",
        "unit": "3. Ünite: Kur’an-ı Kerim",
        "outcomeCode": "DKAB.5.3.1",
        "projectType": "report",
        "description": "Kur'an-ı Kerim'in 114 suresi, 6666 civarı ayeti ve 30 cüzlük yapısını; Fatiha suresinden Nas suresine kadar Mushaf düzenini ve ilk inen ayetleri inceleyen akademik bir araştırma dosyası yaz.",
        "aiPrompt": "Öğrencinin Kur'an'ın indiriliş sürecini (23 yıl), vahiy katiplerini, Hz. Ebubekir döneminde kitap haline getirilişini ve Hz. Osman döneminde çoğaltılmasını sistemli sunmasına rehberlik et.",
        "expectedOutput": "Kur'an iç düzen şeması, vahiy tarihi zaman çizelgesi ve analitik tahlil raporu"
      },
      {
        "id": "prj_dkab5_6",
        "title": "Yıldızlara ve Güneş'e Bakan Peygamber: Hz. İbrahim'in Arayışı",
        "unit": "4. Ünite: Peygamber Kıssaları",
        "outcomeCode": "DKAB.5.4.1",
        "projectType": "comic",
        "description": "Hz. İbrahim'in putlara tapmayı reddedip gece yıldızlara, Ay'a ve Güneş'e bakarak batıp gidenlerin ilah olamayacağını, evreni yaratan tek bir Yaratıcı olduğunu akıl yoluyla bulmasını anlatan 4 karelik çizgi roman.",
        "aiPrompt": "Öğrencinin tevhid inancını, Hz. İbrahim kıssasındaki tefekkür ve mantıksal sorgulama sürecini edebi ve çizgi diyaloglarla işlemesini sağla.",
        "expectedOutput": "4 panelli renkli tefekkür çizgi romanı ve Hz. İbrahim'in duaları notu"
      },
      {
        "id": "prj_dkab5_7",
        "title": "Kâbe'nin İnşası ve Adanmışlık: Hz. İsmail Kıssası Çizgi Romanı",
        "unit": "4. Ünite: Peygamber Kıssaları",
        "outcomeCode": "DKAB.5.4.2",
        "projectType": "comic",
        "description": "Hz. İbrahim ve oğlu Hz. İsmail'in çölün ortasında Kâbe'nin temellerini yükseltirken ettikleri duaları ve teslimiyetlerini anlatan tarihi ve manevi derinliği olan resimli bir hikaye tasarla.",
        "aiPrompt": "Öğrencinin baba-oğul arasındaki hürmet, güven ve Allah'a teslimiyet değerlerini hikaye örgüsüyle aktarmasına destek ol.",
        "expectedOutput": "4 karelik tarihi çizgi roman ve Kâbe'nin mimari bölümleri tanıtım kartı"
      },
      {
        "id": "prj_dkab5_8",
        "title": "Mimar Sinan'ın İncileri: Camilerimizde Dinî Motifler Rehberi",
        "unit": "5. Ünite: Mimarimizde Dinî Motifler",
        "outcomeCode": "DKAB.5.5.1",
        "projectType": "travel_guide",
        "description": "Süleymaniye ve Selimiye camilerini ziyaret eden bir seyyah gibi; kubbe, minare, şerefe, mihrap, minber ve vaaz kürsüsünün sembolik anlamlarını açıklayan mimari gezi broşürü hazırla.",
        "aiPrompt": "Öğrencinin İslam sanatında mimari yapıların tevhid, sadelik ve estetikle ilişkisini kavrayıp zengin bir rehber diline dökmesine yardımcı ol.",
        "expectedOutput": "Cami mimari bölümleri krokisi, hat ve çini sanatı fotoğrafları, 3 katlı gezi broşürü"
      },
      {
        "id": "prj_dkab5_9",
        "title": "Nimete Şükür ve İsrafı Önleme: Sofra Ahlakı Kılavuzu",
        "unit": "1. Ünite: Allah İnancı",
        "outcomeCode": "DKAB.5.1.1",
        "projectType": "problem_solver",
        "description": "Yemeğe besmele ile başlamak, tabakta yemek bırakmamak, komşuyla ekmeği paylaşmak ve yemek duası etmek gibi Peygamberimizin sofra adabını anlatan pratik bir aile yemek rehberi oluştur.",
        "aiPrompt": "Öğrencinin şükür bilincini ve gıda israfıyla mücadeleyi İslam'ın temel ilkeleriyle birleştirerek uygulanabilir kurallara dökmesini sağla.",
        "expectedOutput": "Yemek adabı kontrol listesi, sofra duaları kartı ve israfı önleme manifestosu"
      },
      {
        "id": "prj_dkab5_10",
        "title": "Tahiyyat Duası'nın Doğuşu ve Miraç Selamlaşması Çizgi Hikayesi",
        "unit": "2. Ünite: Namaz",
        "outcomeCode": "DKAB.5.2.1",
        "projectType": "comic",
        "description": "Peygamber Efendimizin Miraç gecesinde Yüce Allah ile selamlaşmasını ve Cebrail'in (as) katılımıyla şekillenen Tahiyyat duasının derin manasını anlatan 4 karelik manevi çizgi öykü.",
        "aiPrompt": "Öğrencinin namazın her oturuşunda okunan Tahiyyat duasının anlamını, selamlaşmanın ve barışın dindeki önemini hikaye ile pekiştirmesine rehberlik et.",
        "expectedOutput": "4 panelli diyaloglu çizgi roman, Tahiyyat Türkçe meali ve tahlili"
      }
    ],
    "6": [
      {
        "id": "prj_dkab6_1",
        "title": "Güven ve Doğruluğun Temsilcileri: Sıdk ve Emanet Gazetesi",
        "unit": "1. Ünite: Peygamber Ve İlahi Kitap İnancı",
        "outcomeCode": "DKAB.6.1.1",
        "projectType": "newspaper",
        "description": "Peygamberlerin ortak sıfatları olan Sıdk (doğruluk), Emanet (güvenilirlik), Fetanet (akıl), İsmet (günahsızlık) ve Tebliğ kavramlarını; Hz. Yusuf ve Hz. Musa'nın hayatından örneklerle anlatan gazete tasarla.",
        "aiPrompt": "Öğrencinin peygamberlerin insanlara güzel ahlak modeli olarak gönderildiğini, güvenilirliğin toplum huzurundaki rolünü haber diliyle işlemesine rehberlik et.",
        "expectedOutput": "Peygamberlerin sıfatları manşet haberi, Hz. Yusuf'un doğruluğu köşe yazısı ve ahlak bulmacası"
      },
      {
        "id": "prj_dkab6_2",
        "title": "İlahi Mesajlar Atlası: Dört Büyük Kitap Araştırma Raporu",
        "unit": "1. Ünite: Peygamber Ve İlahi Kitap İnancı",
        "outcomeCode": "DKAB.6.1.2",
        "projectType": "report",
        "description": "Tevrat (Hz. Musa), Zebur (Hz. Davud), İncil (Hz. İsa) ve Kur'an-ı Kerim (Hz. Muhammed) ile suhufların (sayfalar) gönderiliş amaçlarını, ortak ahlaki evrensel ilkelerini inceleyen ilahiyat raporu yaz.",
        "aiPrompt": "Öğrencinin vahyin gönderiliş gerekçesini (insanı karanlıktan aydınlığa çıkarmak, adaleti sağlamak) nesnel ve saygılı bir akademik dille sunmasına destek ol.",
        "expectedOutput": "İlahi kitaplar ve peygamberler eşleştirme tablosu, evrensel ahlak ilkeleri analizi ve rapor"
      },
      {
        "id": "prj_dkab6_3",
        "title": "On Bir Ayın Sultanı: Sahurdan İftara Ramazan Bereketi Özel Eki",
        "unit": "2. Ünite: Ramazan Ve Oruç",
        "outcomeCode": "DKAB.6.2.1",
        "projectType": "newspaper",
        "description": "Orucun irade eğitimi, açların halini anlama ve empati yönünü; mukabele, teravih namazı ve Kadir Gecesi'nin feyzini anlatan renkli ve neşeli bir Ramazan gazetesi eki hazırla.",
        "aiPrompt": "Öğrencinin oruç ibadetinin bireysel sabır ve toplumsal merhamet boyutlarını yaşantısal örneklerle haberleştirmesine yardım et.",
        "expectedOutput": "İftar sofrası manşeti, oruç ve tıp röportajı, Ramazan imsakiye tasarımı ve çocuk bulmacası"
      },
      {
        "id": "prj_dkab6_4",
        "title": "Sadaka Taşlarından Zimem Defterine: Osmanlı Ramazan Geleneği Rehberi",
        "unit": "2. Ünite: Ramazan Ve Oruç",
        "outcomeCode": "DKAB.6.2.2",
        "projectType": "travel_guide",
        "description": "Sağ elin verdiğini sol elin görmediği Sadaka Taşlarını, bakkallardaki fakir borçlarının zenginlerce gizlice ödendiği Zimem Defteri geleneğini ve Mahya sanatını tanıtan kültürel miras broşürü oluştur.",
        "aiPrompt": "Öğrencinin yardımlaşmada insan onurunu incitmeme hassasiyetini ecdat gelenekleriyle örnekleyerek bir gezi broşürüne dönüştürmesini sağla.",
        "expectedOutput": "3 katlı nostaljik Ramazan gelenekleri broşürü ve sadaka taşı krokisi"
      },
      {
        "id": "prj_dkab6_5",
        "title": "Dürüst Tüccarın İmtihanı: Eksik Tartmayan Esnaf Çizgi Romanı",
        "unit": "3. Ünite: Ahlaki Davranışlar",
        "outcomeCode": "DKAB.6.3.1",
        "projectType": "comic",
        "description": "Pazarda teraziyi tam tartan, malın kusurunu müşteriye dürüstçe söyleyen bir Müslüman esnafın, hileyle çok kâr etmeye çalışan bir tüccara verdiği ibretlik ahlak dersini anlatan 4 karelik çizgi roman.",
        "aiPrompt": "Öğrencinin İslam ahlakında doğruluk, kul hakkı ve helal rızık bilincini esprili ve ders çıkarıcı bir kurguyla resmetmesine destek ver.",
        "expectedOutput": "4 panelli renkli ticaret ahlakı çizgi romanı ve \"Bizi aldatan bizden değildir\" hadis tahlili"
      },
      {
        "id": "prj_dkab6_6",
        "title": "Yalnız Yaşayan Büyüklere Vefa: Sıla-i Rahim Eylem Projesi",
        "unit": "3. Ünite: Ahlaki Davranışlar",
        "outcomeCode": "DKAB.6.3.2",
        "projectType": "problem_solver",
        "description": "Anne-babaya iyilik, büyüklere saygı ve akrabayı ziyaret etme (sıla-i rahim) farizasını mahalledeki yalnız yaşlıları ziyaret edip pazar alışverişlerini yapma projesine dönüştüren sosyal sorumluluk dosyası hazırla.",
        "aiPrompt": "Öğrencinin merhamet, vefa ve akrabalık haklarını teoriden eyleme dökerek gençlerin katılabileceği bir gönüllülük planı yapmasını sağla.",
        "expectedOutput": "Gönüllü öğrenci ziyaret takvimi, büyüklere saygı manifestosu ve faaliyet raporu"
      },
      {
        "id": "prj_dkab6_7",
        "title": "Erdemliler Birliği (Hılfu'l-Fudûl): Mazlumun Savunucuları Gazetesi",
        "unit": "4. Ünite: Peygamberliğinden Önce Hz. Muhammed",
        "outcomeCode": "DKAB.6.4.1",
        "projectType": "newspaper",
        "description": "Peygamber Efendimizin gençliğinde katıldığı, Mekke'de kimsesiz ve tüccarlara yapılan haksızlıklara karşı duran ilk insan hakları derneği Hılfu'l-Fudûl'un kuruluşunu anlatan tarihi manşet gazete tasarla.",
        "aiPrompt": "Öğrencinin İslam öncesi cahiliye ortamında bile adaletin ve sivil toplum dayanışmasının önemini Peygamberimizin katılımıyla kavramasına rehberlik et.",
        "expectedOutput": "Hılfu'l-Fudûl antlaşması manşeti, Mekke sokakları mülakatı ve adalet başyazısı"
      },
      {
        "id": "prj_dkab6_8",
        "title": "Kâbe Hakemliği: Parçalanmayı Önleyen Adalet Çizgi Romanı",
        "unit": "4. Ünite: Peygamberliğinden Önce Hz. Muhammed",
        "outcomeCode": "DKAB.6.4.2",
        "projectType": "comic",
        "description": "Kâbe tamir edilirken Hacerü'l-Esved taşını yerine koyma kavgasında kan dökülmek üzereyken, Muhammedü'l-Emin'in cübbesini yere serip taşı tüm kabile reislerine birlikte taşıtmasını anlatan çizgi hikaye.",
        "aiPrompt": "Öğrencinin Peygamberimizin güvenilirliği (el-Emin sıfatı), hakemlikteki barışçıl zekası ve uzlaştırıcı liderliğini sahne diyaloglarıyla aktarmasını sağla.",
        "expectedOutput": "4 karelik tarihi olay çizgi romanı ve \"Muhammedü'l-Emin\" kavram analizi"
      },
      {
        "id": "prj_dkab6_9",
        "title": "Itri'den Günümüze Segah Tekbir ve Musiki Raporu",
        "unit": "5. Ünite: Kültürümüzdeki Dinî Motifler",
        "outcomeCode": "DKAB.6.5.1",
        "projectType": "report",
        "description": "Kurban bayramlarında okunan Buhurizade Mustafa Itri'nin Segah Tekbiri, Süleyman Çelebi'nin Mevlid-i Şerifi ve camilerde farklı vakitlerde okunan ezan makamlarını inceleyen musiki ve kültür raporu yaz.",
        "aiPrompt": "Öğrencinin dinin estetik duygusunu, Türk-İslam musikisi ve edebiyatındaki izlerini sanat tarihi perspektifinden raporlamasına yardımcı ol.",
        "expectedOutput": "Ezan makamları tablosu, Itri'nin biyografisi ve musiki-din etkileşim raporu"
      },
      {
        "id": "prj_dkab6_10",
        "title": "Gül Devri Edebiyatı: Peygamber Sevgisi ve Naat-ı Şerifler Bülteni",
        "unit": "5. Ünite: Kültürümüzdeki Dinî Motifler",
        "outcomeCode": "DKAB.6.5.1",
        "projectType": "newspaper",
        "description": "Fuzuli'nin Su Kasidesi'nden Arif Nihat Asya'nın Naat'ına kadar edebiyatımızda gül motifiyle anlatılan Peygamber sevgisini, çocukların yazdığı özgün naat şiirleriyle buluşturan edebiyat eki hazırla.",
        "aiPrompt": "Öğrencinin edebiyatımızdaki peygamber sevgisini, edebi söz sanatları ve içten duygularla kendi kaleminden mısralara dökmesine destek ver.",
        "expectedOutput": "Özgün öğrenci naatları köşesi, Fuzuli tahlili ve peygamber ahlakı makalesi"
      }
    ],
    "7": [
      {
        "id": "prj_dkab7_1",
        "title": "Görünmeyen Koruyucular: Dört Büyük Melek ve Sorumluluk Çizgi Romanı",
        "unit": "1. Ünite: Melek Ve Ahiret İnancı",
        "outcomeCode": "DKAB.7.1.1",
        "projectType": "comic",
        "description": "Cebrail, Mikail, İsrafil ve Azrail'in görevlerini; insanın sağında ve solunda durup her güzel ameli kaydeden Kiramen Katibin meleklerinin insana kazandırdığı oto-kontrolü anlatan 4 karelik çizgi roman.",
        "aiPrompt": "Öğrencinin meleklere imanın insanın yalnızlık hissini gidermesini ve gizli-açık her yerde dürüst davranma sorumluluğu getirmesini kurgulamasına rehberlik et.",
        "expectedOutput": "4 panelli meleklerin görevleri çizgi romanı ve sorumluluk bilinci tablosu"
      },
      {
        "id": "prj_dkab7_2",
        "title": "Sonsuzluk Yolculuğu: Kıyamet, Haşir ve Mizan Çözümleme Dosyası",
        "unit": "1. Ünite: Melek Ve Ahiret İnancı",
        "outcomeCode": "DKAB.7.1.2",
        "projectType": "report",
        "description": "Ölüm, berzah (kabir hayatı), kıyamet, ba's (yeniden diriliş), haşir ve amel terazisi (mizan) aşamalarını; ahiret inancının bu dünyada adalet ve iyilikle yaşama motivasyonunu inceleyen felsefi rapor yaz.",
        "aiPrompt": "Öğrencinin ahiret hayatının aşamalarını neden-sonuç bağıyla sıralamasına ve dünyayı ahiretin tarlası olarak değerlendirme bilincini temellendirmesine destek ol.",
        "expectedOutput": "Ahiret aşamaları akış şeması, ayetlerle mizan ve hesap analizi ve sonuç raporu"
      },
      {
        "id": "prj_dkab7_3",
        "title": "Milyonların Tek Renk Buluşması: Hac ve Kâbe Seyahat Rehberi",
        "unit": "2. Ünite: Hac, Umre Ve Kurban",
        "outcomeCode": "DKAB.7.2.1",
        "projectType": "travel_guide",
        "description": "Tüm statülerin ve zenginliklerin sıfırlandığı İhram giysisini, Kâbe etrafındaki Tavafın kainat nizamıyla uyumunu, Arafat vakfesini ve Safa-Merve arasındaki Sa'y ibadetini anlatan hac gezi rehberi tasarla.",
        "aiPrompt": "Öğrencinin hac ve umre ibadetlerinin sembolik anlamlarını (ihramın kefeni hatırlatması, tavafın sevgi çemberi olması) derin bir edebi üslupla aktarmasını sağla.",
        "expectedOutput": "3 katlı görsel hac ve umre rehberi, Mekke-Medine kutsal mekanlar haritası"
      },
      {
        "id": "prj_dkab7_4",
        "title": "Kardeş Payı: Kurban Etlerinin İhtiyaç Sahiplerine Lojistik Planı",
        "unit": "2. Ünite: Hac, Umre Ve Kurban",
        "outcomeCode": "DKAB.7.2.2",
        "projectType": "problem_solver",
        "description": "Kurban ibadetinin anlamını (Allah'a yakınlaşmak ve fedakarlık) Afrika'daki veya mahallemizdeki et girmeyen yoksul hanelere et dağıtan organize bir yardım dağıtım planı dosyası haline getir.",
        "aiPrompt": "Öğrencinin kurban ibadetinin bireysel ve toplumsal faydalarını (cimrilikten arınma, kardeşlik, sosyal denge) proje yönetimi disipliniyle kurgulamasına öncülük et.",
        "expectedOutput": "Kurban paylaştırma şeması (üçte bir kuralı), dağıtım lojistik haritası ve bağış manifestosu"
      },
      {
        "id": "prj_dkab7_5",
        "title": "Fikirlerin Zenginliği: Mezhepler Neden ve Nasıl Doğdu? Gazetesi",
        "unit": "3. Ünite: İslam Düşüncesinde Yorumlar",
        "outcomeCode": "DKAB.7.3.1",
        "projectType": "newspaper",
        "description": "İmam-ı Azam Ebu Hanife, İmam Şafii, İmam Maturidi gibi büyük alimlerin farklı coğrafi ve kültürel şartlar gereği getirdiği pratik yorumların (mezhepler) bir ayrılık değil zenginlik olduğunu anlatan gazete tasarla.",
        "aiPrompt": "Öğrencinin din ile din anlayışı arasındaki farkı, yorum farklılıklarının insani ve fikri bir zenginlik olduğunu hoşgörü bilinciyle haberleştirmesine rehberlik et.",
        "expectedOutput": "Mezheplerin doğuş sebepleri manşeti, Ebu Hanife'nin içtihat yöntemi ve hoşgörü başyazısı"
      },
      {
        "id": "prj_dkab7_6",
        "title": "Gönül Mimarları: Mevlana, Yunus Emre ve Hacı Bektaş-ı Veli Rehberi",
        "unit": "3. Ünite: İslam Düşüncesinde Yorumlar",
        "outcomeCode": "DKAB.7.3.2",
        "projectType": "travel_guide",
        "description": "\"Gel ne olursan ol yine gel\" diyen Mevlana'nın dergahını, \"Sevelim sevilelim\" diyen Yunus Emre'yi ve Hacı Bektaş-ı Veli'nin \"Eline, beline, diline sahip ol\" düsturunu anlatan tasavvuf gezi rehberi oluştur.",
        "aiPrompt": "Öğrencinin tasavvufi düşüncenin Anadolu'nun İslamlaşmasındaki, barış ve kardeşlik mayasındaki rolünü etkileyici bir gezi broşürüyle sunmasını sağla.",
        "expectedOutput": "Konya-Nevşehir-Eskişehir gönül erenleri rotası, menkıbeler köşesi ve tasavvuf broşürü"
      },
      {
        "id": "prj_dkab7_7",
        "title": "Üç İlahi Dinin Kutsal Şehri Kudüs: Karşılaştırmalı Dinler Raporu",
        "unit": "5. Ünite: Yaşayan Dünya Dinleri",
        "outcomeCode": "DKAB.7.5.1",
        "projectType": "report",
        "description": "Mescid-i Aksa (İslam), Ağlama Duvarı (Yahudilik) ve Kıyamet Kilisesi (Hristiyanlık) ekseninde üç ilahi dinin peygamber, kutsal kitap, ibadethane ve ortak ahlaki öğretilerini kıyaslayan akademik rapor hazırla.",
        "aiPrompt": "Öğrencinin yaşayan ilahi dinleri temel inanç ve ibadet esaslarıyla tarafsızca tanımasını, bir arada barış içinde yaşama kültürünü vurgulamasını sağla.",
        "expectedOutput": "Üç semavi din karşılaştırma tablosu, Kudüs inanç haritası ve dinler tarihi raporu"
      },
      {
        "id": "prj_dkab7_8",
        "title": "Uzak Doğu'nun İnanç Haritası: Hinduizm ve Budizm İnceleme Gazetesi",
        "unit": "5. Ünite: Yaşayan Dünya Dinleri",
        "outcomeCode": "DKAB.7.5.1",
        "projectType": "newspaper",
        "description": "Hindistan'da kutsal sayılan Ganj Nehri, kast sistemi, karma felsefesi ve Buda'nın sekiz aşamalı ahlak yolunu tarafsız bir araştırmacı gözüyle anlatan dünya inançları kültür bülteni tasarla.",
        "aiPrompt": "Öğrencinin Hint kökenli dinleri ve felsefi öğretileri İslam inancının tevhid anlayışından ayıran farkları saygılı ve bilimsel bir üslupla sunmasına rehberlik et.",
        "expectedOutput": "Ganj Nehri ve meditasyon manşeti, Budizm ahlak kuralları analizi ve inanç haritası"
      },
      {
        "id": "prj_dkab7_9",
        "title": "Okulda Kul Hakkı ve Kamu Malını Koruma Tüzüğü",
        "unit": "1. Ünite: Melek Ve Ahiret İnancı",
        "outcomeCode": "DKAB.7.1.2",
        "projectType": "problem_solver",
        "description": "Sırada beklemeden öne geçmek, sınavda kopya çekmek, okul sırasını çizmek ve devlete ait elektriği boşa harcamanın kul hakkı olduğunu anlatan ve sıfır zarar hedefleyen bir okul ahlak tüzüğü hazırla.",
        "aiPrompt": "Öğrencinin kul hakkı ve kamu malı (beytülmal) kavramlarını okul topluluğundaki somut adalet kurallarına dönüştürmesine öncülük et.",
        "expectedOutput": "Kul hakkı farkındalık maddeleri, örnek vaka analizi ve okul meclisi onaylı eylem tüzüğü"
      },
      {
        "id": "prj_dkab7_10",
        "title": "Pabucu Dama Atılmak: Ahi Evran ve Helal Kazanç Teşkilatı Çizgi Romanı",
        "unit": "3. Ünite: İslam Düşüncesinde Yorumlar",
        "outcomeCode": "DKAB.7.3.2",
        "projectType": "comic",
        "description": "Kusurlu ayakkabı üreten ustanın pabucunun dama atılarak esnaflıktan men edilmesini ve hilesiz, adil ticaret yapan dürüst çırakların kuşak bağlama törenini anlatan tarihi esnaf ahlakı çizgi romanı.",
        "aiPrompt": "Öğrencinin Ahilik teşkilatının çalışma ahlakı, helal lokma, cömertlik ve mesleki dürüstlük prensiplerini eğlenceli ve öğretici sahnelerle aktarmasını sağla.",
        "expectedOutput": "4 sahneli tarihi Ahilik çizgi romanı ve \"Pabucu dama atılmak\" deyimi tahlili"
      }
    ]
  }
};

export function getProjectsByBranchAndGrade(branch, grade) {
  return MAARIF_PROJECT_BANK[branch]?.[String(grade)] || [];
}

export function getProjectById(projectId) {
  for (const branch in MAARIF_PROJECT_BANK) {
    for (const grade in MAARIF_PROJECT_BANK[branch]) {
      const match = MAARIF_PROJECT_BANK[branch][grade].find(p => p.id === projectId);
      if (match) return match;
    }
  }
  return null;
}

export function getAllProjects() {
  const all = [];
  for (const branch in MAARIF_PROJECT_BANK) {
    for (const grade in MAARIF_PROJECT_BANK[branch]) {
      all.push(...MAARIF_PROJECT_BANK[branch][grade].map(p => ({ ...p, branch, grade })));
    }
  }
  return all;
}
