export interface StructureItem {
  id: string;
  label: string;
  detail: string;
  icon: "calendar" | "laptop" | "kit" | "users" | "stethoscope" | "hospital" | "award";
}

export interface TimelineSegment {
  id: string;
  minutes: number;
  minutesLabel: string;
  percentLabel: string;
  title: string;
  description: string;
  barClass: string;
  dotClass: string;
}

export interface OnlineClassItem {
  number: number;
  title: string;
  content: string;
  activity: string;
  icon:
    | "book"
    | "sparkles"
    | "calendar"
    | "apple"
    | "activity"
    | "shield-plus"
    | "heart-pulse"
    | "moon"
    | "smartphone"
    | "lock"
    | "alert"
    | "graduation";
}

export interface PracticalItem {
  number: number;
  title: string;
  skills: string;
  boundaryOrAssessmentLabel: string;
  boundaryOrAssessment: string;
  icon: "clipboard-plus" | "heart-pulse" | "stethoscope" | "droplet";
}

export interface CertificationRequirement {
  label: string;
  standard: string;
}

export interface HelplineItem {
  number: string;
  label: string;
}

export const HERO_PILLS: string[] = [
  "16 Weeks Total",
  "Classes 8–9",
  "Doctor-Led",
  "Structured 16-Week Journey",
];

export const STRUCTURE_ITEMS: StructureItem[] = [
  { id: "duration", label: "16 Weeks", detail: "1 class/week, 45 min", icon: "calendar" },
  { id: "theory", label: "12 Online Classes", detail: "Matching reading chapters", icon: "laptop" },
  { id: "practicals", label: "4 Offline Practicals", detail: "Groups of 5, doctor-supervised", icon: "kit" },
  { id: "batch", label: "Batch Size: 15", detail: "15 girls per batch", icon: "users" },
  { id: "instructors", label: "Doctor-Led", detail: "Professionally trained doctors", icon: "stethoscope" },
  { id: "camp", label: "Medical Camp Shift", detail: "Compulsory AFF camp", icon: "hospital" },
  { id: "certificate", label: "Certificate", detail: "Completion recognition only", icon: "award" },
];

export const TIMELINE_SEGMENTS: TimelineSegment[] = [
  {
    id: "recap",
    minutes: 5,
    minutesLabel: "5m",
    percentLabel: "11%",
    title: "Recap",
    description: "Recap & today's goals",
    barClass: "bg-[#E6BAC9] text-[#4B142C]",
    dotClass: "bg-[#E6BAC9]",
  },
  {
    id: "lesson",
    minutes: 20,
    minutesLabel: "20m",
    percentLabel: "44%",
    title: "Doctor-Led Lesson",
    description: "Live physician lecture",
    barClass: "bg-[#8B1E4F] text-white",
    dotClass: "bg-[#8B1E4F]",
  },
  {
    id: "activity",
    minutes: 10,
    minutesLabel: "10m",
    percentLabel: "22%",
    title: "Group Activity",
    description: "Interactive peer exercises",
    barClass: "bg-[#E37A97] text-[#3B0F23]",
    dotClass: "bg-[#E37A97]",
  },
  {
    id: "qa",
    minutes: 7,
    minutesLabel: "7m",
    percentLabel: "16%",
    title: "Q&A & Myth Check",
    description: "Anonymous questions & myth check",
    barClass: "bg-[#F0C2D2] text-[#4B142C]",
    dotClass: "bg-[#F0C2D2]",
  },
  {
    id: "wrapup",
    minutes: 3,
    minutesLabel: "3m",
    percentLabel: "7%",
    title: "Wrap-Up",
    description: "Key message, warning signs & homework",
    barClass: "bg-[#F6DAE4] text-[#4B142C]",
    dotClass: "bg-[#F6DAE4]",
  },
];

export const CLASSES: OnlineClassItem[] = [
  {
    number: 1,
    title: "Health Literacy & Ethics",
    content: "Reliable information, consent, privacy, three levels of prevention.",
    activity: "Fact-check a health message",
    icon: "book",
  },
  {
    number: 2,
    title: "Growth, Puberty & Hormones",
    content: "Glands, hormones, body and mood changes.",
    activity: "Puberty myths and facts",
    icon: "sparkles",
  },
  {
    number: 3,
    title: "Menstrual Health",
    content: "Cycle phases, tracking, hygiene, warning signs.",
    activity: "Cycle calendar",
    icon: "calendar",
  },
  {
    number: 4,
    title: "Nutrition & Micronutrients",
    content: "Balanced plate, anaemia, iron and vitamin C.",
    activity: "Plan a low-cost iron-rich meal",
    icon: "apple",
  },
  {
    number: 5,
    title: "Bones, Activity & Posture",
    content: "Bone mass, 60 min daily activity, ergonomics.",
    activity: "Posture check",
    icon: "activity",
  },
  {
    number: 6,
    title: "Hygiene, Infections & Vaccines",
    content: "Handwashing, ORS, dengue, HPV vaccine.",
    activity: "Handwashing demonstration",
    icon: "shield-plus",
  },
  {
    number: 7,
    title: "Metabolic Health & Cancer Awareness",
    content: "Diabetes, blood pressure, warning signs, tobacco.",
    activity: "Family health habits plan",
    icon: "heart-pulse",
  },
  {
    number: 8,
    title: "Stress, Sleep & Resilience",
    content: "Stress response, sleep, coping, asking for help.",
    activity: "Breathing and grounding",
    icon: "moon",
  },
  {
    number: 9,
    title: "Digital Wellness & Body Image",
    content: "Edited images, misinformation, privacy, cyberbullying.",
    activity: "Five-question post check",
    icon: "smartphone",
  },
  {
    number: 10,
    title: "Relationships, Consent & Boundaries",
    content: "Safe and unsafe touch, assertiveness, child marriage, helplines.",
    activity: "Boundary-setting role-play",
    icon: "lock",
  },
  {
    number: 11,
    title: "Emergency First Aid & Safety",
    content: "Check, Call, Care; home, road, water and disaster safety.",
    activity: "Emergency scenarios",
    icon: "alert",
  },
  {
    number: 12,
    title: "Becoming a Health Ambassador",
    content: "Listening, referral, limits of peer support, camp preparation.",
    activity: "Personal action plan and pledge",
    icon: "graduation",
  },
];

export const PRACTICALS: PracticalItem[] = [
  {
    number: 1,
    title: "Practical 1: Basic First Aid",
    skills:
      "Cuts, burns, nosebleed, fainting, sprain, and animal/snakebite response (keep the person and bitten limb still, go to hospital).",
    boundaryOrAssessmentLabel: "Assessment:",
    boundaryOrAssessment: "Manage two scenarios using Check, Call, Care.",
    icon: "clipboard-plus",
  },
  {
    number: 2,
    title: "Practical 2: CPR & Emergency Response",
    skills:
      "Scene safety, calling 999, manikin chest compressions, recovery position, AED awareness, and age-appropriate choking response (5 back blows alternating with 5 abdominal thrusts for adults/children over 1 without real thrusts on peers; chest thrusts for infants under 1).",
    boundaryOrAssessmentLabel: "Assessment:",
    boundaryOrAssessment: "Return demonstration on a manikin.",
    icon: "heart-pulse",
  },
  {
    number: 3,
    title: "Practical 3: Blood Pressure Measurement",
    skills:
      "Resting before measurement, cuff sizing, arm positioning, using a digital monitor, and recording readings.",
    boundaryOrAssessmentLabel: "Safety & Assessment:",
    boundaryOrAssessment:
      "Participants do not interpret readings or advise (doctors review them); take and record one reading correctly.",
    icon: "stethoscope",
  },
  {
    number: 4,
    title: "Practical 4: Blood Glucose Screening Awareness",
    skills:
      "Why screening matters, fasting vs. random tests, glucometer basics, hygiene, and safe sharps disposal.",
    boundaryOrAssessmentLabel: "Safety & Assessment:",
    boundaryOrAssessment:
      "Observation only — only doctors or authorized staff prick fingers or handle blood; explain steps and when to see a doctor.",
    icon: "droplet",
  },
];

export const CAMP_POINTS: { label: string; text: string }[] = [
  {
    label: "Allowed roles:",
    text: "Registering visitors, guiding queues, distributing leaflets, demonstrating handwashing, and recording approved information under supervision.",
  },
  {
    label: "Restricted actions:",
    text: "No diagnosing, prescribing or advising on treatment, or handling blood, needles, or sharps.",
  },
  {
    label: "Safeguards:",
    text: "Strict patient privacy, written parent/guardian consent, and named AFF supervision.",
  },
];

export const CERTIFICATION_REQUIREMENTS: CertificationRequirement[] = [
  { label: "Online classes", standard: "Attend at least 10 of 12 and complete homework" },
  { label: "Practical trainings", standard: "Attend all 4 and pass each skill check" },
  { label: "Medical camp", standard: "Attend and volunteer at least once" },
  { label: "Final quiz", standard: "Score at least 60%" },
];

export const SAFEGUARDING_SUMMARY: string[] = [
  "Parent/guardian consent plus student assent before enrolment.",
  "No unconsented recording of online classes.",
  "No private one-to-one adult-participant online contact.",
  "Female focal person for abuse, self-harm, or child-marriage concerns.",
];

export const PUBLIC_HELPLINES: HelplineItem[] = [
  { number: "999", label: "Emergency" },
  { number: "109", label: "Women & Children" },
  { number: "1098", label: "Child Helpline" },
];
