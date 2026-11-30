export type Settings = {
  ownerName: string;
  birthday: string;
  chapterNumber: number;
  chapterSpan: string;
  tagline: string;
  altTagline: string | null;
  instagramUrl: string | null;
  annotationDate: string | null;
  heroSupport: string | null;
  heroSecond: string | null;
  welcomeTitle: string | null;
  welcomeBody: string | null;
  letterUnlockDate: string | null;
  surpriseHeading?: string | null;
  surpriseBody?: string | null;
  surpriseSignoff?: string | null;
  updatedAt?: string | null;
};

export type NumberRow = { key: string; label: string; value: string };
export type GoalSummary = { completed: number; total: number };
export type Chapter = {
  id: number;
  number: number;
  title: string;
  spanLabel: string | null;
  summary: string | null;
  status: string;
  sortOrder: number;
};
export type HomeData = {
  settings: Settings;
  numbers: NumberRow[];
  goals: GoalSummary;
  chapters: Chapter[];
};
export type Profile = {
  name: string;
  ageLabel: string | null;
  profession: string | null;
  personality: string | null;
  dreams: string | null;
  priorities: string | null;
  story: string | null;
  interests: string | null;
};
export type Fact = { id: number; position: number; body: string };
export type VisionCard = {
  id: number;
  category: string;
  title: string;
  description: string | null;
  imageUrl: string | null;
  sortOrder: number;
};
export type Goal = {
  id: number;
  category: string;
  title: string;
  description: string | null;
  targetDate: string | null;
  progress: number;
  status: string;
  imageUrl: string | null;
  visible: boolean;
};
export type Wish = {
  id: number;
  category: string;
  name: string;
  description: string | null;
  priceAmount: number | null;
  currency: string;
  purchaseUrl: string | null;
  priority: string;
  status: string;
  imageUrl: string | null;
  sortOrder: number;
  reserved: boolean;
};
export type BucketItem = {
  id: number;
  title: string;
  completed: boolean;
  completedOn: string | null;
  note: string | null;
  imageUrl: string | null;
  sortOrder: number;
};
export type NowCard = {
  id: number;
  sectionKey: string;
  label: string;
  title: string | null;
  body: string | null;
  updatedOn: string | null;
};
export type Experiment = {
  id: number;
  title: string;
  why: string | null;
  researchNotes: string | null;
  investmentNote: string | null;
  investmentAmount?: number | null;
  stage: string;
  lessons: string | null;
  revenueAmount?: number | null;
  nextSteps: string | null;
  sortOrder: number;
};
export type JournalEntry = {
  id: number;
  entryDate: string;
  title: string;
  imageUrl: string | null;
  whatHappened: string | null;
  whatLearned: string | null;
  whatMadeHappy: string | null;
  thoughts: string | null;
  published: boolean;
};
export type Lesson = { id: number; position: number; body: string };
export type FutureLetter = {
  unlockDate: string | null;
  released: boolean;
  releaseOnDate: boolean;
  dreaming: string | null;
  afraid: string | null;
  accomplish: string | null;
  becomePerson: string | null;
  hopeLife: string | null;
  remember: string | null;
  closing: string | null;
  updatedAt?: string | null;
};
export type Photo = {
  id: number;
  imageUrl: string;
  caption: string | null;
  year: number | null;
  month: number | null;
  category: string;
  takenOn: string | null;
  sortOrder: number;
};
export type Note = {
  id: number;
  authorName: string | null;
  kind: string;
  message: string;
  status: string;
  createdAt: string;
};
export type Metric = {
  id: number;
  metricKey: string;
  label: string;
  targetValue: number | null;
  progressValue: number;
  unlimited: boolean;
  sortOrder: number;
};

export const GOAL_STATUS = ["NOT_STARTED", "IN_PROGRESS", "COMPLETED", "ON_HOLD"] as const;
export const WISH_STATUS = ["DREAMING", "ON_WISHLIST", "RECEIVED", "PURCHASED"] as const;
export const PRIORITIES = ["LOW", "MEDIUM", "HIGH"] as const;
export const STAGES = ["IDEA", "RESEARCHING", "PLANNING", "BUILDING", "LAUNCHED", "PAUSED"] as const;
export const PHOTO_CATS = ["FAMILY", "FRIENDS", "TRAVEL", "CELEBRATIONS", "EVERYDAY", "ADVENTURES", "MILESTONES"] as const;
export const NOTE_KINDS = ["BIRTHDAY", "MEMORY", "ADVICE"] as const;
export const CHAPTER_STATUS = ["ACTIVE", "UPCOMING", "ARCHIVED"] as const;

export const LABEL: Record<string, string> = {
  NOT_STARTED: "Not started",
  IN_PROGRESS: "In progress",
  COMPLETED: "Completed",
  ON_HOLD: "On hold",
  DREAMING: "Dreaming about it",
  ON_WISHLIST: "On my wishlist",
  RECEIVED: "Received!",
  PURCHASED: "Purchased myself",
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
  IDEA: "Idea",
  RESEARCHING: "Researching",
  PLANNING: "Planning",
  BUILDING: "Building",
  LAUNCHED: "Launched",
  PAUSED: "Paused",
  FAMILY: "Family",
  FRIENDS: "Friends",
  TRAVEL: "Travel",
  CELEBRATIONS: "Celebrations",
  EVERYDAY: "Everyday life",
  ADVENTURES: "Adventures",
  MILESTONES: "Personal milestones",
  BIRTHDAY: "Birthday note",
  MEMORY: "A memory",
  ADVICE: "Advice",
  PENDING: "Waiting",
  APPROVED: "Pinned",
  REJECTED: "Set aside",
  ACTIVE: "This chapter",
  UPCOMING: "Not yet",
  ARCHIVED: "Closed",
};

export function prettyDate(value?: string | null) {
  if (!value) return "";
  const date = value.length <= 10 ? new Date(`${value}T00:00:00`) : new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: value.length <= 10 ? undefined : "Asia/Kolkata",
  });
}

export function money(amount?: number | null, currency = "INR") {
  if (amount == null) return "Price to add";
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currency} ${amount}`;
  }
}

export function safeHttp(url?: string | null) {
  if (!url) return null;
  const trimmed = url.trim();
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) return trimmed;
  return null;
}

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const BASE = import.meta.env.VITE_API_URL ?? "";

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  const token = sessionStorage.getItem("chapter25.token");
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (options.body && !(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  const response = await fetch(`${BASE}${path}`, { ...options, headers });
  if (response.status === 204) return undefined as T;
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error((data as { message?: string }).message || "Something went wrong.");
  }
  return data as T;
}

