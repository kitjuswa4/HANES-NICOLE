/* envelope.js : original lace envelope design with flush fitting & lined open flap */
(function(){
  var W = 480, H = 340, FH = 228;
  var R = function(n){ return n.toFixed(1); };

  var defsBox = document.createElement('div');
  defsBox.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  defsBox.innerHTML =
    '<svg width="0" height="0" aria-hidden="true"><defs>' +
      '<linearGradient id="envBodyGrad" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#F7EFE0"/>' +
        '<stop offset="52%" stop-color="#E7D8BE"/>' +
        '<stop offset="100%" stop-color="#CDB999"/>' +
      '</linearGradient>' +
      '<linearGradient id="envRimGrad" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0%" stop-color="#FFFDF8"/>' +
        '<stop offset="55%" stop-color="#EFE2CA"/>' +
        '<stop offset="100%" stop-color="#C4AE8B"/>' +
      '</linearGradient>' +
      '<linearGradient id="envBackGrad" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#8A745B"/>' +
        '<stop offset="50%" stop-color="#766049"/>' +
        '<stop offset="100%" stop-color="#5E4B37"/>' +
      '</linearGradient>' +
      '<linearGradient id="flapLiningGrad" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#EFE3CD"/>' +
        '<stop offset="55%" stop-color="#E2D2B5"/>' +
        '<stop offset="100%" stop-color="#CBB692"/>' +
      '</linearGradient>' +
      '<pattern id="envFineGrid" width="7" height="7" patternUnits="userSpaceOnUse">' +
        '<path d="M0,3.5 L3.5,0 L7,3.5 L3.5,7 Z" fill="none" stroke="#B69E7D" stroke-width="0.55" stroke-opacity="0.42"/>' +
      '</pattern>' +
      '<pattern id="envCutoutMesh" width="8" height="8" patternUnits="userSpaceOnUse">' +
        '<rect width="8" height="8" fill="#6D5A47"/>' +
        '<path d="M0,0 L8,8 M8,0 L0,8" stroke="#EFE4D0" stroke-width="0.85" stroke-opacity="0.72"/>' +
      '</pattern>' +
      '<filter id="envEmb" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">' +
        '<feDropShadow dx="0.8" dy="1.6" stdDeviation="1.15" flood-color="#26150A" flood-opacity="0.52"/>' +
      '</filter>' +
      '<filter id="sealEmb" x="-25%" y="-25%" width="150%" height="160%">' +
        '<feDropShadow dx="0" dy="2.5" stdDeviation="2.2" flood-color="#1E0E06" flood-opacity="0.55"/>' +
      '</filter>' +
      '<radialGradient id="sealFace" cx="0.35" cy="0.3" r="0.85">' +
        '<stop offset="0%" stop-color="#FFFDF8"/>' +
        '<stop offset="65%" stop-color="#F2E6D0"/>' +
        '<stop offset="100%" stop-color="#D7C3A1"/>' +
      '</radialGradient>' +
    '</defs></svg>';
  document.body.insertBefore(defsBox, document.body.firstChild);

  function leaf(x, y, a, s){
    return '<use href="#leaf" transform="translate(' + R(x) + ',' + R(y) + ') rotate(' + R(a) + ') scale(' + R(s) + ')"/>';
  }

  function vine(a, c, b, n, s){
    var o = '<path d="M' + a[0] + ',' + a[1] + ' Q' + c[0] + ',' + c[1] + ' ' + b[0] + ',' + b[1] + '" fill="none" stroke="url(#envRimGrad)" stroke-width="1.7" stroke-linecap="round"/>';
    for (var k = 1; k <= n; k++){
      var t = k / (n + 1);
      var x = (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0];
      var y = (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1];
      var dx = 2 * (1 - t) * (c[0] - a[0]) + 2 * t * (b[0] - c[0]);
      var dy = 2 * (1 - t) * (c[1] - a[1]) + 2 * t * (b[1] - c[1]);
      o += leaf(x, y, Math.atan2(dy, dx) * 57.3 + (k % 2 ? 44 : -44), s * (1 - 0.18 * t));
    }
    var ang = Math.atan2(b[1] - c[1], b[0] - c[0]) * 57.3 + 90;
    return o + '<use href="#bud" transform="translate(' + b[0] + ',' + b[1] + ') rotate(' + R(ang) + ') scale(' + R(s) + ')"/>';
  }

  function flower(x, y, s, rot){
    var o = '<g transform="translate(' + R(x) + ',' + R(y) + ') rotate(' + R(rot || 0) + ') scale(' + R(s) + ')">';
    [0, 60, 120, 180, 240, 300].forEach(function(a){
      o += '<use href="#leaf" transform="rotate(' + a + ') translate(11,0) scale(0.92)"/>';
    });
    o += '<use href="#samp" scale="1.05"/>';
    o += '<circle r="4.2" fill="#FFFDF8" stroke="#6E5840" stroke-width="0.6"/>';
    o += '<circle r="1.6" fill="#6E5840"/>';
    return o + '</g>';
  }

  function eyeletRow(x1, x2, y, r){
    var step = r * 2.35;
    var count = Math.floor((x2 - x1) / step);
    var startX = x1 + ((x2 - x1) - count * step) / 2;
    var o = '<rect x="' + R(x1 - 4) + '" y="' + R(y - r - 1.5) + '" width="' + R(x2 - x1 + 8) + '" height="' + R(r * 2 + 3) + '" fill="#F8F1E3" stroke="#6E5840" stroke-width="0.6"/>';
    for (var i = 0; i <= count; i++){
      var cx = startX + i * step;
      o += '<circle cx="' + R(cx) + '" cy="' + R(y) + '" r="' + R(r) + '" fill="#EAE0CC" stroke="#5E4B3B" stroke-width="0.75"/>' +
           '<circle cx="' + R(cx) + '" cy="' + R(y) + '" r="' + R(r * 0.45) + '" fill="#6E5A47"/>';
    }
    return o;
  }

  function scallopCurve(p0, p1, p2, p3, steps, r){
    var pts = [], dPath = 'M' + R(p0[0]) + ',' + R(p0[1]);
    for (var i = 0; i <= steps; i++){
      var t = i / steps, mt = 1 - t;
      var x = mt*mt*mt*p0[0] + 3*mt*mt*t*p1[0] + 3*mt*t*t*p2[0] + t*t*t*p3[0];
      var y = mt*mt*mt*p0[1] + 3*mt*mt*t*p1[1] + 3*mt*t*t*p2[1] + t*t*t*p3[1];
      pts.push([x, y]);
      if (i > 0) dPath += ' L' + R(x) + ',' + R(y);
    }
    var o = '<path d="' + dPath + '" fill="none" stroke="url(#envRimGrad)" stroke-width="' + R(r * 1.55) + '" stroke-linecap="round"/>';
    for (var j = 1; j < pts.length; j++){
      var px = pts[j][0], py = pts[j][1];
      o += '<circle cx="' + R(px) + '" cy="' + R(py) + '" r="' + R(r) + '" fill="#F7EFE0" stroke="#6E5840" stroke-width="0.55"/>' +
           '<circle cx="' + R(px) + '" cy="' + R(py) + '" r="' + R(r * 0.36) + '" fill="#7A634A"/>';
    }
    return o;
  }

  function mir(s){ return '<g transform="translate(' + W + ',0) scale(-1,1)">' + s + '</g>'; }
  function put(id, h){ var e = document.getElementById(id); if (e) e.innerHTML = h; }

  /* ================= 1. FRONT POCKET (Flush Side Height y=84) ================= */
  var fd = 'M0,84 C65,90 155,156 240,202 C325,156 415,90 480,84 L480,340 L0,340 Z';

  var bottomCutouts =
    '<path d="M26,142 L68,128 L98,238 L56,252 Z" fill="url(#envCutoutMesh)" stroke="url(#envRimGrad)" stroke-width="2"/>' +
    '<ellipse cx="88" cy="292" rx="34" ry="17" transform="rotate(-14 88 292)" fill="url(#envCutoutMesh)" stroke="url(#envRimGrad)" stroke-width="2"/>' +
    '<path d="M132,334 A108,108 0 0,1 348,334" fill="none" stroke="url(#envCutoutMesh)" stroke-width="14"/>' +
    '<path d="M126,334 A114,114 0 0,1 354,334" fill="none" stroke="url(#envRimGrad)" stroke-width="4.5"/>' +
    '<path d="M154,334 A86,86 0 0,1 326,334" fill="none" stroke="url(#envCutoutMesh)" stroke-width="12"/>' +
    '<path d="M148,334 A92,92 0 0,1 332,334" fill="none" stroke="url(#envRimGrad)" stroke-width="4"/>' +
    '<path d="M174,334 A66,66 0 0,1 306,334" fill="none" stroke="url(#envRimGrad)" stroke-width="4"/>';

  var halfPocket =
    vine([226, 314], [140, 308], [16, 304], 8, 0.72) +
    vine([46, 294], [24, 224], [38, 126], 6, 0.64) +
    vine([92, 286], [78, 226], [96, 174], 5, 0.56) +
    flower(94, 200, 0.96, 12) +
    flower(44, 132, 0.74, 24) +
    flower(52, 266, 0.68, 16);

  var pocketScallops =
    scallopCurve([2, 84], [65, 90], [155, 156], [240, 202], 26, 3.6) +
    mir(scallopCurve([2, 84], [65, 90], [155, 156], [240, 202], 26, 3.6));

  var frontSvg =
    '<clipPath id="fc"><path d="' + fd + '"/></clipPath>' +
    '<g clip-path="url(#fc)">' +
      '<path d="' + fd + '" fill="url(#envBodyGrad)"/>' +
      '<path d="' + fd + '" fill="url(#envFineGrid)"/>' +
      '<g filter="url(#envEmb)">' +
        bottomCutouts +
        mir('<path d="M26,142 L68,128 L98,238 L56,252 Z" fill="url(#envCutoutMesh)" stroke="url(#envRimGrad)" stroke-width="2"/><ellipse cx="88" cy="292" rx="34" ry="17" transform="rotate(-14 88 292)" fill="url(#envCutoutMesh)" stroke="url(#envRimGrad)" stroke-width="2"/>') +
        halfPocket +
        mir(halfPocket) +
        flower(240, 262, 1.48, 0) +
        flower(186, 232, 0.58, 15) +
        flower(294, 232, 0.58, -15) +
        eyeletRow(6, 474, 333, 4.1) +
      '</g>' +
    '</g>' +
    '<g filter="url(#envEmb)">' + pocketScallops + '</g>';

  put('eFront', frontSvg);

  /* ================= 2. TOP FLAP (Flush Side Corners y=84) ================= */
  var td = 'M0,0 L480,0 L480,84 C415,92 325,162 240,208 C155,162 65,92 0,84 Z';

  var topCutouts =
    '<path d="M142,10 A98,98 0 0,0 338,10" fill="none" stroke="url(#envCutoutMesh)" stroke-width="15"/>' +
    '<path d="M135,10 A105,105 0 0,0 345,10" fill="none" stroke="url(#envRimGrad)" stroke-width="4.5"/>' +
    '<path d="M158,10 A82,82 0 0,0 322,10" fill="none" stroke="url(#envRimGrad)" stroke-width="4"/>' +
    '<path d="M48,14 L126,14 L108,52 L36,36 Z" fill="url(#envCutoutMesh)" stroke="url(#envRimGrad)" stroke-width="1.8"/>';

  var halfFlap =
    vine([222, 92], [148, 108], [32, 46], 7, 0.7) +
    vine([196, 134], [154, 138], [122, 114], 4, 0.52) +
    flower(78, 60, 0.88, 10) +
    flower(36, 30, 0.62, 22) +
    flower(152, 114, 0.62, 8);

  var flapScallops =
    scallopCurve([2, 84], [65, 92], [155, 162], [240, 208], 26, 3.6) +
    mir(scallopCurve([2, 84], [65, 92], [155, 162], [240, 208], 26, 3.6));

  var seal =
    '<g transform="translate(206,136)">' +
      '<svg width="68" height="86" viewBox="0 0 100 126" overflow="visible">' +
        '<g filter="url(#sealEmb)"><ellipse cx="50" cy="63" rx="46" ry="59" fill="url(#sealFace)"/></g>' +
        '<ellipse cx="50" cy="63" rx="44" ry="57" fill="none" stroke="#3E2518" stroke-width="1.8"/>' +
        '<ellipse cx="50" cy="63" rx="39" ry="52" fill="none" stroke="#9E7B4F" stroke-width="0.9"/>' +
        '<g fill="#3E2518" font-size="45" text-anchor="middle" style="font-family:\'Bodoni Moda\',Georgia,serif">' +
          '<text x="36" y="67">N</text>' +
          '<text x="64" y="84">H</text>' +
        '</g>' +
      '</svg>' +
    '</g>';

  var flapFrontSvg =
    '<clipPath id="tc"><path d="' + td + '"/></clipPath>' +
    '<g clip-path="url(#tc)">' +
      '<path d="' + td + '" fill="url(#envBodyGrad)"/>' +
      '<path d="' + td + '" fill="url(#envFineGrid)"/>' +
      '<g filter="url(#envEmb)">' +
        topCutouts +
        mir('<path d="M48,14 L126,14 L108,52 L36,36 Z" fill="url(#envCutoutMesh)" stroke="url(#envRimGrad)" stroke-width="1.8"/>') +
        halfFlap +
        mir(halfFlap) +
        flower(240, 86, 1.48, 0) +
        flower(240, 142, 0.56, 0) +
        eyeletRow(6, 474, 7, 4.1) +
      '</g>' +
    '</g>' +
    '<g filter="url(#envEmb)">' + flapScallops + '</g>' +
    seal;

  /* Inside lining of the flap (visible when opened upward) */
  var flapBackSvg =
    '<g clip-path="url(#tc)">' +
      '<path d="' + td + '" fill="url(#flapLiningGrad)"/>' +
      '<path d="' + td + '" fill="url(#envFineGrid)" opacity="0.5"/>' +
      '<path d="M6,6 H474 V79 C411,87 322,155 240,200 C158,155 69,87 6,79 Z" fill="none" stroke="#9E7B4F" stroke-width="1" stroke-opacity="0.55"/>' +
      '<path d="M0,0 H480 V8 H0 Z" fill="#4A321F" fill-opacity="0.18"/>' +
    '</g>' +
    '<g filter="url(#envEmb)">' + flapScallops + '</g>';

  /* ================= 3. ENVELOPE BACK ================= */
  var bd = 'M0,0 L480,0 L480,340 L0,340 Z';
  var backSvg =
    '<path d="' + bd + '" fill="url(#envBackGrad)"/>' +
    '<path d="M0,84 L190,196 M480,84 L290,196" stroke="#3D291A" stroke-width="1" stroke-opacity="0.35"/>';

  put('eFa', flapFrontSvg);
  put('eFb', flapBackSvg);
  put('eBack', backSvg);
})();