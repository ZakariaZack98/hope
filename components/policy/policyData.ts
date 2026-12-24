export interface PolicyPillar {
  id: string;
  title: string;
  description: string;
  icon: "video-off" | "lock" | "users" | "shield-heart";
}

export interface HelplineItem {
  number: string;
  label: string;
}

export interface PracticalRule {
  title: string;
  rule: string;
}

export interface CampRules {
  allowed: string[];
  prohibited: string[];
  supervisionNote: string;
}

export interface PolicySections {
  heroBadges: string[];
  enrolmentTopPoints: { label: string; text: string }[];
  enrolmentBottomPoints: { label: string; text: string }[];
  roleScopePoints: { label: string; text: string }[];
  safeguardingPillars: PolicyPillar[];
  practicalRules: PracticalRule[];
  privacyAndConsultation: { label: string; text: string }[];
  preLaunchConfirmations: string[];
}

export const POLICY_SECTIONS: PolicySections = {
  heroBadges: [
    "Dual Consent Required",
    "Strict Non-Clinical Scope",
    "Child Protection Audited",
  ],
  enrolmentTopPoints: [
    {
      label: "Target:",
      text: "Adolescent girls in Classes 8–9 (direct family enrolment with AFF for the pilot; school partnerships are a later phase).",
    },
    {
      label: "Dual Consent:",
      text: "Written parent/guardian consent plus the student's own agreement/assent are required before enrolment.",
    },
  ],
  enrolmentBottomPoints: [
    {
      label: "Specific Consents:",
      text: "Separate written guardian consent for medical camp volunteering, travel/transport arrangements, under-18 gynaecologist consultations, peer blood-pressure practice, and any photography or recording.",
    },
    {
      label: "Make-up Policy:",
      text: "Missed requirements may be completed with a later batch under AFF supervision.",
    },
  ],
  roleScopePoints: [
    {
      label: "Non-Clinical Scope:",
      text: "Health Ambassadors are peer educators and volunteers who educate and refer; they never diagnose, prescribe, treat, or give medical advice.",
    },
    {
      label: "Certificate Status:",
      text: "Recognizes completion of educational and volunteering requirements — not a medical, clinical, or first-aid professional licence.",
    },
    {
      label: "Certification Standards:",
      text: "Attend ≥10/12 online classes + homework; complete all 4 offline practicals & pass each skill check; volunteer ≥1 shift at an AFF free medical camp; score ≥60% on the final quiz.",
    },
  ],
  safeguardingPillars: [
    {
      id: "recording",
      title: "No Unconsented Recording",
      description: "Online theory classes are never recorded without explicit consent.",
      icon: "video-off",
    },
    {
      id: "boundaries",
      title: "Online Boundaries",
      description: "Private 1-to-1 adult-participant contact is avoided/prohibited outside official AFF channels.",
      icon: "lock",
    },
    {
      id: "ratios",
      title: "Supervised Ratios",
      description: "Small practical groups under qualified trainers/doctors; named AFF camp supervisor assigned.",
      icon: "users",
    },
    {
      id: "focal",
      title: "Female Focal Person",
      description: "Handles abuse, self-harm, or child-marriage concerns under AFF policy and Bangladesh law.",
      icon: "shield-heart",
    },
  ],
  practicalRules: [
    {
      title: "Basic First Aid:",
      rule: "Age-appropriate limits; for animal or snakebites, keep the person and bitten limb still and go to hospital immediately.",
    },
    {
      title: "CPR & Emergency Response:",
      rule: "Manikin-based practice and emergency-call steps; choking drills use non-invasive rules (no real abdominal thrusts on peers).",
    },
    {
      title: "Blood Pressure Measurement:",
      rule: "Record digital readings under supervision; participants never interpret results or advise (doctors review readings).",
    },
    {
      title: "Blood Glucose Screening Awareness:",
      rule: "Observation only — only doctors or authorized health staff perform finger-pricks or handle blood, needles, or sharps.",
    },
  ],
  privacyAndConsultation: [
    {
      label: "Data Minimization:",
      text: "Collect only information necessary for enrolment, safeguarding, and supervision; no personal phone numbers or emails published on public pages.",
    },
    {
      label: "Confidentiality:",
      text: "Individual health data is shared only with consent, with the family/treating clinician, or to protect student safety; external reporting uses aggregate data only.",
    },
    {
      label: "Gynaecologist Consultations:",
      text: "Free during the course for enrolled students; free lifetime consultation for certified Ambassadors (subject to AFF confirmation of booking method, online/in-person format, visit limits, test/medicine exclusions, and ongoing service availability). Minors under 18 require parent/guardian consent; a parent, guardian, or female attendant may be present.",
    },
  ],
  preLaunchConfirmations: [
    "Course fee, sponsored-seat rules, registration/booking workflow, and batch calendar",
    "Language of instruction and student reading materials",
    "Practical session duration (90 minutes recommended, especially for CPR) and equipment/kit readiness",
    "Physician review and editorial corrections (Ch. 11 choking/snakebite updates, Ch. 12 menstrual reference to Ch. 3, numbering opening chapter as Ch. 1)",
    "Legal, BMDC, and insurance checks for minor safeguarding, online consultations, and camp liability",
  ],
};

export const HELPLINES: HelplineItem[] = [
  { number: "999", label: "Emergency Services" },
  { number: "109", label: "Violence Against Women & Children" },
  { number: "1098", label: "Child Helpline" },
];

export const CAMP_RULES: CampRules = {
  allowed: [
    "Registering visitors",
    "Guiding queues",
    "Distributing leaflets",
    "Handwashing demonstrations",
    "Supervised record support",
  ],
  prohibited: [
    "Clinical care or diagnosing",
    "Prescribing or advising on treatment",
    "Handling blood, needles, or sharps",
  ],
  supervisionNote:
    "Written parent/guardian consent and a named AFF supervisor are required for every camp shift.",
};
