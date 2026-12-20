/* =====================================================================
   WEDDING SITE SETTINGS
   ---------------------------------------------------------------------
   Everything you see on the website comes from this file.
   Edit the text between the quotes and save — no other file needs to change.

   Text that has { bn: "...", en: "..." } is shown in Bangla or English
   depending on the language button. Dates use YYYY-MM-DD, times use
   24-hour HH:MM (e.g. "19:30"). Leave a time as "" to hide it.
   ===================================================================== */

window.WEDDING = {

  /* ---------- Look & feel ---------- */
  // (This is the Royal design: its emerald & gold colours are fixed.)
  theme: "royal",
  // Language shown on first visit: "bn" or "en"
  defaultLanguage: "en",

  /* ---------- Couple ---------- */
  couple: {
    shortNames: { bn: "রেজা ও মুসকান", en: "Reza & Muskan" },
    monogram: "R & M",
    groom: {
      fullName: { bn: "রিজভী আমির রেজা", en: "Rizvie Amir Reza" },
      relation: {
        bn: "মরহুম মোঃ নূর আহমেদ ও নুসরাত জাহান-এর পুত্র",
        en: "Son of Late Md Noor Ahmed & Nusrat Jahan"
      },
      address: { bn: "১/৫ দেবেন বাবু রোড, খুলনা", en: "#1/5 Deben Babu Road, Khulna" }
    },
    bride: {
      fullName: { bn: "আয়েশা মুসকান", en: "Aisha Muskan" },
      relation: {
        bn: "শাকিল আলম ও শাবনাম মান-এর কন্যা",
        en: "Daughter of Shakil Alam & Shabnam Maan"
      },
      address: { bn: "পশ্চিম বানিয়াখামার, খুলনা", en: "Paschim Bania Khamar, Khulna" }
    }
  },

  dateRange: { bn: "২৪ – ২৭ ডিসেম্বর ২০২৬", en: "24 – 27 December 2026" },
  location:  { bn: "খুলনা, বাংলাদেশ", en: "Khulna, Bangladesh" },

  /* ---------- Pictures (files inside assets/images) ---------- */
  photos: {
    cover: "assets/images/illustration-garland.jpg",            // big picture at the top
    invitation: "assets/images/illustration-together.jpg",      // picture beside the invitation text
    countdownBackground: "assets/images/illustration-ring.jpg", // dimmed picture behind the countdown
    gallery: [
      { src: "assets/images/illustration-ring.jpg",     caption: { bn: "আংটি বদল", en: "The ring" } },
      { src: "assets/images/illustration-together.jpg", caption: { bn: "একসাথে", en: "Together" } },
      { src: "assets/images/illustration-garland.jpg",  caption: { bn: "আকদের দিন", en: "Our Akdh day" } }
    ]
  },

  /* ---------- Religious content ----------
     verse: which text to show under Bismillah. Options:
       "ar-rum-21"     Surah Ar-Rum 30:21 (the classic marriage verse)
       "al-araf-189"   Surah Al-A'raf 7:189
       "al-furqan-74"  Surah Al-Furqan 25:74 (dua for spouses)
       "nikah-dua"     The Prophet's ﷺ dua for newly-weds
       "custom"        Use the "customVerse" block below
       "none"          Show no verse
     Set enabled: false to remove the whole section (and Bismillah). */
  religious: {
    enabled: true,
    showBismillah: true,
    verse: "ar-rum-21",
    customVerse: {
      arabic: "",
      translation: { bn: "", en: "" },
      reference: { bn: "", en: "" }
    }
  },

  /* ---------- Invitation text ---------- */
  invitation: {
    title: { bn: "সংবর্ধনায় সাদর আমন্ত্রণ", en: "You Are Invited To Our Reception" },
    message: {
      bn: "পরম করুণাময় আল্লাহ তা'আলার অশেষ রহমতে আমাদের প্রিয় সন্তানদের শুভ বিবাহ সম্পন্ন হয়েছে। এই উপলক্ষে আয়োজিত বৌভাত ও সংবর্ধনা অনুষ্ঠানে আপনার সপরিবারে উপস্থিতি ও আন্তরিক দোয়া আমাদের একান্ত কাম্য।",
      en: "By the infinite grace of Almighty Allah, our beloved children have been joined in marriage. We warmly invite you and your family to the wedding reception in their honour, and would be grateful for your presence and heartfelt prayers."
    }
  },

  /* ---------- Events ----------
     icon: "holud", "rings" or "reception"
     mapLink: the Google Maps share link (opens in Google Maps)
     mapSearch: where the pin goes on the embedded map — "latitude,longitude"
                (copy them from Google Maps), or a place name */
  events: [
    {
      id: "holud-groom",
      icon: "holud",
      name: { bn: "বরের গায়ে হলুদ", en: "Groom's Gaye Holud" },
      date: "2026-12-24",
      time: "18:00",
      venue: { bn: "বরের বাসভবনে", en: "At the groom's residence" },
      address: { bn: "", en: "" },
      mapLink: "",
      mapSearch: ""
    },
    {
      id: "wedding",
      icon: "rings",
      name: { bn: "বিবাহ অনুষ্ঠান", en: "Wedding Ceremony" },
      date: "2026-12-25",
      time: "19:00",
      venue: { bn: "ইউনাইটেড ক্লাব", en: "United Club" },
      address: { bn: "কে.ডি. ঘোষ রোড, খুলনা ৯১০০", en: "K.D. Ghosh Road, Khulna 9100" },
      mapLink: "https://maps.app.goo.gl/75246d4wkYUQAqDY6",
      mapSearch: "22.8169458,89.5659012"
    },
    {
      id: "reception",
      icon: "reception",
      name: { bn: "বৌভাত ও সংবর্ধনা", en: "Wedding Reception" },
      date: "2026-12-27",
      time: "14:00",
      venue: { bn: "লায়ন্স কনভেনশন সেন্টার", en: "Lions Convention Center" },
      address: { bn: "খুলনা", en: "Khulna" },
      mapLink: "https://maps.app.goo.gl/SFcAF8XHpL3vVi8P6",
      mapSearch: "22.8113876,89.5588544"
    }
  ],

  /* ---------- Countdown ----------
     Which event to count down to (its id from above). If that event has
     no time, the countdown runs to the start of that day. */
  countdownEvent: "reception",
  // Which venue tab is open first in "Venues & Directions" (an event id)
  defaultVenue: "reception",
  afterWeddingMessage: {
    bn: "আপনার উপস্থিতির জন্য ধন্যবাদ। আপনাদের দোয়ায় আমাদের রাখবেন।",
    en: "Thank you for celebrating with us. Please keep us in your prayers."
  },

  /* ---------- RSVP via WhatsApp ----------
     Put a WhatsApp number with country code and no "+" or spaces,
     e.g. "8801712345678". Leave "" to hide the RSVP section. */
  rsvp: {
    whatsapp: "",
    deadline: "2026-12-25"
  },

  /* ---------- Background music ----------
     Put an MP3 at assets/audio/bg.mp3. If that file is missing,
     fallbackSrc is used instead. Set enabled: false for no music. */
  music: {
    enabled: true,
    src: "assets/audio/bg.mp3",       // used if this file exists
    fallbackSrc: "https://sakibswedding.netlify.app/assets/audio/bg.mp3",
    volume: 0.45
  },

  /* ---------- Closing ---------- */
  closing: {
    message: {
      bn: "আপনার উপস্থিতি ও দোয়াই আমাদের জন্য সবচেয়ে বড় উপহার।",
      en: "Your presence and prayers are the most precious gift to us."
    },
    signedBy: { bn: "শুভেচ্ছান্তে — উভয় পরিবার", en: "With love — both families" }
  },

  /* ---------- Verse texts (used by religious.verse above) ---------- */
  versePresets: {
    "ar-rum-21": {
      arabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ",
      translation: {
        bn: "আর তাঁর নিদর্শনাবলীর মধ্যে রয়েছে যে, তিনি তোমাদের জন্য তোমাদের মধ্য থেকেই সঙ্গিনী সৃষ্টি করেছেন, যাতে তোমরা তাদের কাছে প্রশান্তি পাও; এবং তিনি তোমাদের মাঝে ভালোবাসা ও দয়া সৃষ্টি করেছেন। নিশ্চয়ই এতে চিন্তাশীল সম্প্রদায়ের জন্য নিদর্শন রয়েছে।",
        en: "And among His signs is that He created for you spouses from among yourselves, that you may find tranquillity in them; and He placed between you affection and mercy. Indeed, in that are signs for a people who reflect."
      },
      reference: { bn: "সূরা আর-রূম, আয়াত ২১", en: "Surah Ar-Rum, 30:21" }
    },
    "al-araf-189": {
      arabic: "هُوَ الَّذِي خَلَقَكُم مِّن نَّفْسٍ وَاحِدَةٍ وَجَعَلَ مِنْهَا زَوْجَهَا لِيَسْكُنَ إِلَيْهَا",
      translation: {
        bn: "তিনিই সেই সত্তা যিনি তোমাদেরকে এক ব্যক্তি থেকে সৃষ্টি করেছেন এবং তা থেকেই তার সঙ্গিনী সৃষ্টি করেছেন, যাতে সে তার কাছে প্রশান্তি পায়।",
        en: "It is He who created you from a single soul and made from it its mate, that he might find tranquillity in her."
      },
      reference: { bn: "সূরা আল-আ'রাফ, আয়াত ১৮৯", en: "Surah Al-A'raf, 7:189" }
    },
    "al-furqan-74": {
      arabic: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
      translation: {
        bn: "হে আমাদের রব! আমাদের স্ত্রী ও সন্তানদেরকে আমাদের জন্য চোখের শীতলতা বানিয়ে দিন এবং আমাদেরকে মুত্তাকীদের জন্য আদর্শ বানিয়ে দিন।",
        en: "Our Lord, grant us from our spouses and offspring comfort to our eyes, and make us a model for the righteous."
      },
      reference: { bn: "সূরা আল-ফুরকান, আয়াত ৭৪", en: "Surah Al-Furqan, 25:74" }
    },
    "nikah-dua": {
      arabic: "بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
      translation: {
        bn: "আল্লাহ তোমার জন্য বরকত দান করুন, তোমার উপর বরকত বর্ষণ করুন এবং তোমাদের দুজনকে কল্যাণের মাঝে একত্রিত রাখুন।",
        en: "May Allah bless you, shower His blessings upon you, and unite you both in goodness."
      },
      reference: { bn: "সুনান আবু দাউদ ২১৩০, তিরমিযী ১০৯১", en: "Sunan Abi Dawud 2130, Tirmidhi 1091" }
    }
  }
};
