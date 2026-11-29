const fs = require('fs');
const path = require('path');

async function run() {
  const m = await import('../src/data/maarifProjectBank.js');
  const bank = m.MAARIF_PROJECT_BANK;
  const branchTitles = {
    turkce: 'Türkçe',
    matematik: 'Matematik',
    fen: 'Fen Bilimleri',
    sosyal: 'Sosyal Bilgiler',
    ingilizce: 'İngilizce',
    din: 'Din Kültürü ve Ahlak Bilgisi'
  };
  const typeIcons = {
    comic: '📖 Çizgi Hikaye & Kitapçık',
    newspaper: '📰 Dönem Gazetesi & Röportaj',
    report: '🔬 Bilim & Deney Raporu',
    problem_solver: '💡 Girişimcilik & Problem Çözme',
    travel_guide: '🗺️ Gezi Rehberi & Broşür'
  };

  let md = '# Türkiye Yüzyılı Maarif Modeli (TYMM) Proje Kataloğu\n\n';
  md += 'Bu katalog; ortaokul **5, 6 ve 7. sınıf** düzeylerinde **6 temel branş** (Türkçe, Matematik, Fen Bilimleri, Sosyal Bilgiler, İngilizce, Din Kültürü ve Ahlak Bilgisi) için hazırlanmış, doğrudan çıktı üreten ve yapay zeka ile zenginleştirilmiş **180 özgün öğrenci projesini** içermektedir.\n\n';
  md += '> [!TIP]\n> Her proje; bir Maarif Modeli kazanımına dayalıdır, öğrencide somut bir ürün (gazete, çizgi roman, deney raporu, inovasyon dosyası veya gezi rehberi) ortaya koyar ve öğretmenin tek tıkla öğrencilerine atamasına hazırdır.\n\n';

  for (const b of ['turkce', 'matematik', 'fen', 'sosyal', 'ingilizce', 'din']) {
    md += '## ' + branchTitles[b] + '\n\n';
    for (const g of ['5', '6', '7']) {
      md += '### ' + branchTitles[b] + ' · ' + g + '. Sınıf (10 Proje)\n\n';
      const projs = bank[b][g] || [];
      projs.forEach((p, idx) => {
        md += '#### ' + (idx + 1) + '. ' + p.title + '\n';
        md += '- **Kazanım Kodu & Ünite:** `' + p.outcomeCode + '` — *' + p.unit + '*\n';
        md += '- **Format / Çıktı Türü:** ' + (typeIcons[p.projectType] || p.projectType) + '\n';
        md += '- **Öğrenci Görevi:** ' + p.description + '\n';
        md += '- **Somut Çıktı:** ' + p.expectedOutput + '\n';
        md += '- **Yapay Zeka Rolü:** *"' + p.aiPrompt + '"*\n\n';
      });
    }
  }

  const targetPath = '/Users/ismetcucen/.gemini/antigravity/brain/c7b79831-018b-4e8c-a174-28c2e991e9a1/maarif_proje_katalogu.md';
  fs.writeFileSync(targetPath, md, 'utf-8');
  console.log('Fixed and rebuilt maarif_proje_katalogu.md successfully!');
}

run();
