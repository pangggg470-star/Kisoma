const store = {
  get(key, fallback = []) { try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); } catch { return fallback; } },
  set(key, value) { localStorage.setItem(key, JSON.stringify(value)); },
  push(key, item) { const a = store.get(key); a.push(item); store.set(key, a); return a; },
  remove(key, pred) { const a = store.get(key); const b = a.filter(x => !pred(x)); store.set(key, b); return b; }
};
const fmt = {
  money(n) { return Number(n||0).toLocaleString('th-TH', { maximumFractionDigits: 2 }); },
  dateISO() { return new Date().toISOString().slice(0,10); }
};

/* Helpers สำหรับตาราง */
function clearChild(el){ while(el.firstChild) el.removeChild(el.firstChild); }
function el(html){ const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
