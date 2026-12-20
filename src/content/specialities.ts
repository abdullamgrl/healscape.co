export type SpecialityId =
  | "cancer-care"
  | "heart"
  | "orthopaedics"
  | "neuro"
  | "kidney-liver-digestive"
  | "womens-health"
  | "wellness-ayurveda";

export type Speciality = {
  /** Also the anchor on /specialities, e.g. /specialities#heart */
  id: SpecialityId;
  /** "wellness" areas (Ayurveda) are highlighted in amber and complement medical care. */
  kind: "medical" | "wellness";
  name: string;
  covers: string;
  description: string;
  coordinated: string[];
  reports: string[];
  /** Specialist ids from specialists.ts shown in this block. */
  specialistIds?: string[];
};

export const specialities: Speciality[] = [
  {
    id: "cancer-care",
    kind: "medical",
    name: "Cancer Care",
    covers: "Medical, surgical & radiation oncology",
    description:
      "Second opinions and treatment planning for adult cancers, coordinated with oncology teams at accredited hospitals in Kerala.",
    coordinated: [
      "Second opinion on diagnosis and staging",
      "Chemotherapy, targeted therapy and immunotherapy",
      "Cancer surgery",
      "Radiation therapy",
      "PET-CT and other specialised diagnostics",
    ],
    reports: [
      "Biopsy and histopathology report (with IHC results if done)",
      "Latest CT, MRI or PET-CT scans, with image files",
      "Summary of treatment received so far",
      "Recent blood test results",
    ],
    specialistIds: ["prem-ravi-varma"],
  },
  {
    id: "heart",
    kind: "medical",
    name: "Heart & Vascular",
    covers: "Cardiology, cardiac surgery & interventions",
    description:
      "Assessment and treatment planning for heart and blood-vessel conditions, from diagnostic tests to complex cardiac surgery.",
    coordinated: [
      "Angiography and angioplasty",
      "Bypass surgery (CABG)",
      "Heart valve repair and replacement",
      "Heart rhythm evaluation",
      "Comprehensive cardiac check-ups",
    ],
    reports: [
      "ECG and echocardiogram reports",
      "Angiogram report, with the CD if available",
      "Stress test (TMT) results",
      "List of current medications",
    ],
  },
  {
    id: "orthopaedics",
    kind: "medical",
    name: "Bone, Joint & Spine",
    covers: "Orthopaedics, joint replacement & spine",
    description:
      "Planning for joint, bone and spine problems, including replacement surgery and recovery support during your stay.",
    coordinated: [
      "Knee and hip replacement",
      "Spine surgery for disc and nerve problems",
      "Arthroscopy and ligament repair",
      "Fracture care and revision surgery",
    ],
    reports: [
      "X-rays and MRI scans, with image files",
      "Orthopaedic consultation notes",
      "Details of any previous surgery or implants",
    ],
  },
  {
    id: "neuro",
    kind: "medical",
    name: "Brain & Nervous System",
    covers: "Neurology & neurosurgery",
    description:
      "Specialist review for conditions of the brain, spine and nerves, from diagnosis through to surgery and rehabilitation.",
    coordinated: [
      "Brain and spinal tumours",
      "Stroke assessment and rehabilitation",
      "Epilepsy evaluation",
      "Movement disorders such as Parkinson's disease",
    ],
    reports: [
      "MRI or CT of the brain or spine, with image files",
      "EEG or nerve conduction study reports",
      "Neurologist's consultation notes",
    ],
  },
  {
    id: "kidney-liver-digestive",
    kind: "medical",
    name: "Kidney, Liver & Digestive",
    covers: "Nephrology, urology & gastroenterology",
    description:
      "Care planning for kidney, urinary, liver and digestive conditions, including procedures and dialysis arrangements during your visit.",
    coordinated: [
      "Endoscopy and colonoscopy",
      "Liver disease evaluation",
      "Kidney stone treatment",
      "Prostate and urinary conditions",
      "Dialysis arrangements during your stay",
    ],
    reports: [
      "Blood tests, including kidney and liver function",
      "Ultrasound or CT reports",
      "Previous endoscopy or procedure reports",
    ],
  },
  {
    id: "womens-health",
    kind: "medical",
    name: "Women's Health & Fertility",
    covers: "Gynaecology, fertility & IVF",
    description:
      "Gynaecology and fertility care planning. Eligibility for some fertility treatments depends on Indian regulations, and we'll confirm what applies to you.",
    coordinated: [
      "Fertility evaluation and IVF",
      "Laparoscopic gynaecological surgery",
      "Fibroids and endometriosis",
      "Gynaecological check-ups",
    ],
    reports: [
      "Hormone test results",
      "Pelvic ultrasound reports",
      "Details of any previous fertility treatment",
    ],
  },
  {
    id: "wellness-ayurveda",
    kind: "wellness",
    name: "Wellness & Ayurveda",
    covers: "Ayurveda, Panchakarma & rejuvenation",
    description:
      "Kerala is known worldwide as the home of Ayurveda. We coordinate traditional Ayurveda and wellness programmes at centres run by qualified Ayurveda doctors, including centres classified by Kerala Tourism. Ayurveda complements medical care; it does not replace treatment for serious conditions. International guests can travel on India's e-Ayush visa.",
    coordinated: [
      "Panchakarma programmes",
      "Rejuvenation and stress-relief programmes",
      "Ayurvedic care for joint, back and lifestyle concerns",
      "Yoga and wellness retreats",
      "Recovery stays after hospital treatment, with your doctor's approval",
    ],
    reports: [
      "Recent health check-up or blood test results",
      "Any diagnosis from your doctor",
      "List of current medications",
    ],
  },
];

export const medicalSpecialities = specialities.filter((s) => s.kind === "medical");

export const specialityNames = specialities.map((s) => s.name);
