/* ==========================================================================
   script.js : how the invitation BEHAVES
   --------------------------------------------------------------------------
   You normally do not need to edit this file. Your details live in config.js.
   It runs after config.js and does these jobs, in order:
     3a  fills the text from config.js, draws the attire figures, builds the entourage,
         sets the map buttons and QR codes
     3b  the intro (tap to open), the scroll animations and the countdown
     3c  the RSVP form (saves to your Google Sheet)
   ========================================================================== */

/* ==========================================================
   3a) SCRIPTS: fill in the text from the settings
   ========================================================== */
const TZ = "Asia/Manila";
const wd = new Date(CONFIG.weddingDate);
const fmt = (o) => new Intl.DateTimeFormat("en-US", { timeZone: TZ, ...o }).format(wd);
const ord = (n) => { const s = ["th","st","nd","rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); };
const dayNum = parseInt(fmt({ day: "numeric" }), 10);
const two = (n) => String(n).padStart(2, "0");
const monthNum = two(parseInt(fmt({ month: "numeric" }), 10));
const yearShort = fmt({ year: "numeric" }).slice(-2);
const timeLong = (() => {
  const h = parseInt(fmt({ hour: "numeric", hour12: false }), 10) % 24, m = parseInt(fmt({ minute: "numeric" }), 10);
  const h12 = h % 12 || 12, part = h < 12 ? "morning" : (h < 18 ? "afternoon" : "evening");
  return h12 + ":" + two(m) + " in the " + part;
})();

const VALUES = {
  bride: CONFIG.bride, groom: CONFIG.groom, city: CONFIG.city, cityUpper: CONFIG.city.toUpperCase(),
  arrivalTime: CONFIG.arrivalTime, ceremonyTime: CONFIG.ceremonyTime,
  receptionTime: CONFIG.receptionTime, receptionEnd: CONFIG.receptionEnd,
  ceremonyName: CONFIG.ceremony.name, ceremonyAddress: CONFIG.ceremony.address,
  receptionName: CONFIG.reception.name, receptionAddress: CONFIG.reception.address,
  rsvpDeadline: CONFIG.rsvpDeadline,
  dateShort: fmt({ month: "long", day: "numeric", year: "numeric" }),
  dateLine: fmt({ weekday: "long" }) + ", the " + ord(dayNum) + " of " + fmt({ month: "long" }) + " " + fmt({ year: "numeric" }),
  ceremonyTimeLine: timeLong,
  contact1: CONFIG.contacts[0].name + " " + CONFIG.contacts[0].phone,
  contact2: CONFIG.contacts[1].name + " " + CONFIG.contacts[1].phone
};
document.querySelectorAll("[data-cfg]").forEach(el => { const v = VALUES[el.dataset.cfg]; if (v != null) el.textContent = v; });
document.title = CONFIG.groom + " & " + CONFIG.bride + " – Wedding Invitation";
// Safe helper: if you delete a section from index.html, the script simply skips it instead of breaking.
const setText = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
setText("introDate", monthNum + " . " + two(dayNum) + " . " + yearShort);
setText("sdM", monthNum);
setText("sdD", two(dayNum));
setText("sdY", yearShort);

/* ---------- Center the N+H monogram inside its oval ---------- */
function centerMono(){
  const g = document.getElementById("monoG"); if (!g || !g.getBBox) return;
  g.removeAttribute("transform");
  const b = g.getBBox();
  if (!b.width) return;
  g.setAttribute("transform", "translate(" + (50 - (b.x + b.width / 2)).toFixed(2) + " " + (62 - (b.y + b.height / 2)).toFixed(2) + ")");
}
centerMono();
window.addEventListener("load", centerMono);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(centerMono);

const esc = (t) => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));


/* ---------- Keep the names on the opening card on ONE line (shrinks to fit any phone) ---------- */
function fitNames(){
  const el = document.querySelector(".p-names"); if (!el) return;
  el.style.fontSize = ""; el.style.display = "block"; el.style.overflow = "visible";
  const box = el.parentElement, cs = getComputedStyle(box);
  const room = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  const inner = document.createElement("span"); inner.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;font:inherit";
  inner.innerHTML = el.innerHTML; el.appendChild(inner);
  let size = parseFloat(getComputedStyle(el).fontSize);
  while (inner.getBoundingClientRect().width > room && size > 10){ size -= 0.5; el.style.fontSize = size + "px"; }
  inner.remove();
}
fitNames();
window.addEventListener("load", fitNames);
window.addEventListener("resize", fitNames);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitNames);

/* ---------- Entourage ---------- */
(function renderEntourage(){
  const target = document.getElementById("entourageBody");
  if (!target) return;                       // entourage section was removed
  const E = ENTOURAGE, names = (a) => a.map(n => `<div class="nm">${esc(n)}</div>`).join("");
  const two = (hl, l, hr, r) => `<div class="cols"><div><div class="hd">${hl}</div>${names(l)}</div><div><div class="hd">${hr}</div>${names(r)}</div></div>`;
  const one = (h, cap, list) => `<div class="one"><div class="hd">${h}</div>${cap ? `<div class="cap" style="margin:0 0 4px">${cap}</div>` : ""}${names(list)}</div>`;
  const nmS = (t) => `<div class="nm" style="white-space:nowrap;font-size:clamp(.6rem,3.2vw,.8rem);letter-spacing:.04em">${esc(t)}</div>`;
  const stack = (h, cap, list, top) => `<div class="one"${top ? ` style="margin-top:${top}px"` : ""}><div class="hd">${h}</div>${cap ? `<div class="cap" style="margin:0 0 4px">${cap}</div>` : ""}${list.map(nmS).join("")}</div>`;
  const pairs = E.principal.map(p => `<div class="nm">${esc(p[0])}</div>`).join("");
  const pairsR = E.principal.map(p => `<div class="nm">${esc(p[1])}</div>`).join("");
  target.innerHTML =
    (E.officiator ? one("Officiating Minister", "", [E.officiator]) : "") +
    (E.groomFull && E.brideFull ? (() => { const nm1 = (t) => `<div class="nm" style="white-space:nowrap;font-size:clamp(.6rem,3.2vw,.8rem);letter-spacing:.04em">${esc(t)}</div>`;
      return `<div class="one"><div class="hd">The Groom</div>${nm1(E.groomFull)}</div><div class="one" style="margin-top:16px"><div class="hd">The Bride</div>${nm1(E.brideFull)}</div>`; })() : "") +
    `<div class="cap">With love and the blessing of our beloved parents</div>` +
    two("Parents of the Groom", E.groomParents, "Parents of the Bride", E.brideParents) +
    `<div class="cap">To guide and support us with wisdom and love</div>` +
    `<div class="hd">Principal Sponsors</div><div class="cols"><div>${pairs}</div><div>${pairsR}</div></div>` +
    `<div class="cap" style="margin-top:30px">Secondary Sponsors</div>` +
    stack("Candle", "To light our path as we begin our forever", E.candle) +
    stack("Veil", "To clothe us in unity, protection, and devotion", E.veil, 16) +
    stack("Cord", "To bind us together in love and faithfulness", E.cord, 16) +
    `<div class="cap">To stand as our closest witnesses and steadfast support</div>` +
    two("Best Man", E.bestMen, "Maid of Honor", E.maidOfHonor) +
    `<div class="cap">To walk with us in joy, friendship, and celebration</div>` +
    stack("Groomsmen", "", E.groomsmen) +
    stack("Bridesmaids", "", E.bridesmaids, 16) +
    `<div class="cap">To scatter petals along our path</div>` +
    two("Flower Girls", E.flowerGirls, "Escorts", E.escorts) +
    `<div class="hd" style="margin-top:34px">Wedding Bearers</div>` +
    `<div style="margin-top:10px">` + one("Ring Bearer", "To carry the symbol of our love", [E.ringBearer]) + `</div>` +
    `<div style="margin-top:16px">` + one("Bible Bearer", "To carry the symbol of our faith", [E.bibleBearer]) + `</div>` +
    `<div style="margin-top:16px">` + one("Coin Bearer", "To carry the symbol of our treasure", [E.coinBearer]) + `</div>`;
})();


/* ---------- Attire illustrations (drawn in code, no images needed) ---------- */
const SKIN = "#E9C7A6", SKIN2 = "#DDB48F", HAIR = "#2B2420", BARONG = "#F1E5CB";
function man(o = {}) {
  const top = o.top || BARONG, pants = o.pants || "#1E1B19", bar = o.barong !== false, short = !!o.short;
  const edge = bar ? 'stroke="#CBBB98" stroke-width=".8"' : "";
  const end = short ? 74 : 100, hand = short ? 100 : 103;
  const collar = bar
    ? '<path d="M-6 33L0 41 6 33" fill="none" stroke="rgba(110,90,60,.45)" stroke-width="1"/><path d="M0 41V106" stroke="rgba(110,90,60,.35)" stroke-width=".9"/>'
    : `<path d="M-7 33L0 42 7 33" fill="${top}" stroke="rgba(0,0,0,.28)" stroke-width="1"/>`;
  const fore = short ? `<path d="M-24 ${end}L-22 ${hand}H-17L-18 ${end}Z" fill="${SKIN}"/><path d="M24 ${end}L22 ${hand}H17L18 ${end}Z" fill="${SKIN}"/>` : "";
  return `<g transform="translate(0 6)">
    <rect x="-3.5" y="29" width="7" height="7" fill="${SKIN2}"/>
    <path d="M-19 40Q-19 34 -9 33H9Q19 34 19 40L21 106H-21Z" fill="${top}" ${edge}/>
    <path d="M-19 40L-24 ${end}H-18L-13 46Z" fill="${top}" ${edge}/><path d="M19 40L24 ${end}H18L13 46Z" fill="${top}" ${edge}/>
    ${fore}
    <ellipse cx="-21" cy="${hand + 3}" rx="3.4" ry="5" fill="${SKIN}"/><ellipse cx="21" cy="${hand + 3}" rx="3.4" ry="5" fill="${SKIN}"/>
    ${collar}
    <path d="M-20 106H20L19 200H3L0 128L-3 200H-19Z" fill="${pants}"/>
    <ellipse cx="-11" cy="202" rx="9" ry="3.2" fill="#1a1512"/><ellipse cx="11" cy="202" rx="9" ry="3.2" fill="#1a1512"/>
    <ellipse cx="0" cy="20" rx="8.5" ry="10.5" fill="${SKIN}"/>
    <path d="M-9 19C-9 8 -4 5 0 5S9 8 9 19C6 14 3 13 0 13S-6 14 -9 19Z" fill="${HAIR}"/>
  </g>`;
}
function woman(o = {}) {
  const g = o.gown || "#C98C94", style = o.style || "gown", sleeve = o.sleeve || "cap", hair = o.hair || HAIR;
  const back = `<path d="M-12 16C-15 42 -12 64 -8 76H8C12 64 15 42 12 16Z" fill="${hair}"/>`;
  const head = `<ellipse cx="0" cy="20" rx="8" ry="10" fill="${SKIN}"/><path d="M-8 18C-8 8 -4 5 0 5S8 8 8 18C5 13 2.500 12 0 12S-5 13 -8 18Z" fill="${hair}"/>`;
  const arms = `<path d="M-14 42L-21 98H-16.500L-11 52Z" fill="${SKIN}"/><path d="M14 42L21 98H16.500L11 52Z" fill="${SKIN}"/>`;
  const neck = `<rect x="-3" y="29" width="6" height="8" fill="${SKIN2}"/><path d="M-13 38Q0 48 13 38L12 52H-12Z" fill="${SKIN}"/>`;
  let body = "";
  if (style === "slacks") {
    const pants = o.pants || "#1E1B19", top = o.top || "#7A4F3A";
    body = `${arms}${neck}
      <path d="M-13 44Q0 40 13 44L14 88H-14Z" fill="${top}"/>
      <path d="M-14 44L-22 70L-12 72Z" fill="${top}"/><path d="M14 44L22 70L12 72Z" fill="${top}"/>
      <path d="M-14 86H14L21 200H3L0 112L-3 200H-21Z" fill="${pants}"/>
      <ellipse cx="-12" cy="202" rx="9" ry="3.200" fill="#1a1512"/><ellipse cx="12" cy="202" rx="9" ry="3.200" fill="#1a1512"/>`;
  } else {
    const hem = style === "maxi" ? 190 : style === "cocktail" ? 152 : 206, spread = style === "maxi" ? 22 : style === "cocktail" ? 24 : 26;
    const sl = sleeve === "cap" ? `<path d="M-14 38L-24 60L-12 57Z" fill="${g}"/><path d="M14 38L24 60L12 57Z" fill="${g}"/>`
             : sleeve === "short" ? `<path d="M-14 38L-25 66L-13 64Z" fill="${g}"/><path d="M14 38L25 66L13 64Z" fill="${g}"/>`
             : `<path d="M-11 38L-9 52M11 38L9 52" stroke="${g}" stroke-width="2.500"/>`;
    const legs = style === "maxi" ? `<path d="M-8 188H-3V200H-8Z M3 188H8V200H3Z" fill="${SKIN}"/>`
               : style === "cocktail" ? `<path d="M-8 150H-3V200H-8Z M3 150H8V200H3Z" fill="${SKIN}"/><ellipse cx="-5.500" cy="202" rx="6" ry="3" fill="#1a1512"/><ellipse cx="5.500" cy="202" rx="6" ry="3" fill="#1a1512"/>` : "";
    body = `${arms}${neck}
      <path d="M-13 50Q0 44 13 50L11 82H-11Z" fill="${g}"/>
      <path d="M-11 78Q-15 120 -${spread} ${hem}H${spread}Q15 120 11 78Z" fill="${g}"/>
      <path d="M-3 82Q-8 140 -12 ${hem}H-1Q3 140 1 82Z" fill="rgba(0,0,0,.1)"/>
      <path d="M5 90Q9 140 14 ${hem}" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="1.200"/>
      ${sl}${legs}`;
  }
  return `<g transform="translate(0 6)">${back}${body}${head}</g>`;
}
const FIGS = {
  sponsors: [man(), woman({ gown: "#C98C94", sleeve: "cap" }), man(), woman({ gown: "#D9A3A6", sleeve: "cap" }), man(), woman({ gown: "#B97983", sleeve: "cap" })],
  entourage: [man(), woman({ gown: "#8E9A6C", sleeve: "strap" }), man(), woman({ gown: "#1F5A3F", sleeve: "strap" }), man(), woman({ gown: "#1D3A2C", sleeve: "strap" })],
  guests: [man({ barong: false, top: "#6E7A55", pants: "#1E1B19", short: false }), woman({ style: "gown", gown: "#6F7A4C", sleeve: "strap" }),
           man({ barong: false, top: "#A5805F", pants: "#CDBB9C", short: true }), woman({ style: "cocktail", gown: "#8A5A3B", sleeve: "short" }),
           man({ barong: false, top: "#3F5A4A", pants: "#1E1B19", short: true }), woman({ style: "cocktail", gown: "#9AA57A", sleeve: "strap" })]
};
document.querySelectorAll("[data-fig]").forEach(el => {
  const list = FIGS[el.dataset.fig] || [];
  el.insertAdjacentHTML("beforeend",
    `<svg viewBox="0 0 342 214" role="img" aria-label="Attire illustration">` + list.map((f, i) => f.replace("translate(0 6)", "translate(" + (31 + i * 56) + " 6)")).join("") + `</svg>`);
});

/* ---------- Maps + QR codes ---------- */
function mapUrl(v){
  return v.map || ("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(v.name + ", " + v.address));
}
[["Ceremony", CONFIG.ceremony], ["Reception", CONFIG.reception]].forEach(([key, v]) => {
  const url = mapUrl(v), box = document.getElementById("qr" + key), link = document.getElementById("map" + key);
  if (link) link.href = url;
  if (!box) return;                          // venues section was removed
  // The QR codes for the two map links above are already built into the page.
  // If you change a map link in CONFIG, the code is redrawn automatically (needs internet).
  if (box.dataset.url !== url && window.QRCode){
    box.innerHTML = "";
    try { new QRCode(box, { text: url, width: 150, height: 150, colorDark: "#35201A", colorLight: "#ffffff", correctLevel: QRCode.CorrectLevel.M }); }
    catch (e) { box.style.display = "none"; }
  }
});

/* ==========================================================
   3b) SCRIPTS: intro (closed perch -> open card perch -> swarm reveal) & countdown
   ========================================================== */
const intro    = document.getElementById("intro");
const env      = document.getElementById("envelope");
const main     = document.getElementById("invitation");
const envPerch = document.getElementById("envPerch");
const bfLayer  = document.getElementById("butterflyLayer");
const bfSwarm  = document.getElementById("bfSwarm");

/* Bilang ng segundo pagkatapos i-tap ang envelope bago dumagsa ang butterfly swarm papunta sa invitation */
const OPEN_HOLD_SECONDS = 5.2;

/* Batch 1: Mga paru-parong nakadapo habang NAKASARADO pa ang envelope */
const CLOSED_SPOTS = [
  { x: 16, y: 24, size: 54, rot: -24, palette: 0, lx: -140, ly: -110, ox: -220, oy: -260 },
  { x: 34, y: 15, size: 48, rot:  16, palette: 1, lx:  -80, ly: -140, ox: -140, oy: -310 },
  { x: 67, y: 17, size: 52, rot: -18, palette: 2, lx:   90, ly: -135, ox:  160, oy: -290 },
  { x: 85, y: 27, size: 56, rot:  28, palette: 3, lx:  145, ly:  -95, ox:  240, oy: -240 },
  { x: 39, y: 50, size: 50, rot: -30, palette: 1, lx: -110, ly:  -60, ox: -190, oy: -220 },
  { x: 61, y: 62, size: 62, rot:  22, palette: 0, lx:  120, ly:  -50, ox:  210, oy: -200 },
  { x: 20, y: 58, size: 60, rot:  18, palette: 2, lx: -150, ly:   40, ox: -250, oy: -170 },
  { x: 80, y: 56, size: 58, rot: -26, palette: 3, lx:  150, ly:   35, ox:  250, oy: -180 },
  { x: 15, y: 83, size: 52, rot: -14, palette: 0, lx: -140, ly:   95, ox: -230, oy: -140 },
  { x: 85, y: 81, size: 54, rot:  15, palette: 1, lx:  145, ly:   90, ox:  240, oy: -150 }
];

/* Batch 2: Mga paru-parong dadapo kapag NAKABUKAS na ang envelope at nakataas na ang card */
const OPEN_SPOTS = [
  { x: 27, y: -38, size: 54, rot: -24, palette: 0, lx: -120, ly: -110, ox: -210, oy: -250 },
  { x: 74, y: -36, size: 56, rot:  22, palette: 3, lx:  120, ly: -110, ox:  210, oy: -250 },
  { x: 11, y: -14, size: 64, rot: -28, palette: 2, lx: -150, ly:  -60, ox: -240, oy: -220 },
  { x: 89, y: -13, size: 62, rot:  26, palette: 1, lx:  150, ly:  -60, ox:  240, oy: -220 },
  { x: 11, y:  16, size: 56, rot:  20, palette: 0, lx: -155, ly:   20, ox: -250, oy: -190 },
  { x: 89, y:  18, size: 58, rot: -22, palette: 2, lx:  155, ly:   25, ox:  250, oy: -190 },
  { x: 21, y:  53, size: 68, rot:  24, palette: 1, lx: -135, ly:   80, ox: -220, oy: -170 },
  { x: 79, y:  54, size: 66, rot: -24, palette: 0, lx:  135, ly:   80, ox:  220, oy: -170 }
];

function spawnPerchedBatch(spots, groupName, baseDelay){
  if (!envPerch || !intro || location.hash) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  spots.forEach((spot, i) => {
    const b = document.createElement("div");
    b.className = "p-bfly";
    b.dataset.group = groupName;
    const artId = "#bfArt" + (spot.palette % 4);
    const landDelay = baseDelay + i * 0.08;

    b.style.setProperty("--px", spot.x + "%");
    b.style.setProperty("--py", spot.y + "%");
    b.style.setProperty("--sz", spot.size + "px");
    b.style.setProperty("--pr", spot.rot + "deg");
    b.style.setProperty("--lx", spot.lx + "px");
    b.style.setProperty("--ly", spot.ly + "px");
    b.style.setProperty("--lr", (spot.rot - 25) + "deg");
    b.style.setProperty("--ox", spot.ox + "px");
    b.style.setProperty("--oy", spot.oy + "px");
    b.style.setProperty("--or", (spot.ox > 0 ? 32 : -32) + "deg");
    b.style.setProperty("--land-delay", landDelay + "s");
    b.style.setProperty("--rest-flap", (1.35 + (i % 4) * 0.24) + "s");
    b.style.setProperty("--flap-delay", -(i * 0.22) + "s");
    b.innerHTML = `<svg viewBox="0 0 100 90" aria-hidden="true"><use href="${artId}"/></svg>`;

    envPerch.appendChild(b);

    setTimeout(() => {
      if (!b.classList.contains("scatter")) b.classList.add("resting");
    }, (landDelay + 1.05) * 1000);
  });
}

function scatterPerchedButterflies(groupName){
  if (!envPerch) return;
  const selector = groupName ? `.p-bfly[data-group="${groupName}"]` : ".p-bfly";
  const list = envPerch.querySelectorAll(selector);
  list.forEach((b, i) => {
    b.classList.remove("resting");
    b.style.setProperty("--scat-delay", (i * 0.025) + "s");
    b.style.setProperty("--scat-dur", (1.2 + (i % 4) * 0.12) + "s");
    void b.offsetWidth;
    b.classList.add("scatter");
  });
}

function createSwarmButterflyEl(cfg){
  const el = document.createElement("div");
  el.className = "bfly";
  const artId = "#bfArt" + (cfg.palette % 4);
  el.style.setProperty("--sz", cfg.size + "px");
  el.style.setProperty("--dur", cfg.dur + "s");
  el.style.setProperty("--delay", cfg.delay + "s");
  el.style.setProperty("--flap", cfg.flap + "s");
  el.style.setProperty("--flap-delay", cfg.flapDelay + "s");
  el.style.setProperty("--sx", cfg.sx);
  el.style.setProperty("--sy", cfg.sy);
  el.style.setProperty("--sr", cfg.sr + "deg");
  el.style.setProperty("--mx", cfg.mx);
  el.style.setProperty("--my", cfg.my);
  el.style.setProperty("--mr", cfg.mr + "deg");
  el.style.setProperty("--hx", cfg.hx + "px");
  el.style.setProperty("--hy", cfg.hy + "px");
  el.style.setProperty("--ex", cfg.ex);
  el.style.setProperty("--ey", cfg.ey);
  el.style.setProperty("--er", cfg.er + "deg");
  el.innerHTML = `<svg viewBox="0 0 100 90" aria-hidden="true"><use href="${artId}"/></svg>`;
  return el;
}

function launchButterflyTransition(){
  if (!bfLayer || !bfSwarm) return;
  bfSwarm.innerHTML = "";
  bfLayer.classList.add("active", "swirl");

  const frag = document.createDocumentFragment();
  const cols = 7, rows = 6;
  let idx = 0;

  for (let r = 0; r < rows; r++){
    for (let c = 0; c < cols; c++){
      idx++;
      const jitterX = ((idx * 37) % 13) - 6;
      const jitterY = ((idx * 53) % 13) - 6;
      const mx = (c / (cols - 1)) * 104 - 2 + jitterX;
      const my = (r / (rows - 1)) * 104 - 2 + jitterY;

      const fromCenter = idx % 2 === 0;
      const sx = fromCenter ? (44 + ((idx * 19) % 14)) : (mx < 50 ? -15 - (idx % 12) : 115 + (idx % 12));
      const sy = fromCenter ? (46 + ((idx * 23) % 14)) : (108 + (idx % 18));

      const ex = mx + (mx < 50 ? -24 - (idx % 20) : 24 + (idx % 20));
      const ey = -22 - ((idx * 11) % 28);

      frag.appendChild(createSwarmButterflyEl({
        palette: idx,
        size: 76 + ((idx * 19) % 52),
        dur: 2.35 + ((idx * 7) % 5) * 0.08,
        delay: ((idx * 13) % 18) * 0.018,
        flap: 0.22 + (idx % 5) * 0.035,
        flapDelay: -(idx * 0.05),
        sx: sx + "vw",
        sy: sy + "vh",
        sr: ((idx * 29) % 70) - 35,
        mx: mx + "vw",
        my: my + "vh",
        mr: ((idx * 41) % 60) - 30,
        hx: ((idx * 17) % 36) - 18,
        hy: -14 - (idx % 16),
        ex: ex + "vw",
        ey: ey + "vh",
        er: ((idx * 31) % 80) - 40
      }));
    }
  }

  for (let k = 0; k < 14; k++){
    const mx = 10 + ((k * 29) % 82);
    const my = 12 + ((k * 37) % 76);
    frag.appendChild(createSwarmButterflyEl({
      palette: k + 1,
      size: 108 + (k % 4) * 18,
      dur: 2.5,
      delay: 0.06 + (k % 7) * 0.03,
      flap: 0.26 + (k % 3) * 0.04,
      flapDelay: -(k * 0.09),
      sx: (48 + (k % 5) * 2) + "vw",
      sy: "54vh",
      sr: (k % 2 ? 25 : -25),
      mx: mx + "vw",
      my: my + "vh",
      mr: (k % 2 ? -18 : 18),
      hx: (k % 2 ? 16 : -16),
      hy: -20,
      ex: (mx + (mx < 50 ? -35 : 35)) + "vw",
      ey: "-28vh",
      er: (k % 2 ? -32 : 32)
    }));
  }

  bfSwarm.appendChild(frag);
}

function setupReveal(){
  if (!("IntersectionObserver" in window)) return;
  const items = document.querySelectorAll(".page .sec:not(.save) > *, .page footer > *");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.08 });
  items.forEach(el => { el.classList.add("rv"); io.observe(el); });
}
function revealInvitation(){
  intro.classList.add("leaving");
  main.classList.add("show");
  document.body.classList.remove("locked");
  window.scrollTo(0, 0);
}
let autoT = null, openPerchT = null, openedAt = 0;
function proceed(){
  if (intro.classList.contains("go")) return;
  clearTimeout(autoT);
  clearTimeout(openPerchT);
  intro.classList.add("go");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce){
    revealInvitation();
    intro.classList.add("gone");
    main.focus({ preventScroll: true });
    return;
  }
  scatterPerchedButterflies("open");
  launchButterflyTransition();
  setTimeout(revealInvitation, 1050);
  setTimeout(() => {
    intro.classList.add("gone");
    if (envPerch) envPerch.innerHTML = "";
    if (bfLayer) bfLayer.classList.remove("active", "swirl");
    if (bfSwarm) bfSwarm.innerHTML = "";
    main.focus({ preventScroll: true });
  }, 2800);
}
function openInvite(){
  if (intro.classList.contains("go")) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return proceed();
  if (!intro.classList.contains("open")){
    scatterPerchedButterflies("closed");
    intro.classList.add("open");
    openedAt = Date.now();
    openPerchT = setTimeout(() => {
      if (!intro.classList.contains("go")) spawnPerchedBatch(OPEN_SPOTS, "open", 0);
    }, 1450);
    autoT = setTimeout(proceed, OPEN_HOLD_SECONDS * 1000);
    return;
  }
  if (Date.now() - openedAt > 2600) proceed();
}
if (intro){
  spawnPerchedBatch(CLOSED_SPOTS, "closed", 0.35);
  intro.addEventListener("click", openInvite);
}
setupReveal();
if (!intro){ main.classList.add("show"); document.body.classList.remove("locked"); }
if (location.hash && intro){
  intro.classList.add("gone"); main.classList.add("show"); document.body.classList.remove("locked");
}

/* ---------- Countdown ---------- */
function tick(){
  const diff = new Date(CONFIG.weddingDate) - new Date();
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = two(v); };
  if (diff <= 0){ ["cdD","cdH","cdM","cdS"].forEach(id => set(id, 0)); return; }
  set("cdD", Math.floor(diff / 864e5)); set("cdH", Math.floor(diff / 36e5) % 24);
  set("cdM", Math.floor(diff / 6e4) % 60); set("cdS", Math.floor(diff / 1e3) % 60);
}
tick(); setInterval(tick, 1000);

/* ==========================================================
   3c) SCRIPTS: RSVP form
   ========================================================== */
(function setupRsvp(){
  if (!document.getElementById("rsvpForm")) return;      // RSVP section was removed
  const form = document.getElementById("rsvpForm"), extra = document.getElementById("extra");
  const seatMsg = document.getElementById("seatMsg"), seatPick = document.getElementById("seatPick"), guestSel = document.getElementById("guests");
  let seats = 0, seatsFor = "";            // seats allowed for the name that was checked
  const msg = document.getElementById("msg"), btn = document.getElementById("sendBtn");
  const box = document.getElementById("rsvpBox"), gate = document.getElementById("gate");
  const rsvpBtn = document.getElementById("rsvpBtn"), note = document.getElementById("rsvpNote");

  if (CONFIG.accessCode){
    note.innerHTML = "Our RSVP form is <b>password-protected</b>. Please message us to assist you in accessing the form.";
    form.hidden = true; gate.hidden = false;
  }
  rsvpBtn.addEventListener("click", () => {
    const open = box.hidden;
    box.hidden = !open;
    rsvpBtn.setAttribute("aria-expanded", String(open));
    if (open) box.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  document.getElementById("codeBtn").addEventListener("click", () => {
    const ok = document.getElementById("code").value.trim().toLowerCase() === CONFIG.accessCode.toLowerCase();
    const g = document.getElementById("gmsg");
    if (ok){ gate.hidden = true; form.hidden = false; }
    else { g.className = "error"; g.textContent = "That code isn’t right. Please check your invitation message."; }
  });
  // ---- Seat lookup: reads the allowed seats for this guest from the "Guests" tab of your Google Sheet ----
  const norm = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  const fullName = () => (form.firstName.value.trim() + " " + form.lastName.value.trim()).trim();
  const guestNames = document.getElementById("guestNames"), guestList = document.getElementById("guestNameList");
  // One text box per extra guest ("Me + 2 guests" = 2 boxes). Names already typed are kept.
  function renderGuestInputs(){
    const n = seats > 1 ? Math.max(0, parseInt(guestSel.value, 10) - 1) : 0;
    const old = Array.from(guestList.querySelectorAll("input")).map(i => i.value);
    guestList.innerHTML = "";
    for (let i = 0; i < n; i++){
      const lab = document.createElement("label"); lab.className = "gn"; lab.htmlFor = "guestName" + (i + 1); lab.textContent = "Guest " + (i + 1);
      const inp = document.createElement("input"); inp.type = "text"; inp.id = "guestName" + (i + 1); inp.autocomplete = "off"; inp.placeholder = "Full name"; inp.value = old[i] || "";
      guestList.append(lab, inp);
    }
    guestNames.classList.toggle("hidden", n === 0);
  }
  guestSel.addEventListener("change", renderGuestInputs);
  function resetSeats(){ seats = 0; seatsFor = ""; seatPick.classList.add("hidden"); guestSel.innerHTML = ""; renderGuestInputs(); }
  function showSeatMsg(text, isError){ seatMsg.textContent = text; seatMsg.className = isError ? "error" : ""; }
  async function lookupSeats(){
    const yes = form.attending.value === "Yes";
    extra.classList.toggle("hidden", !yes);
    if (!yes || !CONFIG.scriptUrl) return;                 // no sheet connected: skip the guest count
    const name = fullName();
    if (!form.firstName.value.trim() || !form.lastName.value.trim()){ resetSeats(); showSeatMsg("Please type your first and last name above so we can find your reserved seats.", true); return; }
    if (norm(name) === seatsFor && seats) return;           // already checked this name
    resetSeats(); showSeatMsg("Checking your reserved seats…", false);
    try{
      const res = await fetch(CONFIG.scriptUrl + "?action=seats&first=" + encodeURIComponent(form.firstName.value.trim()) + "&last=" + encodeURIComponent(form.lastName.value.trim()));
      const info = await res.json();
      if (form.attending.value !== "Yes" || norm(fullName()) !== norm(name)) return;   // changed while loading
      {
        seats = (info && info.seats > 0) ? info.seats : 1;   // the sheet script decides (listed guests, or the default for unlisted names)
        seatsFor = norm(name);
        for (let i = 1; i <= seats; i++) guestSel.add(new Option(i === 1 ? "Just me" : "Me + " + (i - 1) + (i === 2 ? " guest" : " guests"), String(i)));
        guestSel.value = String(seats);
        if (seats > 1) seatPick.classList.remove("hidden");   // 1 seat = nothing to choose
        renderGuestInputs();
        showSeatMsg(seats === 1 ? "We have reserved 1 seat for you." : "We have reserved " + seats + " seats for you (you and " + (seats === 2 ? "a plus one" : (seats - 1) + " guests") + ").", false);
      }
    }catch(err){
      showSeatMsg("Couldn’t check your seats. Check your internet and try again.", true);
    }
  }
  form.addEventListener("change", (e) => { if (e.target.name === "attending" || e.target.name === "firstName" || e.target.name === "lastName") lookupSeats(); });
  [form.firstName, form.lastName].forEach(el => el.addEventListener("input", () => { if (seatsFor && norm(fullName()) !== seatsFor){ resetSeats(); showSeatMsg("", false); } }));

  // Auto-resize the message box as the guest types
  if (form.note) {
    const autoResize = () => {
      form.note.style.height = "auto";
      form.note.style.height = form.note.scrollHeight + "px";
    };
    form.note.addEventListener("input", autoResize);
  }
  
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    msg.className = "";
    if (form.website.value) return;                       // bot caught
    if (!form.firstName.value.trim() || !form.lastName.value.trim() || !form.attending.value){
      msg.className = "error";
      msg.textContent = "Please enter your first and last name and choose whether you can attend.";
      return;
    }
    const yes = form.attending.value === "Yes";
    if (yes && CONFIG.scriptUrl && !seats){
      await lookupSeats();
      if (!seats){ return; }                               // name not on the guest list yet
    }
    let gNames = "";
    if (yes && guestList.children.length){
      const list = Array.from(guestList.querySelectorAll("input")).map(i => i.value.trim());
      if (list.some(v => !v)){
        msg.className = "error";
        msg.textContent = "Please type the name of each guest you are bringing, or choose a smaller number above.";
        return;
      }
      gNames = list.map((v, i) => (i + 1) + ". " + v).join("; ");
    }
    const data = {
      name: fullName(), first: form.firstName.value.trim(), last: form.lastName.value.trim(), attending: form.attending.value,
      guests: yes ? (CONFIG.scriptUrl ? guestSel.value : "") : "0", guestNames: gNames, note: form.note.value.trim()
    };
    if (CONFIG.scriptUrl){                                // save to Google Sheet
      btn.disabled = true; btn.textContent = "Sending…";
      try{
        await fetch(CONFIG.scriptUrl, { method: "POST", mode: "no-cors", body: new URLSearchParams(data) });
        done(yes);
      }catch(err){
        msg.className = "error";
        msg.textContent = "Couldn’t send. Check your internet and try again.";
        btn.disabled = false; btn.textContent = "Send my RSVP";
      }
      return;
    }
    const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n");   // fallback: email app
    location.href = `mailto:${CONFIG.fallbackEmail}?subject=${encodeURIComponent("Wedding RSVP – " + data.name)}&body=${encodeURIComponent(body)}`;
    done(yes);
  });
  function done(yes){
    form.querySelectorAll("input,select,textarea,button").forEach(el => el.disabled = true);
    btn.textContent = "RSVP Sent";   // <-- Change "Sent" here to "RSVP Sent"
    msg.textContent = yes ? "Thank you! We can’t wait to celebrate with you." : "Thank you for letting us know.";
  }
})();
