# Namunaviy misollar (test ma'lumotlari)

Dastur o'rnatilganda (`npm run seed`) va HTML demo birinchi ochilganda quyidagi ma'lumotlar avtomatik yuklanadi.

## 1. Foydalanuvchilar

| Rol | Ism | Login | Parol |
|---|---|---|---|
| Administrator | Administrator | `admin@dokon.uz` / `+998900000001` | `Admin12345` |
| Kuryer | Kuryer Sardor | `courier@dokon.uz` / `+998900000002` | `Courier12345` |
| Mijoz | Test Mijoz | `user@dokon.uz` / `+998900000003` | `User12345` |
| Mijoz | Dilnoza Karimova | `dilnoza@dokon.uz` / `+998900000004` | `User12345` |
| Mijoz | Jasur Toshmatov | `jasur@dokon.uz` / `+998900000005` | `User12345` |

## 2. Namunaviy buyurtmalar (8 ta)

Narx serverda hisoblanadi: `yakuniy narx = narx × (100 − chegirma) / 100`; mahsulotlar summasi 100 000 so'mdan kam bo'lsa yetkazish 10 000 so'm, aks holda bepul.

| № | Mijoz | Tarkibi | To'lov | Holat | Hisob | Jami |
|---|---|---|---|---|---|---|
| 1 | Test Mijoz | 2 × Klassik burger, 2 × Kartoshka fri, 2 × Coca-Cola | Payme | Yetkazildi | 64 000 + 30 000 + 18 000 = 112 000, yetkazish bepul | **112 000** |
| 2 | Dilnoza | 1 × Pepperoni pizza (−15%), 2 × Apelsin sharbati | Click | Yetkazildi | 63 750 + 36 000 = 99 750 + 10 000 | **109 750** |
| 3 | Jasur | 1 × Shokoladli tort | Karta | Yetkazildi | 120 000, yetkazish bepul | **120 000** |
| 4 | Test Mijoz | 2 × Lavash, 1 × Tovuqli lavash, 3 × Limonad | Naqd | Yetkazildi | 68 000 + 30 000 + 42 000 = 140 000 | **140 000** |
| 5 | Dilnoza | 2 × Cheesecake (−10%), 3 × Donut, 2 × Ice latte (−15%) | Payme | Yo'lda | 50 400 + 36 000 + 37 400 = 123 800 | **123 800** |
| 6 | Jasur | 1 × Margarita, 1 × Nuggets (−20%), 1 × Coca-Cola | Click | Tayyorlanmoqda | 62 000 + 22 400 + 9 000 = 93 400 + 10 000 | **103 400** |
| 7 | Test Mijoz | 1 × Cheeseburger (−10%), 2 × Hot-dog | Naqd | Qabul qilindi | 32 400 + 36 000 = 68 400 + 10 000 | **78 400** |
| 8 | Jasur | 4 × Pirojniy, 2 × Choy | Karta | Bekor qilindi | 36 000 + 12 000 = 48 000 + 10 000 | **58 000** |

## 3. Test ssenariylari (kiritish → kutilgan natija)

| № | Ssenariy | Kiritiladigan ma'lumot | Kutilgan natija | Avtomatik test |
|---|---|---|---|---|
| 1 | Ro'yxatdan o'tish | Ism: Ali, telefon: `+998 91 123 45 67`, parol: `Parol1234` | Hisob yaratiladi, telefon `+998911234567` ko'rinishiga keltiriladi, parol bcrypt bilan xeshlanadi | `api.test.js` — 1 |
| 2 | Noto'g'ri ma'lumot | Parol: `123` | 400 xato: «Parol kamida 8 ta belgi» — dastur ishdan chiqmaydi | `api.test.js` — 1 |
| 3 | Xato parol bilan kirish | `user@dokon.uz` / `xato12345` | 401: «Login yoki parol noto'g'ri» | `api.test.js` — 2 |
| 4 | Qidiruv va filtr | `max_price=10000`, saralash: arzonroq | Faqat ≤ 10 000 so'mlik mahsulotlar, narx o'sish tartibida | `api.test.js` — 6 |
| 5 | SQL-injection | Qidiruvga `' OR 1=1 --` | 0 ta natija, xato yo'q | `api.test.js` — 6 |
| 6 | Buyurtma summasi | Savat: 2 × Cheeseburger (−10%) + 1 × Coca-Cola | 32 400 × 2 + 9 000 = 73 800 + 10 000 = **83 800** | `api.test.js` — 7 |
| 7 | Narxni soxtalashtirish | Buyurtmada `total: 1` yoki boshqa imzo | 409 — rad etiladi; summa serverdagi 83 800 bo'lib qoladi | `api.test.js` — 7, 8 |
| 8 | Onlayn to'lov | Karta `8600 0000 0000 0000`, SMS `666666` | To'lov holati «To'langan» | `api.test.js` — 7 |
| 9 | Mablag' yetarli emas | Karta `4000 0000 0000 0002` | To'lov holati «To'lanmadi», qayta to'lash mumkin | `api.test.js` — 7 |
| 10 | Huquq tekshiruvi | Mijoz tokeni bilan `/api/admin/orders` | 403 | `api.test.js` — 5 |
| 11 | CSV eksport | Admin → Buyurtmalar → «CSV» | `buyurtmalar.csv`, 13 ustun, Excel'da to'g'ri ochiladi | `api.test.js` — 12 |

Avtomatik testlarni ishga tushirish: `npm test` (19 ta test).
