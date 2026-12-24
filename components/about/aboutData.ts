export interface MissionGoal {
  id: string;
  label: string;
  icon: "stethoscope" | "lightbulb" | "bandage" | "handshake";
}

export interface ProgrammeMetric {
  id: string;
  label: string;
  detail?: string;
  icon: "calendar" | "users" | "doctor" | "kit" | "certificate";
}

export interface TimingSegment {
  minutes: string;
  label: string;
}

export interface CurriculumModule {
  number: number;
  title: string;
  icon: string;
}

export interface PracticalItem {
  code: string;
  title: string;
  summary: string;
  icon: "bandage" | "cpr" | "bp" | "glucose";
}

export interface HelplineItem {
  number: string;
  label: string;
}

export const MISSION_GOALS: MissionGoal[] = [
  { id: "science", label: "Explain body science & daily health", icon: "stethoscope" },
  { id: "myths", label: "Tell reliable health info from myths", icon: "lightbulb" },
  { id: "first-aid", label: "Perform basic first aid & call for help", icon: "bandage" },
  { id: "refer", label: "Support peers & refer to qualified care", icon: "handshake" },
];

export const PROGRAMME_METRICS: ProgrammeMetric[] = [
  { id: "duration", label: "16 weeks total", detail: "1 class/week, 45 mins", icon: "calendar" },
  { id: "batch", label: "Batch size 15 girls", icon: "users" },
  { id: "doctor", label: "Doctor-led", icon: "doctor" },
  { id: "camp", label: "Free Medical Camp Volunteering", icon: "kit" },
  { id: "certificate", label: "Health Ambassador Certificate", icon: "certificate" },
];

export const TIMING_SEGMENTS: TimingSegment[] = [
  { minutes: "5m", label: "Recap" },
  { minutes: "20m", label: "Doctor Lesson" },
  { minutes: "10m", label: "Group Activity" },
  { minutes: "7m", label: "Q&A" },
  { minutes: "3m", label: "Wrap-up" },
];

export const ONLINE_MODULES: CurriculumModule[] = [
  { number: 1, title: "Health Literacy & Ethics", icon: "📖" },
  { number: 2, title: "Growth, Puberty & Hormones", icon: "🌱" },
  { number: 3, title: "Metabolic Health & Cancer Awareness", icon: "🎗️" },
  { number: 4, title: "Digital Wellness & Body Image", icon: "💡" },
  { number: 5, title: "Menstrual Health", icon: "🩸" },
  { number: 6, title: "Nutrition & Micronutrients", icon: "🥗" },
  { number: 7, title: "Stress, Sleep & Resilience", icon: "😊" },
  { number: 8, title: "Relationships & Boundaries", icon: "🤝" },
  { number: 9, title: "Bones, Activity & Posture", icon: "🦴" },
  { number: 10, title: "Hygiene, Infections & Vaccines", icon: "🧼" },
  { number: 11, title: "Emergency First Aid", icon: "🧰" },
  { number: 12, title: "Becoming a Health Ambassador", icon: "🏅" },
];

export const PRACTICALS: PracticalItem[] = [
  {
    code: "P1",
    title: "Basic First Aid",
    summary: "Cuts, burns, snakebite response",
    icon: "bandage",
  },
  {
    code: "P2",
    title: "CPR & Emergency Response",
    summary: "999 call, chest compressions, recovery position",
    icon: "cpr",
  },
  {
    code: "P3",
    title: "Blood Pressure Measurement",
    summary: "Digital monitors, no self-diagnosis",
    icon: "bp",
  },
  {
    code: "P4",
    title: "Blood Glucose Screening Awareness",
    summary: "Observation only — no finger-pricking, sharps safety",
    icon: "glucose",
  },
];

export const CAMP_AND_CERTIFICATION_POINTS: string[] = [
  "Compulsory supervised volunteer shift at AFF free medical camp",
  "Non-clinical tasks only: registering visitors, guiding queues, handwashing demos",
  "Strict rule: Never diagnose, prescribe, or handle blood or needles",
  "Health Ambassador Certificate: requires 10/12 online attendance, 4/4 practicals, 1+ camp shift, and 60%+ on final quiz",
];

export const SAFEGUARDING_POINTS: string[] = [
  "Parent/guardian consent and student agreement required before enrolment",
  "Zero recorded classes without explicit written consent",
  "Dedicated female focal person assigned to every batch",
];

export const PUBLIC_HELPLINES: HelplineItem[] = [
  { number: "999", label: "Emergency" },
  { number: "109", label: "Women & Children" },
  { number: "1098", label: "Child Helpline" },
];

export const GYNAECOLOGIST_SUPPORT_POINTS: string[] = [
  "Free consultation during the course for enrolled students (with guardian consent)",
  "Free lifetime consultation for certified Health Ambassadors (AFF supported)",
  "Scheduling and terms follow AFF policy; advisory support only — not an emergency service (call 999 for urgent care)",
];
