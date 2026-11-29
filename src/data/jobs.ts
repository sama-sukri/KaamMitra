export type JobSource = 'sample' | 'employer';

export interface Job {
  id: number;
  title: string;
  skill: string;
  location: string;
  area: string;
  wage: number;
  duration: string;
  contactName: string;
  contactPhone: string;
  description: string;
  source: JobSource;
  // Number of workers required (employer postings only; sample defaults to 1).
  workersNeeded?: number;
}

// Sample job listings for KaamMitra
// NOTE: These are DEMO listings for illustration only. They are not verified
// real vacancies. Do not rely on them for actual employment.
export const SAMPLE_JOBS: Job[] = [
  {
    id: 1,
    title: 'Plumber Needed for Residential Repairs',
    skill: 'plumber',
    location: 'Bengaluru',
    area: 'Indiranagar',
    wage: 750,
    duration: '3 days',
    contactName: 'Ramesh',
    contactPhone: '98XXX 12XXX',
    description:
      'Fix leaking pipes and install new fittings in an apartment. Tools provided on site.',
    source: 'sample',
  },
  {
    id: 2,
    title: 'Plumber for New Bathroom Fitting',
    skill: 'plumber',
    location: 'Bengaluru',
    area: 'Whitefield',
    wage: 800,
    duration: '2 days',
    contactName: 'Suresh',
    contactPhone: '99XXX 45XXX',
    description:
      'Install bathroom fixtures, taps, and drainage for a new construction flat.',
    source: 'sample',
  },
  {
    id: 3,
    title: 'Painter for 2BHK Flat Interior',
    skill: 'painter',
    location: 'Bengaluru',
    area: 'Koramangala',
    wage: 600,
    duration: '5 days',
    contactName: 'Mohan',
    contactPhone: '97XXX 67XXX',
    description:
      'Paint walls and ceilings of a two-bedroom flat. Primer and paint supplied.',
    source: 'sample',
  },
  {
    id: 4,
    title: 'Painter for Exterior Wall',
    skill: 'painter',
    location: 'Bengaluru',
    area: 'Jayanagar',
    wage: 650,
    duration: '4 days',
    contactName: 'Lakshmi',
    contactPhone: '96XXX 89XXX',
    description:
      'Repaint the exterior wall of an independent house. Weatherproof paint included.',
    source: 'sample',
  },
  {
    id: 5,
    title: 'Electrician for Wiring Work',
    skill: 'electrician',
    location: 'Bengaluru',
    area: 'Indiranagar',
    wage: 900,
    duration: '2 days',
    contactName: 'Anil',
    contactPhone: '98XXX 23XXX',
    description:
      'Rewire a small office and install new switchboards. Safety gear provided.',
    source: 'sample',
  },
  {
    id: 6,
    title: 'Electrician for Fan and Light Fitting',
    skill: 'electrician',
    location: 'Bengaluru',
    area: 'Whitefield',
    wage: 850,
    duration: '1 day',
    contactName: 'Priya',
    contactPhone: '95XXX 34XXX',
    description:
      'Install ceiling fans and LED lights across a 3BHK apartment. Same day work.',
    source: 'sample',
  },
  {
    id: 7,
    title: 'Cleaner for Office Deep Clean',
    skill: 'cleaner',
    location: 'Bengaluru',
    area: 'Koramangala',
    wage: 500,
    duration: '1 day',
    contactName: 'Geeta',
    contactPhone: '94XXX 56XXX',
    description:
      'Deep clean a small office including floors, desks, and washrooms. Supplies provided.',
    source: 'sample',
  },
  {
    id: 8,
    title: 'Construction Helper for Building Site',
    skill: 'construction helper',
    location: 'Bengaluru',
    area: 'Jayanagar',
    wage: 550,
    duration: '10 days',
    contactName: 'Vijay',
    contactPhone: '93XXX 78XXX',
    description:
      'Help masons with mixing cement, carrying materials, and site cleanup. Lunch provided.',
    source: 'sample',
  },
  {
    id: 9,
    title: 'Construction Helper for Road Work',
    skill: 'construction helper',
    location: 'Bengaluru',
    area: 'Whitefield',
    wage: 520,
    duration: '7 days',
    contactName: 'Ravi',
    contactPhone: '92XXX 90XXX',
    description:
      'Assist with road paving, moving debris, and basic labour tasks. Safety kit given.',
    source: 'sample',
  },
  {
    id: 10,
    title: 'Cleaner for Post-Construction Site',
    skill: 'cleaner',
    location: 'Bengaluru',
    area: 'Jayanagar',
    wage: 480,
    duration: '3 days',
    contactName: 'Nagaraj',
    contactPhone: '91XXX 11XXX',
    description:
      'Clean up a newly built flat after construction work. Remove dust, paint spots and debris.',
    source: 'sample',
  },
];

export const DEMO_NOTICE =
  'These are demo listings for illustration only, not verified real vacancies.';

// localStorage persistence for employer-posted jobs.
const STORAGE_KEY = 'kaammitra_employer_jobs_v1';
// IDs for employer jobs use a high offset so they never collide with sample ids.
const EMPLOYER_ID_OFFSET = 100000;

export function loadEmployerJobs(): Job[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Job[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (j) => j && typeof j.id === 'number' && j.source === 'employer',
    );
  } catch {
    return [];
  }
}

export function saveEmployerJobs(jobs: Job[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(jobs.filter((j) => j.source === 'employer')),
    );
  } catch {
    // storage may be full or blocked — ignore, jobs still live in memory this session.
  }
}

export function nextEmployerId(existing: Job[]): number {
  const maxId = existing.reduce(
    (max, j) => (j.source === 'employer' && j.id > max ? j.id : max),
    EMPLOYER_ID_OFFSET,
  );
  return maxId + 1;
}

export function buildEmployerJob(
  id: number,
  fields: {
    skill: string;
    location: string;
    area: string;
    wage: number;
    duration: string;
    workersNeeded: number;
    contactName: string;
    contactPhone: string;
    description: string;
  },
): Job {
  const cap =
    fields.skill.charAt(0).toUpperCase() + fields.skill.slice(1);
  return {
    id,
    title: `${cap} Needed — ${fields.workersNeeded} worker${fields.workersNeeded > 1 ? 's' : ''} · ${fields.area}`,
    skill: fields.skill,
    location: fields.location,
    area: fields.area,
    wage: fields.wage,
    duration: fields.duration,
    contactName: fields.contactName,
    contactPhone: fields.contactPhone,
    description: fields.description,
    source: 'employer',
    workersNeeded: fields.workersNeeded,
  };
}
