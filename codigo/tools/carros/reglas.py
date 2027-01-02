"""Rules that turn each downloaded model into a drivable car.

Every rule is (pattern on "object|material", kind, colour). The first match
wins. Kinds: x drops the piece, pintura takes the finish, vidrio is window
glass, lente a clear lamp lens, faro a lamp with no reflector behind it, stop and direccional are lit lenses, llanta
and rin turn with the wheel, cromo, negro and interior are fixed. A colour of
None keeps the model's own, 'T' keeps its texture. Pieces that match `whole` are never thinned,
and those in `own` stay apart, on their own pivot, so that the game can move them.
"""
D = (30, 30, 32)
RED = (150, 10, 16)
AMBER = (214, 104, 14)
CHROME = (200, 202, 206)
STEEL = (176, 179, 184)

WHOLE = '^(moldura|bocel|zocalo|canal|labio|repetidor|emblema|rombo|letrero|forro|cielo|puerta|consola|antena|guardabarro|palanca|visera|tablero|vidrio porton|parabrisas|panoramico|spoiler|defensa|detalle|desempanador|tapa|rueda.rin|(frente|porton|cola).(cromo|negro|stop|direccional|reversa))'
OURS = [('pintura', 'pintura', 0), ('vidrio$', 'vidrio', 0), ('lente', 'lente', None), ('faro', 'faro', (214, 218, 222)),
        ('stop', 'stop', RED), ('direccional', 'direccional', AMBER), ('reversa', 'cromo', (226, 226, 222)),
        (r'\|espejo', 'espejo', 0), ('llanta', 'llanta', D), (r'\|rin', 'rin', (178, 181, 185)), (r'rueda\|cromo', 'rin', CHROME),
        ('rueda', 'rin', (44, 42, 42)), (r'\|cromo', 'cromo', CHROME), ('freno|escape', 'negro', (70, 68, 66)),
        ('grafito', 'negro', (62, 64, 68)), ('negro|chasis', 'negro', (26, 26, 28)), ('hueco|pantalla', 'negro', (9, 9, 10)), ('felpa', 'interior', (178, 24, 32)),
        ('puntos', 'interior', (244, 242, 236))]

# The Sentra B13 in its two bodies. Its two turbo gauges get their faces from the game.
# The grey of the coupé's cabin has a warmer, lighter tone than the saloon's.
PENIX = [('bandera_amarilla', 'negro', (250, 208, 30)), ('bandera_azul', 'negro', (28, 56, 142)), ('bandera_roja', 'negro', (200, 24, 36)),
         ('manometro.aro', 'interior', (186, 187, 190)), ('manometro.cobre', 'interior', (172, 92, 46)), ('dash', 'interior', (92, 86, 84)), ('panel', 'interior', (102, 96, 94)),
         ('tela', 'interior', (112, 104, 105)), ('vinilo', 'interior', (84, 78, 77)), ('timon', 'interior', (56, 54, 55))]


def sentra(length, drop=0, first=()):
    return dict(length=length, turn=False, budget=150000, paint=48000, whole=WHOLE + r'|^(bumper|capo|baul|hella|rueda.rpf|faldon delantero|manometro|parabrisas|vidrio porton|persiana|frente|luz esquina|porton\|(negro|stop|adorno))', wipers='^escobilla', own=[
    dict(part='volante', of='^volante', at=(-.350, .828 - drop, -.350), tilt=-.42),
    dict(part='retrovisor', of=r'^retrovisor\|(negro|espejo)', at=(0, 0, 0))], rules=[
    ('^relojes', 'x', 0), *first, ('negro_claro', 'negro', (60, 61, 64)), ('adorno_oscuro', 'lustre', (98, 11, 16)), ('polarizado', 'polarizado', (10, 12, 14)),
    ('cubierta', 'negro', (236, 236, 233)), ('rpf_aro', 'rin', (158, 150, 134)), ('rpf', 'rin', (92, 84, 74)), ('rueda.freno', 'rin', (112, 104, 90)),
    ('^(consola|tablero|visera|columna).direccional', 'interior', (222, 118, 30)), ('^(consola|silla|detalle).*stop', 'interior', (150, 14, 18)),
    ('^reflector.ambar', 'lustre', (190, 88, 18)), ('^reflector.adorno_rojo', 'lustre', (150, 16, 20)),
    (r'^rueda\|cromo', 'rin', CHROME), ('tapacubos', 'rin', (172, 174, 176)), (r'rueda\|rin', 'rin', (20, 20, 22)), ('rueda.(hueco|chasis|negro)', 'rin', (20, 20, 21)),
    ('plastico', 'negro', (40, 42, 45)), *OURS, ('dash', 'interior', (45, 47, 50)), ('timon', 'interior', (62, 64, 67)), ('panel', 'interior', (60, 64, 71)),
    ('gris', 'interior', (104, 108, 112)), ('tela', 'interior', (92, 96, 106)), ('vinilo', 'interior', (52, 49, 50)), ('alfombra', 'interior', (44, 44, 47)),
    ('blanco', 'interior', (238, 238, 234)), ('lamina', 'interior', (70, 92, 84)), ('techo_int', 'interior', (176, 172, 162)), ('', 'negro', (30, 30, 32))])


CARS = {
    'logan': dict(length=4.247, turn=True, wipers='Dvorniki', steering=dict(at=(-.395, .994, -.478), tilt=-.379, r=.19, span=(-.07, .05)), skip='Antana', budget=0, rules=[
        ('Nomer|Ramka', 'x', 0), ('Rezina', 'llanta', 'T'), ('Disk|Bolt', 'rin', 'T'), ('Fara_1', 'lente', None),
        ('Fara_2|Fara_lamp', 'cromo', 'T'), ('Povorotnik', 'direccional', AMBER), ('Fonar', 'stop', 'T'),
        ('Lable', 'cromo', CHROME), ('Glass_low', 'vidrio', 0),
        # The body sheet holds paint and trim. The pixels say which is which.
        ('Kuzov1', 'negro', 'P'), ('', 'interior', 'T')]),
    'spark': dict(length=3.495, turn=True, skip='Object_121', wipers=r'Object_27[68]\|', budget=0, rules=[
        (r'Object_(121|40|42|56|58|160|166)\|', 'x', 0), (r'material_10', 'llanta', 'T'), ('material_14', 'vidrio', 0),
        (r'Object_(28|293)\|', 'rin', (182, 184, 188)), (r'B.002|\|material$', 'rin', (70, 70, 72)),
        ('material_4$', 'lente', None), ('material_3$', 'direccional', AMBER), ('material_13', 'stop', 'T'),
        ('material_(9|11)$', 'stop', RED), ('material_1$', 'pintura', 0), ('material_5$', 'cromo', CHROME),
        ('material_25', 'cromo', CHROME), (r'Object_144\|', 'pintura', 0),
        ('material_(16|21|23|24)$|SR', 'interior', 'T'), ('material_6', 'negro', (24, 24, 26)),
        ('SB|BB', 'interior', (52, 53, 57)), ('', 'interior', (30, 30, 33))]),
    'aveo': dict(length=3.88, turn=False, budget=48000, paint=50000, wipers='gum1[2-7]_', rules=[
        # The game draws the grille itself, in place of gum0, gum1 and chrome10: aveoGrille.js.
        (r'^gum[01]_|^chrome(9|1[0789])_|^int2?_int', 'x', 0), ('tyre', 'llanta', D), ('silver|Cylinder1', 'rin', (188, 190, 193)), (r'\|body', 'pintura', 0),
        ('d_glass', 'vidrio', 0), ('orange', 'direccional', AMBER), ('red_l|r_glass', 'stop', RED),
        (r'\|glass', 'lente', None), ('chrome1[23]_', 'espejo', 0), ('chrome', 'cromo', CHROME),
        ('black', 'negro', (12, 12, 13)),
        # The game finds the front seats and the bench by these tones: aveoCabin.js.
        ('^int[13]_', 'interior', (76, 76, 80)), ('^int4_', 'interior', (72, 72, 76)), ('material_5', 'interior', (74, 74, 78)), ('', 'negro', (26, 26, 28))]),
    # From the four-door model that monza_sedan.py writes.
    'monza': dict(length=4.366, turn=False, wheel=(1, 1), budget=46000, paint=42000, whole='^Sedan', rules=[
        ('azul', 'negro', (22, 58, 150)), ('reversa', 'cromo', (226, 226, 222)), ('union', 'negro', (74, 8, 12)), ('rejilla', 'negro', (36, 37, 40)),
        ('Cubo.00[12]_0', 'x', 0), (r'Plano.0(00_0|09_1|10_1)\|borrachas', 'llanta', D),
        (r'Plano.0(05|09|10)_0\|metal', 'rin', (172, 174, 178)), ('Cubo_', 'negro', (24, 24, 26)),
        ('base', 'pintura', 0), ('vidros', 'vidrio', 0), ('farol', 'faro', (226, 230, 234)), ('Materiais', 'stop', RED),
        ('orange', 'direccional', AMBER), ('metal', 'cromo', CHROME), ('claro', 'negro', (56, 58, 63)),
        ('', 'negro', (24, 24, 26))]),
    # From picanto_taxi.py, which names each material by its kind.
    'picanto': dict(length=3.595, turn=False, budget=1, error=.0004, whole='pintura', wipers='limpia', rules=[
        ('pintura', 'pintura', 0), ('vidrio', 'vidrio', 0), ('lente', 'lente', None), ('espejo', 'espejo', 0),
        ('faro', 'faro', (226, 230, 234)), ('stop', 'stop', RED), ('llanta', 'llanta', D), (r'\|rin', 'rin', (150, 153, 157)),
        ('tuerca', 'rin', (92, 94, 97)), ('tambor', 'rin', (52, 50, 50)), ('cromo', 'cromo', CHROME),
        ('polarizado', 'polarizado', (10, 12, 14)),
        ('forro', 'interior', (168, 166, 158)), ('alfombra', 'interior', (28, 28, 30)), ('interior', 'interior', (40, 41, 44)),
        ('', 'negro', (22, 22, 24))]),
    'picantogt': dict(length=3.595, turn=False, budget=1, error=.0004, whole='pintura', wipers='limpia', rules=[
        # With --gtline: red trim, and two-tone alloys over a disc.
        ('vivo', 'lustre', (168, 14, 22)), ('disco', 'rin', (120, 121, 123)), ('rueda', 'rin', (20, 20, 22)),
        ('pintura', 'pintura', 0), ('vidrio', 'vidrio', 0), ('lente', 'lente', None), ('espejo', 'espejo', 0),
        ('faro', 'faro', (226, 230, 234)), ('stop', 'stop', RED), ('llanta', 'llanta', D), (r'\|rin', 'rin', (188, 190, 193)),
        ('tuerca', 'rin', (92, 94, 97)), ('tambor', 'rin', (52, 50, 50)), ('cromo', 'cromo', CHROME),
        ('polarizado', 'polarizado', (10, 12, 14)),
        ('forro', 'interior', (168, 166, 158)), ('alfombra', 'interior', (28, 28, 30)), ('interior', 'interior', (40, 41, 44)),
        ('', 'negro', (22, 22, 24))]),
    # From march.py. It keeps the drawings of the source: dials, buttons, lamps.
    'march': dict(length=3.780, turn=False, budget=1, error=.0004, whole=r'\|primary', own=[
        dict(part='volante', of='^volante', at=(-.3202, .9259, -.3715), tilt=-.5287),
        dict(part='palanca', of='^palanca', at=(0, .470, -.340)),
        dict(part='retrovisor', of='^retrovisor', at=(0, 0, 0))], rules=[
        ('^wheel.*wheel.2$', 'llanta', 'T'), ('^wheel', 'rin', 'T'),
        # Lamps: clear lenses, reflectors behind them, and the printed tail lamp.
        (r'^(wing_.f_ok.002|bump_front_ok.001)_glass', 'lente', None), (r'\|glass(.001)?$', 'vidrio', 0),
        (r'^(wing.*(glass.002|cleber.4)|boot.*rear_light)$', 'stop', 'T'), (r'cleber.4$', 'direccional', AMBER), (r'_light$', 'cromo', 'T'),
        (r'Interior.4$', 'espejo', 0), (r'\|primary', 'pintura', 0),
        (r'\|(Interior|interior)|^(Interior|K13|volante|palanca|retrovisor|door.*Motor)', 'interior', 'T'),
        (r'cleber.[125]$', 'negro', 'T'), ('', 'negro', (24, 24, 26))]),
    # From npr.py, which names each material by its kind. The eyes sit over the front axle.
    'npr': dict(length=7.6124, turn=False, budget=1, error=.0002, eyes=(0, .92, -2.5), rules=[
        ('pintura', 'pintura', 0), ('vidrio', 'vidrio', 0), ('espejo', 'espejo', 0), ('faro', 'faro', (214, 218, 222)),
        ('direccional', 'direccional', AMBER), ('llanta', 'llanta', D), (r'\|rin', 'rin', (196, 198, 200)),
        ('planchon', 'techo', (226, 164, 12)), ('lamina', 'negro', (118, 121, 124)), ('piso', 'negro', (40, 41, 43)),
        ('gris', 'negro', (70, 72, 75)), ('chasis', 'negro', (24, 24, 26)), ('', 'negro', (18, 18, 20))]),
    'fj40': dict(length=3.95, turn=True, steering=dict(at=(-.417, 1.392, .071), tilt=-.768, r=.19, span=(-.07, .05)), budget=56000, paint=40000, # Between the bonnet and the frame of the windscreen.
        wiperBox=((-.7, 1.41, -.36), (.7, 1.75, -.262)), letters=('FRONGRILL|Color_002_1', .30), rules=[
        (r'Object_12\||Blue_2|\|material|Color_(D01|D03|I06|B01)$', 'x', 0), ('Relogio', 'x', 0),
        ('BODYPAINT', 'pintura', 0), ('ROOFPAINT', 'techo', (236, 235, 230)),
        ('FRONGRILL', 'techo', (232, 232, 228)), ('A01_2', 'stop', RED), ('C01_1|B01_1', 'direccional', AMBER),
        ('Gray_2', 'lente', None), ('metal1', 'cromo', CHROME), ('Glass_Gray', 'vidrio', 0), ('TIRES', 'llanta', D),
        ('WHEELS|M_3XE_COV', 'rin', (222, 222, 220)), ('Metal_Silver', 'cromo', (205, 206, 208)),
        ('Color_000', 'interior', (200, 200, 200)), ('Color_002_1', 'negro', (52, 52, 54)),
        ('Color_00[89]', 'negro', (34, 34, 36)), ('', 'interior', (64, 64, 68))]),
    'fiat147': dict(length=3.63, turn=False, wipers=r'Object_45\|', budget=48000, paint=40000, rules=[
        (r'green|Object_(10|9|67)\|', 'x', 0), ('tyres', 'llanta', D), (r'Object_(34|83)\|', 'rin', STEEL),
        (r'\|Body', 'pintura', 0), ('Glass', 'vidrio', 0), (r'\|material$', 'stop', RED),
        (r'Object_17\|', 'cromo', (215, 212, 205)), ('white', 'faro', (230, 233, 236)), ('orange', 'direccional', AMBER),
        (r'Object_24\|', 'negro', (40, 40, 42)), ('int_teto', 'interior', (178, 160, 132)),
        ('Silver', 'cromo', (176, 178, 182)), ('Masck|borda|material_0', 'negro', (26, 26, 28)),
        ('', 'interior', (30, 30, 33))]),
    # These two are our own, from modelar/. Each keeps its own steering wheel,
    # and the game draws the dials and the needles.
    'r18': dict(length=4.411, turn=False, budget=80000, paint=36000, whole=WHOLE, wipers='^escobilla', own=[
        dict(part='volante', of='^volante', at=(-.37, .855, -.294), tilt=-.44), dict(part='dados', of='^dados', at='top'),
        dict(part='retrovisor', of=r'^retrovisor\|(negro|espejo)', at=(0, 0, 0))], rules=[
        ('^relojes', 'x', 0), *OURS, ('habano_claro', 'interior', (214, 188, 150)), ('habano', 'interior', (196, 164, 122)),
        ('tela', 'interior', (188, 142, 92)), ('costura', 'interior', (140, 98, 58)), ('alfombra', 'interior', (84, 58, 38)),
        ('techo_int', 'interior', (222, 212, 192)), ('', 'negro', (30, 30, 32))]),
    'leone': dict(length=4.279, turn=False, budget=82000, paint=36000, whole=WHOLE, wipers='^escobilla', own=[
        dict(part='volante', of='^volante', at=(-.355, .835, -.2825), tilt=-.42),
        dict(part='retrovisor', of=r'^retrovisor\|(negro|espejo)', at=(0, 0, 0))], rules=[
        ('^relojes', 'x', 0), (r'rueda\|rin', 'techo', (232, 231, 224)), *OURS,
        ('plastico_claro', 'interior', (58, 66, 84)), ('plastico', 'interior', (46, 54, 74)), ('tela_clara', 'interior', (108, 120, 142)),
        ('tela', 'interior', (64, 76, 100)), ('alfombra', 'interior', (30, 34, 46)), ('techo_int', 'interior', (206, 208, 208)),
        ('azul', 'negro', (24, 44, 110)), ('', 'negro', (30, 30, 32))]),
    # Drawn by tools/carros/modelar/sprint.py.
    'sprint': dict(length=3.745, turn=False, budget=122000, paint=42000, whole=WHOLE + r'|^(bumper|capo|parabrisas|vidrio porton|persiana|frente\|(negro|hueco))', wipers='^escobilla', own=[
        dict(part='volante', of='^volante', at=(-.33, .80, -.36), tilt=-.42),
        dict(part='retrovisor', of=r'^retrovisor\|(negro|espejo)', at=(0, 0, 0))], rules=[
        ('^relojes', 'x', 0), ('negro_claro', 'negro', (60, 61, 64)), *OURS, ('gris_oscuro', 'interior', (64, 67, 71)), ('gris_claro', 'interior', (134, 137, 139)),
        ('gris', 'interior', (104, 108, 112)), ('tela', 'interior', (118, 120, 128)), ('vinilo', 'interior', (70, 72, 76)), ('alfombra', 'interior', (40, 40, 43)),
        ('lamina', 'interior', (70, 92, 84)), ('techo_int', 'interior', (176, 172, 162)), ('', 'negro', (30, 30, 32))]),
    # Drawn by tools/carros/modelar/sentra.py, which gives the saloon and, with --coupe, the coupé.
    'sentra': sentra(4.313),
    'sentracoupe': sentra(4.325, .004, PENIX),
    # Drawn by tools/carros/modelar/mazda323.py.
    'mazda323': dict(length=3.950, turn=False, budget=134000, paint=46000, whole=WHOLE + r'|^(bumper|capo|parabrisas|vidrio porton|persiana|frente|luz esquina|porton\|(negro|stop|adorno|ahumado|ambar))', wipers='^escobilla', own=[
        dict(part='volante', of='^volante', at=(-.350, .822, -.335), tilt=-.42),
        dict(part='retrovisor', of=r'^retrovisor\|(negro|espejo)', at=(0, 0, 0))], rules=[
        ('^relojes', 'x', 0), ('negro_claro', 'negro', (60, 61, 64)), ('adorno_rojo', 'lustre', (150, 16, 20)), ('adorno_oscuro', 'lustre', (86, 12, 18)), ('adorno_naranja', 'lustre', (138, 46, 18)), ('ahumado', 'lustre', (56, 40, 42)), ('ambar', 'lustre', (104, 42, 20)), ('^consola.azul', 'interior', (40, 70, 150)),
        ('^(consola|tablero|visera|columna).direccional', 'interior', (222, 118, 30)), ('^(consola|silla|detalle).*stop', 'interior', (150, 14, 18)),
        (r'rueda\|rin', 'rin', (190, 189, 184)), *OURS, ('dash', 'interior', (45, 47, 50)), ('timon', 'interior', (96, 98, 100)), ('panel', 'interior', (60, 64, 71)),
        ('gris', 'interior', (104, 108, 112)), ('tela', 'interior', (88, 90, 94)), ('vinilo', 'interior', (52, 49, 50)), ('alfombra', 'interior', (52, 52, 55)),
        ('lamina', 'interior', (70, 92, 84)), ('techo_int', 'interior', (176, 172, 162)), ('', 'negro', (30, 30, 32))]),
    # The shell comes from ardmation's Broadway; modelar/renault9.py draws the rest.
    'r9': dict(length=None, turn=False, budget=150000, paint=60000, error=.0004, whole=WHOLE + r'|^(casco|bumper|cola|persiana|frente|farola|faldon|rejilla|divisor|gancho)', wipers='^escobilla', own=[
        dict(part='volante', of='^volante', at=(-.350, .826, -.3615), tilt=-.42),
        dict(part='retrovisor', of=r'^retrovisor\|(negro|espejo)', at=(0, 0, 0))], rules=[
        ('^relojes', 'x', 0), ('negro_claro', 'negro', (62, 64, 65)), ('adorno_rojo', 'stop', (176, 20, 24)), (r'^cola\|stop', 'stop', (124, 12, 18)), ('ahumado', 'lustre', (46, 38, 40)), ('ambar', 'lustre', (76, 62, 60)),
        ('filete', 'interior', (186, 188, 188)), (r'^(consola|palanca|tablero)\|direccional', 'interior', (206, 104, 34)), (r'^(consola|silla|banca|detalle.*)\|stop', 'interior', (150, 14, 18)), (r'^(consola|palanca)\|reversa', 'interior', (214, 214, 208)),
        (r'rueda\|rin', 'rin', (182, 185, 189)), *OURS, ('dash', 'interior', (56, 60, 60)), ('panel', 'interior', (60, 63, 63)), ('gris', 'interior', (128, 127, 120)),
        ('tela', 'interior', (92, 95, 97)), ('vinilo', 'interior', (38, 39, 40)), ('alfombra', 'interior', (40, 40, 42)), ('lamina', 'interior', (84, 120, 104)), ('techo_int', 'interior', (150, 147, 138)), ('', 'negro', (30, 30, 32))]),
    # From miata.py, which joins two models: the body of one and the cabin of the other.
    'mx5': dict(length=None, turn=True, lids=r'^l\.tapa', wipers='^escobilla', budget=60000, paint=36000, error=.00006, own=[
        dict(part='retrovisor', of=r'^l\.retrovisor', at=(0, 0, 0)), dict(part='palanca', of=r'^j\.44\.', at=(0, .45, -.157))], rules=[
        ('pintura', 'pintura', 0), ('^llanta', 'llanta', D), ('^(rin|cubo)', 'rin', (186, 188, 192)),
        ('vidrio', 'vidrio', 0), (r'tapa\.lente', 'lente', None), (r'tapa\.faro', 'faro', (236, 238, 240)), (r'^l\.stop', 'stop', 'T'),
        (r'^l\.cocuyo', 'lustre', 'T'), (r'^l\.direccional', 'direccional', AMBER), (r'^l\.cromo|puerta\.133', 'cromo', CHROME), (r'^j\.51', 'cromo', (176, 178, 182)),
        (r'^l\.espejo', 'espejo', 0), (r'^l\.(hueco|faldon|chorro|tapa)', 'negro', (20, 20, 22)), ('^escobilla', 'negro', (24, 24, 26)),
        (r'^j\.(52|54)\.', 'interior', 'T'), (r'^j\.77', 'interior', (12, 26, 24)), ('^j.asientos', 'interior', (34, 34, 37)), (r'^j\.puerta', 'interior', (36, 36, 39)),
        ('^j', 'interior', (40, 40, 43)), ('', 'interior', (28, 28, 30))]),
    'w123': dict(length=4.725, turn=True, within=((-.86, -.656, -2.3), (.86, .7, 2.3)),
        # The source is dense and good. Keep its shape to a fraction of a millimetre. The
        # game draws the cabin, the grille, the lamps and the bumpers (w123.js).
        budget=60000, error=.0002, drop=[
            ('negro', (-.85, .27, -1.07), (.86, 1.36, 1.77), True), ('negro', (-.75, .43, -.65), (.65, 1.27, 1.55), False),
            ('negro', (-.82, .29, .9), (.78, .66, 1.25), True), ('negro', (-.76, .92, -.91), (.76, 1., -.55), True),
            ('negro', (-.84, .42, -2.18), (.84, .53, -1.76), True), ('negro', (-.88, .42, 2.11), (.88, .54, 2.48), True),
            ('negro', (-.84, .46, 2.44), (.84, .51, 2.54), True), ('negro', (-.85, .33, -2.07), (.85, .43, -1.85), False), ('negro', (-.36, .5, -2.2), (.36, .82, -2.04), False),
            ('cromo', (-.36, .5, -2.2), (.36, .93, -2.0), False), ('cromo', (-.85, .4, -2.2), (.85, .54, -1.9), False),
            ('cromo', (-.85, .42, 2.4), (.85, .54, 2.56), False), ('faro', (-.7, .55, -2.1), (.7, .8, -1.9), False)],
        patches=[((.655, .5, 2.2), (.9, .8, 2.5), 'stop', ('direccional', AMBER)), ((.3, .5, 2.2), (.385, .8, 2.5), 'stop', ('rin', (222, 222, 218)))],
        rules=[
        ('background|whitelight|license', 'x', 0), ('tire', 'llanta', D), ('body', 'pintura', 0), ('window', 'vidrio', 0),
        ('headlight', 'faro', (232, 234, 236)), ('tailight', 'stop', RED), ('turnsignle', 'direccional', AMBER),
        ('chrome', 'cromo', CHROME), ('rough_silver', 'cromo', (168, 170, 174)), ('', 'negro', (24, 24, 26))]),
    'bmw2002': dict(length=4.23, turn='side', twin='^bottom choromium', wipers='^wipers', budget=52000, paint=16000, rules=[
        ('plate|^BMW 2002', 'x', 0), ('tire|Lastik', 'llanta', D), ('jant', 'rin', (150, 152, 156)), ('disk', 'rin', (120, 122, 126)),
        ('balata', 'rin', (40, 40, 42)), ('Body_Orange', 'pintura', 0), ('Glass', 'vidrio', 0), ('Front_Red', 'direccional', AMBER),
        ('^lamp_CP White', 'faro', (236, 238, 240)), ('^back lalmp_CP White', 'stop', RED), (r'^lamp.001_CP White', 'direccional', (150, 60, 20)),
        ('Emblem', 'cromo', (40, 90, 170)), ('2002 ti', 'cromo', CHROME), ('Chromium', 'cromo', CHROME), ('', 'negro', (22, 22, 24))]),
    # From the Aspen that dart.py turns into the Dart. The game dresses the vinyl
    # top, the seats, the doors and the face of the dash by these tones: dart.js.
    'dart': dict(length=5.11, turn=False, budget=0, wipers='escobilla', rules=[
        ('pintura', 'pintura', 0), ('vinilo', 'techo', (240, 238, 232)), ('vidrio', 'vidrio', 0), ('espejo', 'espejo', 0),
        ('faro', 'faro', (228, 232, 235)), ('stop', 'stop', RED), ('direccional', 'direccional', AMBER), ('reversa', 'cromo', (226, 226, 222)),
        ('llanta', 'llanta', D), (r'\|rin', 'rin', (168, 170, 174)), ('tapa$', 'rin', (206, 208, 212)), ('copa', 'rin', (212, 214, 218)),
        ('banda', 'llanta', (226, 224, 214)), ('cromo', 'cromo', CHROME), ('tela', 'interior', (150, 118, 82)), ('puerta', 'interior', (146, 116, 80)),
        ('tablero', 'interior', (52, 44, 38)), ('panel', 'interior', (34, 32, 31)), ('mandos', 'interior', (24, 24, 25)),
        ('perilla|manija', 'interior', (198, 200, 203)), ('cielo', 'interior', (206, 196, 174)),
        ('alfombra', 'interior', (70, 54, 40)), ('tapete', 'interior', (24, 23, 22)), ('correa', 'interior', (36, 32, 30)), ('', 'negro', (20, 20, 21))],
        editions={(206, 208, 212): {'se': False}, (212, 214, 218): {'normal': False}, (226, 224, 214): {'normal': False}}),
    # From the Antara that captiva.py turns into the Captiva Sport. captiva.js draws the cabin.
    'captiva': dict(length=4.575, turn=False, budget=1, error=.0006, sheen=.00015, wipers='escobilla', own=[
        dict(part='retrovisor', of='retrovisor', at=(0, 0, 0))], rules=[
        ('retrovisor', 'negro', (28, 28, 30)), ('escobilla', 'negro', (22, 22, 24)), ('escape', 'negro', (112, 112, 114)), ('plata', 'negro', (150, 153, 157)),
        ('pintura', 'pintura', 0), ('vidrio', 'vidrio', 0), ('lente', 'lente', None), ('espejo', 'espejo', 0), ('faro', 'faro', (228, 232, 235)),
        ('stop', 'stop', RED), ('reversa', 'cromo', (214, 210, 206)), ('cuenco', 'cromo', (150, 140, 132)), ('llanta', 'llanta', D), (r'\|rin', 'rin', (150, 153, 157)), ('freno', 'rin', (92, 92, 94)),
        ('cromo', 'cromo', CHROME), ('grafito', 'negro', (40, 41, 44)), ('hueco', 'negro', (10, 10, 11)), ('', 'negro', (46, 47, 50))]),
    # From prado.py, which names each piece by its kind.
    'prado': dict(length=4.76, turn=False, budget=1, error=.0006, sheen=.00018, fine=True, eyes=(0, .16, .08), wipers='^escobilla', own=[
        dict(part='retrovisor', of='^retrovisor', at=(0, 0, 0))], rules=[
        ('retrovisor', 'negro', (28, 28, 30)), ('pintura', 'pintura', 0), ('lente trasero', 'vidrio', 0), ('vidrio', 'vidrio', 0), ('espejo', 'espejo', 0),
        ('lente', 'lente', None), ('llanta', 'llanta', D), ('rueda oscuro', 'rin', (46, 46, 48)), ('freno', 'rin', (104, 104, 106)), ('rin', 'rin', (182, 185, 189)),
        ('stop', 'stop', RED), ('direccional', 'direccional', AMBER), ('reversa', 'cromo', (206, 206, 206)), ('lampara cromo', 'cromo', (176, 178, 182)),
        ('cromo', 'cromo', CHROME), ('escape', 'cromo', (120, 121, 124)), ('grafito', 'negro', (66, 68, 71)),
        ('plastico', 'negro', (38, 39, 41)), ('escobilla', 'negro', (20, 20, 22)), ('', 'negro', (22, 22, 24))]),
    # From lc78.py, which names each piece by its kind. lc78.js draws the front of the cabin.
    'lc78': dict(length=None, turn=True, budget=1, error=.0007, sheen=.0002, fine=True, eyes=(0, .42, .1), wipers='^escobilla', rules=[
        ('pintura', 'pintura', 0), ('vidrio', 'vidrio', 0), ('espejo', 'espejo', 0), ('lente', 'lente', None), ('stop', 'stop', RED), ('direccional', 'direccional', AMBER),
        ('reversa', 'cromo', (222, 222, 218)), ('llanta', 'llanta', 'T'), ('repuesto', 'negro', 'T'), ('rueda cromo', 'rin', CHROME), ('rueda oscuro', 'rin', (60, 60, 61)),
        ('rueda rin', 'rin', (166, 169, 175)), ('^rin', 'cromo', (150, 153, 158)), ('cromo', 'cromo', CHROME), ('acero', 'negro', (104, 102, 99)),
        ('escobilla', 'negro', (20, 20, 22)), ('banca', 'interior', (44, 45, 47)), ('forro', 'interior', (150, 146, 137)), ('junta', 'negro', (17, 17, 18)),
        ('chasis', 'negro', (30, 30, 31)), ('', 'negro', (34, 35, 37))]),
    # From palomo.py, on the same pieces.
    'palomo': dict(length=None, turn=True, budget=1, error=.0007, sheen=.0002, fine=True, eyes=(0, .30, .29), wipers='^escobilla', rules=[
        ('pintura', 'pintura', 0), ('vidrio', 'vidrio', 0), ('espejo', 'espejo', 0), ('lente', 'lente', None), ('stop', 'stop', RED), ('direccional', 'direccional', (222, 98, 14)),
        ('reversa', 'cromo', (222, 222, 218)), ('llanta', 'llanta', 'T'), ('rueda pulida', 'cromo', (208, 211, 215)), ('rueda oscuro', 'rin', (30, 30, 31)),
        ('rueda rin', 'rin', (150, 153, 158)), ('tapa roja', 'lustre', (168, 16, 22)), ('marco', 'cromo', (126, 132, 139)), ('reflector', 'cromo', (232, 233, 230)),
        ('^rin', 'cromo', (150, 153, 158)), ('cromo', 'cromo', CHROME), ('acero', 'negro', (70, 69, 67)), ('escobilla', 'negro', (20, 20, 22)),
        ('banca', 'interior', (44, 45, 47)), ('forro', 'interior', (150, 146, 137)), ('junta', 'negro', (17, 17, 18)), ('chasis', 'negro', (30, 30, 31)), ('', 'negro', (34, 35, 37))]),
    # From niva.py, which names each piece by its kind. The cabin keeps its two sheets.
    'niva': dict(length=None, turn=True, budget=1, error=.0005, sheen=.00018, fine=True, eyes=(-.03, .1, .12), wipers='^escobilla', own=[
        dict(part='volante', of='^volante', at=(-.412, 1.032, -.23), tilt=-.599),
        dict(part='palanca', of='^palanca', at=(.060, .600, -.325)),
        dict(part='retrovisor', of='^retrovisor', at=(0, 0, 0))], rules=[
        ('hoja', 'interior', 'T'), ('pintura', 'pintura', 0), ('vidrio', 'vidrio', 0), ('espejo', 'espejo', 0), ('lente', 'lente', None),
        ('^faro', 'faro', (224, 228, 231)), ('stop', 'stop', RED), ('direccional', 'direccional', AMBER), ('reversa', 'cromo', (222, 222, 218)),
        ('llanta', 'llanta', 'T'), ('^rin', 'rin', 'T'), ('aluminio', 'cromo', (178, 181, 185)), ('marco', 'cromo', (186, 189, 193)), ('cromo', 'cromo', CHROME),
        ('persiana', 'negro', (34, 35, 37)), ('escobilla', 'negro', (20, 20, 22)), ('escape', 'negro', (84, 80, 76)),
        ('hueco|chasis', 'negro', (17, 17, 18)), ('', 'negro', (38, 39, 41))]),
    # From duster.py, which names each material by its kind. duster.js draws the cabin.
    'duster': dict(length=None, turn=False, budget=1, error=.0004, sheen=.0001, wipers='^escobilla', whole='^(persiana|rombo|faldon delantero)', own=[
        dict(part='retrovisor', of='^retrovisor', at=(0, 0, 0))], rules=[
        ('pintura', 'pintura', 0), ('vidrio', 'vidrio', 0), ('lente', 'lente', None), ('espejo', 'espejo', 0), ('faro', 'faro', (228, 232, 235)),
        ('stop', 'stop', RED), ('reversa', 'cromo', (226, 226, 222)), ('direccional', 'direccional', AMBER), ('llanta', 'llanta', D),
        (r'\|rin', 'rin', (172, 175, 179)), ('rueda.freno', 'rin', (74, 74, 77)), ('cromo', 'cromo', CHROME), ('plata', 'cromo', (150, 153, 157)),
        ('grafito', 'negro', (44, 45, 48)), ('hueco', 'negro', (9, 9, 10)), ('cielo', 'interior', (150, 149, 144)), ('forro', 'interior', (44, 45, 48)),
        ('', 'negro', (30, 31, 33))]),
    # Drawn by tools/carros/modelar/swift.py. Its cabin is in cabins.js.
    'swift': dict(length=3.652, turn=False, budget=0, paint=0, wipers='^escobilla', rules=[
        ('brillante', 'techo', (11, 11, 13)), (r'rueda\|rin', 'rin', (92, 94, 99)), ('negro_claro', 'negro', (74, 75, 78)),
        ('techo_int', 'interior', (167, 162, 148)), (r'letrero\|cromo|reversa', 'interior', (222, 223, 222)), *OURS]),
    # Drawn by tools/carros/modelar/corsa.py, like the Swift.
    'corsa': dict(length=3.741, turn=False, budget=0, paint=0, wipers='^escobilla', rules=[
        (r'rueda\|rin', 'rin', (186, 189, 194)), ('negro_claro', 'negro', (62, 63, 66)), ('techo_int', 'interior', (180, 179, 172)),
        ('emblema.cromo', 'cromo', CHROME), (r'letrero\|cromo', 'interior', (222, 223, 222)), ('reversa', 'interior', (150, 146, 150)), *OURS]),
    # From escarabajo.py, which turns a Fusca into the Mexican Beetle of 1997.
    'escarabajo': dict(length=4.072, turn=False, budget=0, paint=0, error=.0006, sheen=.00015, whole='^(capo|tapa motor)', wipers='^escobilla', rules=[(r'rueda\|rin', 'rin', (172, 174, 178)), (r'rueda\|tapa', 'rin', (206, 208, 211)), ('goma', 'negro', (17, 17, 19)), ('negro_claro', 'cromo', (150, 152, 156)), *OURS]),
    # From fiat750z.py, which rebuilds a Fiat 600 E.
    'fiat750z': dict(length=3.302, turn=False, budget=0, paint=0, wipers='^escobilla', rules=[(r'rueda\|rin', 'rin', (206, 208, 211)), *OURS]),
    # Sorted first by mazda323f.py, which names the pieces.
    'mazda323f': dict(length=4.26, turn=True, wipers='^escobilla', lids='^(tapa|marco|faro)', whole='^(bocel|cromo|plastico)', budget=106000, paint=40000, own=[
        dict(part='volante', of='^volante', at=(-.3962, .7268, -.3759), tilt=-.233),
        dict(part='retrovisor', of='^retrovisor', at=(0, 0, 0))], rules=[
        ('^lamina|^tapa', 'pintura', 0), ('^marco', 'negro', (30, 30, 32)), ('^vidrio', 'vidrio', 0), ('^llanta', 'llanta', 'T'), ('^rin', 'rin', 'T'),
        ('^cola.rojo', 'stop', 'T'), ('^(cola.ambar|repetidor|delantera)', 'direccional', 'T'), ('^cola.marco', 'negro', (20, 20, 22)),
        ('^faro.vidrio', 'faro', 'T'), ('^faro.cuerpo', 'negro', (34, 34, 36)), ('espejo', 'espejo', 0),
        ('^cromo', 'cromo', CHROME), ('^chapa', 'cromo', (150, 152, 156)), ('^(plastico|escobilla|limpia)', 'negro', (24, 24, 26)), ('^bocel', 'negro', (38, 39, 41)),
        ('^bajos', 'negro', (26, 25, 24)), ('^alfombra', 'interior', (27, 27, 29)), ('', 'interior', 'T')]),
    # Drawn by tools/carros/modelar/buseta.py, in five bodies. The game paints them.
    **{name: dict(length=None, turn=False, budget=0, paint=0, error=.0006, sheen=.0002, wipers='^escobilla', eyes=(-.3, .82, -1.6), rules=[
        (r'techo\|techo|claraboya|costura', 'techo', (255, 255, 255)), ('techo_int', 'interior', (208, 200, 178)), (r'rueda\|(rin|cromo)', 'rin', (206, 208, 211)),
        (r'rueda\|hueco', 'rin', (16, 16, 17)), (r'rueda\|aro', 'rin', (232, 222, 200)), (r'rueda\|verdin', 'rin', (14, 74, 58)),
        ('lima', 'negro', (122, 166, 66)), ('verdin', 'negro', (12, 66, 52)), ('blanco', 'negro', (236, 234, 226)), ('celeste', 'negro', (120, 170, 205)), ('marino', 'negro', (17, 24, 62)), *OURS]) for name in ('buseta', 'busetaplana', 'busetap300', 'busetapajaro', 'busetaporcelana')},
    # The blue SITP bus, from modelar/sitp.py. Its roof is a kind of its own, so that the game does not lay the picture of the walls on it.
    'sitp': dict(length=None, turn=False, budget=0, paint=0, error=.0006, sheen=.0002, wipers='^escobilla', eyes=(-.3, 1.0, -2.05), rules=[
        (r'techo\|techo|claraboya|costura', 'techo', (18, 82, 178)), ('techo_int', 'interior', (206, 207, 204)), (r'rueda\|rin', 'rin', (30, 78, 150)), (r'rueda\|cromo', 'rin', (150, 152, 156)),
        (r'rueda\|hueco', 'rin', (12, 12, 13)), ('blanco', 'negro', (232, 232, 228)), *OURS]),
    # The hybrid bus of the Carrera Septima, from modelar/hibrido.py. The roof brings its three colours.
    'hibrido': dict(length=None, tyres=(.46, .56), turn=False, budget=0, paint=0, error=.0006, sheen=.0002, wipers='^escobilla', eyes=(-.3, 1.0, -4.10), rules=[
        ('techo_int', 'interior', (206, 207, 204)), (r'\|plata', 'techo', (172, 176, 180)), (r'\|verde', 'techo', (112, 188, 34)), (r'techo\|techo|claraboya\|techo|costura', 'techo', (190, 20, 28)), ('amarillo', 'negro', (242, 178, 10)),
        (r'rueda\|rin', 'rin', (150, 16, 24)), (r'rueda\|cromo', 'rin', (150, 152, 156)), (r'rueda\|hueco', 'rin', (12, 12, 13)), ('blanco', 'negro', (232, 232, 228)), *OURS]),
    # Drawn by tools/carros/modelar/gasimba.py. The game paints the shutters, which come as `techo`.
    'gasimba': dict(length=None, turn=False, budget=0, paint=0, error=.0006, sheen=.0002, tyres=(.44, .56), wipers='^escobilla', eyes=(0, .98, -1.55), rules=[
        ('persiana', 'techo', (255, 255, 255)), (r'rueda\|(tuerca|hueco|negro)', 'rin', (52, 52, 54)), (r'rueda\|rin', 'rin', (158, 161, 165)), ('caucho', 'negro', (20, 20, 21)),
        ('gris', 'negro', (120, 124, 128)), ('aluminio', 'cromo', (168, 171, 175)), (r'escape\|escape', 'negro', (70, 62, 56)), ('acero', 'negro', (34, 34, 37)), ('rombo', 'negro', (196, 62, 20)), ('reflejo', 'negro', (176, 18, 24)),
        ('cielo', 'interior', (150, 149, 146)), ('blanco', 'negro', (232, 232, 228)), *OURS]),
    # Our own dump truck, from modelar/volqueta.py. Its tyres are taller than any other.
    'volqueta': dict(length=None, turn=False, tyres=(.24, .56), budget=0, paint=0, error=.0006, sheen=.0002, wipers='^escobilla', eyes=(-.3, .72, -.35), rules=[
        ('techo_int', 'interior', (196, 188, 168)), ('madera', 'negro', (150, 103, 60)), ('dorado', 'cromo', (222, 176, 116)),
        (r'rueda\|hueco', 'rin', (14, 14, 15)), *OURS]),
    # The passenger Sprinter, from modelar/sprinter.py: the body of the model by kuwalol93 with our details.
    'sprinter': dict(length=None, turn=False, budget=0, paint=0, error=.0006, sheen=.0002, wipers='^escobilla', whole=WHOLE + r'|^(persiana|ventana)', eyes=(0, .78, -.9), rules=[
        ('polarizado', 'polarizado', (10, 12, 14)), ('cuenco', 'cromo', (168, 171, 175)), (r'rueda\|(hueco|negro)', 'rin', (20, 20, 21)), ('grafito', 'negro', (52, 54, 57)), *OURS]),
    # Our own Carens, from modelar/carens.py, with the aluminium bars and basket of its owner.
    'carens': dict(length=None, turn=False, budget=0, paint=0, error=.0006, sheen=.00004, wipers='^escobilla', whole=WHOLE, rules=[
        ('aviso_amarillo', 'lustre', (244, 176, 8)), ('aviso_negro', 'negro', (16, 16, 17)),
        ('vidrio (trasero|porton)', 'polarizado', (10, 12, 14)), ('escape', 'negro', (44, 43, 42)), (r'rueda\|rin', 'rin', (58, 59, 62)), (r'rueda\|aluminio', 'rin', (196, 198, 201)), ('riel', 'cromo', (190, 192, 194)), ('aluminio', 'cromo', (206, 209, 213)), ('gris', 'negro', (92, 94, 97)), ('granate', 'lustre', (62, 6, 11)), ('reversa', 'lustre', (176, 172, 172)), ('manija', 'cromo', (196, 197, 199)),
        ('cromo_mate', 'cromo', (176, 178, 181)), ('caucho', 'negro', (14, 14, 15)), ('negro_claro', 'negro', (70, 71, 74)), *OURS]),
    # From the Hilux that hilux.py sorts out. hilux.js draws the cabin.
    'hilux': dict(length=None, turn=False, budget=1, error=.0006, sheen=.00012, wipers='escobilla', rules=[
        ('escobilla', 'negro', (22, 22, 24)), ('escape', 'negro', (112, 112, 114)), ('plata', 'negro', (150, 153, 157)), ('pintura', 'pintura', 0), ('vidrio', 'vidrio', 0),
        ('lente', 'lente', None), ('faro', 'faro', (228, 232, 235)), ('stop', 'stop', RED), ('reversa', 'cromo', (222, 218, 214)), ('repetidor', 'lustre', (206, 200, 186)),
        ('cuenco', 'cromo', (104, 106, 110)), ('direccional', 'direccional', AMBER), ('llanta', 'llanta', D), ('rin_claro', 'rin', (188, 191, 195)), ('rin_cromo', 'rin', CHROME), ('rin_oscuro', 'rin', (100, 102, 106)),
        ('freno', 'rin', (74, 74, 76)), ('letras', 'cromo', (206, 208, 212)), ('cromo', 'cromo', CHROME), ('laca', 'lustre', (13, 13, 14)), ('grafito', 'negro', (40, 41, 44)),
        ('hueco|chasis', 'negro', (12, 12, 13)), ('forro', 'negro', (27, 27, 29)), ('', 'negro', (34, 35, 37))]),
    # From corolla_cross.py, which names each material by its kind.
    'corollacross': dict(length=4.460, turn=False, budget=1, error=.0005, sheen=.00015, wipers='escobilla', eyes=(0, .1, 0), rules=[
        ('pintura|labio', 'pintura', 0), ('vidrio', 'vidrio', 0), ('lente', 'lente', None), ('espejo', 'espejo', 0), ('faro', 'faro', (232, 236, 240)),
        ('stop', 'stop', RED), ('oscura', 'lustre', (70, 4, 9)), ('reflector', 'lustre', (150, 12, 18)), ('ambar', 'lustre', (214, 104, 14)), ('opaca', 'lustre', (150, 152, 154)), ('azul', 'lustre', (32, 74, 170)),
        ('llanta', 'llanta', D), (r'\|rin', 'rin', (188, 191, 195)), ('hueco', 'rin', (26, 27, 29)), ('disco', 'rin', (104, 105, 107)),
        ('cromo', 'cromo', CHROME), (r'\|aro', 'cromo', (150, 153, 158)), ('gris', 'negro', (58, 60, 63)), ('escape', 'negro', (70, 70, 72)),
        ('parrilla', 'negro', (20, 20, 22)), ('radiador|marco', 'negro', (12, 12, 13)), ('escobilla', 'negro', (18, 18, 19)), ('chasis', 'negro', (22, 22, 24)), ('', 'negro', (44, 45, 48))]),
}
