import type { SettingsDTO, ServiceDTO, PackageDTO, CoachDTO, FaqDTO, PageData } from "@/types";

export const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

/** Site imagery (served from /public/images). Illustrative only — none depict Dave or Marni. */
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
};

export const DEFAULT_SETTINGS: SettingsDTO = {
  businessName: "Two of Us Coaching",
  subtitle: "A Division of Dave Gravis Counselling",
  tagline: "Compassionate Relationship Coaching & Spiritual Counselling",
  description:
    "Faith-informed spiritual counselling and relationship coaching for individuals and couples, offered privately online via Zoom to clients across Canada.",
  phone: "289-440-0282",
  email: "davegraviscounselling@gmail.com",
  serviceArea: "Online via Zoom — serving individuals and couples across Canada",
  established: "2015",
  brandMark: "",
  footerText:
    "Compassionate, faith-informed spiritual counselling and relationship coaching. Private online sessions via Zoom for individuals and couples across Canada.",
  contactMethods: ["Phone", "Email"],
  seoTitle: "Two of Us Coaching | Online Relationship Coaching & Spiritual Counselling Canada",
  seoDescription:
    "Faith-informed online relationship coaching and spiritual counselling for individuals and couples across Canada. Private Zoom sessions with Dave Gravis and Marni Oswald.",
  ogImage: "",
  privacyText:
    "We collect only the information you choose to send us through our forms (name, email, phone number, your area of interest and an optional brief message). This information is used solely to respond to your inquiry and arrange coaching sessions. It is stored securely, is never sold, and is not shared with third parties except the service providers needed to operate this website and deliver email. You may ask us at any time to access, correct or delete the information you have provided by calling or emailing us. Please do not send confidential or sensitive personal details through the website forms. (Draft — subject to client approval before launch.)",
  disclaimer:
    "Coaching and spiritual counselling are not emergency services and are not a substitute for medical care, psychotherapy or crisis support. If you are in crisis or your safety is at risk, call 911 or go to your nearest emergency department. In Canada you can also call or text 9-8-8 (Suicide Crisis Helpline), available 24/7.",
};

export const DEFAULT_SERVICES: ServiceDTO[] = [
  {
    _id: "spiritual-counselling",
    slug: "spiritual-counselling",
    title: "Spiritual Counselling",
    icon: "flower",
    shortDescription:
      "Life’s biggest questions often call for a supportive space to explore meaning, faith, and inner peace.",
    description:
      "Life’s biggest questions often call for a supportive space to explore meaning, faith, and inner peace. As a Certified Master Spirit Life Coach, Dave walks alongside individuals seeking clarity during times of personal growth, grief, or spiritual transition, helping them align with their core values and move forward with confidence.",
    approach:
      "Sessions are personal, unhurried and faith-informed. Together we make room for your questions, reflect on what matters most to you, and identify practical next steps that honour your values. Every session takes place privately online via Zoom, so you can join from a quiet, comfortable space wherever you are in Canada.",
    image: IMG.spiritual,
    points: ["Spiritual growth", "Life transitions", "Grief and loss", "Personal reflection", "Faith and purpose", "Inner peace and clarity"],
    ctaLabel: "Explore Spiritual Counselling",
    order: 1,
    enabled: true,
  },
  {
    _id: "relationship-coaching",
    slug: "relationship-coaching",
    title: "Relationship Coaching",
    icon: "heart",
    shortDescription: "Healthy, fulfilling relationships take intention and insight.",
    description:
      "Healthy, fulfilling relationships take intention and insight. Drawing on an academic specialization in family dynamics and certification as a Relationship Coach, Dave helps individuals and couples improve communication, navigate conflict, and build deeper, more resilient partnerships.",
    approach:
      "Whether you come on your own or as a couple, coaching gives you a calm, structured space to understand recurring patterns, practise healthier ways of communicating, and rebuild connection. You will leave sessions with practical tools you can use in everyday life.",
    image: IMG.relationship,
    points: ["Communication improvement", "Conflict navigation", "Rebuilding trust", "Emotional connection", "Relationship transitions", "Strengthening partnerships"],
    ctaLabel: "Explore Relationship Coaching",
    order: 2,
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
    _id: "dave-gravis",
    slug: "dave-gravis",
    name: "Dave Gravis",
    role: "Certified Relationship Coach",
    photo: "",
    bio: "",
    qualifications: [
      "Certified Relationship Coach",
      "Certified Master Spirit Life Coach",
      "Academic specialization in family dynamics",
    ],
    certificationUrl: "",
    order: 1,
    enabled: true,
  },
  {
    _id: "marni-oswald",
    slug: "marni-oswald",
    name: "Marni Oswald",
    role: "Certified Relationship Coach",
    photo: "",
    bio: "",
    qualifications: ["Certified Relationship Coach"],
    certificationUrl: "",
    order: 2,
    enabled: true,
  },
];

export const DEFAULT_FAQS: FaqDTO[] = [
  {
    _id: "online",
    slug: "online",
    question: "Are all sessions conducted online?",
    answer:
      "Yes. All sessions are conducted privately online via Zoom, so you can connect from a comfortable, confidential space wherever you are — with no commute required.",
    order: 1,
    enabled: true,
  },
  {
    _id: "individuals-couples",
    slug: "individuals-couples",
    question: "Do you work with both individuals and couples?",
    answer:
      "Yes. We support individuals and couples. Sessions can be with Dave, Marni, or both, and the Deep Renewal & Transformation Journey offers the option to combine individual and joint sessions.",
    order: 2,
    enabled: true,
  },
  {
    _id: "canada",
    slug: "canada",
    question: "Do you provide services across Canada?",
    answer: "Yes. Because our sessions take place online via Zoom, we serve individuals and couples across Canada.",
    order: 3,
    enabled: true,
  },
  {
    _id: "requirements",
    slug: "requirements",
    question: "What do I need for an online session?",
    answer:
      "All you need is a quiet space and a phone, tablet, or computer with an internet connection.",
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
    question: "How can I request a free consultation?",
    answer:
      "Call us at 289-440-0282 or complete the short request form on our Get a Quote page. We will contact you to discuss your needs and the next steps. Submitting a request does not confirm an appointment.",
    order: 6,
    enabled: true,
  },
  {
    _id: "zoom-link",
    slug: "zoom-link",
    question: "How will I receive my Zoom meeting link?",
    answer: "Once your session is scheduled, you will receive a private Zoom link by email.",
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
    trust: ["Online via Zoom", "Serving Clients Across Canada", "Certified Relationship Coaches", "Confidential & Supportive"],
    welcomeEyebrow: "Welcome to Two of Us Coaching",
    welcomeTitle: "Stronger Relationships. Greater Clarity. A More Meaningful Life.",
    welcomeSubtitle: "Two of Us Coaching — A Division of Dave Gravis Counselling",
    welcomeText:
      "Strengthen your partnership, deepen your communication, and navigate life’s spiritual and relational transitions together.\n\nJoin Dave Gravis and Marni Oswald for personalized, faith-informed coaching sessions conducted privately online via Zoom.",
    welcomePoints: ["Established since 2015", "Personalized coaching", "Individual and couples support", "Online sessions across Canada"],
    welcomeImage: IMG.welcome,
    welcomeImageAlt: IMG.welcomeAlt,
    welcomeCta: "Get to Know Us",
    servicesEyebrow: "Our Core Services",
    servicesTitle: "Support for Every Season of Life",
    servicesText: "Two focused areas of support, each shaped around your goals, your values and your pace.",
    processEyebrow: "How We Work Together",
    processTitle: "A Simple, Supportive Path Forward",
    processText:
      "All sessions are conducted privately online via Zoom, allowing you to connect from a comfortable, confidential space wherever you are, with no commute required.",
    processNote: "All you need is a quiet space and a phone, tablet, or computer with an internet connection.",
    steps: [
      "Reach Out | Contact us by phone or request a free consultation.",
      "Discover Your Needs | Discuss your goals, challenges, and the type of support you are looking for.",
      "Connect Online | Once your session is scheduled, receive your private Zoom meeting link by email.",
      "Grow Together | Work through personalized guidance, practical exercises, and meaningful reflection at your own pace.",
    ],
    packagesEyebrow: "Coaching Sessions & Packages",
    packagesTitle: "Find the Right Support for Your Journey",
    packagesText: "Flexible coaching options designed to meet you wherever you are in life.",
    coachesEyebrow: "Meet Your Coaches",
    coachesTitle: "Two Guides, One Shared Purpose",
    coachesText:
      "Dave Gravis and Marni Oswald are both Certified Relationship Coaches. You can work with Dave, Marni, or both — individually or as a couple.",
    whyEyebrow: "Why Choose Us",
    whyTitle: "Guidance You Can Trust",
    whyItems: [
      "Experienced Since 2015 | Supporting individuals and couples through Dave Gravis Counselling since 2015.",
      "Certified Relationship Coaches | Dave and Marni are both Certified Relationship Coaches.",
      "Personalized Guidance | Every session is shaped around your goals, your story and your pace.",
      "Faith-Informed Approach | Coaching that respects and makes room for faith, meaning and values.",
      "Convenient Online Sessions | Connect via Zoom from home — anywhere in Canada, with no commute.",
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
      "Two of Us Coaching offers compassionate, faith-informed spiritual counselling and relationship coaching — privately online, for individuals and couples across Canada.",
    heroImage: IMG.mountainsFog,
    introTitle: "Welcome to Two of Us Coaching",
    introText:
      "Strengthen your partnership, deepen your communication, and navigate life’s spiritual and relational transitions together.\n\nWe offer personalized, faith-informed coaching sessions conducted privately online via Zoom, so you can connect from wherever you feel most comfortable.",
    introImage: IMG.couplesBikes,
    parentTitle: "A Division of Dave Gravis Counselling",
    parentText:
      "Two of Us Coaching is a division of Dave Gravis Counselling, which has supported clients since 2015. Two of Us Coaching brings that experience to relationship coaching and spiritual counselling for individuals and couples.",
    journeyTitle: "Our Journey Since 2015",
    journeyText:
      "Since 2015, Dave Gravis Counselling has walked alongside people navigating meaningful seasons of life. Today, through secure online sessions, that support is available to individuals and couples anywhere in Canada.",
    philosophyEyebrow: "Our Philosophy",
    philosophyTitle: "Faith-Informed, Person-Centred Coaching",
    philosophyText:
      "We believe meaningful change grows from a supportive space to explore meaning, faith, and inner peace. Our coaching is faith-informed: we make room for your beliefs and values, and help you align your choices with what matters most to you.\n\nWe offer guidance and practical tools — never judgment — and we move at a pace that feels right for you.",
    philosophyImage: IMG.journal,
    approachTitle: "Personalized for Individuals and Couples",
    approachText:
      "Some people come to us on their own, seeking clarity during a season of growth, grief or transition. Others come as a couple, wanting to communicate better, navigate conflict and build a deeper, more resilient partnership. Sessions can be with Dave, Marni, or both, and every plan is shaped around your goals.",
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
      "All sessions are conducted privately online via Zoom. Once your session is scheduled, you will receive a private Zoom link by email. All you need is a quiet space and a phone, tablet, or computer with an internet connection.",
    onlineImage: IMG.online,
    certTitle: "Certifications",
    certText:
      "Dave Gravis and Marni Oswald are both Certified Relationship Coaches. Dave is also a Certified Master Spirit Life Coach. Certification links will be added here.",
  },
  services: {
    heroEyebrow: "Our Services",
    heroTitle: "Guidance for Life, Faith & Relationships",
    heroText:
      "Personalized spiritual counselling and relationship coaching for individuals and couples — privately online via Zoom, anywhere in Canada.",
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
    sideText: "A phone call is the quickest way to reach us. We are happy to answer your questions and talk through which option may suit you.",
  },
  contact: {
    heroEyebrow: "Contact",
    heroTitle: "We’d Love to Hear From You",
    heroText:
      "Reach out by phone or send us a message. We serve individuals and couples across Canada through private online sessions via Zoom.",
    heroImage: IMG.forestPath,
    formTitle: "Send Us a Message",
    formText: "For general questions, use the form below. To request a consultation, visit our Get a Quote page.",
  },
};
