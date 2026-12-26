// Handcrafted illustrated New Year's SVG artwork (WebView 106 & lite-mode safe).
(function () {
  'use strict';
  var GOLD = '#F2C14E', GOLD_D = '#8C6414', NAVY = '#16204A', INK = '#0C1230';

  function svg(cls, w, h, vb, body) {
    return '<svg class="' + cls + '" width="' + w + '" height="' + h + '" viewBox="0 0 ' + vb + '" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + body + '</svg>';
  }
  function r1(n) { return Math.round(n * 10) / 10; }

  // One firework: long and short rays alternate, each ending in a spark. Radius is in local units.
  function burst(cx, cy, r, a, b, width) {
    var out = '', n = 16;
    for (var i = 0; i < n; i++) {
      var t = i / n * Math.PI * 2, long = i % 2 === 0, end = long ? r : r * 0.68, from = r * (long ? 0.3 : 0.24);
      var c = Math.cos(t), s = Math.sin(t), col = long ? a : b;
      out += '<path d="M' + r1(cx + c * from) + ' ' + r1(cy + s * from) + 'L' + r1(cx + c * end * 0.88) + ' ' + r1(cy + s * end * 0.88) + '" stroke="' + col + '" stroke-width="' + width + '" stroke-linecap="round"/>' +
        '<circle cx="' + r1(cx + c * end) + '" cy="' + r1(cy + s * end) + '" r="' + r1(width * 0.95) + '" fill="' + col + '"/>';
    }
    return out + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r1(width * 1.2) + '" fill="' + a + '"/>';
  }

  // Champagne flute, drawn upright from the rim (0,0) down to its foot (0,86).
  function flute(transform) {
    return '<g transform="' + transform + '">' +
      '<path d="M-12 0c-1 22 0 44 12 50C12 44 13 22 12 0z" fill="#FFFFFF" fill-opacity="0.72"/>' +
      '<path d="M-12 13c0 17 2 31 12 36 10-5 12-19 12-36q-6 4-12 0t-12 0z" fill="#F6CB5C"/>' +
      '<path d="M-12 13q6-4 12 0t12 0v5q-6 4-12 0t-12 0z" fill="#FFF3C9"/>' +
      '<circle cx="-4" cy="26" r="1.6" fill="#FFF8DF"/><circle cx="4" cy="31" r="1.9" fill="#FFF8DF"/><circle cx="-1" cy="39" r="1.5" fill="#FFF8DF"/><circle cx="6" cy="22" r="1.3" fill="#FFF8DF"/>' +
      '<path d="M-12 0c-1 22 0 44 12 50C12 44 13 22 12 0z" stroke="#5B6796" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M0 50v32" stroke="#5B6796" stroke-width="3" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="84" rx="12" ry="3.4" fill="#E6EAF7" stroke="#5B6796" stroke-width="1.8"/></g>';
  }

  // Striped party hat; the brim is centred on (0,0).
  function hat(transform) {
    return '<g transform="' + transform + '">' +
      '<path d="M0-44L-20 0q20 8 40 0z" fill="#D9437A" stroke="#7C1C42" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M-5-33q6 3 10 0l4 9q-9 5-18 0zM-14-13q14 7 28 0l4 9q-18 8-36 0z" fill="' + GOLD + '"/>' +
      '<circle cx="0" cy="-45" r="6.5" fill="#FFF3C9" stroke="' + GOLD_D + '" stroke-width="1.6"/></g>';
  }

  App.festiveArt = {
    // Today-screen scene: a clock at two minutes to midnight in a party hat, clinking champagne, fireworks.
    heroNewYear: function (year) {
      var ticks = '';
      for (var i = 0; i < 12; i++) {
        var t = i / 12 * Math.PI * 2, inner = i % 3 ? 34 : 30;
        ticks += '<path d="M' + r1(82 + Math.sin(t) * inner) + ' ' + r1(80 - Math.cos(t) * inner) + 'L' + r1(82 + Math.sin(t) * 37) + ' ' + r1(80 - Math.cos(t) * 37) + '" stroke="' + NAVY + '" stroke-width="' + (i % 3 ? 2 : 3.4) + '" stroke-linecap="round"/>';
      }
      return svg('festive-hero-svg', 228, 154, '232 158',
        burst(26, 36, 24, '#E0A52C', '#D9437A', 2.4) + burst(142, 26, 21, '#4C6FE0', '#E0A52C', 2.2) + burst(210, 34, 18, '#D9437A', '#8A63D8', 2) +
        '<ellipse cx="116" cy="150" rx="104" ry="6" fill="#0F1738" fill-opacity="0.16"/>' +
        '<circle cx="82" cy="80" r="47" fill="' + GOLD + '" stroke="' + GOLD_D + '" stroke-width="2.4"/>' +
        '<circle cx="82" cy="80" r="40" fill="#FFFCF2" stroke="' + GOLD_D + '" stroke-width="1.8"/>' + ticks +
        '<path d="M82 80L73 60" stroke="' + NAVY + '" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M82 80L76.5 48" stroke="' + NAVY + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<circle cx="82" cy="80" r="4.4" fill="#D9437A" stroke="#7C1C42" stroke-width="1.4"/>' +
        hat('translate(100 38) rotate(20) scale(.72)') +
        // Year ribbon
        '<path d="M26 118l-14-3 6 13-8 12 18 2zM138 118l14-3-6 13 8 12-18 2z" fill="#A92C5C" stroke="#7C1C42" stroke-width="1.8" stroke-linejoin="round"/>' +
        '<path d="M22 114q60 12 120 0v28q-60 12-120 0z" fill="#D9437A" stroke="#7C1C42" stroke-width="2" stroke-linejoin="round"/>' +
        '<text x="82" y="142" text-anchor="middle" font-family="Georgia, \'Noto Serif\', serif" font-size="25" font-weight="700" letter-spacing="3" fill="#FFF7E0">' + year + '</text>' +
        // Clinking glasses
        flute('translate(169 66) rotate(10)') + flute('translate(199 66) rotate(-10)') +
        '<path d="M184 58v-11M176 58l-6-8M192 58l6-8" stroke="#E0A52C" stroke-width="2.6" stroke-linecap="round"/>');
    },

    // Little firework badge for the countdown pills.
    miniFirework: function (size) {
      size = size || 22;
      return svg('i festive-mini', size, size, '32 32', burst(16, 16, 13, '#E0A52C', '#D9437A', 2.3));
    },

    // Party hat, horn and streamers (Chores card)
    partyCard: function () {
      return svg('festive-card-art', 82, 74, '84 76',
        '<ellipse cx="42" cy="70" rx="34" ry="4.5" fill="#0F1738" fill-opacity="0.16"/>' +
        '<path d="M10 14q8-6 10 2t10 2M66 8q-7 4-2 9t-3 9" stroke="#4C6FE0" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="50" y="6" width="5" height="5" transform="rotate(20 50 6)" fill="#D9437A"/><rect x="8" y="32" width="5" height="5" transform="rotate(35 8 32)" fill="#E0A52C"/><circle cx="74" cy="34" r="2.8" fill="#8A63D8"/>' +
        hat('translate(32 64) rotate(-8) scale(1.12)') +
        '<g transform="translate(47 63) rotate(-32)"><path d="M0-3L25-11v22L0 3z" fill="#4C6FE0" stroke="#22357F" stroke-width="2" stroke-linejoin="round"/><path d="M9-6v12M17-8.600v17.200" stroke="' + GOLD + '" stroke-width="3"/><ellipse cx="25" cy="0" rx="4.500" ry="11" fill="#22357F" stroke="' + GOLD + '" stroke-width="2"/><rect x="-7" y="-3" width="8" height="6" rx="2" fill="' + GOLD + '" stroke="' + GOLD_D + '" stroke-width="1.400"/></g>');
    },

    // Champagne on ice (Shopping card)
    champagneCard: function () {
      return svg('festive-card-art', 80, 78, '82 80',
        '<ellipse cx="41" cy="74" rx="28" ry="4.5" fill="#0F1738" fill-opacity="0.16"/>' +
        '<g transform="translate(44 42) rotate(20)"><path d="M-10 18V-4c0-9 5-9 5-17v-10H5v10c0 8 5 8 5 17v22z" fill="#1F6B48" stroke="#0D3A25" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M-6-34H6v13q-6 4-12 0z" fill="' + GOLD + '" stroke="' + GOLD_D + '" stroke-width="1.6"/><rect x="-10" y="-1" width="20" height="13" fill="#FFF7E0" stroke="' + GOLD_D + '" stroke-width="1.2"/><path d="M0 1l1.400 3 3.300.4-2.400 2.200.6 3.300L0 8.300l-2.900 1.600.6-3.300-2.400-2.200L-1.400 4z" fill="#E0A52C"/></g>' +
        '<path d="M19 44l7-8 9 5-3 9zM46 45l8-7 8 5-4 8z" fill="#D8ECFA" stroke="#7FA6C6" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<path d="M13 46h54l-7 26H20z" fill="#C3CBE0" stroke="#4F5B85" stroke-width="2" stroke-linejoin="round"/><path d="M21 51l4 16" stroke="#F4F7FF" stroke-width="4" stroke-linecap="round"/>' +
        '<rect x="10" y="43" width="60" height="7" rx="3.5" fill="#E9EDF8" stroke="#4F5B85" stroke-width="1.8"/>' +
        '<circle cx="9" cy="55" r="4" stroke="#4F5B85" stroke-width="2.2"/><circle cx="71" cy="55" r="4" stroke="#4F5B85" stroke-width="2.2"/>');
    },

    // Mirror ball (Lights card)
    discoCard: function () {
      var cols = ['#EEF2FF', '#B9C6F2', '#8FA2E6', '#F3C9DC', '#FBE3A4', '#C9B8F0'], tiles = '';
      for (var row = 0; row < 7; row++) {
        var y0 = -23 + row * 6.6, mid = y0 + 3.3, half = Math.sqrt(Math.max(0, 23 * 23 - mid * mid));
        for (var c = 0; c < 6; c++) {
          var a = Math.sin((c / 6 - 0.5) * Math.PI) * half, b = Math.sin(((c + 1) / 6 - 0.5) * Math.PI) * half;
          tiles += '<rect x="' + r1(a) + '" y="' + r1(y0) + '" width="' + r1(b - a) + '" height="6.6" fill="' + cols[(row * 5 + c * 2 + (row & c)) % 6] + '" stroke="#5B6796" stroke-width="0.9"/>';
        }
      }
      return svg('festive-card-art', 80, 78, '82 80',
        '<path d="M41 0v15" stroke="#5B6796" stroke-width="2"/><rect x="36" y="13" width="10" height="6" rx="2" fill="' + GOLD + '" stroke="' + GOLD_D + '" stroke-width="1.4"/>' +
        '<path d="M12 56L2 66M70 56l10 10M10 34L0 30M72 34l10-4" stroke="#E0A52C" stroke-width="2.6" stroke-linecap="round"/>' +
        '<g transform="translate(41 42)"><circle r="24" fill="#8FA2E6"/>' + tiles + '<circle r="24" stroke="#3D4A80" stroke-width="2.2"/></g>' +
        '<path d="M31 24l2 5.500 5.500 2-5.500 2-2 5.500-2-5.500-5.500-2 5.500-2zM67 10l1.500 4 4 1.500-4 1.500-1.500 4-1.500-4-4-1.500 4-1.500z" fill="#FFFFFF" stroke="#E0A52C" stroke-width="1"/>');
    },

    // Single large firework for the full-screen show.
    firework: function (size, a, b) { return svg('party-burst-svg', size, size, '200 200', burst(100, 100, 94, a, b, 3.4)); },

    // Clinking glasses that pop up in the corner.
    toast: function () {
      return svg('party-toast-svg', 190, 190, '120 120',
        burst(60, 20, 18, '#F2C14E', '#D9437A', 2) + flute('translate(44 36) rotate(12) scale(.98)') + flute('translate(76 36) rotate(-12) scale(.98)'));
    }
  };
})();
