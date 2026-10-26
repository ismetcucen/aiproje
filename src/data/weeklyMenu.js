// ÖZEL HAMDULLAH EMİNPAŞA OKULLARI (ÖHEP)
// 26 - 30 Ekim Öğlen Beslenme Menüsü

export const WEEKLY_MENU = {
  1: {
    dayName: 'Pazartesi',
    calorie: '~710 kcal',
    items: [
      'Kremalı Havuç Çorbası',
      'Zeytinyağlı Taze Fasulye',
      'Pirinç Pilavı',
      'Mevsim Salatası'
    ]
  },
  2: {
    dayName: 'Salı',
    calorie: '~720 kcal',
    items: [
      'Domates Çorbası',
      'Kıymalı Fırın Dolması',
      'Erişte',
      'Süzme Yoğurt (dereotlu)',
      'Taze Meyve'
    ]
  },
  3: {
    dayName: 'Çarşamba',
    calorie: null,
    items: [
      'Öğle yemeği servisi bulunmamaktadır.'
    ]
  },
  4: {
    dayName: 'Perşembe',
    calorie: null,
    items: [
      '29 EKİM CUMHURİYET BAYRAMI'
    ]
  },
  5: {
    dayName: 'Cuma',
    calorie: '~680 kcal',
    items: [
      'Ezogelin Çorbası',
      'Rosto Köfte & Patates Püresi',
      'Ayran',
      'Akdeniz Salatası'
    ]
  }
}

/**
 * Günün menüsünü getirir.
 * Resmi 19-23 Ekim beslenme programından o günün menüsünü döner.
 */
export function getTodaysLunchMenu(customMenu, customCalorie, targetDate = new Date()) {
  const dayOfWeek = targetDate.getDay() // 0: Pazar, 1: Pzt, ..., 5: Cuma, 6: Cmt

  if (dayOfWeek >= 1 && dayOfWeek <= 5 && WEEKLY_MENU[dayOfWeek]) {
    const scheduled = WEEKLY_MENU[dayOfWeek]
    return {
      dayName: scheduled.dayName,
      calorie: scheduled.calorie,
      items: scheduled.items,
      isCustom: false,
      isWeekend: false
    }
  }

  // Hafta sonu ise Pazartesi menüsünü önizleme olarak sun
  return {
    dayName: 'Pazartesi (Önizleme)',
    calorie: WEEKLY_MENU[1].calorie,
    items: WEEKLY_MENU[1].items,
    isCustom: false,
    isWeekend: true
  }
}
