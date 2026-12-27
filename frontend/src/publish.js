import { getState, save } from "./site";
export async function publish(type, period) {
  const field = (name) =>
    document.querySelector('[placeholder="' + name + '"]')?.value.trim();
  const rooms = +field("Количество комнат"),
    area = +field("Площадь, м2"),
    price = +field("Арендная плата"),
    street = field("Улица");
  const city = document.querySelector(".city-title-2").textContent;
  const district =
    document.querySelector("p.transparent-input-style-2")?.textContent ||
    "Район";
  const kind = { apartment: "Квартира", house: "Дом", room: "Комната" }[type];
  if (
    !street ||
    ![rooms, area, price].every((v) => Number.isFinite(v) && v > 0) ||
    !Number.isInteger(rooms)
  )
    return alert("Укажите улицу, количество комнат, площадь и цену.");
  const file = document.querySelector("input[type=file]").files[0];
  if (
    file &&
    (!["image/png", "image/jpeg", "image/webp"].includes(file.type) ||
      file.size > 2000000)
  )
    return alert("Выберите JPG, PNG или WebP до 2 МБ.");
  if (
    !confirm(
      "Сохранить объявление в этом браузере? Другим посетителям оно не будет видно.",
    )
  )
    return;
  let photo = "./static/missing.svg";
  if (file)
    photo = await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
  const h = {
    photo,
    kind,
    period,
    city,
    district,
    rooms,
    area,
    price,
    title: kind + " · " + area + " м², " + street,
    features: rooms + " комн., " + area + " м²",
    description: field("Расскажите о недвижимости") || city,
    code: crypto.randomUUID(),
    deposit: 0,
    guests: 2 * rooms,
    discount: 0,
  };
  if (save({ ads: [h, ...getState().ads] })) location.hash = "/Profile";
}
