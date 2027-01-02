import { parseBook, makeThumb, extOf, SUPPORTED, LATER, esc } from './formats.js';
import { FlowView, PagedView } from './views.js';
import { canPaint, selected, chuThay, paint, clearPaint, hitAt, searchBook, sameBook, exportProgress, mergeBook, validPack } from './marks.js';
import { Store, bookId, idbGet, idbPut, idbKeys } from './store.js';

const $ = s => document.querySelector(s);
const app = $('#app'), side = $('#side');
const store = new Store();
const DEF = { theme: 'eink', fs: 20, font: 'newsreader', lh: 1.7, measure: 680, justify: true, speed: 1, smooth: true, zoom: 100, side: true };
const S = () => ({ ...DEF, ...store.settings });

let filter = 'all', query = '', tab = 'toc';
let cur = null;          // { meta, book, view }
let saveT = 0, lastUI = {};

// ---------- tiện ích ----------
function toast(msg, ms = 2600, nut, fn) { const t = $('#toast'); t.textContent = msg; t.classList.toggle('act', !!nut); if (nut) { const b = document.createElement('button'); b.type = 'button'; b.textContent = nut; b.onclick = () => { t.classList.remove('on'); fn(); }; t.append(b); } t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), ms); }
const dat = (el, v) => { v = String(v); if (el.textContent !== v) el.textContent = v; }; // chữ không đổi thì không đụng trang
// xếp lại con của một khối theo danh sách, giữ nguyên phần tử nào còn dùng
function xep(cha, ds) { const giu = new Set(ds); for (const c of [...cha.childNodes]) if (!giu.has(c)) c.remove(); ds.forEach((n, i) => { if (cha.childNodes[i] !== n) cha.insertBefore(n, cha.childNodes[i] || null); }); }
const pct = x => `${x >= 1 ? 100 : Math.min(99, Math.round((x || 0) * 100))}%`; // chưa hết thì không làm tròn lên 100%
function hue(s) { let h = 0; for (const c of s || '') h = (h * 31 + c.charCodeAt(0)) % 360; return h; }
function coverHTML(m) {
  if (m.cover) return `<div class="cover"><img src="${esc(m.cover)}" alt="" decoding="async"></div>`;
  // sách không có bìa: thẻ màu + tranh, màu theo tên nên mỗi cuốn giữ nguyên một màu
  const h = hue(m.title);
  return `<div class="cover the-mau nocov" style="--mau:${Tranh.mau(h)}">${Tranh(['nguphap', 'sach', 'butlong', 'ly', 'kinh'][h % 5])}<div class="gen">${esc((m.title || '').slice(0, 60))}</div></div>`;
}
function ago(t) {
  if (!t) return '';
  const d = (Date.now() - t) / 864e5;
  if (d < 1 / 24) return 'vừa xong'; if (d < 1) return `${Math.round(d * 24)} giờ trước`; if (d < 2) return 'hôm qua';
  if (d < 30) return `${Math.round(d)} ngày trước`; return new Date(t).toLocaleDateString('vi-VN');
}
// so chữ không phân biệt hoa thường và dấu tiếng Việt: gõ “sach thu” vẫn ra “Sách thử”
const fold = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const visibleBooks = () => [...store.books.values()].filter(b => !b.hidden && !b.removed);

// lỗi kỹ thuật (thư viện zip, pdf.js…) → câu dễ hiểu
function friendly(e) {
  const m = String(e?.message || e || '');
  if (e?.name === 'QuotaExceededError' || /quota/i.test(m)) return 'bộ nhớ trình duyệt đã đầy. Hãy gỡ bớt sách rồi thử lại.';
  if (/central directory|zip file|corrupted zip|end of data/i.test(m)) return 'file bị hỏng hoặc không đúng định dạng (không giải nén được).';
  if (/InvalidPDF|Invalid PDF|PDF header/i.test(m) || e?.name === 'InvalidPDFException') return 'file PDF bị hỏng hoặc không phải PDF.';
  if (/password/i.test(m) || e?.name === 'PasswordException') return 'file PDF có mật khẩu — hãy mở khoá file trước.';
  if (/container\.xml|rootfile|reading 'getAttribute'|reading 'async'/i.test(m)) return 'file EPUB thiếu thông tin bên trong, có thể bị hỏng.';
  return m || 'lỗi không rõ';
}

// ---------- cài đặt hiển thị ----------
let kieuCu = '';
function byHour(h) {
  if (h < 6 || h >= 22) return 'toi';
  if (h >= 19) return 'xam';
  if (h >= 16) return 'chieu';
  return 'eink';
}
const lightModes = [
 [
  "eink",
  "Giấy điện tử",
  "#e3e3df",
  "#20201f",
  "giay",
  "Nền xám trung tính. Nếu thấy chói, giảm độ sáng màn hình."
 ],
 [
  "sang",
  "Phòng sáng",
  "#ffffff",
  "#1d1d1f",
  "sang",
  "Tránh để cửa sổ hoặc đèn phản chiếu trên màn hình."
 ],
 [
  "chieu",
  "Chiều muộn",
  "#eaddc6",
  "#352c24",
  "giay",
  "Giấy ngả vàng. Khi phòng tối dần, thử bật đèn dịu."
 ],
 [
  "xam",
  "Đêm có đèn",
  "#1c1c1e",
  "#e8e6e1",
  "xam",
  "Nếu chữ sáng quá, thử chế độ Phòng tối."
 ],
 [
  "toi",
  "Phòng tối",
  "#121110",
  "#bfb29d",
  "den",
  "Nếu có thể, bật đèn dịu và chỉnh độ sáng iPhone để chữ vẫn dễ đọc."
 ],
 [
  "giay",
  "Kem",
  "#f7f4ee",
  "#1f1b16",
  "giay",
  "Nền giấy ấm nhẹ."
 ],
 [
  "den",
  "Đen",
  "#000000",
  "#bdbab4",
  "den",
  "Nếu chữ bị nhòe viền, thử nền xám."
 ]
];
function lighting(key, hour = new Date().getHours()) {
  const chosen = key === 'auto' ? byHour(hour) : key;
  return lightModes.find(m => m[0] === chosen) || lightModes[0];
}

function applyLight(key) {
  const [id, name, bg, fg, base, hint] = lighting(key);
  const body = document.body;
  body.style.setProperty('--reader-bg', bg);
  body.style.setProperty('--reader-fg', fg);
  body.dataset.light = id;
  body.dataset.theme = base;
  if ($('#lightHint')) $('#lightHint').textContent = name + ' · ' + hint + (key === 'auto' ? ' Theo giờ máy · 6h giấy điện tử, 16h chiều muộn, 19h đêm có đèn, 22h phòng tối. Không đo ánh sáng phòng.' : '');
}
function refreshLight() {
  if (!document.hidden && S().theme === 'auto' && document.body.dataset.light !== byHour(new Date().getHours())) applyLight('auto');
}
document.addEventListener('visibilitychange', refreshLight);
setInterval(refreshLight, 30000);

function applySettings(relayout = true) {
  const s = S(), kieu = [s.fs, s.font, s.lh, s.measure, s.justify].join(), doi = kieu !== kieuCu; kieuCu = kieu; // chỉ đổi màu giấy, tốc độ… thì không dàn lại cả cuốn
  applyLight(s.theme);
  const r = document.documentElement.style;
  const font = s.font === 'nunito' ? "Nunito,system-ui,sans-serif" : s.font === 'lora' ? "Lora,Georgia,serif" : s.font === 'bevn' ? "'Be Vietnam Pro',system-ui,sans-serif" : s.font === 'system' ? "'Segoe UI Variable Text','Segoe UI',system-ui,sans-serif" : s.font === 'literata' ? "'Literata',Georgia,serif" : "var(--serif)";
  const apply = () => {
    r.setProperty('--fs', s.fs + 'px'); r.setProperty('--lh', s.lh); r.setProperty('--measure', s.measure + 'px');
    r.setProperty('--bookfont', font); r.setProperty('--align', s.justify ? 'justify' : 'left');
  };
  if (relayout && doi && cur?.view instanceof FlowView) cur.view.relayout(apply); else if (doi) apply();
  if (cur?.view) { cur.view.scroller.speed = s.speed; cur.view.scroller.enabled = s.smooth; }
  if (relayout && cur?.view instanceof PagedView && Math.abs(cur.view.zoom - s.zoom / 100) > 0.001) cur.view.setZoom(s.zoom / 100);
  app.classList.toggle('noside', !s.side);
  // bảng Aa
  for (const b of document.querySelectorAll('#themes .th')) b.setAttribute('aria-checked', b.dataset.v === s.theme);
  // giãn dòng cũ (1.4 / 1.6 / 1.85) vẫn giữ nguyên, chỉ sáng nút gần nhất
  const lhNear = ['1.5', '1.7', '1.9'].reduce((a, b) => Math.abs(b - s.lh) < Math.abs(a - s.lh) ? b : a);
  for (const [id, v] of [['font', s.font], ['lh', lhNear], ['speed', String(s.speed)]])
    for (const b of document.querySelectorAll(`#${id} button`)) b.setAttribute('aria-checked', b.dataset.v === v);
  $('#fs').value = s.fs; $('#fsV').textContent = s.fs + ' px';
  $('#zoom').value = s.zoom; $('#zV').textContent = s.zoom + '%';
  $('#measure').value = s.measure; $('#mV').textContent = `~${Math.round(s.measure / (s.fs * 0.5))} ký tự/dòng`;
  $('#lhV').textContent = String(s.lh).replace('.', ',');
  $('#spV').textContent = { 0.7: 'Chậm', 1: 'Vừa', 1.5: 'Nhanh' }[s.speed] || '';
  $('#eyeRest')?.setAttribute('aria-checked', !!s.eyeRest);
  $('#smooth').setAttribute('aria-checked', s.smooth); $('#justify').setAttribute('aria-checked', s.justify);
}
let eyeElapsed = 0, lastEyeTick = performance.now();
function tickEyes() {
  const now = performance.now(), delta = Math.min(5000, now - lastEyeTick);
  lastEyeTick = now;
  if (!store.settings.eyeRest) { eyeElapsed = 0; return; }
  if (document.hidden || !cur?.ready || app.dataset.view !== 'reader' || !$('#panel').hidden) return;
  eyeElapsed += delta;
  if (eyeElapsed >= 1200000 && !$('#toast').classList.contains('on')) {
    eyeElapsed = 0;
    toast('Nghỉ mắt một chút · Nhìn xa khoảng 6 m trong 20 giây.', 7000);
  }
}
document.addEventListener('visibilitychange', () => { lastEyeTick = performance.now(); });
setInterval(tickEyes, 5000);

function set(patch) { store.saveSettings(patch); applySettings(); }

// ---------- thư viện ----------
function counts() {
  const all = visibleBooks();
  dat($('#nAll'), all.length || '');
  dat($('#nReading'), all.filter(b => b.percent > 0 && !b.done).length || '');
  dat($('#nDone'), all.filter(b => b.done).length || '');
  dat($('#nMarks'), all.reduce((s, b) => s + (b.bookmarks?.length || 0) + (b.highlights?.length || 0), 0) || '');
}
function renderLibrary() {
  counts(); status();
  for (const b of document.querySelectorAll('#nav button')) b.setAttribute('aria-current', b.dataset.f === filter);
  const lib = $('#lib');
  let books = visibleBooks();
  const q = fold(query.trim());
  if (q) { const words = q.split(/\s+/); books = books.filter(b => { const t = fold(`${b.title} ${b.author}`); return words.every(w => t.includes(w)); }); }
  if (filter === 'reading') books = books.filter(b => b.percent > 0 && !b.done);
  if (filter === 'done') books = books.filter(b => b.done);
  books.sort((a, b) => (b.lastReadAt || b.addedAt || 0) - (a.lastReadAt || a.addedAt || 0));

  if (filter === 'marks') { renderMarks(lib); return; }
  if (!visibleBooks().length && !q && filter === 'all') {
    const fs = dir.supported;
    lib.innerHTML = `<div class="drop">
      ${Tranh('sach')}
      <h2>Tủ sách đang trống</h2>
      <p>${fs ? 'Kết nối một thư mục chứa ebook trên máy, app sẽ tự nhận mọi cuốn EPUB, PDF, TXT, FB2, CBZ trong đó.' : 'Kéo thả file ebook vào đây, hoặc bấm Thêm sách. Hỗ trợ EPUB, PDF, TXT, FB2 và truyện tranh CBZ.'}</p>
      <div class="row">${fs ? '<button class="btn" data-act="folder">Kết nối thư mục sách</button>' : ''}<button class="btn ${fs ? 'ghost' : ''}" data-act="add">Chọn file sách…</button></div></div>`;
    return;
  }
  const last = !q && filter === 'all' ? visibleBooks().filter(b => b.lastReadAt && !b.done).sort((a, b) => b.lastReadAt - a.lastReadAt)[0] : null;
  const title = q ? 'Kết quả tìm' : { all: 'Kệ sách', reading: 'Đang đọc', done: 'Đã đọc' }[filter];
  // giữ lại thẻ sách đã có: gõ tìm, đổi mục, đọc xong quay về chỉ dựng lại cuốn nào đổi
  if (last) {
    const k = [last.id, theKhoa(last), last.chapter, ago(last.lastReadAt)].join('\0');
    if (HERO?.khoa !== k || HERO.bia !== last.cover) HERO = Object.assign(tao(`<button class="hero" data-open="${esc(last.id)}">${coverHTML(last)}<div class="body"><div class="k">Đọc tiếp</div><h2>${esc(last.title)}</h2><div class="a">${esc(last.author || '')}</div><div class="prog"><div class="bar"><i style="width:${pct(last.percent)}"></i></div>${pct(last.percent)}</div><div class="p">${[last.chapter, ago(last.lastReadAt)].filter(Boolean).map(esc).join(' · ')}</div><span class="btn">Đọc tiếp</span></div></button>`), { khoa: k, bia: last.cover });
  }
  dat(SHEAD.firstChild, title); dat(SHEAD.children[1], `${books.length} cuốn${q ? ` khớp “${query}”` : ''}`);
  xep(GRID, books.length ? books.map(theSach) : [TRONG]);
  xep(lib, last ? [HERO, SHEAD, GRID] : [SHEAD, GRID]);
}
const tao = html => { const t = document.createElement('template'); t.innerHTML = html; return t.content.firstChild; };
const THE = new Map(), SHEAD = tao('<div class="shead"><h1></h1><span class="sub"></span><button type="button" class="sua" data-act="sua" aria-pressed="false">Sửa</button></div>'), GRID = tao('<div class="grid"></div>'), TRONG = tao('<p class="empty">Không có cuốn nào.</p>');
let HERO = null;
const theKhoa = b => [b.title, b.author, b.format, b.done, pct(b.percent)].join('\0');
function theSach(b) {
  const k = theKhoa(b), cu = THE.get(b.id); if (cu && cu.khoa === k && cu.bia === b.cover) return cu;
  const n = tao(`<div class="card"><button data-open="${esc(b.id)}">${coverHTML(b)}<span class="t">${esc(b.title)}</span><span class="a">${esc(b.author || ' ')}</span></button>
      <div class="meta"><span class="fmt">${esc((b.format || '').toUpperCase())}</span>${b.done ? 'Đã đọc' : b.percent ? `<div class="bar"><i style="width:${pct(b.percent)}"></i></div>${pct(b.percent)}` : 'Chưa đọc'}</div>
      <button class="x" data-del="${esc(b.id)}" aria-label="Gỡ khỏi thư viện" title="Gỡ khỏi thư viện">✕</button></div>`);
  THE.set(b.id, Object.assign(n, { khoa: k, bia: b.cover })); return n;
}
function renderMarks(lib) {
  const items = [];
  for (const b of visibleBooks()) { for (const m of b.bookmarks || []) items.push({ b, m }); for (const h of b.highlights || []) items.push({ b, m: h, hl: true }); }
  items.sort((x, y) => y.m.at - x.m.at);
  lib.innerHTML = `<div class="shead"><h1>Đánh dấu</h1><span class="sub">${items.length} bookmark và đoạn tô sáng</span></div><div class="marks">${items.map(({ b, m, hl }) =>
    `<button class="mk" data-open="${esc(b.id)}" data-${hl ? 'hl' : 'mark'}="${esc(m.id)}">${coverHTML(b)}<div><b>${esc(b.title)}</b><span${hl ? ' class="q"' : ''}>${esc(hl ? m.text : m.snippet || m.label || '')}</span>${m.note ? `<span class="nt">${esc(m.note)}</span>` : ''}<small>${esc(m.label || '')} · ${pct(m.pct)} · ${ago(m.at)}</small></div></button>`).join('') || '<p class="empty">Chưa có gì. Khi đọc, bấm biểu tượng bookmark, hoặc chọn một đoạn chữ rồi bấm Tô sáng.</p>'}</div>`;
}

// ---------- thanh bên ----------
function renderSide() {
  const c = $('#cur');
  const m = cur?.meta;
  c.hidden = !m;
  $('#tabs').hidden = !cur;
  if (m) c.innerHTML = `${coverHTML(m)}<div style="flex:1"><div class="t">${esc(m.title)}</div><div class="a">${esc(m.author || (m.format || '').toUpperCase())}</div><div class="bar"><i id="curBar" style="width:${pct(m.percent)}"></i></div><div class="p" id="curP">${pct(m.percent)}</div></div>`;
  for (const b of document.querySelectorAll('#tabs button')) b.setAttribute('aria-selected', b.dataset.t === tab);
  renderSideList();
}
function renderSideList() {
  const list = $('#list'); $('#findBox').hidden = !cur || tab !== 'find';
  if (!cur) { list.replaceChildren(); return; }
  if (tab === 'toc') {
    const toc = cur.book.toc || [];
    let so = 0;
    list.innerHTML = toc.length ? toc.map((t, i) => `<button class="d${Math.min(t.depth, 2)}" data-toc="${i}"><span class="num">${t.depth ? '' : ++so}</span><span>${esc(t.label)}</span></button>`).join('')
      : '<div class="empty">Sách này không có mục lục.</div>';
    markToc(true);
  } else if (tab === 'find') renderFind();
  else {
    const bms = [...(cur.meta.bookmarks || []), ...(cur.meta.highlights || []).map(h => ({ ...h, hl: true }))].sort((a, b) => a.pct - b.pct);
    list.innerHTML = bms.map(m => m.hl ? `<button class="bm" data-hl="${esc(m.id)}"><span class="q">${esc(m.text)}</span>${m.note ? `<span class="nt">${esc(m.note)}</span>` : ''}<small>${esc(m.label || '')} · ${pct(m.pct)}</small></button>` : `<button class="bm" data-mark="${esc(m.id)}"><span>${esc(m.snippet || m.label || 'Bookmark')}</span><small>${esc(m.label || '')} · ${pct(m.pct)}</small></button>`).join('')
      || '<div class="empty">Chưa có bookmark hay đoạn tô sáng. Bấm biểu tượng bookmark (Ctrl B), hoặc chọn một đoạn chữ rồi bấm Tô sáng.</div>';
  }
}
function markToc(scroll, pos) {
  if (!cur || tab !== 'toc') return;
  const toc = cur.book.toc || []; if (!toc.length) return;
  pos = pos || cur.view.getPos();
  let idx = -1;
  if (cur.book.kind === 'flow') idx = cur.view.muc(pos); else toc.forEach((t, i) => { if (t.page <= pos.page) idx = i; });
  if (idx === lastUI.toc && !scroll) return;
  lastUI.toc = idx;
  for (const b of document.querySelectorAll('#list [data-toc]')) b.classList.toggle('on', +b.dataset.toc === idx);
  const on = document.querySelector('#list .on');
  if (on && !(narrow.matches && !app.classList.contains('drawer'))) on.scrollIntoView({ block: scroll ? 'center' : 'nearest' });
}

// ---------- thêm sách ----------
async function addFiles(files) {
  files = [...files];
  if (!files.length) return;
  let ok = 0, trung = 0; const hong = []; // gom lỗi, báo cùng kết quả cuối: báo từng cái thì câu sau đè mất câu trước
  for (const f of files) {
    const ext = extOf(f.name);
    if (LATER.includes(ext)) { hong.push(`${f.name}: chưa đọc được .${ext.toUpperCase()}, hãy chuyển sang EPUB bằng Calibre`); continue; }
    if (!SUPPORTED.includes(ext)) { hong.push(`${f.name}: chưa hỗ trợ định dạng này`); continue; }
    toast(`Đang thêm “${f.name}”…`, 8000);
    try {
      const bytes = await f.arrayBuffer(), van = await dauVan(bytes), cu = await timTrung(van, bytes.byteLength);
      if (cu?.removed) { store.saveBook({ ...cu, removed: false }); ok++; continue; } // cuốn đã gỡ khỏi kệ, file vẫn trong thư mục
      if (cu && cu.src === 'fs') { trung++; continue; }
      if (cu) { if (await idbGet('files', cu.id)) trung++; else { await store.putFile(cu.id, cu.name || f.name, bytes); ok++; } continue; } // còn tên trên kệ mà mất file: cất lại file
      const info = await readInfo(bytes, f.name); // đọc thử TRƯỚC khi cất: file hỏng thì không để lại gì trong máy hay thư mục
      if (dir.ready) {
        // đã kết nối thư mục: chép sách vào thư mục để sách luôn nằm trên ổ cứng
        const path = await dir.write(f.name, bytes);
        await indexFile(path, path.split('/').pop(), bytes.byteLength, info, van);
      } else {
        const id = bookId(`${f.name}|${f.size}`);
        await store.putFile(id, f.name, bytes);
        saveInfo({ id, src: 'idb', name: f.name, size: f.size, van }, info);
      }
      ok++;
    } catch (e) { console.error(e); hong.push(`${f.name}: ${friendly(e)}`); }
  }
  const daCo = !trung ? '' : trung === 1 && !ok ? 'Cuốn này đã có trên kệ.' : `${trung} cuốn đã có trên kệ.`;
  if (hong.length) toast(`${ok ? `Đã thêm ${ok} cuốn. ` : ''}${daCo && daCo + ' '}Không thêm được ${hong.length} file — ${hong.slice(0, 2).join('; ')}${hong.length > 2 ? '…' : ''}`, 9000);
  else if (daCo) toast(ok ? `Đã thêm ${ok} cuốn. ${daCo}` : daCo, 4000);
  else if (ok) toast(`Đã thêm ${ok} cuốn vào thư viện.`);
  renderLibrary();
}
// Dấu vân của nội dung file: hai file giống hệt nhau thì trùng dấu, dù khác tên
async function dauVan(bytes) { try { return [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))].slice(0, 16).map(x => x.toString(16).padStart(2, '0')).join(''); } catch { return ''; } }
// Cuốn có cùng nội dung. Sách thêm từ bản cũ chưa có dấu vân: chỉ đọc lại cuốn cùng dung lượng, một lần, rồi nhớ luôn
async function timTrung(van, size, bo) {
  if (!van) return null;
  for (const b of [...store.books.values()]) {
    if (b.id === bo || b.trung || b.hidden || b.size !== size) continue;
    if (!b.van) { try { const v = await dauVan(b.src === 'fs' ? dir.ready && await dir.read(b.path) : (await idbGet('files', b.id)).bytes); if (!v) continue; b.van = v; store.saveBook(b, 300); } catch { continue; } }
    if (b.van === van) return b;
  }
  return null;
}
async function readInfo(bytes, name) {
  const book = await parseBook(bytes.slice ? bytes.slice(0) : bytes, name);
  const cover = await makeThumb(await book.coverBlob?.().catch(() => null));
  book.dispose?.();
  return { title: book.title, author: book.author, format: book.format, cover };
}
function saveInfo(base, book) {
  const old = store.books.get(base.id), cover = book.cover;
  let m = { percent: 0, bookmarks: [], addedAt: Date.now(), ...old, ...base, hidden: false, removed: false, title: book.title, author: book.author || '', format: book.format, cover: cover || old?.cover || '' };
  const wait = store.settings.later || [], hit = wait.find(x => sameBook(m, x)); // tiến độ chuyển từ máy khác tới trước khi có file sách
  if (hit) { m = mergeBook(m, hit); store.saveSettings({ later: wait.filter(x => x !== hit) }); }
  store.saveBook(m, 300);
}
async function indexFile(path, name, size, info, van, con) {
  const id = bookId('dir:' + path.toLowerCase());
  const old = store.books.get(id);
  if (old && old.size === size && old.title && !old.trung) { if (old.hidden || old.removed) store.saveBook({ ...old, hidden: false, removed: false }); return; }
  let bytes; if (!info) { bytes = await dir.read(path); van = await dauVan(bytes); }
  if (con) { // quét thư mục: file này trùng nội dung với cuốn khác?
    const cu = await timTrung(van, size, id);
    if (cu && (cu.src !== 'fs' || con.has(cu.path.toLowerCase()))) { store.saveBook({ id, src: 'fs', path, name, size, van, title: cu.title, format: cu.format, trung: cu.id, removed: true }, 300); return; } // hai bản giống nhau: chỉ hiện một
  }
  // file được đổi tên hay chuyển chỗ: giữ nguyên vị trí đọc và đánh dấu của cuốn cũ
  const xua = (!old || old.trung) && van && [...store.books.values()].find(b => b.src === 'fs' && !b.removed && b.van === van && b.size === size && (b.hidden || con && !con.has(b.path.toLowerCase())));
  info = info || await readInfo(bytes, name);
  saveInfo({ ...(xua || {}), id, src: 'fs', path, name, size, van, trung: undefined }, info); if (xua) store.removeBook(xua.id);
}
// Danh sách sách bị hỏng/mất nhưng file sách còn trong máy → dựng lại kệ sách từ các file đó
async function rebuildLibrary() {
  if (!store.corrupt && store.books.size) return;
  let n = 0;
  for (const id of await idbKeys('files')) {
    if (store.books.has(id)) continue;
    const rec = await idbGet('files', id); if (!rec) continue;
    try { saveInfo({ id, src: 'idb', name: rec.name, size: rec.bytes.byteLength, van: await dauVan(rec.bytes) }, await readInfo(rec.bytes, rec.name)); n++; } catch (e) { console.warn('rebuild', rec.name, e); }
  }
  if (n) { renderLibrary(); toast(`Đã dựng lại ${n} cuốn từ các file còn trong máy.`, 5000); }
}

// ---------- thư mục sách trên máy (Edge/Chrome: File System Access) ----------
const dir = {
  supported: 'showDirectoryPicker' in window,
  root: null, ready: false,
  async load() { if (!this.root) this.root = (await idbGet('handles', 'root')) || null; return this.root; },
  async perm(ask, mode = 'readwrite') {
    if (!this.root) return false;
    const o = { mode };
    if ((await this.root.queryPermission(o)) === 'granted') return true;
    if (!ask) return false;
    return (await this.root.requestPermission(o)) === 'granted';
  },
  async pick() {
    const h = await window.showDirectoryPicker({ id: 'tusach', mode: 'readwrite', startIn: 'documents' });
    this.root = h; await idbPut('handles', 'root', h); return h;
  },
  async list() {
    const out = [];
    const walk = async (d, pre, depth) => {
      for await (const [name, h] of d.entries()) {
        if (name.startsWith('.')) continue;
        if (h.kind === 'directory') { if (depth < 3) await walk(h, pre + name + '/', depth + 1); }
        else if (SUPPORTED.includes(extOf(name))) { const f = await h.getFile(); out.push({ path: pre + name, name, size: f.size }); }
      }
    };
    await walk(this.root, '', 0);
    return out;
  },
  async handle(path, create = false) {
    const parts = path.split('/'); let d = this.root;
    for (const p of parts.slice(0, -1)) d = await d.getDirectoryHandle(p, { create });
    return d.getFileHandle(parts[parts.length - 1], { create });
  },
  async read(path) {
    if (!(await this.load()) || !(await this.perm(true, 'read'))) throw new Error('Cần cho phép app đọc thư mục sách — bấm “Mở lại thư mục” rồi chọn Cho phép.');
    return (await (await this.handle(path)).getFile()).arrayBuffer();
  },
  // chép sách mới vào thư mục; trùng tên mà khác nội dung thì thêm số (2), (3)…
  async write(name, bytes) {
    let n = name, k = 1;
    for (;;) {
      let f = null; try { f = await (await this.handle(n)).getFile(); } catch {}
      if (!f || f.size === bytes.byteLength) break;
      n = name.replace(/(\.[^.]+)?$/, m => ` (${++k})${m}`);
    }
    const w = await (await this.handle(n, true)).createWritable();
    await w.write(bytes); await w.close();
    return n;
  },
};
store.fsRead = p => dir.read(p);

async function connectFolder(fromClick, pickNew) {
  if (!dir.supported) { toast('Trình duyệt này chưa mở được thư mục. Hãy dùng Microsoft Edge hoặc Chrome trên máy tính, hoặc bấm Thêm sách.', 4500); return; }
  try {
    if (pickNew || !(await dir.load())) { if (!fromClick) return; await dir.pick(); }
    if (!(await dir.perm(fromClick))) { dir.ready = false; setFolderUI(); return; }
    dir.ready = true;
    store.saveSettings({ folderOk: true, folder: dir.root.name });
    setFolderUI();
    await scanFolder();
  } catch (e) {
    if (e?.name === 'AbortError') return;
    console.error(e); toast(`Không mở được thư mục: ${e.message || e}`, 5000);
  }
}
function setFolderUI() {
  const has = !!dir.root;
  $('#rescan').hidden = !has;
  $('#rescan').lastChild.textContent = dir.ready ? 'Quét lại thư mục' : 'Mở lại thư mục';
  $('#folderName').textContent = has ? dir.root.name : '';
  $('#folderGo').textContent = has ? 'Đổi thư mục khác…' : 'Chọn thư mục sách…';
  status();
}
async function scanFolder() {
  const found = await dir.list(), paths = new Set(found.map(f => f.path.toLowerCase()));
  let i = 0, loi = 0;
  for (const f of found) {
    i++;
    const old = store.books.get(bookId('dir:' + f.path.toLowerCase()));
    const goc = old?.trung && store.books.get(old.trung), conGoc = goc && !goc.hidden && (goc.src !== 'fs' || paths.has(goc.path.toLowerCase()));
    if (old?.removed && (!old.trung || conGoc && old.size === f.size)) continue; // đã gỡ khỏi thư viện, hoặc là bản trùng của cuốn khác, thì không thêm lại
    if (old && old.size === f.size && old.title) { if (old.hidden) store.saveBook({ ...old, hidden: false }); continue; }
    $('#st').textContent = `Đang đọc thông tin sách ${i}/${found.length}…`;
    try { await indexFile(f.path, f.name, f.size, null, '', paths); } catch (e) { loi++; console.warn(f.path, e); }
    renderLibrary();
  }
  // sách đã bị xoá/chuyển khỏi thư mục → ẩn khỏi thư viện (hiện lại nếu chép vào lại)
  for (const b of store.books.values()) if (b.src === 'fs' && !b.hidden && !b.trung && !paths.has((b.path || '').toLowerCase())) store.saveBook({ ...b, hidden: true });
  status(); renderLibrary();
  toast(found.length ? `Thư mục “${dir.root.name}” có ${visibleBooks().filter(b => b.src === 'fs').length} cuốn sách.${loi ? ` ${loi} file không đọc được.` : ''}` : `Thư mục “${dir.root.name}” chưa có sách. Chép ebook vào đó rồi bấm Quét lại.`, 3800);
}

// ---------- mở sách ----------
let openSeq = 0; // mỗi lần mở / rời sách tăng 1; việc tải của lần mở cũ thấy số khác thì tự dừng
async function openBook(id, markId, hlId) {
  let meta = store.books.get(id);
  if (!meta) return;
  closeBook();
  const seq = openSeq;
  app.dataset.view = 'reader';
  $('#cTitle').textContent = meta.title; $('#cSub').textContent = meta.author || '';
  const scroll = $('#scroll');
  scroll.innerHTML = `<div class="loading"><div><div class="spin"></div>Đang mở sách…</div></div>`;
  try {
    const bytes = await store.readBytes(meta);
    if (seq !== openSeq) return;
    const book = await parseBook(bytes, meta.name || meta.path || meta.title);
    if (seq !== openSeq) { book.dispose?.(); return; }
    meta = theoBanMoi(store.books.get(id) || meta, book);
    const s = S();
    const opts = { onScroll: onScroll, onJump: nhay, speed: s.speed, smooth: s.smooth, zoom: s.zoom / 100, onZoom: z => set({ zoom: Math.round(z * 100) }), onRender: () => repaint() };
    const view = book.kind === 'flow' ? new FlowView(scroll, book, opts) : new PagedView(scroll, book, opts);
    cur = { meta: { ...meta }, book, view, ready: false, pos: JSON.stringify(meta.pos) }; // ready: đã nhảy tới chỗ đọc dở; trước đó chưa được lưu vị trí
    $('#panel').dataset.kind = book.kind === 'flow' ? 'flow' : 'paged';
    applySettings(false);
    if (book.kind === 'flow') view.estimate();
    buildTicks();
    renderSide();
    const mark = markId && meta.bookmarks?.find(m => m.id === markId);
    const pos = mark?.pos || meta.pos, hl = hlId && meta.highlights?.find(h => h.id === hlId);
    requestAnimationFrame(() => {
      if (cur?.view !== view) return;
      if (pos) view.goTo(pos); else view.goTo(book.kind === 'flow' ? { ch: 0, frac: 0 } : { page: 0, frac: 0 });
      if (hl) view.goToText(hl.ch, hl.start, hl.end);
      if (mark || hl) { cur.truoc = { pos: meta.pos || (book.kind === 'flow' ? { ch: 0, frac: 0 } : { page: 0, frac: 0 }), p: Math.min(.99, meta.percent || 0) }; veUI(); } // mở thẳng tới chỗ đánh dấu cũng là một cú nhảy
      cur.ready = true; datNeo(); repaint();
      // lần dựng đầu có thể đổi chiều cao các chương lân cận → căn lại một lần nữa
      setTimeout(() => { if (cur?.view === view && pos && !hl && view.pin) view.goTo(pos); onScroll(); }, 120);
      scroll.focus({ preventScroll: true });
      if (matchMedia('(hover:none)').matches) try { if (!localStorage.getItem('tusach.meo-cham')) { localStorage.setItem('tusach.meo-cham', '1'); toast('Chạm vào trang để ẩn hoặc hiện thanh công cụ.', 5000); } } catch {}
    });
  } catch (e) {
    if (seq !== openSeq) return;
    console.error(e);
    scroll.innerHTML = `<div class="loading"><div class="err"><b>Không mở được sách này</b>${esc(friendly(e))}<p><button class="btn ghost" data-act="back">Về thư viện</button></p></div></div>`;
  }
}
// Dữ liệu từ bản cũ: chỗ đánh dấu trong TXT có dấu rời, và phần trăm của sách có ảnh. Chưa ghi ngay, lần lưu sau sẽ ghi cùng
function theoBanMoi(m, book) {
  if (book.kind !== 'flow') return m;
  const f = book.tuCu, moi = p => f && p && p.n !== f.n ? f.pos(p) : p, lech = (a, b) => Math.abs((a || 0) - b) > 1e-4;
  const n = { ...m, pos: moi(m.pos) };
  if (m.bookmarks) n.bookmarks = m.bookmarks.map(b => { const pos = moi(b.pos), p = book.chapters[pos?.ch] && b.pct !== 1 ? book.pct(pos.ch, pos.frac || 0) : b.pct, chu = pos !== b.pos && f?.nhan(b, pos); return pos !== b.pos || lech(b.pct, p) ? { ...b, pos, pct: p, ...chu, ...(chu && !chu.label && { label: book.tenTai(pos.ch, pos.c) }) } : b; });
  if (m.highlights) n.highlights = m.highlights.map(h => { const x = f && h.n !== f.n ? f.doan(h) : h, p = book.pct(x.ch, x.start / Math.max(1, book.dai(Math.min(x.ch, book.chapters.length - 1)))); return x !== h || lech(h.pct, p) ? { ...x, pct: p } : h; });
  store.books.set(m.id, n); return n;
}

// ---------- nhảy trong sách ----------
// Nhảy (chú thích, mục lục, kết quả tìm, bookmark, thanh tiến độ) chỉ là xem thử: giữ chỗ cũ trong cur.truoc, có nút quay về.
// Chỗ mới thành chỗ đang đọc khi đã cuộn đọc khoảng một màn, hoặc ở lại trên 20 giây.
// Ở lại mà chưa cuộn (cur.lau): lưu chỗ mới nhưng vẫn giữ nút quay về, và chưa tính là đọc xong.
let neoT = 0;
const coBang = () => !$('#panel').hidden || app.classList.contains('drawer') || $('#hlDlg').open || !!document.querySelector('.gd-p.open');
function datNeo() {
  const c = cur; c.neo = { do: c.view.moc(), t: Date.now() }; c.lau = false; if (!c.moi) c.luu = c.view.moc();
  clearInterval(neoT); let giay = 0; // đếm từng nhịp một giây: màn tắt hay đang mở bảng thì không tính
  neoT = setInterval(() => {
    if (cur !== c || !c.neo) return clearInterval(neoT); // đã cuộn đọc, thôi đếm
    if (coBang() || c.truoc && c.view.oPhu?.()) return void (c.neo.t += 1000); // xem lời chú thích lâu mấy cũng không thành chỗ đang đọc
    if (document.hidden || !$('#scroll').clientHeight || ++giay <= 20) return;
    clearInterval(neoT);
    if (c.khac) return;
    if (c.truoc) c.lau = c.cuon = c.moi = true; else if (c.view.het()) c.doc = c.moi = true; // cuốn gọn trong một màn thì không cuộn được
    saveProgress();
  }, 1000);
}
function veUI() { $('#ve').hidden = !cur?.truoc; }
function nhay(viec) {
  if (!cur?.ready) return viec();
  const v = cur.view, lau = cur.lau; if (lau || !cur.truoc) saveProgress(true);
  const cu = !lau && cur.truoc || { pos: v.viTri(), moc: v.moc(), p: v.percent() }, cuoi = v.het(); viec();
  // nhảy ngay trong màn đang đọc thì coi như cuộn, trừ khi nhờ nhảy mà thấy được đoạn cuối sách
  const gan = cu.moc && cu.moc() < $('#scroll').clientHeight * .5 && (cuoi || !v.het());
  if (!(gan && lau)) { cur.truoc = gan ? null : cu; if (gan) cur.cuon = cur.moi = true; else cur.khac = false; }
  datNeo(); veUI(); onScroll();
}
function veCho() { const t = cur?.truoc; if (!t) return; cur.truoc = null; if (cur.lau) cur.moi = true; cur.view.goTo(t.pos); datNeo(); veUI(); onScroll(); readerFocus(); }
// người đọc đã cuộn tới đâu kể từ lúc mở sách hoặc từ cú nhảy gần nhất
function xemDoc() {
  const n = cur.neo, v = cur.view, ghim = v.dangGhim();
  // moi: đã đi thêm kể từ lần lưu gần nhất (app tự nhảy, tự dàn lại trang thì không tính)
  if (!cur.moi) { if (ghim || !cur.luu) cur.luu = v.moc(); else if (cur.luu() > 8) cur.moi = true; }
  if (!n) return;
  if (ghim) { n.do = v.moc(); return; }
  if (cur.truoc && v.oPhu?.()) { n.do = v.moc(); n.t = Date.now(); return; } // đang xem lời chú thích
  const d = n.do(), el = $('#scroll'); if (d > 8) cur.cuon = true;
  if (d >= el.clientHeight * .8 || d > 40 && !document.hidden && Date.now() - n.t > 20000 || (cur.lau || !cur.truoc) && !cur.khac && d > 8 && v.het()) { cur.doc = true; cur.neo = null; cur.truoc = null; veUI(); }
}
// màn cảm ứng: chạm vào trang để ẩn / hiện hai thanh; bù chỗ cuộn để dòng đang đọc không nhảy
function anThanh(on) {
  if (app.classList.contains('anthanh') === on) return;
  const el = $('#scroll'), y = el.getBoundingClientRect().top, cao = el.clientHeight, st = el.scrollTop; app.classList.toggle('anthanh', on);
  el.style.setProperty('--bu', on ? el.clientHeight - cao + 'px' : '0px'); // khung cao thêm bao nhiêu thì cuối sách chừa thêm bấy nhiêu, để đang ở cuối sách cũng không nhảy
  const d = el.getBoundingClientRect().top - y; if (cur?.view && d) { cur.view.unpin?.(); cur.view.scroller.scrollTo(st + d, true); }
}
function closeBook() {
  anThanh(false);
  openSeq++;
  if (!cur) return;
  saveProgress(true); clearInterval(neoT);
  cur.view.destroy(); clearPaint(); hideSel(); FIND = { q: '', hits: [], done: true, on: null, seq: FIND.seq + 1 }; $('#find').value = '';
  cur = null; veUI();
  lastUI = {};
  $('#panel').dataset.kind = '';
}
function backToLibrary() {
  closeBook();
  app.classList.remove('drawer');
  app.dataset.view = 'library';
  $('#cTitle').textContent = 'Thư viện'; $('#cSub').textContent = '';
  renderSide(); renderLibrary();
  setTimeout(() => { if (app.dataset.view === 'library') $('#scroll').replaceChildren(); }, 400); // trả bộ nhớ của cuốn vừa đọc
}

// ---------- tiến độ, mỗi khung hình khi cuộn ----------
let uiRaf = 0;
function onScroll() {
  if (!cur || uiRaf) return;
  uiRaf = requestAnimationFrame(() => {
    uiRaf = 0;
    if (!cur) return;
    if (cur.ready) xemDoc();
    const v = cur.view, pos = v.getPos(), p = cur.truoc && v.oPhu?.(pos) ? cur.truoc.p ?? .99 : v.percent(pos), near = !!nearMark(); // xem lời chú thích: vẫn là phần trăm của chỗ đang đọc
    $('#fill').style.transform = `scaleX(${p})`;
    $('#knob').style.left = `${p * 100}%`;
    const st = v.status(pos);
    const txt = pct(p);
    if (txt !== lastUI.p) {
      lastUI.p = txt;
      $('#bLeft').innerHTML = `<b>${txt}</b>`;
      $('#scrub').setAttribute('aria-valuenow', Math.round(p * 100));
      const cb = $('#curBar'), cp = $('#curP'); if (cb) cb.style.width = txt; if (cp) cp.textContent = txt;
    }
    if (st.left !== lastUI.left) { lastUI.left = st.left; $('#bRight').textContent = st.left; }
    if (st.chapter !== lastUI.ch) { lastUI.ch = st.chapter; $('#cSub').textContent = [cur.meta.author, st.chapter].filter(Boolean).join(' · '); }
    veBm(near);
    markToc(false, pos); // dùng lại vị trí đã đọc: đọc lại sau khi vừa ghi sẽ bắt dàn trang giữa khung hình
    clearTimeout(saveT); saveT = setTimeout(() => saveProgress(), 1200);
  });
}
function saveProgress(now) {
  if (!cur || !cur.ready || !$('#scroll').clientHeight) return; // chưa tới chỗ đọc dở hoặc trang sách đang ẩn thì số đo không đúng
  xemDoc(); if (cur.truoc && !cur.lau || !cur.cuon && !cur.doc) return; // đang xem thử sau cú nhảy, hoặc mới mở ngó: giữ nguyên chỗ đã lưu
  if (cur.khac && !cur.doc) return; // cửa sổ khác vừa đọc cuốn này: đợi đọc thật ở đây rồi mới ghi
  const m = store.books.get(cur.meta.id); if (!m) return;
  const v = cur.view; if (!cur.moi && (m.done || cur.truoc || cur.khac || !v.het())) return; // không đọc thêm kể từ lần lưu trước thì không ghi lại
  const pos = v.viTri(), p = cur.truoc ? Math.min(.99, v.percent(pos, true)) : v.percent(pos); // còn nút quay về: chưa phải đọc xong
  const st = v.status(pos);
  const next = { ...m, pos, percent: p, chapter: st.chapter, lastReadAt: cur.doc || cur.lau ? Date.now() : m.lastReadAt, done: p >= 1 || m.done && p > 0.9 };
  cur.meta = next; cur.moi = cur.khac = false; cur.luu = v.moc(); cur.pos = JSON.stringify(pos);
  store.saveBook(next, now ? 0 : 1500);
}
// Dữ liệu vừa đổi từ cửa sổ khác, hoặc vừa nạp xong bìa sách. Đang đọc thì nhận theo mà không trôi khỏi chỗ đang đọc
function nhanMoi() {
  applySettings(!cur || !!cur.ready); status();
  if (!cur) return renderLibrary();
  counts(); let m = store.books.get(cur.meta.id); if (!m) return; // cửa sổ kia vừa gỡ cuốn này
  m = theoBanMoi(m, cur.book); const dau = b => JSON.stringify([b.bookmarks || [], b.highlights || []]), pos = JSON.stringify(m.pos), c = cur;
  if (pos !== c.pos) { c.pos = pos; c.khac = true; c.moi = c.cuon = c.doc = false; if (c.ready) datNeo(); }
  const doiDau = dau(m) !== dau(c.meta), doiBia = m.cover !== c.meta.cover;
  c.meta = { ...c.meta, bookmarks: m.bookmarks, highlights: m.highlights, gone: m.gone, cover: m.cover };
  if (doiDau) { repaint(); buildTicks(); lastUI.bm = null; onScroll(); if (tab === 'marks') renderSideList(); }
  if (doiBia) renderSide();
}
// chỗ đã đánh dấu nằm trong màn đang hiện
function nearMark() { return (cur?.meta.bookmarks || []).find(m => cur.view.trongMan(m.pos)); }

// ---------- bookmark ----------
function snippetAt() {
  const r = $('#scroll').getBoundingClientRect();
  for (const dy of [30, 60, 100, 160]) {
    const el = document.elementFromPoint(r.left + r.width / 2, r.top + dy);
    const blk = el?.closest?.('p,h1,h2,h3,h4,li,blockquote,div');
    const t = blk && $('#scroll').contains(blk) ? blk.innerText.replace(/\s+/g, ' ').trim() : '';
    if (t.length > 12) return t.length > 110 ? t.slice(0, 108) + '…' : t;
  }
  return '';
}
function veBm(near) { if (near === lastUI.bm) return; lastUI.bm = near; $('#bmBtn').classList.toggle('bmon', near); $('#bmBtn').setAttribute('aria-pressed', near); }
function toggleBookmark() {
  if (!cur) return;
  const v = cur.view, pos = v.viTri(), p = v.percent(pos, true), goc = store.books.get(cur.meta.id); if (!goc) return;
  const m = { ...goc }, near = nearMark();
  if (near) { m.bookmarks = (m.bookmarks || []).filter(b => b.id !== near.id); m.gone = [...(m.gone || []), near.id].slice(-500); toast('Đã bỏ bookmark'); }
  else {
    const st = v.status(pos);
    const label = cur.book.kind === 'flow' ? st.chapter || 'Bookmark' : `Trang ${pos.page + 1}${st.chapter ? ' · ' + st.chapter : ''}`;
    m.bookmarks = [...(m.bookmarks || []), { id: Date.now().toString(36), pos, pct: p, label, snippet: cur.book.kind === 'flow' ? snippetAt() : '', at: Date.now() }];
    toast('Đã bookmark vị trí này');
  }
  cur.meta = m; store.saveBook(m, 300);
  veBm(!!nearMark()); buildTicks(); onScroll(); counts();
  if (tab === 'marks') renderSideList();
}

// ---------- tô sáng và ghi chú ----------
function repaint() { if (cur?.view instanceof FlowView) paint(cur.view.secs, cur.meta.highlights, FIND.on); }
let SEL = null, selT = 0;
function hideSel() { SEL = null; $('#selbar').hidden = true; }
function onSelect() { clearTimeout(selT); selT = setTimeout(() => { if (!(cur?.view instanceof FlowView) || $('#hlDlg').open) return hideSel(); SEL = selected($('#scroll')); $('#selbar').hidden = !SEL; }, 180); }
function changeHl(fn, bo) { const goc = store.books.get(cur.meta.id); if (!goc) return; const m = { ...goc }; if (bo) m.gone = [...(m.gone || []), bo].slice(-500); m.highlights = fn([...(m.highlights || [])]); cur.meta = m; store.saveBook(m, 300); repaint(); counts(); if (tab === 'marks') renderSideList(); return m; }
function addHl(withNote) {
  if (!SEL || !cur) return; const goc = Date.now().toString(36);
  const moi = SEL.map(s => { const ch = cur.book.chapters[s.ch], len = Math.max(1, cur.view.secs[s.ch].textContent.length); return { id: 'h' + goc + Math.random().toString(36).slice(2, 5), ch: s.ch, start: s.start, end: s.end, text: s.text.slice(0, 2000), note: '', label: cur.book.tenTai(s.ch, s.start), pct: ch ? cur.book.pct(s.ch, s.start / len) : 0, at: Date.now(), ...(cur.book.tuCu && { n: cur.book.tuCu.n }) }; });
  // chồng lên đoạn đã tô: gộp thành một, giữ ghi chú cũ
  changeHl(l => moi.reduce((l, h) => { const over = l.filter(x => x.ch === h.ch && x.start < h.end && x.end > h.start); if (over.length) { h.start = Math.min(h.start, ...over.map(x => x.start)); h.end = Math.max(h.end, ...over.map(x => x.end)); h.text = chuThay(cur.view.secs[h.ch], h.start, h.end).slice(0, 2000); h.note = over.map(x => x.note).filter(Boolean).join('\n'); } return [...l.filter(x => !over.includes(x)), h]; }, l));
  getSelection().removeAllRanges(); hideSel();
  const nhieu = moi.length > 1 && `Đã tô sáng cả ${moi.length} chương, mỗi chương một đoạn.`;
  if (withNote) { editHl(moi[0].id); if (nhieu) toast(`${nhieu} Ghi chú gắn vào đoạn đầu.`, 4500); }
  else toast(!canPaint ? 'Đã lưu đoạn này trong tab Đánh dấu.' : nhieu || 'Đã tô sáng. Chạm vào đoạn đó để ghi chú hoặc xóa.', nhieu ? 4500 : undefined);
}
function editHl(id) { const h = cur?.meta.highlights?.find(x => x.id === id); if (!h) return; const d = $('#hlDlg'); d.dataset.id = id; $('#hlT').textContent = h.text; $('#hlN').value = h.note || ''; d.showModal(); }
function hlBind() {
  document.addEventListener('selectionchange', onSelect);
  $('#selbar').addEventListener('pointerdown', e => e.preventDefault()); // giữ nguyên vùng đang chọn khi bấm nút
  $('#selHl').onclick = () => addHl(false); $('#selNote').onclick = () => addHl(true);
  $('#hlSave').onclick = () => { const id = $('#hlDlg').dataset.id, note = $('#hlN').value.trim().slice(0, 2000); changeHl(l => l.map(x => x.id === id ? { ...x, note, at: Date.now() } : x)); $('#hlDlg').close(); toast(note ? 'Đã lưu ghi chú' : 'Đã lưu'); };
  $('#hlDel').onclick = () => { const id = $('#hlDlg').dataset.id, old = cur.meta.highlights.find(x => x.id === id); changeHl(l => l.filter(x => x.id !== id), id); $('#hlDlg').close(); toast(old?.note ? 'Đã xóa đoạn tô sáng và ghi chú' : 'Đã bỏ tô sáng'); };
  $('#hlX').onclick = () => $('#hlDlg').close();
  $('#hlDlg').addEventListener('click', e => { if (e.target === $('#hlDlg')) $('#hlDlg').close(); });
  let coChon = false; $('#scroll').addEventListener('pointerdown', () => { coChon = !getSelection().isCollapsed || !$('#panel').hidden; }, true);
  $('#scroll').addEventListener('click', e => {
    if (!cur?.view || coChon || !matchMedia('(hover:none)').matches || !getSelection().isCollapsed || e.target.closest('a,button') || (cur.view instanceof FlowView && cur.meta.highlights?.length && hitAt(e.clientX, e.clientY, cur.meta.highlights))) return;
    anThanh(!app.classList.contains('anthanh'));
  });
  $('#scroll').addEventListener('click', e => { if (!(cur?.view instanceof FlowView) || e.target.closest('a') || !getSelection().isCollapsed || !cur.meta.highlights?.length) return; const h = hitAt(e.clientX, e.clientY, cur.meta.highlights); if (h) editHl(h.id); });
}

// ---------- tìm trong sách ----------
let FIND = { q: '', hits: [], done: true, on: null, seq: 0 }, findT = 0;
function runFind(q) {
  FIND = { q, hits: [], done: !q || q.trim().length < 2, on: null, seq: FIND.seq + 1 }; repaint(); renderFind(); if (FIND.done || !cur || cur.book.kind === 'images') return;
  const seq = FIND.seq, book = cur.book; let t = 0;
  searchBook(book, q, (h, done, any, more) => { FIND.hits.push(...h); if (done) Object.assign(FIND, { done, any, more }); if (done || Date.now() - t > 150) { t = Date.now(); if (tab === 'find') renderFind(); } }, () => seq !== FIND.seq || cur?.book !== book);
}
function renderFind() {
  const b = cur.book, F = FIND, where = h => b.kind === 'flow' ? b.tenTai(h.at, h.start) || 'Phần ' + (h.at + 1) : 'Trang ' + (h.at + 1);
  const head = b.kind === 'images' ? 'Truyện tranh là ảnh nên không tìm chữ được.' : F.q.trim().length < 2 ? 'Gõ ít nhất 2 chữ. Không cần gõ dấu.' : !F.done ? `Đang tìm… ${F.hits.length || ''}` : F.hits.length ? `${F.more ? 'Hiện 200 kết quả đầu' : F.hits.length + ' kết quả'}` : F.any === false ? 'File PDF này là ảnh quét, không có chữ để tìm.' : `Không thấy “${F.q.trim()}”.`;
  const list = $('#list'); let d = list.firstElementChild;
  if (d?.dataset.f !== String(F.seq)) { list.innerHTML = `<div class="empty" data-f="${F.seq}"></div>`; d = list.firstElementChild; }
  dat(d, head); const co = list.childElementCount - 1; // kết quả tới dần: chỉ thêm phần mới
  if (F.hits.length > co) list.insertAdjacentHTML('beforeend', F.hits.slice(co).map((h, i) => `<button class="bm" data-hit="${co + i}"><span>…${esc(h.pre)}<mark>${esc(h.hit)}</mark>${esc(h.post)}…</span><small>${esc(where(h))}</small></button>`).join(''));
}
function goHit(i) { const h = FIND.hits[i]; if (!h || !cur) return; nhay(() => { if (cur.book.kind === 'flow') { cur.view.goToText(h.at, h.start, h.end); FIND.on = { ch: h.at, start: h.start, end: h.end }; repaint(); } else cur.view.goTo({ page: h.at, frac: 0 }); }); readerFocus(); }
function openFind() { if (!cur) return; tab = 'find'; renderSide(); if (narrow.matches) app.classList.add('drawer'); else if (app.classList.contains('noside')) { store.saveSettings({ side: true }); app.classList.remove('noside'); } $('#find').focus(); $('#find').select(); }

// ---------- chuyển vị trí đọc sang máy khác ----------
const enc = o => { const b = new TextEncoder().encode(JSON.stringify(o)); let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s); };
const dec = t => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/\s+/g, '')), c => c.charCodeAt(0))));
async function sendProgress() {
  const o = exportProgress([...store.books.values()]); if (!o.books.length) return toast('Chưa có vị trí đọc nào để chuyển.');
  const d = new Date(), name = `tu-sach-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, txt = JSON.stringify(o);
  for (const [ext, type] of [['.json', 'application/json'], ['.txt', 'text/plain']]) {
    let f; try { f = new File([txt], name + ext, { type }); if (!matchMedia('(pointer:coarse)').matches || !navigator.canShare?.({ files: [f] })) continue; } catch { continue; }
    try { await navigator.share({ files: [f] }); return toast(`Đã gửi vị trí đọc của ${o.books.length} cuốn.`); } catch (e) { if (e?.name === 'AbortError') return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.download = name + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast(`Đã tải file vị trí đọc của ${o.books.length} cuốn. Mở file này ở máy kia.`, 4500);
}
async function copyProgress() { try { await navigator.clipboard.writeText(enc(exportProgress([...store.books.values()]))); toast('Đã sao chép mã. Ở máy kia, mở “Cách khác” rồi bấm Dán mã.', 4000); } catch { toast('Không sao chép được, hãy dùng Gửi file.'); } }
function takeProgress(text) {
  let o; try { text = text.trim(); o = text.startsWith('{') ? JSON.parse(text) : dec(text); } catch {}
  if (!validPack(o)) return toast('File hoặc mã này không phải của Tủ Sách.', 4000);
  let co = 0; const doi = new Set(), ghi = b => JSON.stringify([b.pos, b.percent, b.bookmarks || [], b.highlights || []]), later = [...(store.settings.later || [])], mine = [...store.books.values()].filter(b => !b.removed);
  for (const x of o.books) { const b = mine.find(b => sameBook(b, x)); if (b) { const cu = store.books.get(b.id), moi = mergeBook(cu, x); co++; if (ghi(moi) !== ghi(cu)) doi.add(b.id); if (JSON.stringify(moi) !== JSON.stringify(cu)) store.saveBook(moi, 300); } else { const i = later.findIndex(y => sameBook(y, x)); if (i < 0) later.push(x); else later[i] = mergeBook(later[i], x); } }
  store.saveSettings({ later: later.slice(-300) }); renderLibrary();
  const w = o.books.length - co; toast((doi.size ? `Đã cập nhật ${doi.size} cuốn.` : co ? 'Không có gì mới, máy này đã có đủ.' : '') + (w ? ` ${w} cuốn chưa có trên máy này: thêm file sách vào là tự nhận đúng chỗ.` : ''), 6000);
}
function moveBind() {
  $('#mvSend').onclick = sendProgress; $('#mvCopy').onclick = copyProgress; $('#mvFile').onclick = () => $('#mvIn').click();
  $('#mvIn').addEventListener('change', async e => { const f = e.target.files[0]; e.target.value = ''; if (f) takeProgress(await f.text()); });
  $('#mvPaste').onclick = async () => { let t = ''; try { t = await navigator.clipboard.readText(); } catch {} if (!t.trim()) return toast('Chưa có mã trong bộ nhớ tạm. Sao chép mã ở máy kia trước, hoặc dùng Nhận file.', 4500); takeProgress(t); };
}

// ---------- thanh tiến độ: mốc chương, bookmark, kéo để nhảy ----------
function buildTicks() {
  if (!cur) return;
  const b = cur.book, out = [];
  if (b.kind === 'flow') {
    const tops = (b.toc || []).filter(t => t.depth === 0);
    const chs = [...new Set(tops.length ? tops.map(t => b.pct(t.ch, t.at ? t.at / b.dai(t.ch) : 0)) : b.chapters.map((_, i) => b.pct(i, 0)))];
    if (chs.length <= 80) for (const x of chs) if (x > 0) out.push(`<i class="tick" style="left:${x * 100}%"></i>`);
  } else {
    const tops = (b.toc || []).filter(t => t.depth === 0);
    if (tops.length <= 80) for (const t of tops) if (t.page > 0) out.push(`<i class="tick" style="left:${t.page / b.count * 100}%"></i>`);
  }
  for (const m of cur.meta.bookmarks || []) out.push(`<i class="bmk" style="left:${m.pct * 100}%"></i>`);
  $('#ticks').innerHTML = out.join('');
}
function scrubInit() {
  const sc = $('#scrub'), tip = $('#tip');
  const frac = e => { const r = sc.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); };
  const label = f => {
    if (!cur) return '';
    const b = cur.book;
    if (b.kind === 'flow') { const t = f * b.total; let i = 0; while (i < b.chapters.length - 1 && b.truoc[i + 1] < t) i++; return `${pct(f)} · ${b.tenTai(i, (t - b.truoc[i]) / Math.max(1, b.chapters[i].len) * b.dai(i))}`; }
    return `Trang ${Math.min(b.count, Math.floor(f * b.count) + 1)}`;
  };
  // nhãn đi theo ngón tay nhưng luôn nằm trọn trong thanh dưới
  const veTip = e => { tip.textContent = label(frac(e)); const r = sc.getBoundingClientRect(), b = $('#bb').getBoundingClientRect(), nua = tip.offsetWidth / 2 + 8; tip.style.left = `${Math.max(b.left + nua, Math.min(b.right - nua, r.left + frac(e) * r.width)) - r.left}px`; };
  sc.addEventListener('pointermove', e => { veTip(e); if (cur && sc.classList.contains('drag')) nhay(() => cur.view.goToPercent(frac(e))); });
  sc.addEventListener('pointerdown', e => { if (!cur) return; sc.setPointerCapture(e.pointerId); sc.classList.add('drag'); veTip(e); nhay(() => cur.view.goToPercent(frac(e))); });
  const end = () => { sc.classList.remove('drag'); onScroll(); };
  sc.addEventListener('pointerup', end); sc.addEventListener('pointercancel', end);
  sc.addEventListener('keydown', e => {
    if (!cur) return;
    const p = cur.view.percent(undefined, true); // theo đầu màn: đang thấy đoạn cuối vẫn lùi được
    if (e.key === 'ArrowRight') { nhay(() => cur.view.goToPercent(Math.min(1, p + 0.01))); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { nhay(() => cur.view.goToPercent(Math.max(0, p - 0.01))); e.preventDefault(); }
  });
}

// ---------- trạng thái, cài app, chạy offline ----------
function status() {
  const n = visibleBooks().length;
  const needPerm = dir.root && !dir.ready;
  $('#dot').classList.toggle('off', !!needPerm);
  dat($('#st'), dir.ready ? `${n} cuốn · thư mục “${dir.root.name}”` : needPerm ? `${n} cuốn · cần mở lại thư mục` : `${n} cuốn · lưu trong máy này`);
  $('#st').title = navigator.onLine ? 'Đang có mạng' : 'Đang offline — app vẫn dùng bình thường';
}
let installEvt = null;
async function setupApp() {
  // giữ dữ liệu bền: trình duyệt không tự xoá sách khi máy đầy
  try { await navigator.storage?.persist?.(); } catch {}
  if (dir.supported) {
    $('#folderRow').hidden = false;
    if (await dir.load()) { dir.ready = await dir.perm(false); setFolderUI(); if (dir.ready) scanFolder(); }
    else setFolderUI();
  }
  // nút "Cài thành app" khi trình duyệt cho phép
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; $('#install').hidden = false; });
  addEventListener('appinstalled', () => { $('#install').hidden = true; toast('Đã cài Tủ Sách. Từ giờ mở từ menu Start, kể cả khi không có mạng.', 4500); });
  $('#install').onclick = async () => { if (!installEvt) return; installEvt.prompt(); await installEvt.userChoice; installEvt = null; $('#install').hidden = true; };
  // mở file sách bằng "Open with → Tủ Sách" trong File Explorer
  if ('launchQueue' in window) launchQueue.setConsumer(async p => {
    if (!p.files?.length) return;
    const files = await Promise.all(p.files.map(h => h.getFile()));
    await addFiles(files);
  });
  // service worker: chạy offline + tự cập nhật
  if ('serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' });
      reg.addEventListener('updatefound', () => {
        const w = reg.installing;
        w?.addEventListener('statechange', () => { if (w.state === 'installed' && hadController) toast('Đã tải bản cập nhật mới — sẽ dùng từ lần mở app sau.', 4200); });
      });
    } catch (e) { console.warn('sw', e); }
  }
  addEventListener('online', status); addEventListener('offline', status);
}
const hadController = !!navigator.serviceWorker?.controller;

// ---------- sự kiện ----------
const CUON = {}; // chỗ đang cuộn của từng mục trong thư viện
let timT = 0;
function bind() {
  document.addEventListener('click', e => {
    const t = e.target.closest('button,[data-open]');
    if (!t) { if (!e.target.closest('#panel')) closePanel(); return; }
    if (!t.closest('#panel') && t.id !== 'aaBtn' && t.id !== 'gear') closePanel();
    if (t.dataset.del) {
      e.stopPropagation();
      if (!t.classList.contains('ask')) { t.classList.add('ask'); t.textContent = 'Gỡ?'; setTimeout(() => { t.classList.remove('ask'); t.textContent = '✕'; }, 3000); return; }
      const id = t.dataset.del, b = store.books.get(id); if (!b) return;
      if (b.src === 'fs') { store.saveBook({ ...b, removed: true }); toast('Đã ẩn khỏi thư viện (file vẫn nằm trong thư mục).', 6000, 'Hoàn tác', () => { store.saveBook({ ...b, removed: false }); renderLibrary(); status(); }); }
      else { // giữ sách và mọi đánh dấu trong bộ nhớ ít giây để bấm nhầm còn lấy lại được
        idbGet('files', id).catch(() => null).then(f => { store.removeBook(id); renderLibrary(); status(); toast('Đã gỡ khỏi thư viện.', 8000, f ? 'Hoàn tác' : '', async () => { await store.putFile(id, f.name, f.bytes); store.saveBook({ ...b, updatedAt: Date.now() }); renderLibrary(); status(); toast('Đã lấy lại sách và các đánh dấu.'); }); }); return; }
      renderLibrary(); status(); return;
    }
    if (t.dataset.open) { openBook(t.dataset.open, t.dataset.mark, t.dataset.hl); return; }
    if (t.dataset.hl && cur) { const h = cur.meta.highlights?.find(x => x.id === t.dataset.hl); if (h) nhay(() => cur.view.goToText(h.ch, h.start, h.end)); readerFocus(); return; }
    if (t.dataset.hit) { goHit(+t.dataset.hit); return; }
    if (t.dataset.toc != null && cur) {
      const it = cur.book.toc[+t.dataset.toc];
      nhay(() => { if (cur.book.kind === 'flow') cur.view.goToAnchor(it.ch, it.anchor); else cur.view.goTo({ page: it.page, frac: 0 }); });
      readerFocus(); return;
    }
    if (t.dataset.mark && cur) { const m = cur.meta.bookmarks.find(x => x.id === t.dataset.mark); if (m) nhay(() => cur.view.goTo(m.pos)); readerFocus(); return; }
    if (t.dataset.f) { const lib = $('#lib'); CUON[filter] = lib.scrollTop; filter = t.dataset.f; if (cur) backToLibrary(); else renderLibrary(); lib.scrollTop = CUON[filter] || 0; return; }
    if (t.dataset.t) { tab = t.dataset.t; renderSide(); if (tab === 'find') $('#find').focus(); return; }
    if (t.dataset.act === 'add') $('#file').click();
    if (t.dataset.act === 'folder') connectFolder(true);
    if (t.dataset.act === 'sua') { const on = GRID.classList.toggle('sua'); t.textContent = on ? 'Xong' : 'Sửa'; t.setAttribute('aria-pressed', on); return; }
    if (t.dataset.act === 'back') backToLibrary();
  });
  $('#file').addEventListener('change', e => { addFiles(e.target.files); e.target.value = ''; });
  $('#add').onclick = () => $('#file').click();
  $('#rescan').onclick = () => connectFolder(true);
  $('#back').onclick = backToLibrary;
  $('#veBtn').onclick = veCho;
  $('#cur').onclick = () => { if (cur) cur.view.goTo(cur.view.viTri()); };
  $('#toggleSide').onclick = () => {
    // màn hình hẹp: mục lục là ngăn kéo nổi; màn hình rộng: thanh bên cố định (nhớ lựa chọn)
    if (narrow.matches) { app.classList.toggle('drawer'); if (app.classList.contains('drawer')) markToc(true); return; }
    const on = !S().side, doi = () => app.classList.toggle('noside', !on); store.saveSettings({ side: on });
    if (cur?.view instanceof FlowView) cur.view.relayout(doi); else doi();
  };
  $('#scrim').onclick = () => app.classList.remove('drawer');
  // bấm chuột vào nút trên thanh công cụ / mục lục khi đang đọc: không lấy mất tiêu điểm của trang sách,
  // để Space / mũi tên vẫn lật trang thay vì bấm lại nút vừa chọn (vd. bỏ bookmark vừa đặt)
  document.addEventListener('mousedown', e => { if (cur && e.target.closest('.tb button, .side button, #scrub')) e.preventDefault(); });
  $('#q').addEventListener('input', e => { query = e.target.value; if (cur && query) return backToLibrary(); if (!timT) timT = requestAnimationFrame(() => { timT = 0; renderLibrary(); }); });
  $('#bmBtn').onclick = toggleBookmark;
  $('#fsBtn').onclick = () => { const d = document; (d.fullscreenElement ? d.exitFullscreen() : app.requestFullscreen()).catch(() => toast('Không bật được toàn màn hình ở đây.')); };
  $('#aaBtn').onclick = () => { const p = $('#panel'); p.hidden ? openPanel() : closePanel(); };
  $('#gear').onclick = () => { const p = $('#panel'); p.hidden ? openPanel() : closePanel(); };
  for (const id of ['themes', 'font', 'lh', 'speed']) $('#' + id).addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const key = { themes: 'theme', font: 'font', lh: 'lh', speed: 'speed' }[id];
    set({ [key]: key === 'lh' || key === 'speed' ? +b.dataset.v : b.dataset.v });
  });
  let rT;
  for (const id of ['fs', 'measure', 'zoom']) $('#' + id).addEventListener('input', e => {
    const v = +e.target.value;
    // cập nhật số ngay, dàn lại trang sau khi kéo xong một chút để không giật
    if (id === 'fs') $('#fsV').textContent = v + ' px'; if (id === 'zoom') $('#zV').textContent = v + '%';
    clearTimeout(rT); rT = setTimeout(() => set({ [id]: v }), 90);
  });
  $('#eyeRest')?.addEventListener('click', () => {
    eyeElapsed = 0; lastEyeTick = performance.now();
    set({ eyeRest: !S().eyeRest });
  });
  $('#smooth').onclick = () => set({ smooth: !S().smooth });
  $('#justify').onclick = () => set({ justify: !S().justify });
  $('#reset').onclick = () => { set({ theme: DEF.theme, fs: DEF.fs, font: DEF.font, lh: DEF.lh, measure: DEF.measure, justify: DEF.justify, speed: DEF.speed, smooth: DEF.smooth, zoom: DEF.zoom }); };
  $('#folderGo').onclick = () => connectFolder(true, true);
  scrubInit(); hlBind(); moveBind();
  $('#find').addEventListener('input', e => { clearTimeout(findT); const v = e.target.value; findT = setTimeout(() => runFind(v), 220); });
  $('#find').addEventListener('keydown', e => { if (e.key === 'Enter' && FIND.hits.length) { e.preventDefault(); goHit(0); } });

  // kéo thả file
  let dragN = 0;
  addEventListener('dragenter', e => { if (e.dataTransfer?.types?.includes('Files')) { dragN++; app.classList.add('dropping'); } });
  addEventListener('dragleave', () => { if (--dragN <= 0) { dragN = 0; app.classList.remove('dropping'); } });
  addEventListener('dragover', e => { if (e.dataTransfer?.types?.includes('Files')) e.preventDefault(); });
  addEventListener('drop', e => { e.preventDefault(); dragN = 0; app.classList.remove('dropping'); if (e.dataTransfer?.files?.length) { if (cur) backToLibrary(); addFiles(e.dataTransfer.files); } });

  // bàn phím
  addEventListener('keydown', e => {
    const ae = document.activeElement;
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(ae?.tagName) || ae?.isContentEditable;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f' && cur) { e.preventDefault(); openFind(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (cur) backToLibrary(); $('#q').focus(); $('#q').select(); return; }
    if (e.key === 'Escape') { if (!$('#panel').hidden) closePanel(); else if (app.classList.contains('drawer')) app.classList.remove('drawer'); else if (typing) ae.blur(); return; }
    if (!cur || typing || $('#hlDlg').open) return;
    // đang dùng bàn phím trên một nút/điều khiển (Tab tới) hoặc trong bảng cài đặt → để nút tự xử lý
    if (!(e.ctrlKey || e.metaKey) && (e.target.closest?.('#panel') || (e.target.matches?.('button,a,[role=slider],[role=tab]') && e.target.matches(':focus-visible')))) return;
    const v = cur.view, sc = v.scroller;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') { e.preventDefault(); toggleBookmark(); return; }
    if ((e.ctrlKey || e.metaKey) && (e.key === '=' || e.key === '+' || e.key === '-')) {
      e.preventDefault();
      const d = e.key === '-' ? -1 : 1;
      if (cur.book.kind === 'flow') set({ fs: Math.max(14, Math.min(30, S().fs + d)) }); else set({ zoom: Math.max(60, Math.min(300, S().zoom + d * 10)) });
      return;
    }
    if (e.target.closest?.('#scrub') || e.altKey || e.ctrlKey) return;
    const k = e.key;
    if (k === 'ArrowDown') sc.scrollBy(90); else if (k === 'ArrowUp') sc.scrollBy(-90);
    else if (k === 'PageDown' || k === 'ArrowRight' || (k === ' ' && !e.shiftKey)) v.page(1);
    else if (k === 'PageUp' || k === 'ArrowLeft' || (k === ' ' && e.shiftKey)) v.page(-1);
    else if (k === 'Home') nhay(() => v.setPin(() => 0)); else if (k === 'End') nhay(() => v.setPin(() => 1e9));
    else return;
    e.preventDefault();
  });
  addEventListener('pagehide', () => saveProgress(true));
  let tatLuc = 0; // thời gian màn tắt không tính là đã ở lại
  document.addEventListener('visibilitychange', () => { if (document.hidden) { saveProgress(true); tatLuc = Date.now(); } else { if (cur?.neo && tatLuc) cur.neo.t += Date.now() - tatLuc; tatLuc = 0; } });
}
const narrow = matchMedia('(max-width:1099px)');
// sau khi nhảy chương/bookmark: đóng ngăn kéo và trả phím (Space, mũi tên) về trang sách
function readerFocus() { app.classList.remove('drawer'); $('#scroll').focus({ preventScroll: true }); }
function openPanel() { const p = $('#panel'), t = app.dataset.view === 'library' ? 'Cài đặt' : 'Giao diện đọc'; p.querySelector('.ph b').textContent = t; p.setAttribute('aria-label', t); p.hidden = false; $('#aaBtn').setAttribute('aria-expanded', 'true'); $('#aaBtn').setAttribute('aria-pressed', 'true'); }
function closePanel() { const p = $('#panel'); if (p.hidden) return; p.hidden = true; $('#aaBtn').setAttribute('aria-expanded', 'false'); $('#aaBtn').setAttribute('aria-pressed', 'false'); }

// ---------- khởi động ----------
function saveWarn(bad) {
  $('#warn').hidden = !bad;
  if (bad) $('#warn').textContent = store.locked ? 'Danh sách sách trên máy bị hỏng. App tạm khóa lưu để không ghi đè dữ liệu cũ.' : 'Chưa lưu được: bộ nhớ trình duyệt đầy hoặc bị chặn. Vị trí đọc và bookmark mới sẽ mất khi đóng app.';
}
store.onSaveError = saveWarn;
bind();
let mayT = 0; // mỗi bìa sách đọc xong gọi một lần: gộp lại thành một lần vẽ
store.init(() => { mayT = mayT || setTimeout(() => {
  mayT = 0; nhanMoi();
}, 30); });
applySettings(false);
status();
renderLibrary();
renderSide();
if (store.locked) saveWarn(true);
rebuildLibrary();
setupApp();
