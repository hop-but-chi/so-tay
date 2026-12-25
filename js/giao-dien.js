// Bộ giao diện dùng chung cho Tủ Sách, Trợ lý và Sổ từ N5: nền chuyển màu, sáng/tối, màu nhấn, kiểu thẻ, chữ.
// Bản gốc là js/giao-dien.js. tro-ly/ và so-tu-n5/ giữ bản sao y hệt: node tools/phien-ban.js --ghi tự chép lại.
// Mỗi app chỉ khai báo: <script src="giao-dien.js" data-app="…"></script> trong <head>, một nút có thuộc tính data-gd-open,
// và phần CSS nối biến riêng của app vào các biến --g-… ở đây.
(() => {
  const me = document.currentScript, APP = me.dataset.app || '', FONT = new URL(me.dataset.fonts || 'fonts/', me.src).href, KEY = 'giaodien.v1', root = document.documentElement;
  // [mã, tên, chế độ, màu mép trên (thanh trạng thái), nền]
  const BG = [
    ['tron', 'Trơn', '', ['#f7f8f2', '#0f1512'], ['#f7f8f2', '#0f1512']],
    ['binhminh', 'Bình minh', 'light', '#a9d8f2', 'linear-gradient(180deg,#a9d8f2 0%,#cfe8ef 36%,#f6ecd2 66%,#ffdcb2 86%,#ffc79c 100%)'],
    ['damnuoc', 'Đầm nước', 'light', '#a3d5e6', 'linear-gradient(180deg,#a3d5e6 0%,#bce1ec 44%,#d6ebf1 74%,#f1f9fa 100%)'],
    ['troixanh', 'Trời xanh', 'light', '#7fc0f5', 'linear-gradient(180deg,#7fc0f5 0%,#a8d6fa 42%,#d3ebfc 74%,#f3fafe 100%)'],
    ['suong', 'Sương', 'light', '#cfd8d5', 'linear-gradient(180deg,#cfd8d5 0%,#e0e6e3 50%,#f4f6f4 100%)'],
    ['dongco', 'Đồng cỏ', 'light', '#b3d7c6', 'linear-gradient(180deg,#b3d7c6 0%,#cce6d1 44%,#dcedd4 74%,#f1f7dd 100%)'],
    ['cat', 'Cát', 'light', '#dfcdb7', 'linear-gradient(165deg,#dfcdb7 0%,#e9dccb 42%,#f5ece2 74%,#fbf6f0 100%)'],
    ['dem', 'Đêm', 'dark', '#050816', 'linear-gradient(180deg,#050816 0%,#0a1026 38%,#101d4e 66%,#1a35a0 90%,#2246c4 100%)'],
    ['cucquang', 'Cực quang', 'dark', '#060a12', 'radial-gradient(95% 75% at 100% 22%,#0f4452 0%,#0f445200 100%),linear-gradient(180deg,#060a12 0%,#091a21 58%,#0d3a45 100%)'],
    ['thanhong', 'Than hồng', 'dark', '#0d0707', 'linear-gradient(180deg,#0d0707 0%,#170e0b 38%,#26110c 70%,#5a2110 100%)']];
  const ACC = [['duong', 'Xanh dương', '#1a56db', '#7fa8ff'], ['la', 'Lá mạ', '#3d7a12', '#b9e86a'], ['ngoc', 'Ngọc', '#0b7468', '#4fd0bf'], ['cam', 'Cam', '#b9430a', '#ff9d66'], ['hong', 'Hồng', '#c0265c', '#ff8fb3'], ['muc', 'Mực', '#33343c', '#d6d7de']];
  const ROWS = [
    ['mode', 'Chế độ', [['auto', 'Theo máy'], ['light', 'Sáng'], ['dark', 'Tối']]],
    ['look', 'Kiểu thẻ', [['noi', 'Nổi'], ['phang', 'Phẳng'], ['kinh', 'Kính']]],
    ['size', 'Cỡ chữ', [['nho', 'Nhỏ'], ['vua', 'Vừa'], ['lon', 'Lớn']]],
    ['font', 'Phông chữ', [['hiendai', 'Hiện đại'], ['cochan', 'Có chân'], ['deu', 'Đều nét']]],
    ['contrast', 'Tương phản', [['thuong', 'Thường'], ['cao', 'Cao']]]];
  if (APP === 'n5') ROWS.splice(4, 0, ['jp', 'Chữ Nhật', [['net', 'Nét đều'], ['tay', 'Viết tay'], ['sach', 'Sách in']]]);
  const DEF = { mode: 'auto', look: 'noi', size: 'vua', font: 'hiendai', jp: 'net', contrast: 'thuong', bgL: 'tron', bgD: 'tron', acc: 'la' };
  const mq = matchMedia('(prefers-color-scheme: dark)');
  const okBg = (id, m) => BG.some(b => b[0] === id && (!b[2] || b[2] === m));
  // dữ liệu lạ hoặc hỏng thì về mặc định, không làm hỏng app
  function clean(o) {
    const s = { ...DEF }; if (!o || typeof o !== 'object') return s;
    for (const [k, , opts] of ROWS) if (opts.some(x => x[0] === o[k])) s[k] = o[k];
    if (['net', 'tay', 'sach'].includes(o.jp)) s.jp = o.jp; // giữ cả khi app này không dùng chữ Nhật
    if (okBg(o.bgL, 'light')) s.bgL = o.bgL; if (okBg(o.bgD, 'dark')) s.bgD = o.bgD;
    if (ACC.some(a => a[0] === o.acc)) s.acc = o.acc; return s;
  }
  const read = () => { try { return clean(JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { return { ...DEF }; } };
  let S = read(), topColor = null, panel = null, opener = null, saved = true;
  const dark = () => S.mode === 'dark' || (S.mode === 'auto' && mq.matches);
  const curBg = () => BG.find(b => b[0] === (dark() ? S.bgD : S.bgL)), pick = (b, i) => Array.isArray(b[i]) ? b[i][dark() ? 1 : 0] : b[i];

  const face = (n, f, w) => ['latin', 'vietnamese'].map(s => `@font-face{font-family:'${n}';font-weight:${w};font-display:swap;src:url(${FONT}${f}-${s}-${w}-normal.woff2) format('woff2');unicode-range:${s === 'latin' ? 'U+0000-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212' : 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+1EA0-1EF9,U+20AB'}}`).join('');
  const css = document.createElement('style'); css.id = 'gd-css';
  css.textContent = [400, 600].map(w => face('GD Mono', 'jetbrains-mono', w) + face('GD Serif', 'newsreader', w)).join('') + `
:root{--g-ink:#13231d;--g-ink2:#56625c;--g-ink3:#87918b;--g-sky2:#2c3a34;--g-card:#fff;--g-fill:#eff0ea;--g-fill2:#e2e4dc;--g-seg:#e6e8e0;--g-on:#fff;--g-line:rgba(22,24,40,.09);--g-pop:#fff;--g-pri:#13231d;--g-onpri:#fff;
 --g-shadow:0 1px 2px rgba(22,24,50,.05),0 10px 28px rgba(22,24,50,.10);--g-nav:rgba(255,255,255,.9);--g-font:'Be Vietnam Pro',system-ui,-apple-system,'Segoe UI',sans-serif;--g-zoom:1;color-scheme:light}
:root[data-gd-mode=dark]{--g-ink:#f3f3f5;--g-ink2:#b0bab4;--g-ink3:#849089;--g-sky2:#c8d1cb;--g-card:#1d2622;--g-fill:#2a342f;--g-fill2:#36413b;--g-seg:#141b18;--g-on:#36413b;--g-line:rgba(255,255,255,.08);--g-pop:#1f2824;--g-pri:#f3f6ee;--g-onpri:#13231d;
 --g-shadow:0 1px 2px rgba(0,0,0,.3),0 12px 30px rgba(0,0,0,.28);--g-nav:rgba(31,40,36,.92);color-scheme:dark}
:root[data-gd-look=phang]{--g-shadow:none;--g-line:rgba(22,24,40,.16)}:root[data-gd-look=phang][data-gd-mode=dark]{--g-line:rgba(255,255,255,.16)}
:root[data-gd-look=kinh]{--g-card:rgba(255,255,255,.62);--g-fill:rgba(255,255,255,.6);--g-fill2:rgba(255,255,255,.8);--g-line:rgba(255,255,255,.6);--g-ink2:#454754}
:root[data-gd-look=kinh][data-gd-mode=dark]{--g-card:rgba(38,38,46,.62);--g-fill:rgba(255,255,255,.11);--g-fill2:rgba(255,255,255,.17);--g-line:rgba(255,255,255,.13);--g-ink2:#c2c3cd}
:root[data-gd-contrast=cao]{--g-ink:#000;--g-ink2:#33343c;--g-ink3:#5c5e68;--g-sky2:#111219;--g-line:rgba(0,0,0,.34)}:root[data-gd-contrast=cao][data-gd-mode=dark]{--g-ink:#fff;--g-ink2:#dcdde4;--g-ink3:#b4b5c0;--g-sky2:#f0f0f5;--g-line:rgba(255,255,255,.36)}
:root[data-gd-font=cochan]{--g-font:'GD Serif','Newsreader',Georgia,serif}:root[data-gd-font=deu]{--g-font:'GD Mono',ui-monospace,Consolas,monospace}
:root[data-gd-size=nho]{--g-zoom:.93}:root[data-gd-size=lon]{--g-zoom:1.1}
.gd-sky{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
.gd-sky i{position:absolute;inset:0;opacity:0;transition:opacity .35s ease}.gd-sky i.on{opacity:1}
.gd-sky::before,.gd-sky::after{content:"";position:absolute;inset:0;z-index:1}
.gd-sky::before{background:radial-gradient(circle,rgba(255,255,255,.55) .8px,transparent 1.1px) 0 0/7px 7px;-webkit-mask:radial-gradient(60% 26% at 100% 0,#000,transparent),radial-gradient(46% 20% at 0 0,#000,transparent);mask:radial-gradient(60% 26% at 100% 0,#000,transparent),radial-gradient(46% 20% at 0 0,#000,transparent)}
:root[data-gd-mode=dark] .gd-sky::before{opacity:.34}:root[data-gd-bg=tron] .gd-sky::before{display:none}
.gd-sky::after{background:var(--gd-grain);opacity:.5}:root[data-gd-bg=tron] .gd-sky::after{display:none}
::view-transition{pointer-events:none}:root.gd-chuyen::view-transition-old(root),:root.gd-chuyen::view-transition-new(root){animation-duration:.26s;animation-timing-function:cubic-bezier(.45,0,.25,1)}
:root.gd-chuyen [data-gd-thanh]{view-transition-name:thanh}::view-transition-group(thanh){animation:none}::view-transition-old(thanh){display:none}::view-transition-new(thanh){animation:none;mix-blend-mode:normal}
::view-transition-old(root),::view-transition-new(root){animation-duration:.26s}
.gd-p{position:fixed;z-index:2147483000;color:var(--g-ink);background:var(--g-pop);font:500 14px/1.4 'Be Vietnam Pro',system-ui,sans-serif;box-sizing:border-box;box-shadow:0 0 0 1px var(--g-line),0 24px 70px rgba(10,12,40,.32);opacity:0;visibility:hidden;transition:transform .34s cubic-bezier(.2,1,.3,1),opacity .18s,visibility .34s,background-color .5s;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}
.gd-p *{box-sizing:border-box;font-family:inherit}.gd-p button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.gd-p button:focus-visible{outline:2px solid var(--g-ink);outline-offset:2px}
.gd-p.open{opacity:1;visibility:visible;transform:none!important;transition:transform .34s cubic-bezier(.2,1,.3,1),opacity .18s,visibility 0s,background-color .5s}
.gd-h{display:flex;align-items:center;gap:6px;min-height:44px}.gd-h b{flex:1;font-size:18px;font-weight:600}
.gd-h button{height:44px;padding:0 14px!important;border-radius:20px;font-size:14px;color:var(--g-ink2);display:grid;place-items:center}.gd-h .gd-x{background:var(--g-fill);color:var(--g-ink);font-weight:600}
.gd-r{display:flex;align-items:center;gap:12px;margin-top:7px}.gd-r>span{flex:0 0 82px;font-size:14px}
.gd-s{flex:1;position:relative;display:flex;padding:3px;border-radius:14px;background:var(--g-seg)}
.gd-s i{position:absolute;top:3px;bottom:3px;left:3px;border-radius:11px;background:var(--g-on);box-shadow:0 1px 3px rgba(16,18,40,.18);transition:transform .32s cubic-bezier(.2,1,.3,1)}
.gd-s button{position:relative;flex:1 1 0;height:36px;text-align:center;font-size:14px;line-height:36px;color:var(--g-ink2);white-space:nowrap}.gd-s button[aria-checked=true]{color:var(--g-ink);font-weight:600}
.gd-l{display:flex;justify-content:space-between;margin:14px 0 8px;font-size:14px}.gd-l span{color:var(--g-ink2);font-weight:400}
.gd-b{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
.gd-b button{height:44px;border-radius:12px;box-shadow:inset 0 0 0 1px rgba(128,130,150,.28);transition:box-shadow .2s,transform .1s}.gd-b button:active,.gd-a button:active{transform:scale(.94)}
.gd-b button[aria-checked=true]{box-shadow:0 0 0 2px var(--g-pop),0 0 0 4px var(--g-acc)}
.gd-a{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));justify-items:center}
.gd-a button{width:44px;height:44px;display:grid;place-items:center}.gd-a i{width:28px;height:28px;border-radius:50%;transition:box-shadow .2s}
.gd-a button[aria-checked=true] i{box-shadow:0 0 0 2.5px var(--g-pop),0 0 0 4.5px var(--g-ink)}
.gd-n{margin:8px 0 0;font-size:14px;color:var(--g-ink2);font-weight:400}.gd-n[hidden]{display:none}
@media (max-width:699px){.gd-p{left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom));max-height:74vh;padding:10px 16px 16px;border-radius:30px;transform:translateY(24px) scale(.98)}}
@media (min-width:700px){.gd-p{width:376px;max-height:calc(100vh - 24px);padding:12px 18px 18px;border-radius:24px;transform:scale(.94) translateY(-6px);transform-origin:var(--gd-ox,90%) 0}}
@media (prefers-reduced-motion:reduce){.gd-sky i,.gd-p,.gd-p *{transition:none!important}}`;
  document.head.append(css);

  // hạt mịn 8×8 (ma trận Bayer) để dải màu không bị sọc
  function grain() {
    const c = document.createElement('canvas'), n = 8; c.width = c.height = n; const g = c.getContext('2d'); if (!g) return 'none'; const im = g.createImageData(n, n);
    const b = (x, y) => { let v = 0; for (let k = 0; k < 3; k++) { const p = x >> k & 1, q = y >> k & 1; v |= ((p ^ q) << 1 | q) << (2 * (2 - k)); } return v; };
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const v = b(x, y), i = (y * n + x) * 4, w = v > 31 ? 255 : 0; im.data[i] = im.data[i + 1] = im.data[i + 2] = w; im.data[i + 3] = Math.round(Math.abs(v - 31.5) / 31.5 * 9); }
    g.putImageData(im, 0, 0); return `url(${c.toDataURL()})`;
  }
  let sky = null;
  function mount() {
    if (sky) return; sky = document.createElement('div'); sky.className = 'gd-sky'; sky.setAttribute('aria-hidden', 'true');
    document.body.prepend(sky); root.style.setProperty('--gd-grain', grain()); paint(true);
    document.addEventListener('click', e => { const b = e.target.closest?.('[data-gd-open]'); if (b) toggle(b); });
    document.addEventListener('pointerdown', e => { if (panel?.classList.contains('open') && !panel.contains(e.target) && !e.target.closest?.('[data-gd-open]')) close(); }, true);
  }
  function paint(now) { // mỗi nền là một lớp, lớp mới hiện dần đè lên lớp cũ
    if (!sky) return; const val = pick(curBg(), 4), id = curBg()[0] + dark(); if (sky.dataset.id === id) return; sky.dataset.id = id;
    const old = [...sky.children], el = document.createElement('i'); el.style.background = val; sky.append(el);
    if (now) el.classList.add('on'); else { el.offsetWidth; el.classList.add('on'); }
    setTimeout(() => old.forEach(x => x.remove()), now ? 0 : 800);
  }
  function apply(now) {
    const d = dark(), b = curBg(), a = ACC.find(x => x[0] === S.acc), top = pick(b, 3);
    const at = { mode: d ? 'dark' : 'light', bg: b[0], look: S.look, size: S.size, font: S.font, contrast: S.contrast, jp: S.jp }; for (const k in at) root.setAttribute('data-gd-' + k, at[k]);
    root.setAttribute('data-theme', d ? 'dark' : 'light');
    root.style.setProperty('--g-acc', d ? a[3] : a[2]); root.style.setProperty('--g-accfill', a[2]); root.style.backgroundColor = top;
    let m = document.querySelector('meta[name=theme-color][data-gd]'); if (!m) { document.querySelectorAll('meta[name=theme-color]').forEach(x => x.remove()); m = document.createElement('meta'); m.name = 'theme-color'; m.dataset.gd = ''; document.head.append(m); } m.content = topColor || top;
    paint(now); if (panel) sync();
    dispatchEvent(new CustomEvent('giaodien', { detail: { ...S, dark: d } }));
  }
  // đổi sáng/tối, nền, màu: chụp màn cũ rồi hòa dần sang màn mới (một lớp ảnh, không phải chạy hiệu ứng trên từng phần tử)
  let vt = null; const still = matchMedia('(prefers-reduced-motion: reduce)');
  function set(p) {
    S = clean({ ...S, ...p }); try { localStorage.setItem(KEY, JSON.stringify(S)); saved = true; } catch { saved = false; }
    if (!hoa(() => apply(true), false)) apply();
  }
  // f đổi nội dung màn hình; màn cũ hòa dần sang màn mới. Trả về false (và chưa gọi f) nếu máy không hỗ trợ hoặc bật Giảm chuyển động
  function hoa(f, trang) {
    if (!document.startViewTransition || still.matches || document.hidden) return false;
    if (vt) { vt.skipTransition(); vt = null; }
    root.classList.toggle('gd-chuyen', trang); // đổi trang: thanh mục (data-gd-thanh) đứng riêng một lớp để viên nền trượt liền mạch
    const v = vt = document.startViewTransition(f); for (const x of [v.ready, v.updateCallbackDone]) x.catch(() => {});
    v.finished.catch(() => {}).then(() => { if (vt === v) { vt = null; root.classList.remove('gd-chuyen'); } }); return true;
  }

  function build() {
    panel = document.createElement('div'); panel.className = 'gd-p'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Giao diện');
    const seg = ([k, t, o]) => `<div class="gd-r"><span id="gd-${k}">${t}</span><div class="gd-s" role="radiogroup" aria-labelledby="gd-${k}" data-k="${k}"><i style="width:calc((100% - 6px)/${o.length})"></i>${o.map(x => `<button type="button" role="radio" data-v="${x[0]}">${x[1]}</button>`).join('')}</div></div>`;
    panel.innerHTML = `<div class="gd-h"><b>Giao diện</b><button type="button" class="gd-0">Đặt lại</button><button type="button" class="gd-x">Xong</button></div>
<div class="gd-l"><b id="gd-bg" style="font-weight:500">Nền</b><span class="gd-bn"></span></div><div class="gd-b" role="radiogroup" aria-labelledby="gd-bg">${BG.map(b => `<button type="button" role="radio" data-bg="${b[0]}" aria-label="${b[1]}"></button>`).join('')}</div>
<div class="gd-l" style="margin-bottom:0"><b id="gd-ac" style="font-weight:500">Màu nhấn</b><span class="gd-an"></span></div><div class="gd-a" role="radiogroup" aria-labelledby="gd-ac">${ACC.map(a => `<button type="button" role="radio" data-ac="${a[0]}" aria-label="${a[1]}"><i style="background:${a[2]}"></i></button>`).join('')}</div>
${ROWS.map(seg).join('')}<p class="gd-n" role="status" hidden>Máy không cho lưu, lựa chọn này sẽ mất khi đóng app.</p>`;
    panel.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('gd-x')) return close();
      if (b.classList.contains('gd-0')) return set({ ...DEF });
      if (b.dataset.ac) return set({ acc: b.dataset.ac });
      if (b.dataset.v) return set({ [b.parentNode.dataset.k]: b.dataset.v });
      if (b.dataset.bg) { const x = BG.find(y => y[0] === b.dataset.bg), m = x[2] || (dark() ? 'dark' : 'light'), p = { [m === 'dark' ? 'bgD' : 'bgL']: x[0] }; if ((m === 'dark') !== dark()) p.mode = m; set(p); }
    });
    // phím bấm trong bảng không được lọt ra phím tắt của app (Space lật trang, 1-2-3 chấm thẻ)
    panel.addEventListener('keydown', e => {
      e.stopPropagation(); if (e.key === 'Escape') return close();
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key], g = d && e.target.closest('[role=radiogroup]'); if (!g) return;
      e.preventDefault(); const l = [...g.querySelectorAll('button')], n = l[(l.indexOf(e.target) + d + l.length) % l.length]; n.focus(); n.click();
    });
    document.body.append(panel); sync();
  }
  function sync() {
    for (const b of panel.querySelectorAll('[data-bg]')) { const x = BG.find(y => y[0] === b.dataset.bg); b.style.background = pick(x, 4); b.setAttribute('aria-checked', x === curBg()); }
    for (const b of panel.querySelectorAll('[data-ac]')) b.setAttribute('aria-checked', b.dataset.ac === S.acc);
    for (const g of panel.querySelectorAll('.gd-s')) { const l = [...g.querySelectorAll('button')], i = l.findIndex(b => b.dataset.v === S[g.dataset.k]); l.forEach((b, j) => b.setAttribute('aria-checked', j === i)); g.firstChild.style.transform = `translateX(${i * 100}%)`; }
    for (const g of panel.querySelectorAll('[role=radiogroup]')) for (const b of g.querySelectorAll('button')) b.tabIndex = b.getAttribute('aria-checked') === 'true' ? 0 : -1;
    panel.querySelector('.gd-bn').textContent = curBg()[1]; panel.querySelector('.gd-an').textContent = ACC.find(a => a[0] === S.acc)[1];
    panel.querySelector('.gd-0').style.visibility = JSON.stringify(S) === JSON.stringify(DEF) ? 'hidden' : ''; panel.querySelector('.gd-n').hidden = saved;
  }
  function open(b) {
    if (!panel) { build(); panel.offsetWidth; } opener = b || null; b?.setAttribute('aria-expanded', 'true');
    place();
    panel.classList.add('open'); panel.querySelector('.gd-x').focus({ preventScroll: true });
  }
  // đặt bảng trong màn; chạy lại khi đổi cỡ, xoay màn lúc bảng đang mở
  function place() {
    const b = opener;
    if (innerWidth >= 700) { let r = b?.getBoundingClientRect(); if (!r?.width) r = { right: innerWidth - 16, bottom: 60, left: innerWidth - 60 }; const left = Math.max(12, Math.min(innerWidth - 388, r.right - 376)); panel.style.left = left + 'px'; panel.style.right = panel.style.bottom = ''; panel.style.top = Math.max(12, Math.min(r.bottom + 10, innerHeight - panel.scrollHeight - 12)) + 'px'; panel.style.setProperty('--gd-ox', (r.left + 20 - left) + 'px'); }
    else panel.style.cssText = '';
  }
  function close() { if (!panel) return; panel.classList.remove('open'); opener?.setAttribute('aria-expanded', 'false'); if (panel.contains(document.activeElement)) opener?.focus({ preventScroll: true }); }
  const toggle = b => panel?.classList.contains('open') ? close() : open(b);

  if (document.startViewTransition) root.setAttribute('data-gd-vt', '');
  apply();
  mq.addEventListener?.('change', () => S.mode === 'auto' && apply());
  addEventListener('resize', () => { if (panel?.classList.contains('open')) place(); });
  addEventListener('storage', e => { if (e.key === KEY || e.key === null) { S = read(); apply(); } });
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
  // app đang ở màn có màu riêng (vd trang đọc sách) thì báo màu đó cho thanh trạng thái; null = theo nền
  window.GiaoDien = { chuyen: f => { hoa(() => f(true), true) || f(false); }, top: c => { topColor = c; const m = document.querySelector('meta[name=theme-color][data-gd]'); if (m) m.content = c || pick(curBg(), 3); }, get: () => ({ ...S, dark: dark() }), set, open, close };
})();
