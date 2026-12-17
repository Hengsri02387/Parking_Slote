// Shared helpers
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => '$' + Number(n || 0).toFixed(2);
const pad = n => String(n).padStart(2, '0');
const hm = d => { d = new Date(d); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const sameDay = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();
function when(iso, short) {
  const d = new Date(iso), t = new Date(), tm = new Date(Date.now() + 864e5);
  const day = sameDay(d, t) ? 'Today' : sameDay(d, tm) ? 'Tomorrow' : d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  return short ? `${day} ${hm(d)}` : `${day}, ${hm(d)}`;
}
async function api(path, opts = {}) {
  const o = { method: opts.method || 'GET', headers: {}, credentials: 'same-origin' };
  if (opts.body !== undefined) { o.headers['Content-Type'] = 'application/json'; o.body = JSON.stringify(opts.body); }
  let res;
  try { res = await fetch(path, o); } catch { throw Object.assign(new Error('Can’t reach the server. Check your connection and try again.'), { status: 0 }); }
  let data = null; try { data = await res.json(); } catch {}
  if (!res.ok) throw Object.assign(new Error((data && data.error) || `Request failed (${res.status})`), { status: res.status, data });
  return data;
}
let toastTimer;
function toast(msg, bad) {
  let t = $('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; t.className = 'on' + (bad ? ' bad' : ''); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.className = '', 3200);
}
function sheet(html, { center = false, onClose } = {}) {
  closeSheet();
  const s = document.createElement('div'); s.className = 'scrim' + (center ? ' center' : ''); s.id = 'sheetScrim';
  s.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
  s.addEventListener('mousedown', e => { if (e.target === s) closeSheet(); });
  document.body.appendChild(s); s._onClose = onClose;
  const f = $('input,select,button', s); f && setTimeout(() => f.focus(), 30);
  return s;
}
function closeSheet() { const s = $('#sheetScrim'); if (s) { s.remove(); s._onClose && s._onClose(); } }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });
