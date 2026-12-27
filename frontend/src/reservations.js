import {
  getState,
  save,
  money,
  find,
  card,
  pic,
  rate,
  useStateData,
} from "./site";
export function book(h) {
  const inputs = document.querySelectorAll(".transparent-input-style-8");
  const [a, n, g] = Array.from(inputs, (x) => x.value),
    count = Number(n),
    guests = Number(g);
  const now = new Date(),
    today = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
  if (
    !a ||
    a < today ||
    a.length !== 10 ||
    !Number.isInteger(count) ||
    count < 1 ||
    count > (h.period === "month" ? 24 : 730) ||
    !Number.isInteger(guests) ||
    guests < 1 ||
    guests > h.guests
  )
    return alert(
      "Проверьте дату и срок аренды. Гостей от 1 до " + h.guests + ".",
    );
  const end = new Date(a);
  let amount = count * h.price;
  if (h.period === "month") {
    const d = end.getUTCDate();
    end.setUTCMonth(end.getUTCMonth() + count, 1);
    end.setUTCDate(
      Math.min(
        d,
        new Date(
          Date.UTC(end.getUTCFullYear(), end.getUTCMonth() + 1, 0),
        ).getUTCDate(),
      ),
    );
  } else {
    for (let i = 0; i < count; i++) {
      if (h.weekend && [5, 6].includes(end.getUTCDay()))
        amount += h.weekend - h.price;
      end.setUTCDate(end.getUTCDate() + 1);
    }
    if (count >= 7) amount -= Math.floor((amount * h.discount) / 100);
  }
  const b = end.toISOString().slice(0, 10);
  if (
    getState().trips.some(
      (t) =>
        t.code === h.code &&
        ["approved", "pending"].includes(t.status) &&
        t.a < b &&
        t.b > a,
    )
  )
    return alert("Эти даты уже заняты.");
  if (
    confirm(
      h.title +
        " · " +
        money(amount) +
        "\nЗалог отдельно — " +
        money(h.deposit) +
        "\nСохранить заявку в этом браузере? Владельцу она не отправляется.",
    ) &&
    save({
      trips: [
        { code: h.code, a, b, amount, count, guests, status: "pending" },
        ...getState().trips,
      ],
    })
  )
    location.hash = "/Profile?tab=rental_requests";
}
export function useTrips() {
  const { trips } = useStateData();
  return trips.flatMap((t, i) => {
    const h = find(t.code);
    if (!h) return [];
    const status = {
      approved: "одобрен",
      pending: "на рассмотрении",
      declined: "отклонён",
      cancelled: "отменён",
    }[t.status];
    return [
      {
        ...card(h),
        i,
        status,
        ownerComment:
          h.city + " · " + t.a + " — " + t.b + " · " + money(t.amount),
        passportInfo: [],
        propertyInfo: {
          imgContent: pic(h),
          description1: h.title,
          description2: rate(h),
          description3: h.description,
        },
        imageReservationBlockDataList: [
          t.a + " — " + t.b,
          "Гостей: " + t.guests,
          money(t.amount),
        ].map((reservationDetails, id) => ({
          id,
          reservationDetails,
          imgContent: "./assets/image_c2603420.png",
        })),
        imageReservationBlockDataList1: [
          {
            id: 1,
            currentUserFullName: status,
            imgContent1: "./assets/image_c2603420.png",
          },
        ],
      },
    ];
  });
}
export function decide(i, status) {
  save({
    trips: getState().trips.map((t, j) => (i === j ? { ...t, status } : t)),
  });
}
