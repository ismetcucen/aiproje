// ÖZEL HAMDULLAH EMİNPAŞA OKULLARI (ÖHEP)
// Haftalık Öğlen Beslenme Menüsü

export const WEEKLY_MENU = {
  1: {
    dayName: 'Pazartesi',
    calorie: '~685 kcal',
    items: [
      'Mantı Çorbası',
      'Barbunya Yemeği',
      'Pirinç Pilavı',
      'Mevsim Salata'
    ]
  },
  2: {
    dayName: 'Salı',
    calorie: '~735 kcal',
    items: [
      'Mantar Çorbası',
      'Tavuk Sote',
      'Sebzeli Şehriye Pilavı',
      'Yoğurt',
      'Mevsim Meyvesi'
    ]
  },
  3: {
    dayName: 'Çarşamba',
    calorie: '~745 kcal',
    items: [
      'Yayla Çorbası',
      'Tepsi Kebabı',
      'Bulgur Pilavı',
      'Kuru Cacık',
      'Halka Tatlısı'
    ]
  },
  4: {
    dayName: 'Perşembe',
    calorie: '~705 kcal',
    items: [
      'Tavuklu Lebeniye Çorbası',
      'Zeytinyağlı Pırasa',
      'Makarna',
      'Yoğurt'
    ]
  },
  5: {
    dayName: 'Cuma',
    calorie: '~695 kcal',
    items: [
      'Balkabağı Çorbası',
      'Fırında Balık Fileto',
      'Roka Salatası (Domatesli ve Turplu)',
      'Kök Sebzeler',
      'Helva'
    ]
  }
}

/**
 * Günün menüsünü getirir.
 * Resmi haftalık beslenme programından o günün menüsünü döner.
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
