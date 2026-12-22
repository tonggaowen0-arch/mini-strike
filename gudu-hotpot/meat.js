// Layered food illustrations. Each fragment belongs inside a 100 × 100 symbol.
const meatArt = (() => {
  const outline = '#642915';
  const path = (d, fill, stroke = 'none', weight = 3) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${weight}"/>`;
  const line = (d, colour, weight) => path(d, 'none', colour, weight);
  const oval = (x, y, rx, ry, fill, stroke = 'none', weight = 3) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${weight}"/>`;
  const group = (transform, content) => `<g transform="${transform}">${content}</g>`;
  const paint = id => `url(#mt${id})`;
  const ramp = (id, colours, radial = false) => {
    const tag = radial ? 'radialGradient' : 'linearGradient';
    const axis = radial ? 'cx=".32" cy=".24" r=".79"' : 'x2="0" y2="1"';
    return `<${tag} id="mt${id}" ${axis}>` +
      colours.split(' ').map(pair => {
        const [stop, colour] = pair.split('/');
        return `<stop offset="${stop}%" stop-color="#${colour}"/>`;
      }).join('') + `</${tag}>`;
  };
  const icon = (gradients, body) =>
    `<defs>${gradients}</defs><g stroke-linecap="round" stroke-linejoin="round">${body}</g>`;

  // Beef. Highlights follow the curve of each cylinder instead of the page.
  const roll =
    path('M0-19H53C71-19 71 19 53 19H0Z', paint('Rib'), outline) +
    path('M13-17.5Q24-15 29-8T45 1Q34 3 25-4T11-9ZM43-17.5Q54-12 55 0Q49-8 40-11L35-17.5Z', '#fff2dc') +
    path('M9 1Q22 4 27 10L37 17.6H24Q16 11 10 11ZM44 8L54 11Q59 12 62 8Q61 14 55 16Z', '#ffdbb9') +
    line('M32-16Q39-8 45-7M26 4Q37 12 47 13M20-6L24 2', '#fff5e2', 1.5) +
    line('M11-14Q27-16 35-14M46-14H52', '#fff5ee', 2.6) +
    oval(0, 0, 15, 19, paint('Rim'), outline, 2.7) +
    oval(0, 0, 11.5, 14.8, paint('Core')) +
    line('M-9 8C-2 20 12 10 8-4C6-14-5-14-7-4S2 8 3 1Q4-5 0-4', '#ffefdb', 3.1) +
    line('M-11-6Q-9-12-5-14', '#fff', 2.4);
  const beef = icon(
    ramp('Rib', '0/f77983 19/ffa39a 49/ff5361 74/ec2942 100/ad162f') +
    ramp('Rim', '0/fff9e9 60/ffe8c7 100/ffb286') +
    ramp('Core', '0/ac1936 69/f03b4b 100/ff7a70'),
    group('translate(20 45) rotate(-22)', roll) +
    group('translate(32 75) rotate(-22)', roll)
  );

  // Curled prawn with a split tail fan and pale bands between segments.
  const shrimp = icon(
    ramp('Shrimp', '0/ffde91 23/ffad4f 56/ff8532 84/f84c1c 100/cf351d', true) +
    ramp('Fan', '0/ffac43 42/ff6621 100/d9311c'),
    path('M66 66Q74 51 88 47Q95 45 94 53Q93 61 87 65Q98 68 96 75Q94 80 82 79L69 76Z', paint('Fan'), outline) +
    line('M74 69L87 54M76 70L88 71', '#ffca6d', 2.9) +
    path('M76 42Q71 47 62 42Q55 37 49 41Q40 41 39 50Q36 57 43 63Q54 72 65 62Q71 57 75 64Q80 69 75 76Q72 84 61 86Q51 94 37 89Q23 89 17 78Q6 72 7 58Q1 44 9 33Q12 17 30 13Q41 3 57 9Q74 8 83 24Q88 33 76 42Z', paint('Shrimp'), outline, 3.3) +
    path('M60 40Q74 41 82 30Q80 37 75 41Q70 45 60 40M39 47Q42 33 58 38Q48 39 45 44ZM39 62Q54 72 68 63Q60 75 49 74Z', '#f04d19') +
    path('M58 10Q49 19 57 38Q41 25 51 9ZM30 15Q29 29 44 40Q24 35 24 17ZM10 33Q18 47 37 48Q18 56 7 40ZM8 59Q22 68 38 57Q24 76 10 67ZM18 78Q32 79 43 65Q39 80 25 84ZM38 88Q51 83 52 69Q58 82 47 89ZM62 84Q68 76 61 68Q71 69 68 81Z', '#ffe2b6') +
    line('M58 11Q52 18 56 30M30 16Q31 29 42 38M11 34Q19 45 35 47M10 59Q22 66 35 59M20 78Q30 78 40 69M39 87Q48 85 51 75M62 83Q66 77 63 71', '#dd4919', 2.1) +
    line('M66 16Q73 17 76 23M29 21Q37 15 44 16M15 37Q16 32 20 29M13 52L14 55', '#fff7cf', 4.3) +
    oval(23, 25, 2.4, 2.2, '#fff8db') +
    oval(41, 22, 2.1, 1.6, '#ffefd5')
  );

  // Build identical scallops on the front, rim, and underside of the fishcake.
  function scallops(count) {
    const polar = (n, r) => {
      const angle = n * Math.PI * 2 / count;
      return [Math.cos(angle) * r, Math.sin(angle) * r].map(x => +x.toFixed(2)).join(' ');
    };
    return 'M' + polar(0, 41) + Array.from({ length: count }, (_, i) =>
      'Q' + polar(i + .5, 53.3) + ' ' + polar(i + 1, 41)).join('') + 'Z';
  }
  const rim = scallops(13);
  const cake = icon(
    ramp('Edge', '0/ff89a1 40/ff7f94 100/e55268') +
    ramp('Cake', '0/ffffff 65/fffcf1 100/ffdfa8', true) +
    ramp('Swirl', '0/ffabbc 42/ff72a6 100/f43876'),
    group('translate(48 44) rotate(-21) scale(1 .87)',
      group('translate(0 12)', path(rim, paint('Edge'), outline, 3.5)) +
      group('translate(0 5)', path(rim, '#fd8799', outline, 2.2)) +
      path(rim, paint('Cake'), outline, 3.2) +
      line('M-18 26C-1 39 24 30 30 12C40-20 9-39-15-28C-40-17-34 18-9 21C17 24 24-5 8-13C-5-20-18-6-10 4Q-6 9 0 4', '#ffcec5', 12.8) +
      line('M-18 25C-1 38 24 29 30 11C40-21 9-40-15-29C-40-18-34 17-9 20C17 23 24-6 8-14C-5-21-18-7-10 3Q-6 8 0 3', paint('Swirl'), 10.2) +
      line('M-28-13Q-23-25-12-28M-6-30L-3-30M-6-13Q-2-16 3-15', '#ffe1e4', 3.3)
    )
  );

  // The underside of each hot dog curl shows its lighter cut surface.
  const sausage = icon(
    ramp('Frank', '0/ffb095 20/ff6e4d 54/f83828 84/ce2020 100/9e1719', true) +
    ramp('Tips', '0/b21b1e 58/f73b20 100/ff7437') +
    ramp('Cut', '0/ffbb67 100/fb692f'),
    group('translate(3 -1) rotate(13 50 50)',
      path('M22 42Q18 55 6 57Q-1 58 4 66Q10 76 31 69L47 57L75 72Q88 81 96 65Q98 60 91 59Q82 58 78 42Z', paint('Tips'), outline) +
      path('M35 51L36 70Q35 81 46 84Q53 86 55 76L55 63L62 75Q73 87 80 78Q83 73 77 68L63 51Z', paint('Cut'), outline) +
      path('M23 33C23 13 39 5 51 5Q79 5 79 35V46Q79 64 90 68Q97 71 93 79Q86 91 71 79Q65 74 61 62Q60 71 67 84Q72 94 59 95Q40 96 39 68Q34 87 18 86C5 85 6 75 12 70Q23 63 23 33Z', paint('Frank'), outline, 3.3) +
      path('M39 61Q37 79 21 84Q31 85 39 69Q40 90 53 93Q43 81 47 61ZM58 60Q60 76 69 74Q63 66 63 60Z', '#a3181a') +
      path('M30 31Q47 27 61 14Q59 23 50 28Q41 34 30 31M37 46Q55 40 71 25Q69 35 58 41Q47 48 37 46', '#9e1819') +
      line('M33 32Q48 33 60 20M40 47Q56 48 69 33', '#ff9a52', 3.6) +
      line('M31 24Q34 15 44 13M29 40L29 43M27 62Q26 69 18 74M48 70Q48 78 55 84M74 62Q75 69 83 73', '#ffca87', 4) +
      oval(50, 12.5, 2.3, 2, '#fff3cd') +
      line('M33 21Q35 17 39 16', '#fff9d5', 2.6)
    )
  );

  // Three toasted fish balls. Rotate the flecks separately to keep lighting consistent.
  const crumbs =
    path('M-15 4Q-12 8-9 5Q-6 6-9 10L-8 12Q-13 13-15 4M6-11Q9-16 12-9Q9-7 6-11M3 9Q6 6 8 10T3 9', '#c26418') +
    oval(-6, 4, 1.3, 1.2, '#e18d1c') +
    oval(12, 4, 1.5, 2.1, '#ae5418') +
    line('M-2 13L1 12M8-6L12-4', '#ffdf72', 1.9);
  const ball = (x, y, turn) => group(`translate(${x} ${y})`,
    oval(0, 0, 20.5, 20, paint('Toast'), outline, 3.2) +
    group(`rotate(${turn})`, crumbs) +
    path('M-17 4Q-8 18 4 14Q13 11 18 3Q13 18 1 18Q-12 18-17 4', '#ffce46') +
    line('M-13-5Q-11-12-4-13', '#fff6c0', 4.8) +
    oval(2, -13, 2.1, 1.7, '#fffbd1')
  );
  const fishballs = icon(
    ramp('Toast', '0/fff6ac 36/ffd669 69/f2a136 85/ec7f1a 100/b75211', true),
    path('M5 88L85 10L96 4L91 16L12 95Q7 98 4 94Q2 91 5 88Z', '#e59b3e', outline) +
    line('M7 90L85 13', '#ffe4a8', 2.4) +
    ball(73.5, 26, 65) + ball(51, 48.5, -25) + ball(28, 70, 2)
  );

  const dumpling = icon(
    ramp('Flour', '0/fffef8 38/fff6d8 67/ffe09e 100/dfa051', true) +
    ramp('Pleats', '0/fffdf3 56/fff1c8 100/edb564') +
    ramp('Onion', '0/c3f64e 54/82d72e 100/409f31'),
    group('translate(-1 -5.1) scale(1 1.08) rotate(-16 50 50)',
      path('M4 55Q1 45 9 42Q12 28 24 29Q29 16 40 20Q48 9 59 19Q70 13 78 27Q91 28 91 42Q99 48 95 59Q98 67 87 74Q72 87 47 86Q19 85 8 70Q1 64 4 55Z', paint('Pleats'), outline, 3.3) +
      path('M6 55Q13 56 19 50Q28 44 33 38Q45 28 61 35L79 49Q88 57 94 54Q95 68 83 74Q66 85 46 84Q19 82 9 69Q5 63 6 55', paint('Flour')) +
      path('M9 43Q9 57 27 53Q15 51 15 41ZM23 29Q17 50 36 47Q25 41 30 26ZM40 20Q29 35 45 41Q39 29 47 20ZM58 19Q47 29 58 41Q55 28 66 22ZM78 28Q61 32 67 46Q74 35 82 35ZM91 43Q80 40 77 54Q85 48 93 51Z', '#dc9650') +
      path('M11 65Q39 86 83 66Q91 62 93 58Q91 73 66 79Q28 88 11 65', '#ffc75d') +
      line('M9 42Q8 53 20 54M24 29Q18 43 31 47M40 20Q33 33 43 40M59 19Q49 25 57 38M78 27Q65 31 67 43M91 42Q82 41 78 52', '#aa602d', 2.1) +
      line('M19 39Q17 43 21 46M32 29Q35 23 37 24M47 23Q50 18 54 20M64 25Q69 21 72 25M24 62Q29 67 41 68M47 68H50', '#fff', 4.3) +
      group('translate(43 52) rotate(-24)', path('M-6-4H7Q5 0 6 5H-6Q-4 0-6-4Z', paint('Onion'), '#50711b', 1.9) +
        line('M-2-1H4', '#e8ff94', 1.6)) +
      group('translate(58 57) rotate(37)', oval(0, 0, 7, 4.6, '#94db3a', '#487526', 1.8) + oval(0, 0, 3.5, 1.6, '#fff8c8'))
    )
  );

  return [beef, shrimp, cake, sausage, fishballs, dumpling];
})();
