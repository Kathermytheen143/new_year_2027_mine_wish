/**
 * ============================================================================
 * CENTRAL CONFIGURATION FILE — A Little Surprise, Just For You (2027)
 * ============================================================================
 * Edit this file to personalise every text, name, photo, wish, and setting
 * without touching any application logic.
 *
 * IMPORTANT:
 * - Use relative paths (e.g., "assets/images/photo-1.svg") so the site
 *   works seamlessly on GitHub Pages under any repository subpath.
 * - Keep personal details out of index.html <meta> tags if you want privacy
 *   in social link previews.
 * ============================================================================
 */

window.GIFT_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. Personalisation (Names & Year)
  // --------------------------------------------------------------------------
  recipientName: "My loosu pondatiiiiii",
  senderName: "With All My Heart",
  year: "2027",

  // --------------------------------------------------------------------------
  // 2. Welcome Screen
  // --------------------------------------------------------------------------
  welcome: {
    heading: "A Little Surprise, Just For You",
    subtitle: "Before this beautiful new year begins, I have something special for you.",
    instruction: "Touch the gift to discover your surprise.",
    maxTouches: 5
  },

  // --------------------------------------------------------------------------
  // 3. Five-Touch Unlock Messages (Index 0 = Touch 1 ... Index 3 = Touch 4)
  // --------------------------------------------------------------------------
  touchMessages: [
    "Hey! Someone left a little surprise for you.",
    "Curious to know what's inside?",
    "Some gifts are not about what's inside, but who they're meant for.",
    "Just one more touch... Something beautiful is waiting for you."
  ],

  // --------------------------------------------------------------------------
  // 4. Celebration Screen (Revealed on the 5th Touch)
  // --------------------------------------------------------------------------
  celebration: {
    bannerText: "HAPPY NEW YEAR 2027!",
    // "{recipient}" is automatically replaced with recipientName above
    greetingTemplate: "Happy New Year 2027, {recipient}!",
    wishMessage:
      "May this new year bring endless happiness, beautiful memories, peaceful moments, and everything your heart wishes for.",
    ctaButtonText: "There's More For You"
  },

  // --------------------------------------------------------------------------
  // 5. Memory Gallery ("Some Moments Are Forever")
  //    Replace `src` with your own photos inside assets/images/
  // --------------------------------------------------------------------------
  gallery: {
    title: "Some Moments Are Forever",
    subtitle: "Tap any memory to view it closer",
    photos: [
      {
        src: "assets/images/memory-3.jpg",
        alt: "Always watching over from the clouds",
        caption: "In every prayer, in every sky",
        style: "tilted-left"
      },
      
      {
        src: "assets/images/memory-2.jpg",
        alt: "Love You Amma illustration",
        caption: "Always my safe place & comfort",
        style: "tilted-right"
      },
      
      {
        src: "assets/images/memory-1.jpg",
        alt: "A cherished keepsake treasured forever",
        caption: "A tiny piece of you, treasured forever",
        style: "polaroid" // "polaroid" | "tilted-left" | "tilted-right" | "floating"
      },
      
      {
        src: "assets/images/memory-4.jpg",
        alt: "A precious hair clip keepsake",
        caption: "Little keepsakes that mean the world",
        style: "floating"
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 6. Secret Letter ("A Letter From My Heart")
  //    Use "{recipient}" and "{sender}" placeholders anywhere in the letter.
  // --------------------------------------------------------------------------
  letter: {
    title: "A Letter From My Heart",
    tapPrompt: "Tap the wax seal to open your letter",
    skipTypingLabel: "Read full letter",
    body: `Dear {recipient},

As another year begins, I just want you to know how special you are.

May 2027 fill your life with happiness, peace, endless smiles, beautiful memories, and wonderful opportunities.

Whatever happens, I hope you always find a reason to smile.

You deserve all the beautiful things this world has to offer.

Happy New Year!

With love,
{sender}`
  },

  // --------------------------------------------------------------------------
  // 7. Five Surprise Message Cards (Mini Gift Boxes)
  // --------------------------------------------------------------------------
  surpriseGifts: [
    {
      id: "happiness",
      title: "Happiness",
      message: "May your days be filled with countless reasons to smile.",
      color: "#F4CF79",
      accent: "#663399",
      animation: "pop-spin"
    },
    {
      id: "success",
      title: "Success",
      message: "May every dream you work towards become a beautiful reality.",
      color: "#F29BC2",
      accent: "#3E1B6E",
      animation: "flip-glow"
    },
    {
      id: "peace",
      title: "Peace",
      message: "May your heart always find peace, even on difficult days.",
      color: "#A8E6CF",
      accent: "#1E3A5F",
      animation: "float-bloom"
    },
    {
      id: "love",
      title: "Love",
      message: "May you always be surrounded by genuine love and kindness.",
      color: "#FF8DA1",
      accent: "#5A1846",
      animation: "heart-burst"
    },
    {
      id: "memories",
      title: "Beautiful Memories",
      message: "May this year give you memories that stay with you forever.",
      color: "#D4B2FF",
      accent: "#28144B",
      animation: "star-rise"
    }
  ],

  // --------------------------------------------------------------------------
  // 8. Make a Wish Section
  // --------------------------------------------------------------------------
  makeAWish: {
    title: "Close Your Eyes and Make a Wish",
    instruction: "Touch the glowing star to send your wish into 2027",
    wishGrantedMessage: "I hope every beautiful wish in your heart comes true."
  },

  // --------------------------------------------------------------------------
  // 9. Final Emotional Ending Screen
  // --------------------------------------------------------------------------
  ending: {
    title: "Here's to a Beautiful 2027",
    lines: [
      "365 new days.",
      "365 new opportunities.",
      "Countless reasons to smile.",
      "And a whole new chapter waiting for you.",
      "Nii sonna maari each month namma new thing learn pannalam da chellapulla, nammalaala mudincha alavuku namma eallathayu learn pannuvom da maa.",
      "Namaku entha 2027 year oru best year ha erukka naa Perumal ta vendikure da maa."
    ],
    // "{recipient}" is automatically replaced with recipientName
    signatureTemplate: "Made with love, especially for {recipient}.",
    replayButtonText: "Replay the Surprise",
    shareButtonText: "Share This Gift",
    shareTitle: "A Little Surprise, Just For You 🎁",
    shareText: "Someone sent a magical New Year 2027 surprise! Touch the gift to open it."
  },

  // --------------------------------------------------------------------------
  // 10. Audio Configuration
  //     Place your MP3/OGG/WAV files in assets/audio/ or leave as-is to use
  //     the built-in Web Audio API magical synthesizer (works with zero files!).
  // --------------------------------------------------------------------------
  audio: {
    backgroundMusic: "assets/audio/background-music.mp3",
    tapSound: "assets/audio/tap.mp3",
    openSound: "assets/audio/open.mp3",
    celebrationSound: "assets/audio/celebration.mp3",
    envelopeSound: "assets/audio/envelope.mp3",
    musicVolume: 0.35,
    sfxVolume: 0.55
  },

  // --------------------------------------------------------------------------
  // 11. Theme Colours & Animation Settings
  // --------------------------------------------------------------------------
  theme: {
    midnightBlack: "#080816",
    deepPurple: "#170B36",
    royalPurple: "#663399",
    rosePink: "#F29BC2",
    luxuryGold: "#F4CF79",
    pearlWhite: "#FFF5FA"
  },

  animations: {
    // Automatically reduced on low-power devices or when prefers-reduced-motion is set
    particleCountDesktop: 55,
    particleCountMobile: 26,
    typingSpeedMs: 32,
    letterTypingSpeedMs: 22
  }
};
