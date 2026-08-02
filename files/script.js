// Hearth & Hour — live "open now" status
// Edit the hours object below to match your real schedule (24-hour time).
const hours = {
  0: null,          // Sunday: closed (set to null) or { open: 7,  close: 14 }
  1: { open: 6, close: 16 }, // Monday
  2: { open: 6, close: 16 }, // Tuesday
  3: { open: 6, close: 16 }, // Wednesday
  4: { open: 6, close: 16 }, // Thursday
  5: { open: 6, close: 18 }, // Friday
  6: { open: 7, close: 18 }, // Saturday
};

function formatHour(h) {
  const period = h >= 12 ? 'pm' : 'am';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}${period}`;
}

function updateStatus() {
  const el = document.getElementById('status-text');
  if (!el) return;

  const now = new Date();
  const today = hours[now.getDay()];
  const currentHour = now.getHours() + now.getMinutes() / 60;

  if (!today) {
    el.textContent = 'Closed today';
    return;
  }

  if (currentHour < today.open) {
    el.textContent = `Opens at ${formatHour(today.open)}`;
  } else if (currentHour >= today.close) {
    el.textContent = 'Closed for the day';
  } else {
    el.textContent = `Open until ${formatHour(today.close)}`;
  }
}

updateStatus();
setInterval(updateStatus, 60 * 1000); // refresh every minute
