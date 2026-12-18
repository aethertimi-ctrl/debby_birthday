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
  dateLabel: "",

  /* ---------- 1 · Welcome screen ---------- */
  introEyebrow: "For Gbemisola Esho",
  introMessage:
    "Your best friend Gideon has put together a small exhibition in honour of Gbemisola Esho — a few photographs, a letter, a cake, and one last surprise. Take a breath, and step inside.",

  /* ---------- 2 · Hero ---------- */
  heroMessage:
    "Today we celebrate Gbemisola Esho — the day the world became a whole lot warmer, funnier, and far more interesting. This small gallery is a thank-you for every laugh, every real conversation, and every way you make life brighter.",

  /* ---------- 3 · The two photo frames ----------
     src:      path or URL to the photo, e.g. "images/photo-1.jpg".
               Leave "" to show the elegant empty frame until a photo is added.
               (Photos can also be uploaded straight into each frame in the
               browser — they're kept on that device at original quality.)
     position: object-position used for cropping, e.g. "50% 30%" keeps a face
               nearer the top in view. Images are never stretched.            */
  photos: {
    one: {
      src: "",
      alt: "Portrait of Gbemisola Esho (Debby)",
      title: "Gbemisola, in Good Light",
      caption: "The smile that lights up every room before you even say a word.",
      position: "50% 30%",
    },
    two: {
      src: "",
      alt: "A favourite moment with Debby",
      title: "A Moment Worth Keeping",
      caption: "One of those unscripted moments that reminds me how lucky I am to have you as my best friend.",
      position: "50% 50%",
    },
  },

  curatorNote:
    "Two moments, hung side by side — one to remember who you are, and one to remember how you shine. Every gallery has its favourite pieces; these are mine.",

  /* Set to false before sending if you don't want the recipient to see the
     "Replace photo" controls under each frame. */
  allowPhotoUpload: true,

  /* ---------- 4 · The letter ---------- */
  letter: [
    "Happy birthday, Gbemisola. I wanted to give you something you could come back to — not just a birthday text that gets buried in chats, but a small room built to remind you how much you truly mean to the people lucky enough to know you.",
    "Having you as a best friend is one of the realest blessings in my life. The way you listen without judgement, the way you laugh until everything feels lighter, and the way you show up when it actually counts — none of it ever goes unnoticed, even on the days I forget to say it out loud.",
    "So today, let me say it properly: thank you for being unapologetically you, Debby. Thank you for the loyalty, the honest talks, the chaos, and the calm. I hope this new year treats you as kindly as you treat everyone else, opens every door you've been praying for, and surprises you in all the best ways.",
    "No matter how much life grows or changes from here, just know you've always got a best friend in your corner cheering the loudest for you.",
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
    "To another year of big wins, loud laughter, peace of mind, and unforgettable memories. May this be your best chapter yet, Gbemisola.",
  envelopeNote: "From your best friend, always.",
  closing:
    "Thank you for walking through this little gallery, Debby. It was made for one visitor only — and that was always you. Happy birthday!",
};
