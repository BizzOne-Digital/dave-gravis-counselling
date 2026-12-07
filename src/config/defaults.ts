import type { SettingsDTO, ServiceDTO, PackageDTO, CoachDTO, FaqDTO, PageData } from "@/types";

export const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

/** Site imagery (served from /public/images). Numbered images are illustrative stock; images/client/* are real photos of Dave & Marni. */
const L = (f: string) => `/images/${f}`;
export const IMG = {
  heroDesktop: L("01-hero-desktop.webp"),
  heroMobile: L("02-hero-mobile.webp"),
  welcome: L("03-welcome-image.webp"),
  welcomeAlt: L("04-welcome-small-image.webp"),
  spiritual: L("05-spiritual-counselling.webp"),
  relationship: L("06-relationship-coaching.webp"),
  forestLight: L("07-final-cta-background.webp"),
  mountainsFog: L("08-about-page-banner.webp"),
  couplesBikes: L("09-about-intro.webp"),
  journal: L("10-philosophy-image.webp"),
  approach: L("11-approach-image.webp"),
  online: L("12-online-sessions-image.webp"),
  lake: L("13-services-page-banner.webp"),
  tea: L("14-get-a-quote-image.webp"),
  forestPath: L("15-contact-page-banner.webp"),
  sunrise: L("16-about-closing-cta.webp"),
  social: L("19-social-sharing-image.webp"),
  logo: L("20-logo-brand-mark.png"),
  // Real client photos (Dave & Marni)
  dave: L("client/dave-gravis.webp"),
  marni: L("client/marni-oswald.webp"),
  beach: L("client/dave-marni-beach.webp"),
  wedding: L("client/wedding.webp"),
  rocks: L("client/together-rocks.webp"),
  certRelationship: L("client/cert-relationship-coach.webp"),
  certSpirit: L("client/cert-master-spirit-life-coach.webp"),
};

export const DEFAULT_SETTINGS: SettingsDTO = {
  businessName: "Dave Gravis Counselling",
  subtitle: "Home of Two of Us Coaching",
  tagline: "Compassionate Spiritual Counselling & Relationship Co-Coaching",
  description:
    "Dave Gravis Counselling offers faith-based spiritual counselling with Dave Gravis, and is home to Two of Us Coaching — relationship co-coaching with husband-and-wife team Dave Gravis and Marni Oswald. 100% online via Zoom across Canada.",
  phone: "289-440-0282",
  email: "davegraviscounselling@gmail.com",
  serviceArea: "100% online via Zoom — serving clients across Canada",
  established: "2015",
  brandMark: "",
  footerText:
    "Faith-based spiritual counselling with Dave Gravis, and relationship co-coaching with Dave Gravis and Marni Oswald through Two of Us Coaching. 100% online via Zoom across Canada.",
  contactMethods: ["Phone", "Text", "Email"],
  seoTitle: "Dave Gravis Counselling | Online Spiritual Counselling & Couples Co-Coaching Canada",
  seoDescription:
    "Faith-based online spiritual counselling and relationship co-coaching across Canada. Home of Two of Us Coaching with Dave Gravis and Marni Oswald. Free 15-minute consultation.",
  ogImage: "",
  privacyText:
    "We collect only the information you choose to send us through our forms (name, email, phone number, time zone, the service you are interested in and an optional brief message). This information is used solely to respond to your inquiry and arrange sessions. It is stored securely, is never sold, and is not shared with third parties except the service providers needed to operate this website and deliver email. You may ask us at any time to access, correct or delete the information you have provided by calling or emailing us. Please do not send confidential or sensitive personal details through the website forms. (Draft — subject to client approval before launch.)",
  disclaimer:
    "Dave Gravis Counselling and Two of Us Coaching provide faith-based spiritual counselling and life/relationship coaching only. Our services are non-clinical and do not constitute psychotherapy, clinical counselling, or the diagnosis or treatment of any mental health or medical condition. We are not an emergency service: if you are in crisis or your safety is at risk, call 911 or go to your nearest emergency department, or call or text 9-8-8 (Suicide Crisis Helpline, available 24/7 across Canada).",
};

export const DEFAULT_SERVICES: ServiceDTO[] = [
  {
    _id: "spiritual-counselling",
    slug: "spiritual-counselling",
    title: "Individual Spiritual Counselling",
    provider: "Dave Gravis — Solo",
    price: "$75 CAD per 60-minute session",
    icon: "flower",
    shortDescription:
      "1-on-1 Zoom sessions with Dave for grief, life transitions, and seasons of spiritual doubt.",
    description:
      "Find clarity, peace, and spiritual direction during seasons of grief, transition, doubt, or personal decision-making. In focused, forward-looking 1-on-1 Zoom sessions, Dave helps you align with your values and move forward with clarity and hope.",
    approach:
      "Relationships and personal transitions can feel overwhelming when you are trying to carry them alone. Drawing on over 40 years of church ministry and a Master of Arts in Human Services (Marriage & Family), Dave provides a calm, grace-filled space where you feel genuinely heard.",
    image: IMG.spiritual,
    points: ["Grief and loss", "Life transitions", "Spiritual doubt", "Personal decision-making", "Faith and purpose", "Peace and spiritual direction"],
    ctaLabel: "Book a Free Consultation",
    order: 1,
    enabled: true,
  },
  {
    _id: "relationship-coaching",
    slug: "relationship-coaching",
    title: "Couples & Relationship Co-Coaching",
    provider: "Dave & Marni — Joint",
    price: "$125 CAD per 60-minute session",
    icon: "heart",
    shortDescription:
      "Joint Zoom sessions with Dave and Marni for pre-marital preparation, communication, and relationship building.",
    description:
      "Strong, lasting relationships rarely happen by accident — they are built through intentional communication, mutual grace, and a shared spiritual foundation. Work with Dave and Marni together to strengthen communication, rebuild trust, and deepen your shared faith.",
    approach:
      "Every co-coaching session brings both male and female perspectives into the conversation, creating a balanced, non-partisan space where both partners feel heard, understood, and supported. Sessions are forward-looking and focused on practical, actionable growth.",
    image: IMG.relationship,
    points: [
      "Pre-marital & new marriage foundations",
      "Communication & conflict resolution",
      "Rebuilding trust & connection",
      "Faith & shared purpose",
      "Navigating life transitions",
      "Relationship building",
    ],
    ctaLabel: "Book a Free Consultation",
    order: 2,
    enabled: true,
  },
  {
    _id: "family-dynamics-coaching",
    slug: "family-dynamics-coaching",
    title: "Family Dynamics Co-Coaching",
    provider: "Dave & Marni — Joint",
    price: "$125 CAD per 60-minute session",
    icon: "users",
    shortDescription:
      "Faith-rooted joint Zoom sessions for healthier family boundaries and communication.",
    description:
      "Constructive, faith-rooted joint sessions with Dave and Marni designed to help parents, adult children, and family members improve understanding, set healthy boundaries, and resolve ongoing conflict.",
    approach:
      "Family relationships carry deep history. Together we work on understanding one another, setting healthy boundaries, and practising communication tools that help families move forward with patience and grace.",
    image: IMG.approach,
    points: ["Healthy family boundaries", "Family communication", "Generational tension", "Parenting transitions", "Parents & adult children", "Practical relational tools"],
    ctaLabel: "Book a Free Consultation",
    order: 3,
    enabled: true,
  },
];

const pkg = (p: Omit<PackageDTO, "_id" | "icon" | "featured" | "enabled" | "priceFrom" | "programDuration" | "sessionDuration"> & Partial<PackageDTO>): PackageDTO => ({
  _id: p.slug,
  icon: "sprout",
  featured: false,
  enabled: true,
  priceFrom: Number(p.priceLabel.replace(/[^\d]/g, "")) || 0,
  programDuration: "",
  sessionDuration: "60 minutes each",
  ...p,
});

export const DEFAULT_PACKAGES: PackageDTO[] = [
  pkg({
    slug: "free-consultation", group: "free", order: 0, icon: "phone",
    name: "Complimentary Discovery Call", priceLabel: "$0", sessions: "1 call", sessionDuration: "15 minutes",
    bestFor: "Anyone wondering whether solo counselling or co-coaching is the right fit.",
    description: "A relaxed, no-pressure 15-minute Zoom call to share what you are navigating, ask questions, and see if we are a good fit to work together.",
    features: ["15-minute introductory Zoom call", "No cost and no obligation"],
    ctaLabel: "Book a Free Consultation",
  }),
  pkg({
    slug: "solo-single", group: "solo", order: 1, icon: "sprout",
    name: "Single Session", priceLabel: "$75", sessions: "1 session",
    bestFor: "Focused guidance on a specific question or season.",
    description: "One 1-on-1 spiritual counselling session with Dave via Zoom.",
    features: ["1 × 60-minute Zoom session with Dave"],
    ctaLabel: "Request This Session",
  }),
  pkg({
    slug: "solo-4", group: "solo", order: 2, icon: "layers", featured: true,
    name: "4-Session Renewal Package", priceLabel: "$280", sessions: "4 sessions",
    bestFor: "Steady support through a season of grief, transition, or spiritual doubt.",
    description: "Four 1-on-1 spiritual counselling sessions with Dave via Zoom.",
    features: ["4 × 60-minute Zoom sessions with Dave", "Works out to $70 per session"],
    ctaLabel: "Request This Package",
  }),
  pkg({
    slug: "solo-6", group: "solo", order: 3, icon: "mountain",
    name: "6-Session Transformation Package", priceLabel: "$400", sessions: "6 sessions",
    bestFor: "Deeper, sustained spiritual and personal renewal.",
    description: "Six 1-on-1 spiritual counselling sessions with Dave via Zoom.",
    features: ["6 × 60-minute Zoom sessions with Dave", "Works out to about $66.67 per session"],
    ctaLabel: "Request This Package",
  }),
  pkg({
    slug: "joint-single", group: "joint", order: 4, icon: "heart",
    name: "Single Session", priceLabel: "$125", sessions: "1 session",
    bestFor: "Couples or families wanting focused guidance on a specific challenge.",
    description: "One joint co-coaching session with Dave and Marni via Zoom.",
    features: ["1 × 60-minute Zoom session with Dave & Marni"],
    ctaLabel: "Request This Session",
  }),
  pkg({
    slug: "joint-4", group: "joint", order: 5, icon: "handshake", featured: true,
    name: "4-Session Alignment Package", priceLabel: "$460", sessions: "4 sessions",
    bestFor: "Couples working on communication and recurring patterns.",
    description: "Four joint co-coaching sessions with Dave and Marni via Zoom.",
    features: ["4 × 60-minute Zoom sessions with Dave & Marni", "Works out to $115 per session"],
    ctaLabel: "Request This Package",
  }),
  pkg({
    slug: "joint-6", group: "joint", order: 6, icon: "mountain",
    name: "6-Session Foundation Package", priceLabel: "$675", sessions: "6 sessions",
    bestFor: "Pre-marital preparation or building a lasting foundation together.",
    description: "Six joint co-coaching sessions with Dave and Marni via Zoom.",
    features: ["6 × 60-minute Zoom sessions with Dave & Marni", "Works out to $112.50 per session"],
    ctaLabel: "Request This Package",
  }),
];

export const DEFAULT_COACHES: CoachDTO[] = [
  {
    _id: "dave-gravis",
    slug: "dave-gravis",
    name: "Dave Gravis",
    role: "Founder & Spiritual Counsellor",
    photo: IMG.dave,
    bio:
      "Dave is the founder of Dave Gravis Counselling and a faith-based spiritual counsellor with over 40 years of church ministry experience and more than 15 years offering spiritual guidance to individuals, couples, and families.\n\nHe holds a Master of Arts in Human Services (Specialization in Marriage & Family) and an Honours Bachelor of Arts in Sociology. Dave is a Certified Relationship Coach (CRC), a Certified Master Spirit Life Coach (CMSLC), and a member in good standing with the Certified Coaches Alliance (CCA).",
    qualifications: [
      "Master of Arts in Human Services (Specialization in Marriage & Family) — MA",
      "Honours Bachelor of Arts in Sociology — HBA",
      "Certified Relationship Coach (CRC)",
      "Certified Master Spirit Life Coach (CMSLC)",
      "Member in good standing, Certified Coaches Alliance (CCA)",
    ],
    certificationUrl: "",
    order: 1,
    enabled: true,
  },
  {
    _id: "marni-oswald",
    slug: "marni-oswald",
    name: "Marni Oswald",
    role: "Co-Founder & Certified Relationship Coach",
    photo: IMG.marni,
    bio:
      "Marni is the co-founder of Two of Us Coaching and a Certified Relationship Coach with over 33 years of church service walking alongside individuals, couples, and families. Her passion is helping couples communicate with warmth, patience, and genuine understanding.\n\nMarni holds a Certificate in Marriage, Family & Human Relations from BYU–Idaho and a Diploma in Levels 1 & 2 of American Sign Language from Mohawk College, reflecting her lifelong commitment to accessible, heartfelt communication.",
    qualifications: [
      "Certified Relationship Coach (CRC)",
      "Member in good standing, Certified Coaches Alliance (CCA)",
      "Certificate in Marriage, Family & Human Relations (BYU–Idaho)",
      "Diploma in Levels 1 & 2 of American Sign Language (Mohawk College)",
    ],
    certificationUrl: "",
    order: 2,
    enabled: true,
  },
];

export const DEFAULT_FAQS: FaqDTO[] = [
  {
    _id: "online", slug: "online", order: 1, enabled: true,
    question: "Are sessions in person or online?",
    answer: "Both practices operate 100% online. All sessions take place via secure Zoom video call, so you can connect from anywhere in Canada — with no commute required.",
  },
  {
    _id: "psychotherapy", slug: "psychotherapy", order: 2, enabled: true,
    question: "What is the difference between spiritual counselling/coaching and psychotherapy?",
    answer: "Psychotherapy focuses on diagnosing and treating mental health conditions or clinical trauma. Spiritual counselling and coaching are non-clinical, forward-looking and faith-centred — focusing on your current relationships, communication skills, personal goals, and spiritual growth. If you need clinical care, please seek support from a licensed healthcare provider.",
  },
  {
    _id: "churchgoer", slug: "churchgoer", order: 3, enabled: true,
    question: "Do I have to be a churchgoer or belong to a particular denomination?",
    answer: "No. While our counselling and coaching are rooted in a Christian worldview and biblical principles, we are non-denominational and welcome anyone who values faith-based encouragement, grace, and practical relationship tools — wherever you are on your spiritual journey.",
  },
  {
    _id: "solo-or-joint", slug: "solo-or-joint", order: 4, enabled: true,
    question: "What is the difference between solo counselling and co-coaching?",
    answer: "Individual Spiritual Counselling is 1-on-1 with Dave Gravis. Couples & Relationship Co-Coaching and Family Dynamics Co-Coaching are joint sessions with both Dave and Marni, bringing balanced male and female perspectives to every session.",
  },
  {
    _id: "cost", slug: "cost", order: 5, enabled: true,
    question: "How much do sessions cost?",
    answer: "All prices are in Canadian dollars. Solo sessions with Dave are $75 per 60-minute session, or $280 for 4 sessions and $400 for 6 sessions. Joint co-coaching sessions with Dave and Marni are $125 per 60-minute session, or $460 for 4 sessions and $675 for 6 sessions. Your first 15-minute discovery call is free.",
  },
  {
    _id: "free-consultation", slug: "free-consultation", order: 6, enabled: true,
    question: "How do we get started?",
    answer: "Start by booking a complimentary 15-minute discovery call on Zoom. It is a relaxed, no-pressure conversation to share what you are navigating, ask questions, and see if we are a good fit. Call or text 289-440-0282, or use our consultation form.",
  },
  {
    _id: "zoom-link", slug: "zoom-link", order: 7, enabled: true,
    question: "What do I need for an online session?",
    answer: "Once your session is booked, you will receive a private Zoom link and confirmation by email. All you need is a quiet, private space and a phone, tablet, or computer with an internet connection.",
  },
  {
    _id: "cancellation", slug: "cancellation", order: 8, enabled: true,
    question: "What is your cancellation policy?",
    answer: "We ask for at least 24 hours’ notice to cancel or reschedule a session.",
  },
];

export const DEFAULT_PAGES: Record<string, PageData> = {
  home: {
    heroLabel: "100% Online Across Canada via Zoom",
    heroTitle: "Compassionate Spiritual Counselling & Relationship Co-Coaching — From the Comfort of Home",
    heroText:
      "Faith-based guidance for individuals, couples, and families. Meet 1-on-1 with Dave Gravis, or work with Dave and Marni Oswald together through Two of Us Coaching — all online via Zoom.",
    heroImage: IMG.heroDesktop,
    heroImageMobile: IMG.heroMobile,
    heroPrimaryCta: "Book a Free Consultation",
    heroSecondaryCta: "View Pricing & Packages",
    trust: ["100% Online via Zoom", "Serving Clients Across Canada", "Certified Relationship Coaches", "Free 15-Minute Consultation"],
    welcomeEyebrow: "Welcome to Dave Gravis Counselling",
    welcomeTitle: "Stronger Relationships. Greater Clarity. A More Meaningful Life.",
    welcomeSubtitle: "Home of Two of Us Coaching",
    welcomeText:
      "Since 2015, Dave Gravis Counselling has offered faith-based spiritual guidance to people navigating grief, life transitions, and seasons of spiritual doubt — in focused 1-on-1 sessions with Dave.\n\nThrough Two of Us Coaching, our dedicated co-coaching division, Dave and his wife Marni Oswald work together with couples and families, bringing both male and female perspectives to every conversation.",
    welcomePoints: ["Established 2015", "Solo spiritual counselling", "Joint co-coaching with Dave & Marni", "100% online across Canada"],
    welcomeImage: IMG.welcome,
    welcomeImageAlt: IMG.welcomeAlt,
    welcomeCta: "Get to Know Us",
    servicesEyebrow: "Our Core Services",
    servicesTitle: "Support for Every Season of Life",
    servicesText: "Solo spiritual counselling with Dave, or joint co-coaching with Dave and Marni — all online via Zoom.",
    coCoachEyebrow: "Why Co-Coaching?",
    coCoachTitle: "Two Perspectives. One Balanced Conversation.",
    coCoachText:
      "Two of Us Coaching combines dual male and female perspectives in every Zoom session to provide balanced, non-partisan guidance for individuals and couples.\n\nWith a husband-and-wife team in the room, both partners can feel heard, understood, and supported — and no one feels outnumbered.",
    coCoachPoints: ["Male and female perspectives in every session", "Balanced, non-partisan guidance", "Both partners feel heard and supported", "A husband-and-wife team who live what they teach"],
    coCoachImage: IMG.beach,
    processEyebrow: "How We Work Together",
    processTitle: "A Simple, Supportive Path Forward",
    processText:
      "All sessions take place privately online via Zoom, so you can connect from a comfortable, confidential space wherever you are in Canada.",
    processNote: "All you need is a quiet space and a phone, tablet, or computer with an internet connection.",
    steps: [
      "Reach Out | Call or text us, or book a free 15-minute Zoom consultation.",
      "Discover Your Needs | Choose between solo spiritual counselling or joint co-coaching.",
      "Connect Online via Zoom | Receive your private Zoom link and confirmation by email.",
      "Grow Together | Attend sessions from home and leave with practical, actionable tools.",
    ],
    packagesEyebrow: "Pricing & Packages",
    packagesTitle: "Simple, Transparent Pricing",
    packagesText: "All prices in Canadian dollars. Every session is 60 minutes via Zoom, and your first 15-minute consultation is free.",
    coachesEyebrow: "Meet Your Coaches",
    coachesTitle: "A Husband-and-Wife Coaching Team",
    coachesText:
      "Dave Gravis founded Dave Gravis Counselling in 2015. Together with Marni Oswald he co-founded Two of Us Coaching, bringing balanced male and female perspectives to couples and families.",
    whyEyebrow: "Why Choose Us",
    whyTitle: "Guidance You Can Trust",
    whyItems: [
      "Combined Experience | Over 40 years (Dave) and 33 years (Marni) of church ministry and service.",
      "Certified Coaches | Both Certified Relationship Coaches and members in good standing with the CCA.",
      "Dual Perspectives | Co-coaching brings balanced male and female perspectives to every joint session.",
      "Christ-Centred, Non-Denominational | Rooted in biblical principles, and welcoming to everyone.",
      "100% Online | Connect via Zoom from home — anywhere in Canada, with no commute.",
      "Confidential & Supportive | A private, respectful space where you can speak openly.",
    ],
    faqEyebrow: "Frequently Asked Questions",
    faqTitle: "Answers Before You Reach Out",
    ctaTitle: "Every Meaningful Change Begins with a Conversation.",
    ctaText:
      "Whether you are seeking personal clarity, spiritual growth, or a stronger relationship, we are here to support you through your next chapter.",
    ctaImage: IMG.forestLight,
  },
  about: {
    heroEyebrow: "About Us",
    heroTitle: "Walking Alongside You, Every Step of the Way",
    heroText:
      "Dave Gravis Counselling and Two of Us Coaching were founded in 2015 to offer faith-based spiritual counselling and relationship co-coaching — delivered 100% online across Canada.",
    heroImage: IMG.mountainsFog,
    introTitle: "One Practice, Two Ways to Work With Us",
    introText:
      "Dave Gravis Counselling is our primary practice, offering 1-on-1 faith-based spiritual counselling with Dave Gravis.\n\nTwo of Us Coaching is its dedicated co-coaching division, where husband-and-wife team Dave Gravis and Marni Oswald work together with couples and families. Working as a couple allows us to bring both male and female perspectives into the conversation, creating a balanced, encouraging space where everyone feels heard.",
    introImage: IMG.beach,
    parentTitle: "Dave Gravis Counselling — Home of Two of Us Coaching",
    parentText:
      "Founded in 2015, Dave Gravis Counselling provides solo spiritual counselling for individuals. Two of Us Coaching, its co-coaching division, provides joint relationship and family co-coaching with Dave and Marni. Both are delivered 100% online via Zoom to clients across Canada.",
    journeyTitle: "Our Journey Since 2015",
    journeyText:
      "Drawing on decades of church ministry and service, our goal is to provide a calm, grace-filled space where you feel genuinely heard — helping you align your values, restore communication, and move forward with clarity and hope.",
    philosophyEyebrow: "Our Philosophy",
    philosophyTitle: "Christ-Centred, Forward-Looking Guidance",
    philosophyText:
      "Our counselling and coaching are rooted in a Christian worldview and biblical principles. Sessions are non-clinical, forward-looking and faith-centred — focusing on your current relationships, communication skills, personal goals, and spiritual growth.\n\nWe are non-denominational and welcome anyone who values faith-based encouragement, grace, and practical relationship tools, wherever you are on your spiritual journey.",
    philosophyImage: IMG.journal,
    approachTitle: "Solo Counselling or Joint Co-Coaching",
    approachText:
      "Individuals can meet 1-on-1 with Dave for spiritual counselling during seasons of grief, transition, or doubt. Couples and families can work with Dave and Marni together through Two of Us Coaching for communication, pre-marital preparation, relationship building, and healthier family boundaries.",
    approachImage: IMG.approach,
    valuesTitle: "The Values That Guide Us",
    values: [
      "Compassion | We meet every person and every story with warmth and care.",
      "Connection | We help people build deeper connection — with each other and with what matters most.",
      "Respect | We honour your beliefs, your boundaries and your pace.",
      "Personal Growth | We believe every season of life holds room to grow.",
      "Faith & Reflection | We make space for faith, meaning and thoughtful reflection.",
      "Understanding | We listen first, so that guidance fits your real situation.",
    ],
    onlineTitle: "100% Online via Zoom",
    onlineText:
      "All sessions take place online via secure Zoom video call for clients anywhere in Canada. Once your session is booked, you will receive a private Zoom link and confirmation by email — all you need is a quiet space and a device with an internet connection.",
    onlineImage: IMG.online,
    certTitle: "Certifications",
    certText:
      "Dave Gravis and Marni Oswald are both Certified Relationship Coaches (CRC) and members in good standing with the Certified Coaches Alliance (CCA). Dave is also a Certified Master Spirit Life Coach (CMSLC). Online verification links are being renewed with the CCA and will be added here.",
  },
  services: {
    heroEyebrow: "Our Services",
    heroTitle: "Guidance for Life, Faith & Relationships",
    heroText:
      "Solo spiritual counselling with Dave Gravis, and joint couples and family co-coaching with Dave and Marni Oswald — 100% online via Zoom across Canada.",
    heroImage: IMG.lake,
    onlineTitle: "Your Online Session Experience",
    onlineText:
      "All sessions take place privately online via Zoom, allowing you to connect from a comfortable, confidential space wherever you are in Canada — with no commute required.\n\nOnce your session is booked, you’ll receive a private Zoom link and confirmation by email. All you need is a quiet space and a phone, tablet, or computer with an internet connection.",
    onlineImage: IMG.online,
  },
  pricing: {
    heroEyebrow: "Pricing & Packages",
    heroTitle: "Simple, Transparent Pricing",
    heroText:
      "Choose solo spiritual counselling with Dave, or joint co-coaching with Dave and Marni. All sessions are 60 minutes via Zoom, and all prices are in Canadian dollars.",
    heroImage: IMG.sunrise,
    soloTitle: "Dave Gravis Counselling (Solo)",
    soloText: "1-on-1 Individual Spiritual Counselling with Dave Gravis.",
    jointTitle: "Two of Us Coaching (Joint)",
    jointText: "Couples & Relationship Co-Coaching and Family Dynamics Co-Coaching with Dave and Marni together.",
    policiesTitle: "Booking Policies",
    policies: [
      "Payment | Payment is made in advance of each session or package.",
      "Packages | Package sessions are used within a set time window from purchase; details are confirmed when you book.",
      "Cancellations | Please give at least 24 hours’ notice to cancel or reschedule a session.",
    ],
  },
  faq: {
    heroEyebrow: "FAQ",
    heroTitle: "Frequently Asked Questions",
    heroText: "Answers to common questions about online sessions, our approach, pricing, and getting started.",
    heroImage: IMG.journal,
  },
  quote: {
    heroEyebrow: "Book a Free Consultation",
    heroTitle: "Take the First Step Towards Meaningful Change",
    heroText:
      "Tell us a little about the support you are looking for. We will contact you to arrange your complimentary 15-minute Zoom consultation.",
    image: IMG.tea,
    sideTitle: "Prefer to talk?",
    sideText: "Call or text us — it’s the quickest way to reach us. We’re happy to answer your questions and help you choose between solo counselling and co-coaching.",
  },
  contact: {
    heroEyebrow: "Contact",
    heroTitle: "We’d Love to Hear From You",
    heroText:
      "Call, text, or send us a message. We serve individuals, couples, and families 100% online via Zoom across Canada.",
    heroImage: IMG.forestPath,
    formTitle: "Send Us a Message",
    formText: "For general questions, use the form below. To book your free consultation, use our consultation form.",
  },
};
