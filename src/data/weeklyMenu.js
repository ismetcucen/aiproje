// ÖZEL HAMDULLAH EMİNPAŞA OKULLARI (ÖHEP)
// Haftalık Öğlen Beslenme Menüsü

export const WEEKLY_MENU = {
  1: {
    dayName: 'Pazartesi',
    calorie: '~685 kcal',
    items: [
      'Tavuklu Havuç Çorbası',
      'Gemici Usulü Nohut',
      'Bulgur Pilavı',
      'Yoğurt',
      'Meyve'
    ]
  },
  2: {
    dayName: 'Salı',
    calorie: '~715 kcal',
    items: [
      'Sebze Çorbası',
      'Fırında Tavuk Şiş',
      'Pirinç Pilavı',
      'Naneli Cacık',
      'Mevsim Salatası'
    ]
  },
  3: {
    dayName: 'Çarşamba',
    calorie: '~755 kcal',
    items: [
      'Tarhana Çorbası',
      'Mantı (Yoğurtlu ve Soslu)',
      'Salata (Havuç ve Turp)',
      'Muhallebi'
    ]
  },
  4: {
    dayName: 'Perşembe',
    calorie: '~735 kcal',
    items: [
      'Mercimek Çorbası',
      'Tavuk Baget',
      'Pirinç Pilavı',
      'Yoğurt',
      'Çoban Salatası'
    ]
  },
  5: {
    dayName: 'Cuma',
    calorie: '~795 kcal',
    items: [
      'Kremalı Mantar Çorbası',
      'Sebzeli Çiftlik Kebabı',
      'Erişte',
      'Ayran',
      'Şekerpare Tatlısı'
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
