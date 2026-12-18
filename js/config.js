/* ==========================================================================
   BIRTHDAY GIFT — EDIT EVERYTHING PERSONAL HERE
   --------------------------------------------------------------------------
   Every visible word on the site comes from this file. Replace the
   placeholders (anything in [brackets], plus "Celebrant") with real details.

   Quick personalisation without editing: add ?name=Alex&from=Sam to the URL.
   ========================================================================== */

window.BIRTHDAY_CONFIG = {
  /* The celebrant's name — appears in the welcome, hero, letter and finale. */
  name: "Debby",

  /* Who the gift is from (used in the letter signature and footer). */
  from: "Gideon",

  /* Optional date label. Leave empty to show today's date automatically. */
  dateLabel: "18 December 2026",

  /* ---------- Background music ----------
     Upload your song to music/birthday.mp3 (or change src to match your filename).
     Once uploaded, it starts softly when she opens the surprise and can be
     paused or resumed anytime from the bottom-right corner. */
  music: {
    src: "music/birthday.mp3",
    volume: 0.45,
    loop: true,
  },

  /* ---------- 1 · Welcome screen ---------- */
  introEyebrow: "Just for you, Gbemisola",
  introMessage:
    "I put this together for you alone, Debby — a quiet little space with a couple of photos, a letter I’ve been meaning to write, a cake, and one last surprise. Take a breath, and come on in.",

  /* ---------- 2 · Hero ---------- */
  heroMessage:
    "Today is all about you, Gbemisola Esho — the day the world got a whole lot warmer, funnier, and far more interesting. I made this just to say thank you for every laugh, every honest talk, and every way you make my life brighter.",

  /* ---------- 3 · The two photo frames ----------
     src:      path or URL to the photo, e.g. "images/photo-1.jpg".
               Leave "" to show the elegant empty frame until a photo is added.
               (Photos can also be uploaded straight into each frame in the
               browser — they're kept on that device at original quality.)
     position: object-position used for cropping, e.g. "50% 30%" keeps a face
               nearer the top in view. Images are never stretched.            */
  photos: {
    one: {
      src: "images/debby-1.jpg",
      alt: "Portrait of Gbemisola Esho (Debby)",
      title: "",
      caption: "",
      position: "50% 42%",
    },
    two: {
      src: "images/debby-2.jpg",
      alt: "Full-length portrait of Gbemisola Esho (Debby)",
      title: "",
      caption: "",
      position: "50% 58%",
    },
  },

  curatorNote:
    "Just two frames I wanted to keep right here for you — one for who you are, and one for how effortlessly you brighten a moment.",

  /* Set to false before sending if you don't want the recipient to see the
     "Replace photo" controls under each frame. */
  allowPhotoUpload: false,

  /* ---------- 4 · The letter ---------- */
  letter: [
    "Happy birthday, Gbemisola. I wanted to give you something that’s purely yours — not a quick birthday text that gets buried in chats, just a quiet little corner I made to remind you how much you mean to me.",
    "Having you as my best friend is genuinely one of the best parts of my life. The way you listen without judgement, the way you make me laugh until everything feels lighter, and the way you always show up when it actually counts — none of it goes unnoticed, even on the days I forget to say it out loud.",
    "So today, let me say it properly: thank you for being unapologetically you, Debby. Thank you for the loyalty, the real conversations, the chaos, and the calm. I hope this new year is gentle with you, opens every door you’ve been praying for, and surprises you in all the best ways.",
    "No matter how much life grows or changes from here, just know you’ll always have me in your corner — cheering the loudest for you, every single time.",
  ],
  signoff: "Always in your corner,",

  /* ---------- 5 · Make a wish ----------
     Number of candles (1–12). Purely decorative — set it to anything. */
  candles: 5,
  wishTitle: "Wish received.",
  wishMessage:
    "Sealed, stamped, and sent off with the smoke. May every single thing you wished for find its way back to you before the year is out.",

  /* ---------- 6 · Finale ---------- */
  finalTitle: "Here’s to you,",
  finalMessage:
    "To another year of big wins, loud laughter, peace of mind, and memories we’ll still be laughing about years from now. May this be your best chapter yet, Gbemisola.",
  envelopeNote: "From Gideon, always.",
  closing:
    "Thank you for taking a minute to walk through this, Debby. I made it for you and nobody else. Happy birthday.",
};
