/* envelope.js : draws the 3D sculpted Venise/guipure lace envelope with open lattice mesh,
   deep curved scalloped pocket, cathedral arch flap, and embossed monogram seal. */
(function(){
  var W = 480, H = 340, FH = 228;
  var R = function(n){ return n.toFixed(1); };

  var defsBox = document.createElement('div');
  defsBox.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  defsBox.innerHTML =
    '<svg width="0" height="0" aria-hidden="true"><defs>' +
      /* Silk-cotton lace thread gradients */
      '<linearGradient id="laceThreadGrad" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#FAF3E4"/>' +
        '<stop offset="45%" stop-color="#E8D8BE"/>' +
        '<stop offset="100%" stop-color="#C8B18E"/>' +
      '</linearGradient>' +
      '<linearGradient id="laceCordGrad" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0%" stop-color="#FFFDF8"/>' +
        '<stop offset="55%" stop-color="#EFE2CA"/>' +
        '<stop offset="100%" stop-color="#BEA582"/>' +
      '</linearGradient>' +
      '<linearGradient id="laceBackGrad" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#8A7254"/>' +
        '<stop offset="50%" stop-color="#A88F6E"/>' +
        '<stop offset="100%" stop-color="#765F43"/>' +
      '</linearGradient>' +
      /* Studio directional lighting & sheen */
      '<linearGradient id="studioSheen" x1="0.15" y1="0" x2="0.85" y2="1">' +
        '<stop offset="0%" stop-color="#FFFDF8" stop-opacity="0.32"/>' +
        '<stop offset="42%" stop-color="#FFFDF8" stop-opacity="0.04"/>' +
        '<stop offset="78%" stop-color="#1E1008" stop-opacity="0.16"/>' +
        '<stop offset="100%" stop-color="#120904" stop-opacity="0.34"/>' +
      '</linearGradient>' +
      '<linearGradient id="innerDepth" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#140A04" stop-opacity="0.72"/>' +
        '<stop offset="45%" stop-color="#24140A" stop-opacity="0.25"/>' +
        '<stop offset="100%" stop-color="#140A04" stop-opacity="0.55"/>' +
      '</linearGradient>' +
      /* Fine bridal bobbinet / diamond lattice mesh */
      '<pattern id="bobbinetMesh" width="9" height="9" patternUnits="userSpaceOnUse">' +
        '<path d="M0,4.5 L4.5,0 L9,4.5 L4.5,9 Z" fill="none" stroke="#EFE3CC" stroke-width="0.95"/>' +
        '<circle cx="4.5" cy="0" r="0.85" fill="#FFF9EE"/>' +
        '<circle cx="0" cy="4.5" r="0.85" fill="#FFF9EE"/>' +
      '</pattern>' +
      /* Mask for true perforated see-through lace windows */
      '<mask id="lacePerforationMask">' +
        '<rect x="0" y="0" width="480" height="340" fill="white"/>' +
        /* Central arch lattice cutouts */
        '<path d="M156,334 A84,84 0 0,1 324,334 L302,334 A62,62 0 0,0 178,334 Z" fill="#2A2A2A"/>' +
        /* Left & right wing lattice windows */
        '<path d="M24,132 C56,144 82,172 96,214 L64,234 C52,198 34,174 14,164 Z" fill="#2A2A2A"/>' +
        '<path d="M456,132 C424,144 398,172 384,214 L416,234 C428,198 446,174 466,164 Z" fill="#2A2A2A"/>' +
        /* Lower side oval cutouts */
        '<ellipse cx="78" cy="292" rx="34" ry="20" transform="rotate(-18 78 292)" fill="#2A2A2A"/>' +
        '<ellipse cx="402" cy="292" rx="34" ry="20" transform="rotate(18 402 292)" fill="#2A2A2A"/>' +
      '</mask>' +
      '<mask id="flapPerforationMask">' +
        '<rect x="0" y="0" width="480" height="228" fill="white"/>' +
        '<path d="M132,12 A108,92 0 0,0 348,12 L322,12 A82,68 0 0,1 158,12 Z" fill="#2A2A2A"/>' +
        '<ellipse cx="86" cy="36" rx="28" ry="14" transform="rotate(24 86 36)" fill="#2A2A2A"/>' +
        '<ellipse cx="394" cy="36" rx="28" ry="14" transform="rotate(-24 394 36)" fill="#2A2A2A"/>' +
      '</mask>' +
      /* 3D Sculpted Embossed Relief Lighting Filter */
      '<filter id="laceRelief" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">' +
        '<feTurbulence type="fractalNoise" baseFrequency="1.45" numOctaves="2" seed="7" result="grain"/>' +
        '<feGaussianBlur in="SourceAlpha" stdDeviation="0.9" result="blur"/>' +
        '<feComposite in="grain" in2="blur" operator="arithmetic" k2="0.24" k3="1" result="bump"/>' +
        '<feDiffuseLighting in="bump" surfaceScale="2.4" diffuseConstant="1.22" lighting-color="#FFF9EE" result="light">' +
          '<feDistantLight azimuth="235" elevation="54"/>' +
        '</feDiffuseLighting>' +
        '<feComposite in="SourceGraphic" in2="light" operator="arithmetic" k1="0.88" k2="0.22" result="lit"/>' +
        '<feComposite in="lit" in2="SourceAlpha" operator="in" result="cut"/>' +
        '<feDropShadow in="cut" dx="0.8" dy="2.1" stdDeviation="1.35" flood-color="#1E1007" flood-opacity="0.72"/>' +
      '</filter>' +
      /* Wax / Cotton Seal 3D Relief */
      '<filter id="sealRelief" x="-30%" y="-30%" width="160%" height="170%">' +
        '<feDropShadow dx="0" dy="3.5" stdDeviation="3.2" flood-color="#1A0C05" flood-opacity="0.65"/>' +
      '</filter>' +
      '<radialGradient id="sealGrad" cx="0.35" cy="0.28" r="0.85">' +
        '<stop offset="0%" stop-color="#FFFDF7"/>' +
        '<stop offset="60%" stop-color="#F2E6D0"/>' +
        '<stop offset="100%" stop-color="#D7C3A1"/>' +
      '</radialGradient>' +
    '</defs></svg>';
  document.body.insertBefore(defsBox, document.body.firstChild);

  function leaf(x, y, a, s){
    return '<use href="#leaf" transform="translate(' + R(x) + ',' + R(y) + ') rotate(' + R(a) + ') scale(' + R(s) + ')"/>';
  }

  function vine(a, c, b, n, s){
    var o = '<path d="M' + a[0] + ',' + a[1] + ' Q' + c[0] + ',' + c[1] + ' ' + b[0] + ',' + b[1] + '" fill="none" stroke="url(#laceCordGrad)" stroke-width="2.1" stroke-linecap="round"/>';
    for (var k = 1; k <= n; k++){
      var t = k / (n + 1);
      var x = (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0];
      var y = (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1];
      var dx = 2 * (1 - t) * (c[0] - a[0]) + 2 * t * (b[0] - c[0]);
      var dy = 2 * (1 - t) * (c[1] - a[1]) + 2 * t * (b[1] - c[1]);
      o += leaf(x, y, Math.atan2(dy, dx) * 57.3 + (k % 2 ? 46 : -46), s * (1 - 0.22 * t));
    }
    var ang = Math.atan2(b[1] - c[1], b[0] - c[0]) * 57.3 + 90;
    return o + '<use href="#bud" transform="translate(' + b[0] + ',' + b[1] + ') rotate(' + R(ang) + ') scale(' + R(s * 1.05) + ')"/>';
  }

  function rosette(x, y, s, rot){
    var o = '<g transform="translate(' + R(x) + ',' + R(y) + ') rotate(' + R(rot || 0) + ') scale(' + R(s) + ')">';
    /* Outer scalloped halo */
    o += '<circle r="21" fill="none" stroke="url(#laceCordGrad)" stroke-width="2.4" stroke-dasharray="4.2 2.4"/>';
    o += '<circle r="17.5" fill="#E9D9BE" stroke="#7E6648" stroke-width="0.6"/>';
    [0, 60, 120, 180, 240, 300].forEach(function(a){
      o += '<use href="#leaf" transform="rotate(' + a + ') translate(11,0) scale(0.95)"/>';
    });
    o += '<use href="#samp" scale="1.05"/>';
    o += '<circle r="4.2" fill="#FFFDF8" stroke="#7E6648" stroke-width="0.65"/>';
    o += '<circle r="1.6" fill="#7E6648"/>';
    return o + '</g>';
  }

  /* Scalloped picot fan border along a straight segment */
  function scallopLine(x1, y1, x2, y2, r, flip){
    var L = Math.hypot(x2 - x1, y2 - y1);
    var n = Math.max(2, Math.round(L / (r * 2.1)));
    var ang = Math.atan2(y2 - y1, x2 - x1) * 57.3 + (flip ? 180 : 0);
    var o = '<path d="M' + R(x1) + ',' + R(y1) + ' L' + R(x2) + ',' + R(y2) + '" stroke="url(#laceCordGrad)" stroke-width="' + R(r * 1.4) + '" stroke-linecap="round"/>';
    for (var i = 0; i <= n; i++){
      var t = i / n;
      var x = x1 + (x2 - x1) * t;
      var y = y1 + (y2 - y1) * t;
      o += '<g transform="translate(' + R(x) + ',' + R(y) + ') rotate(' + R(ang) + ')">' +
           '<circle cx="0" cy="0" r="' + R(r) + '" fill="#F6ECDA" stroke="#786043" stroke-width="0.55"/>' +
           '<circle cx="0" cy="0" r="' + R(r * 0.42) + '" fill="#6E563B" stroke="#FFFDF7" stroke-width="0.55"/>' +
           '</g>';
    }
    return o;
  }

  /* Scalloped picot border following a cubic bezier curve */
  function scallopBezier(p0, p1, p2, p3, steps, r){
    var pts = [], dPath = 'M' + R(p0[0]) + ',' + R(p0[1]);
    for (var i = 0; i <= steps; i++){
      var t = i / steps, mt = 1 - t;
      var x = mt*mt*mt*p0[0] + 3*mt*mt*t*p1[0] + 3*mt*t*t*p2[0] + t*t*t*p3[0];
      var y = mt*mt*mt*p0[1] + 3*mt*mt*t*p1[1] + 3*mt*t*t*p2[1] + t*t*t*p3[1];
      pts.push([x, y]);
      if (i > 0) dPath += ' L' + R(x) + ',' + R(y);
    }
    var o = '<path d="' + dPath + '" fill="none" stroke="url(#laceCordGrad)" stroke-width="' + R(r * 1.55) + '" stroke-linecap="round"/>';
    for (var j = 0; j < pts.length; j++){
      var px = pts[j][0], py = pts[j][1];
      o += '<circle cx="' + R(px) + '" cy="' + R(py) + '" r="' + R(r) + '" fill="#F8EFE0" stroke="#765E42" stroke-width="0.6"/>' +
           '<circle cx="' + R(px) + '" cy="' + R(py) + '" r="' + R(r * 0.38) + '" fill="#6A5238" stroke="#FFFDF8" stroke-width="0.55"/>';
    }
    return o;
  }

  function mir(s){ return '<g transform="translate(' + W + ',0) scale(-1,1)">' + s + '</g>'; }
  function put(id, h){ var e = document.getElementById(id); if (e) e.innerHTML = h; }

  /* ================= 1. FRONT POCKET (Deep Curved Scalloped Neckline) ================= */
  var fd = 'M0,84 C44,86 84,114 120,156 C156,198 194,222 240,224 C286,222 324,198 360,156 C396,114 436,86 480,84 L480,338 L0,338 Z';

  /* Concentric architectural lace arches like INVITATION1.jpg */
  var arches =
    '<path d="M126,338 A114,114 0 0,1 354,338" fill="none" stroke="url(#laceCordGrad)" stroke-width="6.5"/>' +
    '<path d="M142,338 A98,98 0 0,1 338,338" fill="none" stroke="#7B6346" stroke-width="1.2" stroke-dasharray="3 3"/>' +
    '<path d="M168,338 A72,72 0 0,1 312,338" fill="none" stroke="url(#laceCordGrad)" stroke-width="5.5"/>' +
    '<path d="M186,338 A54,54 0 0,1 294,338" fill="none" stroke="#7B6346" stroke-width="1.1"/>';

  var halfPocket =
    vine([234, 330], [154, 316], [22, 298], 8, 0.82) +
    vine([56, 286], [16, 224], [30, 128], 7, 0.68) +
    vine([116, 294], [84, 226], [112, 168], 6, 0.58) +
    vine([164, 268], [188, 242], [218, 232], 4, 0.48) +
    rosette(92, 198, 1.05, 14) +
    rosette(38, 134, 0.76, 28) +
    rosette(144, 248, 0.72, 8) +
    rosette(36, 262, 0.66, 18) +
    scallopBezier([0, 84], [44, 86], [84, 114], [120, 156], 18, 5.2) +
    scallopBezier([120, 156], [156, 198], [194, 222], [240, 224], 16, 5.4);

  var frontSvg =
    '<clipPath id="fc"><path d="' + fd + '"/></clipPath>' +
    '<g clip-path="url(#fc)">' +
      /* Base fabric with perforated see-through mesh mask */
      '<g mask="url(#lacePerforationMask)">' +
        '<path d="' + fd + '" fill="url(#laceThreadGrad)"/>' +
      '</g>' +
      /* Fine bobbinet tulle netting across the entire pocket */
      '<path d="' + fd + '" fill="url(#bobbinetMesh)"/>' +
      /* 3D Sculpted Embossed Relief Layer */
      '<g filter="url(#laceRelief)">' +
        arches +
        halfPocket +
        mir(halfPocket) +
        rosette(240, 276, 1.55, 0) +
        rosette(240, 222, 0.85, 30) +
        rosette(188, 242, 0.62, 15) +
        rosette(292, 242, 0.62, -15) +
        scallopLine(8, 333, 472, 333, 4.2, false) +
        '<path d="M3,86 V334 M477,86 V334" stroke="url(#laceCordGrad)" stroke-width="3.2" fill="none"/>' +
      '</g>' +
      '<path d="' + fd + '" fill="url(#studioSheen)"/>' +
    '</g>' +
    '<path d="' + fd + '" fill="none" stroke="#FFFDF8" stroke-width="1.1" stroke-opacity="0.75"/>';

  put('eFront', frontSvg);

  /* ================= 2. CATHEDRAL ARCH SCALLOPED FLAP ================= */
  var td = 'M0,0 L480,0 L480,84 C436,86 396,114 360,156 C324,198 286,222 240,224 C194,222 156,198 120,156 C84,114 44,86 0,84 Z';

  var flapArches =
    '<path d="M124,4 A116,98 0 0,0 356,4" fill="none" stroke="url(#laceCordGrad)" stroke-width="6"/>' +
    '<path d="M152,4 A88,74 0 0,0 328,4" fill="none" stroke="url(#laceCordGrad)" stroke-width="4.5"/>';

  var halfFlap =
    vine([230, 88], [168, 114], [48, 24], 8, 0.76) +
    vine([196, 134], [154, 142], [118, 120], 4, 0.54) +
    vine([124, 62], [116, 34], [142, 12], 4, 0.48) +
    rosette(96, 56, 0.88, 12) +
    rosette(44, 24, 0.58, 24) +
    rosette(46, 66, 0.74, 16) +
    rosette(164, 108, 0.66, 6) +
    scallopBezier([0, 84], [44, 86], [84, 114], [120, 156], 18, 5.2) +
    scallopBezier([120, 156], [156, 198], [194, 222], [240, 224], 16, 5.4);

  var seal =
    '<g transform="translate(201,132)">' +
      '<svg width="78" height="96" viewBox="0 0 100 124" overflow="visible">' +
        '<g filter="url(#sealRelief)"><ellipse cx="50" cy="62" rx="46" ry="58" fill="url(#sealGrad)"/></g>' +
        '<ellipse cx="50" cy="62" rx="44" ry="56" fill="none" stroke="#452C1F" stroke-width="1.6"/>' +
        '<ellipse cx="50" cy="62" rx="39" ry="51" fill="none" stroke="#9E7B4F" stroke-width="0.85"/>' +
        '<g fill="#452C1F" font-size="44" text-anchor="middle" style="font-family:\'Bodoni Moda\',Georgia,serif">' +
          '<text x="36" y="66">H</text>' +
          '<text x="64" y="83">N</text>' +
        '</g>' +
      '</svg>' +
    '</g>';

  var flapFrontSvg =
    '<clipPath id="tc"><path d="' + td + '"/></clipPath>' +
    '<g clip-path="url(#tc)">' +
      '<g mask="url(#flapPerforationMask)">' +
        '<path d="' + td + '" fill="url(#laceThreadGrad)"/>' +
      '</g>' +
      '<path d="' + td + '" fill="url(#bobbinetMesh)"/>' +
      '<g filter="url(#laceRelief)">' +
        flapArches +
        halfFlap +
        mir(halfFlap) +
        rosette(240, 62, 1.65, 0) +
        rosette(240, 128, 0.92, 18) +
        scallopLine(6, 5, 474, 5, 4.0, true) +
      '</g>' +
      '<path d="' + td + '" fill="url(#studioSheen)"/>' +
    '</g>' +
    '<path d="' + td + '" fill="none" stroke="#FFFDF8" stroke-width="1" stroke-opacity="0.7"/>' +
    seal;

  var flapBackSvg =
    '<g clip-path="url(#tc)">' +
      '<path d="' + td + '" fill="url(#laceBackGrad)"/>' +
      '<path d="' + td + '" fill="url(#bobbinetMesh)" opacity="0.65"/>' +
      '<g filter="url(#laceRelief)">' +
        flapArches +
        rosette(240, 62, 1.45, 0) +
        scallopBezier([0, 84], [44, 86], [84, 114], [120, 156], 18, 4.8) +
        scallopBezier([120, 156], [156, 198], [194, 222], [240, 224], 16, 5.0) +
        mir(
          scallopBezier([0, 84], [44, 86], [84, 114], [120, 156], 18, 4.8) +
          scallopBezier([120, 156], [156, 198], [194, 222], [240, 224], 16, 5.0)
        ) +
      '</g>' +
      '<path d="' + td + '" fill="url(#innerDepth)" opacity="0.45"/>' +
    '</g>';

  var backSvg =
    '<path d="M0,0 L480,0 L480,338 L0,338 Z" fill="url(#laceBackGrad)"/>' +
    '<path d="M0,0 L480,0 L480,338 L0,338 Z" fill="url(#bobbinetMesh)" opacity="0.55"/>' +
    '<path d="M0,0 L480,0 L480,338 L0,338 Z" fill="url(#innerDepth)"/>';

  put('eFa', flapFrontSvg);
  put('eFb', flapBackSvg);
  put('eBack', backSvg);

  /* ===== Gift guide icon: same lace envelope art (own clip ids so it works after the intro is hidden) ===== */
  function gift(s){ return s.replace(/id="fc"/g,'id="gfc"').replace(/url\(#fc\)/g,'url(#gfc)'); }
  put('gFront', gift(frontSvg));
  put('gFlap',  '<clipPath id="gtc"><path d="' + td + '"/></clipPath>' + flapBackSvg.replace(/url\(#tc\)/g,'url(#gtc)').replace(/url\(#laceRelief\)/g,'url(#gSoft)'));
  put('gBack',  backSvg);
})();
