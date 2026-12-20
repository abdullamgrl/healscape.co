/*
 * All English text on the public website. ar.ts has the same shape (TypeScript checks it).
 * Placeholders such as {name} are filled in with fmt() from ./index.
 * Privacy Policy and Terms are not here: they stay English-only until their legal review.
 */
export const en = {
  meta: {
    defaultTitle: "HealScape — Medical Navigation & Coordination in Kerala, India",
    titleTemplate: "%s — HealScape",
    description:
      "HealScape helps international patients plan treatment and Ayurveda wellness in Kerala, India: specialist review, video consultation and one complete package covering hospital, medical visa, travel and accommodation.",
    ogTitle: "HealScape — Right Care. Clear Plan. Before You Travel.",
    ogDescription:
      "Medical navigation and coordination for international patients in Kerala, India. Share your reports, review specialist options and get a preliminary cost estimate.",
    ogImageAlt:
      "HealScape: Right Care. Clear Plan. Before You Travel. Medical navigation and coordination in Kerala, India.",
  },

  site: {
    base: "Kerala, India",
    location: "Kochi, Kerala, India",
    reviewTime: "48–72 hours",
  },

  common: {
    startEnquiry: "Start Your Enquiry",
    chatOnWhatsApp: "Chat on WhatsApp",
    askOnWhatsApp: "Ask on WhatsApp",
    opensWhatsApp: " (opens WhatsApp)",
    whatsApp: "WhatsApp",
    home: "Home",
    breadcrumb: "Breadcrumb",
    homeLink: "HealScape home",
    skipToContent: "Skip to content",
  },

  whatsappMessages: {
    general: "Hello HealScape, I'd like to enquire about treatment in Kerala.",
    consultation: "Hello HealScape, I'd like to request a video consultation in my language.",
    journey: "Hello HealScape, I'd like to start my patient journey.",
    specialist: "Hello HealScape, I'd like help finding the right specialist.",
    partner: "Hello HealScape, I'm contacting you about a hospital or specialist partnership.",
    speciality: "Hello HealScape, I'd like to enquire about {name} in Kerala.",
  },

  nav: {
    patientJourney: "Patient Journey",
    specialists: "Specialists",
    whyKerala: "Why Kerala",
    fees: "Fees",
    faq: "FAQ",
    contact: "Contact",
    specialities: "Specialities",
    feesLong: "Fees & Transparency",
    partners: "For Hospitals & Doctors",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
  },

  header: {
    primaryNav: "Primary",
    specialities: "Specialities",
    viewAllSpecialities: "View all specialities",
    coordinatedWith: "Coordinated with accredited hospitals in Kerala",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    /** Shown on the link to the other language. */
    switchLanguage: "العربية",
    switchLanguageLabel: "اقرأ هذه الصفحة بالعربية",
    /** Offered to visitors whose browser is set to Arabic; written in Arabic on purpose. */
    suggest: {
      text: "هذه الصفحة متوفرة باللغة العربية.",
      action: "اقرأها بالعربية",
      dismiss: "لا، شكرًا",
    },
  },

  footer: {
    navLabel: "Footer",
    blurb: "Medical navigation and coordination for international patients seeking care in {base}.",
    basedIn: "Based in:",
    email: "Email:",
    whatsApp: "WhatsApp:",
    notForEmergencies: "Not for emergencies.",
    emergencyText: "If you need urgent medical help, contact your local emergency services.",
    disclaimer:
      "HealScape provides medical navigation and coordination services, not medical diagnosis or treatment. All clinical decisions are made by qualified healthcare professionals. Treatment availability and outcomes depend on individual medical assessment and the treating provider.",
    rights: "HealScape. All rights reserved.",
    englishOnly: "",
  },

  floatingWhatsApp: "Chat with HealScape on WhatsApp",

  specialities: {
    "cancer-care": {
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
    },
    heart: {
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
    orthopaedics: {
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
    neuro: {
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
    "kidney-liver-digestive": {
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
    "womens-health": {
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
    "wellness-ayurveda": {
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
  },

  specialists: {
    "prem-ravi-varma": {
      name: "Dr. P. K. Prem Ravi Varma",
      eyebrow: "Our consulting oncologist",
      role: "First opinions & online consultations — oncology & complex care",
      summary: "Our consulting medical oncologist, available for first opinions and online consultations.",
      credentials: [
        "Senior Medical Oncologist, Cochin Cancer Research Centre",
        "MBBS (Calicut); Clinical Oncology, Royal Cancer Hospital, London",
        "Master's in Acute & Molecular Oncology (Liverpool & Madrid)",
        "30+ years' clinical experience • Member, ESMO & ASCO",
      ],
      photoAlt: "Portrait of Dr. P. K. Prem Ravi Varma",
    },
  },

  specialistCard: {
    requestConsultation: "Request a pre-travel consultation",
    viewProfile: "View profile",
  },

  journey: {
    phases: {
      "phase-1": { label: "Phase 1", title: "Share your case", summary: "Before you decide anything", stepRange: "Steps 01–03" },
      "phase-2": { label: "Phase 2", title: "Get a clear plan", summary: "Options and costs, explained", stepRange: "Steps 04–06" },
      "phase-3": {
        label: "Phase 3",
        title: "Travel & treatment",
        summary: "Only if you choose to go ahead",
        stepRange: "Steps 07–09",
      },
    },
    steps: {
      "01": {
        title: "Send your enquiry",
        chip: "",
        text: "Fill in the enquiry form, email us or send a WhatsApp message. Tell us about the condition, what you're looking for and your preferred language.",
        you: "Share your contact details, a short summary of your situation and your preferred language.",
        us: "Reply, explain how we work and tell you exactly which reports we need.",
      },
      "02": {
        title: "Send your medical reports",
        chip: "",
        text: "Send what you have: doctor's summaries, lab results, biopsy reports, ECGs and imaging reports, plus CD/DICOM scan files where available.",
        you: "Send reports by WhatsApp or email.",
        us: "Confirm what we've received and let you know if anything important is missing.",
      },
      "03": {
        title: "Specialist review",
        chip: "Usually {reviewTime}",
        text: "Once your records are complete, we match your case to the right specialist in Kerala, who reviews your reports.",
        you: "Wait for the review, and answer any follow-up questions.",
        us: "Coordinate the review and keep you updated.",
      },
      "04": {
        title: "Video consultation in your language",
        chip: "Live translation • fee shared first",
        text: "Speak with the specialist by video call, with live speech translation: you talk in your language and hear the doctor in it too. Any fee is shared with you before you book.",
        you: "Choose whether you want a consultation, join from your phone or computer, and ask your questions.",
        us: "Book the time, join the call to help it go smoothly, and send you a written summary afterwards.",
      },
      "05": {
        title: "Treatment plan & package quote",
        chip: "",
        text: "You receive the suggested treatment, hospital options, expected length of stay and one package quote: the hospital's preliminary estimate plus visa, travel and accommodation.",
        you: "Review the plan, ideally with your own doctor at home.",
        us: "Explain the plan in plain language and answer your questions.",
      },
      "06": {
        title: "Your decision",
        chip: "No obligation",
        text: "Take the time you need. Compare options, ask questions, or stop here. You only travel if and when you decide to.",
        you: "Decide whether to go ahead, and when.",
        us: "Put no pressure on you, and help you plan dates if you go ahead.",
      },
      "07": {
        title: "Visa, travel & accommodation",
        chip: "All in your package",
        text: "We handle the arrangements: medical visa assistance for you and your attendants, flights, airport pickup and accommodation near your hospital. Visa decisions are made by the Indian authorities.",
        you: "Share your passport details and pack your reports.",
        us: "Prepare your visa application, book flights, confirm admission, and arrange transfers and stay.",
      },
      "08": {
        title: "Treatment in Kerala",
        chip: "",
        text: "The treating hospital examines you in person and confirms the final treatment plan and cost. Our coordinator supports you and your family throughout your stay.",
        you: "Attend your appointments and focus on getting better.",
        us: "Manage your package on the ground, help with communication and keep your family informed.",
      },
      "09": {
        title: "Going home & follow-up",
        chip: "",
        text: "Before you leave, we make sure you have your discharge summary and reports, and that follow-up arrangements with your treating team are clear.",
        you: "Travel home with your records and follow your doctor's advice.",
        us: "Help connect you with your treating team for follow-up questions.",
      },
    },
    howItWorks: {
      send: { title: "Send Your Enquiry", text: "Use our form, email or WhatsApp" },
      video: { title: "Review & Consultation", text: "Specialist review, then a video consultation in your language" },
      plan: { title: "Plan & Package Quote", text: "Treatment options, hospital estimate, visa, travel & stay" },
      plane: { title: "Visa, Travel & Stay", text: "Visa, flights, transfers & accommodation, handled for you" },
    },
    prepare: {
      passport: {
        title: "Valid passport",
        text: "Check your passport's expiry date early. We'll need passport details for you and anyone travelling with you to prepare visa applications.",
      },
      reports: {
        title: "Recent medical reports",
        text: "Doctor's summaries, lab results and biopsy reports. Recent reports help the specialist give a more accurate opinion.",
      },
      scan: {
        title: "Scans & imaging files",
        text: "MRI, CT and PET scans on CD or as DICOM files, not just the written report, where available.",
      },
      pill: {
        title: "Current medications",
        text: "A list of every medicine you take, with doses. Bring enough supply for your whole stay.",
      },
      history: {
        title: "Treatment history",
        text: "Any past surgeries, treatments and allergies, with dates if you have them.",
      },
      companion: {
        title: "A companion",
        text: "We recommend travelling with a family member or friend. Their visa, travel and stay can be included in your package.",
      },
    },
  },

  faqGroups: {
    about: "About HealScape",
    reports: "Reports & review",
    consultations: "Consultations & language",
    fees: "Fees & costs",
    travel: "Travel, family & privacy",
  },

  /** `links` are the labels of each FAQ's links, in the order set in content/faqs.ts. */
  faqs: {
    "what-is-healscape": {
      question: "What is HealScape, and does it diagnose or treat directly?",
      answer:
        "HealScape is an international patient care and medical navigation service based in Kerala, India. We do not diagnose or treat. All clinical evaluations, diagnoses and treatments are carried out by qualified healthcare professionals and accredited hospitals.",
      links: [] as string[],
    },
    "how-to-start": {
      question: "How do I start, and do I have to travel?",
      answer:
        "Message us on WhatsApp ({phone}), email {email} or use the enquiry form. We'll reply with next steps and tell you which reports to send. After a specialist review, you can have a video consultation in your language and receive a preliminary cost estimate. There is no obligation to travel.",
      links: ["Start your enquiry"],
    },
    emergencies: {
      question: "Can HealScape help in a medical emergency?",
      answer:
        "No. HealScape is not an emergency service. If you need urgent medical help, contact your local emergency services or go to the nearest hospital.",
      links: [] as string[],
    },
    "not-listed": {
      question: "My condition isn't listed. Can you still help?",
      answer:
        "Ask us anyway. Our speciality pages show examples, not every condition. We'll tell you honestly whether we can coordinate care for your case. Organ transplants are not currently offered.",
      links: ["See specialities"],
    },
    ayurveda: {
      question: "Do you coordinate Ayurveda and wellness programmes?",
      answer:
        "Yes. Kerala is known worldwide as the home of Ayurveda. We coordinate Panchakarma, rejuvenation, yoga and wellness programmes at centres run by qualified Ayurveda doctors, including centres classified by Kerala Tourism, and recovery stays after hospital treatment with your doctor's approval. Ayurveda complements medical care; it does not replace treatment for serious conditions. International guests can travel on India's e-Ayush visa.",
      links: ["Wellness & Ayurveda"],
    },
    "which-records": {
      question: "What medical records should I share, and how long does a review take?",
      answer:
        "Doctor summaries, lab results, biopsy reports, ECGs and imaging reports, plus CD/DICOM files where available. Once we have complete records, an initial review and proposal usually takes {reviewTime}, depending on case complexity and specialist availability.",
      links: ["What to prepare"],
    },
    "which-hospital": {
      question: "Which doctor and hospital will I be matched with?",
      answer:
        "We match your case to suitable specialists at JCI- and NABH-accredited hospitals in Kerala. The doctor and hospital are always confirmed with you before anything is booked.",
      links: [] as string[],
    },
    "own-language": {
      question: "Can I speak to the doctor in my own language?",
      answer:
        "Yes. Video consultations take place by video call with live speech translation, so you can speak in your language and hear the doctor translated, and the doctor hears you in English. A HealScape coordinator joins every call, and we send you a written summary of the key points afterwards. Automatic translation can make mistakes, so for important decisions such as consent to treatment we recommend a professional interpreter and can help arrange one. We always tell you before translation is used.",
      links: [] as string[],
    },
    software: {
      question: "Do I need special software for the video call?",
      answer:
        "No. You join from your phone or computer using the link we send you. Consultations are scheduled by HealScape after your reports are reviewed, so the specialist is prepared for your call.",
      links: [] as string[],
    },
    "fees-guaranteed": {
      question: "Are online consultations free, and are cost estimates guaranteed?",
      answer:
        "Online specialist consultations depend on availability and carry a fee, which we share before you book. Our coordination fees are explained in advance. Cost estimates are preliminary; the treating hospital confirms the final cost after an in-person examination.",
      links: ["Fees & transparency"],
    },
    package: {
      question: "What does the HealScape package include?",
      answer:
        "One package covers specialist review and video consultation, hospital and treatment coordination, medical visa assistance for you and your attendants, flights and airport transfers, accommodation near your hospital for you and your family, and a coordinator throughout your stay. Ayurveda recovery programmes can be added. Your package quote includes the treating hospital's preliminary estimate, and the hospital confirms final treatment costs after examining you. Visa decisions are made by the Indian authorities.",
      links: ["Fees & transparency"],
    },
    "travel-support": {
      question: "What travel, family and data-privacy support is available?",
      answer:
        "We arrange admission, medical visa assistance, flights, airport transfers and accommodation for you and your family as part of one package, with a dedicated coordinator to support you and your family throughout your visit. Your medical records are kept confidential and shared only with the specialists and hospitals involved in your case, with your consent.",
      links: ["Privacy Policy"],
    },
    "fertility-eligibility": {
      question: "Are all fertility treatments available to international patients?",
      answer:
        "Not all. Some fertility treatments are restricted for foreign nationals under Indian regulations, so we confirm eligibility case by case before you make any plans.",
      links: [] as string[],
    },
    companion: {
      question: "Can a family member travel with me?",
      answer:
        "Yes, and we recommend it. Their visa, travel and accommodation close to your hospital can be included in your package.",
      links: [] as string[],
    },
  },

  fees: {
    policies: [
      { area: "Coordination fees", how: "Explained to you in advance, before you commit to anything." },
      { area: "Consultation fees", how: "Shared with you before you book a video consultation." },
      {
        area: "Package quote",
        how: "One quote for visa assistance, flights, transfers, accommodation and coordination, alongside the hospital's preliminary treatment estimate.",
      },
      {
        area: "Treatment costs",
        how: "Given as a preliminary estimate. The treating hospital confirms the final cost after examining you in person.",
      },
      {
        area: "Medical records",
        how: "Kept confidential and shared only with the specialists and hospitals involved in your case, with your consent.",
      },
      {
        area: "Translation",
        how: "You're told before AI translation is used. We recommend a human interpreter for consent and major decisions.",
      },
      { area: "Clinical decisions", how: "Made only by qualified specialists and hospitals, never by HealScape." },
      { area: "Visas", how: "We prepare and support your application. Visa decisions are made by the Indian authorities." },
      { area: "Emergencies", how: "Out of scope. Please contact your local emergency services." },
      { area: "Pressure to travel", how: "None. You can stop at any point before travel." },
    ],
    weDo: [
      "Review your enquiry and tell you which reports to send",
      "Match your case to a suitable specialist and accredited hospital",
      "Arrange video consultations with live translation",
      "Share the treatment plan and one package quote, including the hospital's preliminary estimate",
      "Arrange your medical visa assistance, flights, transfers and accommodation as one package",
      "Support you and your family during treatment and at discharge",
    ],
    weDoNot: [
      "Diagnose any condition",
      "Prescribe or change medicines",
      "Make treatment decisions for you",
      "Guarantee outcomes or final costs",
      "Handle medical emergencies",
      "Pressure anyone to travel",
    ],
  },

  enquiry: {
    /** Same order as enquiryTopics in content/enquiry.ts (those English values are what gets saved). */
    topics: [
      "Treatment planning",
      "Request a video consultation",
      "Pre-travel consultation with Dr. Varma",
      "Hospital & specialist options",
      "Complete package quote",
      "Travel, visa & stay support",
      "Something else",
    ],
    section: {
      title: "Start your enquiry",
      intro:
        "Tell us a little about your concerns and your preferred language. We'll reply with next steps and let you know which reports to send.",
      points: [
        "No obligation to travel",
        "Fees explained before you book anything",
        "Your records shared only with the doctors involved",
      ],
      email: "Email:",
      phone: "WhatsApp / Phone:",
    },
    form: {
      name: "Full name",
      country: "Country of residence",
      email: "Email address",
      phone: "Phone",
      optional: "(optional)",
      phonePlaceholder: "WhatsApp number, e.g. +968 9123 4567",
      topic: "I'm enquiring about",
      speciality: "Speciality",
      notSure: "Not sure yet",
      message: "Brief description",
      messagePlaceholder: "e.g. Diagnosis so far, treatment you're considering, preferred travel dates",
      consentBefore:
        "I agree that HealScape may use these details, and any medical reports I send, to coordinate my enquiry, as described in the",
      consentLink: "Privacy Policy",
      consentAfter: ".",
      send: "Send enquiry",
      sending: "Sending…",
      footer: "We'll email you a confirmation. You can reply to it with your medical reports.",
      emergency: "Not for emergencies: please contact your local emergency services.",
      missingPrefix: "Please add ",
      missingName: "your name",
      missingCountry: "your country",
      missingEmail: "your email address",
      listJoin: ", ",
      missingSuffix: ".",
      badEmail: "Please check your email address.",
      needConsent: "Please tick the consent box to continue.",
      failed: "We couldn't send your enquiry just now.",
      retry: "Please try again, or email us at {email}.",
      thanksTitle: "Thank you, {name}. We've received your enquiry.",
      thanksSentTo: "We've sent a confirmation to",
      thanksReply: "A coordinator will reply with next steps, usually within {reviewTime}.",
      thanksReports:
        "If you have medical reports, you can reply to that email and attach them. Can't see it? Please check your spam folder.",
      sendAnother: "Send another enquiry",
    },
  },

  pages: {
    home: {
      badge: "Kerala, India • Medical Navigation & Coordination",
      titleLines: ["Right Care.", "Clear Plan.", "Before You Travel."],
      lede: "Share your reports, review specialist options and receive a preliminary cost estimate before you decide. Then we take care of everything else: medical visa, travel and accommodation, in one complete package.",
      heroNote: "Video consultations in your language • Initial review usually within {reviewTime}",
      howItWorks: "How It Works",
      /** Heading over the river of steps; the second part is set in italics. */
      journeyTitle: ["Your journey, as calm as ", "the backwaters"],
      trustLabel: "Why patients choose HealScape",
      trust: [
        "JCI & NABH accredited hospitals",
        "Video consultations in your language",
        "One package: treatment, visa, stay",
        "No obligation to travel",
      ],
      fullJourney: "See the full 9-step patient journey",
      consultBadge: "Live translation",
      consultTitle: "Talk to the doctor in your own language",
      consultText:
        "Your video consultation is a video call with live speech translation. You speak in your language, the doctor speaks in English, and each of you hears the other translated in near real time.",
      consultPoints: [
        "After your reports are reviewed, we schedule the call with the specialist and send you the link.",
        "Join from your phone or computer. No special software needed.",
        "A HealScape coordinator joins every call to help the conversation go smoothly.",
        "You receive a written summary of the key points afterwards, to check and keep.",
      ],
      requestConsultation: "Request a video consultation",
      consultNote:
        "Translation is automatic and can make mistakes. For important decisions, such as consent to treatment, we recommend a professional interpreter and can help arrange one.",
      demoLive: "Live translation on",
      demoVideo: "Video consultation",
      demoPatient: "Patient · speaking Arabic",
      demoDoctorHears: "Doctor hears: “I feel chest pain when I climb stairs.”",
      demoDoctor: "Doctor · speaking English",
      demoDoctorSays: "“How long have you had this pain?”",
      demoExample: "Example conversation",
      specTitle: "Specialities and wellness we coordinate",
      specText: "Six major medical specialities, plus Kerala’s world-renowned Ayurveda and wellness.",
      viewAllSpecialities: "View all specialities",
      helpTitle: "How we help",
      hospitalTitle: "Hospital & Specialist Coordination",
      hospitalText:
        "We match your case to suitable JCI- and NABH-accredited hospitals and specialists in Kerala, and arrange multidisciplinary opinions where needed.",
      hospitalLink: "Ask about hospital options",
      travelTitle: "Visa, Travel & Accommodation",
      travelText:
        "Part of one complete package: medical visa assistance, flights, airport transfers and accommodation near your hospital, for you and your family.",
      travelLink: "See what's included",
      faqTitle: "Frequently Asked Questions",
      allQuestions: "All questions",
    },
    package: {
      badge: "One complete package",
      title: "Treatment, visa, travel and stay, all arranged by one team",
      text: "You get one plan, one package quote and one coordinator, from your first message until you’re back home.",
      cta: "Get your package quote",
      items: [
        {
          title: "Specialist review & consultation",
          text: "Your reports reviewed by a specialist, and a video consultation in your language.",
        },
        { title: "Hospital & treatment coordination", text: "Hospital choice, admission and appointments arranged for you." },
        {
          title: "Medical visa assistance",
          text: "Help with your e-Medical or e-Ayush visa application, for you and your attendants.",
        },
        { title: "Flights & airport transfers", text: "Flight bookings, plus pickup and drop at Kochi airport." },
        {
          title: "Accommodation",
          text: "Hotels, serviced apartments or recovery stays near your hospital, for you and your family.",
        },
        { title: "On-ground support", text: "A coordinator throughout your stay, plus optional Ayurveda recovery programmes." },
      ],
      note: "Package quotes include the treating hospital’s preliminary estimate; the hospital confirms final treatment costs after examining you. Visa decisions are made by the Indian authorities.",
    },
    keralaSection: {
      title: "Why Kerala",
      /** The second part is set in italics. */
      careTitle: ["Where modern medicine meets Kerala’s ", "healing traditions"],
      bannerAlt:
        "Illustration: a hospital’s heartbeat line flows into a river and ends in a brass uruli of floating flowers.",
      more: "More about Kerala",
      ayurvedaTitle: "The home of Ayurveda",
      ayurvedaText:
        "Kerala is known worldwide for authentic Ayurveda and wellness, with healing traditions passed down for centuries and Ayurveda centres classified by Kerala Tourism.",
      ayurvedaLink: "Explore Wellness & Ayurveda",
      cards: [
        { title: "Accredited hospitals", text: "JCI- and NABH-accredited hospitals with experienced specialists." },
        { title: "Skilled nursing", text: "A deep, highly trained nursing workforce known around the world." },
        {
          title: "Calm recovery, easy access",
          text: "Coastal and backwater surroundings for recovery, and direct flights from the Gulf.",
        },
      ],
    },
    specialities: {
      metaTitle: "Specialities",
      metaDescription:
        "HealScape coordinates care in Kerala, India for cancer, heart, orthopaedic and spine, neurological, kidney, liver and digestive, and women's health and fertility conditions, plus Ayurveda and wellness programmes.",
      crumb: "Specialities",
      badge: "Specialities",
      title: "Specialist care in Kerala, planned before you travel.",
      intro:
        "We coordinate specialist reviews, treatment plans and travel for the areas below, plus Kerala’s world-renowned Ayurveda and wellness programmes. Choose a speciality to see what we commonly help with and which reports to send.",
      note: "We match each case to specialists at accredited hospitals in Kerala, and confirm the doctor and hospital with you before anything is booked. Don't see your condition? Ask us anyway.",
      coordinated: "Commonly coordinated",
      reports: "Reports that help us",
      enquireAbout: "Enquire about {name}",
      footnote:
        "Lists show examples, not every condition or procedure. Suitability for any treatment is decided by the treating specialist after reviewing your case. Organ transplants are not currently offered.",
      ctaTitle: "Not sure which speciality you need?",
      ctaText: "Send us your reports and we'll work out the right specialist for your case, with no obligation to travel.",
    },
    journey: {
      metaTitle: "Patient Journey",
      metaDescription:
        "What happens when you contact HealScape: 9 clear steps in 3 phases, from your first message to follow-up at home. Plan and estimate before you decide to travel.",
      crumb: "Patient Journey",
      badge: "Your Patient Journey",
      title: "From your first message to follow-up at home.",
      intro:
        "Here's exactly what happens when you contact HealScape: what you do, what we do, and when. The first two phases happen from home, so you have a clear plan and a package quote before deciding to travel. If you go ahead, we arrange your visa, travel and accommodation.",
      stats: [
        ["9", "clear steps"],
        ["3", "phases"],
        ["1", "coordinator for your case"],
      ],
      stopTitle: "You can stop at any point before travel.",
      stopText: "Phases 1 and 2 happen from home, and there's no obligation to continue.",
      stepLabel: "Step {number}: ",
      you: "You",
      us: "HealScape",
      prepareTitle: "What to prepare",
      prepareText:
        "Having these ready speeds up your review and makes travel smoother. Don't worry if something's missing; we'll tell you what matters for your case.",
      ctaTitle: "Ready to start with step 01?",
      ctaText: "Send us a message and your reports. We'll take it from there, with no obligation to travel.",
    },
    specialists: {
      metaTitle: "Our Specialists",
      metaDescription:
        "The consulting specialists HealScape works with for first opinions and online consultations, including our consulting medical oncologist.",
      crumb: "Specialists",
      badge: "Our Specialists",
      title: "Specialists who review your case.",
      intro:
        "Your reports are reviewed by qualified specialists in Kerala. We only name a specialist here once they have agreed to work with HealScape.",
      noteTitle: "More specialists are joining.",
      noteText:
        "We are finalising agreements with leading specialists across all six of our specialities. For other specialities today, we match your case to specialists at accredited hospitals in Kerala and confirm the doctor with you before anything is booked.",
      ctaTitle: "Want a specialist's opinion?",
      ctaText: "Send us your reports and we'll arrange a review by the right specialist, with no obligation to travel.",
    },
    whyKerala: {
      metaTitle: "Why Kerala",
      metaDescription:
        "Why international patients choose Kerala, India: the home of Ayurveda, JCI- and NABH-accredited hospitals, a highly trained nursing workforce, a calm setting for recovery and direct flights from the Gulf.",
      crumb: "Why Kerala",
      badge: "Why Kerala",
      title: "Accredited care, in a calm place to recover.",
      intro:
        "Kerala combines internationally accredited hospitals, centuries of Ayurveda tradition and a peaceful setting for recovery. That suits patients who need weeks rather than days of care, and the families who travel with them.",
      ayurvedaTitle: "The home of Ayurveda",
      ayurvedaText:
        "Kerala is known worldwide for authentic Ayurveda and wellness, with healing traditions passed down for centuries and Ayurveda centres classified by Kerala Tourism. We coordinate Panchakarma, rejuvenation and wellness programmes at centres run by qualified Ayurveda doctors, and recovery stays after hospital treatment with your doctor's approval. Ayurveda complements medical care; it does not replace treatment for serious conditions.",
      ayurvedaLink: "Explore Wellness & Ayurveda",
      reasons: [
        {
          title: "Accredited hospitals",
          text: "HealScape works with JCI- and NABH-accredited hospitals, so your care follows recognised international and national quality standards.",
        },
        {
          title: "Nursing depth",
          text: "Kerala is known for its large, highly trained nursing workforce, which matters most when treatment and recovery take weeks rather than days.",
        },
        {
          title: "A calm place to recover",
          text: "Coastal and backwater surroundings offer a quieter stay for patients and families than a busy metropolitan city.",
        },
        {
          title: "Easy to reach",
          text: "Cochin International Airport connects Kerala directly to the Gulf and the wider world, with short transfers to hospitals in and around Kochi.",
        },
      ],
      familyTitle: "Planned around you and your family",
      familyText:
        "Travelling for treatment is a big step. We plan the practical side so you can focus on getting better, and so the people with you are looked after too.",
      familyPoints: [
        "Medical visa assistance for you and your companion",
        "Flights booked as part of your package",
        "Admission dates confirmed before you fly",
        "Airport pickup and transfers in Kochi",
        "Accommodation or recovery stays close to your hospital",
        "A coordinator who supports you and your family throughout",
      ],
      ctaTitle: "Considering treatment in Kerala?",
      ctaText: "Get a specialist review, a clear plan and a package quote from home, before you decide to travel.",
    },
    fees: {
      metaTitle: "Fees & Transparency",
      metaDescription:
        "How HealScape handles fees, cost estimates, medical records and translation, and what we do and do not do. Every fee is explained before you commit.",
      crumb: "Fees & Transparency",
      badge: "Fees & Transparency",
      title: "Every fee explained before you commit.",
      intro:
        "You see every fee before you commit to anything, and your records go only to the doctors involved in your case. Here is how we handle fees, privacy and ethics.",
      tableTitle: "How we handle fees, records and decisions",
      colArea: "Area",
      colHow: "How HealScape handles it",
      tableNote: "The treating hospital confirms the final plan and cost after examining you in person.",
      scopeTitle: "What HealScape does, and does not do",
      scopeText:
        "HealScape coordinates care; doctors and hospitals provide it. Every clinical decision is made by qualified specialists and accredited hospitals.",
      does: "HealScape does",
      doesNot: "HealScape does not",
      ctaTitle: "Questions about fees?",
      ctaText: "Ask us anything before you commit. We'll explain the fees that apply to your case in advance.",
    },
    faq: {
      metaTitle: "Frequently Asked Questions",
      metaDescription:
        "Answers about HealScape: how coordination works, which reports to send, consultations in your language, fees, travel, family support and privacy.",
      crumb: "FAQ",
      badge: "FAQ",
      title: "Frequently asked questions.",
      intro:
        "Coordination, reports, consultations, fees, travel and privacy. Can't find your answer? Ask us on WhatsApp or by email.",
      topics: "FAQ topics",
      ctaTitle: "Still have a question?",
      ctaText: "Message us and a coordinator will reply with clear next steps.",
    },
    enquiry: {
      metaTitle: "Start Your Enquiry",
      metaDescription:
        "Tell HealScape about your case and preferred language. We'll reply with next steps and which reports to send, with no obligation to travel.",
      crumb: "Start Your Enquiry",
    },
    contact: {
      metaTitle: "Contact",
      metaDescription:
        "Contact HealScape, based in Kochi, Kerala, by WhatsApp, phone or email ({email}). Patients and partners: send a written enquiry first, then we arrange a call once the case is clear.",
      crumb: "Contact",
      badge: "Contact",
      title: "Talk to a HealScape coordinator.",
      intro: "Patients and partners reach us the same way: a written enquiry first, then a call once the case is clear.",
      whatsApp: "WhatsApp",
      whatsAppNote: "Fastest for messages and sending reports",
      email: "Email",
      emailNote: "Best for detailed enquiries and attachments",
      phone: "Phone",
      phoneNote: "Once your case is clear, we arrange a call",
      basedIn: "Based in",
    },
    partners: {
      metaTitle: "For Hospitals & Doctors",
      metaDescription:
        "Partner with HealScape: receive prepared international patients with organised case files, a clear plan, and travel and family logistics handled.",
      crumb: "For Hospitals & Doctors",
      badge: "For Hospitals & Doctors",
      title: "Prepared international patients, ready for your team.",
      intro:
        "HealScape brings hospitals and specialists international patients who arrive prepared: reports collected and organised, the case already discussed, and travel and family logistics handled.",
      emailSubject: "Partnership enquiry: hospital or specialist",
      emailUs: "Email us about partnering",
      receiveTitle: "What partners receive",
      receive: [
        "Complete, organised case files before any consultation",
        "Patients who arrive with a clear plan, visa and accommodation arranged",
        "A coordinator who handles communication, translation support and family needs",
        "Follow-up support for the patient after discharge",
      ],
      askTitle: "What we ask of partners",
      ask: [
        "A named specialist or team for case reviews, with typical response times",
        "Availability for scheduled video consultations",
        "Transparent cost estimates the patient can rely on",
        "Permission to name the partner hospital or specialist on our website",
      ],
      note: "HealScape coordinates care and never makes clinical decisions. Every diagnosis, treatment decision and final cost is confirmed by the treating specialist and hospital.",
      ctaTitle: "Interested in working with us?",
      ctaEmail: "Email {email}",
      ctaText: "We're formalising agreements with leading specialists and accredited hospitals across six specialities.",
    },
    notFound: {
      badge: "Page not found",
      title: "We couldn't find that page.",
      text: "The link may be old or mistyped. These pages might help:",
      home: "Go to the home page",
      specialities: "Specialities",
      enquiry: "Start your enquiry",
    },
  },
};

export type Messages = typeof en;
