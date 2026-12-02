export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'className') node.className = v;
    else if (k === 'html') node.innerHTML = v;
    else if (k === 'text') node.textContent = v;
    else if (k.startsWith('on') && typeof v === 'function') {
      node.addEventListener(k.slice(2).toLowerCase(), v);
    } else if (v !== null && v !== undefined) {
      node.setAttribute(k, v);
    }
  }
  for (const child of Array.isArray(children) ? children : [children]) {
    if (child == null) continue;
    node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
  }
  return node;
}

export function getIllustrationSvg(type) {
  const map = {
    apple: { icon: 'fa-apple-whole', color: '#EF476F', bg: '#FFE4EA' },
    fruit: { icon: 'fa-lemon', color: '#F59E0B', bg: '#FEF3C7' },
    pencil: { icon: 'fa-pencil', color: '#4361EE', bg: '#EEF2FF' },
    book: { icon: 'fa-book-open', color: '#7950D8', bg: '#F5F3FF' },
    balloon: { icon: 'fa-wand-magic-sparkles', color: '#EC4899', bg: '#FCE7F3' },
    flower: { icon: 'fa-seedling', color: '#22C55E', bg: '#DCFCE7' },
    bird: { icon: 'fa-dove', color: '#0EA5E9', bg: '#E0F2FE' },
    candy: { icon: 'fa-candy-cane', color: '#F97316', bg: '#FFEDD5' },
    toy: { icon: 'fa-puzzle-piece', color: '#8B5CF6', bg: '#EDE9FE' },
    chair: { icon: 'fa-chair', color: '#64748B', bg: '#F1F5F9' },
    car: { icon: 'fa-car-side', color: '#4361EE', bg: '#EEF2FF' },
    train: { icon: 'fa-train', color: '#0EA5E9', bg: '#E0F2FE' },
    bike: { icon: 'fa-bicycle', color: '#10B981', bg: '#D1FAE5' }
  };
  const cfg = map[type] || { icon: 'fa-magnifying-glass', color: '#4361EE', bg: '#EEF2FF' };
  return `<div style="width:76px;height:76px;border-radius:20px;background:${cfg.bg};color:${cfg.color};display:flex;align-items:center;justify-content:center;font-size:2.2rem;box-shadow:0 6px 16px rgba(0,0,0,0.08);"><i class="fa-solid ${cfg.icon}"></i></div>`;
}
