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
  businessName: "Two of Us Coaching",
  subtitle: "A Division of Dave Gravis Counselling",
  tagline: "Compassionate Relationship Coaching & Spiritual Counselling",
  description:
    "Faith-based couples and relationship coaching and spiritual counselling with husband-and-wife team Dave Gravis and Marni Oswald. Online via Zoom across Canada, and in person by appointment in the Hamilton area.",
  phone: "289-440-0282",
  email: "davegraviscounselling@gmail.com",
  serviceArea: "Online via Zoom across Canada · In person by appointment in the Hamilton, Ontario area",
  established: "2015",
  brandMark: "",
  footerText:
    "Faith-based couples and relationship coaching from a husband-and-wife team, plus spiritual counselling and family dynamics coaching. Online via Zoom across Canada and in person in the Hamilton area by appointment.",
  contactMethods: ["Phone", "Email"],
  seoTitle: "Two of Us Coaching | Online Relationship Coaching & Spiritual Counselling Canada",
  seoDescription:
    "Faith-based couples and relationship coaching with husband-and-wife team Dave Gravis and Marni Oswald. Spiritual counselling and family coaching online across Canada and in Hamilton, Ontario.",
  ogImage: "",
  privacyText:
    "We collect only the information you choose to send us through our forms (name, email, phone number, your area of interest and an optional brief message). This information is used solely to respond to your inquiry and arrange coaching sessions. It is stored securely, is never sold, and is not shared with third parties except the service providers needed to operate this website and deliver email. You may ask us at any time to access, correct or delete the information you have provided by calling or emailing us. Please do not send confidential or sensitive personal details through the website forms. (Draft — subject to client approval before launch.)",
  disclaimer:
    "Dave Gravis Counselling & Two of Us Coaching provide faith-based spiritual counselling and life coaching services only. Dave Gravis is a retired social worker and no longer holds an active registration with the Ontario College of Social Workers and Social Service Workers (OCSWSSW). Services do not constitute psychotherapy, social work, or clinical mental health diagnosis or treatment. These are not emergency services: if you are in crisis, call 911 or call or text 9-8-8 (Suicide Crisis Helpline, 24/7).",
};

export const DEFAULT_SERVICES: ServiceDTO[] = [
  {
    _id: "relationship-coaching",
    slug: "relationship-coaching",
    title: "Couples & Relationship Coaching",
    icon: "heart",
    shortDescription:
      "Strong, lasting relationships rarely happen by accident — they are built through intentional communication, mutual grace, and a shared spiritual foundation.",
    description:
      "Work with Dave Gravis and Marni Oswald — a husband-and-wife coaching team — to strengthen communication, rebuild trust, and deepen your shared faith. Coaching for dating, engaged, and married couples who want practical, faith-rooted guidance.",
    approach:
      "Working together as a couple allows us to bring both male and female perspectives into the conversation, creating a balanced, encouraging space where both partners feel heard, understood, and supported.\n\nWhether you are preparing for marriage, navigating a difficult season, or simply wanting to deepen your connection, our sessions focus on forward-looking, actionable growth. Sessions are available jointly with Dave and Marni or individually with either coach.",
    image: IMG.relationship,
    points: [
      "Pre-marital & new marriage foundations",
      "Communication & conflict resolution",
      "Rebuilding trust & connection",
      "Faith & shared purpose",
      "Navigating life transitions",
      "Parenting pressures & emotional distance",
    ],
    ctaLabel: "Explore Couples Coaching",
    order: 1,
    enabled: true,
  },
  {
    _id: "spiritual-counselling",
    slug: "spiritual-counselling",
    title: "Individual Spiritual Counselling",
    icon: "flower",
    shortDescription:
      "Find clarity, peace, and spiritual direction during seasons of grief, transition, doubt, or personal decision-making.",
    description:
      "Focused, forward-looking 1-on-1 sessions with Dave Gravis for individuals seeking spiritual guidance, personal clarity, or support navigating relationship and family stress. As a Certified Master Spirit Life Coach, Dave helps you align with your values and move forward with clarity and hope.",
    approach:
      "Relationships and personal transitions can feel overwhelming when you are trying to carry them alone. Drawing on over 40 years of church ministry, theological studies, and a background in human services, Dave provides a calm, grace-filled space where you feel genuinely heard.",
    image: IMG.spiritual,
    points: ["Grief and loss", "Life transitions", "Seasons of doubt", "Personal decision-making", "Faith and purpose", "Peace and spiritual direction"],
    ctaLabel: "Explore Spiritual Counselling",
    order: 2,
    enabled: true,
  },
  {
    _id: "family-dynamics-coaching",
    slug: "family-dynamics-coaching",
    title: "Family Dynamics Coaching",
    icon: "users",
    shortDescription:
      "Navigate generational tension, parenting transitions, and family conflict with patience, boundaries, and practical relational tools.",
    description:
      "Constructive, faith-rooted sessions designed to help parents, adult children, and family members improve understanding and resolve ongoing conflict.",
    approach:
      "Family relationships carry deep history. Together we work on understanding one another, setting healthy boundaries, and practising communication tools that help families move forward with patience and grace.",
    image: IMG.approach,
    points: ["Generational tension", "Parenting transitions", "Family conflict", "Healthy boundaries", "Parents & adult children", "Practical relational tools"],
    ctaLabel: "Explore Family Coaching",
    order: 3,
    enabled: true,
  },
];

export const DEFAULT_PACKAGES: PackageDTO[] = [
  {
    _id: "clarity-reset",
    slug: "clarity-reset",
    name: "The Clarity & Reset Session",
    icon: "sprout",
    priceLabel: "$100",
    priceFrom: 100,
    sessions: "1 session",
    sessionDuration: "60–90 minutes",
    programDuration: "Single session",
    bestFor:
      "Individuals or couples facing an immediate decision, a specific communication roadblock, or wanting to experience coaching before committing to a longer program.",
    description:
      "Need focused guidance on a pressing issue? Our Clarity & Reset Session gives you dedicated space to unpack a specific challenge, gain fresh perspective, and walk away with practical next steps.",
    features: [
      "Pre-session intake questionnaire",
      "Personalized coaching session (with Dave, Marni, or both)",
      "Focused clarity and perspective",
      "Practical next steps",
      "Personalized action plan or spiritual reflection summary by email",
    ],
    ctaLabel: "Request This Session",
    featured: false,
    compareIntake: "Pre-session intake questionnaire",
    compareExercises: "Personalized action plan or reflection summary",
    compareSupport: "",
    compareReviews: "",
    comparePriority: "",
    order: 1,
    enabled: true,
  },
  {
    _id: "foundation-alignment",
    slug: "foundation-alignment",
    name: "The Foundation & Alignment Package",
    icon: "layers",
    priceLabel: "$400–$600",
    priceFrom: 400,
    sessions: "4–6 sessions",
    sessionDuration: "60 minutes each",
    programDuration: "Approximately 1–2 months",
    bestFor:
      "Couples looking to strengthen communication and resolve recurring patterns, or individuals navigating a season of spiritual transition, grief, or personal growth.",
    description:
      "Lasting change happens through consistent practice. We work side by side to break unhelpful patterns, deepen mutual understanding, and build habits rooted in your core values.",
    features: [
      "Initial goal-setting and assessment",
      "Structured coaching exercises",
      "Personalized communication tools",
      "Guided spiritual reflections",
      "Email or brief between-session check-in support",
    ],
    ctaLabel: "Request This Package",
    featured: true,
    compareIntake: "Initial goal-setting and assessment",
    compareExercises: "Structured exercises, communication tools & guided reflections",
    compareSupport: "Email or brief check-ins",
    compareReviews: "",
    comparePriority: "",
    order: 2,
    enabled: true,
  },
  {
    _id: "deep-renewal",
    slug: "deep-renewal",
    name: "The Deep Renewal & Transformation Journey",
    icon: "mountain",
    priceLabel: "$1,200",
    priceFrom: 1200,
    sessions: "10–12 sessions",
    sessionDuration: "60 minutes each",
    programDuration: "3-month intensive",
    bestFor:
      "Couples rebuilding trust, preparing for major life milestones (such as marriage or empty-nesting), or individuals seeking sustained spiritual and personal renewal.",
    description:
      "Designed for meaningful, long-term transformation, this three-month partnership provides steady guidance, accountability, and practical tools to help you rebuild, reconnect, and move forward with confidence.",
    features: [
      "Comprehensive relationship or spiritual mapping",
      "Personalized worksheets",
      "Faith-informed resources",
      "Relationship frameworks",
      "Midpoint and final progress reviews",
      "Priority scheduling",
      "Ongoing between-session check-ins",
      "Option to combine individual and joint sessions",
    ],
    ctaLabel: "Begin Your Journey",
    featured: false,
    compareIntake: "Comprehensive relationship or spiritual mapping",
    compareExercises: "Custom worksheets, faith-informed resources & frameworks",
    compareSupport: "Ongoing between-session check-ins",
    compareReviews: "Midpoint and final",
    comparePriority: "Included",
    order: 3,
    enabled: true,
  },
];

export const DEFAULT_COACHES: CoachDTO[] = [
  {
    _id: "marni-oswald",
    slug: "marni-oswald",
    name: "Marni Oswald",
    role: "Certified Relationship Coach",
    photo: IMG.marni,
    bio:
      "Marni is a Certified Relationship Coach with over 33 years of church ministry experience walking alongside individuals, couples, and families. Her passion is helping couples communicate with warmth, patience, and genuine understanding.\n\nMarni holds a Certificate in Marriage, Family, and Human Relations from Brigham Young University–Idaho, as well as a Bachelor of Biblical Counselling from Oval Bible College. She also holds a diploma in American Sign Language (ASL 1 and 2) from Mohawk College, reflecting her lifelong commitment to accessible, heartfelt communication.",
    qualifications: [
      "Certified Relationship Coach",
      "33+ years of church ministry experience",
      "Certificate in Marriage, Family & Human Relations — Brigham Young University–Idaho",
      "Bachelor of Biblical Counselling — Oval Bible College",
      "Diploma in American Sign Language (ASL 1 & 2) — Mohawk College",
    ],
    certificationUrl: "",
    order: 2,
    enabled: true,
  },
  {
    _id: "dave-gravis",
    slug: "dave-gravis",
    name: "Dave Gravis",
    role: "Spiritual Counsellor & Certified Relationship Coach",
    photo: IMG.dave,
    bio:
      "Dave is a faith-based spiritual counsellor and Certified Relationship Coach (Symbiosis Coaching) with over 40 years of church ministry experience and more than 15 years offering spiritual guidance to couples and families.\n\nAlongside his ministry and theological studies at Oval Bible College (PhD in Biblical Counselling) and Newburgh Theological Seminary (Doctor of Ministry), Dave holds an MA in Human Services (Marriage and Family) from Liberty University and Bachelor's degrees in Social Work and Sociology from McMaster University. Dave is a retired social worker and no longer practises clinical social work or psychotherapy.",
    qualifications: [
      "Certified Relationship Coach — Symbiosis Coaching",
      "Certified Master Spirit Life Coach — Symbiosis Coaching",
      "40+ years of church ministry experience",
      "PhD in Biblical Counselling — Oval Bible College",
      "Doctor of Ministry — Newburgh Theological Seminary",
      "MA in Human Services (Marriage & Family) — Liberty University",
      "BSW & BA Sociology — McMaster University",
    ],
    certificationUrl: "",
    order: 1,
    enabled: true,
  },
];

export const DEFAULT_FAQS: FaqDTO[] = [
  {
    _id: "online",
    slug: "online",
    question: "How are sessions offered — in person or online?",
    answer:
      "Sessions are available online via secure video call (Zoom) for clients anywhere in Ontario and across Canada, as well as in person by appointment in the Hamilton area.",
    order: 1,
    enabled: true,
  },
  {
    _id: "psychotherapy",
    slug: "psychotherapy",
    question: "What is the difference between spiritual counselling/coaching and psychotherapy?",
    answer:
      "Psychotherapy focuses on diagnosing and treating mental health conditions or clinical trauma. Spiritual counselling and life coaching are forward-looking and faith-centred — focusing on your current relationships, communication skills, personal goals, and spiritual growth. Dave Gravis is a retired social worker and no longer practises clinical social work or psychotherapy.",
    order: 2,
    enabled: true,
  },
  {
    _id: "churchgoer",
    slug: "churchgoer",
    question: "Do I have to be a churchgoer to work with you?",
    answer:
      "While our coaching and counselling are rooted in a Christian worldview and biblical principles, we welcome anyone who values faith-based encouragement, grace, and practical relationship tools — regardless of where you are on your spiritual journey.",
    order: 3,
    enabled: true,
  },
  {
    _id: "individuals-couples",
    slug: "individuals-couples",
    question: "Do you work with both individuals and couples?",
    answer:
      "Yes. We work with dating, engaged, and married couples, individuals, and families. Couples coaching is available jointly with Dave and Marni or individually with either coach.",
    order: 4,
    enabled: true,
  },
  {
    _id: "cost",
    slug: "cost",
    question: "How much do coaching sessions cost?",
    answer:
      "All prices are in Canadian dollars. The Clarity & Reset Session is $100 CAD, the Foundation & Alignment Package (4–6 sessions) is $400–$600 CAD, and the Deep Renewal & Transformation Journey (3-month intensive) is $1,200 CAD.",
    order: 5,
    enabled: true,
  },
  {
    _id: "free-consultation",
    slug: "free-consultation",
    question: "How do we get started?",
    answer:
      "Start by booking a complimentary 15-minute introductory call. It is a relaxed, no-pressure conversation to share what you are navigating, ask questions, and see if we are a good fit to work together. Call 289-440-0282 or use our Get a Quote form.",
    order: 6,
    enabled: true,
  },
  {
    _id: "zoom-link",
    slug: "zoom-link",
    question: "What do I need for an online session?",
    answer:
      "Once your session is scheduled, you will receive a private Zoom link by email. All you need is a quiet space and a phone, tablet, or computer with an internet connection.",
    order: 7,
    enabled: true,
  },
];

export const DEFAULT_PAGES: Record<string, PageData> = {
  home: {
    heroLabel: "Online Counselling & Coaching Across Canada",
    heroTitle: "Compassionate Spiritual Counselling & Relationship Coaching — From the Comfort of Home",
    heroText:
      "Navigate life’s transitions, strengthen your relationships, and find clarity and inner peace through personalized online sessions via Zoom.",
    heroImage: IMG.heroDesktop,
    heroImageMobile: IMG.heroMobile,
    heroPrimaryCta: "Book a Free Consultation",
    heroSecondaryCta: "Explore Our Services",
    trust: ["Online via Zoom & in Hamilton", "Husband-and-Wife Coaching Team", "Certified Relationship Coaches", "Christ-Centred & Confidential"],
    welcomeEyebrow: "Welcome to Two of Us Coaching",
    welcomeTitle: "Stronger Relationships. Greater Clarity. A More Meaningful Life.",
    welcomeSubtitle: "Two of Us Coaching — A Division of Dave Gravis Counselling",
    welcomeText:
      "Strong, lasting relationships rarely happen by accident — they are built through intentional communication, mutual grace, and a shared spiritual foundation.\n\nTwo of Us Coaching is a dedicated subdivision of Dave Gravis Counselling designed for dating, engaged, and married couples who want practical, faith-rooted guidance from a husband-and-wife coaching team, Dave Gravis and Marni Oswald.",
    welcomePoints: ["Established since 2015", "Husband-and-wife team", "Couples, individuals & families", "Online & in Hamilton"],
    welcomeImage: IMG.welcome,
    welcomeImageAlt: IMG.welcomeAlt,
    welcomeCta: "Get to Know Us",
    servicesEyebrow: "Our Core Services",
    servicesTitle: "Support for Every Season of Life",
    servicesText: "Practical, faith-rooted support for couples, individuals, and families — shaped around your goals, your values and your pace.",
    processEyebrow: "How We Work Together",
    processTitle: "A Simple, Supportive Path Forward",
    processText:
      "All sessions are conducted privately online via Zoom, allowing you to connect from a comfortable, confidential space wherever you are, with no commute required.",
    processNote: "All you need is a quiet space and a phone, tablet, or computer with an internet connection.",
    steps: [
      "Reach Out | Call us or book a complimentary 15-minute introductory call.",
      "Discover Your Needs | Discuss your goals, challenges, and the type of support you are looking for.",
      "Connect Online | Once your session is scheduled, receive your private Zoom meeting link by email.",
      "Grow Together | Work through personalized guidance, practical exercises, and meaningful reflection at your own pace.",
    ],
    packagesEyebrow: "Coaching Sessions & Packages",
    packagesTitle: "Find the Right Support for Your Journey",
    packagesText: "Flexible coaching options designed to meet you wherever you are in life.",
    coachesEyebrow: "Meet Your Coaches",
    coachesTitle: "A Husband-and-Wife Coaching Team",
    coachesText:
      "Working together as a couple, Dave and Marni bring both male and female perspectives into the conversation — creating a balanced, encouraging space where both partners feel heard, understood, and supported.",
    whyEyebrow: "Why Choose Us",
    whyTitle: "Guidance You Can Trust",
    whyItems: [
      "Decades of Ministry | Over 40 years (Dave) and 33 years (Marni) of church ministry, walking alongside couples and families.",
      "Certified Relationship Coaches | Dave and Marni are both Certified Relationship Coaches.",
      "Male & Female Perspectives | A husband-and-wife team, so both partners feel heard and understood.",
      "Christ-Centred Approach | Guidance rooted in a Christian worldview, grace, and biblical principles.",
      "Online or In Person | Zoom sessions anywhere in Canada, or in person in the Hamilton area by appointment.",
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
      "Faith-based couples and relationship coaching with Dave Gravis and Marni Oswald — a husband-and-wife team walking alongside couples, individuals, and families.",
    heroImage: IMG.mountainsFog,
    introTitle: "Welcome to Two of Us Coaching",
    introText:
      "Strong, lasting relationships rarely happen by accident — they are built through intentional communication, mutual grace, and a shared spiritual foundation.\n\nTwo of Us Coaching is designed specifically for dating, engaged, and married couples who want practical, faith-rooted guidance. Working together as a couple allows us to bring both male and female perspectives into the conversation, creating a balanced, encouraging space where both partners feel heard, understood, and supported.",
    introImage: IMG.beach,
    parentTitle: "A Division of Dave Gravis Counselling",
    parentText:
      "Two of Us Coaching is a dedicated subdivision of Dave Gravis Counselling. For over 15 years, Dave has offered grounded, faith-based spiritual counselling and practical life coaching to individuals, couples, and families in Hamilton and across Ontario.",
    journeyTitle: "Our Journey Since 2015",
    journeyText:
      "Drawing on over 40 years of church ministry, theological studies, and a background in human services, our goal is to provide a calm, grace-filled space where you feel genuinely heard — helping you align your values, restore communication, and move forward with clarity and hope.",
    philosophyEyebrow: "Our Philosophy",
    philosophyTitle: "Christ-Centred, Forward-Looking Coaching",
    philosophyText:
      "Our coaching and counselling are rooted in a Christian worldview and biblical principles. Sessions are forward-looking and faith-centred — focusing on your current relationships, communication skills, personal goals, and spiritual growth.\n\nWe welcome anyone who values faith-based encouragement, grace, and practical relationship tools, regardless of where you are on your spiritual journey.",
    philosophyImage: IMG.journal,
    approachTitle: "Personalized for Individuals and Couples",
    approachText:
      "Whether you are preparing for marriage, navigating a difficult season, or simply wanting to deepen your connection, sessions focus on actionable growth. Couples can work jointly with Dave and Marni or individually with either coach, and Dave also offers 1-on-1 spiritual counselling and family dynamics coaching.",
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
    onlineTitle: "How Online Sessions Work",
    onlineText:
      "Sessions are available online via secure Zoom video call for clients anywhere in Ontario and across Canada, as well as in person by appointment in the Hamilton area. For online sessions, you will receive a private Zoom link by email — all you need is a quiet space and a device with an internet connection.",
    onlineImage: IMG.online,
    certTitle: "Certifications",
    certText:
      "Dave Gravis and Marni Oswald are both Certified Relationship Coaches. Dave is also a Certified Master Spirit Life Coach through Symbiosis Coaching, USA and the Certified Coaches Alliance. Online verification links are being renewed with the Certified Coaches Alliance and will be added here.",
  },
  services: {
    heroEyebrow: "Our Services",
    heroTitle: "Guidance for Life, Faith & Relationships",
    heroText:
      "Couples and relationship coaching, individual spiritual counselling, and family dynamics coaching — online via Zoom across Canada, or in person in the Hamilton area.",
    heroImage: IMG.lake,
    packagesTitle: "Coaching Packages",
    packagesText: "All prices are in Canadian dollars (CAD).",
    comparisonTitle: "Compare Packages at a Glance",
    onlineTitle: "Your Online Session Experience",
    onlineText:
      "All sessions are conducted privately online via Zoom, allowing you to connect from a comfortable, confidential space wherever you are — with no commute required.\n\nOnce you schedule your session, you’ll receive a private Zoom link by email. All you need is a quiet space and a phone, tablet, or computer with an internet connection.",
    onlineImage: IMG.online,
  },
  quote: {
    heroEyebrow: "Get a Quote",
    heroTitle: "Take the First Step Towards Meaningful Change",
    heroText:
      "Tell us a little about the type of support you are looking for, and we will connect with you to discuss the next steps.",
    image: IMG.tea,
    sideTitle: "Prefer to talk?",
    sideText: "A phone call is the quickest way to reach us. Book a complimentary 15-minute introductory call — a relaxed, no-pressure conversation to see if we are a good fit.",
  },
  contact: {
    heroEyebrow: "Contact",
    heroTitle: "We’d Love to Hear From You",
    heroText:
      "Reach out by phone or send us a message. We serve couples, individuals, and families online across Canada and in person in the Hamilton area by appointment.",
    heroImage: IMG.forestPath,
    formTitle: "Send Us a Message",
    formText: "For general questions, use the form below. To request a consultation, visit our Get a Quote page.",
  },
};
