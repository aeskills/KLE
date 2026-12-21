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
      message: 'Subscribe on YouTube to explore Adobe Express independently.',
      durationMs: 4000
    },
    audienceToggle: [
      { id: 'student', label: 'Student', route: '#/student' },
      { id: 'educator', label: 'Educator', route: '#/educator' }
    ]
  },

  // Welcome Screen YouTube Promotion Pop-up (shown on every load / reload)
  welcomePromo: {
    enabled: true,
    badge: 'YOUTUBE CHANNEL',
    channelName: 'Create Joy Happiness',
    channelHandle: '@createjoyhappiness',
    channelUrl: 'https://www.youtube.com/@createjoyhappiness',
    headline: 'Explore Adobe Express Independently!',
    description:
      'Subscribe to our YouTube channel for Adobe Express tutorials, AI design tips, and live learning sessions for students & teachers.',
    highlights: [
      { icon: '🎬', label: 'Quick Tutorials' },
      { icon: '✨', label: 'AI Creativity Tips' },
      { icon: '📡', label: 'Live Sessions' }
    ],
    primaryCtaLabel: 'Subscribe on YouTube',
    continueCtaLabel: 'Continue to Portal'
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
    studentLogin: 'https://www.youtube.com/watch?v=y7da9oY5HbE',
    activity1: 'https://youtu.be/yo18LrVT1jk',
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
      poster: './assets/img/how-to-login-thumb.jpg',
      posterAlt: 'KLE student signing in to Adobe Express on a laptop in a sunlit school classroom',
      durationBadge: 'Quick Guide • 2 min',
      overlayTitle: 'Fast Adobe Express Login Guide',
      overlaySubtext:
        'Watch how to sign in with your KLE Student ID (@kle.aeedu.in), explore tools, and share your project links.',
      overlayTags: ['KLE Student ID', 'Mobile & Desktop', 'Step-by-Step'],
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
        'Hello, KLE students and teachers! Every classroom is full of stories, ideas and imagination. Now it\'s your turn to bring them to life using Adobe Express. Presented for schools of the Karnatak Lingayat Education Society (KLE).',
      infoChip:
        'To get your certificate, complete all 3 activities below and submit your work',
      detailsForm: {
        title: 'KLE X Adobe Express for Education: Student Details',
        subtitle: 'Please enter your name correctly, as it will appear on your certificate.',
        fields: {
          studentName: {
            label: 'Name of the Student',
            placeholder: 'Enter your full name',
            required: true
          },
          schoolName: {
            label: 'Name of the School (KLE school or institution)',
            placeholder: 'e.g., KLE School, Belagavi / Hubballi / Bengaluru',
            required: true
          },
          studentClass: {
            label: 'Grade / Class',
            placeholder: 'Select your grade / class',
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

  // Student Activities List (updated from KLE Student Activities PDF)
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
        'Imagine you are a comic book author! Think of a short story, create your own characters, and type your story into the Adobe Express Comic Strip maker. Add fun dialogues and bright pictures to bring it to life.',
      ideasHeading: 'Story ideas (pick one or write your own)',
      ideas: [
        {
          title: 'The water saver',
          text: 'A student at a KLE school notices a tap left running in the school washroom every day. She puts up reminder posters, and soon the whole school starts saving water.'
        },
        {
          title: 'Clean classroom challenge',
          text: 'A KLE class is always messy after lunch. The students make a game out of cleaning up, and their classroom wins the cleanest class award.'
        },
        {
          title: 'The new student',
          text: 'A new student joins the class and feels shy and alone. One kind classmate invites him to play, and soon he has a group of friends.'
        },
        {
          title: 'The science fair surprise',
          text: "A team's volcano model stops working on the day of the science fair. They work together, fix it just in time, and learn what went wrong."
        },
        {
          title: 'Plant a tree day',
          text: 'A group of friends plant a small tree in the school garden. They take turns watering it, and years later it gives shade to new students.'
        },
        {
          title: 'Road safety hero',
          text: 'A girl teaches her little brother how to cross the road safely: stop, look both ways, and use the zebra crossing.'
        },
        {
          title: 'Kannada Rajyotsava celebration',
          text: 'A class prepares for Kannada Rajyotsava at school. They make flags, learn a song and share stories about Karnataka, and the whole school celebrates together.'
        },
        {
          title: "A raindrop's journey (for teachers)",
          text: 'Explain the water cycle as a comic. A raindrop called Drip falls from a cloud, flows into a river, warms up in the sun, and rises back into the sky.'
        }
      ],
      demoImage: './assets/img/demo-comic-strip.jpg',
      demoAlt: 'Sample 5-panel educational comic strip demonstrating how one positive choice inspires classmates across a KLE school campus',
      demoCaption: 'Demo: Comic Strip',
      ctaLabel: 'Click here to make your Comic Strip on Adobe Express',
      ctaUrl: 'https://www.adobe.com/express/create/comic-strip',
      videoKey: 'activity1',
      videoButtonLabel: 'Watch Video Guide',
      videoModalTitle: 'Activity 1: Make a Comic Strip — Video Guide',
      videoPlaceholderSubtext: 'A guided walkthrough on building your comic strip in Adobe Express is coming soon.',
      inputLabel: 'Paste Your Activity 1: Make a Comic Strip Adobe Express Link',
      inputPlaceholder: 'https://new.express.adobe.com/...',
      acceptedLinksHint:
        'Accepted links must start with: https://express.adobe.com/, https://new.express.adobe.com/, or https://go.adobe.com/',
      linkRegex: '^https:\\/\\/(express\\.adobe\\.com|new\\.express\\.adobe\\.com|go\\.adobe\\.com)\\/\\S+$'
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
        'Think of a place, an idea or a moment you would love to see as a picture. Go to the Adobe Express homepage and click Generate image. Describe your picture in words: who or what is in it, where it is, and what style you want. Not happy with the result? Add more details and try again!',
      ideasHeading: 'Prompt ideas (pick one or write your own)',
      ideas: [
        {
          title: 'My dream KLE school',
          text: 'A colourful school building with a rooftop garden, a big library with bean bags, and children playing in a sunny playground, cartoon style.'
        },
        {
          title: 'Classroom of the future',
          text: 'A bright classroom in the year 2050, with floating screens, friendly robot helpers and students working together, 3D cartoon style.'
        },
        {
          title: 'Solar system',
          text: 'The eight planets of the solar system lined up around a glowing sun, with stars and a small rocket flying past, bright and fun.'
        },
        {
          title: 'Rainy day',
          text: 'Children in colourful raincoats jumping in puddles on a rainy street, paper boats floating in the water, watercolour style.'
        },
        {
          title: 'Forest friends',
          text: 'A deer, a rabbit, an owl and a squirrel having a picnic in a green forest clearing, soft and cute storybook style.'
        },
        {
          title: 'Busy market',
          text: 'A busy outdoor market with fruit and vegetable stalls, people shopping, and bright umbrellas over the shops, warm morning light.'
        },
        {
          title: 'Dasara celebration',
          text: 'Families celebrating Dasara with decorated streets, a festive procession, lamps and colourful clothes, joyful and festive, cartoon style.'
        },
        {
          title: 'Festival celebration',
          text: 'Families celebrating a festival together at night, with lights, music, colourful clothes and fireworks in the sky, joyful and festive.'
        }
      ],
      demoImage: './assets/img/demo-generated-image.jpg',
      demoAlt: 'Sample gallery of four imaginative landscape illustrations created with text-to-image prompts',
      demoCaption: 'Demo: Generated Images',
      ctaLabel: 'Click here to generate your image on Adobe Express',
      ctaUrl: 'https://new.express.adobe.com/home/features/generate-image',
      videoKey: 'activity2',
      videoButtonLabel: 'Watch Video Guide',
      videoModalTitle: 'Activity 2: Generate an Image — Video Guide',
      videoPlaceholderSubtext: 'A guided tutorial on writing creative prompts in Adobe Express is coming soon.',
      inputLabel: 'Paste Your Activity 2: Generate an Image Adobe Express Link',
      inputPlaceholder: 'https://new.express.adobe.com/...',
      acceptedLinksHint:
        'Accepted links must start with: https://express.adobe.com/, https://new.express.adobe.com/, or https://go.adobe.com/',
      linkRegex: '^https:\\/\\/(express\\.adobe\\.com|new\\.express\\.adobe\\.com|go\\.adobe\\.com)\\/\\S+$'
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
        'Pick a cartoon character and give it your voice! Write a short script, record it in your own voice, and watch your character speak. Keep it under 30 seconds, and speak slowly and clearly.',
      ideasHeading: 'Script ideas (pick one or write your own)',
      ideas: [
        {
          title: 'Save water',
          text: 'Hello friends! I am Riya. Did you know that a running tap wastes many litres of water every minute? Always close the tap while brushing your teeth, and fix any leaking tap at home. Every drop counts!'
        },
        {
          title: 'Plant a tree',
          text: "Hi! I am Arjun. Last month I planted a small tree outside my house. Trees give us clean air, shade and a home for birds. This year, let's all plant one tree each!"
        },
        {
          title: 'Healthy eating',
          text: 'Hello everyone! I am Meera. I used to eat chips every day, but now I eat fruits and vegetables too. They give me energy to play and study. Try adding one fruit to your lunchbox today!'
        },
        {
          title: 'Road safety',
          text: 'Hi! I am Kabir. Before crossing the road, I always stop, look left, look right, and look left again. I use the zebra crossing and never run across. Stay safe on the road!'
        },
        {
          title: 'My favourite book',
          text: 'Hello! I am Sara, and I love reading. My favourite book is ___ because ___. Reading takes me to new places without leaving my room. What is your favourite book?'
        },
        {
          title: 'Say no to plastic',
          text: 'Hi friends! I am Aman. Plastic bags take hundreds of years to break down. I carry a cloth bag when I go shopping with my family. Will you do the same?'
        },
        {
          title: "Teacher's welcome (for teachers)",
          text: "Good morning, class! I am ___, your ___ teacher. This year we will learn, explore and create amazing things together. Remember, there are no silly questions. Let's have a great year!"
        },
        {
          title: 'Introduce yourself',
          text: 'Hello! My name is ___ and I study in Class ___ at a KLE school. My favourite subject is ___. In my free time I love to ___. When I grow up, I want to be a ___!'
        }
      ],
      demoImage: './assets/img/demo-animate-character.jpg',
      demoAlt: 'Sample animated character demonstration thumbnail showing a cheerful student character speaking with sound waves and a play badge',
      demoCaption: 'Demo: Animate a Character',
      demoHasPlayOverlay: false,
      ctaLabel: 'Click here to animate your character on Adobe Express',
      ctaUrl: 'https://new.express.adobe.com/home/tools/animate-from-audio',
      videoKey: 'activity3',
      videoButtonLabel: 'Watch Video Guide',
      videoModalTitle: 'Activity 3: Animate a Character — Video Guide',
      videoPlaceholderSubtext: 'A guided walkthrough on recording and animating characters in Adobe Express is coming soon.',
      inputLabel: 'Paste Your Activity 3: Animate a Character Adobe Express Link',
      inputPlaceholder: 'https://new.express.adobe.com/...',
      acceptedLinksHint:
        'Accepted links must start with: https://express.adobe.com/, https://new.express.adobe.com/, or https://go.adobe.com/',
      linkRegex: '^https:\\/\\/(express\\.adobe\\.com|new\\.express\\.adobe\\.com|go\\.adobe\\.com)\\/\\S+$'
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
      cardBadge: 'FOR KLE TEACHERS',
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
    SUBMISSION_SOURCE: 'appsscript',
    storageKey: 'kle_adobe_express_progress_v1',
    minCooldownMs: 1200,
    appsScriptEndpoint:
      'https://script.google.com/macros/s/AKfycbwL3egzcpvNnZMjgllMhaKnlLtT4qqgvv67WblZobwWrWDDRB4u8BEnJaG8C4M0cAsU/exec',
    // TODO: Set your certificate generator API endpoint or template configuration when ready
    certificateEndpoint: ''
  },

  // Analytics Configuration (empty string = disabled)
  analytics: {
    ga4MeasurementId: 'G-6492V4JWVG'
  }
};
