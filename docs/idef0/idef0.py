"""IDEF0 diagrammalari (A-0, A0, A3) — SVG generator."""
import html, sys
E = html.escape
FONT = "font-family=\"'Times New Roman', Times, serif\""

def text(x, y, s, size=15, anchor='start', weight='normal', fill='#000', italic=False, halo=True):
    lines = s.split('\n'); out = []
    for i, ln in enumerate(lines):
        st = 'paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round;' if halo else ''
        out.append(f'<text x="{x}" y="{y + i * (size + 3)}" font-size="{size}" text-anchor="{anchor}" font-weight="{weight}" '
                   f'{"font-style=\"italic\"" if italic else ""} fill="{fill}" style="{st}" {FONT}>{E(ln)}</text>')
    return ''.join(out)

def path(pts, arrow=True):
    d = 'M' + ' L'.join(f'{x},{y}' for x, y in pts)
    under = f'<path d="{d}" fill="none" stroke="#fff" stroke-width="7"/>'          # «ko'prik» — kesishmalarda oq hoshiya
    line = f'<path d="{d}" fill="none" stroke="#000" stroke-width="1.6" {"marker-end=\"url(#ar)\"" if arrow else ""}/>'
    return under + line

def box(x, y, w, h, title, node, fill='#fff'):
    s = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" stroke="#000" stroke-width="2.2"/>'
    lines = title.split('\n'); size = 16
    y0 = y + h / 2 - (len(lines) - 1) * (size + 3) / 2 + 5
    s += text(x + w / 2, y0, title, size, 'middle', 'bold', halo=False)
    s += text(x + w - 8, y + h - 8, node, 14, 'end', 'bold', halo=False)
    return s

def frame(W, H, node, title, number):
    hdr = (f'<rect x="10" y="10" width="{W-20}" height="{H-20}" fill="none" stroke="#000" stroke-width="2"/>'
           f'<line x1="10" y1="52" x2="{W-10}" y2="52" stroke="#000" stroke-width="1.5"/>'
           + text(24, 37, "MUALLIF: RVI002-3 (Asqarov A., Raximjonov K., Nuriddinov O.)", 14, halo=False)
           + text(W/2, 37, "LOYIHA: «Online do'kon» veb-ilovasi", 14, 'middle', halo=False)
           + text(W-24, 37, "SANA: 04.12.2026   ·   STANDART: IDEF0", 14, 'end', halo=False))
    ftr = (f'<line x1="10" y1="{H-62}" x2="{W-10}" y2="{H-62}" stroke="#000" stroke-width="1.5"/>'
           f'<line x1="260" y1="{H-62}" x2="260" y2="{H-10}" stroke="#000" stroke-width="1.5"/>'
           f'<line x1="{W-260}" y1="{H-62}" x2="{W-260}" y2="{H-10}" stroke="#000" stroke-width="1.5"/>'
           + text(24, H-42, 'NODE:', 12, halo=False) + text(24, H-20, node, 18, weight='bold', halo=False)
           + text(276, H-42, 'TITLE:', 12, halo=False) + text(W/2, H-24, title, 19, 'middle', 'bold', halo=False)
           + text(W-244, H-42, 'NUMBER:', 12, halo=False) + text(W-244, H-20, number, 18, weight='bold', halo=False))
    return hdr + ftr

def svg(W, H, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" style="background:#fff">'
            '<defs><marker id="ar" viewBox="0 0 10 10" refX="9.5" refY="5" markerWidth="9" markerHeight="9" orient="auto">'
            '<path d="M0,1 L10,5 L0,9 z" fill="#000"/></marker></defs>'
            f'<rect width="{W}" height="{H}" fill="#fff"/>{body}</svg>')

# ---------------------------------------------------------------- A-0
def a_minus_0():
    W, H = 1700, 1080
    bx, by, bw, bh = 600, 400, 500, 290
    b = frame(W, H, 'A-0', "Oziq-ovqat mahsulotlarini onlayn sotish va yetkazib berish", 'IDEF0 / 1')
    b += box(bx, by, bw, bh, "Oziq-ovqat mahsulotlarini\nonlayn sotish va\nyetkazib berish", 'A0', '#fff7ed')
    ins = ["Mijoz ma'lumotlari\n(ism, telefon, parol)", "Buyurtma ma'lumotlari\n(savat, manzil, vaqt)", "Karta ma'lumotlari", "Mahsulotlar ma'lumoti\n(nomi, narxi, rasmi)"]
    for i, l in enumerate(ins):
        y = by + 55 + i * 66
        b += path([(40, y), (bx, y)]) + text(60, y - 10 - l.count('\n') * 18, l, 15)
    ctr = ["Texnik topshiriq va biznes\nqoidalari (narx, chegirma)", "Xavfsizlik talablari\n(bcrypt, JWT, HMAC, HTTPS)", "To'lov tizimlari qoidalari\n(Payme / Click)", "Buyurtma holatlari\nreglamenti"]
    xs = [bx + 70, bx + 190, bx + 310, bx + 430]
    for i, (x, l) in enumerate(zip(xs, ctr)):
        ly = 95 if i % 2 == 0 else 200
        b += text(x, ly, l, 14, 'middle')
        b += path([(x, ly + 26), (x, by)])
    outs = ["Yetkazilgan buyurtma", "Chek (PDF) va\nbildirishnomalar", "Hisobotlar va grafiklar\n(CSV / PDF)", "Rad etilgan so'rovlar\n(xato 400 / 403 / 409)"]
    for i, l in enumerate(outs):
        y = by + 55 + i * 66
        b += path([(bx + bw, y), (W - 40, y)]) + text(W - 50, y - 10 - l.count('\n') * 18, l, 15, 'end')
    mech = ["Veb-ilova\n(React + Node.js)", "Ma'lumotlar bazasi\n(PostgreSQL)", "Administrator", "Kuryer", "Server va to'lov tizimi\n(HTTPS, sandbox)"]
    xs = [bx + 50, bx + 150, bx + 250, bx + 350, bx + 450]
    for i, (x, l) in enumerate(zip(xs, mech)):
        ly = H - 175 if i % 2 == 0 else H - 115
        b += path([(x, ly - 18), (x, by + bh)])
        b += text(x, ly, l, 14, 'middle')
    for k, ln in enumerate(["Maqsad: mijozga mahsulotni onlayn tanlash,", "buyurtma berish, to'lash va kuzatish imkonini", "berish; narx va to'lovni serverda, teskari", "muhandislikdan himoyalangan holda boshqarish.", "", "Nuqtai nazar: do'kon egasi (administrator)."]):
        b += text(40, by + bh + 70 + k * 22, ln, 16, italic=True, halo=False)
    return svg(W, H, b)

# ---------------------------------------------------------------- dekompozitsiya (zinapoya)
def staircase(spec, W, H, node, title, number, x0=290, y0=170, dx=255, dy=150, bw=205, bh=112):
    b = frame(W, H, node, title, number)
    P = []
    for i, (t, n) in enumerate(spec['boxes']):
        x, y = x0 + i * dx, y0 + i * dy
        P.append((x, y)); b += box(x, y, bw, bh, t, n, '#fff7ed' if i % 2 == 0 else '#eef4ff')
    top, bottom, left, right = 75, H - 95, 30, W - 30
    # zanjir: chiqish → keyingi kirish
    for i, lab in spec['links']:
        (x, y), (nx, ny) = P[i], P[i + 1]
        turn = nx - 26
        b += path([(x + bw, y + 70), (turn, y + 70), (turn, ny + 38), (nx, ny + 38)])
        b += text(nx - 8, ny + 38 - 8 - lab.count('\n') * 16, lab, 13, 'end')
    for i, items in spec['inputs'].items():
        x, y = P[i]
        for k, lab in enumerate(items):
            yy = y + 26 + k * 34 if i == 0 or k > 0 else y + 26
            if i > 0 and k == 0: yy = y + 80
            b += path([(left, yy), (x, yy)])
            b += text(left + 12, yy - 6, lab, 13)
    for i, items in spec['controls'].items():
        x, y = P[i]
        for k, lab in enumerate(items):
            cx = x + 60 + k * 90
            b += path([(cx, top), (cx, y)])
            b += text(cx + 5, y - 10 - (lab.count('\n')) * 16, lab, 13, 'start' if k else 'end' if len(items) > 1 else 'start')
    for i, items in spec['mechs'].items():
        x, y = P[i]
        for k, lab in enumerate(items):
            mx = x + 40 + k * 75
            b += path([(mx, bottom), (mx, y + bh)])
            b += text(mx + (6 if k else -6), y + bh + 24, lab, 13, 'start' if k else 'end')
    for i, items in spec['outputs'].items():
        x, y = P[i]
        for k, lab in enumerate(items):
            yy = y + 96 + k * 8 if k == 0 else y + 104
            yy = y + 98 - (len(items) - 1 - k) * 0 + k * 0 - 0
            yy = [y + 98, y + 20][k] if len(items) > 1 else y + 98
            b += path([(x + bw, yy), (right, yy)])
            b += text(right - 10, yy - 6 - lab.count('\n') * 16, lab, 13, 'end')
    return svg(W, H, b)

def a0():
    spec = {
        'boxes': [("Foydalanuvchini\nro'yxatdan o'tkazish\nva autentifikatsiya", 'A1'), ("Katalog va savatni\nshakllantirish", 'A2'),
                  ("Buyurtmani\nrasmiylashtirish\n(narx + HMAC imzo)", 'A3'), ("To'lovni qabul\nqilish va tekshirish", 'A4'),
                  ("Buyurtmani bajarish\nva yetkazish", 'A5'), ("Hisobot va\neksport (CSV/PDF)", 'A6')],
        'links': [(0, 'Sessiya\n(JWT token)'), (1, 'Savat'), (2, 'Imzolangan\nbuyurtma'), (3, "To'langan\nbuyurtma"), (4, 'Bajarilgan\nbuyurtmalar')],
        'inputs': {0: ["Mijoz ma'lumotlari"], 1: ["Mahsulotlar ma'lumoti"], 2: ['Manzil, telefon, vaqt'], 3: ["Karta ma'lumotlari"]},
        'controls': {0: ['Xavfsizlik\ntalablari'], 1: ['Narx va chegirma\nqoidalari'], 2: ['Yetkazish qoidasi,\nHMAC kaliti'],
                     3: ["To'lov tizimi\nqoidalari"], 4: ['Holatlar\nreglamenti'], 5: ['Hisobot davri\n(7/30/90 kun)']},
        'mechs': {0: ['Veb-ilova', 'PostgreSQL'], 1: ['Veb-ilova', 'PostgreSQL'], 2: ['Server', 'PostgreSQL'],
                  3: ['Payme/Click', 'Server'], 4: ['Administrator', 'Kuryer'], 5: ['Administrator', 'Veb-ilova']},
        'outputs': {3: ['Chek (PDF)', "Rad etilgan to'lov"], 4: ['Yetkazilgan buyurtma', 'Bildirishnomalar'], 5: ['Hisobotlar (CSV/PDF)'], 2: ['Xato (400/409)']},
    }
    return staircase(spec, 1880, 1230, 'A0', "Oziq-ovqat mahsulotlarini onlayn sotish va yetkazib berish", 'IDEF0 / 2', x0=250, dx=248)

def a3():
    spec = {
        'boxes': [("Savat va joriy\nnarxlarni bazadan\no'qish", 'A31'), ("Jami summani\nhisoblash va\nkotirovkani imzolash", 'A32'),
                  ("Mijoz ma'lumotlarini\ntekshirish\n(validatsiya)", 'A33'), ("Summani qayta\nhisoblash va imzoni\nsolishtirish", 'A34'),
                  ("Buyurtmani\ntranzaksiyada\nsaqlash", 'A35')],
        'links': [(0, 'Narxlar\nro\'yxati'), (1, 'Imzolangan\nkotirovka\n(15 daq.)'), (2, "Tekshirilgan\nso'rov"), (3, 'Tasdiqlangan\nbuyurtma')],
        'inputs': {0: ['Savat (A2 dan)'], 2: ["Manzil, telefon,\nto'lov usuli"]},
        'controls': {0: ['Narx va chegirma\nqoidalari'], 1: ['Yetkazish qoidasi,\nHMAC kaliti'], 2: ['Validatsiya\nqoidalari (zod)'],
                     3: ['HMAC kaliti'], 4: ["Ma'lumotlar\nyaxlitligi (FK)"]},
        'mechs': {0: ['PostgreSQL'], 1: ['Server (Node.js)'], 2: ['Server (Node.js)'], 3: ['Server (Node.js)'], 4: ['PostgreSQL']},
        'outputs': {2: ["Xato 400\n(noto'g'ri ma'lumot)"], 3: ["Rad etish 409\n(narx/imzo o'zgargan)"], 4: ['Buyurtma (A4 ga)', 'Bildirishnoma']},
    }
    return staircase(spec, 1760, 1160, 'A3', "Buyurtmani rasmiylashtirish (narx + HMAC imzo)", 'IDEF0 / 3', x0=270, dx=285, dy=160)

for name, fn in [('A-0', a_minus_0), ('A0', a0), ('A3', a3)]:
    open(f'IDEF0_{name}.svg', 'w').write(fn())
print('ok')
