"""Draw the island scenes. Run with Python after changing the artwork.

Every SVG has a complete first frame and named views for the three planes.
The browser reuses the same file for stills, scroll and pointer movement.
"""
from pathlib import Path
from math import cos, sin, radians
from random import Random

OUT = Path(__file__).resolve().parents[1] / 'scenes'
ink, deep, indigo, sea, sky, ice, snow = '#04132d #0a2554 #15479e #276ff0 #77afff #c3deff #f7fbff'.split()


def p(d, c=ink, extra=''):
    return f'<path fill="{c}" d="{d}" {extra}/>'


def line(d, c, w=2):
    return p(d, 'none', f'stroke="{c}" stroke-width="{w}"')


def rect(x, y, w, h, c, r=0):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{c}"/>'


def oval(x, y, w, h, c):
    return f'<ellipse cx="{x}" cy="{y}" rx="{w}" ry="{h}" fill="{c}"/>'


def group(shapes, transform='', opacity=1):
    return f'<g transform="{transform}" opacity="{opacity}">{shapes}</g>'


def use(name, x=0, y=0, scale=1):
    return f'<use xlink:href="#{name}" transform="translate({x} {y}) scale({scale})"/>'


def ramp(name, colors, x, y, r):
    stops = ''.join(f'<stop offset="{v}%" stop-color="{c}"/>' for v, c in zip([0, 22, 57, 84, 100], colors))
    return f'<radialGradient id="{name}" cx="{x}%" cy="{y}%" r="{r}%">{stops}</radialGradient>'


cloud = (p('M0 88Q4 72 32 69Q37 46 64 49C72 4 136-6 150 44Q191 30 198 66Q231 62 248 88Z', snow)
         + p('M0 88Q16 76 42 77Q48 58 72 62Q99 56 104 76Q137 52 152 72Q170 55 187 76L248 88Z', ice)
         + p('M60 88Q97 83 111 80T147 84L248 88Z', sky))
defs = (ramp('day', [snow, ice, sky, sea, indigo], 65, 68, 86)
        + ramp('water', [ice, sky, sea, indigo, deep], 65, 0, 74)
        + ramp('night', [sea, indigo, deep, ink, '#020c1d'], 50, 48, 61)
        + ramp('steel', [snow, ice, sky, sea, indigo], 54, 0, 91)
        + ramp('glass', [sky, sea, indigo, deep, ink], 22, 11, 88)
        + f'<g id="cloud">{cloud}</g>')


def scene(name, far, subject, near):
    layers = [('far', far), ('subject', subject), ('near', near)]
    svg = ['<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="960" height="480" viewBox="0 0 960 480">',
           '<defs>', defs]
    for key, art in layers:
        svg.append(f'<g id="art-{key}">{art}</g>')
    svg.append('</defs>')
    # Each band clips its contents so adjacent views cannot bleed at the edges.
    svg.append('<svg width="960" height="480">' + ''.join(use('art-' + k) for k, _ in layers) + '</svg>')
    for i, (key, _) in enumerate(layers, 1):
        y = i * 500
        svg.append(f'<view id="{key}" viewBox="0 {y} 960 480"/><svg width="960" height="480" y="{y}">{use("art-" + key)}</svg>')
    (OUT / (name + '.svg')).write_text('\n'.join(svg + ['</svg>\n']))


def coast():
    art = (rect(0, 0, 960, 480, 'url(#day)') + oval(645, 143, 78, 78, snow)
           + use('cloud', 40, 32, 1.35) + use('cloud', 288, 98, .76) + use('cloud', 715, 48, 1.4)
           + p('M0 213L95 148 152 165 192 142 245 175 278 169 353 202 389 195 464 231 560 224 621 245 704 207 744 210 804 155 846 176 960 139V285H0Z', sky)
           + p('M0 140L72 166 117 154 192 203 229 198 266 216 316 204 406 254 510 268 718 266 773 240 839 219 880 177 960 151V288H0Z', sea)
           + p('M0 141L117 154 91 170 208 228 72 190 212 260H0ZM316 204L406 254 357 244 373 258 285 227ZM880 177L960 151V249L785 262Z', indigo)
           + rect(0, 270, 960, 210, 'url(#water)'))
    rng = Random(41)
    for _ in range(115):
        y = rng.randrange(273, 480)
        x = rng.randrange(960)
        art += line(f'M{x} {y}h{rng.randrange(6, 75)}', snow if abs(646-x) < (y-210)*.55 else sky, rng.choice([1, 2, 3]))
    return art


def palm(x, y, scale):
    tree = p('M-8 315Q30 142 0 0Q42 106 12 315Z')
    for a in [-138, -105, -68, -46, -18, 10, 40, 81, 110]:
        tree += group(p('M0 0Q54-56 145 7L102-5 110 1 80-9 90-2 65-9 71-4 48-8 53-4Z'), f'rotate({a}) scale({1 + a%6/9})')
    return group(tree, f'translate({x} {y}) scale({scale})')


def harbour():
    far = coast()
    rng = Random(23)
    for x in range(0, 478, 26):
        y = 240 + rng.randrange(-15, 16)
        far += (rect(x, y, 28, 270-y, ice) + rect(x+17, y, 11, 270-y, indigo)
                + p(f'M{x-4} {y}l11-10h16l8 10Z', deep) + rect(x+5, y+4, 6, 7, sea))
    far += p('M0 270H519L373 281H0Z', deep)
    # The white courthouse cupola is visible above the waterfront.
    far += (rect(217, 203, 70, 58, snow) + rect(267, 203, 20, 58, sky)
            + p('M207 204L241 179H268L294 204Z', indigo) + rect(234, 159, 19, 33, snow)
            + p('M230 159L243 139 257 159Z', deep) + oval(243, 169, 5, 5, deep)
            + ''.join(rect(x, 218, 8, 31, deep) for x in range(223, 266, 15)))
    sail = (line('M135 0V209M23 201L135 16 222 206', deep, 3)
            + p('M129 10Q69 78 13 194L129 169Z', snow)
            + p('M126 27Q45 141 13 194L48 186Z', ice)
            + p('M143 34L146 166 223 184Z', 'url(#steel)')
            + p('M39 205H236L197 229H76Z', ink) + p('M39 205H236L214 216H58Z', snow)
            + p('M86 204L102 191H169L188 204Z', deep)
            + p('M51 233L220 232 134 241 198 249 93 248 131 242Z', indigo))
    far += group(sail, 'translate(720 191) scale(.52)')
    middle = group(sail, 'translate(396 76) scale(1.24) rotate(-5 128 200)')
    middle += p('M410 354L259 370 462 363 376 379 631 362 509 364 535 355Z', snow)
    near = (p('M0 0H960V480H0ZM60 137L88 373Q92 402 125 403L830 392Q870 390 875 357L913 96Q921 40 859 37L124 42Q45 45 60 137Z', ink, 'fill-rule="evenodd"')
            + line('M45 138L74 379Q79 418 122 418L838 407Q885 405 890 356L926 96Q936 25 857 22L124 28Q30 32 45 138Z', indigo, 8)
            + p('M0 470L293 435 960 415V480H0Z', deep)
            + palm(106, 125, 1.1) + palm(842, 162, .86)
            + group(p('M239 42H365L160 402H125Q99 402 94 388ZM396 42H426L225 402H195Z', snow), '', .15)
            + p('M0 480V365L70 336 93 350 119 340 149 398 239 424 260 480ZM960 480V338L861 331 811 389 676 425 631 480Z'))
    scene('home', far, middle, near)


def aviation():
    far = (coast() + p('M456 254H526L922 480H-19Z', indigo)
           + p('M471 254H512L776 480H151Z', deep)
           + line('M472 254L180 480M511 254L748 480', snow, 5)
           + p('M490 266H493L494 272H489ZM488 281H495L496 294H486ZM484 311H498L500 342H479ZM474 374H505L511 449H461Z', ice))
    for i in range(-5, 6):
        if i:
            far += p(f'M{491+i*27} 356h15l{i*10} 37h-21Z', snow)
    for i in (0, 1):
        far += use('cloud', 738 if i else -186, 100 if i else 87, 1.8)
    plane = ''
    for mirror in ('', 'scale(-1 1)'):
        wing = (p('M12 6L314-47 331-72 324-34 113 23 19 37Z', 'url(#steel)')
                + p('M20 25L322-36 106 26 18 38Z', indigo)
                + p('M12 7L314-47 20 15Z', snow)
                + p('M108-3L123 1 130 30H104Z', deep)
                + oval(118, 36, 30, 32, 'url(#steel)') + oval(118, 38, 24, 25, deep)
                + oval(118, 38, 17, 17, ink) + oval(118, 38, 5, 5, sky)
                + line('M35 41L42 78M53 39L49 76', deep, 5) + rect(33, 65, 24, 25, ink, 6))
        plane += group(wing, mirror)
    plane += (oval(0, 17, 52, 59, 'url(#steel)') + p('M-44 35Q0 55 50 17Q37 83-7 75Z', indigo)
              + p('M-11-1L-5-109 6-114 18-2 106-31 114-25 15 16H-15L-114-25-106-31Z', snow)
              + p('M-5-5L-5-109 6-114 18-2 106-31 114-25 15 16 0 18Z', sea)
              + p('M-114-25L0 18 114-25 20 24H-20Z', deep) + oval(0, 21, 12, 12, deep))
    near = use('cloud', -205, 172, 2.6) + use('cloud', 627, 157, 2.8) + use('cloud', -57, 330, 2) + use('cloud', 553, 339, 2)
    scene('airport', far, group(plane, 'translate(482 176) rotate(-8)'), near)


def lab():
    rng = Random(31)
    far = rect(0, 0, 960, 480, 'url(#night)')
    for x in range(0, 960, 35):
        y = rng.randrange(95, 231)
        far += rect(x, y, 37, 300-y, deep)
        for row in range(y+8, 280, 12):
            far += rect(x+4, row, rng.choice([5,11,26]), 4, rng.choice([sky, indigo, sea]))
    far += (p('M0 0H960L725 74H235Z') + line('M0 0L240 74H720L960 0M480 0V75', indigo, 5)
            + p('M217 18H742L703 38H256Z', snow) + rect(475, 75, 10, 155, ink))
    for flip in ('', 'translate(960) scale(-1 1)'):
        rack = p('M0 0H102L205 64V392L94 480H0Z', deep)
        rack += p('M0 0H98V480H0ZM100 0L120 12V480H100Z')
        for y in range(0, 420, 34):
            rack += (rect(8, y, 80, 26, deep, 4) + rect(12, y+4, 55, 4, indigo)
                     + rect(68, y+13, 12, 6, sky) + line(f'M120 {y+18}L205 {int(y*.77+67)}', ink, 6))
        rack += line('M203 63V383M106 15V480', sea, 4)
        rack += line('M85 0Q104 93 225 74T400 0M132 0Q244 256 316 0', ink, 6)
        far += group(rack, flip)
    far += p('M0 480L260 310H700L960 480Z', 'url(#glass)')
    middle = ''
    for transform in ('matrix(.64 .16 0 .77 118 126)', 'matrix(.64 -.16 0 .77 611 180)', 'translate(306 118)'):
        screen = (rect(151, 182, 40, 61, ink) + rect(105, 233, 131, 12, ink, 4)
                  + rect(-2, -2, 350, 211, sky, 11) + rect(0, 0, 349, 211, ink, 10)
                  + rect(10, 10, 327, 181, 'url(#glass)', 5) + rect(17, 17, 313, 166, ink, 3))
        for y in range(34, 174, 10):
            screen += rect(25, y, 8, 3, sea)
            x = rng.choice([41, 53, 65])
            for _ in range(3):
                width = rng.randrange(11, 38)
                screen += rect(x, y, width, 4, rng.choice([ice, sky, sea]))
                x += width + 7
        screen += line('M177 23V175M184 125H321', indigo)
        for r in (18, 30, 42):
            screen += line(f'M252 {74-r}a{r} {r} 0 1 1 -1 0', sky)
        screen += p('M252 74L245 32Q278 26 291 59Z', sea) + oval(266, 54, 5, 5, snow)
        for x in range(188, 321, 6):
            h = rng.randrange(4, 36)
            screen += rect(x, 171-h, 4, h, sky)
        screen += group(p('M34 10H129L49 191H10V65ZM141 10H155L75 191H61Z', sky), '', .12)
        middle += group(screen, transform)
    near = (p('M0 480L260 325 727 325 960 480Z', 'url(#glass)')
            + p('M0 480L359 352H601L960 480Z', indigo)
            + p('M239 480L330 382H630L721 480Z') + line('M239 476L330 382H630L721 476', sky, 5))
    for i in range(5):
        for j in range(14):
            near += rect(338+j*(20+2*i)-14*i, 390+16*i, 16+2*i, 10, rng.choice([ice, sea, sky]))
    near += (p('M0 480V406L78 377 220 448 282 480ZM960 480V409L805 391 621 480Z')
             + line('M70 440Q63 212 210 294Q266 330 216 455', ink, 27)
             + line('M57 440Q51 199 215 282', sky, 4)
             + oval(94, 422, 42, 57, ink) + oval(215, 417, 43, 59, ink)
             + oval(221, 412, 28, 42, 'url(#glass)') + oval(223, 411, 18, 30, deep)
             + rect(759, 305, 100, 125, ink, 18) + oval(809, 309, 50, 12, sky)
             + oval(809, 311, 44, 9, deep) + line('M853 328Q940 310 854 394', ink, 14))
    scene('it', far, middle, near)


def coast_scenes():
    daylight = (rect(0, 0, 960, 480, 'url(#day)') + use('cloud', -75, 46, 1.2)
                + use('cloud', 757, 63, 1.1) + use('cloud', 631, 138, .67))
    bay = (daylight + p('M0 148L160 211 223 189 337 256 487 264 664 213 699 224 841 157 960 148V480H0Z', sea)
           + p('M0 166L160 211 223 189 174 229 315 269H0ZM960 168L848 188 895 195 751 264H960Z', indigo)
           + rect(0, 266, 960, 214, 'url(#water)'))
    rng = Random(91)
    for _ in range(76):
        x, y = rng.randrange(960), rng.randrange(268, 450)
        bay += line(f'M{x} {y}h{rng.randrange(8, 64)}', ice if 523 < x < 690 else sky, 2)

    # Reception overlooks the pool. The polished dome reflects the louvres.
    far = (bay + palm(204, 136, .54) + palm(791, 123, .6)
           + p('M0 283H960V309L0 297Z', ice) + rect(0, 308, 960, 5, snow)
           + line('M651 293V218Q651 201 667 206L726 238M726 238V300', deep, 4)
           + p('M528 221Q647 109 787 221Q746 201 698 221Q650 201 604 221Q558 201 528 221Z', snow)
           + p('M604 221Q620 177 652 171Q687 178 698 221Q650 201 604 221Z', sky)
           + p('M0 365L960 319V480H0Z', deep) + line('M0 368L960 322', sea, 5))
    bell = (oval(476, 384, 224, 29, ink) + rect(414, 178, 22, 48, indigo)
            + rect(386, 160, 78, 26, deep, 10) + oval(425, 165, 39, 9, snow)
            + p('M278 335Q295 200 425 201Q555 200 572 335Q445 378 278 335Z', 'url(#steel)')
            + p('M293 315Q309 223 407 211Q351 233 347 330Z', snow)
            + p('M447 339Q503 299 478 216Q541 243 559 327Z', sea)
            + rect(247, 338, 356, 39, ink, 17) + oval(425, 340, 178, 20, indigo)
            + oval(425, 334, 153, 18, sky) + oval(425, 329, 145, 17, ice)
            + line('M266 361Q425 388 586 361', sky, 4))
    for i in range(5):
        bell += line(f'M485 {243+i*17}l{37+i*6} 11', indigo, 7)
    key = (rect(0, -10, 152, 20, ice, 4) + rect(7, -29, 19, 28, ice) + rect(36, -22, 11, 17, ice)
           + oval(158, 0, 48, 28, snow) + oval(166, 0, 22, 13, deep)
           + line('M3 7H121', sky, 5))
    near = ''
    for mirror in ['', 'translate(960 0) scale(-1 1)']:
        slats = rect(0, 0, 135, 480, ink) + rect(135, 0, 15, 480, indigo)
        for y in range(-60, 480, 66):
            slats += p(f'M0 {y}l167 38v37L0 {y+55}Z', deep) + line(f'M0 {y+55}l167 20', sea, 4)
        near += group(slats, mirror)
    scene('hotel', far, bell + group(key, 'translate(544 427) rotate(-14)'), near)

    # At the kitchen pass, a fish fillet and lime sit in the light from the brass shade.
    far = (rect(0, 0, 960, 480, 'url(#night)') + rect(0, 142, 960, 162, indigo)
           + rect(0, 296, 960, 184, 'url(#steel)') + rect(0, 438, 960, 42, deep))
    for i in range(3):
        far += line(f'M0 {142+i*52}H960', sky, 2)
        for x in range(i % 2 * 112, 960, 224):
            far += line(f'M{x} {142+i*52}v52', sky, 2)
    far += (group(p('M76 158H333L846 420H20Z', snow), '', .25)
            + oval(515, 391, 350, 33, deep) + line('M40 447H920', sea, 4))
    dish = (p('M186 328Q247 414 518 410Q790 406 835 327Z', 'url(#glass)')
            + oval(510, 330, 325, 64, snow) + oval(510, 330, 267, 49, sky)
            + oval(510, 338, 247, 40, ice)
            + p('M309 322Q431 237 662 282L695 323Q495 377 309 350Z', deep)
            + p('M309 322Q464 202 662 269L690 304Q475 352 309 338Z', snow)
            + p('M309 338L447 294 690 304Q475 352 309 338Z', sky))
    for x in range(412, 640, 45):
        dish += line(f'M{x} 268l-52 47', indigo, 7)
    lime = oval(0, 0, 60, 53, sea) + oval(0, 0, 52, 46, snow)
    for a in range(0, 360, 45):
        lime += group(p('M6 0L41-13Q46 0 41 13Z', sky), f'rotate({a})')
    dish += (group(lime, 'translate(689 279) rotate(19)')
             + p('M557 266Q442 254 464 168Q541 178 557 266Q533 176 641 186Q632 260 557 266Z', deep)
             + line('M488 195L557 267 615 203', sea, 5))
    near = (rect(180, 0, 37, 71, ink) + p('M36 155Q55 96 146 77V53H253V77Q335 95 363 155Z')
            + p('M69 141Q115 83 172 85L142 141Z', indigo) + oval(199, 155, 165, 22, ice)
            + oval(200, 152, 120, 14, snow) + rect(880, 0, 80, 480, ink) + rect(872, 0, 8, 480, sky)
            + p('M0 406L279 480H0ZM960 414L685 480H960Z'))
    scene('food', far, dish, near)

    # The glass reflects Front Street behind a display of folded linen and a sun hat.
    far = daylight + rect(0, 294, 960, 186, ice)
    for x in range(0, 960, 194):
        far += (rect(x, 193, 194, 115, snow) + rect(x, 217, 194, 11, sky)
                + p(f'M{x} 193l81-55h52l61 55Z', sea) + rect(x+75, 246, 41, 62, deep))
        for dx in (18, 136):
            far += rect(x+dx, 246, 40, 40, indigo) + line(f'M{x+dx+20} 246v40', ice, 4)
    far += (group(p('M0 0H960V480H0Z', indigo), '', .42) + rect(0, 347, 960, 133, deep)
            + group(p('M356 0H485L282 348H153ZM517 0H545L342 348H314Z', snow), '', .23))
    display = ''
    for i, color in enumerate([indigo, ice, sea]):
        display += (rect(305+i*7, 364-i*35, 341, 45, color, 22)
                    + line(f'M333 {391-i*35}h284', deep, 4))
    display += (oval(497, 299, 212, 40, ink) + oval(497, 288, 214, 39, ice)
                + p('M367 283L392 190Q405 161 476 180Q582 149 598 199L623 283Q517 319 367 283Z', 'url(#steel)')
                + p('M377 241Q479 271 613 241L622 276Q484 313 369 276Z', deep))
    near = ''
    for mirror in ['', 'translate(960 0) scale(-1 1)']:
        fabric = line('M0 30H235', ink, 14)
        for x, color in [(197, indigo), (114, deep), (34, ink)]:
            fabric += (line(f'M{x-12} 125v-48q50-53 8-58q-19 0-20 19', ice, 5)
                       + p(f'M{x-147} 178l137-74 78 56 29 96-60 15-24-44 26 253h-186Z', color)
                       + p(f'M{x-8} 110l76 50 24 89-43-79Z', sea)
                       + line(f'M{x-9} 161l27 287', indigo, 6))
        near += group(fabric, mirror)
    scene('retail', far, display, near)

    far = (rect(0, 0, 960, 480, 'url(#water)')
           + group(p('M180 0H238L570 480H335ZM288 0H309L733 480H648ZM659 0H778L386 480H277Z', ice), '', .16)
           + p('M0 340L80 319 147 346 205 338 312 405 496 419 767 370 833 321 960 286V480H0Z', indigo))
    for _ in range(34):
        x, y = rng.randrange(500, 932), rng.randrange(163, 370)
        far += group(p('M0 0Q18-14 36 0L46-7V7L36 0Q18 14 0 0Z', deep),
                     f'translate({x} {y}) scale({rng.randrange(4, 11)/10})')
    diver = (p('M258 255L363 269 468 227 601 221 628 282 507 305 360 324 236 293Z')
             + p('M272 275L177 201 85 204 208 264 253 304ZM282 284L142 307 88 358 231 328 295 306Z', sky)
             + line('M379 290L478 264 543 262', sea, 10)
             + rect(408, 186, 170, 50, ink, 24) + rect(421, 190, 136, 37, 'url(#steel)', 18)
             + line('M460 190V225M532 189V226', deep, 13)
             + oval(651, 242, 49, 47, ink) + rect(652, 222, 54, 32, ice, 12)
             + rect(673, 227, 28, 22, sea, 6)
             + line('M556 202C627 177 577 322 690 266', ink, 9)
             + line('M570 263L628 322 755 309', ink, 24) + line('M755 309l30-15M755 309l29 5', ink, 10)
             + line('M586 268L669 286 780 268', deep, 16))
    for x, y, r in [(715, 262, 6), (728, 244, 10), (730, 215, 4), (724, 195, 14), (736, 171, 8), (725, 149, 5)]:
        diver += oval(x, y, r, r, ice) + oval(x+1, y+2, r*.72, r*.72, sea)
    near = (p('M0 0H960V17Q514 5 278 33Q123 101 0 155Z')
            + p('M0 63L336 30Q230 171 267 361L202 337Q145 232 96 160L0 195Z')
            + p('M103 104L281 58 207 166 227 316Z', deep)
            + p('M0 380L166 409 290 387 372 439 589 460 798 413 960 362V480H0Z'))
    for x in (32, 116, 891, 938):
        near += group(line('M0 0L-24-55-12-118M-23-52L23-85 17-124M-19-79L-47-90-50-137', ink, 14),
                      f'translate({x} 451) rotate({x%37-20})')
    scene('marine', far, diver, near)

    # The chair runs above the hillside and the row of roofs at the water's edge.
    far = (bay + p('M0 166Q308 196 455 294L636 347 822 351 960 393V480H0Z', sky)
           + p('M0 166Q308 196 455 294L636 347 822 351 960 404V480H0Z', indigo)
           + line('M-8 206L968 103', deep, 6))
    for _ in range(64):
        x = rng.randrange(780)
        y = int(218+x*.21) + rng.randrange(5, 50)
        far += (rect(x, y, 24, 16, ice) + rect(x+16, y, 8, 16, sea)
                + p(f'M{x-3} {y}l11-9h13l6 9Z', deep))
    chair = (line('M431 160L469 155 480 171 347 211V332L429 381H650V199L480 171', ink, 14)
             + line('M481 169L374 199 613 199 481 169', sky, 5)
             + p('M326 198L471 153 647 174 693 202 562 223Z', snow)
             + p('M326 198L561 209 693 202 675 224 563 239 340 220Z', indigo)
             + p('M355 233L574 248 582 329 375 313Z', deep)
             + p('M375 313L582 329 657 304 641 339 568 364 368 341Z')
             + p('M375 312L584 306 657 304 568 337 368 322Z', sky)
             + line('M420 368L565 380 630 359', ice, 5)
             + line('M355 241L381 316 441 329M460 247L472 320 524 332M569 249L576 323 636 320', sea, 7)
             + line('M344 253L427 285 666 265 654 205', ink, 10))
    near = (p('M0 304L133 330 293 418 578 480H0ZM960 371L843 422 664 480H960Z')
            + palm(103, 234, .9) + palm(294, 413, .51)
            + p('M783 119L834 114 914 480H751Z') + p('M805 147L826 145 877 480H828Z', deep)
            + line('M699 131L960 104M742 126L807 195 936 107', ink, 20))
    for x in range(717, 960, 57):
        near += oval(x, 205-x*.105, 19, 19, ink) + oval(x, 205-x*.105, 10, 10, indigo)
    scene('tourism', far, chair, near)

    far = (bay + rect(207, 116, 45, 302, deep) + rect(215, 117, 29, 301, sky)
           + p('M137 147V98L780 134V149Z', indigo)
           + line('M145 103L224 12 253 103M228 15L331 109', deep, 4)
           + line('M139 149H785', ink, 9) + rect(118, 146, 72, 53, ink)
           + rect(252, 149, 65, 63, deep) + rect(257, 156, 49, 33, ice)
           + p('M0 402L242 320 512 337 749 439 960 421V480H0Z', deep)
           + p('M598 420L686 365 815 365 929 420Z', snow)
           + p('M598 420L686 365 753 420Z', indigo) + rect(617, 420, 281, 60, sky))
    for y in range(157, 380, 54):
        far += line(f'M211 {y}l37 27-37 27', indigo, 6)
    for x in range(164, 760, 55):
        far += line(f'M{x} 146l26 {-40+(x-164)//18}L{x+55} 146', sky, 4)
    beam = (line('M541 137V211M563 137V211M373 312L552 209 720 297', ink, 5)
            + rect(529, 192, 46, 32, deep, 6) + oval(552, 207, 9, 9, sky)
            + p('M284 288L789 264 789 323 284 377Z', deep)
            + p('M284 288L326 271 820 254 789 264Z', snow)
            + p('M284 304L789 275 789 310 284 353Z', sea)
            + p('M789 264L820 254V264L805 271V308L820 303V314L789 323Z')
            + line('M361 285L363 363M729 267L731 324', ink, 15)
            + line('M286 357L788 311', sky, 6))
    near = (line('M22 514L162-26M58-50L203 507M941 0L818 480M807-31L966 513', ink, 24)
            + p('M0 411L960 462V480H0Z'))
    for x in (33, 143, 868):
        near += rect(x, 0, 32, 480, ink) + rect(x+22, 0, 6, 480, indigo)
        for y in (106, 358):
            near += rect(x-12, y, 56, 41, deep, 5) + oval(x+13, y+21, 9, 9, sky)
    scene('construction', far, beam, near)


def city_scenes():
    # A socket extension crosses the belt drive beneath the bonnet.
    far = (rect(0, 0, 960, 480, 'url(#night)') + rect(0, 159, 960, 321, deep)
           + p('M0 260L205 151H751L960 260V480H0Z') + rect(220, 164, 470, 186, indigo, 30))
    for x in range(240, 676, 46):
        far += rect(x, 175, 23, 106, deep, 8) + rect(x+2, 175, 6, 88, sky, 3)
    for x in (61, 767):
        far += rect(x, 178, 137, 115, sea, 8)
        for y in (195, 232):
            far += rect(x+8, y, 121, 27, ink, 3) + rect(x+48, y+2, 42, 5, ice)
    far += line('M251 202L662 184A85 85 0 0 1 697 347L421 449Q367 468 327 427L190 335Q122 236 251 202Z', ink, 22)
    for x, y, r in ((248, 285, 76), (666, 268, 85), (391, 380, 70)):
        wheel = oval(0, 0, r, r, 'url(#steel)') + oval(0, 0, r-9, r-9, deep)
        for a in range(0, 360, 45):
            wheel += group(rect(-8, 17, 16, r-30, sea, 7), f'rotate({a})')
        far += group(wheel + oval(0, 0, 23, 23, sky) + oval(0, 0, 15, 15, ink), f'translate({x} {y})')
    middle = (rect(-22, 0, 44, 348, 'url(#steel)', 13) + rect(-31, 174, 62, 209, ink, 21)
              + rect(-26, 181, 52, 191, sea, 14) + oval(0, 0, 62, 62, ink)
              + oval(0, -6, 60, 60, 'url(#steel)') + oval(0, -6, 44, 44, deep)
              + p('M-32-6L-16-34H16L32-6 16 22H-16Z', sky) + oval(0, -6, 20, 20, ink))
    for y in range(210, 350, 14):
        middle += rect(-26, y, 52, 6, deep, 3)
    near = (p('M0 0H960V172L807 151 763 27H197L153 151 0 172Z')
            + line('M0 172L153 151 197 27H763L807 151 960 172', sky, 7)
            + line('M17 480L100 150M943 480L860 150', sea, 12))
    scene('trades', far, group(middle, 'translate(554 211) rotate(33)'), near)

    # The two counters share a view of the hills and a polished writing surface.
    desk = (group(coast(), 'translate(0 67) scale(1 .66)') + rect(0, 0, 960, 156, 'url(#night)')
            + rect(0, 150, 960, 11, ink) + rect(0, 252, 960, 228, 'url(#glass)')
            + line('M135 0V254M825 0V254', ink, 19) + line('M0 253H960', ice, 3))
    far = (desk + p('M190 227L780 227 881 449 92 449Z') + p('M190 216H775L869 432H106Z', sky)
           + p('M188 208Q360 174 472 218Q618 180 767 208L850 421Q645 385 472 427Q293 388 116 421Z', snow))
    for y in range(231, 398, 19):
        dx = (y-231)//3
        far += line(f'M{210-dx} {y}Q330 {y-27} 447 {y}M514 {y}Q640 {y-27} {756+dx} {y}', sky, 3)
    far += line('M364 201L333 398M588 203L611 396M472 218V426', sea, 4)
    middle = (p('M472 218Q610 104 735 154L813 344Q635 281 472 427Z', 'url(#steel)')
              + p('M472 218Q610 104 735 154L706 188Z', ice))
    for y in range(211, 358, 17):
        middle += line(f'M498 {y+17}Q624 {y-64} {726+(y-211)//3} {y-14}', indigo, 3)
    near = (group(p('M0 0H193L0 372ZM807 0H943L700 480H563ZM960 31V61L740 480H723Z', snow), '', .16)
            + rect(0, 444, 960, 36, ink) + rect(0, 443, 960, 6, ice)
            + line('M35 0V480M925 0V480', ink, 64) + line('M68 0V480M892 0V480', sky, 6))
    scene('office', far, middle, near)

    # A waterfront fashion shoot through an eight-blade aperture.
    far = (coast() + p('M0 0H960V170Q500 87 0 182Z', 'url(#night)') + line('M0 182Q500 87 960 170', deep, 10)
           + p('M0 385L960 349V480H0Z', deep) + palm(663, 199, .62))
    middle = (line('M318 411L355 333 394 411M355 340V194', ink, 8)
              + p('M245 170L335 136 417 185 387 269 304 277 244 220Z', deep)
              + p('M296 157L359 153 417 185 387 269 333 246Z', ice)
              + p('M316 169L356 164 403 191 381 252 343 237Z', snow)
              + oval(537, 185, 30, 35, ink) + oval(557, 193, 17, 24, deep)
              + p('M526 191L509 228 452 276 461 289 509 259 514 296 488 415H513L545 324 562 415H587L570 280 613 241 606 230 561 249 550 216 548 198Z')
              + p('M508 233L521 220 552 221 566 244 558 273Q584 311 633 351Q561 370 469 350L519 272Z', snow)
              + p('M519 272L538 276 507 357 469 350ZM555 280L584 359 633 351Z', sky)
              + line('M459 279L446 250M605 236L571 195', ink, 11))
    near = ''
    for a in range(0, 360, 45):
        blade = p('M205-82L205 235 730 408 724-186Z', deep if a % 90 else ink)
        near += group(blade + line('M205-82V235', indigo, 5), f'translate(480 240) rotate({a})')
    scene('sales', far, middle, near)

    far = (coast() + rect(0, 0, 960, 156, 'url(#night)') + rect(0, 152, 960, 11, deep)
           + p('M0 291H960V480H0Z', 'url(#steel)') + p('M323 364L731 332 860 361 525 404Z', deep)
           + rect(307, 174, 284, 153, snow, 5) + rect(307, 281, 284, 32, sea)
           + p('M602 209H717L762 278V342H595Z', indigo)
           + p('M618 219H706L743 278H618Z', ink) + p('M624 223H680L640 272H624Z', sky)
           + rect(615, 288, 32, 7, ice) + rect(736, 303, 26, 15, snow) + rect(306, 326, 465, 24, deep))
    for x in (382, 470, 682):
        far += oval(x, 342, 36, 36, ink) + oval(x, 342, 21, 21, ice) + oval(x, 342, 12, 12, sea)
    for x in range(325, 579, 21):
        far += rect(x, 183, 4, 90, ice)
    middle = rect(139, 403, 328, 39, deep) + rect(139, 403, 328, 10, ice)
    for x in (157, 330):
        middle += rect(x, 416, 114, 21, ink)
    for x, y in ((157, 305), (303, 305), (231, 207)):
        middle += (rect(x, y, 143, 96, indigo) + rect(x, y, 110, 96, sky)
                   + p(f'M{x} {y}l34-16h109v16Z', ice) + rect(x+47, y, 15, 96, deep)
                   + rect(x+70, y+52, 30, 29, snow) + rect(x+72, y+60, 23, 6, sea))
    near = ''
    for x in (0, 824):
        near += rect(x, 0, 136, 480, ink) + rect(x+14, 0, 108, 480, deep)
        for y in range(0, 480, 35):
            near += rect(x+14, y, 108, 6, indigo)
    scene('transport', far, middle, near)

    far = (group(coast(), 'translate(0 95) scale(1 .65)') + rect(0, 0, 960, 95, 'url(#night)') + rect(0, 91, 960, 10, deep)
           + p('M369 229H863L824 274H423Z', deep) + rect(449, 182, 325, 47, snow)
           + rect(521, 159, 193, 26, ice) + rect(631, 137, 37, 28, sea)
           + rect(0, 300, 960, 180, indigo) + p('M425 300H602L810 480H162Z', deep)
           + p('M490 480L505 399H523L531 480ZM509 373L513 319H519L522 373Z', ice))
    for y in (192, 209):
        for x in range(457, 762, 17):
            far += rect(x, y, 12, 8, indigo)
    for x in (702, 818, 934):
        far += rect(x, 258, 19, 136, deep) + rect(x, 291, 19, 31, snow)
    far += (rect(52, 138, 267, 282, sea) + rect(31, 122, 308, 32, ink)
            + rect(83, 175, 209, 106, 'url(#glass)') + rect(176, 175, 12, 106, ink)
            + p('M91 178H165L91 266ZM274 178H290L201 280H184Z', sky) + rect(56, 281, 254, 12, deep))
    middle = rect(201, 312, 662, 34, deep, 6) + rect(201, 310, 662, 30, snow, 5)
    for x in range(241, 815, 82):
        middle += p(f'M{x} 310h40l-20 30h-40Z', sea)
    near = (rect(145, 288, 107, 201, ink, 10) + rect(156, 293, 71, 190, indigo, 6)
            + oval(202, 326, 25, 25, ink) + oval(202, 326, 15, 15, ice)
            + p('M0 412L310 462 346 480H0ZM960 402L793 480H960Z'))
    scene('security', far, middle, near)

    far = (desk + p('M96 480L274 273H712L910 480Z', sea)
           + p('M137 480L282 269H697L857 480Z', snow) + rect(296, 290, 126, 12, indigo))
    for y in range(321, 461, 19):
        far += line(f'M{289-(y-321)//2} {y}H431', sky, 5)
    far += (line('M485 390a101 45 0 1 1 202 0a101 45 0 1 1-202 0Z', sea, 7)
            + p('M510 398L546 375 570 381 609 360 655 380 631 398 578 414 544 399Z', sea)
            + line('M528 390L552 385 586 393 637 376', snow, 4))
    middle = (rect(451, 289, 272, 41, deep, 13) + oval(587, 323, 136, 28, ink)
              + oval(587, 290, 136, 30, 'url(#steel)')
              + p('M509 290Q581 243 527 205Q473 137 587 132Q698 137 647 205Q593 243 665 290Q603 316 509 290Z', 'url(#glass)')
              + line('M530 181Q534 149 580 151', snow, 9) + rect(537, 251, 100, 14, sky, 6))
    near = (p('M0 418L194 480H0ZM960 245L759 480H960Z') + line('M888 309L773 457', sky, 10)
            + group(rect(0, 0, 291, 26, ink, 9) + rect(12, 3, 136, 5, sky)
                    + p('M286 0L330 13 286 26Z', indigo), 'translate(50 273) rotate(37)'))
    scene('government', far, middle, near)




def local_scenes():
    # The treatment room faces the bay. A jointed arm holds the examination light.
    window = (coast() + rect(0, 0, 144, 480, deep) + rect(818, 0, 142, 480, deep)
              + rect(142, 0, 15, 376, ice) + rect(805, 0, 15, 376, ice)
              + rect(0, 325, 960, 155, indigo) + rect(132, 320, 698, 12, snow))
    far = window + p('M170 303L760 303 960 465V480H0V412Z', 'url(#steel)')
    far += (rect(340, 357, 393, 65, deep, 22) + rect(337, 344, 397, 67, snow, 22)
            + rect(350, 351, 370, 50, sky, 16))
    for x in [414, 494, 574]:
        far += rect(x, 280, 52, 98, 'url(#glass)', 12) + rect(x+6, 270, 40, 23, ice, 5)
        far += rect(x, 313, 52, 40, snow) + rect(x+20, 319, 12, 28, sea) + rect(x+12, 327, 28, 12, sea)
    lamp = (line('M65 30L269 193 472 156', ink, 38) + line('M65 25L269 186 472 150', sky, 15)
            + oval(269, 193, 33, 33, deep) + oval(269, 193, 18, 18, ice)
            + oval(500, 171, 145, 71, 'url(#steel)') + oval(500, 193, 147, 62, deep)
            + oval(500, 193, 133, 54, sea) + oval(500, 193, 51, 29, snow))
    for a in range(0, 360, 45):
        lamp += oval(round(500+98*cos(radians(a))), round(193+34*sin(radians(a))), 17, 10, snow)
    near = (line('M-20 150C157 134 79 368 222 401S342 276 232 314', ink, 25)
            + oval(232, 314, 59, 51, ink) + oval(228, 308, 54, 49, 'url(#steel)')
            + oval(228, 308, 39, 34, deep) + oval(228, 308, 31, 27, sky)
            + p('M960 60Q816 214 783 480H960Z', ink))
    scene('health', far, lamp, near)

    # The two halves of the island rise above the classroom chart.
    far = (rect(0, 0, 960, 480, 'url(#night)') + rect(90, 22, 780, 420, sea, 8)
           + rect(100, 32, 760, 395, 'url(#glass)') + rect(0, 385, 960, 95, deep))
    for x in range(125, 860, 45):
        far += group(line(f'M{x} 32V390', sky), opacity=.35)
    for y in range(63, 390, 45):
        far += group(line(f'M100 {y}H860', sky), opacity=.35)
    island = 'M261 265L321 232 345 193 387 206 418 177 438 145 466 162 493 118 524 142 570 108 596 130 574 155 608 180 581 203 642 238 677 229 700 267 636 281 589 262 538 301 510 285 477 302 435 271 407 289 366 253 307 284Z'
    chart = (group(p(island, ink), 'translate(5 15)') + group(p(island, sky), 'translate(1 8)') + p(island, ice)
             + p('M366 236L420 188 454 200 490 155 528 192 554 180 601 239 509 266 470 250 447 264Z', sky)
             + p('M423 234L489 162 476 233 529 195 561 239 496 260Z', sea)
             + p('M726 91L739 143 770 155 739 165 726 215 714 165 678 155 714 143Z', snow))
    book = p('M40 421L411 390 484 411 559 380 905 411 954 480H0Z')
    for t in ['', 'translate(960 0) scale(-1 1)']:
        page = (p('M480 397Q333 289 161 338L26 466Q308 429 480 480Z', sky)
                + p('M480 397Q343 261 174 307L38 448Q324 396 480 470Z', snow))
        for y in range(0, 72, 14):
            page += line(f'M{189-y} {328+y}Q327 {306+y} 451 {392+y*.7}', sky, 4)
        book += group(page, t)
    scene('education', far, chart, book)

    chair = (rect(382, 298, 196, 23, ink, 10) + rect(465, 307, 30, 63, ice) + oval(480, 374, 88, 14, deep)
             + rect(394, 183, 172, 124, ink, 33) + rect(406, 193, 148, 100, 'url(#glass)', 29)
             + rect(353, 235, 42, 71, deep, 17) + rect(565, 235, 42, 71, deep, 17)
             + rect(376, 273, 208, 38, sea, 18) + rect(384, 276, 190, 12, sky, 6))
    far = window + group(chair, 'translate(300 30) scale(.84)') + rect(0, 399, 960, 82, ink)
    mirror = (rect(449, 290, 62, 223, ink, 30) + rect(460, 320, 13, 154, sea, 6)
              + oval(480, 237, 161, 166, ink) + oval(476, 232, 154, 160, 'url(#steel)')
              + oval(476, 232, 138, 143, deep) + oval(476, 232, 130, 134, 'url(#day)')
              + group(chair, 'translate(90 52) scale(.8)') + group(p('M353 254L514 106 551 124 373 302ZM390 322L573 145 582 156 401 332Z', snow), opacity=.43))
    near = (p('M0 472L867 391 960 422V480H0Z', deep) + line('M18 418L378 303M40 327L359 411', ice, 11)
            + oval(192, 362, 12, 12, sea))
    for x, y in [(59, 330), (49, 406)]:
        near += oval(x, y, 58, 39, ice) + oval(x, y, 43, 26, ink)
    scene('beauty', far, group(mirror, 'rotate(-12 480 237)'), near)

    garden = window + palm(257, 120, .8) + palm(698, 168, .58) + p('M0 405H960V480H0Z', sky)
    for x in [209, 267, 324, 645, 702, 760]:
        garden += oval(x, 332, 52, 47, deep) + oval(x-6, 317, 45, 33, sea)
    wet = group(rect(386, 0, 574, 480, ice), opacity=.56)
    rng = Random(10)
    for _ in range(90):
        x, y = rng.randrange(401, 952), rng.randrange(0, 480)
        wet += oval(x, y, 5, 8, sky) + oval(x-1, y-3, 3, 4, snow)
    wet += (rect(366, 60, 44, 359, ink, 6) + rect(382, 62, 23, 355, ice, 6)
            + p('M407 169L476 211V269L407 309Z', indigo) + rect(456, 217, 535, 41, ink, 15)
            + rect(460, 222, 530, 9, sky, 4))
    scene('cleaning', garden, wet, rect(0, 460, 960, 20, ink) + rect(0, 0, 19, 480, ink))

    far = coast() + palm(769, 112, .77)
    for x in range(50, 830, 163):
        far += (rect(x, 243, 153, 112, ice) + p(f'M{x-12} 245l86-62 92 62Z', deep)
                + rect(x+23, 267, 39, 79, indigo) + rect(x+85, 267, 43, 41, sea))
    bench = p('M126 331H804L980 480H-15Z', deep) + line('M56 408H902M110 354H835', sea, 4)
    for x, y, scale in [(298, 374, .77), (492, 404, 1.1), (668, 381, .61)]:
        pot = (oval(0, 0, 98, 17, ink) + p('M-42-172C-38-106-121-119-56-9Q0 10 56-9C121-119 38-106 42-172Z', 'url(#steel)')
               + oval(0, -172, 47, 13, ice) + oval(0, -172, 36, 8, deep)
               + line('M-77-89Q0-55 77-89M-77-68Q0-34 77-68', indigo, 9))
        bench += group(pot, f'translate({x} {y}) scale({scale})')
    awning = rect(0, 0, 960, 118, deep)
    for x in range(0, 960, 96):
        awning += p(f'M{x} 0h96v114q-48 67-96 0Z', ice if x%192 else indigo)
    scene('other', far, bench, awning)


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    harbour()
    aviation()
    lab()
    coast_scenes()
    city_scenes()
    local_scenes()
