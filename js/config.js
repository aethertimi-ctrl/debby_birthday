/* ==========================================================================
   BIRTHDAY GIFT — EDIT EVERYTHING PERSONAL HERE
   --------------------------------------------------------------------------
   Every visible word on the site comes from this file. Replace the
   placeholders (anything in [brackets], plus "Celebrant") with real details.

   Quick personalisation without editing: add ?name=Alex&from=Sam to the URL.
   ========================================================================== */

window.BIRTHDAY_CONFIG = {
  /* The celebrant's name — appears in the welcome, hero, letter and finale. */
  name: "Celebrant",

  /* Who the gift is from (used in the letter signature and footer). */
  from: "[Your Name]",

  /* Optional date label. Leave empty to show today's date automatically. */
  dateLabel: "",

  /* ---------- 1 · Welcome screen ---------- */
  introEyebrow: "You are cordially invited",
  introMessage:
    "Someone who adores you has put together a small exhibition in your honour — a few photographs, a letter, a cake, and one last surprise. Take a breath, and step inside.",

  /* ---------- 2 · Hero ---------- */
  heroMessage:
    "Today we celebrate the day the world became a little warmer, a little funnier, and far more interesting. This small gallery is a thank-you for every way you make life brighter.",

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
      alt: "Portrait of the celebrant",
      title: "Portrait, in Good Light",
      caption: "[Add a caption — the place, the year, the story]",
      position: "50% 30%",
    },
    two: {
      src: "",
      alt: "A favourite moment with the celebrant",
      title: "A Moment Worth Keeping",
      caption: "[Add a caption — what was happening just outside the frame]",
      position: "50% 50%",
    },
  },

  curatorNote:
    "Two moments, hung side by side — one to remember who you are, and one to remember how you shine. Every gallery has its favourite pieces; these are ours.",

  /* Set to false before sending if you don't want the recipient to see the
     "Replace photo" controls under each frame. */
  allowPhotoUpload: true,

  /* ---------- 4 · The letter ---------- */
  letter: [
    "Happy birthday. I wanted to give you something you could come back to — not a card that gets tucked into a drawer, but a small room filled with how much you mean to the people around you.",
    "You have a rare way of making ordinary days feel like occasions. The way you listen, the way you laugh, the way you show up when it matters — none of it goes unnoticed, even when we forget to say so.",
    "So today, let me say it properly: thank you for being exactly who you are. I hope this year treats you as gently as you treat everyone else, and surprises you in all the best ways.",
    "[Add a personal memory or inside joke here — it's the line they'll remember most.]",
  ],
  signoff: "With all my love,",

  /* ---------- 5 · Make a wish ----------
     Number of candles (1–12). Purely decorative — set it to anything. */
  candles: 5,
  wishTitle: "Wish received.",
  wishMessage:
    "Sealed, stamped, and sent off with the smoke. May it find its way back to you before the year is out.",

  /* ---------- 6 · Finale ---------- */
  finalTitle: "Here’s to you,",
  finalMessage:
    "To another year of adventures, quiet mornings, loud laughter, and everything in between. May it be your most beautiful chapter yet.",
  envelopeNote: "With love, always.",
  closing:
    "Thank you for walking through this little gallery. It was made for one visitor only — and that was always you. Happy birthday.",
};
