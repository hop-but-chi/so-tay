// Chuyển mọi định dạng về một mô hình sách chung.
// Sách dạng chữ (EPUB, FB2, TXT): { kind:'flow', title, author, chapters:[{html, len, title}], toc:[{label, ch, anchor, depth}], cover }
// Sách dạng trang (PDF, CBZ):     { kind:'pdf'|'images', title, author, ... } — được dựng bởi paged.js

const JSZip = window.JSZip;

export const SUPPORTED = ['epub', 'pdf', 'txt', 'fb2', 'cbz', 'zip'];
export const LATER = ['mobi', 'azw', 'azw3', 'prc', 'djvu'];

export function extOf(name) { const m = /\.([a-z0-9]+)$/i.exec(name || ''); return m ? m[1].toLowerCase() : ''; }

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function cleanName(name) { return name.replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ').trim(); }

// ---------- Làm sạch HTML của sách ----------
const KEEP = new Set(['p', 'div', 'span', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'em', 'i', 'strong', 'b', 'u', 's', 'sub', 'sup', 'small', 'br', 'hr',
  'blockquote', 'pre', 'code', 'ul', 'ol', 'li', 'dl', 'dt', 'dd', 'table', 'thead', 'tbody', 'tfoot', 'tr', 'td', 'th', 'caption',
  'figure', 'figcaption', 'img', 'a', 'section', 'article', 'aside', 'header', 'footer', 'ruby', 'rt', 'rp', 'cite', 'q', 'abbr', 'mark', 'del', 'ins', 'kbd', 'var', 'big']);
const DROP = new Set(['script', 'style', 'link', 'meta', 'iframe', 'object', 'embed', 'form', 'input', 'button', 'select', 'textarea', 'audio', 'video', 'canvas', 'noscript', 'template', 'head', 'title', 'base']);
const RENAME = { nav: 'div', center: 'div', main: 'div', font: 'span', tt: 'code', strike: 's' };

// ---------- CSS của sách ----------
// Không bao giờ đưa CSS của sách vào trang: chỉ đọc xem chỗ nào nghiêng, đậm, ẩn rồi đánh dấu lên đúng thẻ đó.
const THUOC = { 'font-style': v => /italic|oblique/.test(v) ? '1' : v === 'normal' ? '0' : '', 'font-weight': v => /^bold|^[6-9]00$/.test(v) ? '1' : /^(normal|lighter|[1-5]00)$/.test(v) ? '0' : '', display: v => v === 'none' ? '1' : '0', visibility: v => v === 'hidden' || v === 'collapse' ? '1' : v === 'visible' ? '0' : '' };
// tách "a, b:is(c, d)" theo dấu phẩy ngoài ngoặc
const tachChon = s => s.split(/,(?![^()[\]]*[)\]])/).map(x => x.trim()).filter(Boolean);
const doNang = s => { const t = s.replace(/(["'])(?:\\.|(?!\1).)*\1/g, ''); const n = re => (t.match(re) || []).length; return n(/#[\w-]+/g) * 10000 + n(/\.[\w-]+|\[[^\]]*\]|(?<!:):(?!:)[\w-]+/g) * 100 + n(/(^|[\s>+~])[a-z][\w-]*/gi); };
function khaiBao(style) { const ds = []; for (const p in THUOC) { const v = THUOC[p](style.getPropertyValue(p).trim()); if (v) ds.push([p, v, style.getPropertyPriority(p) ? 1 : 0]); } return ds; }
function luatCSS(text) {
  const ra = [], sheet = new CSSStyleSheet(); // tờ kiểu rời, không gắn vào trang
  try { sheet.replaceSync(text); } catch { return ra; }
  const di = rules => { for (const r of rules) {
    if (r.selectorText) { const kb = khaiBao(r.style); if (kb.length) for (const chon of tachChon(r.selectorText)) ra.push({ chon, nang: doNang(chon), kb }); }
    else if (r.cssRules && (!r.media || matchMedia(r.media.mediaText).matches)) di(r.cssRules);
  } };
  di(sheet.cssRules);
  return ra;
}
// → Map(thẻ → { thuộc tính: giá trị }) theo đúng thứ tự ưu tiên của CSS
function tinhKieu(doc, luat) {
  const ra = new Map(), tam = document.implementation.createHTMLDocument('').createElement('i');
  const dat = (el, kb, nang) => { let o = ra.get(el); if (!o) ra.set(el, o = {}); for (const [p, v, gap] of kb) { const d = gap * 1e9 + nang; if (!o[p] || d >= o[p].d) o[p] = { v, d }; } };
  for (const l of luat) { let ds; try { ds = doc.querySelectorAll(l.chon); } catch { continue; } for (const el of ds) dat(el, l.kb, l.nang); }
  for (const el of doc.querySelectorAll('[style]')) { tam.style.cssText = el.getAttribute('style'); dat(el, khaiBao(tam.style), 1e8); }
  return ra;
}
function danhDau(el, k) {
  if (!k) return;
  const tieuDe = /^H\d$/i.test(el.nodeName); // tiêu đề giữ kiểu chữ của app
  if (k['font-style'] && !tieuDe) el.setAttribute('data-ng', k['font-style'].v);
  if (k['font-weight'] && !tieuDe) el.setAttribute('data-dam', k['font-weight'].v);
  if (k.display?.v === '1') el.setAttribute('data-an', '1');
  else if (k.visibility) el.setAttribute('data-an', k.visibility.v === '1' ? 'v' : 'h');
}

// ---------- Công thức và hình vẽ ----------
// Cả hai nằm trong thẻ rỗng, lúc hiện mới dựng ở lớp riêng (shadow): không thêm chữ nào vào chương,
// nên vị trí đọc, tô sáng lưu từ trước vẫn đếm đúng từng ký tự.
const MATH = new Set('math mrow mi mn mo mtext ms mspace msup msub msubsup mfrac msqrt mroot mover munder munderover mtable mtr mtd mstyle menclose mpadded mphantom merror mmultiscripts mprescripts none'.split(' '));
const MATH_ATTR = new Set('display mathvariant stretchy fence separator lspace rspace linethickness columnalign rowalign columnspan rowspan accent accentunder displaystyle scriptlevel movablelimits largeop symmetric form width height depth notation'.split(' '));
function chepMath(n) {
  if (n.nodeType === 3) return esc(n.nodeValue);
  if (n.nodeType !== 1) return '';
  const t = n.localName.toLowerCase(), con = () => Array.from(n.childNodes).map(chepMath).join('');
  if (t === 'annotation' || t === 'annotation-xml') return '';
  if (t === 'semantics') return n.firstElementChild ? chepMath(n.firstElementChild) : '';
  if (t === 'mfenced') { // trình duyệt không vẽ thẻ này: viết lại thành ngoặc thường
    const dau = [...(n.getAttribute('separators') ?? ',').replace(/\s/g, '')], mo = x => `<mo>${esc(x)}</mo>`;
    return `<mrow>${mo(n.getAttribute('open') ?? '(')}${Array.from(n.children).map((c, i) => (i && dau.length ? mo(dau[Math.min(i - 1, dau.length - 1)]) : '') + chepMath(c)).join('')}${mo(n.getAttribute('close') ?? ')')}</mrow>`;
  }
  if (!MATH.has(t)) return con();
  const a = Array.from(n.attributes).filter(a => MATH_ATTR.has(a.name)).map(a => ` ${a.name}="${esc(a.value)}"`).join('');
  return `<${t}${a}>${con()}</${t}>`;
}
// SVG được hiện như một tấm ảnh nên mã trong đó không chạy được; vẫn lọc sạch mã, sự kiện và liên kết ngoài
function locSVG(node) {
  const svg = node.cloneNode(true), sach = v => v.replace(/@import[^;]*;?/gi, '').replace(/url\(\s*(?!["']?#)[^)]*\)/gi, 'none');
  for (const e of [svg, ...svg.getElementsByTagName('*')]) {
    if (/^(script|foreignobject|handler|listener|iframe|object|embed|audio|video|set|animate)$/i.test(e.localName)) { e.remove(); continue; }
    for (const a of Array.from(e.attributes)) {
      if (/^on/i.test(a.localName) || a.name === 'xml:base' || a.localName === 'src' || a.localName === 'href' && !/^\s*(#|data:image\/)/i.test(a.value)) e.removeAttributeNode(a);
      else if (/url\(|@import/i.test(a.value)) a.value = sach(a.value);
    }
    if (e.localName === 'style') e.textContent = sach(e.textContent);
  }
  if (!svg.querySelector('path,rect,circle,ellipse,line,polyline,polygon,text,use,image')) return '';
  const vb = (svg.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number), co = a => /^[\d.]+(px|pt|em|ex|mm|cm|in)?$/.test(svg.getAttribute(a) || '');
  if (vb.length === 4 && vb[2] > 0 && vb[3] > 0 && !(co('width') && co('height'))) { svg.setAttribute('width', vb[2]); svg.setAttribute('height', vb[3]); }
  return new XMLSerializer().serializeToString(svg);
}
function hopRieng(doc, lop, ma) { const e = doc.createElement('span'); e.className = lop; if (ma) e.setAttribute('data-ma', encodeURIComponent(ma)); return e; } // .mat: chữ báo do CSS vẽ
// dựng công thức, hình vẽ của một chương vừa hiện ra
export function dungRieng(root) {
  for (const h of root.querySelectorAll('.toan[data-ma],.hinh[data-ma]')) {
    const ma = decodeURIComponent(h.dataset.ma), lop = h.attachShadow({ mode: 'open' });
    h.removeAttribute('data-ma');
    if (h.classList.contains('toan')) { lop.innerHTML = ma; continue; }
    const img = new Image(); img.alt = 'Hình vẽ';
    img.style.cssText = 'display:block;max-width:100%;height:auto;margin:0 auto;background:#fff;border-radius:3px';
    img.onerror = () => { const m = hopRieng(document, 'mat'); if (h.id) m.id = h.id; h.replaceWith(m); };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(ma);
    lop.append(img);
  }
}

// resolveHref(href) → { ch, frag } | { url } | null ; resolveImg(src) → đường dẫn trong gói (zip) hoặc data URL
function sanitizeInto(src, dst, ctx) {
  for (const node of Array.from(src.childNodes)) {
    if (node.nodeType === 3) { dst.appendChild(dst.ownerDocument.createTextNode(node.nodeValue)); continue; }
    if (node.nodeType !== 1) continue;
    let tag = (node.localName || node.nodeName).toLowerCase();
    if (DROP.has(tag)) continue;
    const kieu = ctx.kieu?.get(node), id = node.getAttribute('id') || node.getAttribute('name'), dat = el => { if (id) el.id = `c${ctx.ch}-${id}`; danhDau(el, kieu); dst.appendChild(el); return el; };
    if (tag === 'svg') {
      const im = node.querySelector('image');
      const href = im && (im.getAttribute('href') || im.getAttributeNS('http://www.w3.org/1999/xlink', 'href') || im.getAttribute('xlink:href'));
      if (href) { // trang bìa, trang quét: svg chỉ bọc một tấm ảnh
        const img = dst.ownerDocument.createElement('img'); setImg(img, href, ctx); danhDau(img, kieu); dst.appendChild(img);
        if (node.querySelector('text') || !img.hasAttribute('src') && !img.hasAttribute('data-zip')) dat(hopRieng(dst.ownerDocument, 'mat'));
      } else { const ma = locSVG(node); dat(hopRieng(dst.ownerDocument, ma ? 'hinh' : 'mat', ma)); }
      continue;
    }
    if (tag === 'math' || tag.endsWith(':math')) {
      const dich = chepMath(node), ma = /<(mi|mn|mo|mtext|ms)\b/.test(dich) ? dich : '';
      const el = dat(hopRieng(dst.ownerDocument, ma ? 'toan' : 'mat', ma)); if (node.getAttribute('display') === 'block') el.classList.add('khoi');
      continue;
    }
    tag = RENAME[tag] || tag;
    if (!KEEP.has(tag)) { // bỏ thẻ lạ, giữ nội dung
      if (kieu) sanitizeInto(node, dat(dst.ownerDocument.createElement('span')), ctx); else sanitizeInto(node, dst, ctx);
      continue;
    }
    const el = dst.ownerDocument.createElement(tag);
    if (id) el.id = `c${ctx.ch}-${id}`;
    danhDau(el, kieu);
    if (tag === 'img') { setImg(el, node.getAttribute('src') || '', ctx); const alt = node.getAttribute('alt'); if (alt) el.alt = alt; }
    else if (tag === 'a') {
      const h = node.getAttribute('href');
      const r = h ? ctx.resolveHref(h) : null;
      if (r?.url) { el.href = r.url; el.target = '_blank'; el.rel = 'noopener'; }
      else if (r) { el.setAttribute('data-link', `${r.ch}#${r.frag || ''}`); el.href = '#'; }
    } else if (tag === 'td' || tag === 'th') {
      for (const a of ['colspan', 'rowspan']) { const v = node.getAttribute(a); if (v && /^\d+$/.test(v)) el.setAttribute(a, v); }
    } else if (tag === 'ol' || tag === 'li') { // số thứ tự do sách đặt: bắt đầu từ 5, đếm lùi, đánh bằng a, b, c
      for (const [a, dung] of tag === 'ol' ? [['start', /^\s*-?\d+\s*$/], ['type', /^[1aAiI]$/], ['reversed', /^/]] : [['value', /^\s*-?\d+\s*$/]]) { const v = node.getAttribute(a); if (v !== null && dung.test(v)) el.setAttribute(a, v.trim()); }
    }
    const align = (node.getAttribute('style') || '').match(/text-align\s*:\s*(center|right)/i) || (node.getAttribute('class') || '').match(/\b(center|right)\b/i);
    if (align && /^(p|div|h\d)$/.test(tag)) el.setAttribute('data-align', align[1].toLowerCase());
    sanitizeInto(node, el, ctx);
    dst.appendChild(el);
  }
}
function setImg(img, src, ctx) {
  const r = ctx.resolveImg(src);
  if (!r) return;
  if (r.startsWith('data:image/')) img.setAttribute('src', r);
  else img.setAttribute('data-zip', r);
  img.setAttribute('loading', 'lazy');
  img.setAttribute('decoding', 'async');
}
function textLen(html) { return html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').length; }

// ---------- Đường dẫn trong gói ----------
function dirOf(p) { const i = p.lastIndexOf('/'); return i < 0 ? '' : p.slice(0, i + 1); }
function joinPath(base, rel) {
  rel = decodeURIComponentSafe(rel.split('#')[0].split('?')[0]);
  if (/^[a-z]+:/i.test(rel)) return rel;
  const parts = (rel.startsWith('/') ? rel.slice(1) : dirOf(base) + rel).split('/');
  const out = [];
  for (const s of parts) { if (s === '..') out.pop(); else if (s && s !== '.') out.push(s); }
  return out.join('/');
}
export function decodeURIComponentSafe(s) { try { return decodeURIComponent(s); } catch { return s; } }
function parseXML(text, type = 'application/xml') {
  const d = new DOMParser().parseFromString(text, type);
  if (d.getElementsByTagName('parsererror').length) return null;
  return d;
}
// Chương EPUB viết sai cú pháp thì đọc kiểu trang web. Kiểu đó không hiểu <title/>, <a id="x"/> là thẻ đã đóng: chữ phía sau bị nuốt mất, nên thêm thẻ đóng trước
const THE_RONG = /^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/i;
const docTrang = raw => parseXML(raw, 'application/xhtml+xml') || new DOMParser().parseFromString(raw.replace(/<([a-z][\w:.-]*)((?:\s+(?:[^\s"'<>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'<>]+))?))*)\s*\/>/gi, (m, t, a) => THE_RONG.test(t) ? m : `<${t}${a}></${t}>`), 'text/html');
const byTag = (root, name) => Array.from(root.getElementsByTagNameNS('*', name));
const firstText = (root, name) => (byTag(root, name)[0]?.textContent || '').trim();

// ---------- EPUB ----------
// Sách mua có khóa: encryption.xml ghi file nào bị mã hóa. Chỉ mã hóa phông chữ thì vẫn đọc được.
const LOI_KHOA = 'sách này có khóa bản quyền nên không đọc được ở đây. Hãy đọc bằng app của nơi bán sách.';
async function chanKhoa(f) {
  const d = f && parseXML(await f.async('string')); if (!d) return;
  for (const e of byTag(d, 'EncryptedData')) {
    const kieu = byTag(e, 'EncryptionMethod')[0]?.getAttribute('Algorithm') || '', uri = byTag(e, 'CipherReference')[0]?.getAttribute('URI') || '';
    if (uri && !/idpf\.org\/2008\/embedding|adobe\.com\/pdf\/enc#RC/i.test(kieu) && !/\.(otf|ttf|ttc|woff2?|eot|dfont)$/i.test(uri.split(/[?#]/)[0])) throw new Error(LOI_KHOA);
  }
}
export async function parseEPUB(bytes, fileName) {
  const zip = await JSZip.loadAsync(bytes);
  const files = {};
  zip.forEach((p, f) => { if (!f.dir) files[p] = f; });
  const findFile = p => files[p] || files[Object.keys(files).find(k => k.toLowerCase() === p.toLowerCase())];
  await chanKhoa(findFile('META-INF/encryption.xml'));
  const container = parseXML(await findFile('META-INF/container.xml').async('string'));
  const opfPath = byTag(container, 'rootfile')[0].getAttribute('full-path');
  const opf = parseXML(await findFile(opfPath).async('string'));
  const manifest = {};
  for (const it of byTag(opf, 'item')) manifest[it.getAttribute('id')] = { href: joinPath(opfPath, it.getAttribute('href')), type: it.getAttribute('media-type') || '', props: it.getAttribute('properties') || '' };
  const title = firstText(opf, 'title') || cleanName(fileName);
  const author = byTag(opf, 'creator').map(n => n.textContent.trim()).filter(Boolean).join(', ');
  const spine = byTag(opf, 'itemref').map(i => manifest[i.getAttribute('idref')]).filter(Boolean)
    .filter(m => /html|xml/.test(m.type) || /\.x?html?$/i.test(m.href));
  const chIndex = {}; spine.forEach((m, i) => (chIndex[m.href] = i));

  // bìa
  let coverPath = Object.values(manifest).find(m => /cover-image/.test(m.props))?.href;
  if (!coverPath) {
    const metaCover = byTag(opf, 'meta').find(m => m.getAttribute('name') === 'cover');
    const id = metaCover?.getAttribute('content');
    if (id && manifest[id]) coverPath = manifest[id].href;
  }
  if (!coverPath) coverPath = Object.values(manifest).find(m => /image/.test(m.type) && /cover/i.test(m.href))?.href;

  const imgCache = {};
  const book = {
    kind: 'flow', format: 'epub', title, author, chapters: [], toc: [],
    async imageURL(p) {
      if (imgCache[p]) return imgCache[p];
      const f = findFile(p); if (!f) return '';
      const blob = await f.async('blob');
      const type = manifest[Object.keys(manifest).find(k => manifest[k].href === p)]?.type || (/\.svg$/i.test(p) ? 'image/svg+xml' : '');
      return (imgCache[p] = URL.createObjectURL(type ? new Blob([blob], { type }) : blob));
    },
    async coverBlob() { const f = coverPath && findFile(coverPath); return f ? f.async('blob') : null; },
    dispose() { for (const u of Object.values(imgCache)) URL.revokeObjectURL(u); },
  };

  // đọc file CSS (kể cả file được @import), mỗi file một lần
  const toCSS = new Map();
  const docCSS = async (path, sau = 0) => {
    if (!toCSS.has(path)) toCSS.set(path, (async () => {
      const f = findFile(path); if (!f) return [];
      const text = await f.async('string'), truoc = [];
      if (sau < 3) for (const m of text.matchAll(/@import\s+(?:url\()?\s*["']?([^"')\s;]+)/g)) truoc.push(...await docCSS(joinPath(path, m[1]), sau + 1));
      return [...truoc, ...luatCSS(text)];
    })());
    return toCSS.get(path);
  };

  for (let i = 0; i < spine.length; i++) {
    const m = spine[i];
    const f = findFile(m.href);
    if (!f) { book.chapters.push({ html: '', len: 0 }); continue; }
    const raw = await f.async('string');
    const doc = docTrang(raw);
    const body = doc.body || byTag(doc, 'body')[0] || doc.documentElement;
    const holder = document.implementation.createHTMLDocument('').createElement('div');
    const luat = [];
    for (const e of Array.from(doc.getElementsByTagName('*'))) {
      if (e.localName === 'style' && !e.closest('svg')) luat.push(...luatCSS(e.textContent));
      else if (e.localName === 'link' && /stylesheet/i.test(e.getAttribute('rel') || '') && !/alternate/i.test(e.getAttribute('rel'))) luat.push(...await docCSS(joinPath(m.href, e.getAttribute('href') || '')));
    }
    const ctx = {
      ch: i, kieu: tinhKieu(doc, luat),
      resolveHref(h) {
        if (/^(https?:)/i.test(h)) return { url: h };
        if (/^[a-z]+:/i.test(h)) return null;
        const [p, frag = ''] = h.split('#');
        const target = p ? joinPath(m.href, p) : m.href;
        const ch = chIndex[target];
        return ch === undefined ? null : { ch, frag };
      },
      resolveImg(s) { if (!s) return null; if (/^data:image\//i.test(s)) return s; return /^[a-z]+:/i.test(s) ? null : joinPath(m.href, s); },
    };
    sanitizeInto(body, holder, ctx);
    // CSS giấu hết cả chương thì bỏ qua phần giấu, thà hiện còn hơn trang trắng
    const thu = holder.cloneNode(true); for (const e of thu.querySelectorAll('[data-an="1"],[data-an="v"]')) e.remove();
    if (!thu.textContent.trim() && !thu.querySelector('img,.toan,.hinh') && holder.textContent.trim()) for (const e of holder.querySelectorAll('[data-an]')) e.removeAttribute('data-an');
    const html = holder.innerHTML;
    book.chapters.push({ html, len: textLen(html) });
  }

  // mục lục: EPUB3 nav hoặc EPUB2 ncx
  const navItem = Object.values(manifest).find(m => /\bnav\b/.test(m.props));
  const ncxItem = Object.values(manifest).find(m => /ncx/.test(m.type));
  const addToc = (label, href, base, depth) => {
    if (!label || !href) return;
    const [p, frag = ''] = href.split('#');
    const ch = chIndex[p ? joinPath(base, p) : base];
    if (ch !== undefined) book.toc.push({ label: label.replace(/\s+/g, ' ').trim(), ch, anchor: frag, depth });
  };
  // mục có các mục con; tên phần không có link (hoặc link hỏng) thì vẫn hiện, bấm vào tới bài đầu của phần. nhom: không tính là tên chương
  const themMuc = (label, href, base, depth, con) => {
    const n = book.toc.length; addToc(label, href, base, depth); const co = book.toc.length > n; con();
    label = label.replace(/\s+/g, ' ').trim(); if (!co && label && book.toc[n]) book.toc.splice(n, 0, { ...book.toc[n], label, depth, nhom: true });
  };
  try {
    if (navItem && findFile(navItem.href)) {
      const nd = docTrang(await findFile(navItem.href).async('string'));
      const navs = byTag(nd, 'nav');
      const nav = navs.find(n => /toc/.test(n.getAttribute('epub:type') || n.getAttributeNS('http://www.idpf.org/2007/ops', 'type') || '')) || navs[0];
      const walk = (ol, depth) => { for (const li of Array.from(ol.children).filter(c => c.localName === 'li')) {
        const con = Array.from(li.children), sub = con.find(c => c.localName === 'ol'), dau = con.filter(c => c.localName !== 'ol');
        const a = dau.flatMap(c => [c, ...byTag(c, 'a')]).find(c => c.localName === 'a' && c.getAttribute('href'));
        themMuc(a?.textContent || dau.map(c => c.textContent).join(' '), a?.getAttribute('href') || '', navItem.href, depth, () => sub && walk(sub, depth + 1));
      } };
      const ol = nav && byTag(nav, 'ol')[0]; if (ol) walk(ol, 0);
    }
    if (!book.toc.length && ncxItem && findFile(ncxItem.href)) {
      const nd = parseXML(await findFile(ncxItem.href).async('string'));
      const walk = (parent, depth) => { for (const np of Array.from(parent.children).filter(c => c.localName === 'navPoint')) {
        const nhan = Array.from(np.children).find(c => c.localName === 'navLabel'), nd = Array.from(np.children).find(c => c.localName === 'content');
        themMuc(nhan ? firstText(nhan, 'text') : '', nd?.getAttribute('src') || '', ncxItem.href, depth, () => walk(np, depth + 1));
      } };
      const map = nd && byTag(nd, 'navMap')[0]; if (map) walk(map, 0);
    }
  } catch (e) { console.warn('toc', e); }
  finishFlow(book);
  return book;
}

// ---------- FB2 ----------
export async function parseFB2(bytes, fileName) {
  const text = decodeText(bytes, true);
  const doc = parseXML(text);
  if (!doc) throw new Error('File FB2 bị lỗi cấu trúc');
  const info = byTag(doc, 'title-info')[0] || doc;
  const title = firstText(info, 'book-title') || cleanName(fileName);
  const au = byTag(info, 'author')[0];
  const author = au ? ['first-name', 'middle-name', 'last-name'].map(n => firstText(au, n)).filter(Boolean).join(' ') : '';
  const bins = {};
  for (const b of byTag(doc, 'binary')) bins[b.getAttribute('id')] = `data:${b.getAttribute('content-type') || 'image/jpeg'};base64,${b.textContent.replace(/\s+/g, '')}`;
  const imgHref = el => (el.getAttribute('l:href') || el.getAttributeNS('http://www.w3.org/1999/xlink', 'href') || el.getAttribute('href') || '').replace(/^#/, '');
  const book = { kind: 'flow', format: 'fb2', title, author, chapters: [], toc: [] };
  // Đánh số mọi phần để mục lục trỏ được vào giữa chương; link #n1 trong sách nối tới đúng chỗ khi đã biết nó nằm ở chương nào
  let ch = 0, dem = 0, chuThich = false; const noi = {};
  const ma = n => { const id = n.getAttribute('id') || n.neo; if (!id) return ''; noi[id] ??= ch; return ` id="c${ch}-${esc(id)}"`; };
  const ten = t => Array.from(t.children).map(c => c.textContent).join(' ').replace(/\s+/g, ' ').trim() || t.textContent.replace(/\s+/g, ' ').trim();
  const mucCon = (s, depth) => { // các phần có tên nằm bên trong
    const rieng = Array.from(s.children).every(c => /^(section|title|epigraph|annotation|image|empty-line)$/.test(c.localName)); // phần chỉ để gom: các phần con mới là chương
    for (const c of Array.from(s.children).filter(c => c.localName === 'section')) {
      const t = Array.from(c.children).find(x => x.localName === 'title'), label = t && ten(t); let d = depth;
      if (label) { if (!c.getAttribute('id')) c.neo = 'muc-' + ++dem; book.toc.push({ label, ch, anchor: c.getAttribute('id') || c.neo, depth, chuong: rieng }); d++; }
      mucCon(c, d);
    }
  };
  const conv = (node) => {
    let out = '';
    for (const n of Array.from(node.childNodes)) {
      if (n.nodeType === 3) { out += esc(n.nodeValue); continue; }
      if (n.nodeType !== 1) continue;
      const t = n.localName;
      const inner = () => conv(n);
      switch (t) {
        case 'p': out += `<p${ma(n)}>${inner()}</p>`; break;
        case 'title': { const h = chuThich && n.parentNode.localName === 'section' ? 'h4' : 'h2'; out += `<${h}>${Array.from(n.children).map(c => conv(c)).join('<br>') || inner()}</${h}>`; break; }
        case 'subtitle': out += `<h3>${inner()}</h3>`; break;
        case 'emphasis': out += `<em>${inner()}</em>`; break;
        case 'strong': out += `<strong>${inner()}</strong>`; break;
        case 'strikethrough': out += `<s>${inner()}</s>`; break;
        case 'sup': case 'sub': case 'code': out += `<${t}>${inner()}</${t}>`; break;
        case 'epigraph': case 'cite': out += `<blockquote>${inner()}</blockquote>`; break;
        case 'text-author': out += `<p data-align="right"><em>${inner()}</em></p>`; break;
        case 'poem': case 'stanza': out += `<div class="poem">${inner()}</div>`; break;
        case 'v': out += `<p class="v">${inner()}</p>`; break;
        case 'empty-line': out += '<br>'; break;
        case 'image': { const b = bins[imgHref(n)]; if (b) out += `<img src="${esc(b)}" loading="lazy" decoding="async">`; break; }
        case 'a': { const h = n.getAttribute('l:href') || n.getAttributeNS('http://www.w3.org/1999/xlink', 'href') || n.getAttribute('href') || ''; out += /^#./.test(h) ? `<a data-neo="${esc(h.slice(1))}">${inner()}</a>` : inner(); break; }
        case 'section': out += `<section${ma(n)}>${inner()}</section>`; break;
        case 'table': out += `<table>${inner()}</table>`; break;
        case 'tr': out += `<tr>${inner()}</tr>`; break;
        case 'td': case 'th': out += `<${t}>${inner()}</${t}>`; break;
        default: out += inner();
      }
    }
    return out;
  };
  const bodies = byTag(doc, 'body').filter(b => b.getAttribute('name') !== 'notes');
  for (const body of bodies) {
    const secs = Array.from(body.children).filter(c => c.localName === 'section');
    const pre = Array.from(body.children).filter(c => c.localName !== 'section');
    ch = book.chapters.length; if (pre.length) { const html = pre.map(conv1 => conv({ childNodes: [conv1] })).join(''); if (textLen(html) > 0 || /<img/.test(html)) book.chapters.push({ html, len: textLen(html) }); }
    for (const s of (secs.length ? secs : [body])) {
      ch = book.chapters.length; if (s.getAttribute('id')) noi[s.getAttribute('id')] ??= ch;
      const ttl = Array.from(s.children).find(c => c.localName === 'title');
      if (ttl) book.toc.push({ label: ten(ttl), ch, anchor: '', depth: 0 });
      mucCon(s, ttl ? 1 : 0);
      const html = conv(s);
      book.chapters.push({ html, len: textLen(html) });
    }
  }
  // lời chú thích: xếp sau cùng nên số thứ tự các chương cũ không đổi; phu: không tính vào phần trăm đã đọc
  if (book.chapters.length) for (const body of byTag(doc, 'body').filter(b => b.getAttribute('name') === 'notes')) {
    ch = book.chapters.length; chuThich = true; const t = Array.from(body.children).find(c => c.localName === 'title'), html = (t ? '' : '<h2>Chú thích</h2>') + conv(body);
    if (!body.textContent.trim()) continue;
    book.toc.push({ label: t && ten(t) || 'Chú thích', ch, anchor: '', depth: 0 }); book.chapters.push({ html, len: textLen(html), phu: true });
  }
  for (const c of book.chapters) c.html = c.html.replace(/<a data-neo="([^"]*)">/g, (m, id) => { const k = id.replace(/&(amp|lt|gt|quot|#39);/g, x => ({ '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" }[x])); return k in noi ? `<a data-link="${noi[k]}#${id}" href="#">` : '<a>'; });
  const coverImg = byTag(doc, 'coverpage')[0]?.getElementsByTagNameNS('*', 'image')[0];
  const coverData = coverImg && bins[imgHref(coverImg)];
  book.coverBlob = async () => coverData ? (await fetch(coverData)).blob() : null;
  finishFlow(book);
  return book;
}

// ---------- TXT ----------
export function decodeText(bytes, xml = false) {
  const u8 = new Uint8Array(bytes);
  if (u8[0] === 0xff && u8[1] === 0xfe) return new TextDecoder('utf-16le').decode(u8);
  if (u8[0] === 0xfe && u8[1] === 0xff) return new TextDecoder('utf-16be').decode(u8);
  if (xml) {
    const head = new TextDecoder('latin1').decode(u8.slice(0, 200));
    const m = /encoding=["']([\w-]+)["']/i.exec(head);
    if (m && !/utf-?8/i.test(m[1])) { try { return new TextDecoder(m[1]).decode(u8); } catch {} }
  }
  try { return new TextDecoder('utf-8', { fatal: true }).decode(u8); }
  catch { return utf8Hong(u8) ?? new TextDecoder('windows-1258').decode(u8); } // bảng mã tiếng Việt cũ
}
// UTF-8 có vài byte hỏng hoặc bị cắt cụt: chỉ chữ hỏng thành dấu thay thế. Bảng mã cũ đọc kiểu này thì gần như chữ có dấu nào cũng hỏng → null
function utf8Hong(u8) {
  const t = new TextDecoder('utf-8').decode(u8); let hong = 0, lanh = 0; for (const c of t) if (c === '\ufffd') hong++; else if (c > '\x7f') lanh++;
  return hong && lanh >= hong * 5 ? t : null;
}
// Bảng mã TCVN3 (ABC) của phông .VnTime: byte → chữ
const TCVN3 = {};
'A1:ĂÂÊÔƠƯĐăâêôơưđ B5:àảãáạ BB:ằẳẵắ C6:ặầẩẫấậè CE:ẻẽéẹềểễếệìỉ DC:ĩíịò E1:ỏõóọồổỗốộờởỡớợù F1:ủũúụừửữứựỳỷỹýỵ'.split(' ').forEach(d => { const [dau, chu] = d.split(':'); [...chu].forEach((c, i) => { TCVN3[parseInt(dau, 16) + i] = c; }); });
const AM_TIET = /^(ngh|ng|gh|gi|kh|nh|ph|th|tr|ch|qu|[bcdđghklmnpqrstvx])?[aăâeêioôơuưy]{0,3}(ch|ng|nh|[cmnpt])?$/;
// trong các chữ có dấu, bao nhiêu phần là âm tiết tiếng Việt đúng
function doViet(text) {
  const all = text.match(/[\p{L}\p{M}]+/gu) || [], coDau = all.filter(w => /[^\x00-\x7f]/.test(w));
  const dung = coDau.filter(w => { const n = w.toLowerCase().normalize('NFD'), goc = n.replace(/[\u0300\u0301\u0303\u0309\u0323]/g, ''), b = goc.normalize('NFC'); return n.length - goc.length <= 1 && /[aăâeêioôơuưy]|đ$/.test(b) && AM_TIET.test(b); });
  return { n: coDau.length, phan: coDau.length / Math.max(1, all.length), dung: dung.length / Math.max(1, coDau.length) };
}
// Chỉ nhận là TCVN3 khi chắc chắn: không phải UTF, gần như mọi byte lạ có trong bảng mã, và đổi ra thì đúng là tiếng Việt
function docTCVN3(bytes) {
  const u8 = new Uint8Array(bytes);
  if (u8[0] === 0xff && u8[1] === 0xfe || u8[0] === 0xfe && u8[1] === 0xff) return null;
  try { new TextDecoder('utf-8', { fatal: true }).decode(u8); return null; } catch {}
  if (utf8Hong(u8) !== null) return null;
  const cu = new TextDecoder('windows-1258').decode(u8), doi = {};
  for (let b = 0x80; b < 0x100; b++) if (TCVN3[b]) doi[new TextDecoder('windows-1258').decode(new Uint8Array([b]))] = TCVN3[b];
  let trong = 0, ngoai = 0; for (const b of u8) if (b > 0xa0) TCVN3[b] ? trong++ : ngoai++;
  if (ngoai > (trong + ngoai) * 0.02) return null;
  // phông chữ hoa (.VnTimeH) dùng chung mã với chữ thường: chữ không dấu viết hoa hết thì cả từ viết hoa
  const chu = s => String(s).replace(/\S+/g, w => { const r = Array.from(w, c => doi[c] ?? c).join(''), a = w.replace(/[^A-Za-z]/g, ''); return a && a === a.toUpperCase() && (a.length > 1 || r.indexOf(a) > 0) ? r.toUpperCase() : r; });
  const text = chu(cu), moi = doViet(text.slice(0, 40000)), truoc = doViet(cu.slice(0, 40000).normalize('NFC'));
  return moi.n >= 5 && moi.phan >= 0.3 && moi.dung >= 0.85 && moi.dung > truoc.dung ? { text, cu, chu } : null;
}
// tiêu đề chương: "Chương 12", "Hồi thứ nhất", "Phần II: …", "Quyển một" — phải có SỐ hoặc chữ số đếm,
// để câu thường như "Phần lớn mọi người…", "Tập thể dục…" không bị tách thành chương
const NUMW = 'một|hai|ba|bốn|tư|năm|sáu|bảy|tám|chín|mười|mươi|mốt|lăm|trăm|nhất|cuối|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|first|second|third|last|final';
const HEAD_RE = new RegExp(`^\\s*(chương|chuong|chapter|hồi|hoi|phần|phan|quyển|quyen|tập|tap|part|mục)\\s+(thứ\\s+)?([0-9]+|[ivxlcdm]+|(?:${NUMW})(?:\\s+(?:${NUMW}))*)(?=$|[\\s:.,;!?)\\]\\-–—])(.{0,80})$`, 'i');
// dấu tiếng Việt có thể nằm rời khỏi chữ (file từ máy Mac, mã Windows cũ): ghép lại để nhận ra tiêu đề chương
export async function parseTXT(bytes, fileName) {
  const abc = docTCVN3(bytes), xuong = t => t.replace(/\r\n?/g, '\n'), chuan = decodeText(bytes);
  // file UTF-8 hỏng vài byte: bản cũ đọc cả cuốn ra chữ rác, chỗ đã lưu đếm theo chữ rác đó
  const u8 = new Uint8Array(bytes), rac = !abc && chuan.includes('\ufffd') && utf8Hong(u8) === chuan && (() => { try { new TextDecoder('utf-8', { fatal: true }).decode(u8); } catch { return true; } })();
  const tho = xuong(abc ? abc.cu : rac ? new TextDecoder('windows-1258').decode(u8) : chuan), text = abc ? xuong(abc.text) : xuong(chuan).normalize('NFC'), { chuong, toc } = chiaTXT(text);
  const book = { kind: 'flow', format: 'txt', title: cleanName(fileName), author: '', toc, chapters: chuong.map(c => { const html = c.map(htmlDoan).join(''); return { html, len: textLen(html) }; }) };
  if (text !== tho) book.tuCu = tuCu(tho, chuong, abc?.chu, rac && xuong(chuan));
  finishFlow(book);
  return book;
}
// Câu thơ, lời thoại mỗi dòng một câu: khoảng trắng nối dòng vẫn nằm trong chữ, nên số thứ tự từng chữ y như khi còn dính liền, chỗ đã lưu không lệch
const htmlDoan = d => d.k < 0 || d.h ? `<h2>${esc(d.t)}</h2>` : !d.dong ? `<p>${esc(d.t)}</p>` : d.tho ? `<p class="tho">${d.dong.map(esc).join(' <br>')}</p>` : `<div class="cum">${d.dong.map((x, i) => `<p>${esc(x)}${i < d.dong.length - 1 ? ' ' : ''}</p>`).join('')}</div>`;
// chỗ thứ i trong đoạn chữ rác của bản cũ (mỗi byte thành một chữ, byte A0 thành khoảng trắng) là chỗ nào trong đoạn đúng
function dauRac(s) {
  const ra = [], ma = new TextEncoder(); let i = 0, trang = true;
  for (const c of s) { for (const b of c === '\ufffd' ? [1] : ma.encode(c)) { const t = b === 0xa0 || b === 32; if (!t || !trang) ra.push(i); trang = t; } i += c.length; }
  return ra;
}
// Vị trí, tô sáng lưu từ trước khi ghép dấu đếm theo chữ và chương cũ → đổi sang chỗ tương ứng bây giờ
// chu: hàm đổi chữ TCVN3 (một byte vẫn là một ký tự nên vị trí trong đoạn không đổi); rac: chữ đúng của file mà bản cũ đọc ra chữ rác
function tuCu(tho, moi, chu, rac) {
  let cu, that; const noi = [], n = rac ? 2 : 1; moi.forEach((c, ch) => { let at = 0; for (const d of c) { if (d.k >= 0) noi[d.k] = { ch, at, dai: d.t.length }; at += d.t.length; } });
  const daiCh = c => c.reduce((s, d) => s + d.t.length, 0), chuMoi = (ch, a, b) => moi[ch].map(d => d.t).join('').slice(a, b);
  const trongDoan = (d, off) => {
    if (chu) return Math.min(off, d.t.length); if (!rac) return d.t.slice(0, off).normalize('NFC').length;
    if (!that) { that = []; for (const c of chiaTXT(rac).chuong) for (const d of c) if (d.k >= 0) that[d.k] = d.t; }
    const t = that[d.k] || ''; return t.slice(0, dauRac(t)[off] ?? t.length).normalize('NFC').length;
  };
  const doi = (ch, off, cuoi) => {
    cu = cu || chiaTXT(tho).chuong; const ds = cu[Math.min(ch, cu.length - 1)]; let k = -1, trong = 0;
    for (const d of ds) { k = d.k < 0 ? k : d.k; if (d.k >= 0) trong = trongDoan(d, off); if (off < d.t.length || cuoi && off === d.t.length) { if (d.k < 0) { k = ds[ds.indexOf(d) + 1]?.k ?? k; trong = 0; } break; } off -= d.t.length; }
    const n = noi[k] || noi[0]; return { ch: n.ch, off: n.at + Math.min(trong, n.dai) };
  };
  return {
    n,
    nhan: (b, p) => chu ? { label: chu(b.label || ''), snippet: chu(b.snippet || '') } : rac ? { label: '', snippet: chuMoi(p.ch, p.c, p.c + 108) } : null,
    pos(p) { cu = cu || chiaTXT(tho).chuong; const ch = Math.min(p.ch | 0, cu.length - 1), r = doi(ch, rac && p.c >= 0 ? p.c : Math.floor((p.frac || 0) * daiCh(cu[ch]))); return { ch: r.ch, frac: r.off / Math.max(1, daiCh(moi[r.ch])), c: r.off, n }; },
    doan(h) { const a = doi(h.ch, h.start), b = doi(h.ch, h.end, true), end = b.ch === a.ch ? Math.max(b.off, a.off + 1) : daiCh(moi[a.ch]); return { ...h, ch: a.ch, start: a.off, end, text: chu ? chu(h.text) : rac ? chuMoi(a.ch, a.off, end) : h.text.normalize('NFC'), n }; },
  };
}
// Trong một khối chữ liền nhau, chỗ xuống dòng là do người viết (thơ, lời thoại, mỗi dòng một đoạn) hay chỉ vì hết bề rộng (văn xuôi ngắt ở 70–80 chữ)?
// Hết bề rộng: dòng nào cũng dài gần bằng nhau và dòng sau thường bắt đầu giữa câu. → hàm (khối) trả về 'tho', 'doan' hoặc '' (nối lại)
function kieuXuong(khoi) {
  const nhieu = khoi.filter(k => k.length > 1), dai = nhieu.flatMap(k => k.slice(0, -1).map(x => x.length)).sort((a, b) => a - b); if (!dai.length) return () => '';
  const rong = dai[Math.floor(dai.length * .9)] * .8, xet = ds => { let n = 0, dau = 0, ngan = 0; for (const k of ds) for (let i = 1; i < k.length; i++) { n++; if (!/^[\p{Ll}]/u.test(k[i])) dau++; if (k[i - 1].length + 1 + k[i].split(' ')[0].length <= rong) ngan++; } return { dau: dau / n, ngan: ngan / n }; };
  const c = xet(nhieu), giu = c.dau >= .6 || c.ngan >= .4;
  return k => {
    if (k.length < 2) return ''; const max = Math.max(...k.map(x => x.length));
    if (!giu && !(k.length > 2 && max <= rong && xet([k]).dau >= .6)) return ''; // khổ thơ chen giữa văn xuôi ngắt dòng
    return max <= 60 && !k.some(x => /^[-–—"“«•*]/.test(x)) ? 'tho' : 'doan';
  };
}
// → chuong: mỗi chương là danh sách đoạn { t: chữ, k: số thứ tự đoạn trong file (-1 = tiêu đề app tự thêm), h: là tiêu đề, dong: các dòng khi giữ chỗ xuống dòng }
function chiaTXT(text) {
  const blankRatio = (text.match(/\n\s*\n/g) || []).length / Math.max(1, (text.match(/\n/g) || []).length);
  const khoi = (blankRatio > 0.15 ? text.split(/\n\s*\n/) : text.split('\n')).map(s => s.split('\n').map(x => x.replace(/\s+/g, ' ').trim()).filter(Boolean)).filter(k => k.length), paras = khoi.map(k => k.join(' ')), xuong = kieuXuong(khoi);
  if (!paras.length) throw new Error('file không có chữ nào.');
  const chuong = [], toc = []; let cur = null;
  const push = () => { if (cur?.length) chuong.push(cur); };
  const start = (label, k = -1) => { push(); cur = []; if (label) { toc.push({ label, ch: chuong.length, anchor: '', depth: 0 }); cur.push({ t: label, k, h: true }); } };
  // số La Mã chỉ tính khi viết HOA ("Phần II"), tránh "Tập di chuyển", "Phần mix"…
  const isHead = p => { const m = HEAD_RE.exec(p); return !!m && !(/^[ivxlcdm]+$/i.test(m[3]) && m[3] !== m[3].toUpperCase()); };
  const hasHeads = paras.some(p => isHead(p));
  start(null);
  let n = 0, part = 1;
  for (const [k, p] of paras.entries()) {
    if (hasHeads && p.length < 120 && isHead(p)) { start(p, k); n = 0; continue; }
    if (!hasHeads && n >= 120) { part++; start(`Phần ${part}`); n = 0; }
    const kieu = xuong(khoi[k]); cur.push({ t: p, k, ...(kieu && { dong: khoi[k], tho: kieu === 'tho' }) }); n++;
  }
  push();
  if (!hasHeads && chuong.length > 1) toc.unshift({ label: 'Phần 1', ch: 0, anchor: '', depth: 0 });
  return { chuong, toc };
}

function finishFlow(book) {
  if (!book.chapters.length) book.chapters.push({ html: '<p><em>Sách không có nội dung đọc được.</em></p>', len: 30 });
  // mỗi ảnh tính bằng một đoạn chữ, để sách toàn ảnh vẫn có phần trăm; chu: chỉ phần chữ, để ước lượng phút đọc
  for (const c of book.chapters) { c.anh = (c.html.match(/<img\b/g) || []).length; c.toanAnh = c.anh > 0 && c.len < c.anh * 200; c.len += c.anh * ANH; }
  for (const c of book.chapters) c.khacCu = !c.anh && /data-(an|ng|dam)=|class="(toan|hinh|mat|tho|cum)/.test(c.html);
  book.truoc = []; let truoc = 0; for (const c of book.chapters) { book.truoc.push(truoc); if (!c.phu) truoc += c.len; }
  book.total = truoc || 1;
  book.pct = (ch, f) => Math.min(1, ((book.truoc[ch] || 0) + f * (book.chapters[ch]?.len || 0)) / book.total);
  book.dai = ch => { const c = book.chapters[ch]; return c.dai ??= demChu(c.html); };
  // mục lục trỏ vào giữa file (#neo): at = số ký tự đứng trước chỗ đó trong chương, 0 = ngay đầu chương
  for (const t of book.toc) {
    t.at = 0; if (!t.anchor) continue;
    const html = book.chapters[t.ch].html, cho = x => html.indexOf(` id="c${t.ch}-${esc(x)}"`); let i = cho(t.anchor); if (i < 0) { t.anchor = decodeURIComponentSafe(t.anchor); i = cho(t.anchor); }
    const dau = i > 0 ? html.slice(0, html.lastIndexOf('<', i)) : '';
    if (/<img\b/.test(dau) || dau.replace(/<[^>]*>|&nbsp;/g, '').trim()) t.at = Math.max(1, demChu(dau));
  }
  book.tops = book.toc.filter(t => !t.nhom && (!t.anchor || t.depth === 0 || t.chuong));
  // tên chương tại một chỗ; toi(mục) = đã tới mục đó chưa
  book.tenO = toi => { let ten = '', ch = -1; for (const t of book.tops) if (toi(t) && (t.ch !== ch || t.at)) { ten = t.label; ch = t.ch; } return ten; };
  book.tenTai = (ch, off) => book.tenO(t => t.ch < ch || t.ch === ch && t.at <= off);
}
const ANH = 500;
// số ký tự như textContent, tính thẳng từ HTML đã làm sạch
const demChu = html => html.replace(/<[^>]*>/g, '').replace(/&(\w+|#\d+);/g, '.').length;

// ---------- CBZ (truyện tranh) ----------
export async function parseCBZ(bytes, fileName) {
  const zip = await JSZip.loadAsync(bytes);
  const pages = [];
  zip.forEach((p, f) => { if (!f.dir && /\.(jpe?g|png|webp|gif|avif|bmp)$/i.test(p) && !/__MACOSX/.test(p)) pages.push(p); });
  pages.sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
  if (!pages.length) throw new Error('File không có ảnh trang nào');
  return {
    kind: 'images', format: 'cbz', title: cleanName(fileName), author: '', count: pages.length,
    async pageBlob(i) { return zip.file(pages[i]).async('blob'); },
    async coverBlob() { return zip.file(pages[0]).async('blob'); },
  };
}

// ---------- PDF ----------
let pdfjsPromise;
export function loadPdfjs() {
  if (!pdfjsPromise) pdfjsPromise = import(new URL('../vendor/pdf.min.mjs', import.meta.url).href).then(m => {
    m.GlobalWorkerOptions.workerSrc = new URL('../vendor/pdf.worker.min.mjs', import.meta.url).href;
    return m;
  });
  return pdfjsPromise;
}
export async function parsePDF(bytes, fileName) {
  const pdfjs = await loadPdfjs();
  const doc = await pdfjs.getDocument({ data: new Uint8Array(bytes), isEvalSupported: false, disableFontFace: false }).promise;
  let title = '', author = '';
  try { const md = await doc.getMetadata(); title = (md.info?.Title || '').trim(); author = (md.info?.Author || '').trim(); } catch {}
  if (!title || /^untitled|microsoft word|^\s*$/i.test(title)) title = cleanName(fileName);
  let toc = [];
  try {
    const outline = await doc.getOutline();
    const walk = async (items, depth) => { for (const it of items || []) {
      let page = null;
      try {
        let dest = it.dest; if (typeof dest === 'string') dest = await doc.getDestination(dest);
        if (Array.isArray(dest)) page = await doc.getPageIndex(dest[0]);
      } catch {}
      if (page !== null) toc.push({ label: it.title.trim(), page, depth });
      if (depth < 2) await walk(it.items, depth + 1);
    } };
    await walk(outline, 0);
  } catch {}
  const first = await doc.getPage(1);
  const vp = first.getViewport({ scale: 1 });
  return {
    kind: 'pdf', format: 'pdf', title, author, count: doc.numPages, doc, toc, aspect: vp.height / vp.width,
    async coverBlob() {
      const v = first.getViewport({ scale: 360 / vp.width });
      const c = document.createElement('canvas'); c.width = v.width; c.height = v.height;
      await first.render({ canvasContext: c.getContext('2d'), viewport: v }).promise;
      return new Promise(r => c.toBlob(r, 'image/jpeg', 0.82));
    },
    dispose() { doc.destroy(); },
  };
}

export async function parseBook(bytes, fileName) {
  const ext = extOf(fileName);
  if (ext === 'epub') return parseEPUB(bytes, fileName);
  if (ext === 'pdf') return parsePDF(bytes, fileName);
  if (ext === 'fb2') return parseFB2(bytes, fileName);
  if (ext === 'txt') return parseTXT(bytes, fileName);
  if (ext === 'cbz' || ext === 'zip') return parseCBZ(bytes, fileName);
  if (LATER.includes(ext)) throw new Error(`Định dạng .${ext} sẽ có ở bản sau. Tạm thời hãy chuyển sang EPUB bằng Calibre (miễn phí).`);
  throw new Error(`Chưa hỗ trợ định dạng .${ext || '?'}`);
}

// Ảnh bìa nhỏ (data URL JPEG ~ 240px) để lưu kèm thông tin sách
export async function makeThumb(blob, w = 240) {
  if (!blob) return '';
  try {
    const bmp = await createImageBitmap(blob);
    const h = Math.round(w * bmp.height / bmp.width);
    const c = document.createElement('canvas'); c.width = w; c.height = Math.min(h, w * 1.8);
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    g.drawImage(bmp, 0, 0, w, h);
    bmp.close?.();
    return c.toDataURL('image/jpeg', 0.78);
  } catch { return ''; }
}
