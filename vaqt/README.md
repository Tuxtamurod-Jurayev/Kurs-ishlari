# "Vaqt, Masofa va Tezlik" — Interaktiv Ta’limiy O‘yin Platformasi

Boshlang‘ich sinf o‘quvchilari (1–4-sinflar, 7–11 yosh) va boshlang‘ich sinf o‘qituvchilari uchun sof **HTML, CSS va JavaScript** da yaratilgan interaktiv ta’limiy web-ilova.

## Loyiha tuzilmasi

- `index.html` — Asosiy sahifa va interfeys
- `css/style.css` — Moslashuvchan (Responsive) dizayn va animatsiyalar
- `js/sound.js` — Web Audio API tovush effektlari va Web Speech API ovozli o‘qib berish (TTS)
- `js/data.js` — Barcha 4 modul va yakuniy musobaqa savollar bazasi (JSON format)
- `js/state.js` — Foydalanuvchi profili, yulduzlar, tangalar, nishonlar va sinf natijalari (`localStorage`)
- `js/modules/mod1-time.js` — **1-MODUL:** Vaqt Qo‘riqchisi (Analog soat, Vaqt tarozisi, Davomiylik tartibi)
- `js/modules/mod2-distance.js` — **2-MODUL:** O‘lchov Ustasi (Virtual chizg‘ich/ruletka, Ko‘z bilan chamala, Ko‘prikni ulash)
- `js/modules/mod3-speed.js` — **3-MODUL:** Tezlik Poygasi (Animatsion poyga, Interaktiv spidometr)
- `js/modules/mod4-journey.js` — **4-MODUL:** Katta Sayohat (`S = v · t`, `v = S : t`, `t = S : v`, vizual chizma) va **Katta Musobaqa**
- `js/teacher.js` — O‘qituvchi paneli (natijalar jadvali, CSV eksport) va Interaktiv doskada **Jamoaviy o‘yin**
- `js/app.js` — Asosiy boshqaruvchi, konfetti animatsiyasi, modallar
- `netlify.toml` — Netlify ga joylash uchun tayyor sozlama

## Netlify ga yuklash (Eng oson usul)

1. [app.netlify.com/drop](https://app.netlify.com/drop) sahifasini oching.
2. Ushbu `vaqt` papkasini to‘liq holatda brauzer oynasiga sudrab tashlang (**Drag & Drop**).
3. Bir necha soniyada tayyor havola (URL) yaratiladi!

Yoki GitHub orqali:
1. Papkani GitHub repozitoriysiga yuklang.
2. Netlify panelida **Add new site → Import an existing project** ni tanlang.
3. Build command bo‘sh qoladi, Publish directory `.` (`netlify.toml` avtomatik sozlaydi).
