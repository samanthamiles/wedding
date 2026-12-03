
const EVENTS = [
  { name: "Engagement Party", date: "2027-02-06T16:00:00-06:00" },
  { name: "The Wedding",      date: "2027-09-23T00:00:00+01:00" },
];

(function countdown() {
  const el = document.getElementById("countdown");
  if (!el) return;

  const now = new Date();
  const next = EVENTS
    .filter(e => e.date && new Date(e.date) > now)
    .sort((a, b) => new Date(a.date) - new Date(b.date))[0];

  if (!next) {
    el.textContent = "T-MINUS: TBA";
    return;
  }

  const days = Math.ceil((new Date(next.date) - now) / 86400000);
  el.textContent = `${String(days).padStart(3, "0")} DAYS TO ${next.name.toUpperCase()}`;
})();
