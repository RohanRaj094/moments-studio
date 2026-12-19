/**
 * ============================================================================
 *  EASY PORTFOLIO & VIDEO REPLACEMENT CONFIG
 * ============================================================================
 *  Edit ONLY this file to update:
 *   1. Your Studio Name, Phone/WhatsApp number & Email
 *   2. Your Hero Showreel video link
 *   3. Your Featured Wedding Films (YouTube, Vimeo, Google Drive, or MP4)
 * ============================================================================
 */

window.PORTFOLIO_CONFIG = {
  studio: {
    monogram: "M'S",
    name: "Moments' Studio",
    founderName: "Aman Kashyap",
    tagline: "Luxury Indian Wedding Film & Reel Editing",
    phoneNumber: "+917634827734",
    phoneDisplay: "+91 76348 27734",
    whatsappNumber: "917634827734", // Country code + number, digits only (no + or spaces)
    whatsappDisplay: "+91 76348 27734",
    email: "studioformoments@gmail.com",
    instagramHandle: "@studioformoments",
    instagramUrl: "https://www.instagram.com/studioformoments/"
  },

  heroShowreel: {
    title: "Royal Indian Wedding Showreel",
    location: "Highlight Films • Invitation Shoots • Reels",
    category: "Signature Showreel",
    duration: "00:34",
    thumbnail: "assets/hero-film-frame.jpg",
    description:
      "A curated montage of emotional vows, royal celebrations, marigold-lit rituals, and intimate Sangeet moments—crafted with bespoke sound design and warm 35mm colour grading.",
    videoUrl: "assets/videos/hero-showreel.mp4?v=4"
  },

  /**
   * FEATURED WEDDING FILMS
   * All four slots are wired to your web-optimized wedding edits.
   */
  featuredFilms: [
    {
      id: "film-invitation",
      category: "Wedding Invitation Shoot",
      coupleTitle: "Bespoke Wedding Invitation Shoot",
      location: "Royal Card & Ritual Reveal",
      duration: "00:36",
      thumbnail: "assets/film-highlight.jpg",
      description:
        "A refined royal wedding invitation shoot highlighting handcrafted stationery textures, elegant motion reveals, and warm editorial tones.",
      videoUrl: "assets/videos/invitation-shoot.mp4?v=4"
    },
    {
      id: "film-highlight",
      category: "Wedding Highlight Film",
      coupleTitle: "Cinematic Wedding Highlight Film",
      location: "Storytelling • Vows & Celebrations",
      duration: "02:00",
      thumbnail: "assets/film-cinematic.jpg",
      description:
        "An emotional wedding highlight weaving candid family laughter, sacred rituals, and heartfelt celebration moments into a cohesive story.",
      videoUrl: "assets/videos/wedding-highlight.mp4?v=3"
    },
    {
      id: "film-prewedding",
      category: "Pre-Wedding Film",
      coupleTitle: "Romantic Pre-Wedding Cinema",
      location: "Couple Story & Golden Hour",
      duration: "00:36",
      thumbnail: "assets/hero-film-frame.jpg",
      description:
        "An intimate pre-wedding edit capturing natural couple chemistry, gentle slow-motion framing, and soulful music pacing.",
      videoUrl: "assets/videos/prewedding-film.mp4?v=4"
    },
    {
      id: "film-haldi",
      category: "Haldi Wedding Reel",
      coupleTitle: "Joyful Haldi Celebration Reel",
      location: "Vibrant Haldi Moments",
      duration: "00:11",
      thumbnail: "assets/film-reel.jpg",
      description:
        "A bright, energetic short-form Haldi reel filled with floral showers, candid smiles, and beat-synced festive transitions.",
      videoUrl: "assets/videos/haldi-reel.mp4?v=3"
    }
  ]
};
