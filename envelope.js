/* envelope.js : minimalist cotton-rag & antique-gold foil wedding envelope
   with delicate scalloped lace trim and embossed H&N monogram seal. */
(function(){
  var W = 480, H = 340, FH = 228;
  var R = function(n){ return n.toFixed(1); };

  var defsBox = document.createElement('div');
  defsBox.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  defsBox.innerHTML =
    '<svg width="0" height="0" aria-hidden="true"><defs>' +
      /* Warm champagne cotton cardstock gradients */
      '<linearGradient id="paperFrontGrad" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#F7F0E2"/>' +
        '<stop offset="55%" stop-color="#ECE0C9"/>' +
        '<stop offset="100%" stop-color="#DECBA9"/>' +
      '</linearGradient>' +
      '<linearGradient id="paperFlapGrad" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#FAF4E8"/>' +
        '<stop offset="65%" stop-color="#EFE4CE"/>' +
        '<stop offset="100%" stop-color="#E2D2B3"/>' +
      '</linearGradient>' +
      /* Soft satin-taupe interior liner */
      '<linearGradient id="linerGrad" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#C8B496"/>' +
        '<stop offset="50%" stop-color="#B69F7E"/>' +
        '<stop offset="100%" stop-color="#9A8160"/>' +
      '</linearGradient>' +
      /* Antique gold foil trim gradient */
      '<linearGradient id="goldTrimGrad" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0%" stop-color="#D6B986"/>' +
        '<stop offset="50%" stop-color="#9E7B4F"/>' +
        '<stop offset="100%" stop-color="#7A5A34"/>' +
      '</linearGradient>' +
      /* Subtle studio lighting sheen */
      '<linearGradient id="studioSheen" x1="0.15" y1="0" x2="0.85" y2="1">' +
        '<stop offset="0%" stop-color="#FFFDF8" stop-opacity="0.34"/>' +
        '<stop offset="48%" stop-color="#FFFDF8" stop-opacity="0.02"/>' +
        '<stop offset="100%" stop-color="#2A160A" stop-opacity="0.14"/>' +
      '</linearGradient>' +
      '<linearGradient id="innerDepth" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#1E1008" stop-opacity="0.48"/>' +
        '<stop offset="50%" stop-color="#2A160A" stop-opacity="0.12"/>' +
        '<stop offset="100%" stop-color="#1E1008" stop-opacity="0.36"/>' +
      '</linearGradient>' +
      /* Subtle fine cotton-linen weave texture */
      '<pattern id="cottonWeave" width="6" height="6" patternUnits="userSpaceOnUse">' +
        '<path d="M0,3 H6 M3,0 V6" stroke="#8C7150" stroke-width="0.35" stroke-opacity="0.11"/>' +
      '</pattern>' +
      /* Gentle tactile shadow for delicate trims */
      '<filter id="softTrimShadow" x="-10%" y="-10%" width="120%" height="120%">' +
        '<feDropShadow dx="0" dy="1.4" stdDeviation="1.1" flood-color="#2A160A" flood-opacity="0.28"/>' +
      '</filter>' +
      /* Embossed oval seal relief */
      '<filter id="sealRelief" x="-30%" y="-30%" width="160%" height="170%">' +
        '<feDropShadow dx="0" dy="3.5" stdDeviation="3.2" flood-color="#1A0C05" flood-opacity="0.45"/>' +
      '</filter>' +
      '<radialGradient id="sealGrad" cx="0.35" cy="0.28" r="0.85">' +
        '<stop offset="0%" stop-color="#FFFDF8"/>' +
        '<stop offset="65%" stop-color="#F3E8D3"/>' +
        '<stop offset="100%" stop-color="#DFCDAE"/>' +
      '</radialGradient>' +
    '</defs></svg>';
  document.body.insertBefore(defsBox, document.body.firstChild);

  /* Dainty, fine pearl-and-scallop trim along the curved lip */
  function delicateScallopBezier(p0, p1, p2, p3, steps, r){
    var pts = [], dPath = 'M' + R(p0[0]) + ',' + R(p0[1]);
    for (var i = 0; i <= steps; i++){
      var t = i / steps, mt = 1 - t;
      var x = mt*mt*mt*p0[0] + 3*mt*mt*t*p1[0] + 3*mt*t*t*p2[0] + t*t*t*p3[0];
      var y = mt*mt*mt*p0[1] + 3*mt*mt*t*p1[1] + 3*mt*t*t*p2[1] + t*t*t*p3[1];
      pts.push([x, y]);
      if (i > 0) dPath += ' L' + R(x) + ',' + R(y);
    }
    var o = '<path d="' + dPath + '" fill="none" stroke="url(#goldTrimGrad)" stroke-width="1.6" stroke-linecap="round"/>';
    for (var j = 1; j < pts.length; j++){
      var px = pts[j][0], py = pts[j][1];
      o += '<circle cx="' + R(px) + '" cy="' + R(py) + '" r="' + R(r) + '" fill="#FAF3E6" stroke="#9E7B4F" stroke-width="0.55"/>';
    }
    return o;
  }

  /* Minimalist symmetrical botanical sprig for the lower pocket */
  function daintySprig(){
    return (
      '<g opacity="0.88">' +
        '<path d="M226,296 Q178,292 134,274" fill="none" stroke="url(#goldTrimGrad)" stroke-width="1.25" stroke-linecap="round"/>' +
        '<use href="#leaf" transform="translate(196,293) rotate(-152) scale(0.62)"/>' +
        '<use href="#leaf" transform="translate(174,288) rotate(148) scale(0.58)"/>' +
        '<use href="#leaf" transform="translate(154,281) rotate(-145) scale(0.54)"/>' +
        '<use href="#bud" transform="translate(132,273) rotate(-68) scale(0.68)"/>' +
      '</g>'
    );
  }

  function mir(s){ return '<g transform="translate(' + W + ',0) scale(-1,1)">' + s + '</g>'; }
  function put(id, h){ var e = document.getElementById(id); if (e) e.innerHTML = h; }

  /* ================= 1. FRONT POCKET (Clean Cotton Cardstock & Gold Frame) ================= */
  var fd = 'M0,84 C44,86 84,114 120,156 C156,198 194,222 240,224 C286,222 324,198 360,156 C396,114 436,86 480,84 L480,338 L0,338 Z';
  var fdInner = 'M11,95 C52,97 89,124 124,164 C159,204 196,232 240,234 C284,232 321,204 356,164 C391,124 428,97 469,95 L469,327 L11,327 Z';

  var pocketTrim =
    delicateScallopBezier([0, 84], [44, 86], [84, 114], [120, 156], 20, 2.3) +
    delicateScallopBezier([120, 156], [156, 198], [194, 222], [240, 224], 18, 2.4);

  var frontSvg =
    '<clipPath id="fc"><path d="' + fd + '"/></clipPath>' +
    '<g clip-path="url(#fc)">' +
      '<path d="' + fd + '" fill="url(#paperFrontGrad)"/>' +
      '<path d="' + fd + '" fill="url(#cottonWeave)"/>' +
      /* Double hairline stationery border */
      '<path d="' + fdInner + '" fill="none" stroke="url(#goldTrimGrad)" stroke-width="1.15" stroke-opacity="0.85"/>' +
      '<path d="' + fdInner + '" fill="none" stroke="#452C1F" stroke-width="0.45" stroke-opacity="0.32" transform="translate(0,3)"/>' +
      /* Dainty botanical accent & fine edge trim */
      '<g filter="url(#softTrimShadow)">' +
        daintySprig() +
        mir(daintySprig()) +
        '<circle cx="240" cy="296" r="2.6" fill="#FAF3E6" stroke="#9E7B4F" stroke-width="0.9"/>' +
        pocketTrim +
        mir(pocketTrim) +
      '</g>' +
      '<path d="' + fd + '" fill="url(#studioSheen)"/>' +
    '</g>' +
    '<path d="' + fd + '" fill="none" stroke="#FFFDF8" stroke-width="1" stroke-opacity="0.8"/>';

  put('eFront', frontSvg);

  /* ================= 2. CATHEDRAL ARCH FLAP & EMBOSSED SEAL ================= */
  var td = 'M0,0 L480,0 L480,84 C436,86 396,114 360,156 C324,198 286,222 240,224 C194,222 156,198 120,156 C84,114 44,86 0,84 Z';
  var tdInner = 'M11,11 L469,11 L469,73 C428,75 391,102 356,142 C321,182 284,210 240,212 C196,210 159,182 124,142 C89,102 52,75 11,73 Z';

  var flapTrim =
    delicateScallopBezier([0, 84], [44, 86], [84, 114], [120, 156], 20, 2.3) +
    delicateScallopBezier([120, 156], [156, 198], [194, 222], [240, 224], 18, 2.4);

  var seal =
    '<g transform="translate(201,132)">' +
      '<svg width="78" height="96" viewBox="0 0 100 124" overflow="visible">' +
        '<g filter="url(#sealRelief)"><ellipse cx="50" cy="62" rx="46" ry="58" fill="url(#sealGrad)"/></g>' +
        '<ellipse cx="50" cy="62" rx="44" ry="56" fill="none" stroke="#452C1F" stroke-width="1.5"/>' +
        '<ellipse cx="50" cy="62" rx="39" ry="51" fill="none" stroke="#9E7B4F" stroke-width="0.9"/>' +
        '<g fill="#452C1F" font-size="44" text-anchor="middle" style="font-family:\'Bodoni Moda\',Georgia,serif">' +
          '<text x="36" y="66">H</text>' +
          '<text x="64" y="83">N</text>' +
        '</g>' +
      '</svg>' +
    '</g>';

  var flapFrontSvg =
    '<clipPath id="tc"><path d="' + td + '"/></clipPath>' +
    '<g clip-path="url(#tc)">' +
      '<path d="' + td + '" fill="url(#paperFlapGrad)"/>' +
      '<path d="' + td + '" fill="url(#cottonWeave)"/>' +
      /* Double hairline stationery border */
      '<path d="' + tdInner + '" fill="none" stroke="url(#goldTrimGrad)" stroke-width="1.15" stroke-opacity="0.85"/>' +
      '<path d="' + tdInner + '" fill="none" stroke="#452C1F" stroke-width="0.45" stroke-opacity="0.32" transform="translate(0,-3)"/>' +
      /* Minimalist top flourish & curved lip trim */
      '<g filter="url(#softTrimShadow)">' +
        '<path d="M188,28 H228 M252,28 H292" stroke="url(#goldTrimGrad)" stroke-width="0.9" stroke-opacity="0.7"/>' +
        '<circle cx="240" cy="28" r="2.2" fill="#9E7B4F"/>' +
        flapTrim +
        mir(flapTrim) +
      '</g>' +
      '<path d="' + td + '" fill="url(#studioSheen)"/>' +
    '</g>' +
    '<path d="' + td + '" fill="none" stroke="#FFFDF8" stroke-width="1" stroke-opacity="0.75"/>' +
    seal;

  var flapBackSvg =
    '<g clip-path="url(#tc)">' +
      '<path d="' + td + '" fill="url(#linerGrad)"/>' +
      '<path d="' + td + '" fill="url(#cottonWeave)" opacity="0.6"/>' +
      '<path d="' + tdInner + '" fill="none" stroke="#FAF3E6" stroke-width="0.9" stroke-opacity="0.55"/>' +
      '<g filter="url(#softTrimShadow)">' +
        flapTrim +
        mir(flapTrim) +
      '</g>' +
      '<path d="' + td + '" fill="url(#innerDepth)" opacity="0.4"/>' +
    '</g>';

  var backSvg =
    '<path d="M0,0 L480,0 L480,338 L0,338 Z" fill="url(#linerGrad)"/>' +
    '<path d="M0,0 L480,0 L480,338 L0,338 Z" fill="url(#cottonWeave)" opacity="0.5"/>' +
    '<path d="M0,0 L480,0 L480,338 L0,338 Z" fill="url(#innerDepth)"/>';

  put('eFa', flapFrontSvg);
  put('eFb', flapBackSvg);
  put('eBack', backSvg);

  /* ===== Gift guide icon: matching minimalist envelope art ===== */
  function gift(s){ return s.replace(/id="fc"/g,'id="gfc"').replace(/url\(#fc\)/g,'url(#gfc)'); }
  put('gFront', gift(frontSvg));
  put('gFlap',  '<clipPath id="gtc"><path d="' + td + '"/></clipPath>' + flapBackSvg.replace(/url\(#tc\)/g,'url(#gtc)').replace(/url\(#softTrimShadow\)/g,'url(#gSoft)'));
  put('gBack',  backSvg);
})();