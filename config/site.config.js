/**
 * KLE X Adobe Express for Education — Single Source of Truth Configuration
 * Edit values in this file to update branding, palette overrides, videos, links,
 * activities, ideas, copy blocks, and submission backend settings without changing view code.
 */

export const SITE_CONFIG = {
  // Core Brand Identity — Karnatak Lingayat Education Society (KLE)
  brand: {
    appName: 'KLE X Adobe Express for Education',
    societyFullName: 'Karnatak Lingayat Education Society',
    brandPrefix: 'KLE',
    brandConnector: 'X',
    brandSuffix: 'Adobe Express for Education',
    shortName: 'KLE X Express',
    communityName: 'KLE',
    locale: 'en_IN',
    emblemPath: './assets/img/emblem.svg',
    emblemAlt: 'KLE Emblem',
    themeColor: '#7C192E',
    // Optional CSS custom property overrides applied at runtime over css/theme.css defaults.
    // Leave values null or empty string to keep the KLE Royal Maroon / Saffron / Alabaster theme.
    colors: {
      navy900: '',
      navy800: '',
      gold500: '',
      gold600: '',
      cream100: '',
      green600: ''
    }
  },

  // Route Page Titles
  routes: {
    defaultRoute: '/student',
    titles: {
      '/student': 'Student Portal | KLE X Adobe Express for Education',
      '/educator': 'Educator Portal | KLE X Adobe Express for Education',
      notFound: 'Page Not Found | KLE X Adobe Express for Education'
    }
  },

  // Header Configuration
  header: {
    youtubeButtonLabel: 'YouTube Tutorials',
    youtubeChannelName: 'Create Joy Happiness',
    youtubeChannelHandle: '@createjoyhappiness',
    youtubeChannelUrl: 'https://www.youtube.com/@createjoyhappiness',
    youtubeTooltip: {
      eyebrow: 'Create Joy Happiness',
      message: 'Follow the channel and use Adobe Express independently.',
      durationMs: 4000
    },
    audienceToggle: [
      { id: 'student', label: 'Student', route: '#/student' },
      { id: 'educator', label: 'Educator', route: '#/educator' }
    ]
  },

  // Welcome Screen YouTube Promotion Pop-up
  welcomePromo: {
    enabled: true,
    storageKey: 'kle_welcome_yt_promo_seen_v1',
    badge: 'OFFICIAL YOUTUBE LEARNING CHANNEL',
    channelName: 'Create Joy Happiness',
    channelHandle: '@createjoyhappiness',
    channelUrl: 'https://www.youtube.com/@createjoyhappiness',
    headline: 'Learn & Create with Create Joy Happiness',
    description:
      'Subscribe to the Create Joy Happiness YouTube channel for guided Adobe Express tutorials, AI creativity walkthroughs, and classroom project ideas — follow the channel and use Adobe Express independently.',
    highlights: [
      'Step-by-Step Video Guides',
      'Use Adobe Express Independently',
      'For KLE Students & Educators'
    ],
    primaryCtaLabel: 'Follow Create Joy Happiness',
    continueCtaLabel: 'Continue to Portal',
    dismissHint: 'Click anywhere outside this pop-up to continue to the portal'
  },

  // External & Resource Links
  links: {
    adobeExpressLogin: 'https://new.express.adobe.com/',
    adobeExpressSignIn: 'https://new.express.adobe.com/',
    // TODO: Replace with the official KLE Educator Sign-Up Guide PDF/Document URL
    educatorSignupDoc: 'https://new.express.adobe.com/',
    aimPortal: 'https://aeskills.github.io/AIM/',
    // TODO: Confirm the official KLE CPD portal URL once live
    cpdPortalUrl: 'https://aeskills.github.io/CPD/?/kle',
    cpdCertificatePortal: 'https://aeskills.github.io/CPD-Certificate/',
    playStore: 'https://play.google.com/store/apps/details?id=com.adobe.spark.post',
    appStore: 'https://apps.apple.com/app/adobe-express-create-anything/id1051937863'
  },

  // Video URLs (leave empty string "" to render the "Tutorial video coming soon" placeholder)
  // Supports YouTube URLs (watch / youtu.be / embed), Google Drive share links, or direct .mp4/.webm URLs
  videos: {
    studentLogin: '',
    activity1: '',
    activity2: '',
    activity3: '',
    educatorSignup: '',
    studentApp: '',
    educatorApp: ''
  },

  // Hero Carousel Slides (4 slides matching the 4-dot indicator control)
  hero: {
    autoRotateMs: 5500,
    slides: [
      {
        id: 'slide-1',
        desktopImage: './assets/img/hero-campus.jpg',
        mobileImage: './assets/img/hero-campus-mobile.jpg',
        alt: 'Illustrated Karnatak Lingayat Education Society heritage campus with red-tiled roofs, sandstone arches, flowering Gulmohar trees, and students walking with creative devices and books',
        objectPosition: 'center center'
      },
      {
        id: 'slide-2',
        desktopImage: './assets/img/hero-campus.jpg',
        mobileImage: './assets/img/hero-campus-mobile.jpg',
        alt: 'Belagavi-inspired KLE heritage campus verandas and sunlit courtyard',
        objectPosition: '70% 42%'
      },
      {
        id: 'slide-3',
        desktopImage: './assets/img/hero-campus.jpg',
        mobileImage: './assets/img/hero-campus-mobile.jpg',
        alt: 'KLE students walking across the campus courtyard with books and sketchbooks',
        objectPosition: '35% 58%'
      },
      {
        id: 'slide-4',
        desktopImage: './assets/img/hero-campus.jpg',
        mobileImage: './assets/img/hero-campus-mobile.jpg',
        alt: 'KLE campus framed by blooming Gulmohar blossoms and a golden saffron-maroon ceremonial ribbon',
        objectPosition: '54% 25%'
      }
    ]
  },

  // Student Page Copy & Configuration
  student: {
    hero: {
      badge: 'FOR STUDENT',
      subtitle: 'Empowerment through Education — advancing the Karnatak Lingayat Education Society (KLE) community with next-gen digital creativity.',
      primaryCta: {
        label: 'Student Activities',
        targetId: 'student-activities'
      },
      secondaryLink: {
        label: 'Login to Adobe Express',
        hrefKey: 'adobeExpressLogin'
      }
    },
    howToLogin: {
      pill: 'STEP-BY-STEP GUIDE',
      title: 'How to Login',
      videoBadge: 'Must Watch',
      videoKey: 'studentLogin',
      placeholderTitle: 'Tutorial video coming soon',
      placeholderSubtext: 'A quick step-by-step KLE student sign-in walkthrough will appear here shortly.',
      cardHeading: 'Sign in to Adobe Express in under two minutes using your school Student ID.',
      cardParagraph:
        'Log in easily from your school computer, Chromebook, tablet, or smartphone. Ask your school teacher for your official KLE Student ID and password to get started right away.',
      buttonLabel: 'Go to Adobe Express Login',
      buttonHrefKey: 'adobeExpressLogin'
    },
    activitiesSection: {
      pill: 'STUDENT ACTIVITIES',
      titlePrefix: 'Earn Your',
      titleHighlight: 'Participation',
      titleSuffix: 'Certificate',
      intro:
        'Calling all KLE students and teachers! Explore hands-on digital creativity with Adobe Express by crafting stories, generating original visuals, and animating characters with your own voice.',
      infoChip:
        'Complete all 3 activities below and submit your work to earn your participation certificate',
      detailsForm: {
        title: 'KLE X Adobe Express for Education: Student Details',
        subtitle: 'Enter your details carefully — these will appear on your participation certificate.',
        fields: {
          studentName: {
            label: 'Name of the Student',
            placeholder: 'Enter your full name',
            required: true
          },
          schoolName: {
            label: 'Name of the School',
            placeholder: 'e.g., KLE School, Belagavi / Hubballi / Bengaluru',
            required: true
          },
          studentClass: {
            label: 'Class',
            placeholder: 'Select your class',
            required: true
          },
          section: {
            label: 'Section',
            optionalTag: '(Optional)',
            placeholder: 'e.g., A, B, C',
            required: false
          },
          consent: {
            label: 'I agree that my name will be used for my participation certificate.',
            required: true
          }
        }
      },
      progress: {
        counterTemplate: '{completed} of {total} activities submitted',
        certificateButtonLabel: 'Get Certificate',
        disabledHint: 'Submit all 3 activities and complete your student details above to unlock your certificate.',
        unlockedHint: 'All 3 activities submitted! Click Get Certificate to generate your KLE participation certificate.'
      },
      aimBanner: {
        eyebrow: 'To Explore more activities, Visit AIM',
        pill: 'More Student Activities',
        title: 'AIM — Activity Implementation Plan Portal',
        description: 'Discover structured grade-wise projects, creative prompts, and guided learning pathways.',
        buttonLabel: 'Click Here',
        hrefKey: 'aimPortal'
      }
    }
  },

  // Class Dropdown Options (Class 1 to Class 12)
  classes: [
    'Class 1',
    'Class 2',
    'Class 3',
    'Class 4',
    'Class 5',
    'Class 6',
    'Class 7',
    'Class 8',
    'Class 9',
    'Class 10',
    'Class 11',
    'Class 12'
  ],

  // Student Activities List
  activities: [
    {
      id: 'activity-1',
      number: 1,
      title: 'Make a Comic Strip',
      skills: [
        'Creative thinking',
        'Storytelling',
        'Visual communication',
        'Digital design'
      ],
      description:
        'Design a fun 4-to-5 panel comic strip showing a memorable school moment, friendship, teamwork, or a small positive choice that makes a big difference in your KLE school community.',
      ideasHeading: 'Story Ideas',
      ideas: [
        'One small choice: noticing a running water fountain in the school corridor and turning it into a campus water-saving club.',
        'The morning assembly surprise: helping a nervous new classmate feel welcome on their very first day at our KLE school.',
        'Rainy day science fair: when the power flickers during our project showcase and teamwork saves the demonstration.',
        'The mystery of the missing library bookmark that leads two friends across the school garden and art room.',
        'Zero-waste tiffin challenge: how our class turned lunch break into an eco-friendly celebration.',
        'Kannada Rajyotsava cultural practice: turning a stage-fright moment into the loudest cheer of the day.',
        'Kindness relay: one student shares crayons in art period and starts a chain of helpful deeds across every classroom.',
        'The school eco-garden journal: following a tiny sapling from monsoon planting day to its first blooming flower.'
      ],
      demoImage: './assets/img/demo-comic-strip.jpg',
      demoAlt: 'Sample 5-panel educational comic strip demonstrating how one kind choice inspires classmates across a school campus',
      demoCaption: 'Demo: 5-Panel Comic Strip — "One Choice Makes a Difference"',
      ctaLabel: 'Click here to Make a Comic Strip on Adobe Express',
      ctaUrl: 'https://www.adobe.com/express/create/comic-strip',
      videoKey: 'activity1',
      videoButtonLabel: 'Watch Video Guide',
      videoModalTitle: 'Activity 1: Make a Comic Strip — Video Guide',
      videoPlaceholderSubtext: 'A guided walkthrough on building your comic strip in Adobe Express is coming soon.',
      inputLabel: 'Paste Your Activity 1: Make a Comic Strip Adobe Express Link',
      inputPlaceholder: 'https://new.express.adobe.com/...',
      acceptedLinksHint:
        'Accepted links: https://go.adobe.com/..., https://new.express.adobe.com/..., or https://express.adobe.com/...',
      linkRegex: '^https:\\/\\/(go\\.adobe\\.com|new\\.express\\.adobe\\.com|express\\.adobe\\.com)\\/\\S+$'
    },
    {
      id: 'activity-2',
      number: 2,
      title: 'Generate an Image',
      skills: [
        'Imagination',
        'Prompt writing',
        'Observation',
        'Visual design'
      ],
      description:
        'Use classroom-safe Generative AI in Adobe Express to turn descriptive sentences into original artwork. Experiment with lighting, art styles, and vivid details to bring your imagination to life.',
      ideasHeading: 'Prompt Ideas',
      ideas: [
        'My dream KLE school building surrounded by flowering trees, solar-powered glass domes, and an open-air reading courtyard in warm golden morning sunlight, storybook illustration style.',
        'Classroom of the future with holographic planet models, collaborative wooden desks, indoor plants, and bright sunlight streaming through arched windows, detailed digital art.',
        'A peaceful misty morning in the Western Ghats with emerald hills, waterfalls, fluttering butterflies, and a wooden nature observation deck, soft watercolour painting.',
        'A vibrant school science and robotics exhibition hall filled with eco-friendly inventions, colourful posters, and glowing paper lanterns, crisp editorial illustration.',
        'A magical floating library shaped like an open banyan tree with cosy reading nooks, glowing fireflies, and starry twilight skies, whimsical concept art.',
        'Festive school courtyard decorated with marigold garlands, colourful rangoli patterns, and warm clay lamps celebrating harvest season, joyful illustrated art style.',
        'An underwater marine biology classroom inside a crystal dome where curious sea turtles and coral reefs glow softly outside the windows, cinematic illustration.',
        'A clean green future city in Karnataka with bicycle skyways, vertical rooftop gardens, electric buses, and sunlit heritage arches, bright architectural artwork.'
      ],
      demoImage: './assets/img/demo-generated-image.jpg',
      demoAlt: 'Sample gallery of four imaginative landscape illustrations created with text-to-image prompts',
      demoCaption: 'Demo: Generated Image Gallery — Imaginative Campus & Nature Scenes',
      ctaLabel: 'Click here to Generate an Image on Adobe Express',
      ctaUrl: 'https://new.express.adobe.com/home/features/generate-image',
      videoKey: 'activity2',
      videoButtonLabel: 'Watch Video Guide',
      videoModalTitle: 'Activity 2: Generate an Image — Video Guide',
      videoPlaceholderSubtext: 'A guided tutorial on writing creative prompts in Adobe Express is coming soon.',
      inputLabel: 'Paste Your Activity 2: Generate an Image Adobe Express Link',
      inputPlaceholder: 'https://new.express.adobe.com/...',
      acceptedLinksHint:
        'Accepted links: https://go.adobe.com/..., https://new.express.adobe.com/..., or https://express.adobe.com/...',
      linkRegex: '^https:\\/\\/(go\\.adobe\\.com|new\\.express\\.adobe\\.com|express\\.adobe\\.com)\\/\\S+$'
    },
    {
      id: 'activity-3',
      number: 3,
      title: 'Animate a Character',
      skills: [
        'Public speaking',
        'Scriptwriting',
        'Confidence',
        'Digital storytelling'
      ],
      description:
        'Choose an expressive character, pick a fun background, and record a short 20-to-30 second voice message. Adobe Express automatically brings your character to life with synced motion and speech.',
      ideasHeading: 'Script Ideas',
      ideas: [
        'Save Water Every Day: "Namaskara friends! Did you know one dripping water line can waste buckets every single day? Let us pledge at our KLE school to close every nozzle tightly and protect every precious drop!"',
        'Plant a Tree, Grow Tomorrow: "Hello everyone! One sapling we plant during the monsoon gives shade, cool breeze, and homes for birds for decades. Let us each adopt a tree and care for it together!"',
        'Digital Kindness Matters: "Hi classmates! Being kind online is just as important as being kind in the corridor. Before you post or comment, pause and ask — is it helpful, honest, and respectful?"',
        'My Favourite Science Wonder: "Welcome to my mini science minute! Ever wondered how rainbows appear after a shower? Sunlight bends through tiny rain droplets and splits into seven dazzling colours!"',
        'Zero-Plastic School Pledge: "Greetings from our eco-club! Bring a reusable steel bottle and cloth bag to school every day. Small daily habits keep our campus, lakes, and neighbourhood sparkling clean!"',
        'Celebrate Reading Together: "Hey book lovers! Even ten minutes of reading a story before bedtime boosts vocabulary, sparks fresh ideas, and takes you anywhere in the universe without leaving your desk!"',
        'Healthy Habits, Happy Mind: "Good morning friends! Drink plenty of water, stretch between study sessions, eat colourful fruits, and get a restful sleep — a healthy routine powers super creativity!"',
        'Thank You, Teachers: "Hello everyone! Today I want to celebrate our wonderful KLE teachers who patiently guide our curiosity, encourage every question, and help us shine with confidence!"'
      ],
      demoImage: './assets/img/demo-animate-character.jpg',
      demoAlt: 'Sample animated character demonstration thumbnail showing a cheerful character speaking against a nature scene with a play badge',
      demoCaption: 'Demo: Animate a Character — Voice-Synced Educational Clip',
      demoHasPlayOverlay: false,
      ctaLabel: 'Click here to Animate a Character on Adobe Express',
      ctaUrl: 'https://new.express.adobe.com/home/tools/animate-from-audio',
      videoKey: 'activity3',
      videoButtonLabel: 'Watch Video Guide',
      videoModalTitle: 'Activity 3: Animate a Character — Video Guide',
      videoPlaceholderSubtext: 'A guided walkthrough on recording and animating characters in Adobe Express is coming soon.',
      inputLabel: 'Paste Your Activity 3: Animate a Character Adobe Express Link',
      inputPlaceholder: 'https://new.express.adobe.com/...',
      acceptedLinksHint:
        'Accepted links: https://go.adobe.com/..., https://new.express.adobe.com/..., or https://express.adobe.com/...',
      linkRegex: '^https:\\/\\/(go\\.adobe\\.com|new\\.express\\.adobe\\.com|express\\.adobe\\.com)\\/\\S+$'
    }
  ],

  // Educator Page Copy & Configuration
  educator: {
    hero: {
      badge: 'FOR EDUCATOR',
      subtitle: 'Empowerment through Education — advancing the Karnatak Lingayat Education Society (KLE) community with next-gen digital creativity.',
      primaryCta: {
        label: 'Sign Up',
        targetId: 'how-to-sign-up'
      },
      secondaryCta: {
        label: 'Sign In',
        hrefKey: 'adobeExpressSignIn'
      }
    },
    howToSignUp: {
      pill: 'STEP-BY-STEP GUIDE',
      title: 'How to Sign Up',
      videoBadge: 'Must Watch',
      videoKey: 'educatorSignup',
      placeholderTitle: 'Tutorial video coming soon',
      placeholderSubtext: 'The complete KLE educator sign-up and account verification walkthrough will appear here shortly.',
      cardHeading: 'Set up your KLE educator account on Adobe Express in minutes.',
      cardParagraph:
        'Verify your official KLE educator account to unlock classroom-safe AI tools, curriculum-ready lesson templates, printable worksheets, and rich creative workflows at no cost for you and your students.',
      primaryButtonLabel: 'Open Sign Up Document',
      primaryButtonHrefKey: 'educatorSignupDoc',
      secondaryButtonLabel: 'Sign in to Adobe Express',
      secondaryButtonHrefKey: 'adobeExpressSignIn'
    },
    cpdTraining: {
      pill: 'PROFESSIONAL DEVELOPMENT',
      title: 'Teacher Training / CPD',
      subtitle:
        'Build digital creativity skills and earn official CPD recognition designed specifically for KLE educators.',
      thumbnail: './assets/img/cpd-portal-thumb.png',
      thumbnailAlt: 'Preview of the KLE Teacher Training and CPD learning portal interface',
      thumbnailBadge: 'For KLE Teachers',
      cardHeading: 'Elevate your teaching practice at KLE with structured, certified CPD learning.',
      cardParagraph:
        'Join the KLE CPD Foundation Programme to integrate Adobe Express seamlessly into everyday teaching through guided lessons, interactive digital pedagogy, formative assessments, and applied classroom design projects.',
      chips: [
        'Official CPD Certification',
        'Interactive Digital Pedagogy',
        'CPD Certificate on Completion'
      ],
      buttonLabel: 'Open KLE CPD Portal',
      buttonVariant: 'green',
      hrefKey: 'cpdPortalUrl'
    },
    cpdCertificate: {
      pill: 'AUTOMATED QUICK GUIDE',
      title: 'CPD Quick Certificate Guide',
      subtitle:
        'Watch the quick tutorial, remix the ready-made template, submit your Adobe Express link, and avail your official CPD certificate within a minute.',
      thumbnail: './assets/img/cpd-certificate-thumb.png',
      thumbnailAlt: 'Preview of the Automated CPD Quick Certificate Portal showing instant certificate download',
      cardBadge: 'AVAIL IN UNDER 1 MINUTE',
      cardHeading: 'Avail Your Official CPD Certificate Within a Minute',
      cardParagraph:
        'Follow our streamlined express pathway: explore the guided video walkthrough, customize a remixable Adobe Express classroom template, paste your finished project link, and immediately download your official CPD certificate.',
      chips: [
        'Automated Quick Guide',
        'Certificate in 1 Minute',
        'Tutorials & Remixable Templates',
        'Instant Download'
      ],
      buttonLabel: 'Open CPD Quick Certificate Guide',
      buttonVariant: 'gold',
      hrefKey: 'cpdCertificatePortal'
    }
  },

  // Shared "Download the App" Section Copy & Assets
  appDownload: {
    qrCardTitle: 'Scan to Download App',
    qrCardSubtitle: 'Point your phone camera at a code to open the store.',
    qrCaption: 'Tap a code to enlarge it',
    googlePlay: {
      topText: 'GET IT ON',
      mainText: 'Google Play',
      hrefKey: 'playStore',
      qrLabel: 'Android QR',
      qrPath: './assets/img/qr-android.png',
      qrAlt: 'QR code to download Adobe Express from Google Play Store for Android'
    },
    appStore: {
      topText: 'Download on the',
      mainText: 'App Store',
      hrefKey: 'appStore',
      qrLabel: 'iOS QR',
      qrPath: './assets/img/qr-ios.png',
      qrAlt: 'QR code to download Adobe Express from Apple App Store for iOS'
    },
    audiences: {
      student: {
        badge: 'EMPOWERING DIGITAL CREATIVITY',
        heading: 'Create Beautiful Classroom Work With Adobe Express',
        paragraph:
          'Adobe Express for Education gives KLE students access to classroom-safe generative AI tools, ready-to-use presentation templates, poster designs, video editing features and creative worksheets. Download the app today and unleash your imagination.'
      },
      educator: {
        badge: 'EMPOWERING KLE CLASSROOMS',
        heading: 'Create Engaging Lesson Visuals With Adobe Express',
        paragraph:
          'Adobe Express for Education equips KLE educators with classroom-safe generative AI tools, ready-to-use lesson presentations, classroom posters, video explainers and worksheets right on your phone or tablet. Download the app to design standout learning materials anytime.'
      }
    }
  },

  // Footer Configuration
  footer: {
    showEmblem: true,
    note: 'Karnatak Lingayat Education Society • Empowerment through Education'
  },

  // Submission & Certificate Service Settings
  submission: {
    // Switch between "mock" (offline localStorage) and "appsscript" (Google Apps Script backend)
    SUBMISSION_SOURCE: 'mock',
    storageKey: 'kle_adobe_express_progress_v1',
    minCooldownMs: 1200,
    // TODO: Set your deployed Google Apps Script Web App URL when switching SUBMISSION_SOURCE to "appsscript"
    appsScriptEndpoint: '',
    // TODO: Set your certificate generator API endpoint or template configuration when ready
    certificateEndpoint: ''
  },

  // Analytics Configuration (empty string = disabled)
  analytics: {
    ga4MeasurementId: ''
  }
};
