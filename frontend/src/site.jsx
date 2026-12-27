import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { useLocation } from "react-router-dom";
import SvgIcon from "./SvgIcon";
export const cities = [...new Set(homes.map((h) => h.city))].sort();
const key = "metry-v2";
function load() {
  try {
    const s = JSON.parse(
      localStorage.getItem(key) || localStorage.getItem("metry-demo-v1"),
    );
    const id = (x) => String(x).replace(/^DEMO-/, "M-");
    return {
      saved: s.saved.map(id),
      trips: s.trips.map((t) => ({ ...t, code: id(t.code) })),
      ads: s.ads || [],
      city: s.city,
    };
  } catch {
    return { saved: [], trips: [], ads: [] };
  }
}
let state = load(),
  listeners = new Set();
const subscribe = (f) => {
  listeners.add(f);
  return () => listeners.delete(f);
};
export function useStateData() {
  return useSyncExternalStore(subscribe, () => state);
}
export function save(change) {
  const next = { ...state, ...change };
  try {
    localStorage.setItem(key, JSON.stringify(next));
  } catch {
    alert("Браузер не смог сохранить изменения.");
    return false;
  }
  state = next;
  listeners.forEach((f) => f());
  return true;
}
export function all() {
  return [...state.ads, ...homes];
}
export function useParams() {
  return new URLSearchParams(useLocation().search);
}
export function useHome() {
  const p = useParams();
  return find(p.get("id")) || homes[0];
}
export const pic = (h) => h.photo || "./stock/" + h.images[0] + ".jpg";
export const money = (n) => Number(n).toLocaleString("ru-RU") + " ₽";
export const rate = (h) =>
  money(h.price) + (h.period === "month" ? "/месяц" : "/сутки");
export const card = (h) => ({
  id: h.code,
  image: pic(h),
  title: h.title,
  price: rate(h),
  description: h.description,
});
export function Heart({ id, className }) {
  const { saved } = useStateData(),
    on = saved.includes(id);
  return (
    <span
      role="button"
      tabIndex={0}
      aria-label={on ? "Убрать из избранного" : "В избранное"}
      aria-pressed={on}
      style={{ display: "contents" }}
      onKeyDown={(e) => {
        if (["Enter", " "].includes(e.key)) {
          e.preventDefault();
          e.currentTarget.click();
        }
      }}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        save({ saved: on ? saved.filter((x) => x !== id) : [id, ...saved] });
      }}
    >
      <SvgIcon className={className} />
    </span>
  );
}
export function City() {
  return useSyncExternalStore(subscribe, () => state.city || "Екатеринбург");
}
export function useList() {
  const p = useParams(),
    city = City(),
    { ads } = useStateData();
  return [...ads, ...homes].filter(
    (h) =>
      (city === "Все города" || city === h.city) &&
      (!p.get("district") || p.get("district") === h.district) &&
      (!p.get("type") || p.get("type") === h.kind) &&
      (!p.get("period") || p.get("period") === h.period) &&
      (!p.get("rooms") ||
        (p.get("rooms") === "4+" ? h.rooms >= 4 : h.rooms == p.get("rooms"))) &&
      (!p.get("price") || h.price <= +p.get("price")),
  );
}
export function LocationMap({ h }) {
  const ref = useRef(),
    [opened, setOpened] = useState(false);
  useEffect(() => {
    if (!opened || !h.lat || !window.L) return;
    const m = L.map(ref.current).setView([h.lat, h.lon], 13);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(m);
    L.marker([h.lat, h.lon]).addTo(m);
    return () => m.remove();
  }, [h, opened]);
  return h.lat ? (
    <details
      onToggle={(e) => {
        setOpened(e.currentTarget.open);
      }}
    >
      <summary>На карте</summary>
      <div ref={ref} style={{ height: 300 }} />
    </details>
  ) : null;
}
export function Credits() {
  return (
    <section style={{ maxWidth: 1100, margin: "42px auto", padding: 20 }}>
      <h2>Авторы фотографий</h2>
      <p>
        Open Images / Flickr ·{" "}
        <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a> ·
        Снимки уменьшены и перекодированы.
      </p>
      {Object.entries(sources).map(([id, [name, title, url]]) => (
        <p key={id}>
          <a href={"./stock/" + id + ".jpg"}>{id}</a> · {name} ·{" "}
          <a href={url}>{title || "Flickr"}</a>
        </p>
      ))}
    </section>
  );
}
import { guestData } from "./mockData";
const featured = guestData.map((g, i) => ({
  ...homes.find((h) => h.city === "Екатеринбург"),
  code: "G" + i,
  city: "Екатеринбург",
  title: g.info[0],
  description: g.info[1],
  photo: g.image,
  price: Number(g.price.replace(/\D/g, "")),
  period: "month",
  features: "Длительная аренда, " + g.info[1],
  deposit: 0,
  lat: null,
}));
const byCode = new Map([...homes, ...featured].map((h) => [h.code, h]));
export const find = (id) =>
  state.ads.find((x) => x.code === id) ?? byCode.get(id);

export const getState = () => state;
