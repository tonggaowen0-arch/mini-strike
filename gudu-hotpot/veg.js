// Shared symbols use a 100 × 100 coordinate system, with light from above left.
const vegArt = (() => {
  const ink = '#66301c';
  const path = (d, fill, stroke = 'none', w = 3) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const line = (d, color, w = 2) => path(d, 'none', color, w);
  const oval = (cx, cy, rx, ry, fill, stroke = 'none', w = 3) =>
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const group = (t, body) => `<g transform="${t}">${body}</g>`;
  const repeat = (n, draw) => Array.from({length:n}, (_, i) => draw(i)).join('');
  const paint = key => `url(#vg${key})`;
  function gradient(key, colors, coords = 'x1="0" y1="0" x2=".2" y2="1"') {
    const tag = coords.includes('cx=') ? 'radialGradient' : 'linearGradient';
    const stops = colors.split(' ');
    return `<${tag} id="vg${key}" ${coords}>` +
      stops.map((hex, i) => `<stop offset="${i/(stops.length-1)}" stop-color="#${hex}"/>`).join('') +
      `</${tag}>`;
  }
  const icon = (defs, art) =>
    `<defs>${defs}</defs><g stroke-linecap="round" stroke-linejoin="round">${art}</g>`;

  // Each column follows the visible half of an ellipse around the cob.
  function corn() {
    const ys = [16, 24, 36, 51, 66, 78, 84], xs = [0, 11, 17, 19, 17, 11, 0];
    const kernels = repeat(6, r => repeat(4, c => {
      const x = 21 + 14*c + xs[r], y = ys[r];
      const d = xs[r+1] - xs[r], h = ys[r+1] - y, m = d/2 + (r === 0 || r === 5 ? 2.3 : .9);
      return group(`translate(${x} ${y})`,
        path(`M2 0 Q7 -2 12 0 Q${16+m} ${h/2} ${12+d} ${h} Q${7+d} ${h+2} ${d+2} ${h} Q${m-1} ${h/2} 2 0Z`,
          paint(r < 2 ? 'sun' : r < 4 ? 'gold' : 'amber'), '#c36911', 1.05) +
        (r < 5 ? line(`M${m+3.4} ${h*.38}q1.2 -2 4.6 -1.7`, r < 3 ? '#fffbd3' : '#ffe479', 2.3) : '')
      );
    }));
    const body = 'M21 15C28 12 31 16 35 15Q42 12 49 15Q55 13 63 15Q71 12 78 15Q87 15 90 23Q96 28 95 36Q100 44 97 51Q99 59 95 67Q96 74 89 79Q84 86 77 86L21 85C-5 85 -5 15 21 15Z';
    return icon(
      gradient('sun','fffa82 ffda11 ffb200') + gradient('gold','fff65c ffcb0a ff9600') +
      gradient('amber','ffc216 ff980b e96b04') + gradient('core','ffffdd ffeeb0 ffc55d'),
      group('translate(3.25 3.25) scale(.935) rotate(-36 50 50)',
        path(body,'#e2810a',ink,3.4) + kernels +
        oval(21,50,19.7,34.6,paint('gold'),'#9f4f13',2) +
        group('translate(21 50) scale(.59 1)',
          repeat(12,i => group(`rotate(${30*i})`,
            path('M-5 -33Q0 -36 5 -33Q9 -31 5 -22Q0 -17 -5 -22Q-10 -30 -5 -33Z',
              i>3 && i<9 ? '#ffb215' : '#ffdf36','#d87a0b',1.5) +
            line('M-3 -30Q-2 -32 1 -31','#fff990',2.6)))) +
        oval(21,50,12.8,22.5,paint('core'),'#de8529',1.6) +
        line('M12 47Q13 33 20 32','#fffcea',3) +
        path('M18 49l4 -6 3 6 -4 6Z M24 58l1 -4 2 2 -1 4Z M16 56l2 2 -2 3 -1 -3Z','#f2a635') +
        line(body,ink,3.2))
    );
  }

  function bokChoy() {
    const green = '#345325';
    return icon(
      gradient('leaf','c6f542 6cd338 309735 19733b') +
      gradient('inner','daf65a 92de28 41a732 21803d') +
      gradient('stem','aff067 f9ffcc ffffe9 c4e69a','x1=".65" y1=".18" x2=".21" y2=".98"'),
      path('M21 73Q4 63 7 47C1 40 6 28 13 27C13 17 25 14 30 19C40 17 47 27 42 38Q53 60 21 73Z',paint('leaf'),green,3.1) +
      line('M23 63Q28 49 22 30M25 47L15 39M26 43L33 33','#c3f768',2.5) +
      path('M31 62Q19 42 32 27Q29 15 44 13C52 -1 63 5 67 11C77 8 86 17 81 27Q89 37 77 48Q59 71 31 62Z',paint('inner'),green,3.2) +
      line('M38 58Q49 35 66 21M48 41Q44 32 46 27M55 33Q65 33 71 30M42 51Q54 47 61 48','#cef96a',2.8) +
      line('M40 23Q40 19 47 19Q52 11 57 12','#f1ffab',4.2) +
      oval(36,30,2.6,2.3,'#e5ff80') +
      path('M37 76Q44 61 57 56Q60 42 72 44Q80 35 89 43Q99 48 93 58C99 69 90 78 82 78Q79 90 64 85Q43 92 37 76Z',paint('leaf'),green,3.2) +
      line('M44 76Q62 71 82 54M67 65Q74 67 81 65M62 68L66 57','#c8f457',2.8) +
      line('M74 51Q80 44 84 47','#edff95',3.6) +
      path('M8 80C7 68 19 65 21 44Q29 48 30 62Q39 51 53 41Q45 56 42 64Q52 62 65 65C54 68 53 88 34 93Q27 96 22 92Q11 95 8 80Z',paint('stem'),green,3.2) +
      path('M23 91C37 86 38 74 51 69Q46 86 32 91Z','#d5ed91') +
      line('M27 78Q28 68 31 61M42 64Q36 68 33 75','#8bc658',2.4) +
      line('M15 80Q14 75 18 70M22 85Q22 84 23 83','#fff',4.8)
    );
  }

  function mushroom() {
    const cap = 'M6 46C5 25 26 8 49 8C74 8 95 25 95 47C95 61 74 64 51 63C27 63 5 59 6 46Z';
    const score = 'M27 20Q45 28 49 28Q52 27 68 17L58 30L78 34L58 37L70 52L49 40L29 51L40 37L19 33L40 30Z';
    return icon(
      gradient('cap','ec9a53 c06633 8a4126 55201c','cx=".37" cy=".2" r=".83"') +
      gradient('gills','fffad3 fdda87 d18b50') +
      gradient('stalk','fffde5 ffedba d99662','x1=".2" y1=".5" x2=".94" y2=".74"'),
      group('rotate(-13 50 50)',
        oval(50,49,44.5,24,paint('gills'),ink,3.2) +
        repeat(12,i => {
          const a = (i+.5)*Math.PI/12;
          return line(`M50 47L${50+42*Math.cos(a)} ${49+21*Math.sin(a)}`,'#b66c3a',1.6);
        }) +
        path('M39 53C42 69 29 78 37 88Q44 96 60 90Q67 87 62 76Q54 66 61 52Z',paint('stalk'),ink,3.1) +
        path('M40 64L58 63L60 75Q51 69 39 77Z','#d99e60') +
        line('M43 82L44 77','#ffffee',4) + line('M55 84L53 77','#d7954d',2.3) +
        path(cap,paint('cap'),'#50201b',3.4) +
        path('M8 43Q12 54 48 56Q89 58 93 44Q97 62 51 61Q5 61 8 43','#5e241c') +
        group('translate(0 2)',path(score,'#772c1b','#6f311f',2.2)) +
        path(score,'#fff3c7','#803417',1.6) +
        path('M28 47L44 35L26 33L46 32L34 25L49 31L63 22L52 33L70 34L51 36L61 44L49 37Z','#ffdb92') +
        line('M17 29Q18 25 23 23M27 19L30 17','#ffcd82',4.5) +
        line('M74 23L78 26M19 45L22 47M78 47L81 45','#e58a51',2.8) +
        oval(36,15,2,1.7,'#ffe29c') + oval(13,36,2.7,2.2,'#ffb85f'))
    );
  }

  function lotus() {
    const rim = 'M0 -46Q14 -48 20 -42Q36 -41 42 -20Q50 -11 45 3Q48 18 32 32Q19 47 6 45Q-12 50 -22 41Q-38 37 -42 20Q-51 8 -45 -7Q-47 -23 -32 -32Q-24 -44 -10 -43Q-6 -46 0 -46Z';
    const hole = 'M-8 -29C-10 -41 10 -41 8 -29C7 -21 5 -13 0 -13C-5 -13 -7 -21 -8 -29Z';
    return icon(
      gradient('rose','bd563c f49c77 e67156 b84e3c','x1="0" y1="1" x2="1" y2="1"') +
      gradient('root','fffae1 ffe3be ffb68f') +
      gradient('pores','8b372a b55136 ec8a65'),
      group('translate(48 44.5) rotate(-23) scale(.95 .8)',
        group('translate(0 15)',path(rim,paint('rose'),ink,3.6)) +
        path('M-45 3L-46 21Q-45 34 -36 40L-34 25Z M45 0L45 24L38 30L38 16Z','#cc6247') +
        line('M-45 5Q-48 13 -44 27M45 -1Q48 12 45 22',ink,3.4) +
        line('M-23 41L-22 54M7 45L9 57M29 35L30 47','#b94e3a',2.2) +
        line('M-14 46L-14 54M18 44L18 51','#ffbc8b',3.4) +
        path(rim,paint('root'),ink,3.4) +
        line('M-38 -19Q-32 -34 -16 -36M-9 -38L-5 -40','#fff',4.3) +
        repeat(8,i => group(`rotate(${i*45+10})`,
          path(hole,paint('pores'),'#a34734',2.2) +
          path('M-6 -31C-5 -39 7 -38 6 -30Q5 -19 0 -17Q-5 -18 -6 -31Z','#853426') +
          line('M-7 -25Q-5 -12 0 -12','#fff1d1',2.3))) +
        oval(0,0,6.7,6.7,'#933b2e','#bd624a',2.2) +
        line('M-4 3Q-1 6 3 4','#ed966b',2.8))
    );
  }

  function tofu() {
    const pore = ([x,y,a,b]) => oval(x,y+1.7,a,b,'#ffe69a') + oval(x,y,a,b,'#bd560d') +
      oval(x-.5,y-.6,a*.65,b*.65,'#9e410e');
    const onion = (x,y,angle) => group(`translate(${x} ${y}) rotate(${angle})`,
      path('M-9 0V5Q0 12 9 5V0Z','#40922b','#325523',2) +
      oval(0,0,9,5.3,'#a4e736','#35531c',2.1) +
      oval(0,0,4.8,2.3,'#427320') + line('M-6 -2L-3 -3','#f7ff9e',1.7));
    const block = 'M7 30Q9 23 17 21L38 12Q44 9 51 12Q64 13 83 21Q92 22 93 31L94 51Q95 66 90 71Q77 81 61 90Q56 94 47 90L16 78Q8 76 7 67Q4 45 7 30Z';
    return icon(
      gradient('crust','ffce46 ff9e19 e67412') + gradient('side','fda921 e8710b c35510') +
      gradient('puff','fff99e ffd053 fbaa24'),
      path(block,paint('crust'),ink,3.3) +
      path('M53 44Q66 38 92 26L94 63Q94 70 87 73L58 91L51 91Q49 73 53 44Z',paint('side')) +
      path('M8 28Q10 22 19 20L40 11Q51 9 82 20Q92 22 91 28L59 44Q51 48 42 44L13 34Q8 32 8 28Z',paint('puff')) +
      line('M8 29Q19 37 47 45Q52 47 62 42L91 27M53 46Q49 68 52 89','#b7540d',2.1) +
      line('M10 36Q23 44 41 47M56 49L72 41','#ffe875',3.2) +
      path('M8 58Q11 68 17 71L48 83Q55 85 64 80L90 64L88 70L58 90L47 90L12 77Z','#b5460c', 'none') +
      [[18,48,3,3.9],[29,53,2,2.5],[39,64,4.2,4.6],[25,65,3,2.3],[16,60,1.6,2.4],
       [35,75,2.1,1.8],[43,54,1.7,1.9],[62,69,2.8,3.5],[71,54,3.4,4.5],[81,61,1.9,2.7],
       [86,42,2.1,2.9],[24,27,3.8,2.5],[49,37,2.7,1.7],[77,25,3.3,2.1]].map(pore).join('') +
      line('M14 26Q17 24 22 23L33 18M23 32L30 35M13 41L12 46','#fff8c8',3.9) +
      line(block,ink,3.4) + onion(42,17,-23) + onion(59,20,25) + onion(38,26,18)
    );
  }

  function pumpkin() {
    const peel = 'M6 26L18 13Q26 10 44 17Q45 46 68 48L87 41Q91 42 95 60Q90 82 66 87Q51 95 34 83Q15 77 12 55Q3 46 6 26Z';
    const flesh = 'M7 27L18 14Q29 11 44 17Q41 37 54 43Q67 52 87 41L95 60Q81 75 63 74Q51 80 37 69Q20 65 18 49Q8 42 7 27Z';
    return icon(
      gradient('skin','43643a 17463a 092f31','x1=".25" y1=".8" x2=".9" y2=".2"') +
      gradient('flesh','ffef69 ffc31f ff8814') +
      gradient('meat','ffbc00 ff881b ef590f'),
      group('rotate(9 50 50)',path(peel,paint('skin'),ink,3.5) +
      path('M9 40Q16 51 19 49L23 65L18 63Z M27 63L35 69L40 82L34 79Z M43 72L50 74L54 87L47 86Z M67 70L73 70L70 83L65 86Z M83 66L88 63L83 75L79 78Z','#69913d') +
      line('M19 47L21 71M37 66L39 83M62 71L61 88M82 65L79 80','#0d302c',2.2) +
      path(flesh,paint('flesh'),ink,3) +
      path('M29 15L43 17Q43 38 55 43Q68 51 87 42L90 49Q81 58 70 57L67 61Q53 62 48 54Q33 51 34 36Q27 27 29 15Z',paint('meat')) +
      line('M14 29L24 20M15 37L18 42M26 52Q27 60 37 62M49 68Q54 71 60 69','#fff798',4.3) +
      line('M40 34Q47 50 62 51M71 52L81 49','#d6580f',2.4) +
      path('M42 39Q45 50 37 45Q34 40 42 39Z M53 51Q60 59 51 59Q45 54 53 51Z M69 56Q79 59 72 63Q64 63 69 56Z','#fff2a4','#cd6510',1.8) +
      line(peel,ink,3.5))
    );
  }
  return [corn(), bokChoy(), mushroom(), lotus(), tofu(), pumpkin()];
})();
