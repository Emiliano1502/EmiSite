"""Convierte un MIDI en MP3 para la musica de EMI'S WORLD.

Los navegadores ya no tocan MIDI, asi que este script lo sintetiza con
timbres sencillos (cuerdas, pulsadas, piano, bajo, campanas y bateria)
y lo pasa a MP3 con lame. No necesita nada mas que Python 3 y lame.

    python3 herramientas/midi_a_mp3.py archivo/musica/cancion.mid archivo/musica/cancion.mp3
"""
import math, random, struct, subprocess, sys, tempfile, wave
from array import array

def vlq(d, i):
    v = 0
    while True:
        b = d[i]; i += 1
        v = (v << 7) | (b & 0x7F)
        if not b & 0x80:
            return v, i

def leer(ruta):
    d = open(ruta, 'rb').read()
    assert d[:4] == b'MThd'
    fmt, ntrk, div = struct.unpack('>HHH', d[8:14])
    i = 8 + struct.unpack('>I', d[4:8])[0]
    eventos = []   # (tick, orden, tipo, datos)
    for t in range(ntrk):
        assert d[i:i+4] == b'MTrk', d[i:i+4]
        largo = struct.unpack('>I', d[i+4:i+8])[0]
        j, fin = i + 8, i + 8 + largo
        tick, estado = 0, 0
        while j < fin:
            dt, j = vlq(d, j); tick += dt
            b = d[j]
            if b == 0xFF:
                tipo = d[j+1]; n, j = vlq(d, j+2)
                if tipo == 0x51:
                    eventos.append((tick, 0, 'tempo', int.from_bytes(d[j:j+3], 'big')))
                j += n
            elif b in (0xF0, 0xF7):
                n, j = vlq(d, j+1); j += n
            else:
                if b & 0x80:
                    estado = b; j += 1
                cmd, ch = estado & 0xF0, estado & 0x0F
                if cmd in (0xC0, 0xD0):
                    a = d[j]; j += 1
                    if cmd == 0xC0: eventos.append((tick, 1, 'prog', (ch, a)))
                else:
                    a, v = d[j], d[j+1]; j += 2
                    if cmd == 0x90 and v > 0: eventos.append((tick, 3, 'on', (ch, a, v)))
                    elif cmd in (0x80, 0x90): eventos.append((tick, 2, 'off', (ch, a)))
                    elif cmd == 0xB0: eventos.append((tick, 1, 'cc', (ch, a, v)))
                    elif cmd == 0xE0: eventos.append((tick, 1, 'bend', (ch, (v << 7 | a) - 8192)))
        i = fin
    eventos.sort(key=lambda e: (e[0], e[1]))
    # ticks -> segundos y notas con duracion
    notas, abiertas, progs = [], {}, {}
    vol = {}
    seg, ult, tempo = 0.0, 0, 500000
    for tick, _, tipo, x in eventos:
        seg += (tick - ult) * tempo / 1e6 / div; ult = tick
        if tipo == 'tempo': tempo = x
        elif tipo == 'prog': progs[x[0]] = x[1]
        elif tipo == 'cc' and x[1] == 7: vol[x[0]] = x[2]
        elif tipo == 'on':
            ch, n, v = x
            if (ch, n) in abiertas:
                ini, vv, p, vo = abiertas.pop((ch, n)); notas.append((ini, seg, ch, n, vv, p, vo))
            abiertas[(ch, n)] = (seg, v, progs.get(ch, 0), vol.get(ch, 100))
        elif tipo == 'off' and (ch_n := x) in abiertas:
            ini, vv, p, vo = abiertas.pop(ch_n); notas.append((ini, seg, x[0], x[1], vv, p, vo))
    return notas, seg

SR = 24000
TAB = 2048

def tabla(armonicos):
    t = [sum(a * math.sin(2 * math.pi * k * i / TAB) for k, a in armonicos) for i in range(TAB)]
    m = max(abs(x) for x in t)
    return [x / m for x in t]

# (tabla, ataque, decaimiento: None = sostenido, liberacion, ganancia)
CUERDAS = (tabla([(1, 1), (2, .5), (3, .33), (4, .25), (5, .2), (6, .12)]), .06, None, .25, .55)
PULSADA = (tabla([(1, 1), (2, .6), (3, .3), (4, .2), (5, .1)]), .004, .7, .08, .75)
PIANO   = (tabla([(1, 1), (2, .45), (3, .25), (4, .12)]), .003, 1.1, .1, .7)
BAJO    = (tabla([(1, 1), (2, .35), (3, .1)]), .006, .9, .06, .9)
CAMPANA = (tabla([(1, 1), (2, .3), (4, .15)]), .002, 1.8, .3, .45)

def timbre(prog):
    if 40 <= prog <= 55: return CUERDAS
    if 32 <= prog <= 39: return BAJO
    if 8 <= prog <= 15: return CAMPANA
    if 24 <= prog <= 31 or prog == 46: return PULSADA
    return PIANO

def bateria(buf, ini, nota, vel):
    random.seed(nota * 7919 + int(ini * 1000))
    i0 = int(ini * SR)
    g = (vel / 127) * .5
    if nota in (35, 36):                       # bombo
        n, fase = int(.25 * SR), 0.0
        for i in range(n):
            t = i / SR
            fase += 2 * math.pi * (50 + 90 * math.exp(-t * 30)) / SR
            if i0 + i < len(buf): buf[i0 + i] += g * 1.4 * math.sin(fase) * math.exp(-t * 14)
        return
    if nota in (42, 44, 46, 49, 51, 57): largo, caida, brillo = (.5 if nota in (49, 57) else .07), (5 if nota in (49, 57) else 45), 1
    else: largo, caida, brillo = .18, 20, 0           # caja y demas
    prev = 0.0
    for i in range(int(largo * SR)):
        r = random.uniform(-1, 1)
        x = (r - prev) if brillo else (r + prev) * .5   # agudo o grave
        prev = r
        if i0 + i < len(buf): buf[i0 + i] += g * (.12 if brillo else .35) * x * math.exp(-i / SR * caida)

def render(ruta_mid, ruta_wav):
    notas, dur = leer(ruta_mid)
    buf = array('f', [0.0]) * int((dur + 2.5) * SR)
    for ini, fin, ch, nota, vel, prog, vol in notas:
        if ch == 9:
            bateria(buf, ini, nota, vel); continue
        tab, at, dec, rel, gan = timbre(prog)
        f = 440 * 2 ** ((nota - 69) / 12)
        paso = f * TAB / SR
        largo = fin - ini
        total = largo + rel if dec is None else min(largo + rel, dec * 4)
        n = int(total * SR)
        g = gan * (vel / 127) ** 1.5 * (vol / 127) * .22
        i0, fase = int(ini * SR), 0.0
        for i in range(min(n, len(buf) - i0)):
            t = i / SR
            e = t / at if t < at else 1.0
            if dec is not None: e *= math.exp(-(t - at) / dec * 1.6) if t > at else 1
            if t > largo: e *= max(0.0, 1 - (t - largo) / rel)
            buf[i0 + i] += g * e * tab[int(fase) & (TAB - 1)]
            fase += paso
    pico = sorted(abs(x) for x in buf[::7])[-int(len(buf) / 7 * .001)]
    print('duracion %.1f s, pico %.2f' % (dur, pico))
    k = 1.0 / pico
    with wave.open(ruta_wav, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(array('h', (int(math.tanh(x * k) * 32000) for x in buf)).tobytes())

if __name__ == '__main__':
    with tempfile.NamedTemporaryFile(suffix='.wav') as tmp:
        render(sys.argv[1], tmp.name)
        subprocess.run(['lame', '--quiet', '-m', 'm', '-b', '96', tmp.name, sys.argv[2]], check=True)
