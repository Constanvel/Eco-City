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
];
export const stamp = () => new Date().toLocaleString("id-ID");
export const initial = () => ({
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
  reports: [] as { id: number; date: string; note: string; photo: string }[],
  scores: [] as { score: number; date: string }[],
});
export type Data = ReturnType<typeof initial>;
type Store = { active: string; profiles: Record<string, Data> };
const empty: Store = { active: "", profiles: { Ayu: initial() } };
const key = "ecocity-showcase-v1";
function load(): Store {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || "null");
    if (raw?.profiles?.Ayu && (!raw.active || raw.profiles[raw.active]))
      return raw;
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
export function rewards({ scores, reports }: Data) {
  const list = reports.map((r) => ({
    label: challenges[r.id],
    date: r.date,
    points: 25,
  }));
  let best = 0;
  for (const s of scores) {
    if (s.score > best)
      list.push({
        label: "Kuis · rekor " + s.score,
        date: s.date,
        points: s.score - best,
      });
    best = Math.max(best, s.score);
  }
  return list;
}
export const total = (data: Data) =>
  rewards(data).reduce((a, b) => a + b.points, 0);
export const sum = (items: { weight: number }[]) =>
  Number(items.reduce((a, b) => a + b.weight, 0).toFixed(3));
export function complete(id: number, note: string, photo: string) {
  const { active, profiles } = useDemo.getState();
  const reports = profiles[active].reports;
  if (reports.some((r) => r.id === id)) return false;
  return update({ reports: [...reports, { id, date: stamp(), note, photo }] });
}
