MUSKAN & REZA — WEDDING WEBSITE (CLASSIC BLUSH DESIGN) — BRIDE SIDE
==================================================

PUBLISH ON NETLIFY
  1. Go to app.netlify.com → Add new site → Deploy manually.
  2. Drag this whole folder (the one that contains index.html) onto the page.
  3. To update later: open your site → Deploys → drag the folder again.
  Tip: Site configuration → Change site name, e.g. reza-muskan → reza-muskan.netlify.app

EDIT CONTENT
  Everything is in config.js (names, families, dates, times, venues, pictures,
  Quran verse, RSVP, music). Each setting has a note beside it.

WHAT IS ALREADY SET UP
  - Pictures: the three illustrations in assets/images.
  - Maps: pins at United Club (K.D. Ghosh Road) and Lions Convention Center,
    plus your Google Maps links on the "Open in Google Maps" buttons.
  - Music: plays when a guest opens the invitation. If you put an MP3 at
    assets/audio/bg.mp3 the site uses it; otherwise it streams the same
    track from sakibswedding.netlify.app. Adding your own copy is safer,
    because the music stops if that site ever goes offline.
  - English first, with a Bangla button. Add ?lang=bn to the link to open
    in Bangla.

STILL TO FILL IN (optional)
  - Event times: time: "19:00" (24-hour) on each event. Empty = hidden.
    The countdown runs to the start of 25 December until a time is set.
  - RSVP: put a WhatsApp number like "8801712345678" in rsvp.whatsapp and
    an RSVP form appears; replies arrive as WhatsApp messages.

LINK PREVIEW (WhatsApp / Facebook)
  After your site has its address, change og:image in index.html to the full
  URL, e.g. https://reza-muskan.netlify.app/assets/images/illustration-garland.jpg
