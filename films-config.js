/**
 * ============================================================================
 *  EASY PORTFOLIO & VIDEO REPLACEMENT CONFIG
 * ============================================================================
 *  Edit ONLY this file to update:
 *   1. Your Studio Name, WhatsApp number, Email & Instagram
 *   2. Your Hero Showreel video link
 *   3. Your 3 Featured Wedding Films (YouTube, Vimeo, Google Drive, or MP4)
 *   4. Optional Formspree / Web3Forms endpoint for live email submissions
 * ============================================================================
 */

window.PORTFOLIO_CONFIG = {
  studio: {
    monogram: "M'S",
    name: "Moments' Studio",
    tagline: "Luxury Indian Wedding Film & Reel Editing",
    whatsappNumber: "910000000000", // Country code + number, digits only (no + or spaces)
    whatsappDisplay: "+91 00000 00000",
    email: "hello@momentsstudio.in",
    instagramHandle: "@momentsstudio.weddings",
    instagramUrl: "https://instagram.com/",
    /**
     * Optional Formspree or Web3Forms endpoint for live form submissions:
     * Example: "https://formspree.io/f/yourFormId"
     * Leave empty ("") to open a pre-filled WhatsApp / Email inquiry when submitted.
     */
    formEndpoint: ""
  },

  heroShowreel: {
    title: "Royal Indian Wedding Showreel",
    location: "Udaipur • Jaipur • Destination Weddings",
    category: "Signature Showreel",
    duration: "01:45",
    thumbnail: "assets/hero-film-frame.jpg",
    description:
      "A curated montage of emotional vows, royal baraat energy, marigold-lit pheras, and intimate Sangeet moments—crafted with bespoke sound design and warm 35mm colour grading.",
    /**
     * Paste your YouTube, Vimeo, Google Drive, or local .mp4 path below:
     * Example: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID"
     * Example: "assets/videos/showreel.mp4"
     */
    videoUrl: ""
  },

  /**
   * EXACTLY THREE FEATURED WEDDING FILMS
   * Replace each `videoUrl` with your own film link when ready.
   */
  featuredFilms: [
    {
      id: "film-highlight",
      category: "Wedding Highlight Film",
      coupleTitle: "Aarav & Meera — Lake Palace Vows",
      location: "Udaipur, Rajasthan",
      duration: "04:45",
      thumbnail: "assets/film-highlight.jpg",
      description:
        "An intimate dusk wedding highlight weaving handwritten vows, lakeside pheras, ambient temple bells, and warm candlelight cinematography.",
      videoUrl: "" // Paste YouTube / Vimeo / Google Drive / MP4 URL here
    },
    {
      id: "film-cinematic",
      category: "Cinematic Wedding Film",
      coupleTitle: "Vikramaditya & Ananya — Heritage Courtyard",
      location: "Jaipur, Rajasthan",
      duration: "18:30",
      thumbnail: "assets/film-cinematic.jpg",
      description:
        "A royal multi-day wedding feature balancing sweeping architectural frames, family speeches, traditional shehnai textures, and crisp multi-cam ceremony sync.",
      videoUrl: "" // Paste YouTube / Vimeo / Google Drive / MP4 URL here
    },
    {
      id: "film-reel",
      category: "Wedding Instagram Reels",
      coupleTitle: "Rhea & Kabir — Sangeet & Bridal Entry",
      location: "Jodhpur & Goa",
      duration: "00:42",
      thumbnail: "assets/film-reel.jpg",
      description:
        "A fast-paced, beat-synced vertical wedding reel designed for high retention—blending smooth speed ramps, lehenga twirls, and clean gold-toned highlights.",
      videoUrl: "" // Paste YouTube / Vimeo / Google Drive / MP4 URL here
    }
  ]
};
