"""Colour of each kind of piece, 0 to 255 in sRGB."""
TONES = {
    'antena': (24, 24, 26), 'limpia': (22, 22, 24), 'limpiatras': (22, 22, 24), 'palanca': (96, 98, 103),
    'junta': (10, 10, 11), 'negro': (27, 27, 29), 'vidrio': (20, 26, 25), 'lente': (232, 240, 244), 'stop': (165, 12, 18), 'direccional': (206, 84, 26),
    'claro': (226, 226, 220), 'faro': (240, 240, 235), 'cromo': (200, 202, 206), 'rotulo': (188, 191, 196), 'llanta': (30, 30, 32),
    'rin': (176, 179, 184), 'aluminioboca': (12, 12, 13), 'tapacubosboca': (12, 12, 13), 'tapacubos': (176, 179, 184), 'aluminio': (196, 199, 204), 'espejo': (150, 158, 164),
    'soho': (232, 110, 28), 'xboxverde': (110, 176, 44), 'xboxgris': (205, 208, 212),
    'stopclaro': (196, 26, 24), 'ambar': (120, 34, 22), 'disco': (128, 130, 134), 'letrallanta': (58, 58, 60), 'rejilla': (20, 20, 22), 'resistencia': (74, 44, 34), 'metal': (96, 92, 88),
    # Cabin.
    'moldura': (100, 103, 109), 'marca': (226, 228, 230), 'costura': (108, 124, 160), 'alfombra': (22, 22, 25), 'ribete': (62, 64, 70), 'kenwood': (214, 216, 220),
    'tablero': (128, 131, 136), 'oscuro': (62, 64, 69), 'puerta': (116, 119, 125), 'techo': (158, 160, 160), 'tapete': (30, 30, 33), 'boca': (17, 17, 19),
    'perilla': (176, 26, 40), 'tela': (38, 58, 112), 'lado': (30, 40, 70), 'timon': (118, 120, 124), 'cinturon': (24, 24, 26), 'pantalla': (8, 12, 10),
    'hebilla': (190, 30, 24), 'pinturadentro': (150, 150, 150),
}
EDITION = {'soho': (232, 110, 28), 'xbox': (126, 176, 58)}


def tone(kind, edition='', paint=(160, 30, 34)):
    if kind in ('pintura', 'pinturadentro') or kind == 'franja' and edition != 'soho' or kind in ('manija', 'tapa') and (not edition or kind == 'tapa' and edition != 'xbox'):
        return paint
    if edition and kind in ('tela', 'lado'):
        return (58, 60, 65) if kind == 'tela' else (34, 35, 39)
    if kind == 'cinturon' and edition == 'soho':
        return EDITION[edition]
    if kind in ('franja', 'manija', 'tapa'):
        return EDITION[edition]
    return TONES[kind]


# How the game treats each kind: its look and, when an edition changes it, how.
# False hides the piece, a colour paints it and None leaves it as it is.
LOOKS = {
    'pintura': 'pintura', 'franja': 'pintura', 'manija': 'pintura', 'tapa': 'pintura', 'pinturadentro': 'pintura', 'junta': 'negro', 'negro': 'negro', 'boca': 'negro',
    'antena': 'negro', 'limpia': 'negro', 'limpiatras': 'negro', 'vidrio': 'vidrio', 'lente': 'lente', 'stop': 'stop', 'direccional': 'direccional', 'claro': 'techo',
    'faro': 'faro', 'cromo': 'cromo', 'rotulo': 'cromo', 'xboxgris': 'cromo', 'soho': 'techo', 'xboxverde': 'techo', 'llanta': 'llanta', 'rin': 'rin', 'aluminio': 'rin',
    'stopclaro': 'stop', 'ambar': 'direccional', 'disco': 'rin', 'letrallanta': 'llanta', 'rejilla': 'negro', 'resistencia': 'negro', 'metal': 'negro',
    'tapacubos': 'rin', 'aluminioboca': 'negro', 'tapacubosboca': 'negro', 'espejo': 'espejo',
}
ORANGE, GREEN = EDITION['soho'], EDITION['xbox']
SEATS = {'tela': (58, 60, 65), 'lado': (34, 35, 39)}
EDITIONS = {
    'franja': {'soho': ORANGE}, 'manija': {'soho': ORANGE, 'xbox': GREEN}, 'tapa': {'xbox': GREEN}, 'cinturon': {'soho': ORANGE},
    'soho': {'normal': False, 'xbox': False}, 'xboxverde': {'normal': False, 'soho': False}, 'xboxgris': {'normal': False, 'soho': False},
    'tapacubos': {'soho': False}, 'tapacubosboca': {'soho': False}, 'aluminio': {'normal': False, 'xbox': False}, 'aluminioboca': {'normal': False, 'xbox': False},
    'costura': {'soho': ORANGE, 'xbox': GREEN}, 'kenwood': {'normal': False, 'soho': False},
    'tela': {'soho': SEATS['tela'], 'xbox': SEATS['tela']}, 'lado': {'soho': SEATS['lado'], 'xbox': SEATS['lado']},
}
# Surfaces with a grain, drawn by the game. Metres that one tile covers.
GRAINS = {'tela': ('tejido', .05), 'lado': ('lona', .03), 'tapete': ('alfombra', .06), 'alfombra': ('alfombra', .06), 'tablero': ('plastico', .09), 'puerta': ('plastico', .09), 'timon': ('plastico', .06), 'techo': ('plastico', .09)}
