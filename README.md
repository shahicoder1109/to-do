# Smart To-Do App — Dynamic Task Manager

Foydalanuvchining kunlik unumdorligini oshirish va vazifalarini muhimlik darajasi bo'yicha tartiblash uchun geymifikatsiya elementlariga ega interaktiv raqamli boshqaruvchi.

## 🔥 O'ziga xosliklari (Features)

* **📈 Dinamik Progress Tracking:** Bajarilgan vazifalarning umumiy ulushini real vaqt rejimida foiz (%) va yulduzcha (⭐) ko'rinishida hisoblab boruvchi vizual progress paneli.
* **🎯 Prioritetlar Tizimi (Task Priority):** Vazifalarni muhimligiga ko'ra 3 ta toifaga ajratish:
  * `Yuqori` (Qizil tushoncha)
  * `O'rta` (Oltinrang tushoncha)
  * `Past` (Yashil tushoncha)
* **⚡ Holat bo'yicha Filtrlash (Smart Filters):** Vazifalarni bir necha soniyada holatiga ko'ra saralash:
  * `Barchasi` — barcha rejalashtirilgan ishlar.
  * `Aktiv` — hali bajarilishi kutilayotgan vazifalar.
  * `Bajarilgan` — muvaffaqiyatli yakunlangan ishlar tarixi.

## 🛠️ Texnologiyalar
* **React 18** — Dinamik State (holat) boshqaruvi (`useState`, `useEffect`)
* **Tailwind CSS** — Zamonaviy, to'q yashil va minimalist premium UI/UX dizayn
* **localStorage API** — Sahifa yangilanganda ham ma'lumotlarni xavfsiz saqlash tizimi

## 📂 Kod Strukturasi va Logika
* Vazifalar massiv formatida saqlanadi: `[{ id, text, completed, priority }]`
* Progress hisoblash formulasi: `(bajarilganlar / barchasi) * 100`

---
Created by CoreX | 2026<img width="619" height="818" alt="{E50351EA-903A-4C28-BB47-300AC9DF0D8E}" src="https://github.com/user-attachments/assets/06ca0efe-0be9-43dc-ad5a-669b51e7d587" />
