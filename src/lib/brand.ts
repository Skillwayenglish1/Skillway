/** Skillway business constants. Single source of truth — edit here. */

export const CONTACT = {
  email: "skillwayenglish@gmail.com",
};

/** Social links — official Skillway channels. */
export const SOCIALS = [
  { key: "youtube", href: "https://www.youtube.com/@SkillwayTruckingEnglish", label: "YouTube" },
  { key: "telegram", href: "https://t.me/skillwayenglish", label: "Telegram" },
  { key: "whatsapp", href: "https://wa.me/message/Y4PEQ3PCZB5ZF1", label: "WhatsApp" },
  { key: "instagram", href: "https://www.instagram.com/skillwayenglish/", label: "Instagram" },
] as const;

export const PRICES = {
  mok: 30,
  career: 250,
  esl: 250,
  corporate: 237.5,
  mokCorporate: 28.5,
  discountPercent: 5,
  minCorporateQty: 2,
};

export const CAREER = {
  months: 3,
  individualPerMonth: 12,
  speakingPerMonth: 2,
  individualTotal: 36,
  speakingTotal: 6,
  sessionsTotal: 42,
  lessonHours: 1,
  perWeek: 3,
};

export const ESL = {
  individualPerMonth: 12,
  speakingPerMonth: 2,
  lessonHours: 1,
};

export const usd = (n: number) =>
  `$${n % 1 === 0 ? n.toFixed(0) : n.toFixed(2)}`;

export type ServiceKey = "mok" | "career" | "esl";

export const SERVICE_PATHS: Record<ServiceKey, string> = {
  mok: "/courses/english-language-proficiency-test",
  career: "/courses/career-english-trucking",
  esl: "/courses/esl-english",
};

/** Career English learning-material placeholders (final files added later). */
export const CAREER_MATERIALS = [
  "entryAssessment",
  "vocabulary",
  "grammar",
  "commonPhrases",
  "abbreviations",
  "rolePlay",
  "lessons",
  "homework",
  "tests",
  "additional",
  "listening",
  "podcast",
  "dictionary",
] as const;

export const CARD_BRAND_LINKS = {
  visa: "https://merchantsignage.visa.com/brand_guidelines",
  mastercard: "https://www.mastercard.com/brandcenter/en/brand-requirements/mastercard/name",
};
