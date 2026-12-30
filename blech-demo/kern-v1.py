import copy, json, math, re
from dataclasses import dataclass, asdict
from pathlib import Path
DICHTE = {'Edelstahl 1.4301': 7.9, 'Stahl DC01': 7.85, 'Aluminium AlMg3': 2.66}
@dataclass
class Haube:
    """Aussenmasse in mm, Haube liegt mit der Oeffnung nach oben."""
    laenge: float
    breite: float
    hoehe: float
    blech: float = 1.5
    radius: float = 1.5
    material: str = 'Edelstahl 1.4301'
    bohrung: float = 6.6
    bohr_rand: float = 15
    k: float | None = None
    bohr_x: float | None = None

    def __post_init__(self):
        if self.k is None:
            if not (self.radius > 0 and self.blech > 0):
                raise ValueError('Blech und Radius muessen groesser 0 sein')
            self.k = max(0, k_din6935(self.radius, self.blech))
        if self.bohr_x is None:
            self.bohr_x = max(30, round(self.laenge / 30) * 5) if math.isfinite(self.laenge) else 30
        fehler = self.pruefe()
        if fehler:
            raise ValueError('; '.join(fehler))

    def pruefe(self):
        zahlen = [self.laenge, self.breite, self.hoehe, self.blech, self.radius, self.bohrung, self.bohr_rand, self.k, self.bohr_x]
        if not all((math.isfinite(z) for z in zahlen)) or self.bohrung < 0:
            return ['Masse sind keine gueltigen Zahlen']
        if not 0 <= self.k <= 1:
            return ['K-Faktor muss zwischen 0 und 1 liegen']
        if max(self.laenge, self.breite, self.hoehe) > 4000 or self.blech > 10:
            return ['Zu gross: hoechstens 4000 mm Kante und 10 mm Blech']
        f, schenkel = ([], self.hoehe - self.radius - self.blech)
        if min(self.laenge, self.breite, self.hoehe, self.blech, self.radius) <= 0:
            f.append('Masse muessen groesser 0 sein')
        if self.material not in DICHTE:
            f.append(f'Material unbekannt: {self.material}')
        if schenkel < 4 * self.blech:
            f.append('Hoehe zu klein zum Kanten')
        if min(self.laenge, self.breite) < 2 * (self.radius + self.blech) + 10:
            f.append('Grundflaeche zu klein')
        if self.bohrung:
            if self.bohr_rand - self.bohrung / 2 < 2 * self.blech:
                f.append('Bohrung zu nah an der Kante')
            if self.hoehe - self.bohr_rand - self.bohrung / 2 < self.radius + 3 * self.blech:
                f.append('Bohrung zu nah an der Biegung')
            if self.bohr_x - self.bohrung / 2 < self.radius + 3 * self.blech or self.laenge - 2 * self.bohr_x < 2 * self.bohrung:
                f.append('Bohrungen passen nicht auf die Laengsseite')
        return f

    def bohrungen_x(self):
        return [self.bohr_x, self.laenge - self.bohr_x] if self.bohrung else []
def hinweise(h, matrize=None, kastentiefe=300):
    """Was an der Presse zu klaeren ist. Faustwerte, kein Ersatz fuer die Werkzeugtabelle des Betriebs."""
    v, f = (matrize or 8 * h.blech, [])
    if h.hoehe < 0.7 * v + h.blech:
        f.append(f'Schenkel {h.hoehe:g} mm ist für Matrize V{v:g} zu kurz, nötig sind etwa {0.7 * v + h.blech:.0f} mm')
    if h.hoehe > kastentiefe:
        f.append(f'Vier Wände mit {h.hoehe:g} mm: tiefer als die Kastentiefe der Presse ({kastentiefe:g} mm)')
    if h.bohrung and h.hoehe - h.bohr_rand - h.bohrung / 2 < v / 2 + h.radius + h.blech:
        f.append(f'Bohrung liegt im Bereich der Matrize V{v:g} und kann sich verziehen')
    return f
def k_din6935(r, s):
    """K-Faktor aus dem Korrekturbeiwert der DIN 6935 (dort auf s/2 bezogen, deshalb halbiert)."""
    return min(1.0, 0.65 + 0.5 * math.log10(r / s)) / 2
def soll(h: Haube):
    """Zuschnitt von Hand: gerader Boden + 2 Biegungen + 2 gerade Schenkel je Richtung."""
    ab = h.radius + h.blech
    bogen = math.pi / 2 * (h.radius + h.k * h.blech)
    rest = 2 * bogen + 2 * (h.hoehe - ab)
    x, y = (h.laenge - 2 * ab + rest, h.breite - 2 * ab + rest)
    ly = (h.breite - 2 * ab) / 2 + bogen + (h.hoehe - h.bohr_rand - ab)
    loch = sorted(((round(px - h.laenge / 2, 3), round(s * ly, 3)) for px in h.bohrungen_x() for s in (-1, 1)))
    fl = (h.laenge - 2 * ab) * (h.breite - 2 * ab) + rest * (h.laenge - 2 * ab + h.breite - 2 * ab)
    fl += 8 * (h.radius - h.blech / math.sqrt(2)) * (h.hoehe - ab) - 4 * math.pi / 4 * h.bohrung ** 2
    bx, by = ((h.laenge - 2 * ab + bogen) / 2, (h.breite - 2 * ab + bogen) / 2)
    lx, ly2 = (h.laenge / 2 - ab, h.breite / 2 - ab)
    biege = [((v * bx, -ly2), (v * bx, ly2)) for v in (-1, 1)] + [((-lx, v * by), (lx, v * by)) for v in (-1, 1)]
    return {'x': x, 'y': y, 'bogen': bogen, 'loecher': loch, 'flaeche': fl, 'biegelinien': biege}
SAETZE = {'eur_kg': {'Edelstahl 1.4301': 4.5, 'Stahl DC01': 1.6, 'Aluminium AlMg3': 5.0}, 'verschnitt': 1.0, 'laser_eur_h': 120, 'laser_m_min': 6.0, 'einstich_s': 1.0, 'kanten_eur_h': 75, 'biegung_s': 45, 'nacharbeit_min': 2, 'ruesten_eur': 60, 'aufschlag': 0.15}
def kalkuliere(h: Haube, w, stueck, s=SAETZE):
    """Preis je Stueck. verschnitt 1.0 = die volle Rechtecktafel um den Zuschnitt wird bezahlt."""
    tafel = w['zuschnitt_x'] * w['zuschnitt_y'] * h.blech * DICHTE[h.material] / 1000000.0
    kg = w['gewicht_kg'] + (tafel - w['gewicht_kg']) * s['verschnitt']
    p = {'material': kg * s['eur_kg'][h.material], 'laser': (w['schnittlaenge_mm'] / 1000 / s['laser_m_min'] * 60 + w['einstiche'] * s['einstich_s']) / 3600 * s['laser_eur_h'], 'kanten': w['biegungen'] * s['biegung_s'] / 3600 * s['kanten_eur_h'], 'nacharbeit': s['nacharbeit_min'] / 60 * s['kanten_eur_h'], 'ruesten': s['ruesten_eur'] / stueck}
    p['aufschlag'] = sum(p.values()) * s['aufschlag']
    p['stueckpreis'] = round(sum(p.values()), 2)
    p['gesamt'] = p['stueckpreis'] * stueck
    return {k: round(v, 2) for k, v in p.items()}
def lies_dxf(pfad):
    """Liest nur, was in der Datei steht, die an den Laser geht."""
    z = Path(pfad).read_text(encoding='utf-8', errors='replace').splitlines()
    paare = [(int(z[i]), z[i + 1].strip()) for i in range(0, len(z) - 1, 2)]
    ent, akt, drin = ([], None, False)
    for c, v in paare:
        if c == 2 and v == 'ENTITIES':
            drin = True
        elif c == 0:
            if akt:
                ent.append(akt)
            akt = {'typ': v} if drin and v not in ('SECTION', 'ENDSEC', 'EOF') else None
            if v == 'ENDSEC':
                drin = False
        elif akt is not None and c in (8, 10, 20, 11, 21, 40):
            akt[c] = v if c == 8 else float(v)
    return ent
def pruefe_dxf(h: Haube, pfad, tol=0.01):
    """Vergleicht die Datei mit der Handrechnung. Leere Liste = in Ordnung."""
    s, ent, f = (soll(h), lies_dxf(pfad), [])
    kante = [((e[10], e[20]), (e[11], e[21])) for e in ent if e.get(8) == 'OUTLINE' and e['typ'] == 'LINE']
    fremd = [e['typ'] for e in ent if e.get(8) == 'OUTLINE' and e['typ'] != 'LINE']
    if fremd or not kante:
        return ([f"Kontur nicht lesbar: {fremd or 'leer'}"], {})
    offen = kante[1:]
    kette = list(kante[0])
    while offen:
        i = next((i for i, k in enumerate(offen) for p in k if math.dist(p, kette[-1]) < 0.001), None)
        if i is None:
            break
        p, q = offen.pop(i)
        kette.append(q if math.dist(p, kette[-1]) < 0.001 else p)
    if offen or math.dist(kette[0], kette[-1]) > 0.001:
        f.append('Kontur ist nicht geschlossen')
    xs, ys = ([p[0] for p in kette], [p[1] for p in kette])
    x, y = (max(xs) - min(xs), max(ys) - min(ys))
    mx, my = ((max(xs) + min(xs)) / 2, (max(ys) + min(ys)) / 2)
    if abs(x - s['x']) > tol or abs(y - s['y']) > tol:
        f.append(f"Zuschnitt {x:.3f} x {y:.3f}, gerechnet {s['x']:.3f} x {s['y']:.3f}")
    loch = sorted(((round(e[10] - mx, 3), round(e[20] - my, 3), 2 * e[40]) for e in ent if e['typ'] == 'CIRCLE' and e.get(8) == 'CUT'))
    if len(loch) != len(s['loecher']):
        f.append(f"{len(loch)} Bohrungen, erwartet {len(s['loecher'])}")
    elif any((math.dist(a[:2], b) > tol or abs(a[2] - h.bohrung) > tol for a, b in zip(loch, s['loecher']))):
        f.append('Bohrung sitzt falsch')
    bl = [sorted([(e[10] - mx, e[20] - my), (e[11] - mx, e[21] - my)]) for e in ent if e.get(8) == 'BEND_UP' and e['typ'] == 'LINE']
    if len(bl) != 4 or any((e.get(8) == 'BEND_DOWN' for e in ent)):
        f.append('Nicht genau 4 Biegelinien nach oben')
    elif not all((any((math.dist(a[0], b[0]) <= tol and math.dist(a[1], b[1]) <= tol for b in bl)) for a in s['biegelinien'])):
        f.append('Biegelinie sitzt falsch')
    fl = abs(sum((a[0] * b[1] - b[0] * a[1] for a, b in zip(kette, kette[1:])))) / 2 - sum((math.pi * d * d / 4 for *_, d in loch))
    if abs(fl - s['flaeche']) > 8 * (h.radius + h.blech) ** 2:
        f.append(f"Flaeche {fl:.0f} mm2, gerechnet {s['flaeche']:.0f}")
    schnitt = sum((math.dist(a, b) for a, b in kante)) + sum((math.pi * d for *_, d in loch))
    return (f, {'zuschnitt_x': x, 'zuschnitt_y': y, 'flaeche_mm2': fl, 'tafel_kg': x * y * h.blech * DICHTE[h.material] / 1000000.0, 'gewicht_kg': fl * h.blech * DICHTE[h.material] / 1000000.0, 'schnittlaenge_mm': schnitt, 'einstiche': 1 + len(loch), 'biegungen': 4})
'Liest Masse aus einer Anfrage-Mail. Feste Regeln, laeuft lokal, kein Sprachmodell.\nWas nicht dasteht, wird nicht geraten, sondern als offene Frage zurueckgegeben.\nponytail: Regeln fuer uebliche Schreibweisen; Mistral (EU) erst, wenn echte Mails daran scheitern.'
Z = '\\d{1,3}(?:\\.\\d{3})+(?:,\\d+)?|\\d+(?:[.,]\\d+)?'
DURCHGANG = {4: 4.5, 5: 5.5, 6: 6.6, 8: 9.0, 10: 11.0}
FAKTOR = {'mm': 1, 'cm': 10, 'm': 1000}
MATERIAL = [('Edelstahl 1.4301', '1\\.4301|V2A|Edelstahl|Niro'), ('Aluminium AlMg3', 'AlMg3|Aluminium|Alu\\b'), ('Stahl DC01', 'DC01|\\bStahlblech|\\bStahl\\b')]
FREMD = '1\\.4404|1\\.4571|V4A|verzinkt\\w*|S235\\w*|Kupfer|Messing'
def zahl(t):
    return float(t.replace('.', '').replace(',', '.') if re.fullmatch('\\d{1,3}(\\.\\d{3})+(,\\d+)?', t) else t.replace(',', '.'))
ZAHLWORT = 'eine?[nr]?|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|sechzehn|zwanzig'
HEIKEL = 'verdoppel\\w*|halbier\\w*|Nachtrag|zusätzlich|außerdem|innen\\w*|licht\\w*|korrigier\\w*|statt|nicht|sondern|alternativ\\w*|oder|bzw\\.?|wahlweise|ca\\.?|circa|ungefähr|etwa|Ausschnitt\\w*|Aussparung\\w*|Rohr\\w*|Kabel\\w*|Langl\\w*|Senk\\w*|Raster\\w*|Lüftung\\w*|Schlitz\\w*|Kantung\\w*|Umschlag\\w*|Flansch\\w*|Lasche\\w*|Griff\\w*|Deckel\\w*|schräg\\w*|konisch\\w*|\\w*schweiß\\w*|\\w*schweiss\\w*|dicht\\w*|pulver\\w*|lackier\\w*|geschliffen\\w*|gebürstet\\w*|verzink\\w*|Zeichnung\\w*|Skizze\\w*|Anhang|Toleranz\\w*'
BOHR = '\\w*bohr\\w*|L[öo]e?cher\\w*|Loch\\w*'
LAGE = '\\s*(?:mm|cm)?\\s*(?:vom|von|ab|zum|zur|Abstand|Rand|Kante|entfernt)'
def lies(text):
    text = text[:5000]
    w, stellen, offen, annahmen, sperren, lesen = ({}, {}, [], [], [], [])
    ende = re.search('^\\s*(?:Mit\\s+(?:freundlich|best)|(?:Viele|Freundliche|Beste|Schöne|Liebe)\\s+Gr|Gr(?:uß|üße)\\b|MfG\\b|LG\\b)', text, re.I | re.M)
    t = text[:ende.start()] if ende else text
    if ende and re.search('\\bP\\.?\\s?S\\b|Nachtrag|\\d\\s*mm\\b|Stück', text[ende.start():]):
        lesen.append('Nachtrag unter der Unterschrift')
    such = lambda muster: re.search(muster, t, re.I)

    def merke(feld, wert, m, g=0):
        w[feld] = wert
        stellen[feld] = list(m.span(g))
    frei = lambda m, g=0: not any((a < m.end(g) and m.start(g) < b for a, b in stellen.values()))
    wert = lambda m: round(zahl(m[1]) * (10 if re.match('\\s*cm\\b', t[m.end(1):], re.I) else 1), 3)
    faktor = lambda e: FAKTOR[(e or 'mm').lower()]
    E = '\\s*(mm|cm|m\\b)?'
    X = '\\s*[x×*]\\s*'
    kern = f'({Z}){E}{X}({Z}){E}{X}({Z}){E}'
    dreier = '(?<![\\d.,])' + kern
    if (m := such(f'(?<![\\d.,])(\\d{{1,3}}){X}(?={kern})')):
        merke('stueck', int(m[1]), m, 1)
    alle = [m for m in re.compile(dreier, re.I).finditer(t, stellen.get('stueck', [0, 0])[1]) if frei(m)]
    if alle:
        m = alle[0]
        e = [m[6], m[4] or m[6], m[2] or m[4] or m[6]][::-1]
        w3 = '(L(?:änge)?|B(?:reite)?|H(?:öhe)?|T(?:iefe)?)'
        kopf = such(f'\\b{w3}\\s*[x×*/]\\s*{w3}\\s*[x×*/]\\s*{w3}\\b') or such('\\b([LBHT])([LBHT])([LBHT])\\b')
        da = {kopf[i][0].upper() for i in (1, 2, 3)} if kopf else set()
        namen = {'L': 'laenge', 'B': 'breite', 'T': 'breite', 'H': 'hoehe'} if 'L' in da else {'B': 'laenge', 'T': 'breite', 'H': 'hoehe'}
        folge = [namen[kopf[i][0].upper()] for i in (1, 2, 3)] if kopf else ['laenge', 'breite', 'hoehe']
        if len(set(folge)) != 3:
            folge = ['laenge', 'breite', 'hoehe']
            lesen.append(f'Reihenfolge der Maße „{kopf[0]}“')
        for i, k in enumerate(folge):
            merke(k, round(zahl(m[2 * i + 1]) * faktor(e[i]), 3), m, 2 * i + 1)
        if len(alle) > 1:
            sperren.append(['mass', 'Mehrere Teile in einer Mail, bitte einzeln einfügen'])
    elif such('\\bPos\\w*\\.?\\s*2\\b'):
        sperren.append(['mass', 'Mehrere Teile in einer Mail, bitte einzeln einfügen'])
    for k, wort in (('laenge', 'Länge|lang'), ('breite', 'Breite|breit|Tiefe'), ('hoehe', 'Höhe|hoch')):
        if k in w:
            continue
        m = such(f'\\b(?:{wort})\\w*\\s*[:=]?\\s*(?:von\\s*)?({Z}){E}') or such(f'({Z})\\s*(mm|cm|m)\\s*(?:{wort})\\b') or such(f'\\b{k[0]}\\s*[:=]\\s*({Z}){E}')
        if m and frei(m, 1):
            merke(k, round(zahl(m[1]) * faktor(m[2]), 3), m, 1)
        else:
            offen.append({'laenge': 'Länge', 'breite': 'Breite', 'hoehe': 'Höhe'}[k])
    if 'stueck' not in w:
        m = such('(?<![\\d.,])(\\d+)\\s*(?:x\\s*)?(?:Stück|Stk|Stck|St\\.)') or such('(?:Stückzahl|Menge|Anzahl)\\s*[:=]?\\s*(\\d+)') or such('(?<![\\d.,])(\\d{1,4})\\s*(?:[x×]\\s*)?\\w*(?:hauben?|abdeckung(?:en)?)\\b')
        if m and frei(m, 1):
            merke('stueck', int(m[1]), m, 1)
        elif (m := such('\\b(eine?n?)\\s+(?:\\w+\\s+)?\\w*(?:haube|abdeckung)\\b')):
            merke('stueck', 1, m, 1)
        else:
            offen.append('Stückzahl')
    if (m := such(f'(?:Radius|\\bRi?\\b)\\s*[:=]?\\s*({Z})')):
        merke('radius', wert(m), m, 1)
    frage = 'Durchmesser, Anzahl und Lage der Bohrungen'
    if (m := such('(?:ohne|keine)\\s+(?:\\w+\\s+)?(?:Bohrung|Löcher)\\w*')):
        merke('bohrung', 0, m)
    elif such(f'{BOHR}|Ø|\\bM\\s?\\d') or such('Durchmesser'):
        gut = lambda m: not re.search('Ausschnitt|Aussparung|Rohr|Kabel|Raster|Abstand|Rand|Kante|Innen', t[max(0, m.start(1) - 25):m.start(1)], re.I) and (not re.match(LAGE, t[m.end(1):], re.I)) and frei(m, 1)
        treffer = [m for muster in (f'(?:Ø|Durchmesser)\\s*({Z})', f'(?:{BOHR})[^\\d\\n]{{0,20}}?(?<!M)(?<!M )({Z})\\s*[mc]m') for m in re.finditer(muster, t, re.I) if gut(m)]
        s = [m for m in re.finditer('\\bM\\s?(4|5|6|8|10)\\b', t)]
        werte = {wert(m) for m in treffer[:3]} | ({DURCHGANG[int(m[1])] for m in s} if not treffer else set())
        if len(werte) == 1:
            merke('bohrung', werte.pop(), (treffer or s)[0], 1 if treffer else 0)
        else:
            offen.append(frage)
        if such('Gewinde\\w*|Einpress\\w*|Mutter\\w*|Bolzen\\w*'):
            sperren.append(['bohrung', 'Gewinde oder Einpressteile verlangt, das Modell kann nur Durchgangslöcher'])
        m = such(f'(?<![\\d.,])(\\d{{1,2}}|{ZAHLWORT})\\s*(?:[x×*]|Stück|Stk\\.?)?\\s*(?:\\w+\\s+)?(?:{BOHR}|M\\s?\\d+\\b|Ø)')
        if m and frei(m, 1):
            stellen['anzahl'] = list(m.span(1))
            zahlwoerter = {'vier': 4, 'zwei': 2, 'ein': 1, 'eine': 1, 'einen': 1, 'einer': 1, 'drei': 3}
            n = int(m[1]) if m[1].isdigit() else zahlwoerter.get(m[1].lower(), 99)
            if such('(?:je|pro|auf|an)\\s+(?:jeder?\\s+|beiden?\\s+)?(?:Längs|Lang)\\w*') and such('\\b(?:je|pro|jeder?|jeweils)\\b'):
                n *= 2
            elif such('\\b(?:je|pro|jeder?)\\s+(?:\\w*seite|Wand|Ecke)|\\bjeweils\\b|\\bje\\s+\\d+\\s*Bohr'):
                n = 99
            if n != 4:
                sperren.append(['bohrung', f'{(n if n < 99 else m[1])} Bohrungen verlangt' + (' (je Seite)' if n == 99 and m[1].isdigit() else '') + ', das Modell kann nur 4, je 2 auf den Längsseiten'])
    else:
        w['bohrung'] = 0
    if (m := such('\\w*schwei(?:ß|ss)\\w*')):
        sperren.append(['mass', f'„{m[0]}“ verlangt, das Modell hat offene Ecken'])
    if (m := such(FREMD)):
        sperren.append(['material', f'{m[0]} verlangt, dieses Material ist nicht hinterlegt'])
    else:
        da = [(name, m) for name, muster in MATERIAL if (m := such(muster))]
        if not da or len(da) > 1:
            offen.append('Material' if not da else 'Material: ' + ' oder '.join((m[0] for _, m in da)))
        if len(da) == 1:
            merke('material', *da[0])
            if da[0][1][0].lower() not in ('1.4301', 'v2a', 'almg3', 'dc01'):
                annahmen.append(f'{da[0][1][0]} ist {da[0][0].split()[-1]}')
    for muster in (f'(?:Blechstärke|Blechdicke|Materialstärke|Stärke|Dicke|\\b[ts]\\s*=)\\s*[:=]?\\s*({Z})', f'({Z})\\s*mm\\s*(?:stark|dick|\\w*Blech|Edelstahl|Stahl|Alu|V2A)', f'(?:Edelstahl|V2A|1\\.4301|Stahlblech|DC01|Alu\\w*|AlMg3|Blech)\\s*,?\\s*({Z})\\s*mm'):
        if (m := such(muster)) and frei(m, 1):
            merke('blech', wert(m), m, 1)
            break
    else:
        klein = [m for m in re.finditer(f'(?<![\\d.,])({Z})\\s*mm', t) if frei(m, 1) and zahl(m[1]) <= 6]
        if len(klein) == 1:
            merke('blech', zahl(klein[0][1]), klein[0], 1)
        else:
            offen.append('Blechstärke')
    belegt = list(stellen.values()) + [list(m.span()) for _, muster in MATERIAL for m in re.finditer(muster, t, re.I)] + [list(m.span()) for m in re.finditer(FREMD, t, re.I)]
    belegt += [list(m.span()) for m in re.finditer('\\bKW\\s*\\d{1,2}\\b|\\b\\d{1,2}\\.\\s?\\d{1,2}\\.(?:\\s?\\d{2,4})?(?!\\s*[mc]m)', t, re.I)]
    rest = [m[0].strip() for m in re.finditer(f'(?:\\b[A-Za-zÄÖÜäöü]{{1,12}}\\.?\\s?)?(?<![\\d.,])\\d[\\d.,/]*\\s*(?:mm|cm|m\\b|°|%|x\\b)?', t) if not any((a < m.end() and m.start() < b for a, b in belegt))]
    if rest:
        lesen.append('Nicht verwendete Angaben: ' + ', '.join(dict.fromkeys(rest)))
    if (worte := list(dict.fromkeys((m[0] for m in re.finditer(f'\\b(?:{HEIKEL})(?!\\w)', t, re.I))))):
        lesen.append('Kann ein Maß oder das Teil ändern: ' + ', '.join(worte))
    return {'werte': w, 'stellen': stellen, 'offen': offen, 'annahmen': annahmen, 'sperren': sperren, 'lesen': lesen}
# Laeuft im Browser (Pyodide). haube.py und anfrage.py werden davor gesetzt, siehe bau_web.py.
def dxf_text(h):
    """Zuschnitt als DXF, gleiche Geometrie wie der CAD-Export (Test: bau_web.py)."""
    s = soll(h); ab, t = h.radius + h.blech, h.blech
    e, g, ax, ay = s["bogen"] - ab, -t * (1 + math.sqrt(.5)), (s["x"] - h.laenge) / 2, (s["y"] - h.breite) / 2
    ecke = [(ax, g), (e, g), (e, -ab), (-ab, -ab), (-ab, e), (g, e), (g, ay)]; mx, my = h.laenge / 2, h.breite / 2; kontur = []
    for sx, sy in ((1, 1), (-1, 1), (-1, -1), (1, -1)):
        p = [(mx + sx * (mx + x), my + sy * (my + y)) for x, y in ecke]; kontur += p if sx * sy > 0 else p[::-1]
    z = ["0", "SECTION", "2", "HEADER", "9", "$ACADVER", "1", "AC1009", "9", "$INSUNITS", "70", "4", "0", "ENDSEC", "0", "SECTION", "2", "TABLES", "0", "TABLE", "2", "LAYER", "70", "3"]
    for name, farbe in (("OUTLINE", 7), ("CUT", 4), ("BEND_UP", 1)): z += ["0", "LAYER", "2", name, "70", "0", "62", str(farbe), "6", "CONTINUOUS"]
    z += ["0", "ENDTAB", "0", "ENDSEC", "0", "SECTION", "2", "ENTITIES"]
    linie = lambda ebene, a, b: ["0", "LINE", "8", ebene, "10", f"{a[0]:.7f}", "20", f"{a[1]:.7f}", "30", "0.0", "11", f"{b[0]:.7f}", "21", f"{b[1]:.7f}", "31", "0.0"]
    for a, b in zip(kontur, kontur[1:] + kontur[:1]): z += linie("OUTLINE", a, b)
    for a, b in s["biegelinien"]: z += linie("BEND_UP", (mx + a[0], my + a[1]), (mx + b[0], my + b[1]))
    for x, y in s["loecher"]: z += ["0", "CIRCLE", "8", "CUT", "10", f"{mx + x:.7f}", "20", f"{my + y:.7f}", "30", "0.0", "40", f"{h.bohrung / 2:.7f}"]
    return "\n".join(z + ["0", "ENDSEC", "0", "EOF", ""])


def schluessel(h, tol): return json.dumps([{k: round(v, 4) if isinstance(v, float) or isinstance(v, int) else v for k, v in asdict(h).items()}, tol], sort_keys=True).replace(".0,", ",").replace(".0}", "}")


def haube_aus(d):
    z = lambda k, sonst=None: sonst if d.get(k) in (None, "") else float(d[k])
    try: return Haube(z("laenge"), z("breite"), z("hoehe"), z("blech"), z("radius", z("blech")), str(d.get("material")), z("bohrung", 0), z("bohr_rand", 15), z("k"), z("bohr_x"))
    except TypeError: raise ValueError("Es fehlen noch Maße") from None


def bauen(d):
    h = haube_aus(d); v, tief = float(d.get("matrize") or 8 * h.blech), float(d.get("kastentiefe") or 300)
    if not (0 < v < 500 and 0 < tief < 5000): raise ValueError("Werte der Abkantpresse prüfen")
    dxf = dxf_text(h); Path("zuschnitt.dxf").write_text(dxf, encoding="utf-8")
    fehler, w = pruefe_dxf(h, "zuschnitt.dxf")
    if fehler: raise ValueError("Kontrollrechnung: " + "; ".join(fehler))
    e = lies_dxf("zuschnitt.dxf")
    return dict(schluessel=schluessel(h, str(d.get("toleranz"))), hinweise=hinweise(h, v, tief), haube=asdict(h), werte=w, dxf=dxf,
                linien=[[x[8], x[10], x[20], x[11], x[21]] for x in e if x["typ"] == "LINE"], kreise=[[x[10], x[20], x[40]] for x in e if x["typ"] == "CIRCLE"])


def preis(d):
    h = haube_aus(d.get("haube") or {}); n = int(d.get("stueck") or 0)
    if not 1 <= n <= 10000: raise ValueError("Stückzahl zwischen 1 und 10000")
    s = json.loads(json.dumps(SAETZE)); w = d.get("werte") or {}
    for k, v in (d.get("saetze") or {}).items():
        v = float(v)
        if not math.isfinite(v) or v < 0 or (k == "laser_m_min" and v == 0): raise ValueError("Ein Satz ist keine gültige Zahl")
        if k == "eur_kg": s["eur_kg"][h.material] = v
        elif k in s: s[k] = v
    return kalkuliere(h, w, n, s)


def ruf(pfad, text):
    try: return json.dumps({"/api/saetze": lambda d: SAETZE, "/api/lesen": lambda d: lies(str(d.get("text", ""))), "/api/bauen": bauen, "/api/preis": preis}[pfad](json.loads(text or "{}")))
    except ValueError as e: return json.dumps({"fehler": str(e)})
