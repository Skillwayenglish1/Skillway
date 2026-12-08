/** Skillway learning outcomes. English source content, shared across locales. */

export type OutcomeGroup = { title: string; items: string[] };

export const CAREER_OUTCOMES: OutcomeGroup[] = [
  {
    title: "Professional Introduction & Truck Basics",
    items: [
      "Introduce themselves and their company and identify different types of commercial vehicles.",
      "Identify and name key parts of the front of a truck, including the windshield, wipers, headlights, and grille.",
      "Use terminology related to the fifth wheel, kingpin, and trailer landing gear.",
      "Identify basic tools such as a hammer, wrench, screwdriver, and pliers for minor repairs.",
    ],
  },
  {
    title: "Inspection & Maintenance Communication",
    items: [
      "Use inspection phrases such as \u201cproperly mounted,\u201d \u201cno damage,\u201d and \u201cno leaks.\u201d",
      "Check and describe fluid levels, including oil and coolant, as well as the condition of engine belts and hoses.",
      "Check tire pressure, tread depth, and brake pad condition.",
      "Understand basic air brake terminology and communicate about compressors, air lines, and glad hands.",
    ],
  },
  {
    title: "Warehouse & Loading Communication",
    items: [
      "Complete the check-in process at a facility, including communicating with the security gate and shipping/receiving office.",
      "Communicate pickup and delivery information, including truck and pickup numbers.",
      "Use common commands and phrases for backing into a dock, sliding tandems, and setting wheel chocks.",
      "Understand the difference between a live load and drop-and-hook operation.",
      "Check a Bill of Lading, verify a seal number, and complete basic documentation.",
    ],
  },
  {
    title: "Communication With Dispatch",
    items: [
      "Use standard radio communication phrases such as \u201cCopy that,\u201d \u201c10-4,\u201d and \u201cHeading to.\u201d",
      "Report estimated time of arrival and shift status to a dispatcher.",
      "Clearly communicate traffic, accidents, delays, and reasons for late arrival.",
    ],
  },
  {
    title: "Road Signs & Road Conditions",
    items: [
      "Understand and communicate common road signs, including speed limits, low-clearance warnings, and truck restrictions.",
      "Describe construction zones, detours, and road closures.",
      "Communicate about difficult driving conditions such as heavy snow, strong winds, and black ice.",
    ],
  },
  {
    title: "Weights, Fuel & Parking",
    items: [
      "Understand weight terminology including gross weight, axle weight, and legal weight limits.",
      "Discuss ways to resolve an overweight load, including redistributing cargo or sliding tandems.",
      "Communicate at fuel stations about diesel, DEF, and fuel card information.",
      "Find overnight parking, use rest areas, and correctly communicate about emergency triangles.",
    ],
  },
  {
    title: "Hours of Service & Electronic Logs",
    items: [
      "Understand the basic concepts of the 11-hour driving limit, 14-hour duty period, and 10-hour off-duty period.",
      "Understand and use common electronic log statuses such as On-duty, Off-duty, and Sleeper Berth.",
    ],
  },
  {
    title: "DOT Inspections & Law Enforcement",
    items: [
      "Follow the appropriate communication process during a roadside inspection.",
      "Understand how to pull over safely, keep hands visible, and communicate with an officer.",
      "Present a CDL, medical card, registration, and insurance documents when required.",
      "Prepare for questions from an inspector about the route, cargo, and hours of service.",
      "Identify and communicate about required safety equipment, including fire extinguishers, first-aid kits, and spare fuses.",
    ],
  },
  {
    title: "Mechanical Problems & Roadside Assistance",
    items: [
      "Contact roadside assistance and clearly describe problems such as \u201cTruck won\u2019t start.\u201d",
      "Describe mechanical problems to a dispatcher in enough detail to support initial troubleshooting.",
      "Request towing or roadside assistance when necessary.",
    ],
  },
  {
    title: "Accidents & Emergencies",
    items: [
      "Follow basic communication procedures after an accident, including exchanging information and documenting damage with photographs.",
      "Clearly report injuries, exact location, mile markers, and direction of travel.",
    ],
  },
  {
    title: "Freight & Safety Communication",
    items: [
      "Understand basic transportation requirements involving placards, special documentation, and safety procedures.",
      "Communicate about damaged freight, rejected loads, and discrepancies.",
    ],
  },
  {
    title: "Detention, Layover & Pay Discussions",
    items: [
      "Communicate and negotiate about detention, layover, and mileage-related payment issues.",
    ],
  },
  {
    title: "Final Practical Application",
    items: [
      "Successfully complete a simulated DOT Level 1 inspection.",
      "Professionally discuss the details and outcome of a completed trip with a manager.",
    ],
  },
];

export const ESL_OUTCOMES: string[] = [
  "Introduce themselves, meet people, and say goodbye in English.",
  "Talk about themselves, their country, and their nationality.",
  "Check into a hotel and make a restaurant reservation.",
  "Talk about family and people close to them and describe people and things.",
  "Order food and drinks and talk about everyday habits.",
  "Talk about work, time, and describe a typical day.",
  "Describe people, places, and objects in greater detail.",
  "Talk about the past and share personal stories.",
  "Make plans for the future and discuss travel.",
  "Give advice and talk about responsibilities.",
  "Compare people, objects, and situations.",
  "Handle everyday communication while traveling, including airports, hotels, and shopping.",
  "Talk about life experiences and achievements.",
  "Express opinions and participate in simple discussions.",
  "Describe past habits and compare them with the present.",
  "Build conditional sentences and talk about hypothetical situations.",
  "Understand and retell news and events.",
  "Handle everyday situations while traveling, including complaints, requests, and asking for help.",
  "Express assumptions and make conclusions.",
  "Use the passive voice to describe processes.",
  "Report what other people have said and use reported speech.",
  "Discuss hypothetical and unreal situations.",
  "Write and understand formal and informal emails.",
  "Handle professional correspondence and participate in job interviews.",
  "Express regret and evaluate past decisions.",
  "Use emphatic structures to emphasize meaning.",
  "Discuss abstract topics such as culture, psychology, and technology.",
  "Recognize and use idioms and phrasal verbs.",
  "Express agreement and disagreement and support their opinions with arguments.",
  "Prepare and deliver presentations on professional topics.",
  "Describe character and personality using a wider range of vocabulary.",
  "Discuss their dream job and share professional experience.",
  "Talk about childhood memories and personal stories.",
  "Analyze films, books, and works of art.",
  "Discuss time management, money, and life priorities.",
  "Express permission, obligation, and necessity in more complex contexts.",
];

/** Career English methodology — 12 outcome categories (concise overview). */
export const CAREER_CATEGORIES: { title: string; text: string }[] = [
  { title: "Professional Introduction", text: "Introduce yourself, your company and your equipment in a professional way." },
  { title: "Truck & Equipment Communication", text: "Name and describe truck, trailer and equipment components with confidence." },
  { title: "Inspection & Maintenance", text: "Use inspection language for fluids, belts, tires, brakes and air systems." },
  { title: "Warehouse & Loading", text: "Handle check-in, docks, tandems, seals and pickup or delivery communication." },
  { title: "Dispatch Communication", text: "Report ETA, trip status, traffic, delays and load information clearly." },
  { title: "Road Signs & Conditions", text: "Understand truck-related signs, detours, closures and severe weather situations." },
  { title: "Weights & Fuel", text: "Discuss gross and axle weight, overweight solutions, diesel, DEF and fuel cards." },
  { title: "Hours of Service", text: "Use HOS and electronic log terminology accurately when it matters." },
  { title: "DOT Inspections", text: "Understand officer questions and respond clearly during a roadside inspection." },
  { title: "Emergencies", text: "Describe breakdowns, accidents, injuries and exact locations under pressure." },
  { title: "Freight Communication", text: "Communicate about damaged freight, rejected loads, detention and layover." },
  { title: "Final Practical Assessment", text: "Complete a simulated DOT Level 1 inspection and a full trip debrief." },
];

/** English as a Second Language — progression stages (same card structure as Career). */
export const ESL_STAGES: OutcomeGroup[] = [
  { title: "Starter — First Contact", items: ESL_OUTCOMES.slice(0, 6) },
  { title: "Everyday Communication", items: ESL_OUTCOMES.slice(6, 12) },
  { title: "Experience & Opinion", items: ESL_OUTCOMES.slice(12, 18) },
  { title: "Situations & Nuance", items: ESL_OUTCOMES.slice(18, 24) },
  { title: "Professional English", items: ESL_OUTCOMES.slice(24, 30) },
  { title: "Confident Real-World English", items: ESL_OUTCOMES.slice(30) },
];

/** What truck drivers often struggle with — Career English. */
export const CAREER_STRUGGLES: string[] = [
  "General English does not always prepare drivers for the communication demands of professional trucking in the United States.",
  "Drivers may understand everyday English but struggle with trucking-specific terminology.",
  "Drivers need to understand instructions from dispatchers, warehouse personnel, customers and other professionals.",
  "Drivers may know individual trucking words but struggle to use them naturally in complete conversations.",
  "Drivers need to communicate clearly about pickup and delivery, delays, routes, cargo and trip status.",
  "Roadside and inspection situations require drivers to understand questions and respond clearly under pressure.",
  "Drivers need to communicate about vehicle problems, maintenance issues and roadside assistance.",
  "Understanding common trucking abbreviations and professional phrases is essential for everyday operations.",
  "Grammar matters when a driver needs to explain a situation clearly and avoid misunderstandings.",
  "Speaking practice is necessary because knowing vocabulary does not automatically create communication confidence.",
  "Drivers benefit from structured practice based on realistic trucking situations.",
];

/** Skillway-developed materials — specialized learning system. */
export const MATERIAL_BLOCKS: { title: string; text: string }[] = [
  { title: "Professional Trucking Vocabulary", text: "A specialized vocabulary system covering trucks, trailers, inspections, cargo, equipment, road situations, safety and everyday trucking operations." },
  { title: "Skillway Trucking Dictionary", text: "A dedicated trucking dictionary combining specialized terminology with practical meanings and common professional usage." },
  { title: "Grammar for Professional Communication", text: "Grammar taught as a practical communication tool so drivers can explain situations clearly and communicate accurately at work." },
  { title: "Common Trucking Phrases", text: "Frequently used phrases for dispatch, pickup and delivery, inspections, roadside communication, warehouses and everyday trucking situations." },
  { title: "Trucking Abbreviations", text: "Common abbreviations used in US trucking, logistics and freight transportation." },
  { title: "Speaking Practice", text: "Practical speaking activities designed to reduce the communication barrier and build confidence in real trucking situations." },
  { title: "Speaking Club", text: "Group speaking practice based on realistic professional situations where learners use the language they have studied." },
  { title: "Listening Materials", text: "Educational listening content and trucking related podcast materials developed and shared through the Skillway YouTube channel." },
  { title: "Reading Materials", text: "Reading tasks and materials adapted to professional trucking situations in the United States." },
  { title: "Homework", text: "Homework designed around the material covered during lessons so learners can reinforce and apply what they have studied." },
  { title: "Testing", text: "Structured knowledge checks and a final exam designed to evaluate the learner's understanding of the program." },
  { title: "Additional Study Materials", text: "Additional materials provided by the teacher to support further independent study after lessons." },
];

/** 36 individual lessons grouped into 12 topic blocks of 3. */
export const LESSON_GROUPS: { title: string; range: string; text: string }[] = [
  { title: "Trucking Basics", range: "Lessons 1–3", text: "Introductions, companies, vehicle types and essential truck terminology." },
  { title: "Truck & Trailer Parts", range: "Lessons 4–6", text: "Front truck components, fifth wheel, kingpin, trailer landing gear and essential equipment terminology." },
  { title: "Tools & Pre-Trip Inspection", range: "Lessons 7–9", text: "Basic tools, inspection phrases, fluid levels, belts, hoses and vehicle condition." },
  { title: "Tires, Brakes & Air Systems", range: "Lessons 10–12", text: "Tire condition, tread depth, brake terminology, air brakes, compressors and glad hands." },
  { title: "Check-In & Loading", range: "Lessons 13–15", text: "Warehouse check-in, pickup and delivery communication, docks, tandems and wheel chocks." },
  { title: "Freight & Documents", range: "Lessons 16–18", text: "Live load, drop and hook, Bill of Lading, seals and essential freight documentation." },
  { title: "Dispatch & Road Communication", range: "Lessons 19–21", text: "Radio communication, ETA, trip status, traffic, accidents and delays." },
  { title: "Road Signs & Conditions", range: "Lessons 22–24", text: "Truck related road signs, construction zones, detours, closures and difficult weather conditions." },
  { title: "Weights, Fuel & Parking", range: "Lessons 25–27", text: "Weight terminology, overweight situations, diesel, DEF, fuel cards, parking and emergency equipment." },
  { title: "Hours of Service & Inspections", range: "Lessons 28–30", text: "Hours of Service, electronic log terminology, roadside inspections and communication with officers." },
  { title: "Breakdowns, Accidents & Emergencies", range: "Lessons 31–33", text: "Roadside assistance, mechanical problems, accidents, injuries, locations and emergency communication." },
  { title: "Freight Problems & Professional Communication", range: "Lessons 34–36", text: "Damaged freight, rejected loads, detention, layover, mileage issues, DOT inspection simulation and professional trip communication." },
];

/** English Language Proficiency Test — business value propositions. */
export const ELP_VALUE_PROPS: { title: string; text: string }[] = [
  { title: "Assess before you hire", text: "Identify communication gaps before they become an operational problem." },
  { title: "Trucking specific assessment", text: "Evaluate English in situations relevant to professional trucking rather than relying only on general English questions." },
  { title: "Listening and speaking", text: "Check whether a driver can understand questions and communicate clear answers." },
  { title: "Real world communication", text: "Assess communication relevant to dispatch, inspections, pickup and delivery, roadside situations and safety." },
  { title: "Better hiring decisions", text: "Give your hiring team a clearer picture of a driver's practical English communication ability." },
];

/** English Language Proficiency Test — evaluated areas. */
export const ELP_AREAS: string[] = [
  "Listening comprehension",
  "Speaking ability",
  "Trucking terminology",
  "Understanding questions and instructions",
  "Communication with dispatch",
  "Pickup and delivery communication",
  "Roadside and inspection related communication",
  "Basic safety and operational communication",
];
