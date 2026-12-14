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
  faqDove: L("faq-hero-dove.webp"),
  approach: L("11-approach-image.webp"),
  online: L("12-online-sessions-image.webp"),
  lake: L("13-services-page-banner.webp"),
  tea: L("14-get-a-quote-image.webp"),
  forestPath: L("15-contact-page-banner.webp"),
  sunrise: L("16-about-closing-cta.webp"),
  social: L("19-social-sharing-image.webp"),
  logo: L("20-logo-brand-mark.png"),
  // Real client photos (Dave & Marni)
  dave: L("client/dave-gravis-v4.webp"),
  marni: L("client/marni-oswald-v3.webp"),
  beach: L("client/dave-marni-beach-v3.webp"),
  wedding: L("client/wedding-2026.webp"),
  rocks: L("client/together-rocks-2026.webp"),
  certRelationship: L("client/cert-relationship-coach-2026.webp"),
  certSpirit: L("client/cert-master-spirit-life-coach-2026.webp"),
  certMarni: L("client/cert-marni-relationship-coach.webp"),
};

export const DEFAULT_SETTINGS: SettingsDTO = {
  businessName: "Dave Gravis Counselling",
  subtitle: "Home of Two of Us Coaching",
  tagline: "Compassionate Spiritual Counselling & Relationship Co-Coaching",
  description:
    "Faith-based spiritual counselling with Dave Gravis, and relationship co-coaching for individuals and couples with Dave Gravis and Marni Oswald through Two of Us Coaching. 100% online via Zoom across Canada.",
  phone: "289-440-0282",
  email: "davegraviscounselling@gmail.com",
  serviceArea: "100% online via Zoom — serving clients across Canada",
  established: "2025",
  brandMark: "",
  footerText:
    "Faith-based spiritual counselling with Dave Gravis, and relationship co-coaching for individuals and couples with Dave Gravis and Marni Oswald through Two of Us Coaching. 100% online via Zoom across Canada.",
  contactMethods: ["Phone", "Text", "Email"],
  seoTitle: "Dave Gravis Counselling & Two of Us Coaching | Online Spiritual & Relationship Coaching Canada",
  seoDescription:
    "Faith-based spiritual counselling with Dave Gravis and relationship co-coaching for individuals and couples with Dave & Marni Oswald. 100% online across Canada via Zoom.",
  ogImage: "",
  privacyText:
    "We collect only the information you choose to send us through our forms (name, email, phone number, time zone, the service you are interested in and an optional brief message). This information is used solely to respond to your inquiry and arrange sessions. It is stored securely, is never sold, and is not shared with third parties except the service providers needed to operate this website and deliver email. You may ask us at any time to access, correct or delete the information you have provided by calling or emailing us. Please do not send confidential or sensitive personal details through the website forms. (Draft — subject to client approval before launch.)",
  disclaimer:
    "Dave Gravis Counselling and Two of Us Coaching provide faith-based spiritual counselling and life/relationship coaching only. Our services are non-clinical and do not constitute psychotherapy, clinical counselling, or the diagnosis or treatment of any mental health or medical condition. We are not an emergency service: if you are in crisis or your safety is at risk, contact emergency services or go to your nearest emergency department, or reach out to a suicide and crisis hotline, available 24/7 across Canada.",
};

export const DEFAULT_SERVICES: ServiceDTO[] = [
  {
    _id: "spiritual-counselling",
    slug: "spiritual-counselling",
    title: "Individual Spiritual Counselling",
    provider: "Dave Gravis — Solo",
    price: "$75 CAD per 60-minute session",
    icon: "flower",
    shortDescription: "1-on-1 Zoom sessions with Dave for grief, life transitions, spiritual doubt, and personal decisions.",
    description:
      "Find clarity, peace, and spiritual direction during seasons of grief, transition, doubt, or personal decision-making. In focused, forward-looking 1-on-1 Zoom sessions, Dave helps you align with your values and move forward with clarity and hope.",
    approach: "",
    image: IMG.spiritual,
    points: ["Grief and loss", "Life transitions", "Spiritual doubt", "Personal decision-making", "Faith and purpose", "Peace and spiritual direction"],
    ctaLabel: "Book a Free Consultation",
    order: 1,
    enabled: true,
  },
  {
    _id: "premarital-co-coaching",
    slug: "premarital-co-coaching",
    title: "Premarital Co-Coaching",
    provider: "Dave & Marni — Joint",
    price: "$125 CAD per 60-minute session",
    icon: "handshake",
    shortDescription: "Joint Zoom sessions with Dave and Marni to build a strong, Christ-centred marriage before the wedding day.",
    description:
      "Build a strong, Christ-centred marriage before the wedding day. Working together with Dave and Marni, engaged couples explore communication habits, expectations, conflict styles, and shared spiritual values with practical guidance from both a husband and a wife.",
    approach: "",
    image: IMG.relationship,
    points: [
      "Building a strong marital foundation",
      "Communication & conflict styles",
      "Aligning expectations & life goals",
      "Faith & shared spiritual purpose",
      "Navigating family-of-origin dynamics",
      "Practical tools for lifelong partnership",
    ],
    ctaLabel: "Book a Free Consultation",
    order: 2,
    enabled: true,
  },
  {
    _id: "relationship-co-coaching",
    slug: "relationship-co-coaching",
    title: "Marital & Relationship Co-Coaching (Individuals & Couples)",
    provider: "Dave & Marni — Joint",
    price: "$125 CAD per 60-minute session",
    icon: "heart",
    shortDescription: "Joint Zoom sessions with Dave and Marni for couples, or for individuals seeking dual male-and-female insight.",
    description:
      "Strong, lasting relationships rarely happen by accident — they are built through intentional communication, mutual grace, and a shared spiritual foundation. Whether you attend as a couple or as an individual seeking dual male-and-female insight into your relationship, Dave and Marni help you strengthen connection and move forward with clarity.",
    approach: "",
    image: IMG.approach,
    points: [
      "Strengthening marriage & partnership",
      "Communication & conflict resolution",
      "Rebuilding trust & emotional connection",
      "Individual relationship clarity (dual perspective)",
      "Navigating life & marriage transitions",
      "Faith-rooted relational growth",
    ],
    ctaLabel: "Book a Free Consultation",
    order: 3,
    enabled: true,
  },
];

const pkg = (p: Omit<PackageDTO, "_id" | "icon" | "featured" | "enabled" | "priceFrom" | "programDuration" | "sessionDuration" | "bestFor"> & Partial<PackageDTO>): PackageDTO => ({
  _id: p.slug,
  icon: "sprout",
  featured: false,
  enabled: true,
  priceFrom: Number(p.priceLabel.replace(/[^\d]/g, "")) || 0,
  programDuration: "",
  sessionDuration: "60 minutes each",
  bestFor: "",
  ...p,
});

export const DEFAULT_PACKAGES: PackageDTO[] = [
  pkg({
    slug: "free-consultation", group: "free", order: 0, icon: "phone",
    name: "Complimentary Discovery Call", priceLabel: "$0", sessions: "1 call", sessionDuration: "15 minutes",
    description: "A free 15-minute Zoom call. We’ll chat briefly about what you’re navigating, answer any questions, and help you decide whether solo spiritual counselling or joint co-coaching is the best fit.",
    features: ["15 minutes via Zoom"],
    ctaLabel: "Book a Free Consultation",
  }),
  pkg({
    slug: "solo-single", group: "solo", order: 1, icon: "sprout",
    name: "Single Session", priceLabel: "$75", sessions: "1 session", sessionDuration: "60 minutes",
    description: "One 60-minute 1-on-1 spiritual counselling session with Dave via Zoom.",
    features: ["1 session · 60 min"],
    ctaLabel: "Request This Session",
  }),
  pkg({
    slug: "solo-4", group: "solo", order: 2, icon: "layers", featured: true,
    name: "4-Session Renewal Package", priceLabel: "$280", sessions: "4 sessions",
    description: "Four 60-minute 1-on-1 spiritual counselling sessions with Dave via Zoom.",
    features: ["4 sessions · 60 min each", "Save $20"],
    ctaLabel: "Request This Package",
  }),
  pkg({
    slug: "solo-6", group: "solo", order: 3, icon: "mountain",
    name: "6-Session Transformation Package", priceLabel: "$400", sessions: "6 sessions",
    description: "Six 60-minute 1-on-1 spiritual counselling sessions with Dave via Zoom.",
    features: ["6 sessions · 60 min each", "Save $50"],
    ctaLabel: "Request This Package",
  }),
  pkg({
    slug: "joint-single", group: "joint", order: 4, icon: "heart",
    name: "Single Session", priceLabel: "$125", sessions: "1 session", sessionDuration: "60 minutes",
    description: "One 60-minute co-coaching session with Dave and Marni via Zoom, for individuals or couples.",
    features: ["1 session · 60 min"],
    ctaLabel: "Request This Session",
  }),
  pkg({
    slug: "joint-4", group: "joint", order: 5, icon: "handshake", featured: true,
    name: "4-Session Alignment Package", priceLabel: "$460", sessions: "4 sessions",
    description: "Four 60-minute co-coaching sessions with Dave and Marni via Zoom, for individuals or couples.",
    features: ["4 sessions · 60 min each", "Save $40"],
    ctaLabel: "Request This Package",
  }),
  pkg({
    slug: "joint-6", group: "joint", order: 6, icon: "mountain",
    name: "6-Session Foundation Package", priceLabel: "$675", sessions: "6 sessions",
    description: "Six 60-minute co-coaching sessions with Dave and Marni via Zoom, for individuals or couples.",
    features: ["6 sessions · 60 min each", "Save $75"],
    ctaLabel: "Request This Package",
  }),
];

export const DEFAULT_COACHES: CoachDTO[] = [
  {
    _id: "dave-gravis",
    slug: "dave-gravis",
    name: "Dave Gravis",
    role: "Founder, Certified Relationship Coach & Spiritual Counsellor",
    photo: IMG.dave,
    bio:
      "Dave brings warmth, steady wisdom, and a deeply practical approach to every conversation. Having served in volunteer church ministry and leadership for over 40 years and held certified coaching credentials since 2014, Dave specializes in helping individuals navigate grief, life transitions, spiritual doubt, and major personal decisions with clarity and hope. In Two of Us Coaching sessions, he partners with Marni to offer grounded, male perspective and actionable relational tools.",
    qualifications: [
      "Certified Relationship Coach (CRC) — Since 2014",
      "Certified Master Spirit Life Coach (CMSLC) — Since 2014",
      "Member in good standing, Certified Coaches Alliance (CCA) — Since 2014",
      "Master of Arts in Human Services (Specialization in Marriage & Family) — MA (Liberty University)",
      "Honours Bachelor of Arts in Sociology — HBA (McMaster University)",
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
      "With over 33 years of volunteer church ministry and service alongside her background in marriage, family, and human relations, Marni brings empathy, keen observation, and heartfelt encouragement to every joint session. Becoming a Certified Relationship Coach (CRC) and Certified Coaches Alliance member in 2023, Marni pairs naturally with Dave to ensure both voices in a relationship are understood, respected, and supported.",
    qualifications: [
      "Certified Relationship Coach (CRC) — Since 2023",
      "Member in good standing, Certified Coaches Alliance (CCA) — Since 2023",
      "Certificate in Marriage, Family & Human Relations (BYU–Idaho)",
      "Diploma in Levels 1 & 2 of American Sign Language (Mohawk College)",
    ],
    certificationUrl: "",
    order: 2,
    enabled: true,
  },
];

const faq = (slug: string, order: number, question: string, answer: string): FaqDTO => ({ _id: slug, slug, order, enabled: true, question, answer });

export const DEFAULT_FAQS: FaqDTO[] = [
  faq("online", 1, "Are sessions in person or online?",
    "Both practices operate 100% online. All sessions take place via secure Zoom video call, so you can connect from anywhere in Canada — with no commute required."),
  faq("individuals", 2, "Can I book a joint co-coaching session as an individual, or is it only for couples?",
    "Two of Us Coaching welcomes both couples and individuals. Many individuals find tremendous value in hearing both a male and female perspective when navigating relationship decisions, dating, or marriage challenges on their own."),
  faq("psychotherapy", 3, "What is the difference between spiritual counselling/coaching and psychotherapy?",
    "Spiritual counselling and relationship coaching offer faith-rooted, forward-looking guidance designed to help you navigate life transitions, strengthen communication, and align your actions with your values. Unlike registered psychotherapy, psychology, or clinical social work, our services are strictly non-clinical — we do not diagnose or treat mental health disorders, and sessions are not covered by provincial health plans or extended health insurance benefits."),
  faq("churchgoer", 4, "Do I have to be a churchgoer or belong to a particular denomination?",
    "Not at all. While our guidance is Christ-centred and rooted in biblical principles of grace, honesty, and mutual respect, we welcome individuals and couples from all backgrounds, denominations, and walks of faith. We meet you where you are without judgment."),
  faq("solo-or-joint", 5, "What is the difference between solo counselling and co-coaching?",
    "Solo spiritual counselling is a 1-on-1 session with Dave focused on personal clarity, grief, life transitions, and spiritual direction. Co-coaching through Two of Us Coaching brings both Dave and Marni into the session together to work with individuals or couples on premarital, marital, and relationship goals — giving you balanced male and female perspectives and two attentive coaches in every conversation."),
  faq("cost", 6, "How much do sessions cost?",
    "Complimentary Discovery Call (15 min): $0 CAD\nSolo Spiritual Counselling with Dave (60 min): $75 CAD per session (or $280 for 4 sessions / $400 for 6 sessions)\nJoint Co-Coaching with Dave & Marni (60 min): $125 CAD per session (or $460 for 4 sessions / $675 for 6 sessions)"),
  faq("get-started", 7, "How do we get started?",
    "Simply book a free 15-minute Zoom consultation online or call/text us at 289-440-0282. We’ll chat briefly about what you’re navigating, answer any questions, and help you decide whether solo spiritual counselling or joint co-coaching is the best fit."),
  faq("requirements", 8, "What do I need for an online session?",
    "All you need is a quiet, private space and a phone, tablet, or computer with a reliable internet connection. Before your appointment, we’ll email you a private Zoom link — just click to join at your scheduled time. (Marni also holds a Diploma in Levels 1 & 2 of American Sign Language from Mohawk College)."),
  faq("cancellation", 9, "What is your cancellation policy?",
    "We ask for at least 24 hours’ notice if you need to reschedule or cancel an appointment so we can offer that time to another client. Sessions cancelled with less than 24 hours’ notice (or missed without notice) may be subject to the full session fee, though we always extend grace for sudden emergencies or illness."),
];

export const DEFAULT_PAGES: Record<string, PageData> = {
  home: {
    heroLabel: "100% Online Across Canada via Zoom",
    heroTitle: "Compassionate Spiritual Counselling & Relationship Co-Coaching From the Comfort of Home",
    heroText:
      "Faith-based guidance for individuals and couples. Meet 1-on-1 with Dave Gravis for spiritual counselling, or work together with Dave and Marni Oswald through Two of Us Coaching for premarital, marital, and relationship coaching.",
    heroImage: IMG.heroDesktop,
    heroImageMobile: IMG.heroMobile,
    heroPrimaryCta: "Book a Free Consultation",
    heroSecondaryCta: "View Pricing & Packages",
    trust: ["100% Online via Zoom", "Serving Clients Across Canada", "Certified Relationship Coaches", "Free 15-Minute Consultation"],
    welcomeEyebrow: "Welcome to Dave Gravis Counselling",
    welcomeTitle: "Stronger Relationships. Greater Clarity. A More Meaningful Life.",
    welcomeSubtitle: "Home of Two of Us Coaching",
    welcomeText:
      "Launched in 2025, Dave Gravis Counselling offers faith-based spiritual guidance to individuals navigating grief, life transitions, and seasons of spiritual doubt — in focused 1-on-1 sessions with Dave, who brings over a decade of certified coaching experience (since 2014) and more than 40 years of volunteer church ministry and service.\n\nThrough Two of Us Coaching, our dedicated co-coaching division, Dave and his wife Marni Oswald — married over 27 years — work together with individuals and couples, offering premarital, marital, and relationship coaching with both male and female perspectives in every conversation.",
    welcomePoints: [
      "Established 2025 | Certified coaching credentials since 2014",
      "Solo Spiritual Counselling | 1-on-1 with Dave",
      "Joint Co-Coaching | For individuals & couples with Dave & Marni",
      "100% Online Across Canada | Private Zoom sessions",
    ],
    welcomeImage: IMG.welcome,
    welcomeImageAlt: IMG.welcomeAlt,
    welcomeCta: "Get to Know Us",
    servicesEyebrow: "Our Core Services",
    servicesTitle: "Support for Every Season of Life and Love",
    servicesText: "Solo spiritual counselling with Dave, or joint relationship co-coaching with Dave and Marni — all online via Zoom.",
    coCoachEyebrow: "Why Co-Coaching?",
    coCoachTitle: "Two Perspectives. One Balanced Conversation.",
    coCoachText:
      "Two of Us Coaching combines dual male and female perspectives in every Zoom session to provide balanced, non-partisan guidance for individuals and couples.\n\nWhether you are a couple wanting both partners to feel heard without anyone feeling outnumbered, or an individual wanting both a man’s and a woman’s perspective on your relationship, a husband-and-wife coaching team brings unique balance to the conversation.",
    coCoachPoints: [
      "Male and female perspectives in every session",
      "Balanced, non-partisan guidance for individuals & couples",
      "Both partners feel heard and supported",
      "A husband-and-wife team married over 27 years who live what they teach",
    ],
    coCoachCta: "Explore How Co-Coaching Works",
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
    packagesText: "All prices are in Canadian dollars. Every session is 60 minutes via Zoom, and your first 15-minute consultation is free.",
    coachesEyebrow: "Meet Your Coaches",
    coachesTitle: "A Husband-and-Wife Coaching Team",
    coachesText:
      "Dave Gravis launched this online practice in 2025, building on over a decade of certified coaching credentials dating back to 2014. Together with Marni Oswald — his wife of over 27 years — he co-founded Two of Us Coaching, bringing balanced male and female perspectives to individuals and couples across Canada.",
    whyEyebrow: "Why Choose Us",
    whyTitle: "Guidance You Can Trust",
    whyItems: [
      "Proven Coaching & Volunteer Ministry Experience | Certified coaching credentials since 2014 (Dave) and 2023 (Marni), alongside over 40 years (Dave) and 33 years (Marni) of volunteer church ministry and service, and over 27 years of marriage.",
      "Certified Coaches | Both Certified Relationship Coaches and members in good standing with the Certified Coaches Alliance (CCA).",
      "Dual Perspectives | Co-coaching brings balanced male and female perspectives to every joint session for individuals and couples.",
      "Christ-Centred, Non-Denominational | Rooted in biblical principles, and welcoming to everyone.",
      "100% Online | Connect via Zoom from home — anywhere in Canada, with no commute.",
      "Confidential & Supportive | A private, respectful space where you can speak openly.",
    ],
    faqEyebrow: "Frequently Asked Questions",
    faqTitle: "Answers Before You Reach Out",
    faqText: "Can’t find what you’re looking for? Call or text us at 289-440-0282 — we’re happy to help.",
    ctaTitle: "Every Meaningful Change Begins with a Conversation.",
    ctaText:
      "Whether you are seeking personal clarity, spiritual growth, or a stronger relationship, we are here to support you through your next chapter.",
    ctaImage: IMG.forestLight,
  },
  why: {
    heroEyebrow: "Two of Us Coaching · Our Approach",
    heroTitle: "Why People Seek Relationship Coaching — And Why Two Coaches Are Better Than One",
    heroText:
      "Every relationship hits moments where good intentions aren't enough. Whether you are preparing for marriage, navigating a rough season, or seeking clarity on your own, reaching out for guidance is a sign of strength — not failure.",
    heroImage: IMG.welcome,
    reasonsTitle: "The 4 Most Common Reasons People Reach Out",
    reasons: [
      "Communication Breakdowns & Recurring Conflict | You find yourselves having the same argument over and over without resolution. Small misunderstandings escalate quickly, or one partner shuts down while the other feels unheard. Coaching helps you slow the cycle down, listen beneath the frustration, and replace reactive habits with clear, respectful communication.",
      "Rebuilding Trust & Emotional Connection | Busyness, hurt feelings, or broken trust can quietly create distance until you feel more like roommates than partners. Whether you are healing from a specific breach of trust or simply trying to recapture warmth and closeness, intentional guidance helps you repair the bond step by step.",
      "Major Life Transitions & Premarital Preparation | Even positive milestones — getting engaged, blending lives, welcoming children, career shifts, or entering an empty nest — put new pressure on a relationship. Premarital and transition coaching helps you align expectations, clarify roles, and build a shared spiritual foundation before stress turns into resentment.",
      "Seeking Individual Clarity in a Relationship Crossroads | You don't have to be part of a couple sitting side-by-side to benefit from relationship coaching. Many individuals reach out on their own when facing dating decisions, recurring relationship patterns, or strain in their marriage, wanting grounded, objective insight into their next step.",
    ],
    methodTitle: "How Co-Coaching Works: The Narrator & The Chorus",
    methodText:
      "In traditional solo counselling, one practitioner has to carry the entire conversation alone — asking questions, tracking the narrative, watching body language, and keeping both partners balanced all at once. At Two of Us Coaching, Dave and Marni work together using a dynamic inspired by classic storytelling: the Narrator and the Chorus.",
    methodImage: IMG.rocks,
    pillars: [
      "One Coach Leads the Conversation (The Narrator) | While one coach actively guides the dialogue, asks clarifying questions, and helps unpack the issue at hand, the conversation stays focused, structured, and forward-moving.",
      "The Other Coach Watches the Unspoken Story (The Chorus) | Because the second coach isn't steering the immediate back-and-forth, they are free to notice what words often miss — subtle shifts in tone, facial expressions, body language, hesitation, or the quiet emotion building beneath the surface.",
      "Seamless Switching & Balanced Insight | Throughout the session, Dave and Marni naturally trade roles. When the observing coach steps in to gently reflect what they’ve noticed, blind spots come into focus with warmth and grace.",
    ],
    benefitsTitle: "What This Means for You",
    benefits: [
      "Nothing important gets missed | Both your spoken words and your unspoken cues receive thoughtful attention.",
      "True male and female balance | Both partners see their perspective reflected in the room — and individuals gain honest, complementary insight from both a husband and a wife.",
      "A calmer, safer pace | Having two attentive coaches slows down heated moments and ensures every voice is heard without anyone feeling ganged up on.",
    ],
    ctaTitle: "Ready to Experience the Difference?",
    ctaText: "Book a free 15-minute Zoom consultation with Dave and Marni to talk about what you’re navigating and see how co-coaching can help.",
  },
  about: {
    heroEyebrow: "About Us · Dave Gravis Counselling & Two of Us Coaching",
    heroTitle: "Faith-Rooted Guidance Backed by Over 27 Years of Marriage & Decades of Volunteer Ministry",
    heroText:
      "We believe stronger relationships and lasting clarity come from honest conversation, mutual grace, and practical tools you can use every day — shared from our home to yours across Canada.",
    heroImage: IMG.mountainsFog,
    storyEyebrow: "Our Story",
    storyTitle: "Walking Alongside Individuals & Couples in Every Season",
    storyText:
      "Married for over 27 years, we know firsthand that a thriving marriage and a grounded spiritual life don’t happen on autopilot. Like any couple, we have walked through seasons of joy, transition, hard conversations, and deep growth — and we have seen how transformative it is when grace, faith, and intentional communication sit at the centre of a relationship.\n\nIn 2025, Dave launched Dave Gravis Counselling as a dedicated online spiritual counselling practice, building on certified coaching credentials he has held since 2014 and more than four decades of volunteer church ministry and service. Together, we co-founded Two of Us Coaching to bring something rare to relationship support: a husband-and-wife coaching team — married over 27 years — working side-by-side with individuals and couples in every session.\n\nWhether you are preparing for marriage, working through a challenging season with your partner, or seeking clear, balanced insight on your own, our goal is simple: to create a safe, respectful space where you feel genuinely heard and leave with practical steps forward.",
    storyImage: IMG.wedding,
    stats: [
      "27+ | Years Married | Living out the principles of grace, partnership, and communication we coach.",
      "70+ | Combined Years of Volunteer Ministry | Over 40 years (Dave) and 33 years (Marni) of volunteer church ministry and service.",
      "2014 & 2023 | Certified Since | Both Certified Relationship Coaches (CRC) and members in good standing with the Certified Coaches Alliance (CCA).",
      "100% | Online Across Canada | Private, convenient Zoom sessions from the comfort of home.",
    ],
    coachesEyebrow: "Your Coaches",
    coachesTitle: "Meet Dave Gravis & Marni Oswald",
    certTitle: "Certifications",
    certText:
      "Dave is a Certified Relationship Coach (CRC) and Certified Master Spirit Life Coach (CMSLC); Marni is a Certified Relationship Coach (CRC). Both are members in good standing with the Certified Coaches Alliance (CCA).",
    galleryTitle: "Our Journey Together",
    galleryText: "Married over 27 years — living out the principles of grace, partnership, and communication we coach.",
    philosophyEyebrow: "What Guides Us",
    philosophyTitle: "Christ-Centred, Practical, and Welcoming to All",
    pillars: [
      "Rooted in Biblical Principles | Our guidance is shaped by timeless truths — grace, honesty, humility, forgiveness, and unconditional love.",
      "Welcoming to Everyone | You do not need to belong to a specific church or denomination to work with us. We meet every client with warmth, respect, and zero judgment.",
      "Forward-Looking & Actionable | While we honour your story, our coaching focuses on where you are going — equipping you with clear communication habits and relational tools you can apply right away.",
    ],
    ctaTitle: "We’d Love to Hear Your Story.",
    ctaText: "Book a complimentary 15-minute Zoom consultation to meet us, ask questions, and find the right fit for your next step.",
  },
  services: {
    heroEyebrow: "Our Services",
    heroTitle: "Support for Every Season of Life and Love",
    heroText:
      "Solo spiritual counselling with Dave, or joint premarital, marital, and relationship co-coaching with Dave and Marni — all online via Zoom.",
    heroImage: IMG.lake,
    onlineTitle: "Your Online Session Experience",
    onlineText:
      "All sessions take place privately online via Zoom, so you can connect from a comfortable, confidential space wherever you are in Canada.\n\nBefore your appointment, we’ll email you a private Zoom link and confirmation — just click to join at your scheduled time. All you need is a quiet, private space and a phone, tablet, or computer with a reliable internet connection.",
    onlineImage: IMG.online,
  },
  pricing: {
    heroEyebrow: "Pricing & Packages",
    heroTitle: "Simple, Transparent Pricing",
    heroText: "All prices are in Canadian dollars. Every session is 60 minutes via Zoom, and your first 15-minute consultation is free.",
    heroImage: IMG.sunrise,
    soloTitle: "Dave Gravis Counselling",
    soloText: "Solo · with Dave — 1-on-1 Individual Spiritual Counselling.",
    jointTitle: "Two of Us Coaching",
    jointText: "Joint · with Dave & Marni — premarital, marital, and relationship co-coaching for individuals and couples.",
    policiesTitle: "Cancellation Policy",
    policies: [
      "24 Hours’ Notice | We ask for at least 24 hours’ notice if you need to reschedule or cancel an appointment so we can offer that time to another client.",
      "Late Cancellations | Sessions cancelled with less than 24 hours’ notice (or missed without notice) may be subject to the full session fee.",
      "Grace for Emergencies | We always extend grace for sudden emergencies or illness.",
    ],
  },
  faq: {
    heroEyebrow: "FAQ",
    heroTitle: "Frequently Asked Questions",
    heroText: "Can’t find what you’re looking for? Call or text us at 289-440-0282 — we’re happy to help.",
    heroImage: IMG.faqDove,
  },
  quote: {
    heroEyebrow: "Book a Free Consultation",
    heroTitle: "Take the First Step Towards Meaningful Change",
    heroText: "Tell us a little about what you’re navigating. We’ll contact you to arrange your complimentary 15-minute Zoom consultation.",
    image: IMG.tea,
    sideTitle: "Prefer to talk?",
    sideText: "Call or text us. We’ll chat briefly about what you’re navigating and help you decide whether solo spiritual counselling or joint co-coaching is the best fit.",
  },
  contact: {
    heroEyebrow: "Contact",
    heroTitle: "We’d Love to Hear From You",
    heroText: "Call, text, or send us a message. We serve individuals and couples 100% online via Zoom across Canada.",
    heroImage: IMG.forestPath,
    formTitle: "Send Us a Message",
    formText: "For general questions, use the form below. To book your free 15-minute consultation, use our consultation form.",
  },
};
