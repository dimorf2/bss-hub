// Сезонные и праздничные палитры оформления.
// Новые темы добавлять сюда; даты Пасхи (православной) дописать после 2030.
const THEMES = [
  { id: "default", label: "Обычная", kind: "base", priority: 0 },
  { id: "winter", label: "❄️ Зима", kind: "season", priority: 10, range: { from: "12-01", to: "02-29" } },
  { id: "spring", label: "🌸 Весна", kind: "season", priority: 10, range: { from: "03-01", to: "05-31" } },
  { id: "summer", label: "☀️ Лето", kind: "season", priority: 10, range: { from: "06-01", to: "08-31" } },
  { id: "autumn", label: "🍂 Осень", kind: "season", priority: 10, range: { from: "09-01", to: "11-30" } },
  { id: "newyear", label: "🎄 Новый год", kind: "holiday", priority: 50, range: { from: "12-15", to: "01-15" } },
  { id: "halloween", label: "🎃 Хэллоуин", kind: "holiday", priority: 50, range: { from: "10-20", to: "11-10" } },
  {
    id: "easter",
    label: "🐣 Пасха",
    kind: "holiday",
    priority: 50,
    dates: [
      "2026-04-09..2026-04-19",
      "2027-04-29..2027-05-09",
      "2028-04-13..2028-04-23",
      "2029-04-05..2029-04-15",
      "2030-04-25..2030-05-05"
    ]
  }
];
