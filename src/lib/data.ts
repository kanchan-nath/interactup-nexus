export interface CampusNode {
  id: string;
  name: string;
  city: string;
  region: "North" | "East" | "West" | "South";
  members: number;
  activeCircles: string[];
  lat: number;
  lng: number;
  highlight: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  category: "Speaking" | "Wellness" | "Career" | "Ventures" | "Creative";
  tier: "Free Community" | "Invite-Only" | "Institutional / Paid";
  cadence: string;
  summary: string;
  audience: string;
  externalUrl: string;
  ctaLabel: string;
}

export interface CompetitionItem {
  id: string;
  title: string;
  status: "Live Now" | "Registration Open" | "Upcoming";
  deadline: string;
  prizePool: string;
  audience: string;
  format: string;
  url: string;
}

export interface GalleryReel {
  id: string;
  title: string;
  category: "Leader Talks" | "Debates & Battles" | "Reels & Clips" | "Workshops & Meetups";
  duration: string;
  views: string;
  speaker: string;
  takeaway: string;
  accent: "violet" | "emerald" | "amber" | "sky";
}

export interface CommitteeMember {
  id: string;
  name: string;
  role: string;
  wing: string;
  tenure: string;
  city: string;
  attendanceScore: number;
  deliverableScore: number;
  demerits: number;
  bio: string;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  date: string;
  tag: "Urgent" | "Chapter" | "Program" | "Hackathon";
  summary: string;
  actionLabel: string;
  actionHref: string;
}

export const IMPACT_STATS = [
  { label: "Youth & Builders", value: "5,000+", detail: "Active members across India" },
  { label: "Campus Chapters", value: "45+", detail: "Premier colleges connected" },
  { label: "Live Showcases", value: "120+", detail: "Debates, sprints & mock press" },
  { label: "Peer Connections", value: "15,000+", detail: "Curated circle matches" },
  { label: "Anxiety Drop", value: "98%", detail: "Reported confidence uplift" },
] as const;

export const CAMPUS_NODES: CampusNode[] = [
  {
    id: "delhi-srcc",
    name: "SRCC & DU North Hub",
    city: "New Delhi",
    region: "North",
    members: 680,
    activeCircles: ["Academic Immersion HQ", "Impromptu Debates", "Connect Circle"],
    lat: 28.688,
    lng: 77.211,
    highlight: "Host hub for InteractUp Academic Immersion (2–7 day cohorts).",
  },
  {
    id: "iit-delhi",
    name: "IIT Delhi & DTU",
    city: "New Delhi",
    region: "North",
    members: 540,
    activeCircles: ["Startup Launchpad", "50k Sprint", "Mind Nutrients"],
    lat: 28.545,
    lng: 77.192,
    highlight: "Co-founder matchmaking and technical product innovation sprints.",
  },
  {
    id: "nit-durgapur",
    name: "NIT Durgapur & Bengal Wing",
    city: "Durgapur / Kolkata",
    region: "East",
    members: 410,
    activeCircles: ["Speak Booth", "Collaborative Casing", "Tech Builders"],
    lat: 23.547,
    lng: 87.293,
    highlight: "Fast-growing engineering leadership and full-stack builder guild.",
  },
  {
    id: "iim-bangalore",
    name: "IIM Bangalore & Christ Hub",
    city: "Bengaluru",
    region: "South",
    members: 720,
    activeCircles: ["MBA/CA Circle", "City Chapter Mixer", "Brand Wars"],
    lat: 12.895,
    lng: 77.602,
    highlight: "Active Bengaluru city chapter with weekend offline mixers.",
  },
  {
    id: "nmims-mumbai",
    name: "NMIMS & Mumbai Circle",
    city: "Mumbai",
    region: "West",
    members: 590,
    activeCircles: ["LinkedIn Launchpad", "Brand Partnerships", "Weirdo Theatre"],
    lat: 19.103,
    lng: 72.837,
    highlight: "Corporate brand war simulations and stage presence workshops.",
  },
  {
    id: "bits-pilani",
    name: "BITS Pilani Chapter",
    city: "Pilani",
    region: "North",
    members: 365,
    activeCircles: ["Venture Pitching", "Mind Nutrients", "Streak Arena"],
    lat: 28.363,
    lng: 75.587,
    highlight: "Invite-only 10-minute peer micro-teaching cohorts.",
  },
  {
    id: "iiit-hyderabad",
    name: "IIIT Hyderabad & ISB Link",
    city: "Hyderabad",
    region: "South",
    members: 445,
    activeCircles: ["AI & Web Nexus", "Shark Tank Sprint", "Non-MBA Pro"],
    lat: 17.445,
    lng: 78.348,
    highlight: "Cross-campus product design and founder showcase node.",
  },
  {
    id: "symbiosis-pune",
    name: "Symbiosis & Pune Hub",
    city: "Pune",
    region: "West",
    members: 390,
    activeCircles: ["Fluency Coaching", "Connect Circle", "Mock Press"],
    lat: 18.519,
    lng: 73.727,
    highlight: "Weekly certified fluency cohorts and mock press battles.",
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: "whatsapp-official",
    title: "InteractUp Official Community",
    category: "Speaking",
    tier: "Free Community",
    cadence: "Daily Active",
    summary: "Core national NGO network for impromptu speaking drops, peer feedback, and event alerts.",
    audience: "Students & Young Professionals",
    externalUrl: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0",
    ctaLabel: "Join WhatsApp Hub",
  },
  {
    id: "connect-circle",
    title: "Connect Circle Wellness Mixer",
    category: "Wellness",
    tier: "Free Community",
    cadence: "Weekly • 10–12 Peers",
    summary: "Small-group emotional wellness and authentic connection pods free from academic judgment.",
    audience: "Students & Communities",
    externalUrl: "https://forms.gle/EJ5njy2RpcLyCZdo7",
    ctaLabel: "Join Connect Circle",
  },
  {
    id: "fluency-coaching",
    title: "Certified Fluency Coaching",
    category: "Speaking",
    tier: "Free Community",
    cadence: "Mon / Wed • 4-Seat Cohorts",
    summary: "Led by Mrs. Shweta Shukla to eliminate stage fear and sharpen articulate executive delivery.",
    audience: "Students & Young Professionals",
    externalUrl: "https://forms.gle/SZy3e6jAoV2F4b1NA",
    ctaLabel: "Book Fluency Slot",
  },
  {
    id: "mind-nutrients",
    title: "Mind Nutrients Peer Network",
    category: "Creative",
    tier: "Invite-Only",
    cadence: "Weekly • 6–7 Builders",
    summary: "Strict invite-only peer teaching batches where each member teaches a deep topic in 10 minutes.",
    audience: "Communities & Builders",
    externalUrl: "https://forms.gle/HPDf9FKAobU9k91t7",
    ctaLabel: "Request Invite",
  },
  {
    id: "blueprint-syndicate",
    title: "Blueprint Syndicate Partners",
    category: "Ventures",
    tier: "Free Community",
    cadence: "Rolling",
    summary: "Campus partner and community ambassador alliance powering city meetups and institutional chapters.",
    audience: "Colleges & Communities",
    externalUrl: "https://forms.gle/HYiU5XBBmQqhFTzx6",
    ctaLabel: "Apply as Partner",
  },
  {
    id: "weirdo-theatre",
    title: "Weirdo Theatre Collective",
    category: "Creative",
    tier: "Free Community",
    cadence: "Bi-weekly",
    summary: "Improv, voice modulation, and theatrical expression lab for fearless stage presence.",
    audience: "Students & Creators",
    externalUrl: "https://forms.gle/PW6s6u4vn4RMKpxs8",
    ctaLabel: "Enter Theatre Lab",
  },
  {
    id: "pro-mba",
    title: "Professionals Group (MBA)",
    category: "Career",
    tier: "Free Community",
    cadence: "Continuous",
    summary: "Case prep, B-school strategy, and high-trust peer network for MBA aspirants and graduates.",
    audience: "Young Professionals",
    externalUrl: "https://forms.gle/VrsZXdP883nYTSEh6",
    ctaLabel: "Join MBA Circle",
  },
  {
    id: "pro-non-mba",
    title: "Professionals Group (Non-MBA)",
    category: "Career",
    tier: "Free Community",
    cadence: "Continuous",
    summary: "Engineering, product, design, and early-career builders sharing real industry opportunities.",
    audience: "Young Professionals",
    externalUrl: "https://forms.gle/LbWEk6DzjZNLBHP2A",
    ctaLabel: "Join Tech & Pro Circle",
  },
  {
    id: "linkedin-branding",
    title: "LinkedIn Personal Branding",
    category: "Career",
    tier: "Institutional / Paid",
    cadence: "Lifetime Cohort Access",
    summary: "Structured personal brand accelerator for organic reach, executive positioning, and inbound opportunities.",
    audience: "Young Professionals & Founders",
    externalUrl: "https://lnkd.in/dD9iUi76",
    ctaLabel: "View Cohort Details",
  },
];

export const COMPETITIONS: CompetitionItem[] = [
  {
    id: "nexus-hackathon",
    title: "InteractUp Nexus National Hackathon",
    status: "Live Now",
    deadline: "12 Dec 2026, 05:37 AM IST",
    prizePool: "₹50,000 Pool + ₹50,000 Bonus + PPI",
    audience: "Web Devs & UI/UX Designers (1–3 Members)",
    format: "3 Project Rounds • Reimagine interactup.in",
    url: "https://unstop.com/hackathons/interactup-nexus-national-hackathon-interactup-1828645",
  },
  {
    id: "capital-sprint-s2",
    title: "Your Idea. Our Capital: 50k Sprint (S2)",
    status: "Registration Open",
    deadline: "Dec 2026",
    prizePool: "₹50,000 Seed Sprint Capital",
    audience: "Aspiring Student Founders",
    format: "Venture Pitch & MVP Execution",
    url: "https://unstop.com/c/interactup-1788161",
  },
  {
    id: "linkedin-launchpad",
    title: "LinkedIn Launchpad: Professional Brand",
    status: "Registration Open",
    deadline: "Dec 2026",
    prizePool: "Verified Certificates + PPI Fast-Track",
    audience: "Students & Early Professionals",
    format: "Content & Network Strategy Challenge",
    url: "https://unstop.com/c/interactup-1788161",
  },
  {
    id: "shark-tank-spot",
    title: "Shark Tank: On-the-Spot Innovation",
    status: "Upcoming",
    deadline: "Dec 2026",
    prizePool: "Trophies + Partner Mentorship",
    audience: "Cross-Campus Teams",
    format: "Rapid Product Pitch Simulation",
    url: "https://unstop.com/c/interactup-1788161",
  },
  {
    id: "impromptu-debates",
    title: "Impromptu Debates & Stage Presence",
    status: "Live Now",
    deadline: "Weekly Rolling",
    prizePool: "Streak Gold Tier + LinkedIn Verification",
    audience: "All Student Builders",
    format: "Live 30s–90s Stage Battle",
    url: "/arena",
  },
  {
    id: "soft-skills-casing",
    title: "Collaborative Soft Skills Casing",
    status: "Registration Open",
    deadline: "Weekly Cohort",
    prizePool: "Verified Leadership Badge",
    audience: "MBA, Tech & UG Teams",
    format: "Collaborative Business Case Room",
    url: "/arena",
  },
];

export const GALLERY_REELS: GalleryReel[] = [
  {
    id: "mock-press-samay",
    title: "Mock Press: High-Pressure Media Simulation",
    category: "Debates & Battles",
    duration: "04:18",
    views: "12.4K",
    speaker: "National Debate Cohort",
    takeaway: "Handling rapid-fire hostile questions with composed pacing and zero filler words.",
    accent: "violet",
  },
  {
    id: "shweta-fluency-talk",
    title: "Executive Articulation Without Stage Freeze",
    category: "Leader Talks",
    duration: "06:42",
    views: "9.8K",
    speaker: "Mrs. Shweta Shukla",
    takeaway: "Breath anchoring and the 3-beat pause framework for high-stakes interviews.",
    accent: "emerald",
  },
  {
    id: "bengaluru-mixer-clip",
    title: "Bengaluru Chapter: Connect Circle Live",
    category: "Workshops & Meetups",
    duration: "02:55",
    views: "7.1K",
    speaker: "South Chapter Leads",
    takeaway: "How 12 strangers built an authentic peer accountability pod in 45 minutes.",
    accent: "amber",
  },
  {
    id: "sprint-pitch-reel",
    title: "50k Sprint: 90-Second Founder Pitch Breakdown",
    category: "Reels & Clips",
    duration: "01:30",
    views: "15.2K",
    speaker: "Startup Launchpad Finalists",
    takeaway: "Opening with undeniable user pain before showing a single architecture slide.",
    accent: "sky",
  },
];

export const COMMITTEE_MEMBERS: CommitteeMember[] = [
  {
    id: "megha",
    name: "Megha",
    role: "National President",
    wing: "Executive Governance",
    tenure: "2026 – 2027",
    city: "New Delhi",
    attendanceScore: 98,
    deliverableScore: 97,
    demerits: 0,
    bio: "Leads national chapter strategy, institutional MoUs, and cross-committee accountability.",
  },
  {
    id: "farahan",
    name: "Farahan",
    role: "Core Member",
    wing: "Partnerships & Unstop Growth",
    tenure: "2026 – 2027",
    city: "Mumbai",
    attendanceScore: 94,
    deliverableScore: 92,
    demerits: 0,
    bio: "Drives brand war sponsorships, corporate jury curation, and national challenge outreach.",
  },
  {
    id: "nishita",
    name: "Nishita",
    role: "Core Member",
    wing: "Connect Circle & Wellness",
    tenure: "2026 – 2027",
    city: "Bengaluru",
    attendanceScore: 95,
    deliverableScore: 96,
    demerits: 0,
    bio: "Designs safe peer-support formats and moderator onboarding across city chapters.",
  },
  {
    id: "indhuja",
    name: "Indhuja",
    role: "Core Member",
    wing: "Academic Immersion",
    tenure: "2026 – 2027",
    city: "Chennai",
    attendanceScore: 91,
    deliverableScore: 94,
    demerits: 0,
    bio: "Coordinates university immersion itineraries, faculty liaisons, and Delhi NCR workshops.",
  },
  {
    id: "deven",
    name: "Deven",
    role: "Core Member",
    wing: "Startup Launchpad",
    tenure: "2026 – 2027",
    city: "Pune",
    attendanceScore: 90,
    deliverableScore: 89,
    demerits: 1,
    bio: "Runs co-founder matching cohorts, pitch deck clinics, and 50k Sprint mentoring.",
  },
  {
    id: "sai",
    name: "Sai",
    role: "Core Member",
    wing: "Stage & Debate Battles",
    tenure: "2026 – 2027",
    city: "Hyderabad",
    attendanceScore: 93,
    deliverableScore: 95,
    demerits: 0,
    bio: "Curates impromptu debate prompts, mock press panels, and Streak Arena scoring.",
  },
  {
    id: "ananya",
    name: "Ananya",
    role: "Core Member",
    wing: "Editorial & Announcements",
    tenure: "2026 – 2027",
    city: "Kolkata",
    attendanceScore: 96,
    deliverableScore: 94,
    demerits: 0,
    bio: "Leads national newsletters, founder spotlights, and verified certificate storytelling.",
  },
  {
    id: "somyaditya",
    name: "Somyaditya",
    role: "Core Member",
    wing: "Tech & Digital Infrastructure",
    tenure: "2026 – 2027",
    city: "Durgapur",
    attendanceScore: 92,
    deliverableScore: 93,
    demerits: 0,
    bio: "Oversees interactive web tooling, registration routing, and campus data telemetry.",
  },
  {
    id: "vedika",
    name: "Vedika",
    role: "Core Member",
    wing: "Mind Nutrients & Creative",
    tenure: "2026 – 2027",
    city: "Jaipur",
    attendanceScore: 89,
    deliverableScore: 91,
    demerits: 1,
    bio: "Curates invite-only 10-minute peer micro-teaching rooms and Weirdo Theatre showcases.",
  },
  {
    id: "ankur",
    name: "Ankur",
    role: "Core Member",
    wing: "Campus Expansion",
    tenure: "2026 – 2027",
    city: "Lucknow",
    attendanceScore: 93,
    deliverableScore: 90,
    demerits: 0,
    bio: "Onboards new college ambassadors and tracks Blueprint Syndicate chapter milestones.",
  },
];

export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: "ann-nexus-r1",
    title: "InteractUp Nexus National Hackathon — Round 1 Live",
    date: "30 Nov 2026",
    tag: "Hackathon",
    summary: "Round 1 submissions close 12 Dec 2026 (05:37 AM IST). Top 5 win ₹10,000 each + ₹50,000 exceptional deployment bonus + PPI.",
    actionLabel: "View Unstop Brief",
    actionHref: "https://unstop.com/hackathons/interactup-nexus-national-hackathon-interactup-1828645",
  },
  {
    id: "ann-fluency-dec",
    title: "Mrs. Shweta Shukla's Fluency Chapters: Dec Mon/Wed Slots Open",
    date: "28 Nov 2026",
    tag: "Program",
    summary: "Limited 4-seat intensive cohorts open for December. Focused on impromptu structure, vocal clarity, and interview composure.",
    actionLabel: "Reserve Slot",
    actionHref: "/programs",
  },
  {
    id: "ann-immersion-q1",
    title: "Academic Immersion 2027 College MoU Window Open",
    date: "25 Nov 2026",
    tag: "Chapter",
    summary: "Universities can now customize 2–7 day New Delhi or on-campus experiential cohorts starting at 20+ students.",
    actionLabel: "Calculate Cohort",
    actionHref: "/ecosystems",
  },
  {
    id: "ann-5000-builders",
    title: "Milestone: 5,000+ Confident Builders Across 45+ Campuses",
    date: "18 Nov 2026",
    tag: "Urgent",
    summary: "InteractUp crosses 120+ national showcases and 15,000+ curated peer matches with non-resetting streak verification.",
    actionLabel: "Explore 3D Network",
    actionHref: "/#constellation",
  },
];

export const SPEAK_BOOTH_TOPICS = [
  "Why imposter syndrome hits hardest right before your biggest breakthrough",
  "Should Indian colleges replace 30% of theory exams with live startup sprints?",
  "One mistake that taught you more than ten effortless wins",
  "How AI changes public speaking: why authentic human presence wins now",
  "Convince a room of skeptical founders to join your campus movement in 30 seconds",
] as const;
