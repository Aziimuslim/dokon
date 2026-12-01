# Foydalanish yo'riqnomasi

## Tez boshlash (o'rnatishsiz)

- `demo/index.html` — do'kon (mijoz, kuryer, admin). Ikki marta bosing — brauzerda ochiladi, server shart emas.
- `demo/admin.html` — faqat admin panel: ochilishi bilan admin kirish sahifasi (login va parol to'ldirilgan).

Ikkala fayl bitta papkada bo'lsa, ma'lumotlar umumiy (Chrome / Edge): do'konda berilgan buyurtma admin panelda darhol ko'rinadi. Sessiyalar alohida — admin panelga kirish do'kondagi hisobga ta'sir qilmaydi. Pastdagi «demo ma'lumotlarni tiklash» havolasi boshlang'ich holatga qaytaradi.

`index.html` o'zgartirilsa, `admin.html` ni qayta yasang: `node demo/make-admin.mjs`.

## To'liq versiyani o'rnatish

1. Node.js 20+ va PostgreSQL 14+ o'rnating.
2. Baza: `CREATE USER dokon WITH PASSWORD 'dokon123'; CREATE DATABASE dokon OWNER dokon;`
3. Loyiha papkasida:
   ```bash
   npm run install:all
   cp backend/.env.example backend/.env
   npm run seed          # mahsulotlar, foydalanuvchilar va 8 ta namunaviy buyurtma
   npm run build
   npm start             # http://localhost:4000
   ```
Serverga joylash: `deploy/README-native.md` (bitta buyruq) yoki README'dagi boshqa variantlar.

## Umumiy sozlamalar

- **Til**: sarlavhadagi `UZ / RU / EN` tanlagich. Tanlov saqlanib qoladi.
- **Tungi / kunduzgi rejim**: sarlavhadagi 🌙 / ☀️ tugmasi.

## Mijoz

1. **Ro'yxatdan o'tish** — ism, telefon (`+998 …`), parol (kamida 8 belgi, harf va raqam).
2. **Katalog** — kategoriya, narx oralig'i, saralash, qidiruv. Mahsulot kartasidagi «+ Savatga».
3. **Savat** — miqdorni o'zgartirish, o'chirish. 100 000 so'mdan yetkazish bepul.
4. **Rasmiylashtirish** — manzil, telefon, vaqt va to'lov usuli (Payme, Click, karta, naqd).
5. **To'lov (sandbox)** — karta `8600 0000 0000 0000`, muddat istalgan, SMS kod `666666`.
6. **Kuzatish** — «Buyurtmalarim» → holat: Qabul qilindi → Tayyorlanmoqda → Yo'lda → Yetkazildi.
7. **Chek** — buyurtma sahifasida «Chekni PDF sifatida saqlash» (brauzerning «PDF sifatida saqlash» varianti).

## Administrator (`admin@dokon.uz` / `Admin12345`)

- **Hisobotlar** — daromad, buyurtmalar soni, o'rtacha chek, kunlik grafik, top mahsulotlar; 7/30/90 kun. «CSV» — jadval, «PDF» — chop etish.
- **Buyurtmalar** — filtr va qidiruv; buyurtmani bosib kuryer tayinlang va holatni o'zgartiring. «CSV» — barcha buyurtmalar.
- **Mahsulotlar** — qo'shish, tahrirlash (rasm yuklash, chegirma), o'chirish, mavjudlik tugmasi; «CSV».
- **Kategoriyalar, Aksiyalar, Foydalanuvchilar** — rollar va bloklash.

## Kuryer (`courier@dokon.uz` / `Courier12345`)

«Kuryer paneli»da tayinlangan buyurtmalar: manzil (xaritada ochiladi), telefon, tarkib. «Yo'lga chiqdim» → «Yetkazildi». Naqd to'lovda summa eslatiladi.

## Muammolar

| Belgi | Yechim |
|---|---|
| `npm` topilmadi | Node.js o'rnating va terminalni qayta oching |
| `password authentication failed` | 2-qadamdagi bazani yarating |
| Sayt ochilmayapti | `npm start` ishlayotganini va `http://localhost:4000` manzilini tekshiring |
