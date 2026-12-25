// Tô sáng, ghi chú, tìm chữ trong sách. Vị trí lưu bằng số thứ tự ký tự trong chương nên đổi cỡ chữ, đổi máy vẫn đúng chỗ.
// Vẽ bằng CSS Custom Highlight (không sửa nội dung sách); trình duyệt cũ không có thì vẫn xem được trong danh sách.
const HL = typeof Highlight !== 'undefined' && window.CSS?.highlights;
export const canPaint = !!HL;

export function offsetIn(sec, node, off) { const r = document.createRange(); r.selectNodeContents(sec); try { r.setEnd(node, off); } catch { return 0; } return r.toString().length; }
export function rangeIn(sec, start, end) {
  const w = document.createTreeWalker(sec, NodeFilter.SHOW_TEXT), r = document.createRange(); let n, at = 0, on = false;
  while ((n = w.nextNode())) {
    const l = n.data.length;
    if (!on && at + l > start) { r.setStart(n, start - at); on = true; }
    if (on && at + l >= end) { r.setEnd(n, Math.max(0, end - at)); return r; }
    at += l;
  }
  return on ? (r.setEnd(sec, sec.childNodes.length), r) : null;
}
// chữ người đọc nhìn thấy trong khoảng start–end của chương (bỏ phần sách giấu)
const GIAU = '[data-an="1"],[data-an="v"]';
export function chuThay(sec, start, end) {
  const ngat = chuNgat(sec); let n, at = 0, t = '';
  while (at < end && (n = ngat())) { const d = n.node.data; if (at + d.length > start && !n.node.parentElement.closest(GIAU)) t += (n.moi && t && !/\s$/.test(t) ? '\n' : '') + d.slice(Math.max(0, start - at), end - at); at += d.length; }
  return t;
}
// đi qua từng mảnh chữ; moi: mảnh này sang đoạn khác (hoặc sau chỗ xuống dòng) so với mảnh trước
const KHOI = 'p,div,li,h1,h2,h3,h4,h5,h6,blockquote,pre,td,th,dt,dd,caption,figcaption,section,article,aside,header,footer';
function chuNgat(goc) {
  const w = document.createTreeWalker(goc, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT); let cu, co = false;
  return () => { let n, br = false; while ((n = w.nextNode())) { if (n.nodeType === 1) { br ||= n.localName === 'br'; continue; } const k = n.parentElement?.closest(KHOI) || null, moi = br || co && k !== cu; cu = k; co = true; return { node: n, moi }; } return null; };
}
// đoạn đang chọn trong trang sách → [{ ch, start, end, text }], kéo qua mấy chương thì mỗi chương một đoạn
export function selected(root) {
  const s = getSelection(); if (!s || s.isCollapsed || !s.rangeCount) return null;
  const r = s.getRangeAt(0), ds = [];
  if (!root.contains(r.commonAncestorContainer)) return null;
  for (const sec of root.querySelectorAll('section.ch')) {
    if (!r.intersectsNode(sec)) continue;
    let start = sec.contains(r.startContainer) ? offsetIn(sec, r.startContainer, r.startOffset) : 0, end = sec.contains(r.endContainer) ? offsetIn(sec, r.endContainer, r.endOffset) : sec.textContent.length;
    const raw = sec.textContent.slice(start, end), t = raw.trim(); if (!t) continue;
    start += raw.indexOf(t); end = start + t.length;
    const text = chuThay(sec, start, end).trim(); if (text) ds.push({ ch: +sec.dataset.i, start, end, text });
  }
  return ds.length ? ds : null;
}
export function paint(secs, list, find) {
  if (!HL) return;
  const a = new Highlight(), b = new Highlight(), f = new Highlight();
  for (const h of list || []) { const s = secs[h.ch]; if (!s || s.classList.contains('pending')) continue; const r = rangeIn(s, h.start, h.end); if (r) (h.note ? b : a).add(r); }
  if (find) { const s = secs[find.ch], r = s && !s.classList.contains('pending') && rangeIn(s, find.start, find.end); if (r) f.add(r); }
  f.priority = 2; HL.set('to', a); HL.set('ghichu', b); HL.set('tim', f);
}
export function clearPaint() { if (HL) for (const k of ['to', 'ghichu', 'tim']) HL.delete(k); }
export function hitAt(x, y, list) {
  let node, off; const p = document.caretPositionFromPoint?.(x, y); if (p) { node = p.offsetNode; off = p.offset; } else { const r = document.caretRangeFromPoint?.(x, y); if (r) { node = r.startContainer; off = r.startOffset; } }
  const sec = node && (node.nodeType === 1 ? node : node.parentElement)?.closest('section.ch'); if (!sec) return null;
  const ch = +sec.dataset.i, at = offsetIn(sec, node, off); return (list || []).find(h => h.ch === ch && at >= h.start && at < h.end) || null;
}

// ---------- tìm chữ: gõ không dấu thì bỏ qua dấu, gõ có dấu thì đúng dấu; không phân biệt hoa thường ----------
const MARK = /[\u0300-\u036f]/;
function index(text, bare) { // chữ đã chuẩn hóa + vị trí gốc của từng ký tự
  const out = [], pos = [];
  for (let i = 0; i < text.length; i++) {
    let j = i + 1; while (j < text.length && MARK.test(text[j])) j++;
    let c = text.slice(i, j).normalize('NFC').toLowerCase(); if (bare) c = c.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); if (/\s/.test(c)) c = ' ';
    if (!(c === ' ' && out[out.length - 1] === ' ')) for (const k of c) { out.push(k); pos.push(i); }
    i = j - 1;
  }
  pos.push(text.length); return { s: out.join(''), pos };
}
// ngat: các chỗ bắt đầu đoạn mới, để câu trích trong kết quả không dính chữ của hai đoạn
export function findIn(text, query, max = 200, ngat = []) {
  const q = query.normalize('NFC').toLowerCase().trim().replace(/\s+/g, ' '); if (q.length < 2) return [];
  const bare = q === q.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'), { s, pos } = index(text, bare), res = [];
  for (let i = s.indexOf(q); i >= 0 && res.length < max; i = s.indexOf(q, i + q.length)) {
    const a = pos[i], b = pos[i + q.length - 1] + 1, e = Math.max(b, pos[i + q.length] === undefined ? b : text.slice(b, pos[i + q.length]).match(/^[\u0300-\u036f]*/)[0].length + b);
    const cat = (x, y) => { x = Math.max(0, x); let t = '', c = x; for (const k of ngat) if (k > x && k < y || k === y && y === a || k === x && x === e) { t += text.slice(c, k) + ' '; c = k; } return (t + text.slice(c, y)).replace(/\u0001+/g, ' '); };
    res.push({ start: a, end: e, pre: cat(a - 40, a), hit: text.slice(a, e), post: cat(e, e + 60) });
  }
  return res;
}
// chữ bị giấu thay bằng ký tự đệm: tìm không ra (khỏi lộ đáp án) mà vị trí các chữ sau vẫn đúng
const plainText = html => { const t = document.createElement('template'); t.innerHTML = html; for (const e of t.content.querySelectorAll(GIAU)) { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) n.data = '\u0001'.repeat(n.data.length); } const ngat = chuNgat(t.content), cho = []; let n, at = 0; while ((n = ngat())) { if (n.moi) cho.push(at); at += n.node.data.length; } return { text: t.content.textContent, ngat: cho }; };
// onHits(mảng kết quả mới, xong chưa); stop(): dừng khi người dùng gõ tiếp hoặc đóng sách
export async function searchBook(book, query, onHits, stop, max = 200) {
  let n = 0, any = false; const cache = book._text = book._text || [], ngat = book._ngat = book._ngat || [];
  const total = book.kind === 'flow' ? book.chapters.length : book.count;
  for (let i = 0; i < total && n < max; i++) {
    if (stop()) return;
    if (cache[i] === undefined) {
      if (book.kind === 'flow') { const t = plainText(book.chapters[i].html); cache[i] = t.text; ngat[i] = t.ngat; }
      else { try { const pg = await book.doc.getPage(i + 1), c = await pg.getTextContent(); cache[i] = c.items.map(x => x.str + (x.hasEOL ? ' ' : '')).join(''); } catch { cache[i] = ''; } }
    }
    if (cache[i].trim()) any = true;
    const hits = findIn(cache[i], query, max - n, ngat[i]).map(h => ({ ...h, at: i })); n += hits.length;
    if (stop()) return; if (hits.length) onHits(hits, false);
    if (i % 8 === 7) await new Promise(r => setTimeout(r));
  }
  if (!stop()) onHits([], true, any, n >= max);
}

// ---------- chuyển tiến độ sang máy khác ----------
const f0 = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim();
const nameOf = b => f0((b.name || b.path || '').split('/').pop());
export function sameBook(a, b) { return !!nameOf(a) && nameOf(a) === nameOf(b) && a.size === b.size || !!f0(a.title) && f0(a.title) === f0(b.title) && a.format === b.format && f0(a.author) === f0(b.author); }
export function exportProgress(books) {
  return { app: 'tusach', v: 1, at: Date.now(), books: books.filter(b => !b.removed && (b.pos || b.bookmarks?.length || b.highlights?.length || b.gone?.length))
    .map(b => ({ name: (b.name || b.path || '').split('/').pop(), size: b.size, title: b.title, author: b.author, format: b.format, pos: b.pos, percent: b.percent, chapter: b.chapter, lastReadAt: b.lastReadAt, done: b.done, bookmarks: b.bookmarks || [], highlights: b.highlights || [], gone: b.gone || [] })) };
}
// máy này chưa đọc gì (mới mở ngó) hoặc máy kia đọc gần hơn thì lấy vị trí máy kia; dấu trang và ghi chú gộp cả hai; cái đã xóa không quay lại
export function mergeBook(local, inc) {
  const gone = [...new Set([...(local.gone || []), ...(inc.gone || [])])].slice(-500), out = { ...local, gone };
  if (inc.pos && ((inc.lastReadAt || 0) > (local.lastReadAt || 0) || !local.percent && inc.percent > 0)) Object.assign(out, { pos: inc.pos, percent: inc.percent, chapter: inc.chapter, done: inc.done, lastReadAt: inc.lastReadAt });
  for (const k of ['bookmarks', 'highlights']) { const m = new Map((local[k] || []).map(x => [x.id, x])); for (const x of inc[k] || []) { const o = m.get(x.id); if (!o || (x.at || 0) > (o.at || 0)) m.set(x.id, x); } out[k] = [...m.values()].filter(x => !gone.includes(x.id)); }
  return out;
}
export function validPack(o) { return !!o && o.app === 'tusach' && Array.isArray(o.books) && o.books.every(b => b && typeof b === 'object' && (!b.pos || typeof b.pos === 'object') && ['bookmarks', 'highlights', 'gone'].every(k => !b[k] || Array.isArray(b[k]))); }
