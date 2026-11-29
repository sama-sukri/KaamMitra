import type { Job } from '@/data/jobs';

export interface ParsedRequest {
  skill: string | null;
  location: string | null;
  availability: string | null;
  raw: string;
}

// Skill synonyms across English + common transliterations.
const SKILL_MAP: Record<string, string> = {
  plumber: 'plumber',
  plumbing: 'plumber',
  pipe: 'plumber',
  pipefitter: 'plumber',
  painter: 'painter',
  painting: 'painter',
  paint: 'painter',
  whitewash: 'painter',
  electrician: 'electrician',
  electrical: 'electrician',
  wireman: 'electrician',
  wiring: 'electrician',
  cleaner: 'cleaner',
  cleaning: 'cleaner',
  clean: 'cleaner',
  sweeper: 'cleaner',
  housekeeping: 'cleaner',
  'construction helper': 'construction helper',
  'construction worker': 'construction helper',
  'construction labour': 'construction helper',
  'construction labor': 'construction helper',
  labour: 'construction helper',
  labor: 'construction helper',
  helper: 'construction helper',
  mason: 'construction helper',
  'civil helper': 'construction helper',

  // Hindi and Kannada speech recognition terms.
  'प्लंबर': 'plumber',
  'प्लम्बिंग': 'plumber',
  'पेंटर': 'painter',
  'पेंटिंग': 'painter',
  'इलेक्ट्रीशियन': 'electrician',
  'इलेक्ट्रिशियन': 'electrician',
  'क्लीनर': 'cleaner',
  'सफाई': 'cleaner',
  'मज़दूर': 'construction helper',
  'मजदूर': 'construction helper',
  'निर्माण सहायक': 'construction helper',
  'ಪ್ಲಂಬರ್': 'plumber',
  'ಪೇಂಟರ್': 'painter',
  'ಎಲೆಕ್ಟ್ರಿಷಿಯನ್': 'electrician',
  'ಕ್ಲೀನರ್': 'cleaner',
  'ಕಟ್ಟಡ ಸಹಾಯಕ': 'construction helper',
};

// Location synonyms — Bengaluru spelling variants.
const LOCATION_SYNONYMS: Record<string, string> = {
  bengaluru: 'Bengaluru',
  bangalore: 'Bengaluru',
  bengalooru: 'Bengaluru',
  blr: 'Bengaluru',
  indiranagar: 'Indiranagar',
  indira: 'Indiranagar',
  whitefield: 'Whitefield',
  koramangala: 'Koramangala',
  jayanagar: 'Jayanagar',
  jaya: 'Jayanagar',

  // Hindi and Kannada location spellings returned by browser speech input.
  'बेंगलुरु': 'Bengaluru',
  'बैंगलोर': 'Bengaluru',
  'इंदिरा नगर': 'Indiranagar',
  'इंदिरानगर': 'Indiranagar',
  'व्हाइटफील्ड': 'Whitefield',
  'कोरमंगला': 'Koramangala',
  'जयनगर': 'Jayanagar',
  'ಬೆಂಗಳೂರು': 'Bengaluru',
  'ಇಂದಿರಾನಗರ': 'Indiranagar',
  'ವೈಟ್‌ಫೀಲ್ಡ್': 'Whitefield',
  'ಕೊರಮಂಗಲ': 'Koramangala',
  'ಜಯನಗರ': 'Jayanagar',
};

// Availability synonyms.
const AVAILABILITY_MAP: Record<string, string> = {
  today: 'Today',
  tomorrow: 'Tomorrow',
  'day after': 'Day after tomorrow',
  'this week': 'This week',
  'next week': 'Next week',
  immediately: 'Immediately',
  now: 'Immediately',
  anytime: 'Anytime',
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
  'आज': 'Today',
  'कल': 'Tomorrow',
  'तुरंत': 'Immediately',
  'आज ही': 'Today',
  'ಇಂದು': 'Today',
  'ನಾಳೆ': 'Tomorrow',
};

function findMatch(text: string, map: Record<string, string>): string | null {
  const lower = text.toLowerCase();
  // Multi-word keys first so "construction helper" beats "helper".
  const keys = Object.keys(map).sort((a, b) => b.length - a.length);
  for (const key of keys) {
    // Word boundaries do not work reliably for Devanagari/Kannada, so use
    // substring matching for non-Latin terms.
    if (/[^\u0000-\u007f]/.test(key)) {
      if (lower.includes(key.toLowerCase())) return map[key];
    } else {
      const re = new RegExp(`\\b${escapeRegex(key)}\\b`, 'i');
      if (re.test(lower)) return map[key];
    }
  }
  return null;
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function parseRequest(transcript: string): ParsedRequest {
  const skill = findMatch(transcript, SKILL_MAP);
  const location = findMatch(transcript, LOCATION_SYNONYMS);
  const availability = findMatch(transcript, AVAILABILITY_MAP);
  return { skill, location, availability, raw: transcript };
}

export interface MatchResult {
  jobs: Job[];
  skill: string | null;
  location: string | null;
}

export function matchJobs(parsed: ParsedRequest, allJobs: Job[]): MatchResult {
  if (!parsed.skill && !parsed.location) return { jobs: [], skill: parsed.skill, location: parsed.location };

  const skillFilter = parsed.skill;
  // If a specific area was named (e.g. Indiranagar), prefer area matches; otherwise city.
  const isArea = parsed.location !== null && parsed.location !== 'Bengaluru';

  const scored = allJobs
    .map((job) => {
      let score = 0;
      if (skillFilter && job.skill === skillFilter) score += 3;
      if (parsed.location) {
        if (job.location === parsed.location) score += 2;
        if (isArea && job.area === parsed.location) score += 2;
      }
      return { job, score };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);

  return { jobs: scored.map((s) => s.job), skill: parsed.skill, location: parsed.location };
}

export function jobToSpeech(job: Job, lang: string): string {
  const workers = job.workersNeeded && job.workersNeeded > 1 ? `${job.workersNeeded} workers. ` : '';
  if (lang.startsWith('kn')) {
    return `${job.title}. ಸ್ಥಳ ${job.area}, ${job.location}. ದೈನಂದಿನ ಸಂಭಳ ${job.wage} ರೂಪಾಯಿ. ಅವಧಿ ${job.duration}. ${workers}ಸಂಪರ್ಕ ${job.contactName}, ${job.contactPhone}.`;
  }
  if (lang.startsWith('hi')) {
    return `${job.title}. जगह ${job.area}, ${job.location}. दैनिक मज़दूरी ${job.wage} रुपये. अवधि ${job.duration}. ${workers}संपर्क ${job.contactName}, ${job.contactPhone}.`;
  }
  return `${job.title}. Location ${job.area}, ${job.location}. Daily wage ${job.wage} rupees. Duration ${job.duration}. ${workers}Contact ${job.contactName}, ${job.contactPhone}.`;
}

// ---------- Employer posting parsing ----------

export interface ParsedPosting {
  skill: string | null;
  location: string | null;
  area: string | null;
  workersNeeded: number | null;
  duration: string | null;
  wage: number | null;
  raw: string;
}

const WORD_NUMBERS: Record<string, number> = {
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  'एक': 1,
  'दो': 2,
  'तीन': 3,
  'चार': 4,
  'पांच': 5,
  'पाँच': 5,
  'ಒಂದು': 1,
  'ಎರಡು': 2,
  'ಮೂರು': 3,
};

function extractWorkers(text: string): number | null {
  const lower = text.toLowerCase();
  // "two workers", "2 plumbers", and Hindi/Kannada equivalents.
  const numMatch = lower.match(/(\d+)\s*(?:workers?|people|persons?|men|labou?rs?|helpers?|plumbers?|painters?|electricians?|cleaners?|कार्मिक|मज़दूर|मजदूर|प्लंबर|पेंटर|ಎರಡು|ಕಾರ್ಮಿಕರು)/i);
  if (numMatch) return clampWorkers(parseInt(numMatch[1], 10));
  for (const [word, n] of Object.entries(WORD_NUMBERS)) {
    if (lower.includes(word.toLowerCase())) return n;
  }
  // Bare "2" before a skill is also common in typed input.
  const bareNum = lower.match(/(?:need|want|required|looking for|चाहिए|जरूरत)\s+(\d+)/i);
  if (bareNum) return clampWorkers(parseInt(bareNum[1], 10));
  return null;
}

function clampWorkers(n: number): number {
  if (!Number.isFinite(n) || n <= 0) return 1;
  if (n > 100) return 100;
  return n;
}

function extractWage(text: string): number | null {
  const lower = text.toLowerCase();
  // Supports "800 rupees per day", "rs 800", "₹500 दूंगा", and "500 रुपये".
  const m =
    lower.match(/₹\s*(\d{2,5})/) ||
    lower.match(/(?:rs\.?|रु\.?|रुपये?|ರೂಪಾಯಿ)\s*[:.]?\s*(\d{2,5})/) ||
    lower.match(/(\d+)\s*(?:rupees?|rs\.?|रुपये?|रुपए|ರೂಪಾಯಿ)\s*(?:per|\/)?\s*(?:day|daily|दिन|ದಿನ)?/) ||
    lower.match(/(\d{3,5})\s*(?:per day|daily|प्रतिदिन|प्रति दिन|दिन)/) ||
    lower.match(/(?:wage|payment|pay|rate|भुगतान|मज़दूरी|मजदूरी|संभल|संबल)\s*(?:is|of|है|होगा)?\s*(?:₹|rs\.?|रुपये?)?\s*(\d{2,5})/);
  if (m) {
    const n = parseInt(m[1], 10);
    if (Number.isFinite(n) && n > 0) return n;
  }
  return null;
}

function extractDuration(text: string): string | null {
  const lower = text.toLowerCase();
  const dayMatch = lower.match(/(\d+)\s*(?:days?|दिन|ದಿನ)/);
  if (dayMatch) {
    const n = parseInt(dayMatch[1], 10);
    return n === 1 ? '1 day' : `${n} days`;
  }
  const HindiDay = /(?:एक|एक\s+दिन)\s*(?:दिन)?(?:\s+के\s+लिए)?/i;
  if (HindiDay.test(lower)) return '1 day';
  const KannadaDay = /ಒಂದು\s+ದಿನ/i;
  if (KannadaDay.test(lower)) return '1 day';
  const weekHindi = lower.match(/(\d+)\s*(?:हफ्ते|सप्ताह)/);
  if (weekHindi) return `${parseInt(weekHindi[1], 10)} weeks`;
  const weekMatch = lower.match(/(\d+)\s*weeks?/);
  if (weekMatch) {
    const n = parseInt(weekMatch[1], 10);
    return n === 1 ? '1 week' : `${n} weeks`;
  }
  const monthMatch = lower.match(/(\d+)\s*months?/);
  if (monthMatch) {
    const n = parseInt(monthMatch[1], 10);
    return n === 1 ? '1 month' : `${n} months`;
  }
  for (const [word, label] of [
    ['today', '1 day'],
    ['tomorrow', '1 day'],
    ['one day', '1 day'],
    ['this week', '1 week'],
    ['next week', '1 week'],
  ] as const) {
    if (new RegExp(`\\b${word}\\b`, 'i').test(lower)) return label;
  }
  return null;
}

export function parsePosting(text: string): ParsedPosting {
  const skill = findMatch(text, SKILL_MAP);
  const locHit = findMatch(text, LOCATION_SYNONYMS);
  let location: string | null = null;
  let area: string | null = null;
  if (locHit) {
    if (locHit === 'Bengaluru') {
      location = 'Bengaluru';
    } else {
      area = locHit;
      location = 'Bengaluru';
    }
  }
  const workersNeeded = extractWorkers(text);
  const duration = extractDuration(text);
  const wage = extractWage(text);
  return { skill, location, area, workersNeeded, duration, wage, raw: text };
}

export function postingToSpeech(p: ParsedPosting, lang: string): string {
  const skill = p.skill ?? '—';
  const loc = p.area ? `${p.area}, ${p.location}` : p.location ?? '—';
  const workers = p.workersNeeded ?? 1;
  const wage = p.wage ?? '—';
  const duration = p.duration ?? '—';
  if (lang.startsWith('kn')) {
    return `ಕೌಶಲ್ಯ ${skill}. ಸ್ಥಳ ${loc}. ${workers} ಕಾರ್ಮಿಕರು. ಅವಧಿ ${duration}. ಸಂಭಳ ${wage} ರೂಪಾಯಿ ಪ್ರತಿ ದಿನ.`;
  }
  if (lang.startsWith('hi')) {
    return `कौशल ${skill}. जगह ${loc}. ${workers} मज़दूर. अवधि ${duration}. मज़दूरी ${wage} रुपये प्रति दिन.`;
  }
  return `Skill ${skill}. Location ${loc}. ${workers} workers. Duration ${duration}. Wage ${wage} rupees per day.`;
}

export function isPostingComplete(p: ParsedPosting): boolean {
  return !!(p.skill && p.location && p.wage && p.workersNeeded);
}

