import { course, lessonXP, unitSize, units } from "./course";
import { create } from "zustand";
export const categories = [
  "Organik",
  "Anorganik",
  "Kertas",
  "B3 rumah tangga",
  "Residu",
];
export type RecordItem = {
  id: string;
  name: string;
  category: string;
  weight: number;
  date: string;
  note: string;
  photo: string;
};
export type Post = {
  id: string;
  author: string;
  body: string;
  photo: string;
  likes: number;
  liked: boolean;
  comments: string[];
};
export const challenges = [
  "Bawa botol minum sendiri",
  "Tolak plastik sekali pakai",
  "Pilah sampah di rumah",
  "Bersihkan halaman",
  "Gunakan kembali kardus",
  "Evaluasi sisa bekal",
];
export const stamp = () => new Date().toLocaleString("id-ID");
type EventTime = { date: string; at?: number };
export function moment() {
  return { date: stamp(), at: Date.now() };
}
export const initial = () => ({
  lessons: [] as EventTime[],
  records: [] as RecordItem[],
  saved: [] as number[],
  posts: [
    "Hari ini kami mengubah kardus paket menjadi kotak alat tulis. Ada ide lain untuk sisa karton?",
    "Setelah piknik di taman, kami membawa pulang semua kemasan dan memilahnya di rumah.",
  ].map((body, i) => ({
    id: String(i),
    author: ["Nara", "Bayu"][i],
    body,
    photo: ["", "./park.webp"][i],
    likes: 5 + i,
    liked: false,
    comments: [] as string[],
  })),
  reports: [] as (EventTime & { id: number; note: string; photo: string })[],
  scores: [] as (EventTime & { score: number })[],
});
export type Data = ReturnType<typeof initial>;
type Store = { active: string; profiles: Record<string, Data> };
const empty: Store = { active: "", profiles: { Ayu: initial() } };
const key = "ecocity-showcase-v1";
function load(): Store {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || "null");
    if (
      raw?.profiles?.Ayu &&
      (!raw.active || Object.hasOwn(raw.profiles, raw.active))
    ) {
      for (const profile of Object.values<Data>(raw.profiles))
        profile.lessons ??= [];
      return raw;
    }
  } catch {
    return empty;
  }
  return empty;
}
export const useDemo = create<Store>(() => load());
function save(next: Store) {
  try {
    localStorage.setItem(key, JSON.stringify(next));
  } catch {
    alert(
      "Penyimpanan lokal tidak tersedia atau penuh. Kurangi foto dan coba lagi.",
    );
    return false;
  }
  useDemo.setState(next);
  return true;
}
export function login(active: string) {
  const { profiles } = useDemo.getState();
  return save({
    active,
    profiles:
      !active || Object.hasOwn(profiles, active)
        ? profiles
        : { ...profiles, [active]: initial() },
  });
}
export function reset() {
  return save(empty);
}
export function update(patch: Partial<Data>) {
  const { active, profiles } = useDemo.getState();
  return (
    !!active &&
    save({
      active,
      profiles: { ...profiles, [active]: { ...profiles[active], ...patch } },
    })
  );
}
export function finishLesson(index: number, choice: number) {
  const { active, profiles } = useDemo.getState();
  const history = profiles[active]?.lessons;
  if (
    !history ||
    history.length !== index ||
    !course[index] ||
    choice !== course[index].right
  )
    return false;
  return update({ lessons: [...history, moment()] });
}
export function stage(data?: Data) {
  if (!data || (!data.lessons.length && !data.scores.some((s) => s.score > 0)))
    return 0;
  if (!data.reports.length) return 1;
  if (data.lessons.length < unitSize) return 2;
  return data.lessons.length === course.length && data.reports.length >= 2
    ? 4
    : 3;
}
export function milestones(data: Data) {
  return [
    ...units.map((w, i) => ({
      title: w.title,
      earned: data.lessons.length >= (i + 1) * unitSize,
      goal: "Dunia " + (i + 1),
      art: [0, 1, 8, 7][i],
    })),
    {
      title: "Penggerak aksi",
      earned: !!data.reports.length,
      goal: "Laporkan satu misi",
      art: 9,
    },
  ];
}
export function streak(data: Data, now = new Date()) {
  // Compare calendar dates in the browser's timezone, including DST boundaries.
  const day = (d: Date) =>
    Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
  const days = new Set(
    [...data.scores, ...data.lessons].flatMap((e) =>
      e.at ? [day(new Date(e.at))] : [],
    ),
  );
  let cursor = day(now);
  if (!days.has(cursor)) cursor--;
  let count = 0;
  while (days.has(cursor--)) count++;
  return count;
}
export function rewards({ scores, reports, lessons }: Data) {
  const list = reports.map((r) => ({
    label: challenges[r.id],
    date: r.date,
    at: r.at,
    points: 25,
  }));
  let best = 0;
  for (const s of scores) {
    if (s.score > best)
      list.push({
        label: "Kuis · rekor " + s.score,
        date: s.date,
        at: s.at,
        points: s.score - best,
      });
    best = Math.max(best, s.score);
  }
  lessons.forEach((event, i) =>
    list.push({
      label: course[i].title,
      date: event.date,
      at: event.at,
      points: lessonXP(i),
    }),
  );
  return list.sort((a, b) => (b.at ?? 0) - (a.at ?? 0));
}
export const total = (data: Data) =>
  rewards(data).reduce((a, b) => a + b.points, 0);
export const sum = (items: { weight: number }[]) =>
  Number(items.reduce((a, b) => a + b.weight, 0).toFixed(3));
export function complete(id: number, note: string, photo: string) {
  const { active, profiles } = useDemo.getState();
  if (!active || !challenges[id] || (!note.trim() && !photo)) return false;
  const reports = profiles[active].reports;
  if (reports.some((r) => r.id === id)) return false;
  return update({ reports: [...reports, { id, ...moment(), note, photo }] });
}
