// Hai kiểu hiển thị trong chế độ cuộn dọc:
//  FlowView  – sách chữ (EPUB/FB2/TXT): các chương xếp nối nhau, chỉ dựng chương ở gần màn hình.
//  PagedView – sách trang (PDF/CBZ): mỗi trang một khung đúng tỉ lệ, chỉ vẽ trang gần màn hình,
//              trang ở xa được giải phóng để máy nhẹ.
import { SmoothScroller } from './scroller.js';
import { rangeIn, offsetIn } from './marks.js';
import { dungRieng, decodeURIComponentSafe } from './formats.js';

const CHARS_PER_MIN = 1000; // ~200–250 từ tiếng Việt mỗi phút

// "Ghim" vị trí sau khi nhảy (mục lục, bookmark, mở lại sách, đổi cỡ chữ):
// các chương/ảnh/trang phía trên có thể đổi chiều cao SAU cú nhảy (chương dựng xong, ảnh tải xong,
// cỡ trang PDF thật) → trang bị trôi sang chương trước. Trong ~1,5 giây đầu, mỗi khi nội dung đổi
// kích thước thì căn lại đúng chỗ; bạn tự cuộn/chạm/bấm phím là bỏ ghim ngay.
function addPin(view) {
  const el = view.el, sc = view.scroller;
  view.pin = null;
  view.unpin = () => { view.pin = null; };
  const by = sc.scrollBy.bind(sc);
  sc.scrollBy = (d, i) => { view.pin = null; by(d, i); };       // lăn chuột, phím mũi tên, Space
  view._unpinEv = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
  for (const ev of view._unpinEv) el.addEventListener(ev, view.unpin, { passive: true });
  view.pinRO = new ResizeObserver(() => {
    const p = view.pin; if (!p) return;
    if (performance.now() - p.t > 1500) { view.pin = null; return; }
    const y = p.y(); if (y != null && Math.abs(y - el.scrollTop) > 1) sc.scrollTo(y, true);
  });
  view.pinRO.observe(view.inner);
  view.setPin = y => { view.dich = view.dan = null; view.pin = { y, t: performance.now() }; const v = y(); if (v != null) sc.scrollTo(v, true); };
  // còn nằm đúng chỗ vừa nhảy tới (chưa ai cuộn)
  // dan: vừa đổi cỡ chữ, chưa kịp về đúng chỗ (cửa sổ ẩn thì có khi rất lâu); lúc này trang lệch không phải do người đọc
  view.dangGhim = () => { if (view.dan) return true; const p = view.pin, y = p && performance.now() - p.t < 1500 ? p.y() : null; return y != null && Math.abs(Math.max(0, Math.min(sc.max, y)) - el.scrollTop) < 2; };
  // chỗ cần giữ khi dàn lại: chưa ai cuộn từ cú nhảy trước thì giữ đúng chỗ đó, khỏi trôi dần mỗi lần đổi cỡ chữ
  view.choGiu = () => {
    if (view.dan) return view.dan; const d = view.dich;
    return d && Math.abs(Math.max(0, Math.min(sc.max, d.y())) - el.scrollTop) < 2 ? d.pos : view.viTri();
  };
  view.danLai = pos => { view.dan = pos; requestAnimationFrame(() => { if (view.dan === pos && !view.dead) view.goTo(pos); }); };
  view.dropPin = () => { view.pinRO.disconnect(); for (const ev of view._unpinEv) el.removeEventListener(ev, view.unpin); };
}

// chỗ bị CSS của sách giấu: lấy phần còn nhìn thấy ngay sau nó
const hien = e => { while (e && !e.getClientRects().length) e = e.nextElementSibling || e.parentElement; return e; };
// bấm chú thích, mục lục, đoạn đã tô trỏ vào chỗ đang giấu thì mở chỗ đó ra (như khung chú thích của máy đọc sách)
const moAn = n => { for (let e = n?.nodeType === 1 ? n : n?.parentElement; e && e.localName !== 'section'; e = e.parentElement) delete e.dataset.an; };

// ======================= FlowView =======================
export class FlowView {
  constructor(scrollEl, book, opts) {
    this.el = scrollEl; this.book = book; this.opts = opts;
    this.inner = document.createElement('div');
    this.inner.className = 'flow';
    this.el.replaceChildren(this.inner);
    this.daTim = new WeakMap(); // chỗ đánh dấu → chỗ tương ứng trên trang
    this.k = 0;           // px trên mỗi ký tự, học dần từ các chương đã dựng
    this.secs = book.chapters.map((c, i) => {
      const s = document.createElement('section');
      s.className = 'ch pending'; s.dataset.i = i;
      this.inner.appendChild(s);
      return s;
    });
    this.rendered = new Set(); this.cho = new Set(); this.do = []; // cho: chương đợi dựng; do: chương vừa dựng, đợi đo
    this.scroller = new SmoothScroller(scrollEl, { onFrame: () => { clearTimeout(this.giuT); this.giuT = setTimeout(() => { this.giu = this.viTri(); }, 250); opts.onScroll?.(); }, speed: opts.speed, enabled: opts.smooth });
    this.scroller.observeContent(this.inner);
    addPin(this);
    // xoay máy, kéo cửa sổ: chữ dàn lại theo bề rộng mới, vẫn giữ đoạn đang đọc
    let rong = this.inner.clientWidth;
    this.ro = new ResizeObserver(() => { const w = this.inner.clientWidth; if (!w || w === rong) return; rong = w; if (this.giu && !this.pin) this.goTo(this.giu); });
    this.ro.observe(this.inner);
    this.io = new IntersectionObserver(es => { for (const e of es) { const i = +e.target.dataset.i; if (!e.isIntersecting) { if (!this.canh?.includes(i)) this.cho.delete(i); } else if (!this.rendered.has(i)) this.cho.add(i); } this.dungDan(); },
      { root: scrollEl, rootMargin: '150% 0px 150% 0px' });
    this.estimate();
    for (const s of this.secs) this.io.observe(s);
    this.inner.addEventListener('click', e => {
      const a = e.target.closest('a[data-link]');
      if (!a) return;
      e.preventDefault();
      const [ch, frag] = a.dataset.link.split('#');
      const nhay = () => this.goToAnchor(+ch, frag); opts.onJump ? opts.onJump(nhay) : nhay();
    });
  }
  // ước lượng chiều cao chương chưa dựng để thanh cuộn và % luôn đúng
  estimate() {
    const cs = getComputedStyle(this.inner);
    const fs = parseFloat(cs.fontSize) || 18, lh = (parseFloat(cs.lineHeight) || fs * 1.6);
    const w = this.inner.clientWidth || 640;
    const guess = (lh / (w / (fs * 0.47))) * 1.12;
    const k = this.k || guess;
    for (let i = 0; i < this.secs.length; i++) {
      if (this.rendered.has(i)) continue;
      this.secs[i].style.height = Math.max(120, Math.round(this.book.chapters[i].len * k + 160)) + 'px';
    }
  }
  render(i) {
    if (this.rendered.has(i) || i < 0 || i >= this.secs.length) return;
    this.rendered.add(i);
    const s = this.secs[i];
    s.innerHTML = this.book.chapters[i].html;
    s.style.height = '';
    s.classList.remove('pending');
    dungRieng(s);
    this.opts.onRender?.(i);
    // chương toàn ảnh: giữ sẵn chỗ cho từng ảnh, không thì chương xẹp lại và nhảy nhầm trang
    if (this.book.chapters[i].toanAnh) for (const img of s.querySelectorAll('img')) { const xong = () => img.classList.remove('cho'); img.classList.add('cho'); img.addEventListener('load', xong); img.addEventListener('error', xong); }
    for (const img of s.querySelectorAll('img[data-zip]')) {
      const p = img.getAttribute('data-zip'); img.removeAttribute('data-zip');
      this.book.imageURL?.(p).then(u => { if (u) img.src = u; });
    }
    // đo sau khi trình duyệt dàn trang xong: đọc hết rồi mới ghi, để không phải dàn lại sau từng chương
    if (this.do.push(i) > 1) return;
    this.rafDo = requestAnimationFrame(() => {
      const l = this.do; this.do = []; this.doCao(l);
    });
  }
  // Chương ngoài màn hình được trình duyệt bỏ qua, đo lúc đó chỉ ra số dự phòng 1200px: phải bật dàn trang thật rồi mới đo
  // Để chương hiện thật thêm hai nhịp: trình duyệt nhớ chiều cao mới thay số nó nhớ từ trước (cỡ chữ cũ), rồi mới cho bỏ qua lại
  doCao(ds) {
    for (const j of ds) this.secs[j].style.contentVisibility = 'visible';
    const l = ds.map(j => { const s = this.secs[j], cs = getComputedStyle(s); return [j, s.offsetHeight, parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom)]; });
    for (const [j, h, le] of l) {
      const s = this.secs[j]; if (!h) continue;
      const len = this.book.chapters[j].len, k = (h - 160) / len;
      if (len > 2000 && k > 0) this.k = this.k ? this.k * 0.7 + k * 0.3 : k;
      s.style.containIntrinsicSize = `auto ${Math.max(1, h - le)}px`; // số này tính phần ruột, không gồm lề trong
    }
    requestAnimationFrame(() => requestAnimationFrame(() => { for (const j of ds) this.secs[j].style.contentVisibility = ''; }));
  }
  // Các chương quanh màn hình dựng dần, gần trước xa sau, mỗi khung hình một ít: nhảy chương hay mở sách không phải đợi cả ba chương
  dungDan() {
    if (this.rafDung || !this.cho.size) return;
    this.rafDung = requestAnimationFrame(() => {
      this.rafDung = 0; const at = this.getPos().ch; let n = 0;
      for (const i of [...this.cho].sort((a, b) => Math.abs(a - at) - Math.abs(b - at) || b - a)) { if (n && n + this.book.chapters[i].len > 20000) break; n += this.book.chapters[i].len; this.cho.delete(i); this.render(i); }
      this.dungDan();
    });
  }
  // chương cần xem dựng ngay, hai chương bên cạnh dựng ở khung hình sau (setPin giữ đúng chỗ khi chương phía trên đổi chiều cao)
  dungQuanh(ch) { this.render(ch); this.canh = [ch - 1, ch + 1]; for (const j of this.canh) if (this.secs[j] && !this.rendered.has(j)) this.cho.add(j); this.dungDan(); }
  // vị trí hiện tại: chương + tỉ lệ đã đọc trong chương
  getPos() {
    const y = this.el.scrollTop + 12;
    let lo = 0, hi = this.secs.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (this.secs[mid].offsetTop <= y) lo = mid; else hi = mid - 1; }
    const s = this.secs[lo];
    const frac = Math.max(0, Math.min(1, (y - s.offsetTop) / Math.max(1, s.offsetHeight)));
    return { ch: lo, frac };
  }
  // Chữ (hoặc ảnh) đang nằm ở đầu màn hình
  dauMan(s = this.secs[this.getPos().ch], y = this.el.getBoundingClientRect().top + 12) {
    if (s.classList.contains('pending')) return null;
    const r = document.createRange(), o = (n, a, b) => { r.setStart(n, a); r.setEnd(n, b); return r.getBoundingClientRect(); };
    const tim = cha => {
      for (const n of cha.childNodes) {
        if (n.nodeType === 1) {
          const b = n.getBoundingClientRect(); if (n.localName === 'img') { if (b.height && b.bottom > y + 2) return { img: n, b, y }; continue; }
          const k = b.bottom > y && tim(n); if (k) return k;
        } else if (n.nodeType === 3 && /\S/.test(n.data) && o(n, 0, n.data.length).bottom > y) {
          // dòng đầu tiên có quá nửa thân nằm dưới mép trên
          const t = n.data, chu = i => { while (i < t.length && /\s/.test(t[i])) i++; return i; }; let lo = 0, hi = t.length;
          while (lo < hi) { const m = (lo + hi) >> 1, i = chu(m), b = i < t.length && o(n, i, i + 1); if (!b || b.top + b.height / 2 > y) hi = m; else lo = i + 1; }
          lo = chu(lo); if (lo < t.length) return { node: n, off: lo, b: o(n, lo, lo + 1), y };
        }
      }
      return null;
    };
    return tim(s);
  }
  co() { return parseFloat(getComputedStyle(this.inner).fontSize) || 18; }
  // Vị trí để lưu: thêm số thứ tự chữ đầu màn (c) hoặc ảnh đầu màn (i) nên đổi cỡ chữ, đổi máy vẫn đúng câu; d: phần lệch nhỏ
  viTri() {
    const p = this.getPos(), m = this.dauMan(), s = this.secs[p.ch]; if (this.book.tuCu) p.n = 1; if (!m) return p;
    if (m.img) return { ...p, i: [...s.querySelectorAll('img')].indexOf(m.img), d: (m.y - m.b.top) / m.b.height };
    return { ...p, c: offsetIn(s, m.node, m.off), d: Math.max(-1, Math.min(4, (m.b.top - m.y) / this.co())) };
  }
  // hàm đo: từ lúc này tới giờ người đọc đã cuộn bao xa (px); ảnh, chương phía trên đổi chiều cao thì không tính
  moc() {
    const m = this.dauMan(), s = this.secs[this.getPos().ch], r = m?.node && document.createRange(); if (r) { r.setStart(m.node, m.off); r.setEnd(m.node, m.off + 1); }
    const o = () => (r || m?.img || s).getBoundingClientRect().top, y = o(); return () => Math.abs(o() - y);
  }
  neo(ch, id) { return id ? document.getElementById(`c${ch}-${id}`) || document.getElementById(`c${ch}-${decodeURIComponentSafe(id)}`) : null; }
  // đang ở phần chú thích cuối sách (phu)
  oPhu(pos = this.getPos()) { return !!this.book.chapters[pos.ch].phu; }
  // đã đọc tới mục t của mục lục chưa
  toi(t, pos) {
    if (t.ch !== pos.ch || !t.at) return t.ch <= pos.ch;
    const e = !this.secs[t.ch].classList.contains('pending') && this.neo(t.ch, t.anchor); if (!e) return t.at <= pos.frac * this.book.dai(t.ch);
    return hien(e).getBoundingClientRect().top - this.el.getBoundingClientRect().top <= (this.el.scrollTop >= this.scroller.max - 2 ? this.el.clientHeight : 30);
  }
  muc(pos = this.getPos()) { let k = -1; this.book.toc.forEach((t, i) => { if (this.toi(t, pos)) k = i; }); return k; }
  // đoạn cuối của chương cuối đã hiện trên màn (chương rỗng ở cuối thì xét chương trước nó, không đợi đọc hết lời chú thích)
  het() {
    const day = this.el.getBoundingClientRect().bottom + 2, r = document.createRange(), tan = this.el.scrollTop > 0 && this.el.scrollTop >= this.el.scrollHeight - this.el.clientHeight - 2;
    for (let i = this.secs.length - 1; i >= 0; i--) {
      if (this.book.chapters[i].phu) continue;
      const s = this.secs[i], b = s.getBoundingClientRect(), cho = s.classList.contains('pending');
      if (tan && !cho) return true;
      if (!b.height || b.top > day || cho || s.querySelector('img:not([src])')) return false;
      r.selectNodeContents(s); const c = r.getBoundingClientRect(); if (c.height) return c.bottom <= day;
      if (/\S/.test(s.textContent)) return false; // có chữ mà đo ra 0: trình duyệt chưa dàn phần này
    }
    return false;
  }
  // tho: đúng tỉ lệ đầu màn, không xét đã thấy hết sách. Chưa thấy đoạn cuối thì nhiều nhất 99%
  percent(pos = this.getPos(), tho) { const p = this.book.pct(pos.ch, pos.frac); return tho ? p : this.het() ? 1 : Math.min(.99, p); }
  status(pos = this.getPos()) {
    const chapter = this.book.tenO(t => this.toi(t, pos)), ke = this.book.tops.find(t => t.ch === pos.ch && t.at && !this.toi(t, pos)); // ke: mục sau nằm cùng file
    const het = ke ? Math.max(pos.frac, ke.at / this.book.dai(pos.ch)) : 1, left = Math.ceil((het - pos.frac) * this.book.chapters[pos.ch].len / CHARS_PER_MIN);
    if (this.oPhu(pos)) return { chapter, left: 'Phần chú thích' };
    if (this.percent(pos) >= .999) return { chapter, left: 'Hết sách' };
    return { chapter, left: left <= 1 ? 'Sắp hết chương' : `Còn ${left} phút trong chương` };
  }
  goTo(pos) {
    const ch = Math.max(0, Math.min(this.secs.length - 1, pos.ch | 0));
    this.dungQuanh(ch);
    const c = this.timCho(pos = { ...pos, ch }); this.setPin(c.y); if (c.pos.c >= 0 || c.pos.i >= 0) this.dich = c;
  }
  // chỗ đã lưu nằm ở đâu: y() = độ cuộn đưa chỗ đó về đầu màn (chương phải dựng rồi)
  timCho(pos) {
    const ch = pos.ch, s = this.secs[ch];
    // vị trí lưu từ bản cũ chỉ có tỉ lệ chiều cao: tính theo cách dàn trang cũ để ra đúng chữ rồi mới dàn kiểu mới
    if (!(pos.c >= 0) && !(pos.i >= 0) && !pos.moi && pos.frac > 0 && this.book.chapters[ch].khacCu) pos = this.doiCu(s, pos);
    const img = pos.i >= 0 && s.querySelectorAll('img')[pos.i], r = !img && pos.c >= 0 && rangeIn(s, pos.c, pos.c + 1), d = +pos.d || 0;
    return { pos, y: () => {
      const b = (img || r) && (img || r).getBoundingClientRect(), y = b && b.top - this.el.getBoundingClientRect().top + this.el.scrollTop - 12;
      if (b?.height) return img ? y + d * b.height : y - d * this.co();
      const an = r && r.startContainer.parentElement.closest('[data-an="1"]'), sau = an && hien(an);
      if (sau) return sau.getBoundingClientRect().top - this.el.getBoundingClientRect().top + this.el.scrollTop - 12;
      return s.offsetTop + (pos.frac || 0) * s.offsetHeight - 12;
    } };
  }
  // chỗ đánh dấu có nằm trong màn đang hiện không (chỗ đánh dấu là dòng đầu màn lúc bấm)
  trongMan(pos) {
    const s = this.secs[pos?.ch]; if (!s || s.classList.contains('pending')) return false;
    const m = this.el.getBoundingClientRect(), b = s.getBoundingClientRect(); if (b.bottom < m.top || b.top > m.bottom) return false;
    let c = this.daTim.get(pos); if (!c) this.daTim.set(pos, c = this.timCho(pos));
    const y = c.y() - this.el.scrollTop; return y > -24 && y < this.el.clientHeight - 60;
  }
  doiCu(s, pos) {
    s.classList.add('cu'); s.style.contentVisibility = 'visible';
    const m = this.dauMan(s, s.getBoundingClientRect().top + pos.frac * s.offsetHeight), c = m?.node ? offsetIn(s, m.node, m.off) : -1;
    const d = c >= 0 ? Math.max(-1, Math.min(4, (m.b.top - m.y) / this.co())) : 0;
    s.classList.remove('cu'); s.style.contentVisibility = '';
    return c >= 0 ? { ...pos, c, d } : pos;
  }
  goToPercent(p) {
    let target = p * this.book.total, acc = 0;
    for (let i = 0; i < this.book.chapters.length; i++) {
      const l = this.book.chapters[i].len;
      if (acc + l >= target || i === this.book.chapters.length - 1) return this.goTo({ ch: i, frac: l ? (target - acc) / l : 0, moi: 1 });
      acc += l;
    }
  }
  goToAnchor(ch, frag) {
    this.dungQuanh(ch);
    const t = this.neo(ch, frag);
    moAn(t);
    if (t) this.setPin(() => t.isConnected ? t.getBoundingClientRect().top - this.el.getBoundingClientRect().top + this.el.scrollTop - 24 : null);
    else this.goTo({ ch, frac: 0 });
  }
  // tới đúng một đoạn chữ (tô sáng, kết quả tìm)
  goToText(ch, start, end) {
    this.dungQuanh(ch);
    const s = this.secs[ch], r = s && rangeIn(s, start, end); if (!r) return this.goTo({ ch, frac: 0 });
    moAn(r.startContainer); moAn(r.endContainer);
    this.setPin(() => { const b = r.getBoundingClientRect(); return b.height || b.width ? b.top - this.el.getBoundingClientRect().top + this.el.scrollTop - this.el.clientHeight * 0.3 : null; });
  }
  // đổi cỡ chữ / phông / lề: giữ nguyên đoạn đang đọc
  relayout(apply) {
    const pos = this.choGiu();
    apply();
    this.k = 0;
    // chương đang đọc và hai chương cạnh đo lại thật; các chương đã dựng ở xa ước theo cỡ chữ mới
    this.doCao([...this.rendered].filter(i => Math.abs(i - pos.ch) < 2)); this.estimate();
    for (const i of this.rendered) if (this.k && Math.abs(i - pos.ch) > 1) this.secs[i].style.containIntrinsicSize = `auto ${Math.round(this.book.chapters[i].len * this.k + 100)}px`;
    this.danLai(pos);
  }
  page(dir) { this.scroller.scrollBy(dir * this.el.clientHeight * 0.88); }
  destroy() { this.dead = true; clearTimeout(this.giuT); this.ro.disconnect(); cancelAnimationFrame(this.rafDo); cancelAnimationFrame(this.rafDung); this.cho.clear(); this.dropPin(); this.io.disconnect(); this.scroller.destroy(); this.book.dispose?.(); }
}

// ======================= PagedView =======================
export class PagedView {
  constructor(scrollEl, book, opts) {
    this.el = scrollEl; this.book = book; this.opts = opts;
    this.zoom = opts.zoom || 1;
    this.inner = document.createElement('div');
    this.inner.className = 'pages';
    this.el.replaceChildren(this.inner);
    this.n = book.count;
    this.aspect = new Array(this.n).fill(book.aspect || 1.414);
    this.pages = [];
    for (let i = 0; i < this.n; i++) {
      const d = document.createElement('div');
      d.className = 'pg'; d.dataset.i = i;
      d.innerHTML = `<span class="pgn">${i + 1}</span>`;
      this.inner.appendChild(d); this.pages.push(d);
    }
    this.near = new Set();     // trang đang ở gần màn hình
    this.state = new Map();    // i -> {w (độ rộng đã vẽ), task, url}
    this.scroller = new SmoothScroller(scrollEl, { onFrame: () => opts.onScroll?.(), speed: opts.speed, enabled: opts.smooth });
    this.scroller.observeContent(this.inner);
    addPin(this);
    this.io = new IntersectionObserver(es => {
      for (const e of es) { const i = +e.target.dataset.i; if (e.isIntersecting) this.near.add(i); else { this.near.delete(i); this.evict(i); } }
      this.pump();
    }, { root: scrollEl, rootMargin: '120% 0px 120% 0px' });
    this.layout();
    for (const p of this.pages) this.io.observe(p);
    this.ro = new ResizeObserver(() => { const w = this.width(); if (Math.abs(w - this.w) > 2) this.relayout(() => {}); });
    this.ro.observe(scrollEl);
    if (book.kind === 'pdf') this.loadSizes();
    this.pinchInit();
  }
  // Hai ngón tay: phóng to / thu nhỏ quanh điểm giữa hai ngón. Trong lúc kéo chỉ phóng ảnh có sẵn (nhẹ), nhấc tay mới vẽ lại cho nét.
  pinchInit() {
    const el = this.el; let g = null; el.classList.add('paged');
    const two = e => { const [a, b] = e.touches, r = el.getBoundingClientRect(); return { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), x: (a.clientX + b.clientX) / 2 - r.left, y: (a.clientY + b.clientY) / 2 - r.top }; };
    const start = e => {
      if (e.touches.length !== 2) return; e.preventDefault(); this.pin = null;
      const t = two(e), y = el.scrollTop + t.y; let i = this.pages.findIndex(p => p.offsetTop + p.offsetHeight > y); if (i < 0) i = this.n - 1;
      const p = this.pages[i]; g = { ...t, k: 1, z: this.zoom, i, fx: (el.scrollLeft + t.x - p.offsetLeft) / p.offsetWidth, fy: (y - p.offsetTop) / p.offsetHeight };
      this.inner.style.transformOrigin = `${el.scrollLeft + t.x - this.inner.offsetLeft}px ${y - this.inner.offsetTop}px`;
    };
    const move = e => { if (!g || e.touches.length !== 2) return; e.preventDefault(); const t = two(e); g.k = Math.max(0.6 / g.z, Math.min(3 / g.z, t.d / g.d)); this.inner.style.transform = `translate(${t.x - g.x}px,${t.y - g.y}px) scale(${g.k})`; g.cx = t.x; g.cy = t.y; };
    const end = () => {
      if (!g) return; const o = g; g = null; this.inner.style.transform = this.inner.style.transformOrigin = '';
      const z = Math.round(o.z * o.k * 20) / 20; if (Math.abs(z - o.z) < 0.03) return;
      this.zoom = z; this.layout(); const p = this.pages[o.i], cx = o.cx ?? o.x, cy = o.cy ?? o.y;
      el.scrollLeft = p.offsetLeft + o.fx * p.offsetWidth - cx; this.setPin(() => p.offsetTop + o.fy * p.offsetHeight - cy); this.pump(); this.opts.onZoom?.(z);
    };
    this._pinch = [['touchstart', start], ['touchmove', move], ['touchend', end], ['touchcancel', end]];
    for (const [n, f] of this._pinch) el.addEventListener(n, f, { passive: false });
  }
  // 100% = vừa khung (tối đa 860px); phóng to thì được rộng hơn khung và kéo ngang để xem
  width() { const avail = this.el.clientWidth - 48; return Math.round(Math.max(240, Math.min(avail, 860)) * this.zoom); }
  layout() {
    this.w = this.width();
    this.inner.style.setProperty('--pw', this.w + 'px');
    this.el.classList.toggle('wide', this.w > this.el.clientWidth);
    for (let i = 0; i < this.n; i++) this.pages[i].style.height = Math.round(this.w * this.aspect[i]) + 'px';
  }
  async loadSizes() {
    // lấy kích thước thật của từng trang (khổ ngang/dọc lẫn lộn) — chạy nền, không chặn cuộn
    const doc = this.book.doc;
    for (let i = 0; i < this.n && !this.dead; i++) {
      try {
        const pg = await doc.getPage(i + 1);
        const v = pg.getViewport({ scale: 1 });
        const a = v.height / v.width;
        if (Math.abs(a - this.aspect[i]) > 0.01) { this.aspect[i] = a; this.pages[i].style.height = Math.round(this.w * a) + 'px'; }
      } catch {}
      if (i % 20 === 19) await new Promise(r => setTimeout(r, 30));
    }
  }
  pump() {
    if (this.busy || this.dead) return;
    // ưu tiên trang gần giữa màn hình nhất, chưa vẽ hoặc vẽ ở độ rộng cũ
    const mid = this.el.scrollTop + this.el.clientHeight / 2;
    let best = -1, bd = Infinity;
    for (const i of this.near) {
      const st = this.state.get(i);
      if (st && st.w === this.w) continue;
      const p = this.pages[i]; const d = Math.abs(p.offsetTop + p.offsetHeight / 2 - mid);
      if (d < bd) { bd = d; best = i; }
    }
    if (best < 0) return;
    // đang lướt rất nhanh: chờ chậm lại rồi mới vẽ trang xa, để khung hình không bị trễ
    const visible = bd < this.el.clientHeight;
    if (this.scroller.isFast() && !visible) { setTimeout(() => this.pump(), 90); return; }
    this.busy = true;
    this.draw(best).catch(e => this.fail(best, e)).finally(() => { this.busy = false; this.pump(); });
  }
  // trang hỏng: ghi nhận là đã thử (không thử lại liên tục) và nói rõ trên trang
  fail(i, e) {
    if (this.dead || !this.near.has(i)) { this.state.delete(i); return; }
    console.warn('page', i + 1, e);
    this.state.set(i, { w: this.w });
    this.pages[i].querySelector('.pgn').textContent = `Trang ${i + 1} không đọc được (file sách bị lỗi ở trang này)`;
  }
  async draw(i) {
    const w = this.w;
    const p = this.pages[i];
    if (this.book.kind === 'pdf') {
      const pg = await this.book.doc.getPage(i + 1);
      const v1 = pg.getViewport({ scale: 1 });
      const dpr = Math.min(devicePixelRatio || 1, 2);
      let scale = (w * dpr) / v1.width;
      const maxPx = 4096;
      if (v1.width * scale > maxPx || v1.height * scale > maxPx) scale = maxPx / Math.max(v1.width, v1.height);
      const vp = pg.getViewport({ scale });
      const c = document.createElement('canvas');
      c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
      const task = pg.render({ canvasContext: c.getContext('2d', { alpha: false }), viewport: vp });
      // pdf.js vẽ theo từng lát ~15ms; mỗi lát nhường một khung hình cho thao tác cuộn
      task.onContinue = cont => requestAnimationFrame(() => (this.near.has(i) && !this.dead ? cont() : task.cancel()));
      this.state.set(i, { w, task });
      try { await task.promise; } catch (e) { if (e?.name === 'RenderingCancelledException') { this.state.delete(i); return; } throw e; }
      if (!this.near.has(i) || this.dead) { this.state.delete(i); return; }
      c.className = 'pgc';
      p.querySelector('.pgc')?.remove();
      p.appendChild(c);
      this.state.set(i, { w });
      pg.cleanup();
    } else {
      const st = this.state.get(i);
      let url = st?.url;
      if (!url) url = URL.createObjectURL(await this.book.pageBlob(i));
      const img = new Image();
      img.decoding = 'async'; img.src = url; img.className = 'pgc';
      try { await img.decode(); } catch (e) { if (!img.naturalWidth) { URL.revokeObjectURL(url); throw e; } }
      if (!this.near.has(i) || this.dead) { URL.revokeObjectURL(url); this.state.delete(i); return; }
      const a = img.naturalHeight / img.naturalWidth;
      if (a && Math.abs(a - this.aspect[i]) > 0.01) { this.aspect[i] = a; p.style.height = Math.round(this.w * a) + 'px'; }
      p.querySelector('.pgc')?.remove();
      p.appendChild(img);
      this.state.set(i, { w, url });
    }
  }
  evict(i) {
    const st = this.state.get(i);
    if (!st) return;
    st.task?.cancel?.();
    if (st.url) URL.revokeObjectURL(st.url);
    this.pages[i].querySelector('.pgc')?.remove();
    this.state.delete(i);
  }
  getPos() {
    const y = this.el.scrollTop + 12;
    let lo = 0, hi = this.n - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (this.pages[mid].offsetTop <= y) lo = mid; else hi = mid - 1; }
    const p = this.pages[lo];
    return { page: lo, frac: Math.max(0, Math.min(1, (y - p.offsetTop) / Math.max(1, p.offsetHeight))) };
  }
  viTri() { return this.getPos(); }
  moc() { const p = this.pages[this.getPos().page], o = () => p.getBoundingClientRect().top, y = o(); return () => Math.abs(o() - y); }
  // Trang vừa trong màn thì đánh dấu theo trang; trang phóng to cao hơn màn thì theo từng màn
  trongMan(pos) {
    const p = this.pages[pos?.page]; if (!p) return false;
    const y = p.offsetTop + (pos.frac || 0) * p.offsetHeight - 12 - this.el.scrollTop;
    return p.offsetHeight <= this.el.clientHeight ? pos.page === this.getPos().page : y > -24 && y < this.el.clientHeight - 60;
  }
  het() {
    if (this.el.scrollTop > 0 && this.el.scrollTop >= this.el.scrollHeight - this.el.clientHeight - 2) return true;
    const b = this.pages[this.n - 1].getBoundingClientRect();
    return b.height > 0 && b.bottom <= this.el.getBoundingClientRect().bottom + 2;
  }
  percent(pos = this.getPos(), tho) { const p = Math.min(1, (pos.page + pos.frac) / this.n); return tho ? p : this.het() ? 1 : Math.min(.99, p); }
  status(pos = this.getPos()) {
    let chapter = '';
    for (const t of this.book.toc || []) if (t.page <= pos.page && t.depth === 0) chapter = t.label;
    return { chapter, left: `Trang ${pos.page + 1} / ${this.n}` };
  }
  goTo(pos) {
    const i = Math.max(0, Math.min(this.n - 1, pos.page | 0));
    const p = this.pages[i];
    this.setPin(() => p.offsetTop + (pos.frac || 0) * p.offsetHeight - 12);
  }
  goToPercent(x) { const t = x * this.n; this.goTo({ page: Math.floor(t), frac: t % 1 }); }
  setZoom(z) { this.relayout(() => { this.zoom = z; }); }
  relayout(apply) {
    const pos = this.choGiu(), mid = (this.el.scrollLeft + this.el.clientWidth / 2) / this.el.scrollWidth;
    apply();
    this.layout();
    this.el.scrollLeft = mid * this.el.scrollWidth - this.el.clientWidth / 2; // giữ nguyên phần đang xem ở giữa
    this.danLai(pos); requestAnimationFrame(() => { if (!this.dead) this.pump(); });
  }
  page(dir) { this.scroller.scrollBy(dir * this.el.clientHeight * 0.88); }
  destroy() {
    this.el.classList.remove('wide', 'paged'); for (const [n, f] of this._pinch) this.el.removeEventListener(n, f);
    this.dead = true; this.dropPin(); this.io.disconnect(); this.ro.disconnect(); this.scroller.destroy();
    for (const i of [...this.state.keys()]) this.evict(i);
    this.book.dispose?.();
  }
}
