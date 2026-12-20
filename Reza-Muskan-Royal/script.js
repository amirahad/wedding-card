/* Wedding invitation — all content comes from config.js */
(function () {
  "use strict";
  const C = window.WEDDING;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------- UI words ---------- */
  const UI = {
    openKicker: { bn: "বৌভাত ও সংবর্ধনার আমন্ত্রণ", en: "Reception Invitation" },
    openHint:   { bn: "সিলটি স্পর্শ করে আমন্ত্রণপত্র খুলুন", en: "Tap the seal to open your invitation" },
    heroKicker: { bn: "বৌভাত ও সংবর্ধনা", en: "The Wedding Reception Of" },
    scroll:     { bn: "নিচে দেখুন", en: "Scroll" },
    invKicker:  { bn: "বিনীত নিবেদন", en: "With Joy" },
    groomSide:  { bn: "বরপক্ষ", en: "The Groom's Family" },
    brideSide:  { bn: "কনেপক্ষ", en: "The Bride's Family" },
    evKicker:   { bn: "অনুষ্ঠানসূচি", en: "Celebrations" },
    evTitle:    { bn: "আনন্দের দিনগুলো", en: "Join Us On These Days" },
    cdKicker:   { bn: "সংবর্ধনার অপেক্ষায়", en: "Counting Down To The Reception" },
    days:       { bn: "দিন", en: "Days" },
    hours:      { bn: "ঘণ্টা", en: "Hours" },
    minutes:    { bn: "মিনিট", en: "Minutes" },
    seconds:    { bn: "সেকেন্ড", en: "Seconds" },
    venKicker:  { bn: "ঠিকানা", en: "Where" },
    venTitle:   { bn: "অনুষ্ঠানস্থল", en: "Venues & Directions" },
    directions: { bn: "গুগল ম্যাপে দেখুন", en: "Open in Google Maps" },
    rsvpKicker: { bn: "আরএসভিপি", en: "RSVP" },
    rsvpTitle:  { bn: "উপস্থিতি নিশ্চিত করুন", en: "Kindly Respond" },
    fName:      { bn: "আপনার নাম", en: "Your name" },
    fSide:      { bn: "আপনি কোন পক্ষের অতিথি?", en: "You are a guest of" },
    fEvents:    { bn: "কোন অনুষ্ঠানে আসছেন?", en: "Which events will you attend?" },
    fGuests:    { bn: "মোট অতিথি সংখ্যা", en: "Number of guests" },
    fWish:      { bn: "দোয়া ও শুভেচ্ছা (ঐচ্ছিক)", en: "Your wishes (optional)" },
    fSend:      { bn: "হোয়াটসঅ্যাপে পাঠান", en: "Send via WhatsApp" },
    errName:    { bn: "অনুগ্রহ করে আপনার নাম লিখুন।", en: "Please enter your name." },
    errEvents:  { bn: "অন্তত একটি অনুষ্ঠান বেছে নিন।", en: "Please choose at least one event." },
    galKicker:  { bn: "স্মৃতির পাতা", en: "Moments" },
    galTitle:   { bn: "মধুর মুহূর্তগুলো", en: "Our Gallery" },
    reopen:     { bn: "আমন্ত্রণপত্র আবার খুলুন", en: "Open the invitation again" },
    backTop:    { bn: "উপরে যান", en: "Back to top" }
  };

  const ICONS = {
    holud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><circle cx="12" cy="12" r="2.4"/><path d="M12 9.6C10 6 10.5 3 12 2c1.5 1 2 4 0 7.6zM12 14.4c2 3.6 1.5 6.6 0 7.6-1.5-1-2-4 0-7.6zM9.6 12C6 14 3 13.5 2 12c1-1.5 4-2 7.6 0zM14.4 12C18 10 21 10.5 22 12c-1 1.5-4 2-7.6 0z"/></svg>',
    rings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><circle cx="8.8" cy="15" r="5.6"/><circle cx="15.2" cy="15" r="5.6"/><path d="M15.2 6.4l-1.8-2.2 1-1.6h1.6l1 1.6z"/></svg>',
    reception: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M14 3.2a8.6 8.6 0 1 0 6.8 13.3A7.4 7.4 0 0 1 14 3.2z"/><path d="M18 5.5l.7 1.6 1.7.2-1.3 1.1.4 1.7-1.5-.9-1.5.9.4-1.7-1.3-1.1 1.7-.2z"/></svg>'
  };

  const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
  const BN_MONTHS = ["জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"];
  const EN_MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const BN_DAYS = ["রবিবার","সোমবার","মঙ্গলবার","বুধবার","বৃহস্পতিবার","শুক্রবার","শনিবার"];
  const EN_DAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

  let lang = "bn";

  /* ---------- helpers ---------- */
  const tr = (v) => (v == null ? "" : typeof v === "string" ? v : (v[lang] ?? v.en ?? v.bn ?? ""));
  const num = (n) => (lang === "bn" ? String(n).replace(/\d/g, (d) => BN_DIGITS[d]) : String(n));
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), C);
  const BASE = window.ASSET_BASE || "";
  const A = (p) => (!p || /^(https?:|data:|blob:|\/)/.test(p) ? p : BASE + p);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function parts(dateStr) {
    const [y, m, d] = dateStr.split("-").map(Number);
    const wd = new Date(Date.UTC(y, m - 1, d, 12)).getUTCDay();
    return {
      day: num(d),
      month: lang === "bn" ? BN_MONTHS[m - 1] : EN_MONTHS[m - 1],
      year: num(y),
      weekday: lang === "bn" ? BN_DAYS[wd] : EN_DAYS[wd]
    };
  }
  function fmtDate(dateStr) {
    const p = parts(dateStr);
    return `${p.day} ${p.month} ${p.year}`;
  }
  function fmtTime(t) {
    if (!t) return "";
    let [h, m] = t.split(":").map(Number);
    const mm = String(m).padStart(2, "0");
    if (lang === "bn") {
      const period = h < 5 ? "রাত" : h < 12 ? "সকাল" : h < 15 ? "দুপুর" : h < 18 ? "বিকেল" : h < 20 ? "সন্ধ্যা" : "রাত";
      const h12 = h % 12 || 12;
      return `${period} ${num(h12)}:${num(mm)}`;
    }
    const ap = h >= 12 ? "PM" : "AM";
    return `${h % 12 || 12}:${mm} ${ap}`;
  }
  const eventTarget = (ev) => new Date(`${ev.date}T${ev.time || "00:00"}:00+06:00`);

  /* ---------- theme ---------- */
  document.documentElement.setAttribute("data-theme", C.theme || "blush");

  /* ---------- static images ---------- */
  $("#coverImg").src = A(C.photos.cover);
  $("#invImg").src = A(C.photos.invitation || C.photos.cover);
  $(".countdown").style.setProperty("--cd-img", `url("${A(C.photos.countdownBackground || C.photos.cover)}")`);

  /* ---------- religious ---------- */
  const R = C.religious || {};
  const bismillah = "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ";
  $$("[data-bismillah]").forEach((el) => {
    if (R.enabled && R.showBismillah) el.textContent = bismillah; else el.remove();
  });
  const verse = !R.enabled || R.verse === "none" ? null : R.verse === "custom" ? R.customVerse : (C.versePresets || {})[R.verse];
  if (!R.enabled || (!verse && !R.showBismillah)) $("#blessing").remove();
  else if (!verse || !verse.arabic) $("#verseBlock").remove();

  /* ---------- renderers ---------- */
  function renderEvents() {
    $("#eventList").innerHTML = C.events.map((ev) => {
      const p = parts(ev.date);
      const time = fmtTime(ev.time);
      return `
      <article class="ev-card reveal in" data-icon="${esc(ev.icon)}">
        <div class="ev-icon">${ICONS[ev.icon] || ICONS.rings}</div>
        <h3 class="ev-name">${esc(tr(ev.name))}</h3>
        <div class="ev-date"><span class="d">${p.day}</span><span class="my">${p.month} ${p.year}<small>${p.weekday}</small></span></div>
        ${time ? `<p class="ev-time">${esc(time)}</p>` : ""}
        <p class="ev-venue">${esc(tr(ev.venue))}</p>
        ${tr(ev.address) ? `<p class="ev-addr">${esc(tr(ev.address))}</p>` : ""}
        <span class="ev-spacer"></span>
        ${ev.mapLink ? `<a class="btn" href="${esc(ev.mapLink)}" target="_blank" rel="noopener"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> ${esc(tr(UI.directions))}</a>` : ""}
      </article>`;
    }).join("");
  }

  const venueEvents = C.events.filter((e) => e.mapSearch || e.mapLink);
  let activeVenue = Math.max(0, venueEvents.findIndex((e) => e.id === C.defaultVenue));
  function renderVenues() {
    if (!venueEvents.length) { $("#venues").hidden = true; return; }
    $("#venueTabs").innerHTML = venueEvents.map((e, i) =>
      `<button class="tab" role="tab" type="button" data-i="${i}" aria-selected="${i === activeVenue}">${esc(tr(e.name))}</button>`).join("");
    $$("#venueTabs .tab").forEach((b) => b.addEventListener("click", () => { activeVenue = +b.dataset.i; renderVenues(); }));
    const ev = venueEvents[activeVenue];
    const q = encodeURIComponent(ev.mapSearch || tr(ev.venue));
    const isCoords = /^\s*-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?\s*$/.test(ev.mapSearch || "");
    const src = `https://maps.google.com/maps?q=${q}&z=${isCoords ? 17 : 15}&hl=${lang}&output=embed`;
    const frame = $("#mapFrame");
    if (frame.getAttribute("src") !== src) frame.setAttribute("src", src);
    $("#mapVenue").textContent = tr(ev.venue);
    const addr = [tr(ev.address), `${fmtDate(ev.date)}${ev.time ? " · " + fmtTime(ev.time) : ""}`].filter(Boolean).join(" · ");
    $("#mapAddr").textContent = addr;
    const link = $("#mapLink");
    link.href = ev.mapLink || `https://www.google.com/maps/search/?api=1&query=${q}`;
  }

  function renderVerse() {
    if (!verse || !$("#verseAr")) return;
    $("#verseAr").textContent = verse.arabic;
    $("#verseTr").textContent = `“${tr(verse.translation)}”`;
    $("#verseRef").textContent = tr(verse.reference);
  }

  function renderRsvp() {
    const r = C.rsvp || {};
    if (!r.whatsapp) return;
    $("#rsvp").hidden = false;
    const checked = new Set($$("#rsvpEvents input:checked").map((i) => i.value));
    const first = !$("#rsvpEvents").children.length;
    $("#rsvpEvents").innerHTML = C.events.map((e) =>
      `<label class="chip"><input type="checkbox" name="events" value="${esc(e.id)}" ${first || checked.has(e.id) ? "checked" : ""}/><span>${esc(tr(e.name))}</span></label>`).join("");
    $("#rsvpNote").textContent = r.deadline
      ? (lang === "bn" ? `অনুগ্রহ করে ${fmtDate(r.deadline)}-এর মধ্যে জানান।` : `Please reply by ${fmtDate(r.deadline)}.`)
      : "";
  }

  function renderGallery() {
    const g = C.photos.gallery || [];
    if (!g.length) { $("#gallery").hidden = true; return; }
    $("#galleryGrid").innerHTML = g.map((p, i) =>
      `<button class="g-item reveal in" type="button" data-i="${i}" aria-label="${esc(tr(p.caption) || "Photo " + (i + 1))}">
         <img src="${esc(A(p.src))}" alt="${esc(tr(p.caption))}" loading="lazy"/>
         ${tr(p.caption) ? `<span class="cap">${esc(tr(p.caption))}</span>` : ""}
       </button>`).join("");
    $$("#galleryGrid .g-item").forEach((b) => b.addEventListener("click", () => openLightbox(+b.dataset.i)));
  }

  const cdEvent = C.events.find((e) => e.id === C.countdownEvent) || C.events[0];
  function renderCountdownTitle() {
    $("#cdTitle").textContent = lang === "bn" ? `${tr(cdEvent.name)}-এর বাকি আর` : `Until the ${tr(cdEvent.name)}`;
    $("#cdDone").textContent = tr(C.afterWeddingMessage);
  }

  /* ---------- language ---------- */
  function applyLang(l) {
    lang = l === "en" ? "en" : "bn";
    document.documentElement.lang = lang;
    $$("[data-text]").forEach((el) => (el.textContent = tr(get(el.dataset.text))));
    $$("[data-i18n]").forEach((el) => (el.textContent = tr(UI[el.dataset.i18n])));
    $$("[data-monogram]").forEach((el) => (el.textContent = C.couple.monogram));
    $("#langLabel").textContent = lang === "bn" ? "EN" : "বাং";
    renderVerse(); renderEvents(); renderVenues(); renderRsvp(); renderGallery(); renderCountdownTitle(); tick();
    try { localStorage.setItem("wedding-lang-v2", lang); } catch (e) {}
  }
  $("#langBtn").addEventListener("click", () => applyLang(lang === "bn" ? "en" : "bn"));

  /* ---------- countdown ---------- */
  const target = eventTarget(cdEvent);
  let cdTimer = null;
  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      $("#cdBoxes").hidden = true; $("#cdDone").hidden = false;
      if (cdTimer) clearInterval(cdTimer);
      return;
    }
    const s = Math.floor(diff / 1000);
    $("#cdD").textContent = num(Math.floor(s / 86400));
    $("#cdH").textContent = num(String(Math.floor((s % 86400) / 3600)).padStart(2, "0"));
    $("#cdM").textContent = num(String(Math.floor((s % 3600) / 60)).padStart(2, "0"));
    $("#cdS").textContent = num(String(s % 60).padStart(2, "0"));
  }

  /* ---------- music ----------
     Uses assets/audio/bg.mp3 when it exists; otherwise music.fallbackSrc. */
  const audio = $("#bgMusic");
  const musicBtn = $("#musicBtn");
  const M = C.music || {};
  const musicOn = !!(M.enabled && (M.src || M.fallbackSrc));
  let musicSrc = M.fallbackSrc || A(M.src);
  let triedFallback = false;
  if (musicOn) {
    audio.volume = M.volume ?? 0.5;
    if (M.src) {
      fetch(A(M.src), { method: "HEAD", cache: "no-store" })
        .then((r) => {
          const type = r.headers.get("content-type") || "";
          if (r.ok && !/text\/html/i.test(type)) musicSrc = A(M.src);
        })
        .catch(() => {});
    }
    audio.addEventListener("error", () => {
      if (!audio.getAttribute("src")) return;
      if (!triedFallback && M.fallbackSrc && audio.src !== M.fallbackSrc) {
        triedFallback = true; audio.src = M.fallbackSrc; audio.play().catch(() => {});
      } else musicBtn.hidden = true;
    });
    audio.addEventListener("play", () => musicBtn.classList.add("playing"));
    audio.addEventListener("pause", () => musicBtn.classList.remove("playing"));
    musicBtn.addEventListener("click", () => (audio.paused ? audio.play().catch(() => {}) : audio.pause()));
  }
  function startMusic() {
    if (!musicOn) return;
    musicBtn.hidden = false;
    if (!audio.getAttribute("src")) audio.src = musicSrc;
    audio.play().catch(() => {});
  }

  /* ---------- opening ---------- */
  const opening = $("#opening");
  const envelope = $("#envelope");
  let opened = false;
  function openInvitation() {
    if (opened) return;
    opened = true;
    envelope.classList.add("open");
    startMusic();
    setTimeout(() => envelope.classList.add("flap-back"), 420);
    setTimeout(() => envelope.classList.add("rise"), 650);
    setTimeout(() => {
      opening.classList.add("gone");
      document.body.classList.remove("locked");
      document.body.classList.add("opened");
      petals(46);
    }, 2100);
  }
  $("#seal").addEventListener("click", openInvitation);
  envelope.addEventListener("click", openInvitation);
  document.addEventListener("keydown", (e) => { if (!opened && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openInvitation(); } });
  let touchY = null;
  opening.addEventListener("touchstart", (e) => (touchY = e.touches[0].clientY), { passive: true });
  opening.addEventListener("touchend", (e) => { if (touchY !== null && touchY - e.changedTouches[0].clientY > 60) openInvitation(); touchY = null; });

  $("#reopenBtn").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    envelope.classList.remove("open", "flap-back", "rise");
    opening.classList.remove("gone");
    document.body.classList.add("locked");
    document.body.classList.remove("opened");
    opened = false;
  });

  /* ---------- petals ---------- */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function petals(n) {
    if (reduceMotion) return;
    const box = $("#petals");
    for (let i = 0; i < n; i++) {
      const p = document.createElement("span");
      p.className = "petal" + (Math.random() < 0.3 ? " gold" : "");
      p.style.left = Math.random() * 100 + "vw";
      p.style.setProperty("--dx", (Math.random() * 160 - 80).toFixed(0) + "px");
      p.style.setProperty("--rot", (Math.random() * 720 - 360).toFixed(0) + "deg");
      p.style.animationDuration = (5 + Math.random() * 6).toFixed(2) + "s";
      p.style.animationDelay = (Math.random() * 3.5).toFixed(2) + "s";
      p.addEventListener("animationend", () => p.remove());
      box.appendChild(p);
    }
  }

  /* ---------- lightbox ---------- */
  const lb = $("#lightbox");
  let lbIndex = 0;
  function showLb(i) {
    const g = C.photos.gallery;
    lbIndex = (i + g.length) % g.length;
    $("#lbImg").src = A(g[lbIndex].src);
    $("#lbImg").alt = tr(g[lbIndex].caption);
    $("#lbCap").textContent = tr(g[lbIndex].caption);
  }
  function openLightbox(i) { showLb(i); lb.hidden = false; document.body.style.overflow = "hidden"; }
  function closeLightbox() { lb.hidden = true; document.body.style.overflow = ""; }
  $("#lbClose").addEventListener("click", closeLightbox);
  $("#lbPrev").addEventListener("click", () => showLb(lbIndex - 1));
  $("#lbNext").addEventListener("click", () => showLb(lbIndex + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showLb(lbIndex - 1);
    if (e.key === "ArrowRight") showLb(lbIndex + 1);
  });
  let lbX = null;
  lb.addEventListener("touchstart", (e) => (lbX = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (lbX === null) return;
    const dx = e.changedTouches[0].clientX - lbX;
    if (Math.abs(dx) > 50) showLb(lbIndex + (dx < 0 ? 1 : -1));
    lbX = null;
  });

  /* ---------- RSVP ---------- */
  $("#rsvpForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    const err = $("#rsvpErr");
    const name = f.name.value.trim();
    const evs = $$("#rsvpEvents input:checked").map((i) => C.events.find((x) => x.id === i.value));
    if (!name) { err.textContent = tr(UI.errName); err.hidden = false; return; }
    if (!evs.length) { err.textContent = tr(UI.errEvents); err.hidden = false; return; }
    err.hidden = true;
    const side = f.side.value === "groom" ? tr(UI.groomSide) : tr(UI.brideSide);
    const guests = Math.max(1, parseInt(f.guests.value, 10) || 1);
    const lines = lang === "bn"
      ? [`আসসালামু আলাইকুম! ${tr(C.couple.shortNames)}-এর বিয়েতে উপস্থিতি নিশ্চিত করছি।`, ``, `নাম: ${name}`, `পক্ষ: ${side}`, `অনুষ্ঠান: ${evs.map((x) => tr(x.name)).join(", ")}`, `অতিথি সংখ্যা: ${num(guests)}`]
      : [`Assalamu Alaikum! Confirming attendance for ${tr(C.couple.shortNames)}'s wedding reception.`, ``, `Name: ${name}`, `Guest of: ${side}`, `Events: ${evs.map((x) => tr(x.name)).join(", ")}`, `Guests: ${guests}`];
    const wish = f.wish.value.trim();
    if (wish) lines.push(``, (lang === "bn" ? "দোয়া: " : "Wishes: ") + wish);
    window.open(`https://wa.me/${C.rsvp.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  });

  /* ---------- reveal on scroll ---------- */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12 })
    : null;
  $$(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));

  /* ---------- boot ---------- */
  let initial = C.defaultLanguage || "bn";
  try { initial = localStorage.getItem("wedding-lang-v2") || initial; } catch (e) {}
  const qp = new URLSearchParams(location.search).get("lang");
  if (qp) initial = qp;
  applyLang(initial);
  cdTimer = setInterval(tick, 1000);
})();
