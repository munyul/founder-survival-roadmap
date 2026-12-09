import programsJson from "../data/programs.json";
import metaJson from "../data/meta.json";

export interface Program {
  name: string;
  operator: string;
  category: number;
  region: string;
  format: string;
  benefits: string;
  amount: number | null;
  support: string;
  eligibility: string;
  ageMin: number | null;
  ageMax: number | null;
  birthYearStart: number | null;
  birthYearEnd: number | null;
  status: string;
  stage: string;
  deadline: string | null;
  state: string;
  schedule: string;
  plan: string;
  link: string;
  score: number;
  submission: string;
  effort: string;
}

export interface LiveEntry {
  open: boolean;
  until?: string;
}

export interface StatTable {
  columns: string[];
  rows: string[][];
}

export interface Meta {
  lastChecked: string;
  mssUrl: string;
  live: Record<string, LiveEntry>;
  season: Record<string, [string, number[]]>;
  hero: { label: string; value: string; unit: string; note: string }[];
  trend: { year: string; count: number; budget: number }[];
  sources: { title: string; site: string; url: string }[];
  orgTable: StatTable;
  typeTable: StatTable;
  indicatorTable: StatTable;
}

export interface Item {
  id: number;
  n: string;
  o: string;
  c: number;
  rg: string;
  f: string;
  b: string[];
  a: number | null;
  m: string;
  e: string;
  amin: number | null;
  amax: number | null;
  by0: number | null;
  by1: number | null;
  st: string;
  sg: string;
  d: string | null;
  ds: string;
  dt: string;
  bp: string;
  u: string;
  s: number;
  sub: string;
  eff: string;
  sl: string;
  sm: number[];
  kn: boolean;
  rl: boolean;
  open: boolean;
  until: string | null;
}

export interface Prof {
  mode: string;
  age: string;
  st: number;
  sg: number;
  rg: string;
  bens: string[];
  fmt: string;
}

export interface Match {
  ok: boolean;
  fit: number;
  fails: string[];
  unknown: string[];
}

export const meta = metaJson as unknown as Meta;
const programs = programsJson as unknown as Program[];

export function parseChecked(value: string): { year: number; month: number } {
  const matched = /^(\d{4})\.(\d{2})\.(\d{2})$/.exec(value);
  if (!matched) return { year: 2026, month: 12 };
  return { year: Number(matched[1]), month: Number(matched[2]) };
}

export const checked = parseChecked(meta.lastChecked);

/** 오늘 월부터 넉 달 안에 모집하는 시기인지. 기준 월은 lastChecked에서 읽어요. */
export function monthNear(month: number): boolean {
  return (((month - checked.month) % 12) + 12) % 12 <= 3;
}

export const PROV = ["서울", "부산", "대구", "인천", "광주", "대전", "울산", "세종", "경기", "강원", "충북", "충남", "전북", "전남", "경북", "경남", "제주"];
export const STATUS = ["재학생", "휴학생", "졸업·미취업", "직장인"];
export const STAGE = ["아이디어", "예비창업", "초기창업 (3년 이내)", "도약"];
export const BENEFITS = ["현금", "교육", "공간", "주거", "투자", "해외", "멘토링", "장비", "융자"];

export const CATS: { k: number; label: string; short: string; icon: string; id: string }[] = [
  { k: 1, label: "창업 교육·아카데미", short: "교육·아카데미", icon: "cap", id: "c1" },
  { k: 2, label: "액셀러레이터·투자", short: "액셀러레이터", icon: "rocket", id: "c2" },
  { k: 3, label: "정부 사업화 지원금", short: "사업화 지원금", icon: "money", id: "c3" },
  { k: 4, label: "공모전·경진대회", short: "공모전", icon: "trophy", id: "c4" },
  { k: 5, label: "공간·주거", short: "공간·주거", icon: "home", id: "c5" },
  { k: 6, label: "해외 진출·글로벌", short: "해외 진출", icon: "globe", id: "c6" },
  { k: 7, label: "기타 지원 (멘토링·바우처·장비·융자)", short: "기타 지원", icon: "tool", id: "c7" },
];

export const catOf = (k: number) => CATS[k - 1];

export const ITEMS: Item[] = programs.map((program, index) => {
  const season = meta.season[program.name];
  const live = meta.live[program.name];
  return {
    id: index,
    n: program.name,
    o: program.operator,
    c: program.category,
    rg: program.region,
    f: program.format,
    b: program.benefits ? program.benefits.split("|") : [],
    a: program.amount,
    m: program.support,
    e: program.eligibility,
    amin: program.ageMin,
    amax: program.ageMax,
    by0: program.birthYearStart,
    by1: program.birthYearEnd,
    st: program.status,
    sg: program.stage,
    d: program.deadline,
    ds: program.state,
    dt: program.schedule,
    bp: program.plan,
    u: program.link === "T" ? meta.mssUrl : program.link,
    s: program.score,
    sub: program.submission,
    eff: program.effort,
    sl: season ? season[0] : "모집 시기 확인 필요",
    sm: season ? season[1] : [],
    kn: !!season,
    rl: season ? /상시|수시/.test(season[0]) : false,
    open: !!(live && live.open),
    until: live && live.until ? live.until : null,
  };
});

export function fmtAmt(amount: number | null): string {
  if (amount === null) return "금액 확인 필요";
  if (amount >= 10000) {
    const value = amount / 10000;
    return (Number.isInteger(value) ? String(value) : value.toFixed(1)) + "억 원";
  }
  return amount.toLocaleString("ko-KR") + "만 원";
}

export const amtLabel = (item: Item) => (item.c === 4 ? "총상금 " : "") + fmtAmt(item.a);
export const regionLabel = (region: string) => (region === "확인 필요" ? "지역 확인 필요" : region.split(",").join("·"));

export const isFar = (item: Item): boolean => !item.open && item.sm.length > 0 && !item.sm.some(monthNear);
export const isActive = (item: Item): boolean => !isFar(item);

export function fmtUntil(date: string): string {
  const year = parseInt(date.slice(0, 4), 10);
  const month = parseInt(date.slice(5, 7), 10);
  const day = parseInt(date.slice(8, 10), 10);
  return (year !== checked.year ? year + "년 " : "") + month + "월 " + day + "일";
}

export const BK: { k: string; max: number }[] = [
  { k: "지원 규모", max: 40 },
  { k: "혜택 종류", max: 30 },
  { k: "접근성", max: 30 },
];

export function breakdown(item: Item): number[] {
  const amount = item.a;
  const scale =
    amount === null
      ? item.b.some((benefit) => benefit === "공간" || benefit === "주거" || benefit === "교육")
        ? 14
        : 6
      : amount >= 10000
        ? 40
        : amount >= 5000
          ? 34
          : amount >= 3000
            ? 28
            : amount >= 1000
              ? 22
              : amount >= 500
                ? 16
                : 10;
  const kinds = Math.min(30, 6 * item.b.length);
  const planScore = item.bp === "불필요" ? 15 : item.bp === "간단" ? 11 : item.bp === "필요" ? 5 : 8;
  const access = planScore + (item.rg === "전국" || item.rg === "해외" ? 8 : 3) + (item.sg.charAt(1) !== "n" ? 7 : 2);
  return [scale, kinds, access];
}

export function evalMatch(item: Item, profile: Prof): Match {
  const fails: string[] = [];
  const unknown: string[] = [];
  const value = parseInt(profile.age, 10);
  if (!isNaN(value) && profile.age.trim() !== "") {
    const isYear = profile.mode === "출생연도";
    const thisYear = checked.year;
    const prevYear = checked.year - 1;
    const lo = isYear ? prevYear - value : value;
    const hi = isYear ? thisYear - value : value;
    const y0 = isYear ? value : prevYear - value;
    const y1 = isYear ? value : thisYear - value;
    let known = false;
    if (item.by0 !== null && item.by1 !== null) {
      known = true;
      if (y1 < item.by0 || y0 > item.by1) fails.push(item.by0 + "~" + item.by1 + "년생만");
    }
    if (item.amax !== null) {
      known = true;
      if (lo > item.amax) fails.push("만 " + item.amax + "세 이하만");
    }
    if (item.amin !== null) {
      known = true;
      if (hi < item.amin) fails.push("만 " + item.amin + "세 이상만");
    }
    if (!known) unknown.push("나이");
  }
  if (profile.st >= 0) {
    const flag = item.st.charAt(profile.st);
    if (flag === "n") fails.push(STATUS[profile.st] + " 지원 불가");
    else if (flag !== "y") unknown.push("신분");
  }
  if (profile.sg >= 0) {
    const flag = item.sg.charAt(profile.sg);
    if (flag === "n") {
      if (profile.sg <= 1) fails.push("사업자 등록(창업) 후 지원 가능");
      else if (item.sg.charAt(0) === "y" && item.sg.charAt(2) === "n") fails.push("예비창업자만");
      else fails.push(STAGE[profile.sg] + " 단계 대상 아님");
    } else if (flag !== "y") unknown.push("창업 단계");
  }
  if (profile.rg) {
    if (item.rg === "확인 필요") unknown.push("지역");
    else if (item.rg !== "전국" && item.rg !== "해외" && !item.rg.split(",").includes(profile.rg)) fails.push(regionLabel(item.rg) + " 거주·소재만");
  }
  const eligibility = 100 - unknown.length * 10;
  let benefitScore = 100;
  if (profile.bens.length > 0) {
    const hit = profile.bens.filter((benefit) => item.b.includes(benefit)).length;
    benefitScore = Math.round((hit / profile.bens.length) * 100);
  }
  let formatScore = 100;
  if (profile.fmt !== "상관없음") {
    if (item.f === "확인 필요") formatScore = 80;
    else if (item.f !== profile.fmt && item.f !== "혼합") formatScore = 40;
  }
  const fit = Math.max(5, Math.round(0.55 * eligibility + 0.3 * benefitScore + 0.15 * formatScore));
  return { ok: fails.length === 0, fit, fails, unknown };
}

export function sortItems(list: Item[], sort: string): Item[] {
  const arr = list.slice();
  if (sort === "지금 모집 중 먼저") {
    arr.sort((x, y) => (y.open ? 1 : 0) - (x.open ? 1 : 0) || (isActive(y) ? 1 : 0) - (isActive(x) ? 1 : 0) || y.s - x.s);
  } else if (sort === "금액순") {
    arr.sort((x, y) => (y.a ?? -1) - (x.a ?? -1) || y.s - x.s);
  } else {
    arr.sort((x, y) => y.s - x.s || (y.open ? 1 : 0) - (x.open ? 1 : 0));
  }
  return arr;
}

export const SORT_OPTS = ["추천순", "지금 모집 중 먼저", "금액순"];
export const MONTH_OPTS = ["전체", "1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];
export const AMT_OPTS = ["전체", "1,000만 원 미만", "1,000만~5,000만 원", "5,000만 원 이상", "금액 확인 필요"];

export const CAL: number[][] = CATS.map((category) => {
  const row: number[] = [];
  for (let month = 1; month <= 12; month++) row.push(ITEMS.filter((item) => item.c === category.k && item.sm.includes(month)).length);
  return row;
});

export const CAL_TOTAL: number[] = [];
for (let month = 0; month < 12; month++) CAL_TOTAL.push(ITEMS.filter((item) => item.sm.includes(month + 1)).length);

export function heat(count: number): { bg: string; fg: string } {
  if (count === 0) return { bg: "#F3F5F4", fg: "#6a6a6a" };
  if (count <= 2) return { bg: "#D8F5E4", fg: "#014B21" };
  if (count <= 5) return { bg: "#8FE0B1", fg: "#013A19" };
  if (count <= 9) return { bg: "#2FBF6C", fg: "#01230F" };
  return { bg: "#01843C", fg: "#ffffff" };
}

function median(values: number[]): number {
  const sorted = values.slice().sort((a, b) => a - b);
  if (sorted.length === 0) return 0;
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
}

export const CAT_AMT = CATS.map((category) => {
  const list = ITEMS.filter((item) => item.c === category.k);
  const amounts = list.filter((item) => item.a !== null).map((item) => item.a as number);
  return { c: category, n: list.length, known: amounts.length, med: median(amounts), max: amounts.length ? Math.max(...amounts) : 0 };
});

export const MED_MAX = Math.max(...CAT_AMT.map((row) => row.med));

export const bpText = (plan: string) => (plan === "확인 필요" ? "계획서 확인 필요" : "계획서 " + plan);

export const K = {
  ink: "#222222",
  body: "#3f3f3f",
  muted: "#6a6a6a",
  soft: "#6a6a6a",
  hair: "#e5e8eb",
  green: "#03C75A",
  green2: "#02A54B",
  green3: "#01843C",
  tint: "#E8F9EF",
  tint2: "#F3FCF6",
  font: 'Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Noto Sans CJK KR", sans-serif',
  shadow: "rgba(0,0,0,0.02) 0 0 0 1px, rgba(0,0,0,0.04) 0 2px 6px, rgba(0,0,0,0.1) 0 4px 8px",
};

export const TILE_BG = "linear-gradient(135deg, #028A40 0%, #01632B 100%)";
export const GREEN_DARK = "#016B30";

export const SIDE: { id: string; label: string; icon: string }[] = [
  { id: "match", label: "나에게 맞는 조건 찾기", icon: "target" },
  { id: "top", label: "추천 Top", icon: "star" },
  { id: "c1", label: "1 교육·아카데미", icon: "cap" },
  { id: "c2", label: "2 액셀러레이터·투자", icon: "rocket" },
  { id: "c3", label: "3 사업화 지원금", icon: "money" },
  { id: "c4", label: "4 공모전·경진대회", icon: "trophy" },
  { id: "c5", label: "5 공간·주거", icon: "home" },
  { id: "c6", label: "6 해외 진출", icon: "globe" },
  { id: "c7", label: "7 기타 지원", icon: "tool" },
  { id: "calendar", label: "연간 모집 캘린더", icon: "calendar" },
  { id: "score", label: "추천 점수 기준", icon: "calc" },
  { id: "stats", label: "전국 통계", icon: "chart" },
];
