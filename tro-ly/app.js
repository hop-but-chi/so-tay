// Trợ lý — app cá nhân chạy offline. Dữ liệu chỉ lưu trên máy (localStorage), không gửi đi đâu.
// Quy ước số liệu: Tiền vào/ra chỉ gồm thu nhập và chi tiêu thật; quỹ tiết kiệm và nợ là chuyển tiền, theo dõi riêng.
(function () {
'use strict';
const C = window.Calc;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const key = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const fromKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const dm = k => { const d = fromKey(k); return d.getDate() + '/' + (d.getMonth() + 1); };
const num = v => C.parseAmount(/^\s*\d{1,3}(?:,\d{3})+\s*(?:đ|₫|vnd)?\s*$/i.test(String(v)) ? String(v).replace(/,/g, '.') : v); // "35,000" ở ô tiền là 35.000, không phải 35
// Thay nội dung mà chỉ đụng phần đổi: giống hệt lần trước thì thôi, khác thì chỉ thay những dòng khác.
function ve(q, html) {
  const el = $(q); if (el._html === html) return false; el._html = html;
  const t = document.createElement('template'); t.innerHTML = html;
  const a = [...el.childNodes], b = [...t.content.childNodes];
  b.forEach((n, i) => { if (!a[i]) el.append(n); else if (!a[i].isEqualNode(n)) a[i].replaceWith(n); });
  for (let i = b.length; i < a.length; i++) a[i].remove();
  return true;
}
let uidCuoi = 0; const uid = () => uidCuoi = Math.max(Date.now(), uidCuoi + 1); // tăng dần, để danh sách luôn đúng thứ tự ghi
const CHECK = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7.3l2.7 2.7L11 4.5"/></svg>';
// Life & Money: presentation helpers only. Values remain derived from the existing ledger.
const lmEmpty = (art, title, detail) => `<div class="empty lm-empty"><span class="lm-empty-art" aria-hidden="true">${Tranh(art)}</span><b>${esc(title)}</b><small>${esc(detail)}</small></div>`;
const lmGroup = (title, count) => `<div class="lm-group-label"><span>${esc(title)}</span><span class="lm-count">${esc(count)}</span></div>`;
const lmSummary = items => `<div class="lm-summary">${items.map(([value, label, tone]) => `<span${tone ? ` class="${tone}"` : ''}><b>${esc(value)}</b><small>${esc(label)}</small></span>`).join('')}</div>`;
const lmMeter = (value, total, label) => `<div class="lm-habit-meter" role="progressbar" aria-label="${esc(label)}" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${value}"><i style="width:${total ? Math.min(100, Math.max(0, value / total * 100)) : 0}%"></i></div>`;

const CURS = ['VND', 'USD', 'EUR', 'JPY', 'KRW', 'CNY', 'THB', 'SGD', 'TWD', 'HKD', 'MYR', 'AUD', 'GBP'];
const OUT_CATS = [['an', 'Ăn uống'], ['mua', 'Mua sắm'], ['sieuthi', 'Siêu thị'], ['nha', 'Tiền nhà'], ['hd', 'Hóa đơn, điện nước'], ['ai', 'Dịch vụ AI'], ['dl', 'Du lịch'], ['dc', 'Đi lại'], ['cn', 'Chuyển cho cá nhân'], ['sk', 'Sức khỏe, chăm sóc'], ['gt', 'Giải trí, hẹn hò'], ['khac', 'Khác']];
const IN_CATS = [['luong', 'Lương, thưởng'], ['ck', 'Chuyển khoản đến'], ['hoan', 'Hoàn tiền từ thẻ'], ['vao_khac', 'Tiền vào khác']];
const catName = id => ([...OUT_CATS, ...IN_CATS].find(c => c[0] === id) || [, id])[1];
const catFromName = s => { s = String(s || '').toLowerCase().trim(); const c = OUT_CATS.find(([, n]) => n.toLowerCase().startsWith(s) || s && n.toLowerCase().includes(s)); return s && c ? c[0] : 'khac'; };
const DOW = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
const DOWS = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
const DEF_HABITS = [
  { id: 'n5', t: 'Ôn 15 từ N5', s: 'App Sổ từ N5' },
  { id: 'doc', t: 'Đọc sách 30 phút', s: 'App Tủ Sách' },
  { id: 'ban', t: 'Một việc cho bản thân', s: 'Đi bộ, gọi người thân, nghỉ ngơi' },
  { id: 'nghi', t: 'Dừng việc đúng giờ', s: 'Sau giờ làm không mở email công việc' }];
const DEF_PRESETS = [{ t: 'Cà phê', amt: 35000, cat: 'an' }, { t: 'Cơm trưa', amt: 50000, cat: 'an' }, { t: 'Gửi xe', amt: 5000, cat: 'dc' }, { t: 'Đổ xăng', amt: 100000, cat: 'dc' }];

const NF = {}, so = (v, d) => (NF[d] = NF[d] || new Intl.NumberFormat('vi-VN', { minimumFractionDigits: d, maximumFractionDigits: d })).format(v); // dựng bộ định dạng một lần: toLocaleString dựng lại mỗi lần gọi, rất chậm trên iPhone
function money(v, cur) {
  cur = cur || 'VND';
  if (!isFinite(v)) return '—';
  const s = so(v, C.dec(cur));
  return cur === 'VND' ? s + ' đ' : s + ' ' + cur;
}
const sgn = (v, plus) => (v < 0 ? '−' : plus && v > 0 ? '+' : '') + money(Math.abs(v)); // dấu trừ thật (−) và số đầy đủ
const kd = v => so(Math.round(v / 1000), 0); // ô lịch: nghìn đồng
// tranh sticker theo nhóm chi; tên khoản được xét trước (so theo từ trọn vẹn, "xăng" không phải "ăn")
const TR = { an: 'com', mua: 'gio', sieuthi: 'gio', nha: 'nha', hd: 'hoadon', ai: 'robot', dl: 'maybay', dc: 'xe', cn: 'xu', khac: 'xu' };
const TR_TEN = [[/(^|\s)(xăng|dầu)(\s|$)/i, 'xang'], [/(^|\s)(cà phê|cafe|coffee|trà|trà sữa|nước)(\s|$)/i, 'ly'], [/(^|\s)(gửi xe|grab|xe|taxi|vé xe)(\s|$)/i, 'xe'], [/(^|\s)(cơm|bún|phở|mì|cháo|bánh|ăn)(\s|$)/i, 'com'], [/(^|\s)(điện|net|internet|wifi)(\s|$)/i, 'hoadon']];
const icon = (cat, name) => Tranh((TR_TEN.find(([r]) => r.test(name || '')) || [, TR[cat] || 'xu'])[1]);
const isIn = t => t.kind === 'in';

/* ---------- lưu trữ ---------- */
const KEY = 'troly.v1', TRUOC = KEY + '.truoc'; // TRUOC: bản cất ngay trước lần khôi phục gần nhất
const banCat = () => { try { return localStorage.getItem(TRUOC); } catch (e) { return null; } };
const blank = () => ({ v: 4, cfg: {}, hab: {}, tx: [], ev: [], tasks: [], shop: [], debts: [], funds: [], notes: {}, recDone: {}, rates: {}, ui: {}, bank: { wait: [], seen: [] } });
// Khoản định kỳ và khoản thu chi có phải là một không: cùng chiều, cùng nhóm, trùng tên, số tiền lệch không quá 5%
const nhomDK = (t, inc) => { const f = ' ' + C.fold('·' + t) + ' ', dau = CO_DAU.test(t); // tên gõ không dấu thì so từ trọn vẹn
  return inc ? (/lương/i.test(t) || !dau && /[^a-z]luong /.test(f) ? 'luong' : 'ck') : /nhà/i.test(t) || !dau && /[^a-z]nha (?!khoa|thuoc)/.test(f) ? 'nha' : /điện|nước|internet|mạng|hóa đơn|(^|\s)(wifi|net)(\s|$)/i.test(t) || !dau && /[^a-z](dien|nuoc|mang|hoa don) /.test(f) ? 'hd' : 'khac'; };
// Tách tên khoản thành: ng (chỉ người thân), ten (từ nói lên đó là khoản gì), mang (tiền mạng, wifi, internet, net là một).
// Gửi, chuyển, trả, tiền… khoản nào cũng có nên không dùng để khớp. Câu có dấu thì so cả dấu ở từ ngắn: "bà" không phải "ba".
const CO_DAU = /[^\x00-\x7f]/, BO_TU = new Set('tien tra dong thang khoan phi goi the cho mua ngay gui chuyen ck nap nop thanh toan bieu tang dua cua minh toi hang moi nay nhan xe an di do ve co la va cu de tu'.split(' '));
const NGUOI = 'mẹ má bố vợ chồng ba ông bà cô chú bác anh chị em con dì cậu mợ thím bạn'.split(' '), MOT_NGUOI = /^(?:me|ma|bo|vo|chong)$/;
function tachTen(x) {
  const s = String(x || '').toLowerCase().normalize('NFC').replace(/wi[- ]fi/g, 'wifi').replace(/(^|\s)(?:tháng|thang)\s+\S+/g, ' '), dau = CO_DAU.test(s), ng = [], ten = [];
  for (const w of s.split(/[^\p{L}\p{N}]+/u)) { const f = C.fold(w), o = { w, f, dau }; if (NGUOI.some(n => dau ? n === w : C.fold(n) === w)) ng.push(o); else if (f.length > 1 && !/^\d+$/.test(f) && !BO_TU.has(f)) ten.push(o); }
  const f = ' ' + C.fold('·' + s).slice(1) + ' ', mang = (dau ? /\s(mạng|wifi|internet|net)\s/ : /\s(mang|wifi|internet|net)\s/).test(' ' + s + ' ') && !/\s(quan|tiem|choi|di net|cuc|bo phat|cap(?! quang)|day|card|thay|sua|lap|mua|router|modem|[345]g|xa hoi)\s/.test(f);
  return { ng, ten, mang, f };
}
const cungTu = (a, b) => a.dau && b.dau && a.f.length < 4 ? a.w === b.w : a.f === b.f;
function trungTen(a, b) { // a: khoản định kỳ, b: khoản thu chi
  const co = (x, ds) => ds.some(y => cungTu(x, y)), dai = a.ten.some(x => x.f.length > 2);
  if (a.ng.length && b.ng.length && !(a.ng.every(x => co(x, b.ng)) && b.ng.every(x => co(x, a.ng)))) return false; // gửi vợ không phải gửi mẹ
  if (a.ten.some(x => (x.f.length > 2 || !dai) && co(x, b.ten))) return true;
  if (a.ng.length) return b.ng.length > 0 && (!(a.ten.length && b.ten.length) || a.ng.some(x => MOT_NGUOI.test(x.f))); // chị Lan không phải chị Hoa
  return !a.ten.length && b.f.includes(a.f); // tên toàn từ chung như "Gửi xe": phải có nguyên cụm
}
// Tin ngân hàng nói rõ là lương tháng: có chữ đi kèm (tt luong, luong t12…), để “LE VAN LUONG chuyen tien” không thành lương
const KHAC_LUONG = / (?:thang 13|t13|ung|tam ung|thuong) /, CONG_TY = / (?:cty|cong ty|tnhh|jsc|corp|company) /;
const laLuong = n => {
  const f = ' ' + C.fold(n || '').replace(/[^a-z0-9]+/g, ' ').trim() + ' '; if (KHAC_LUONG.test(f.replace(/ luong va thuong /, ' luong ')) || / cho (?:ba|me|ma|bo|vo|chong|con|em|anh|chi|co|chu|di|ong|bac|cau) /.test(f)) return false;
  if (CONG_TY.test(f) && / (?:luong|salary) (?!chuyen |ck |gui )/.test(f)) return true;
  return !/ gui /.test(f) && (/ (?:tt|tra|chi|chuyen|thanh toan|tien|nhan) luong /.test(f) || / luong (?:thang|t ?\d|ky|\d|nv|nhan vien|cbnv|va |net |thuc nhan |cty |cong ty )/.test(f) || /^ luong $/.test(f) || / salary /.test(f));
};
const khacLuong = n => KHAC_LUONG.test(' ' + C.fold(n || '').replace(/[^a-z0-9]+/g, ' ') + ' ');
function khopDK(r, t) {
  if (r.ho) return false; // trả góp mua hộ: ghi vào Ai nợ ai, không phải khoản chi
  if (r.tg) { // gõ tay “trả góp máy lạnh 3tr1”: phải nói là trả góp, và không nhắc tới món nào khác. Mua món khác ở cùng nơi, hay trùng số tiền, không phải là trả một kỳ
    const tu = x => C.fold(x || '').replace(/(^|[^a-z0-9])(?:ky|dot|lan|thang) (?:thu )?\d+(?:\/\d+)?/g, ' ').split(/[^a-z0-9]+/).filter(y => y && !GOP_BO.has(y)), a = tu(r.t), b = tu(t.note);
    return t.kind === 'out' && laGop(t.note) && b.every(x => a.includes(x)) && Math.abs(t.vnd - r.amt) <= (b.length ? r.amt * .05 : GOP_LE);
  }
  const k = r.kind || 'out', luong = k === 'in' && t.cat === 'luong' && nhomDK(r.t, true) === 'luong' && laLuong(t.note); // lương thực nhận mỗi tháng lệch vì công, thuế
  if (!(r.amt > 0) || t.kind !== k || Math.abs(t.vnd - r.amt) > r.amt * (luong ? .2 : .05) + 1e-6) return false;
  const doan = nhomDK(r.t, k === 'in'), c = r.cat || doan, ten = String(t.note || '').trim(), a = tachTen(r.t), b = tachTen(ten);
  if (a.mang && b.mang && (t.cat === 'hd' || t.cat === 'khac')) return true;
  if (!(c === t.cat || doan === t.cat || c === 'khac' && (C.catOf(r.t) === t.cat || t.cat === 'cn'))) return false; // Cài đặt chỉ đoán được vài nhóm, còn lại là Khác: xét thêm tên khoản
  if (c === 'nha' || !ten) return true; // nhà: mỗi tháng chỉ một khoản cỡ đó. Nhóm khác phải trùng tên, để "tiền điện 250k" không thành Internet
  if (t.cat === 'luong' && doan === 'luong') return nhomDK(ten, true) === 'luong' && !/ thang 13 /.test(' ' + C.fold(ten) + ' '); // thưởng tết không phải lương
  return trungTen(a, b);
}
// Khoản định kỳ vừa thêm (hoặc từ bản cũ): khoản tháng này đã ghi tay từ trước mà khớp một đối một thì tính là đã ghi. Trả về tên các khoản đã gắn.
const GOP_BO = new Set('tra gop da vua moi xong tien khoan ky dot thang nay cho cua cai mon installment'.split(' ')), GOP_LE = 1000; // ngân hàng làm tròn mỗi kỳ có thể lệch vài đồng
const laGop = n => / (?:tra gop|installment) /.test(' ' + C.fold(n || '').replace(/[^a-z0-9]+/g, ' ') + ' '); // “góp quỹ lớp”, “đóng góp từ thiện” không phải trả góp
const trongKy = (r, ym) => !(r.until && ym > r.until) && !(r.tu && ym < r.tu.slice(0, 7)); // kỳ ym có thuộc khoản này không: trả góp có thể bắt đầu từ tháng sau
function ganCu(s, moi) {
  const ym = key(new Date()).slice(0, 7), mo = s.cfg.recurring.filter(r => trongKy(r, ym) && !s.recDone[ym + '|' + r.id]), da = new Set(Object.values(s.recDone));
  const tx = s.tx.filter(t => t.date.startsWith(ym) && !da.has(t.id) && t.dk !== 0), ten = [];
  for (const r of moi) { if (!mo.includes(r)) continue; const k = tx.filter(t => khopDK(r, t)); if (k.length !== 1 || mo.filter(x => khopDK(x, k[0])).length !== 1) continue; s.recDone[ym + '|' + r.id] = k[0].id; k[0].dk = 1; ten.push(r.t); }
  return ten;
}
// Số dư đã nhập: những khoản đã có trong sổ lúc đó (kể cả ngày cũ, để sửa lại ngày không bị tính lần nữa)
const daCo = (tx, ngay) => { const tu = key(new Date(fromKey(ngay).getTime() - 62 * 864e5)); return tx.filter(t => t.date >= tu && t.date <= ngay).map(t => t.id); };
const taoMoc = (s, so, ngay) => ({ so, ngay, gio: '', l: uid(), co: daCo(s.tx, ngay), dn: s.debts.map(d => d.id), bu: 0 });
function chuanMoc(s) {
  const m = s.moc; for (const k of ['so', 'bu', 'l']) m[k] = +m[k] || 0;
  if (!Array.isArray(m.tay)) delete m.tay; if (!m.ho || typeof m.ho !== 'object' || Array.isArray(m.ho)) delete m.ho;
  if (Array.isArray(m.co) && Array.isArray(m.dn)) return;
  // mốc của bản 5.11.0 chỉ nhớ tổng của ngày nhập: tổng còn khớp thì giữ nguyên ngày, không thì lấy số đang có làm mốc mới
  const nay = key(new Date()), da = +m.da || 0, muon = C.noRong(s.debts) - (+m.no || 0);
  if (C.rong(s.tx, t => t.date === m.ngay) === da) s.moc = { ...taoMoc(s, m.so, m.ngay), bu: muon };
  else s.moc = taoMoc(s, m.so + C.rong(s.tx, t => t.date >= m.ngay && t.date <= nay) - da - muon, nay);
}
let GAN = [], MOC = false;
function normalize(o) {
  const s = Object.assign(blank(), o || {});
  for (const k of ['tx', 'ev', 'tasks', 'shop', 'debts', 'funds']) if (!Array.isArray(s[k])) s[k] = [];
  for (const k of ['hab', 'notes', 'recDone', 'rates', 'ui', 'cfg']) if (!s[k] || typeof s[k] !== 'object') s[k] = {};
  const c = s.cfg;
  c.budgets = c.budgets || {};
  if (!Array.isArray(c.cards) || !c.cards.length) c.cards = [{ n: 'Tiền mặt / chuyển khoản' }];
  if (!Array.isArray(c.recurring)) c.recurring = (c.reminders || []).map(r => ({ day: r.day, t: r.t, until: r.until || '' }));
  delete c.reminders; delete c.goal; delete c.exam;
  if (!Array.isArray(c.habits) || !c.habits.length) c.habits = DEF_HABITS;
  if (!Array.isArray(c.presets)) c.presets = DEF_PRESETS;
  if (!Array.isArray(c.annual)) c.annual = [];
  c.recurring = giveIds(c.recurring);
  if (!Array.isArray(c.rules)) c.rules = [];
  if (!s.bank || typeof s.bank !== 'object') s.bank = {}; for (const k of ['wait', 'seen']) if (!Array.isArray(s.bank[k])) s.bank[k] = [];
  s.tx = s.tx.filter(t => t && typeof t.date === 'string' && isFinite(t.vnd)); // khoản hỏng làm cả trang không vẽ được
  s.tx.forEach(t => { if (!t.kind) t.kind = 'out'; });
  // tu: ngày bắt đầu theo dõi. Dữ liệu cũ không có thì tính từ đầu tháng này, để không nhắc oan các tháng trước
  const chua = c.recurring.filter(r => !r.tu); chua.forEach(r => { r.tu = key(new Date()).slice(0, 8) + '01'; }); if (chua.length) { MOC = true; GAN = ganCu(s, chua); }
  if (!s.moc || typeof s.moc !== 'object' || !isFinite(s.moc.so) || typeof s.moc.ngay !== 'string') delete s.moc; else chuanMoc(s);
  for (const x of [...s.tx, ...s.debts, s.moc && { id: s.moc.l }]) if (x && x.id > uidCuoi && x.id < Date.now() + 36e5) uidCuoi = x.id; // nhập cả gói thì mã chạy trước đồng hồ, khoản ghi sau phải lớn hơn
  delete s.les; s.v = 4;
  return s;
}
// Mỗi khoản định kỳ có mã riêng, giữ nguyên khi đổi ngày/tên/số tiền → không bị nhắc ghi lại lần hai.
// Mã đầu tiên trùng cách ghi cũ (ngày|tên) nên dữ liệu đã ghi trước đây vẫn khớp.
function giveIds(list, old) {
  const free = (old || []).slice(), take = f => { const i = free.findIndex(f); return i < 0 ? null : free.splice(i, 1)[0]; };
  const link = list.map(r => r.id ? r : null);
  for (const same of [(r, o) => o.day === r.day && o.t === r.t && o.amt === r.amt, (r, o) => o.day === r.day && o.t === r.t, (r, o) => C.fold(o.t) === C.fold(r.t), (r, o) => o.amt === r.amt && (o.tg ? o.until === r.until : o.day === r.day)])
    list.forEach((r, i) => { if (!link[i]) link[i] = take(o => same(r, o)); });
  const used = new Set(link.filter(Boolean).map(o => o.id));
  return list.map((r, i) => {
    const o = link[i]; if (o === r) return r;
    const cung = o && (o.kind || 'out') === (r.kind || 'out');
    if (o) return Object.assign({}, r, { id: o.id, tu: o.tu }, cung && (o.t === r.t || o.tg) && o.cat ? { cat: o.cat } : {}, cung && o.tg ? { tg: 1, ...(o.mua ? { mua: o.mua } : {}) } : {}, cung && o.ho ? { ho: o.ho } : {}, cung && o.card ? { card: o.card } : {});
    let id = r.day + '|' + r.t, k = 1; while (used.has(id)) id = r.day + '|' + r.t + '#' + (++k); used.add(id);
    return Object.assign({}, r, { id });
  });
}
let S, SAVE_ERR = '', LOCKED = false;
function warn() { const w = $('#warn'); w.hidden = !SAVE_ERR; $('#warn-t').textContent = SAVE_ERR; }
(function load() {
  let raw = null;
  try { raw = localStorage.getItem(KEY); const o = JSON.parse(raw || 'null'); if (o !== null && (typeof o !== 'object' || Array.isArray(o))) throw 0; S = normalize(o); }
  catch (e) {
    S = normalize(null); if (raw === null) return;
    // dữ liệu hỏng: cất nguyên bản sang chỗ khác TRƯỚC khi ghi bất cứ thứ gì; không cất được thì khóa, không ghi đè
    try { localStorage.setItem(KEY + '.hong', raw); } catch (er) { LOCKED = true; }
    SAVE_ERR = 'Dữ liệu trên máy bị hỏng nên app đang mở bản trống. ' + (LOCKED ? 'App tạm khóa lưu để không ghi đè dữ liệu cũ.' : 'Bản hỏng vẫn được giữ lại.') + ' Bạn bấm Mở sao lưu rồi khôi phục từ file hoặc mã sao lưu gần nhất.';
  }
})();
// Trả về true/false; lỗi thì hiện dải cảnh báo cố định tới khi lưu được, vì thông báo nhỏ dễ bị thông báo “Đã ghi” đè mất
function persist() {
  try { if (LOCKED) throw 0; localStorage.setItem(KEY, JSON.stringify(S)); if (/^CHƯA LƯU/.test(SAVE_ERR)) { SAVE_ERR = ''; warn(); } return true; }
  catch (e) {
    const cat = !LOCKED && banCat(); // hết chỗ: bỏ bản cất trước khi khôi phục để lấy chỗ cho dữ liệu đang dùng
    if (cat) { localStorage.removeItem(TRUOC); try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch (er) { try { localStorage.setItem(TRUOC, cat); } catch (e2) {} } }
    if (!LOCKED) SAVE_ERR = 'CHƯA LƯU ĐƯỢC: bộ nhớ trình duyệt đầy hoặc bị chặn. Đóng app lúc này sẽ mất các khoản vừa ghi. Bạn bấm Mở sao lưu, chọn Sao chép mã sao lưu rồi cất vào Ghi chú.'; warn(); return false;
  }
}
try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}

/* ---------- thông báo, hỏi, biểu mẫu ---------- */
let tt;
// Bảng đang mở che mọi thứ nằm ngoài nó, kể cả thông báo và nút Hoàn tác: thông báo phải nằm trong bảng trên cùng
const datToast = () => { const d = ['#dlg', '#form', '#sheet', '#bank'].map(q => $(q)).find(d => d && d.open) || document.body, el = $('#toast'); if (el.parentNode !== d) d.append(el); };
function toast(t, ms, label, fn, label2, fn2) { // nút thứ hai: đổi lại lựa chọn mặc định
  datToast();
  if (SAVE_ERR && (LOCKED || /^CHƯA LƯU/.test(SAVE_ERR)) && /^(Đã |Tiền vào|Lịch hẹn)/.test(t) && !/^Đã sao chép/.test(t)) t = 'Chưa lưu được vào máy · ' + t.replace(/^Đã /, '');
  const el = $('#toast'), b = $('#toast-b');
  $('#toast-t').textContent = String(t).replace(/\S{31,}/g, x => x.slice(0, 28) + '…'); b.hidden = !label; b.textContent = label || ''; const b2 = $('#toast-c'); b2.hidden = !label2; b2.textContent = label2 || ''; b2.onclick = label2 ? () => { el.classList.remove('show'); fn2(); } : null; el.classList.toggle('hai', !!label2); b.onclick = label ? () => { el.classList.remove('show'); fn(); } : null;
  el.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), ms || (label ? 5000 : 2400));
}
function ask(text, ok, no) {
  return new Promise(res => {
    const d = $('#dlg'); $('#dlg-t').textContent = text; $('#dlg-ok').textContent = ok || 'Đồng ý'; $('#dlg-no').textContent = no || 'Hủy';
    const done = v => { d.close(); $('#dlg-ok').onclick = $('#dlg-no').onclick = null; res(v); };
    $('#dlg-ok').onclick = () => done(true); $('#dlg-no').onclick = () => done(false);
    d.showModal();
  });
}
// Sao chép; máy chặn thì hiện chữ ngay dưới nút, chọn sẵn, để chép tay
const boChep = () => $$('.chep').forEach(x => x.remove());
async function saoChep(chu, sau, xong) {
  boChep();
  try { await navigator.clipboard.writeText(chu); toast(xong, xong.length > 40 ? 6000 : 0); return true; } catch (e) {}
  const o = document.createElement('textarea'); o.className = 'chep'; o.readOnly = true; o.value = chu; o.setAttribute('aria-label', 'Nội dung để chép'); sau.after(o);
  o.focus(); o.setSelectionRange(0, chu.length); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
  if (ok) { o.remove(); toast(xong, xong.length > 40 ? 6000 : 0); return true; }
  toast('Máy chặn sao chép. Chữ đã chọn sẵn bên dưới: giữ vào rồi bấm Sao chép', 7000); return false;
}
let FORM = null;
const luaChon = x => x.options.map(([v, n]) => `<option value="${esc(v)}"${v === x.value ? ' selected' : ''}>${esc(n)}</option>`).join('');
function veQuanh(f) { // mọi thứ trừ các ô nhập
  $('#fm-title').textContent = f.title; $('#fm-save').textContent = f.saveLabel || 'Lưu';
  $('#fm-info').textContent = f.info || ''; $('#fm-info').hidden = !f.info;
  $('#fm-foot').textContent = f.foot || ''; $('#fm-foot').hidden = !f.foot;
  $('#fm-extra').innerHTML = (f.extras || []).map((x, i) => `<button class="btn ${x.cls || 'plain'}" type="button" data-fx="${i}" style="margin-top:${i ? 10 : 24}px">${esc(x.label)}</button>`).join('');
}
// Biểu mẫu sửa một mục đã có: chỉ giữ cách tìm lại mục đó (lay) và cách dựng biểu mẫu từ nó (lam), không giữ đối tượng.
// Cửa sổ khác lưu thì dữ liệu được nạp lại; lamMoiForm dựng lại từ mục mới nhất, ô nào bạn đã sửa thì giữ chữ của bạn.
const timMa = (ds, id) => (ds === 'wait' ? S.bank.wait : S[ds]).find(x => x.id === id);
const moForm = (lay, lam) => openForm(Object.assign(lam(lay()), { lay, lam })), maForm = (ds, id, lam) => moForm(() => timMa(ds, id), lam);
const MAT_CHU = 'Mục này vừa bị xóa, hoàn tác hoặc đã xử lý ở cửa sổ khác. Chưa lưu gì, bấm Hủy để đóng.';
function lamMoiForm() {
  if (!$('#form').open || !FORM || !FORM.lay) return; const { lay, lam } = FORM, o = lay();
  FORM.mat = !o; if (!o) { $('#fm-info').textContent = MAT_CHU; $('#fm-info').hidden = false; return; }
  FORM = Object.assign(lam(o), { lay, lam }); veQuanh(FORM);
  for (const x of FORM.fields) {
    const el = $(`#fm-body [data-f=${x.id}]`), cu = el.value, v = String(x.value ?? ''); let sua = cu !== el._goc;
    if (x.type === 'select') { el.innerHTML = luaChon(x); if (sua) el.value = cu; if (el.selectedIndex < 0) { sua = false; el.value = v; } } else if (!sua && cu !== v) el.value = v;
    el._goc = sua ? v : el.value;
  }
}
function openForm(f) {
  FORM = f;
  veQuanh(f);
  $('#fm-body').innerHTML = f.fields.map(x => `<label class="field"><span>${esc(x.label)}</span>${x.type === 'select'
    ? `<select data-f="${x.id}">${luaChon(x)}</select>`
    : `<input data-f="${x.id}" type="${x.type === 'date' || x.type === 'month' ? x.type : 'text'}"${x.type === 'amount' ? ' inputmode="decimal" data-tien' : ''} value="${esc(x.value ?? '')}" placeholder="${esc(x.ph || '')}" maxlength="${x.max || 100}">`}</label>`).join('');
  $$('#fm-body [data-f]').forEach(el => { el._goc = el.value; });
  if (!$('#form').open) $('#form').showModal();
  const first = $('#fm-body [data-f]'); if (first && f.focus !== false) setTimeout(() => first.focus(), 50);
}
function formVals() { const v = {}; $$('#fm-body [data-f]').forEach(el => { const x = FORM.fields.find(f => f.id === el.dataset.f); v[el.dataset.f] = x.type === 'amount' ? num(el.value) : el.value.trim(); }); return v; }

/* ---------- ngày ---------- */
let NOW = new Date(), TODAY = key(NOW);
let VIEW = { y: NOW.getFullYear(), m: NOW.getMonth() }, SEL = TODAY;
function tick() {
  const n = new Date();
  if (key(n) !== TODAY) { // qua nửa đêm: Hôm nay, ngày đang chọn và tháng đang xem (nếu đang ở tháng hiện tại) đi theo ngày mới
    const was = SEL === TODAY, wasMonth = VIEW.y === NOW.getFullYear() && VIEW.m === NOW.getMonth();
    NOW = n; TODAY = key(n); if (was) SEL = TODAY; if (wasMonth) VIEW = { y: n.getFullYear(), m: n.getMonth() }; render();
  } else NOW = n;
}
setInterval(tick, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { tick(); CU.add('hom'); veTrang(); } });
const cardOf = n => S.cfg.cards.find(c => c.n === n) || {};
const curCard = () => S.cfg.cards.some(c => c.n === S.ui.card) ? S.ui.card : S.cfg.cards[0].n;
const ymOf = d => d.getFullYear() + '-' + pad(d.getMonth() + 1);
const recKey = (ym, r) => ym + '|' + r.id;

/* ---------- các nguồn "cần để ý" dùng chung cho Hôm nay, Sắp tới, huy hiệu ---------- */
const ngayKy = (r, ym) => ym + '-' + pad(Math.min(r.day, new Date(+ym.slice(0, 4), +ym.slice(5), 0).getDate())); // tháng thiếu ngày thì lấy ngày cuối tháng
const thangTruoc = ym => ymOf(new Date(+ym.slice(0, 4), +ym.slice(5) - 2, 1)), thang = ym => 'tháng ' + +ym.slice(5);
const kyMo = (r, ym) => r.amt > 0 && trongKy(r, ym) && !S.recDone[recKey(ym, r)];
const congThang = (ym, n) => ymOf(new Date(+ym.slice(0, 4), +ym.slice(5) - 1 + n, 1));
const kyCon = r => { let n = 0; if (r.tg && r.until) for (let ym = r.tu.slice(0, 7); ym <= r.until; ym = congThang(ym, 1)) if (!S.recDone[recKey(ym, r)]) n++; return n; }; // trả góp: còn mấy kỳ chưa ghi
// các kỳ trước tháng ym còn sót. Khoản thường chỉ xét tháng liền trước, tính từ khi có khoản này; trả góp thì mọi kỳ, vì bỏ sót kỳ nào là thiếu tiền kỳ đó
const kySot = (r, ym) => { if (!r.tg) { const t = thangTruoc(ym); return kyMo(r, t) && ngayKy(r, t) >= r.tu ? [t] : []; } const ds = []; for (let m = r.tu.slice(0, 7); m < ym; m = congThang(m, 1)) if (kyMo(r, m)) ds.push(m); return ds; };
const kyQua = (r, ym) => kySot(r, ym).pop() || '';
function recDueNow() { // khoản định kỳ có số tiền chưa ghi/bỏ qua: kỳ còn sót của tháng trước, rồi kỳ tháng này đã tới ngày
  const ym = TODAY.slice(0, 7), R = S.cfg.recurring;
  return [...R.flatMap(r => kySot(r, ym).map(m => ({ r, ym: m, sot: true }))), ...R.filter(r => kyMo(r, ym) && ngayKy(r, ym) <= TODAY).map(r => ({ r, ym }))];
}
const kyCua = id => Object.keys(S.recDone).find(k => S.recDone[k] === id);
const boKy = id => { const t = S.tx.find(x => x.id === id); for (const k in S.recDone) if (S.recDone[k] === id) { if (t && t.dk === 2) S.recDone[k] = 'skip'; else delete S.recDone[k]; } }; // gọi trước khi xóa khoản: kỳ vốn đã bỏ qua thì trở lại bỏ qua
// Ghi tay mà khớp đúng một khoản định kỳ còn mở thì tính là đã ghi kỳ đó, để không nhắc lại và không ghi đúp. Hai khoản cùng khớp thì không đoán.
// dk: 1 = app tự gắn, 2 = app tự gắn vào kỳ đã bỏ qua, 0 = bạn đã nói không phải
function ganKy(t) {
  if (t.dk === 0 || kyCua(t.id)) return '';
  const ym = t.date.slice(0, 7), xa = (r, m) => Math.abs(C.daysBetween(fromKey(ngayKy(r, m)), fromKey(t.date)));
  const khop = S.cfg.recurring.filter(r => khopDK(r, t)); let ds = khop.map(r => [r, [kyMo(r, ym) && ym >= r.tu.slice(0, 7) ? ym : '', kyQua(r, ym)].filter(Boolean).sort((a, b) => xa(r, a) - xa(r, b))[0]]).filter(x => x[1]);
  if (!ds.length) ds = khop.filter(r => S.recDone[recKey(ym, r)] === 'skip').map(r => [r, ym]); // bỏ qua rồi mới trả
  if (ds.length !== 1) return '';
  const [r, m] = ds[0], k = recKey(m, r); t.dk = S.recDone[k] === 'skip' ? 2 : 1; S.recDone[k] = t.id; return ' · tính là khoản định kỳ ' + r.t + (m === ym ? '' : ' ' + thang(m));
}
const openTasks = () => S.tasks.filter(t => !t.done);
const dueTasks = () => openTasks().filter(t => t.due && t.due <= TODAY).sort((a, b) => a.due.localeCompare(b.due));
function annualSoon(maxDays) { return S.cfg.annual.map(a => Object.assign({ a }, C.annualNext(a.d, a.m, a.y, NOW))).filter(x => x.days <= maxDays).sort((a, b) => a.days - b.days); }

/* ---------- Hôm nay ---------- */
const sumOut = arr => arr.filter(t => !isIn(t)).reduce((a, t) => a + t.vnd, 0), sumIn = arr => arr.filter(isIn).reduce((a, t) => a + t.vnd, 0);
const RM = matchMedia('(prefers-reduced-motion: reduce)');
// Số đổi thì chỉ các chữ số khác trước mới lăn lên. Chữ trong trang luôn là số đúng ngay lập tức, không đếm qua số sai.
const SO = {};
function lanSo(el, key) {
  const now = el.textContent, old = SO[key]; SO[key] = now; if (old === undefined || old === now || RM.matches) return;
  const txt = [...el.childNodes].find(n => n.nodeType === 3); if (!txt) return; const a = txt.data.trimEnd(), o = old.slice(0, old.length - (now.length - a.length)), f = document.createDocumentFragment();
  [...a].forEach((c, i) => { const same = o[o.length - a.length + i] === c, b = document.createElement('span'); b.textContent = c; if (!same) { b.className = 'lan'; b.style.animationDelay = i * 18 + 'ms'; } f.append(b); }); f.append(txt.data.slice(a.length)); txt.replaceWith(f);
}
let cotCu = '';
function bar14() { // 14 ngày gần nhất, cột cuối là hôm nay
  const ks = Array.from({ length: 14 }, (_, i) => key(new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate() - 13 + i))), by = {};
  S.tx.forEach(t => { if (t.date >= ks[0] && !isIn(t)) by[t.date] = (by[t.date] || 0) + t.vnd; });
  const d = ks.map(k => by[k] || 0), m = Math.max(...d);
  return m > 0 ? `<div class="b14" role="img" aria-label="Chi 14 ngày qua, ngày cao nhất ${esc(money(m))}"><div>${d.map((v, i) => `<i${i === 13 ? ' class="now"' : ''} style="--i:${i};height:${v > 0 ? Math.max(12, Math.round(v / m * 100)) : 5}%"></i>`).join('')}</div><small>14 ngày qua</small></div>` : '';
}
function rHome() {
  $('#today').textContent = DOW[NOW.getDay()] + ', ' + NOW.getDate() + ' tháng ' + (NOW.getMonth() + 1);
  quickHint();
  const ymNow = TODAY.slice(0, 7), mon = S.tx.filter(t => t.date.startsWith(ymNow)), day = S.tx.filter(t => t.date === TODAY);
  const dOut = sumOut(day);
  if (ve('#spend', `<div class="tien"><div><span class="k">Đã chi hôm nay</span><span class="big" style="display:block">${dOut.toLocaleString('vi-VN')} <small>đ</small></span></div>${bar14()}
    <div class="thg"><span>Tháng ${NOW.getMonth() + 1}: chi <b>${money(sumOut(mon))}</b></span><span>Tiền vào tháng này <b class="green">${sgn(sumIn(mon), true)}</b></span><span class="lm-balance">${S.moc ? `đang có ${soCo(dangCo().co)}` : 'Chưa nhập số dư · xem tab Tiền'}</span></div></div>`)) {
    lanSo($('#spend .big'), 'ngay'); const b = $('#spend .b14'), k = b ? b.innerHTML : ''; if (b && k !== cotCu) b.classList.add('moc'); cotCu = k;
  } // cột chỉ mọc lại khi số liệu đổi
  ve('#chips', S.cfg.presets.map((p, i) => `<button type="button" class="tile c${i % 6}" data-pre="${i}" aria-label="${esc(p.t)} ${esc(money(p.amt))}">${icon(p.cat, p.t)}<b>${esc(p.t)}</b><small>${p.amt.toLocaleString('vi-VN')}</small></button>`).join('')
    + (S.cfg.presets.length % 4 === 0 ? '' : '<button type="button" class="tile" data-add aria-label="Khoản khác">' + Tranh('cong') + '<b>Khác</b><small>tự nhập</small></button>'));

  // vừa ghi gì hôm nay: thấy ngay và chạm để sửa, không phải sang tab Tháng
  const nay = day.slice().sort((a, b) => b.id - a.id); $('#vua-wrap').hidden = !nay.length;
  ve('#vua', nay.slice(0, 3).map(t => txRow(t)).join('') + (nay.length > 3 ? `<div class="row tap" data-xemngay role="button" tabindex="0"><span class="main add">Xem cả ${nay.length} khoản hôm nay</span><span class="chev">›</span></div>` : ''));
  const rows = [];
  recDueNow().forEach(({ r, ym, sot }) => rows.push(`<div class="row"><div class="main"><span>${esc(r.t)}</span><small>${sot ? '<span class="red">Còn sót ' + thang(ym) + '</span>' : 'Ngày ' + r.day} · ${r.kind === 'in' ? '<span class="green">' + sgn(r.amt, true) + '</span>' : money(r.amt)}${r.ho ? ' · mua hộ ' + esc(r.ho) : ''}</small></div><button type="button" class="mini" data-recskip="${esc(recKey(ym, r))}">Bỏ qua</button><button type="button" class="mini pri" data-recgo="${esc(recKey(ym, r))}">Ghi</button></div>`));
  const last = new Date(NOW.getFullYear(), NOW.getMonth() + 1, 0).getDate();
  S.cfg.recurring.filter(r => !(r.amt > 0) && Math.min(r.day, last) === NOW.getDate() && !(r.until && ymNow > r.until)).forEach(r => rows.push(`<div class="row"><span class="main"><span>${esc(r.t)}</span><small>Nhắc hằng tháng</small></span><span class="tag today">Hôm nay</span></div>`));
  const lb = S.ui.lastBackup || 0, hasData = S.tx.length + S.ev.length + S.tasks.length > 0;
  const nb = S.bank.wait.length; if (nb) rows.unshift(`<div class="row tap" data-bank role="button" tabindex="0"><div class="main"><span>${nb} giao dịch ngân hàng chờ duyệt</span><small>Chạm để xem và ghi vào app</small></div><span class="chev">›</span></div>`);
  if (hasData && Date.now() - lb > 7 * 864e5) rows.push(`<div class="row tap" data-backup role="button" tabindex="0"><div class="main"><span>Sao lưu dữ liệu</span><small>${lb ? 'Lần trước ' + Math.floor((Date.now() - lb) / 864e5) + ' ngày trước' : 'Chưa sao lưu lần nào'} · chạm để lưu file vào iCloud</small></div><span class="chev">›</span></div>`);
  annualSoon(3).forEach(x => rows.push(`<div class="row"><div class="main"><span>${esc(x.a.t)}</span>${x.age ? `<small>tròn ${x.age} tuổi</small>` : ''}</div><span class="tag${x.days === 0 ? ' today' : ''}">${x.days === 0 ? 'Hôm nay' : 'Còn ' + x.days + ' ngày'}</span></div>`));
  ve('#todo', (rows.length ? lmGroup('Cần để ý', rows.length) : '') + rows.join(''));

  // Lịch & việc hôm nay: lịch hẹn theo giờ → việc đến hạn / quá hạn → thói quen
  const nowHM = pad(NOW.getHours()) + ':' + pad(NOW.getMinutes()), evs = evOn(TODAY), h = S.hab[TODAY] || {};
  const due = dueTasks(), ag = evs.length ? [lmGroup('Lịch hẹn hôm nay', evs.length), ...evs.map(e => evRow(e, e.time && (e.end || e.time) < nowHM))] : [];
  if (due.length) ag.push(lmGroup('Việc đến hạn', due.length));
  due.forEach(t => { const late = C.daysBetween(fromKey(t.due), NOW); ag.push(taskRow(t, '', 'Việc · ' + (late > 0 ? `<span class="red">quá hạn ${late} ngày</span>` : 'hạn hôm nay'))); });
  if (S.cfg.habits.length) ag.push(lmGroup('Thói quen mỗi ngày', S.cfg.habits.filter(x => h[x.id]).length + '/' + S.cfg.habits.length));
  S.cfg.habits.forEach(x => { const st = streak(x.id); ag.push(habitRow(x, h[x.id], ['Thói quen', x.s || 'mỗi ngày', st > 1 ? st + ' ngày liền' : ''].filter(Boolean).join(' · '))); });
  ve('#agenda', ag.join('') + `<div class="row tap" data-add-ev="${TODAY}" role="button" tabindex="0"><span class="main add">Thêm lịch hẹn</span><span class="chev">+</span></div>`);
}
function rBadge() { const b = dueTasks().length; $('#vbadge').hidden = !b; $('#vbadge').textContent = b; }
function txRow(t, dau) {
  const trong = S.moc && t.date >= S.moc.ngay && t.id > S.moc.l && S.moc.co.includes(t.id) ? ' · trong số dư' : ''; // ghi sau lúc nhập số dư mà không cộng trừ
  return `<div class="row tap lm-transaction${isIn(t) ? ' is-income' : ''}" data-edit="${t.id}" role="button" tabindex="0"><span class="lm-row-icon" aria-hidden="true">${isIn(t) ? Tranh('xu') : icon(t.cat, t.note)}</span><div class="main"><span>${esc(t.note || catName(t.cat))}</span><small>${esc(dau || catName(t.cat))}${isIn(t) || S.cfg.cards.length < 2 ? '' : ' · ' + esc(t.card)}${t.cur !== 'VND' ? ' · ' + money(t.amt, t.cur) + ' × ' + t.rate.toLocaleString('vi-VN') + (t.fee ? ' + phí ' + money(t.fee) : '') : ''}${trong}</small></div><span class="val${isIn(t) ? ' green' : ''}">${isIn(t) ? sgn(t.vnd, true) : sgn(-t.vnd)}</span></div>`;
}
function habitRow(x, on, tag) {
  return `<div class="row lm-habit-row${on ? ' done' : ''}"><button type="button" class="chk${on ? ' on' : ''}" data-h="${esc(x.id)}" aria-pressed="${!!on}" aria-label="${esc(x.t)}">${CHECK}</button><div class="main"><span>${esc(x.t)}</span><small>${esc(tag)}</small></div></div>`;
}
function streak(id) {
  let c = 0; const d = new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate());
  if (!(S.hab[key(d)] || {})[id]) d.setDate(d.getDate() - 1);
  while ((S.hab[key(d)] || {})[id]) { c++; d.setDate(d.getDate() - 1); }
  return c;
}
function evOn(k) { return S.ev.filter(e => e.date === k).sort((a, b) => (a.time || '99').localeCompare(b.time || '99') || a.id - b.id); }
function evRow(e, past) { const sub = [e.end ? 'đến ' + e.end : '', e.place, e.note].filter(Boolean); return `<div class="row tap${past ? ' past' : ''}" data-ev="${e.id}" role="button" tabindex="0"><span class="time">${e.time ? esc(e.time) : 'Cả ngày'}</span><span class="evbar"></span><div class="main"><span>${esc(e.title)}</span>${sub.length ? `<small>${sub.map(esc).join(' · ')}</small>` : ''}</div></div>`; }
function taskRow(t, tag, sub) {
  return `<div class="row lm-task-row${t.done ? ' done' : t.due && t.due < TODAY ? ' is-overdue' : t.due === TODAY ? ' is-today' : ''}"><button type="button" class="chk${t.done ? ' on' : ''}" data-tdone="${t.id}" aria-pressed="${!!t.done}" aria-label="Xong: ${esc(t.t)}">${CHECK}</button><div class="main tap" data-task="${t.id}" role="button" tabindex="0"><span>${esc(t.t)}</span>${sub ? `<small>${sub}</small>` : ''}</div>${tag || ''}</div>`;
}

/* ---------- Tháng ---------- */
// So với tháng trước (tháng này chỉ so tới cùng ngày) và dự báo cuối tháng
function rCompare(y, m) {
  const c = C.monthCompare(S.tx, y, m, NOW), has = c.total > 0 || c.prevFull > 0, box = $('#mcmp-wrap'); box.hidden = !has; if (!has) return;
  const row = (t, small, val, cls) => `<div class="row"><div class="main"><span>${t}</span>${small ? `<small>${small}</small>` : ''}</div><span class="val ${cls || ''}">${val}</span></div>`;
  let h = c.prev > 0 ? row(c.diff > 0 ? 'Chi nhiều hơn tháng trước' : c.diff < 0 ? 'Chi ít hơn tháng trước' : 'Bằng tháng trước', (c.current && c.upto < c.days ? 'Tính tới ngày ' + c.upto + ' của mỗi tháng · ' : '') + 'tháng trước ' + money(c.prev), sgn(c.diff, true), c.diff > 0 ? 'red' : 'green') : c.prevFull > 0 ? row('Tới ngày ' + c.upto + ' tháng trước chưa chi khoản nào', 'Cả tháng trước chi ' + money(c.prevFull), '') : row('Tháng trước chưa có khoản chi để so', '', '');
  if (c.prev > 0) h += c.cats.filter(x => x.diff).slice(0, 3).map(x => row(esc(catName(x.cat)), money(x.prev) + ' → ' + money(x.now), sgn(x.diff, true), x.diff > 0 ? 'red' : 'green')).join('');
  if (c.current && c.upto >= 7 && c.upto < c.days) { // dự báo: khoản cố định tính riêng, phần còn lại tính theo mức chi mỗi ngày
    const ym = TODAY.slice(0, 7), dk = new Set(Object.values(S.recDone)), cd = S.tx.filter(t => dk.has(t.id) && !isIn(t) && t.date.startsWith(ym)); // khoản định kỳ đã ghi, kể cả kỳ còn sót của tháng trước
    const fixed = sumOut(cd.filter(t => t.date <= TODAY)), sau = sumOut(cd) - fixed, left = S.cfg.recurring.filter(r => r.kind !== 'in' && !r.ho && kyMo(r, ym)).reduce((a, r) => a + r.amt, 0);
    const est = Math.round((c.total + (c.total - fixed) / c.upto * (c.days - c.upto) + left + sau) / 1000) * 1000;
    h += row('Dự báo cả tháng', 'Theo mức chi hiện tại' + (left ? ' + ' + money(left) + ' định kỳ chưa ghi' : ''), 'khoảng ' + money(est));
  }
  ve('#mcmp', h);
}
let LAN_KY = 0, TONG = '', NHOM = { ym: '', cat: '' }; // câu tổng kết để sao chép; nhóm chi đang mở
function rMonth() {
  const { y, m } = VIEW, ym = y + '-' + pad(m + 1);
  $('#mname').textContent = 'Tháng ' + (m + 1); $('#myear').textContent = 'Năm ' + y;
  const mon = S.tx.filter(t => t.date.startsWith(ym)), out = sumOut(mon), inn = sumIn(mon), net = inn - out;
  ve('#msum', `<div>Tiền vào<b class="green">${sgn(inn, true)}</b></div><div>Đã chi<b>${out ? sgn(-out) : money(0)}</b></div><div>${net < 0 ? 'Chi vượt tiền vào' : 'Chênh lệch'}<b class="${net < 0 ? 'red' : ''}">${net < 0 ? sgn(net) : money(net)}</b></div>`);
  if ($('#lm-month-note')) ve('#lm-month-note', lmSummary([[mon.length, 'khoản đã ghi'], [new Set(mon.map(t => t.date)).size, 'ngày có thu chi'], [S.ev.filter(e => e.date.startsWith(ym)).length, 'lịch hẹn']]));
  rCompare(y, m);
  if (!SEL.startsWith(ym)) SEL = ym === TODAY.slice(0, 7) ? TODAY : ym + '-01';
  const byDay = {}, evDay = {}; S.ev.forEach(e => { evDay[e.date] = (evDay[e.date] || 0) + 1; });
  mon.forEach(t => { const b = byDay[t.date] = byDay[t.date] || { o: 0, i: 0 }; isIn(t) ? b.i += t.vnd : b.o += t.vnd; });
  const first = new Date(y, m, 1), last = new Date(y, m + 1, 0).getDate(), off = (first.getDay() + 6) % 7;
  const lvl = v => v <= 0 ? 0 : v < 100000 ? 1 : v < 200000 ? 2 : 3;
  let html = '';
  for (let i = 0; i < off; i++) html += '<span class="day pad"></span>';
  for (let d = 1; d <= last; d++) {
    const k = ym + '-' + pad(d), b = byDay[k] || { o: 0, i: 0 }, ne = evDay[k] || 0, fut = k > TODAY;
    const lab = d + ' tháng ' + (m + 1) + (b.o ? ', chi ' + money(b.o) : '') + (b.i ? ', tiền vào ' + money(b.i) : '') + (ne ? ', ' + ne + ' lịch hẹn' : '');
    html += `<button type="button" class="day${fut && !b.o ? '' : ' l' + lvl(b.o)}${fut ? ' fut' : ''}${k === TODAY ? ' today' : ''}${k === SEL ? ' sel' : ''}" data-day="${k}" aria-label="${esc(lab)}">${ne || b.i ? `<span class="dots">${b.i ? '<i class="i"></i>' : ''}${ne ? '<i class="e"></i>' : ''}</span>` : ''}<span class="d">${d}</span>${b.o ? `<span class="a">${kd(b.o)}</span>` : ''}</button>`;
  }
  ve('#days', html); rDay();

  const days = []; for (let d = 1; d <= last; d++) { const k = ym + '-' + pad(d); if (k <= TODAY) days.push(k); }
  const H = S.cfg.habits, cnt = x => days.filter(k => (S.hab[k] || {})[x.id]).length;
  ve('#mhab', days.length ? H.map(x => `<div class="row lm-habit-history-row"><span class="main"><span>${esc(x.t)}</span>${lmMeter(cnt(x), days.length, x.t)}</span><span class="val">${cnt(x)}/${days.length} ngày</span></div>`).join('') : lmEmpty('lich', 'Tháng này chưa bắt đầu.', 'Thói quen sẽ được tổng kết theo những ngày bạn đã đánh dấu.'));
  const byCat = {}; mon.filter(t => !isIn(t)).forEach(t => byCat[t.cat] = (byCat[t.cat] || 0) + t.vnd);
  const nhom = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
  if (NHOM.ym !== ym) NHOM = { ym, cat: '' };
  ve('#mcat', nhom.map(([c, v]) => { // chạm một nhóm thì các khoản của nhóm đó mở ra ngay bên dưới
    const ds = mon.filter(t => !isIn(t) && t.cat === c).sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id), mo = NHOM.cat === c;
    return `<div class="brow tap lm-report-category" data-nhom="${esc(c)}" role="button" tabindex="0" aria-expanded="${mo}"><div class="t"><span>${esc(catName(c))}</span><b>${money(v)}</b></div><div class="bar"><i style="width:${v / out * 100}%"></i></div><small>${so(v / out * 100, 0)}% · ${ds.length} khoản</small></div>` + (mo ? `<div class="con">${ds.map(t => txRow(t, dm(t.date))).join('')}</div>` : '');
  }).join('') || lmEmpty('gio', 'Chưa chi khoản nào trong tháng này.', 'Các nhóm chi sẽ xuất hiện sau khi bạn ghi khoản đầu tiên.'));
  TONG = 'Tổng kết tháng ' + (m + 1) + '/' + y + '\n'
    + 'Tiền vào: ' + money(inn) + ' · Đã chi: ' + money(out) + ' · ' + (net < 0 ? 'Chi vượt: ' + money(-net) : 'Chênh lệch: ' + money(net)) + '\n'
    + (nhom.length ? 'Chi theo nhóm: ' + nhom.map(([c, v]) => catName(c) + ' ' + money(v)).join('; ') + '\n' : '')
    + (days.length ? 'Thói quen: ' + H.map(x => x.t + ' ' + cnt(x) + '/' + days.length).join('; ') : '');
  boChep();
}
// phần chi tiết của ngày đang chọn
function rDay() {
  const sd = fromKey(SEL), items = S.tx.filter(t => t.date === SEL).sort((a, b) => b.id - a.id), devs = evOn(SEL);
  const lastSel = new Date(sd.getFullYear(), sd.getMonth() + 1, 0).getDate();
  const ann = S.cfg.annual.filter(a => a.m === sd.getMonth() + 1 && Math.min(a.d, lastSel) === sd.getDate());
  const dayOut = sumOut(items), dayIn = sumIn(items);
  ve('#dtitle', '<span>' + esc(DOW[sd.getDay()] + ' ' + sd.getDate() + '/' + (sd.getMonth() + 1)) + '</span>' + (dayOut || dayIn ? '<b>' + [dayOut ? 'chi ' + esc(money(dayOut)) : '', dayIn ? '<span class="green">' + esc(sgn(dayIn, true)) + '</span>' : ''].filter(Boolean).join(' · ') + '</b>' : ''));
  ve('#dlist', ann.map(a => `<div class="row"><span class="main"><span>${esc(a.t)}</span></span><span class="tag">Hằng năm</span></div>`).join('')
    + devs.map(e => evRow(e)).join('')
    + items.map(t => txRow(t)).join('')
    + (!ann.length && !devs.length && !items.length && !S.notes[SEL] ? lmEmpty('lich', 'Ngày này chưa có ghi chép.', 'Thêm một khoản, lịch hẹn hoặc ghi chú bên dưới.') : '')
    + (S.notes[SEL] ? `<div class="row tap" data-note="${SEL}" role="button" tabindex="0"><div class="main"><small>Ghi chú</small><span>${esc(S.notes[SEL])}</span></div><span class="chev">›</span></div>` : '')
    + `<div class="row tap" data-add-day="${SEL}" role="button" tabindex="0"><span class="main add">Thêm khoản hoặc lịch hẹn</span><span class="chev">+</span></div>`
    + (S.notes[SEL] || SEL > TODAY ? '' : `<div class="row tap" data-note="${SEL}" role="button" tabindex="0"><span class="main add">Thêm ghi chú cho ngày này</span><span class="chev">+</span></div>`));
}
function chonNgay(k) { // chạm một ngày: chỉ đổi hai ô và danh sách bên dưới
  const el = $('#days'); el.querySelector('.day.sel')?.classList.remove('sel'); SEL = k; el.querySelector(`[data-day="${k}"]`)?.classList.add('sel'); el._html = null; rDay();
}

/* ---------- Tiền ---------- */
// Dòng tiền theo kỳ lương và số tiền đang có, tính từ lần nhập gần nhất
const kyNgay = () => S.ui.ky || (S.cfg.recurring.find(r => r.kind === 'in' && r.amt > 0) || {}).day || 1;
const dangCo = () => S.moc ? C.dangCo(S.moc, S.tx, S.debts, TODAY) : null;
const soCo = v => `<b class="${v < 0 ? 'red' : ''}">${sgn(v)}</b>`;
function rDong() {
  const ky = C.kyLuong(kyNgay(), NOW), ds = S.tx.filter(t => t.date >= ky.tu && t.date <= TODAY), inn = sumIn(ds), out = sumOut(ds), x = dangCo();
  const net = inn - out; // hai khung riêng: thu chi của kỳ, và tiền đang giữ. Gộp một khung thì dễ tưởng Đang có = Tiền vào − Đã chi
  ve('#dong', `<div class="st">Kỳ ${dm(ky.tu)} đến ${dm(ky.den)}</div><div class="sumc lm-money-flow"><div>Tiền vào<b class="green">${sgn(inn, true)}</b></div><div>Đã chi<b>${sgn(-out)}</b></div><div>${net < 0 ? 'Chi vượt tiền vào' : 'Chênh lệch'}${soCo(net)}</div></div>`
    + `<div class="st">Số dư<button type="button" data-moc>${x ? 'Nhập lại số dư' : 'Nhập số dư'}</button></div>`
    + (x ? `<div class="sumc lm-money-balance"><div>Đang có${soCo(x.co)}</div></div><p class="foot">Nhập ${dm(S.moc.ngay)}: ${sgn(S.moc.so)} · từ đó vào trừ chi ${sgn(x.thuChi, true)}${x.muon ? ' · cho mượn, trả nợ ' + sgn(-x.muon, true) : ''}</p>`
      : `<div class="lm-balance-empty">${lmEmpty('xu', 'Chưa nhập số dư', 'Nhập số tiền đang giữ để app tính “Đang có” sau mỗi khoản.')}</div>`));
}
function mocForm() {
  openForm({ title: S.moc ? 'Nhập lại số dư' : 'Nhập số dư', info: 'Nhập số thật đang có lúc này. App lấy đúng số này làm số dư, chỉ khoản phát sinh sau đó mới cộng trừ.' + (S.bank.wait.length ? ' Còn ' + S.bank.wait.length + ' giao dịch ngân hàng chờ bạn xem, nên xử lý trước rồi hãy nhập.' : ''), saveLabel: 'Lưu',
    fields: [{ id: 'mat', label: 'Tiền mặt', type: 'amount', ph: 'vd 500k' }, { id: 'tk', label: 'Trong tài khoản', type: 'amount', ph: 'cộng các ngân hàng' }, { id: 'the', label: 'Trừ nợ thẻ', type: 'amount', ph: 'bỏ trống: chưa trừ' }, { id: 'ky', label: 'Kỳ bắt đầu ngày', type: 'text', value: kyNgay() }],
    foot: 'Sau lúc nhập, quẹt thẻ là app trừ ngay, nên lúc trả nợ thẻ không trừ nữa. Bỏ trống ô nợ thẻ thì trả xong nợ cũ bạn nhập lại số dư. Có nhập nợ thẻ thì đừng cộng phần trả góp chưa tới hạn, app trừ dần từng tháng.',
    save: v => {
      const ky = +v.ky; if (!(Number.isInteger(ky) && ky >= 1 && ky <= 31)) { toast('Ngày bắt đầu kỳ từ 1 đến 31'); return false; }
      const trong = [...$$('#fm-body [data-f]')].filter(el => el.dataset.f !== 'ky').every(el => !el.value.trim());
      if (trong) { if (ky === kyNgay()) { toast('Nhập tiền mặt hoặc số trong tài khoản'); return false; } S.ui.ky = ky; toast('Đã đổi ngày bắt đầu kỳ'); return true; }
      for (const k of ['mat', 'tk', 'the']) { const el = $(`#fm-body [data-f=${k}]`); if (!el.value.trim()) v[k] = 0; if (!(v[k] >= 0)) { toast('Số tiền chưa đúng: ' + el.value); return false; } }
      if (!$('#fm-body [data-f=mat]').value.trim() && !$('#fm-body [data-f=tk]').value.trim()) { toast('Nhập tiền mặt hoặc số trong tài khoản'); return false; }
      const cu = S.moc && { ...S.moc }, kyCu = S.ui.ky, x = dangCo(), so = v.mat + v.tk - v.the;
      // các kỳ mua hộ đã ghi thì nay nằm trong số mới; ngân hàng báo trả sau đó thì vẫn trừ
      S.moc = taoMoc(S, so, TODAY); if (cu && cu.ho) S.moc.ho = Object.fromEntries(Object.entries(cu.ho).slice(-20).map(([k, o]) => [k, { ...o, tinh: 0, tay: 0 }])); S.moc.gio = new Date().toTimeString().slice(0, 5); S.ui.ky = ky; const l = S.moc.l;
      const lech = x ? so - x.co : 0;
      toast('Đang có ' + sgn(so) + (x ? lech ? ' · lệch ' + sgn(lech, true) + ' so với app tính' : ' · khớp với app' : ''), 8000, 'Hoàn tác', () => { if (!S.moc || S.moc.l !== l) return toast('Số dư đã được nhập lại ở cửa sổ khác, giữ số mới đó', 5000); if (cu) S.moc = cu; else delete S.moc; if (kyCu) S.ui.ky = kyCu; else delete S.ui.ky; persist(); render(); toast('Đã hoàn tác'); });
      return true;
    } });
}
function rMoney() {
  rDong();
  const ym = TODAY.slice(0, 7), mon = S.tx.filter(t => !isIn(t) && t.date.startsWith(ym));
  if ($('#lm-money-note')) ve('#lm-money-note', lmSummary([[S.funds.length, 'quỹ tiết kiệm'], [S.debts.filter(d => !d.done).length, 'khoản nợ đang mở'], [S.cfg.recurring.filter(r => !(r.until && ym > r.until) || kyQua(r, ym)).length, 'khoản định kỳ']]));
  // quỹ: quỹ đầu tiên chưa đủ làm thẻ lớn, các quỹ khác là dòng bên dưới
  const plan = f => { const p = C.fundPlan(f.target, f.saved, f.deadline, NOW);
    return p.left <= 0 ? 'Đã đủ mục tiêu ' + money(f.target) : p.months === null ? 'Mục tiêu ' + money(f.target) + ' · còn ' + money(p.left) : p.late ? 'Đã qua hạn, còn thiếu ' + money(p.left) : 'Mục tiêu ' + money(f.target) + ' · cần ' + money(p.perMonth) + '/tháng trong ' + p.months + ' tháng'; };
  const fs = S.funds.slice().sort((a, b) => (a.saved >= a.target) - (b.saved >= b.target)), hero = fs[0];
  ve('#funds', '<div class="st">Quỹ tiết kiệm</div>' + (hero ? `<div class="fund the-mau" data-fund="${hero.id}" role="button" tabindex="0"><div class="top"><div><div class="k">Quỹ ${esc(hero.name)}</div><div class="v">${money(hero.saved)}</div></div><span class="pct">${Math.floor(Math.min(hero.saved / hero.target, 1) * 100)}%</span></div><div class="fb"><i style="width:${Math.min(hero.saved / hero.target, 1) * 100}%"></i></div><small>${esc(plan(hero))}</small>${Tranh(/nhật|du lịch|đi |bay/i.test(hero.name) ? 'maybay' : 'heo')}</div>` : '')
    + `<div class="card lm-fund-list">${hero ? '' : lmEmpty('heo', 'Một mục tiêu, từng khoản nhỏ', 'Tạo quỹ để theo dõi phần tiền dành cho điều bạn muốn làm.')}<div class="lm-fund-items">${fs.slice(1).map(f => `<div class="brow tap" data-fund="${f.id}" role="button" tabindex="0"><div class="t"><span>${esc(f.name)}</span><b>${money(f.saved)}</b></div><div class="bar"><i style="width:${Math.min(f.saved / f.target, 1) * 100}%"></i></div><small>${esc(plan(f))}</small></div>`).join('')}</div><div class="row tap" data-newfund role="button" tabindex="0"><span class="main add">${hero ? 'Tạo quỹ khác' : 'Tạo quỹ tiết kiệm'}</span><span class="chev">+</span></div></div>`);

  // khoản định kỳ: ngày, nội dung, số tiền, tháng này đã ghi chưa
  const last = new Date(NOW.getFullYear(), NOW.getMonth() + 1, 0).getDate();
  const recs = S.cfg.recurring.filter(r => !(r.until && ym > r.until) || kyQua(r, ym)).slice().sort((a, b) => a.day - b.day);
  ve('#recs', recs.length ? recs.map((r, i) => { const done = S.recDone[recKey(ym, r)], sau = ym < r.tu.slice(0, 7), due = !sau && Math.min(r.day, last) <= NOW.getDate(), qua = kyQua(r, ym), con = kyCon(r), het = r.until && ym > r.until, bq = !het && r.amt > 0 && done === 'skip';
      const st = het ? '' : !(r.amt > 0) ? 'Nhắc hằng tháng' : sau ? 'Từ ' + dm(r.tu) : bq ? 'Tháng này: bỏ qua · chạm để mở lại' : done ? 'Tháng này: đã ghi' : due ? 'Tháng này: chưa ghi' : qua ? '' : 'Hằng tháng';
      return `<div class="row${bq ? ' tap' : ''}"${bq ? ` data-recmo="${esc(recKey(ym, r))}" role="button" tabindex="0"` : ''}><span class="dayb c${i % 6}"><small>NGÀY</small><b>${r.day}</b></span><span class="main"><span>${esc(r.t)}</span><small${qua || !done && due && r.amt > 0 ? ' class="red"' : ''}>${[st, qua && (n => n > 1 ? n + ' kỳ trước chưa ghi' : (st ? 't' : 'T') + thang(qua).slice(1) + ' chưa ghi')(kySot(r, ym).length)].filter(Boolean).join(' · ')}${r.until && !r.tg ? ' · đến ' + (+r.until.slice(5)) + '/' + r.until.slice(0, 4) : ''}</small>${r.tg ? `<small>${[con && 'Còn ' + con + ' kỳ đến ' + (+r.until.slice(5)) + '/' + r.until.slice(0, 4), r.ho && 'mua hộ ' + esc(r.ho)].filter(Boolean).join(' · ')}</small>` : ''}</span><span class="val${r.kind === 'in' ? ' green' : ''}">${r.amt > 0 ? (r.kind === 'in' ? sgn(r.amt, true) : money(r.amt)) : ''}</span></div>`; }).join('')
    : lmEmpty('lich', 'Chưa có khoản định kỳ.', 'Bấm Sửa để thêm tiền nhà, internet hoặc lịch nhận lương.'));

  const open = S.debts.filter(d => !d.done), doneN = S.debts.length - open.length;
  const ini = w => esc((String(w).trim().split(/\s+/).pop() || '?').charAt(0).toUpperCase());
  ve('#debts', (open.length ? '' : lmEmpty('xu', 'Không có khoản nợ đang mở', 'Khoản cho mượn và khoản mình nợ được theo dõi riêng ở đây.')) + open.sort((a, b) => a.date.localeCompare(b.date)).map(d => `<div class="row tap" data-debt="${d.id}" role="button" tabindex="0"><span class="av ${d.dir === 'owe_me' ? 'me' : 'i'}">${ini(d.who)}</span><div class="main"><span>${d.dir === 'owe_me' ? esc(capS(d.who)) + ' nợ mình' : 'Mình nợ ' + esc(d.who)}</span><small>${[d.note && d.note.split(' · ')[0], 'từ ' + dm(d.date), d.paid ? 'đã trả ' + money(d.paid) : ''].filter(Boolean).map(esc).join(' · ')}</small></div><span class="val ${d.dir === 'owe_me' ? 'green' : 'red'}">${d.dir === 'owe_me' ? '+' : '−'}${money(d.amt - d.paid)}</span></div>`).join('')
    + (doneN ? `<div class="row"><span class="main muted">Đã xong ${doneN} khoản</span><button type="button" class="mini" data-donedebts aria-expanded="${!!S.ui.showDone}">${S.ui.showDone ? 'Thu gọn' : 'Xem'}</button></div>` + (S.ui.showDone ? S.debts.filter(d => d.done).map(d => `<div class="row"><div class="main"><span>${esc(capS(d.who))}</span><small>${[d.dir === 'owe_me' ? 'đã trả mình' : 'mình đã trả', d.note && d.note.split(' · ')[0], dm(d.date), money(d.amt)].filter(Boolean).map(esc).join(' · ')}</small></div><button type="button" class="mini" data-molai="${d.id}" aria-label="Mở lại khoản nợ của ${esc(d.who)}">Mở lại</button><button type="button" class="mini" data-deldebt="${d.id}" aria-label="Xóa khoản nợ của ${esc(d.who)}">Xóa</button></div>`).join('') : '') : '')
    + '<div class="row tap" data-newdebt role="button" tabindex="0"><span class="main add">Thêm khoản nợ</span><span class="chev">+</span></div>');

  $('#budhdr').textContent = 'Ngân sách tháng ' + (NOW.getMonth() + 1);
  const byCat = {}; mon.forEach(t => byCat[t.cat] = (byCat[t.cat] || 0) + t.vnd);
  ve('#budgets', OUT_CATS.map(([id, nm]) => {
    const b = S.cfg.budgets[id] || {}, v = byCat[id] || 0;
    if (!(b.hi > 0)) return v ? `<div class="brow lm-budget-row is-unset"><div class="t"><span>${esc(nm)}</span><b>${money(v)}</b></div><small>Chưa đặt giới hạn cho nhóm này</small></div>` : '';
    const max = b.hi * 1.25, a = C.dailyAllowance(b.hi, v, NOW);
    return `<div class="brow lm-budget-row${v > b.hi ? ' is-over' : ''}"><div class="t"><span>${esc(nm)}</span><b>${money(v)}</b></div><div class="bar${v > b.hi ? ' over' : ''}"><i style="width:${Math.min(v / max, 1) * 100}%"></i>${b.lo > 0 ? `<span class="mk" style="left:${b.lo / max * 100}%"></span>` : ''}<span class="mk" style="left:${b.hi / max * 100}%"></span></div><small>Giới hạn ${b.lo > 0 ? money(b.lo) + ' – ' : ''}${money(b.hi)} · ${v > b.hi ? '<span class="red">vượt ' + money(v - b.hi) + '</span>' : 'còn ' + money(b.hi - v) + ', tối đa ' + money(a.perDay) + '/ngày trong ' + a.daysLeft + ' ngày'}</small></div>`;
  }).join('') || lmEmpty('gio', 'Chưa chi gì tháng này.', 'Đặt ngân sách trong Cài đặt để theo dõi từng nhóm chi.'));
}

/* ---------- Việc ---------- */
function rTasks() {
  const open = openTasks(), done = S.tasks.filter(t => t.done).sort((a, b) => (b.doneAt || 0) - (a.doneAt || 0));
  const over = open.filter(t => t.due && t.due < TODAY).sort((a, b) => a.due.localeCompare(b.due));
  const today = open.filter(t => t.due === TODAY), later = open.filter(t => t.due > TODAY).sort((a, b) => a.due.localeCompare(b.due)), none = open.filter(t => !t.due).sort((a, b) => b.id - a.id);
  if ($('#lm-task-summary')) ve('#lm-task-summary', lmSummary([[open.length, 'việc đang mở'], [over.length, 'quá hạn', over.length ? 'is-alert' : ''], [today.length, 'đến hạn hôm nay']]));
  const group = (title, tasks, row) => tasks.length ? [lmGroup(title, tasks.length), ...tasks.map(row)] : [];
  const rows = [...group('Cần xử lý trước', over, t => taskRow(t, '', `<span class="red">Quá hạn · ${dm(t.due)}</span>`)), ...group('Hôm nay', today, t => taskRow(t, '<span class="tag today">Hôm nay</span>')),
    ...group('Sắp tới', later, t => { const d = fromKey(t.due), n = C.daysBetween(NOW, d); return taskRow(t, `<span class="tag plain">${n === 1 ? 'Mai' : n < 7 ? DOW[d.getDay()] : dm(t.due)}</span>`); }),
    ...group('Chưa đặt hạn', none, t => taskRow(t, '')), ...group('Vừa hoàn thành', done.slice(0, 5), t => taskRow(t, ''))];
  ve('#tasks', rows.join('') + (done.length ? `<div class="row tap" data-cleartasks role="button" tabindex="0"><span class="main muted">Xóa ${done.length} việc đã xong</span><span class="chev">›</span></div>` : '') || lmEmpty('lich', 'Chưa có việc nào.', 'Gõ một việc ở ô trên, thêm hạn nếu bạn cần được nhắc.'));

  // lịch hẹn 14 ngày tới (từ ngày mai) và ngày quan trọng 30 ngày tới, chung một danh sách theo ngày
  const hen = []; for (let i = 1; i <= 14; i++) evOn(key(new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate() + i))).forEach(e => hen.push([i, e]));
  const nhan = i => { const d = new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate() + i); return i === 0 ? 'Hôm nay' : i === 1 ? 'Mai' : DOWS[d.getDay()] + ' ' + dm(key(d)); };
  const dong = (i, ds, cham, ten, phu) => [i, `<div class="row tap" ${ds} role="button" tabindex="0"><span class="time xa">${nhan(i)}</span><span class="evbar${cham}"></span><div class="main"><span>${esc(ten)}</span><small>${phu.filter(Boolean).map(esc).join(' · ')}</small></div></div>`];
  const up = [...annualSoon(30).map(x => dong(x.days, 'data-go="cai" data-muc="c-ann"', ' nam', x.a.t, ['Hằng năm', x.age ? 'tròn ' + x.age + ' tuổi' : '', x.days > 1 ? 'còn ' + x.days + ' ngày' : ''])),
    ...hen.slice(0, 6).map(([i, e]) => dong(i, `data-ev="${e.id}"`, '', e.title, [e.time ? e.time + (e.end ? '–' + e.end : '') : 'Cả ngày', e.place]))].sort((a, b) => a[0] - b[0]).map(x => x[1]);
  if (hen.length > 6) up.push(`<div class="row tap" data-go="thang" role="button" tabindex="0"><span class="main muted">Còn ${hen.length - 6} lịch hẹn nữa trong 14 ngày tới</span><span class="chev">›</span></div>`);
  $('#upwrap').hidden = !up.length; ve('#upcoming', up.join(''));
}

/* ---------- bảng thêm / sửa khoản và lịch hẹn ---------- */
let MAT = false, KIND = 'out', EDIT = null, EDIT_EV = false, PENDING = null, GOC = ''; // GOC: số tiền, loại tiền, tỷ giá, thẻ lúc mở ra sửa
const dang = () => [num($('#amt').value), $('#cur').value, $('#cur').value === 'VND' ? 1 : num($('#rate').value), $('#card').value].join('|');
const themChon = (q, v, n) => { const el = $(q); if (![...el.options].some(o => o.value === v)) el.add(new Option(n, v)); el.value = v; }; // giá trị cũ không còn trong danh sách vẫn phải chọn được
const rateOf = cur => { if (cur === 'VND') return 1; const r = num($('#rate').value); return r > 0 ? r : (S.rates[cur] || {}).rate; };
function syncRate() {
  const cur = $('#cur').value, s = S.rates[cur];
  $('#f-rate').hidden = cur === 'VND'; $('#ratelab').textContent = '1 ' + cur + ' = đ';
  $('#rate').value = s ? String(s.rate).replace('.', ',') : '';
  $('#ratenote').textContent = cur !== 'VND' && s ? 'Tỷ giá lưu ngày ' + dm(s.date) + (C.daysBetween(fromKey(s.date), NOW) > 7 ? ' · đã hơn 7 ngày, nên cập nhật' : '') : '';
}
function setKind(k) {
  KIND = k;
  $$('[data-kind]').forEach(b => b.setAttribute('aria-pressed', b.dataset.kind === k));
  const ev = k === 'ev';
  $('#evbox').hidden = $('#g-ev').hidden = $('#sh-ics').hidden = !ev; $('#amtbox').hidden = $('#g-money').hidden = $('#ratenote').hidden = ev;
  $('#sh-title').textContent = EDIT ? (ev ? 'Sửa lịch hẹn' : 'Sửa khoản') : PENDING ? 'Ghi khoản định kỳ' : (ev ? 'Lịch hẹn mới' : 'Khoản mới');
  $('#kindseg').hidden = !!EDIT || !!PENDING;
  if (ev) return;
  const cats = k === 'in' ? IN_CATS : OUT_CATS, old = $('#cat').value;
  $('#cat').innerHTML = cats.map(([id, n]) => `<option value="${id}">${esc(n)}</option>`).join('');
  if (cats.some(c => c[0] === old)) $('#cat').value = old;
  $('#f-card').hidden = k === 'in';
  $('#notelab').textContent = k === 'in' ? 'Từ ai / ghi chú' : 'Ghi chú';
  $('#amtbox').classList.toggle('in', k === 'in');
  previewTx();
}
const oBang = () => $$('#sheet input, #sheet select'), ghiGoc = () => { MAT = false; oBang().forEach(el => { el._goc = el.value; }); };
const daMat = () => { if (EDIT && !timMa(EDIT_EV ? 'ev' : 'tx', EDIT.id)) MAT = true; if (MAT) toast(MAT_CHU, 6000); return MAT; }, kyXong = () => { const x = PENDING && S.recDone[PENDING.key]; if (x) toast('Kỳ này vừa được ' + (x === 'skip' ? 'bỏ qua' : 'ghi') + ' ở cửa sổ khác. Chưa ghi thêm, bấm Hủy để đóng.', 6000); return x; };
function lamMoiBang() { // cửa sổ khác vừa lưu: sửa tiếp trên bản mới nhất, ô nào bạn đã sửa thì giữ
  if (!$('#sheet').open || !EDIT) return; const o = timMa(EDIT_EV ? 'ev' : 'tx', EDIT.id);
  MAT = !o; if (!o) return; if (giong(o, EDIT)) { EDIT = o; return; }
  const giu = oBang().filter(el => el.value !== el._goc).map(el => [el, el.value]); EDIT_EV ? openEvent(o) : openSheet(o);
  for (const [el, v] of giu) { if (el.id === 'card') themChon('#card', v, v); else el.value = v; if (el.id === 'cur') syncRate(); }
  if (!EDIT_EV) previewTx();
}
function openSheet(tx, day, pre) {
  EDIT = tx || null; EDIT_EV = false; GOC = '';
  const ky = tx && tx.dk && kyCua(tx.id), rk = ky && S.cfg.recurring.find(x => recKey(ky.slice(0, 7), x) === ky); $('#sh-dk').hidden = !rk; if (rk) $('#sh-dk').textContent = 'Không phải khoản định kỳ ' + rk.t;
  const cungNgay = tx && S.moc && sauMoc(tx.date) >= 0 && sauMoc(tx.date) <= 5, vao = tx && isIn(tx); $('#sh-du').hidden = !cungNgay; if (cungNgay) $('#sh-du').textContent = S.moc.co.includes(tx.id) ? (vao ? 'Chưa có trong số dư, cộng vào Đang có' : 'Chưa trừ trong số dư, trừ vào Đang có') : vao ? 'Đã có trong số dư rồi, đừng cộng lại' : 'Đã trừ trong số dư rồi, đừng trừ lại';
  $('#sh-save').textContent = tx ? 'Lưu' : 'Thêm'; $('#sh-del').hidden = !tx; $('#sh-del').textContent = 'Xóa khoản này';
  $('#ev-date').value = day || TODAY;
  $('#cur').value = tx ? tx.cur || 'VND' : 'VND'; // luôn mở tiền Việt: nhớ ngoại tệ thì lần sau gõ 50k thành 50.000 USD
  fillSelects(); if (tx && !isIn(tx)) themChon('#card', tx.card || '', tx.card ? tx.card + ' (thẻ đã xóa)' : 'Chưa rõ'); else $('#card').value = curCard();
  setKind(tx ? tx.kind : pre ? pre.kind : 'out');
  if (tx) themChon('#cat', tx.cat || '', tx.cat ? catName(tx.cat) : 'Chưa rõ'); else $('#cat').value = pre ? pre.cat : $('#cat').options[0].value; if ($('#cat').selectedIndex < 0) $('#cat').selectedIndex = 0;
  syncRate(); if (tx && tx.rate > 0 && $('#cur').value !== 'VND') $('#rate').value = String(tx.rate).replace('.', ',');
  $('#amt').value = tx ? String(tx.amt ?? tx.vnd).replace('.', ',') : pre && pre.amt ? pre.amt.toLocaleString('vi-VN') : ''; $('#amt')._cham = /^\d{1,3}(\.\d{3})+$/.test($('#amt').value) ? $('#amt').value : undefined;
  $('#dt').value = tx ? tx.date : (day || TODAY);
  $('#note').value = tx ? tx.note || '' : pre ? pre.note || '' : '';
  if (tx) GOC = dang();
  previewTx(); ghiGoc();
  if (!$('#sheet').open) $('#sheet').showModal();
  if (!tx && !(pre && pre.amt)) setTimeout(() => $('#amt').focus(), 50);
}
function previewTx() {
  const el = $('#fxprev'), raw = $('#amt').value.trim(), amt = num(raw), cur = $('#cur').value;
  if (!raw) { el.textContent = 'Gõ 50k, 1,5tr, 1tr2 hoặc 85000'; return null; }
  if (!(amt > 0)) { el.textContent = 'Chưa đọc được số tiền'; return null; }
  const bf = KIND === 'out' && C.buyFor($('#note').value), tag = bf ? ' · mua hộ' + (bf.who ? ' ' + bf.who : '') + ': ghi vào Ai nợ ai, không tính chi tiêu' : '';
  const y = EDIT && GOC === dang() && EDIT; // không đụng tới tiền thì giữ nguyên số đã ghi, dù phí thẻ hay tỷ giá nay đã khác
  if (cur === 'VND') { el.textContent = money(y ? y.vnd : amt) + tag; return y ? { amt: y.amt ?? y.vnd, cur, rate: y.rate ?? 1, base: y.base ?? y.vnd, fee: y.fee || 0, vnd: y.vnd } : { amt, cur, rate: 1, base: amt, fee: 0, vnd: amt }; }
  const rate = rateOf(cur);
  if (!(rate > 0)) { el.textContent = 'Nhập tỷ giá ' + cur + ' ở ô bên dưới'; return null; }
  const the = $('#card').value, cu = EDIT && EDIT.card === the && !S.cfg.cards.some(c => c.n === the) && EDIT.base > 0 ? (EDIT.fee || 0) / EDIT.base * 100 : 0; // thẻ đã xóa: theo mức phí của chính khoản này
  const r = y ? { base: y.base ?? y.vnd, fee: y.fee || 0, total: y.vnd } : C.fx(amt, rate, KIND === 'in' ? 0 : (cardOf(the).fee || cu));
  el.textContent = money(amt, cur) + ' = ' + money(r.base) + (r.fee ? ' + phí ' + money(r.fee) + ' = ' + money(r.total) : '') + tag;
  return { amt, cur, rate, base: r.base, fee: r.fee, vnd: r.total };
}
// Số vừa nhập LÀ số dư (chốt 25/12/2026): khoản định kỳ tới hạn từ ngày nhập trở về trước coi như đã nằm trong đó, app không cộng trừ lần nữa và không hỏi.
// Thông báo có nút đổi lại, vì cũng có khi lương về, tiền nhà trả sau lúc nhập. Kỳ tới hạn 1 đến 5 ngày sau thì tính như thường, nút đổi ngược lại (lương về sớm).
// Ai quyết định, mạnh tới yếu: bạn tự chọn (S.moc.tay) · giờ ngân hàng báo (soMoc) · mặc định theo ngày tới hạn. Mặc định hết lý do (gỡ khỏi định kỳ, đổi ngày) thì tính lại như khoản thường.
const sauMoc = ngay => C.daysBetween(fromKey(S.moc.ngay), fromKey(ngay)); // số ngày sau lúc nhập số dư
const soMoc = it => { const m = S.moc; return !m ? 0 : cuHon(it) || it.date < m.ngay ? -1 : it.date > m.ngay || it.time && m.gio && it.time > m.gio ? 1 : 0; }; // giao dịch ngân hàng so với lúc nhập số dư: 1 sau, -1 trước, 0 không rõ
const tuChon = id => (S.moc.tay || []).includes(id), macDinhTrong = t => !!S.moc && t.id > S.moc.l && S.moc.co.includes(t.id) && !tuChon(t.id) && !t.bk;
function datCo(id, trong, tay, ngay) { // xếp một khoản vào số dư hay không, kèm ngày mới nếu có; trả về hàm hoàn tác, chỉ trả lại phần mình đã đổi
  const l = S.moc.l, lay = () => [S.moc.co.includes(id), tuChon(id)], cu = lay(), moi = [!!trong, !!tay], x = S.tx.find(x => x.id === id), ngayCu = x.date;
  const dat = ([c, t]) => { S.moc.co = S.moc.co.filter(k => k !== id); if (c) S.moc.co.push(id); S.moc.tay = (S.moc.tay || []).filter(k => k !== id); if (t) S.moc.tay.push(id); };
  dat(moi); if (ngay) x.date = ngay;
  return () => { const y = S.tx.find(y => y.id === id); if (!y || !S.moc || S.moc.l !== l) return false; if (giong(lay(), moi)) dat(cu); if (ngay && y.date === ngay) y.date = ngayCu; return true; };
}
const thuKy = k => k && S.bank.seen.find(x => x.kh === k); // giao dịch ngân hàng bạn đã nhận là của kỳ này
const duKy = (ngay, bam, b) => { const n = sauMoc(ngay), g = b ? soMoc(b) : 0; return g > 0 ? 'sau' : g < 0 || !n ? n < 0 ? 'truoc' : 'trong' : n < 0 ? bam ? 'truoc' : '' : n <= 5 ? 'sau' : ''; }; // 'trong': xếp vào số dư · 'truoc': ngày cũ nên vốn không tính · 'sau': đang tính, có thể đã nằm trong số dư · '': tính, không có gì phải nói
const datDu = (t, laKy, bam) => { // bam: bấm Ghi một kỳ
  if (!laKy || !S.moc || t.bk || S.moc.co.includes(t.id) || tuChon(t.id)) return ''; const b = thuKy(kyCua(t.id)), du = duKy(t.date, bam, b);
  if (du === 'trong') S.moc.co.push(t.id); if (du === 'sau' && t.date < S.moc.ngay) t.date = b.date; return du;
};
const chuDu = du => du && du !== 'sau' ? ' · đã nằm trong số dư' : '', nutDu = (du, vao) => !du ? '' : du === 'sau' ? (vao ? 'Đã có trong số dư' : 'Đã trừ trong số dư') : vao ? 'Chưa có, cộng vào' : 'Chưa trừ, trừ vào';
const baoCo = lui => { persist(); render(); toast('Đang có ' + sgn(dangCo().co), 6000, 'Hoàn tác', () => { if (lui()) { persist(); render(); toast('Đã hoàn tác'); } }); };
const conMoc = l => S.moc && S.moc.l === l || (toast('Số dư đã được nhập lại, giữ số mới đó', 4000), false);
const nutDoi = (du, t) => { const l = S.moc && S.moc.l; return du ? [nutDu(du, isIn(t)), () => { if (conMoc(l) && S.tx.some(x => x.id === t.id)) baoCo(datCo(t.id, du === 'sau', true, du === 'truoc' ? TODAY : '')); }] : []; }; // nút thứ hai trên thông báo
// Kỳ mua hộ đi cùng luật, chỉ khác là tiền nằm ở sổ nợ. S.moc.ho[k] = { no, who, amt, tinh }: tinh: đang được trừ; tay: bạn đã tự chọn.
function doiKyHo(k, o, tinh, tay) { // trả về hàm hoàn tác
  const l = S.moc.l, cu = (S.moc.ho || {})[k], them = tinh ? o.amt : -o.amt, d = S.debts.find(x => x.id === o.no), dat = v => { S.moc.ho = { ...S.moc.ho }; if (v) S.moc.ho[k] = v; else delete S.moc.ho[k]; };
  const lui = theoMa('debts', d, ['tm'], () => { const m = tmCua(d); datTm(d, m.vay + them, m.tra); }); dat({ ...o, tinh: +!!tinh, tay: +!!tay });
  return () => { if (!S.moc || S.moc.l !== l) return false; lui(); dat(cu); return true; };
}
function noKy(who, amt, ngay, note, k, luiTy) { // ghi một kỳ mua hộ vào Ai nợ ai
  const l = S.moc && S.moc.l, du = S.moc ? duKy(ngay, true, thuKy(k)) : '', lui = addOwe(who, amt, ngay, note, '', du === 'sau' ? 'tinh' : !!du);
  const o = { no: S.debts.find(x => !x.done && x.dir === 'owe_me' && nameEq(x.who, who)).id, who, amt, tinh: +(du === 'sau') }; S.recDone[k] = 'ho'; if (du) S.moc.ho = { ...S.moc.ho, [k]: o };
  persist(); render();
  toast(capS(who) + ' nợ bạn thêm ' + money(amt) + (chuDu(du) || ' · không tính chi tiêu'), du ? 9000 : 6000, 'Hoàn tác', () => { lui(); if (luiTy) luiTy(); if (S.recDone[k] === 'ho') delete S.recDone[k]; if (S.moc && S.moc.l === l && S.moc.ho) delete S.moc.ho[k]; persist(); render(); toast('Đã hoàn tác'); },
    nutDu(du), () => { if (conMoc(l) && S.recDone[k] === 'ho' && S.debts.some(x => x.id === o.no)) baoCo(doiKyHo(k, o, du !== 'sau', true)); });
}
// Thư ngân hàng khớp với khoản ghi tay sau lúc nhập số dư: giờ ngân hàng báo chắc hơn mặc định. Tiền ra vào sau lúc nhập thì phải cộng trừ, trước đó thì đã nằm trong số dư.
const cauGio = (g, ten, vao, amt) => ' · ' + ten + (g < 0 ? ' đã nằm trong số dư' : (vao ? ': cộng ' : ': trừ ') + money(amt) + (vao ? ' vào' : ' khỏi') + ' Đang có');
const theoGio = (t, it) => {
  // sat: sát giờ nhập, đồng hồ hai bên lệch vài phút; khoản đã ghi từ trước thì coi như đã gồm
  const m = S.moc, g = soMoc(it), sat = it.gn || it.date === m?.ngay && new Date(it.date + 'T' + it.time) - new Date(it.date + 'T' + m.gio) <= 9e5; if (!m || !g || !(t.id > m.l) && sat || tuChon(t.id) || (g > 0) === (t.date >= m.ngay && !m.co.includes(t.id))) return null;
  return { cau: cauGio(g, t.note || catName(t.cat), isIn(t), t.vnd), lui: datCo(t.id, g < 0, false, g > 0 && t.date < m.ngay ? it.date : '') };
};
const theoGioKy = it => { // bạn chọn “Không tính” cho giao dịch bằng một kỳ đã ghi riêng
  const v = S.recDone[it.kh], g = soMoc(it), o = S.moc && (S.moc.ho || {})[it.kh]; if (v !== 'ho') { const t = S.tx.find(x => x.id === v && !x.bk); return t ? theoGio(t, it) : null; }
  return !o || o.tay || !g || (g > 0) === !!o.tinh || !S.debts.some(x => x.id === o.no) ? null : { cau: cauGio(g, 'kỳ mua hộ ' + o.who, false, o.amt), lui: doiKyHo(it.kh, o, g > 0) };
};
// Nhớ tỷ giá vừa gõ cho lần sau; trả về hàm hoàn tác, để tỷ giá gõ nhầm không ở lại
const nhoTyGia = p => { const cu = S.rates[p.cur]; if (p.cur === 'VND' || cu && cu.rate === p.rate) return () => {}; const moi = S.rates[p.cur] = { rate: p.rate, date: TODAY }; return () => { if (!giong(S.rates[p.cur], moi)) return; if (cu) S.rates[p.cur] = cu; else delete S.rates[p.cur]; }; };
async function saveSheet() {
  if (daMat() || kyXong()) return;
  const p = previewTx(); if (!p) { $('#amt').focus(); toast('Kiểm tra lại số tiền'); return; }
  const bf = KIND === 'out' && C.buyFor($('#note').value), note = $('#note').value.trim(), moc = EDIT ? EDIT.vnd : PENDING ? PENDING.amt : 0; // sửa khoản cũ, ghi khoản định kỳ: chỉ hỏi khi số vọt lên so với số đã có
  if (p.vnd > moc * 2 && quaLon({ type: KIND, cat: bf ? '' : $('#cat').value, amt: p.vnd, cur: p.cur }, $('#amt').value) && !await hoiLon(p.vnd, note || catName($('#cat').value))) { $('#amt').focus(); return; }
  if (daMat() || kyXong()) return; // trong lúc hỏi, cửa sổ khác có thể vừa xóa hoặc ghi
  if (bf) return saveBuyFor(p, bf);
  const doiTien = !EDIT || GOC !== dang(), t = Object.assign({}, EDIT, { id: EDIT ? EDIT.id : uid(), kind: KIND, date: $('#dt').value || TODAY, cat: $('#cat').value, card: KIND === 'in' ? '' : $('#card').value, note: $('#note').value.trim().slice(0, 80) }, p);
  const luiTy = doiTien ? nhoTyGia(p) : () => {};
  if (EDIT && EDIT.bk) { // khoản từ ngân hàng: giữ dấu đã khớp; đổi nhóm thì nhớ cho lần sau
    if (EDIT.kind === t.kind && EDIT.cat !== t.cat && C.fold(EDIT.note).length >= 4) { const f = C.fold(EDIT.note); S.cfg.rules = S.cfg.rules.filter(r => C.fold(r.k) !== f); S.cfg.rules.unshift({ k: EDIT.note, cat: t.cat }); }
  }
  if (EDIT) S.tx = S.tx.map(x => x.id === t.id ? t : x); else S.tx.push(t);
  if (!EDIT && !PENDING && KIND === 'out') S.ui.card = t.card;
  let dk = '';
  if (PENDING && PENDING.type === 'rec') S.recDone[PENDING.key] = t.id;
  else {
    const k = EDIT && EDIT.dk && kyCua(t.id), r = k && S.cfg.recurring.find(x => recKey(k.slice(0, 7), x) === k); // khoản app tự gắn mà sửa thành khác hẳn thì gỡ ra
    if (r && (!khopDK(r, t) || t.date.slice(0, 7) !== EDIT.date.slice(0, 7))) { boKy(t.id); delete t.dk; if (macDinhTrong(t)) datCo(t.id, false); }
    if (EDIT && macDinhTrong(t) && t.date > S.moc.ngay) datCo(t.id, false); // đổi sang ngày sau lúc nhập số dư thì phải cộng trừ
    if (!EDIT || ['cat', 'vnd', 'date'].some(f => EDIT[f] !== t[f])) dk = ganKy(t);
  }
  const wasEdit = !!EDIT, du = datDu(t, PENDING ? PENDING.type === 'rec' : dk, !!PENDING);
  persist(); $('#sheet').close(); render();
  const m = (wasEdit ? 'Đã lưu ' : 'Đã ghi ') + (t.kind === 'in' ? '+' : '') + money(t.vnd) + dk + chuDu(du);
  if (wasEdit) toast(m, du ? 9000 : dk ? 5000 : 0, '', null, ...nutDoi(du, t)); else toast(m, du ? 9000 : 5000, 'Hoàn tác', () => { luiTy(); xoaMa('tx', t.id); persist(); render(); toast('Đã hoàn tác'); }, ...nutDoi(du, t));
}
// Hoàn tác theo mã: cửa sổ khác vừa lưu thì dữ liệu được nạp lại, đối tượng cũ không còn trong sổ. Phải tìm lại theo mã,
// và nếu cửa sổ kia cũng đã đổi khoản đó thì chỉ gỡ đúng phần mình đã đổi.
const giong = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const tru = (a, b) => { const c = b.map(x => JSON.stringify(x)); return a.filter(x => { const i = c.indexOf(JSON.stringify(x)); if (i >= 0) c.splice(i, 1); return i < 0; }); };
const xoaMa = (ds, id) => { if (ds === 'tx') boKy(id); S[ds] = S[ds].filter(x => x.id !== id); };
function theoMa(ds, o, cac, doi) { // đổi các ô cac của khoản o trong S[ds]; trả về hàm hoàn tác
  const lay = x => Object.fromEntries(cac.map(k => [k, Array.isArray(x[k]) ? x[k].slice() : x[k]])), cu = lay(o); doi(); const sau = lay(o), id = o.id;
  return () => {
    const x = S[ds].find(x => x.id === id); if (!x) return; if (giong(lay(x), sau)) { Object.assign(x, cu); return; }
    for (const k of cac) { const a = cu[k], b = sau[k];
      if (giong(a, b)) continue; if (k === 'tm') { if (b && x.tm && x.tm.l === b.l) { const c = a && a.l === b.l ? a : { vay: 0, tra: 0 }; x.tm = { l: b.l, vay: x.tm.vay + c.vay - b.vay, tra: x.tm.tra + c.tra - b.tra }; } continue; } if (typeof b === 'number') x[k] = (x[k] || 0) + (a || 0) - b; else if (Array.isArray(b)) x[k] = [...tru(x[k] || [], tru(b, a || [])), ...tru(a || [], b)]; else if (giong(x[k], b)) x[k] = a; }
    if (ds === 'debts') x.done = x.paid >= x.amt;
  };
}
// Phần nợ có trao tiền sau lúc nhập số dư, ghi ngay trên khoản nợ: tm = { l: mốc, vay, tra }. Chỉ phần này làm đổi số đang có.
// Sửa sổ nợ cũ hay ghi bù ngày cũ thì không đụng tới tm. Luôn thay đối tượng mới, không sửa tại chỗ, để hoàn tác so được.
const tinhTien = date => !!S.moc && date >= S.moc.ngay, chieu = d => d.dir === 'owe_me' ? 1 : -1, tmCua = d => S.moc && d.tm && d.tm.l === S.moc.l ? d.tm : { vay: 0, tra: 0 };
const datTm = (d, vay, tra) => { if (S.moc) d.tm = { l: S.moc.l, vay: Math.max(0, vay), tra: Math.max(0, tra) }; };
function xoaNo(d) { // khoản có từ trước, khoản đã xong: tiền đã trao thật thì giữ lại trong mốc. Khoản mới ghi nhầm thì bỏ cả
  const m = tmCua(d); if (S.moc && (d.done || !m.vay || S.moc.dn.includes(d.id))) S.moc.bu += chieu(d) * (m.vay - m.tra); xoaMa('debts', d.id);
  if (S.moc && S.moc.ho) S.moc.ho = Object.fromEntries(Object.entries(S.moc.ho).filter(([, o]) => o.no !== d.id)); // các kỳ trong khoản này thôi theo dõi
}
// Mua hộ / trả hộ: là tiền ứng cho người khác, ghi vào "Ai nợ ai" (gộp vào khoản đang mở cùng tên), không tính chi tiêu
function addOwe(who, amt, date, note, dir, bo) { // gộp vào khoản đang mở cùng tên và cùng chiều; bo: true là tiền đã nằm trong số dư, 'tinh' là chắc chắn phải tính dù ngày cũ; trả về hàm hoàn tác
  dir = dir || 'owe_me'; const tinh = S.moc && (bo === 'tinh' || !bo && tinhTien(date)) ? amt : 0;
  const d = S.debts.find(x => !x.done && x.dir === dir && nameEq(x.who, who));
  if (d) return theoMa('debts', d, ['amt', 'note', 'tm'], () => { d.amt += amt; d.note = ((d.note ? d.note + '; ' : '') + dm(date) + ' ' + money(amt)).slice(-200); if (tinh) { const m = tmCua(d); datTm(d, m.vay + tinh, m.tra); } });
  const id = uid(), moi = { id, who, amt, paid: 0, dir, date, note: note.slice(0, 80), done: false }, l = S.moc && S.moc.l; if (tinh) datTm(moi, tinh, 0); S.debts.push(moi);
  return () => { const x = S.debts.find(x => x.id === id); if (!x) return; if (x.amt > amt) { x.amt -= amt; x.done = x.paid >= x.amt; if (tinh && x.tm && x.tm.l === l) x.tm = { ...x.tm, vay: Math.max(0, x.tm.vay - tinh) }; } else xoaMa('debts', id); }; // cửa sổ khác đã gộp thêm thì chỉ bớt phần này
}
// Trả nợ: nhớ từng lần trả để Mở lại lấy đúng phần vừa trả; trả về hàm hoàn tác
function traNo(d, amt, date, bo) {
  const tinh = !bo && tinhTien(date); // l: mốc số dư mà lần trả này có tính vào
  return theoMa('debts', d, ['paid', 'done', 'tra', 'tm'], () => { d.tra = [...(d.tra || []), tinh ? { date, amt, l: S.moc.l } : { date, amt }].slice(-50); d.paid = (d.paid || 0) + amt; d.done = d.paid >= d.amt; if (tinh) { const m = tmCua(d); datTm(d, m.vay, m.tra + amt); } });
}
const conNo = d => d.amt - (d.paid || 0), cungNo = (dir, who) => S.debts.filter(d => !d.done && d.dir === dir && nameEq(d.who, who)).sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')));
// Một người trả một lần cho nhiều khoản: trừ lần lượt các khoản trong ds, hết nợ mới tính dư. lui: hoàn tác; cau: câu báo
function traLan(ds, amt, date, bo) { // bo: tiền đã nằm trong số dư
  const lui = [], { who, dir } = ds[0], ho = dir === 'owe_me'; let du = amt;
  for (const d of ds) { const pay = Math.min(du, conNo(d)); if (pay > 0) { lui.unshift(traNo(d, pay, date, bo)); du -= pay; } }
  const con = ds.reduce((a, d) => a + conNo(d), 0);
  return { du, lui: () => lui.forEach(f => f()), cau: (ho ? capS(who) + ' trả mình ' : 'Đã trả ' + who + ' ') + money(amt - du) + (con > 0 ? ' · còn ' + money(con) : ' · hết nợ') + (du > 0 ? ' · phần dư ' + money(du) + (ho ? ' ghi tiền vào' : ' ghi khoản chi') : '') };
}
function moLai(d) { // bỏ lần trả cuối; khoản từ bản cũ không nhớ từng lần thì tính lại từ đầu
  const tra = (d.tra || []).slice(), m = tmCua(d); let paid = d.paid, bot = 0;
  while (paid >= d.amt && tra.length) { const x = tra.pop(); paid -= x.amt; if (S.moc && x.l === S.moc.l) bot += x.amt; } if (paid >= d.amt || paid < 0) { paid = 0; bot = m.tra; }
  return theoMa('debts', d, ['paid', 'done', 'tra', 'tm'], () => { Object.assign(d, { paid, tra, done: false }); if (bot) datTm(d, m.vay, m.tra - bot); });
}
// Người trả dư: phần dư là tiền vào (họ trả mình) hoặc khoản chi (mình trả họ)
const phanDu = (d, amt, date, card, note, id) => { const k = d.dir === 'owe_me' ? 'in' : 'out'; return { id: id || uid(), kind: k, date, cat: k === 'in' ? 'ck' : 'cn', card: k === 'in' ? '' : card, note: (note + ' · phần dư').slice(0, 80), amt, cur: 'VND', rate: 1, base: amt, fee: 0, vnd: amt }; };
function saveBuyFor(p, bf) {
  const who = bf.who || 'Chưa ghi tên', date = $('#dt').value || TODAY, card = $('#card').value, note = $('#note').value.trim();
  const luiTy = nhoTyGia(p);
  const old = EDIT, ky = old && kyCua(old.id), kyDk = !old && PENDING && PENDING.type === 'rec' && PENDING.key, ten = note + ' · ' + card;
  if (kyDk) { S.ui.card = card; $('#sheet').close(); return noKy(who, p.vnd, date, ten, kyDk, luiTy); }
  const undo = addOwe(who, p.vnd, date, ten, '', !!(old && S.moc && S.moc.co.includes(old.id))); // khoản đã nằm trong số dư thì đổi thành nợ không trừ lần nữa
  if (old) { boKy(old.id); S.tx = S.tx.filter(x => x.id !== old.id); }
  S.ui.card = card; persist(); $('#sheet').close(); render();
  toast(who + ' nợ bạn ' + money(p.vnd) + ' · không tính chi tiêu', 6000, 'Hoàn tác', () => { undo(); luiTy(); if (old && !S.tx.some(x => x.id === old.id)) { S.tx.push(old); if (ky) S.recDone[ky] = old.id; } persist(); render(); toast('Đã hoàn tác'); });
}

/* ---------- giao dịch ngân hàng: nhận từ Phím tắt (#bank=…) hoặc dán tay, duyệt rồi mới ghi ---------- */
const BK_CATS = () => [...OUT_CATS.map(([i, n]) => [i, 'Chi: ' + n]), ...IN_CATS.map(([i, n]) => [i, 'Vào: ' + n]), ['move', 'Không tính: chuyển tiền của mình, trả thẻ']];
// khoản nợ còn mở đúng chiều với giao dịch: tiền vào = họ trả mình, tiền ra = mình trả họ
const noMo = it => S.debts.filter(d => !d.done && (it.type === 'unsure' || d.dir === (it.type === 'in' ? 'owe_me' : 'i_owe'))), noCua = it => it.no && S.debts.find(d => d.id === it.no && !d.done), tenNo = d => d.dir === 'owe_me' ? 'Trả nợ của ' + d.who : 'Mình trả nợ ' + d.who;
const isInCat = c => IN_CATS.some(x => x[0] === c);
const ruleFor = note => { const f = ' ' + C.fold(note) + ' '; const r = S.cfg.rules.find(r => f.includes(C.fold(r.k))); return r ? r.cat : ''; };
const LON = 5e6;
// Khoản ghi tay có đúng là giao dịch này không? Trùng số tiền thôi thì chưa đủ: cơm 50k tiền mặt không phải lần chuyển 50k cho người khác. Không chắc thì hỏi.
const chacKhop = () => false; // Sprint 03: a manual match always requires explicit confirmation.
const laMat = t => /tien mat/.test(C.fold(t.note || '')) || /^tien mat$/.test(C.fold(t.card || ''));
function bankIn(text, tu) { // đọc, bỏ trùng, xếp vào danh sách chờ; trả về câu tóm tắt. tu: khoản rõ ràng thì được tự ghi (đánh dấu ngay trên khoản, để app tắt giữa chừng thì lần sau ghi tiếp)
  const r = Bank.readAll(text, new Date(), [...S.bank.seen, ...S.bank.wait], S.tx.filter(t => !laMat(t)), S.cfg.cards.map(c => c.n));
  for (const it of r.items) {
    if (it.thay) { S.bank.wait = S.bank.wait.filter(x => x.id !== it.thay); delete it.thay; }
    it.id = it.gm ? 'g-' + it.gm : uid() + '-' + Math.random().toString(36).slice(2, 7); // thư: mã cố định, hai cửa sổ cùng nhận một thư thì vẫn là một khoản
    // A second bank item in the same batch may have lost its parser proposal; still require review.
    if (!it.link) { const possible=FinanceOS.matchCandidates(it,S.tx); if (possible.length) it.link=possible[0].id; }
    const rule = ruleFor(it.note), ym = it.date.slice(0, 7), tail = it.bank + it.tail;
    const w = ' ' + C.fold(it.note) + ' ', co = d => C.fold(d.who).length > 1 && w.includes(' ' + C.fold(d.who) + ' '), nguoi = it.type === 'in' && S.debts.some(d => !d.done && co(d)); // tên người đang nợ: là trả nợ, không phải khoản định kỳ
    const recs = it.type !== 'out' && it.type !== 'in' || it.refund || nguoi ? [] : S.cfg.recurring.filter(x => (x.tg ? laGop(it.note) && Math.abs(x.amt - it.amt) <= GOP_LE : x.amt === it.amt) && !x.ho && trongKy(x, ym) && (x.kind || 'out') === it.type && !(it.type === 'in' && khacLuong(it.note) && !khacLuong(x.t)) && !S.recDone[recKey(ym, x)] && Math.abs(x.day - +it.date.slice(8)) <= 3 && !r.items.some(o => o.rec === x.id)), rec = recs.length === 1 && recs[0]; // hai khoản cùng khớp thì không đoán
    // lương đã ghi tay với số hơi khác: để bạn xem, không ghi thêm lần nữa
    if (it.type === 'in' && !it.link && laLuong(it.note) && S.tx.some(t => isIn(t) && t.cat === 'luong' && !t.bk && Math.abs(t.vnd - it.amt) <= it.amt * .2 && Math.abs(C.daysBetween(fromKey(t.date), fromKey(it.date))) <= 5)) it.maybe = true;
    if (rec) it.rec = rec.id;
    const nhan = new Set([...S.bank.wait, ...S.bank.seen].map(x => x.kh)), kyGops = it.type === 'out' && !it.refund && !it.link && !it.rec ? S.cfg.recurring.filter(x => (x.tg || S.recDone[recKey(ym, x)] === 'ho') && Math.abs(x.amt - it.amt) <= GOP_LE && trongKy(x, ym) && Math.abs(x.day - +it.date.slice(8)) <= 3) : []; // đúng số tiền, gần ngày mà không chắc: hỏi, để không tính một kỳ hai lần
    const xaKy = x => (S.recDone[recKey(ym, x)] ? 0 : 100) + Math.abs(x.day - +it.date.slice(8)); kyGops.sort((a, b) => xaKy(a) - xaKy(b)); // kỳ đã ghi trước, rồi kỳ gần ngày nhất
    const kyMoi = kyGops.find(x => !nhan.has(recKey(ym, x))), kyGop = kyMoi || kyGops[0]; // hai kỳ bằng tiền: mỗi giao dịch nhận một kỳ
    // hoàn tiền của món trả góp: khoản mua chưa từng tính là chi, nên tiền hoàn không phải thu nhập
    const gopHoan = it.type === 'in' && it.refund && !it.xem && S.cfg.recurring.find(x => x.mua && (Math.abs(x.mua.amt - it.amt) <= GOP_LE || it.amt > x.amt && C.fold(x.mua.t).split(/[^a-z0-9]+/).some(c => c.length > 3 && w.includes(' ' + c + ' '))));
    const daGhi = gopHoan ? Object.keys(S.recDone).filter(k => k.endsWith('|' + gopHoan.id) && S.recDone[k] !== 'skip').length : 0;
    if (gopHoan) it.xem = Math.abs(gopHoan.mua.amt - it.amt) <= GOP_LE ? 'Có thể là hoàn đủ tiền của “' + gopHoan.t + '”. Đúng thì chọn Không tính, rồi xóa khoản đó ở Khoản định kỳ (nút Sửa)' + (!daGhi ? '' : gopHoan.ho ? ' và bớt ' + money(daGhi * gopHoan.amt) + ' của ' + gopHoan.ho + ' ở Ai nợ ai, phần đã trả mình thì trả lại' : ' và xóa ' + daGhi + ' kỳ đã ghi')
      : 'Có thể là hoàn một phần của “' + gopHoan.t + '”. Vẫn góp tiếp thì bấm Xong để ghi tiền hoàn' + (gopHoan.ho ? ', và nhớ trả lại ' + gopHoan.ho : '');
    if (kyMoi && !it.xem) it.kh = recKey(ym, kyMoi);
    if (kyGop && !it.xem) it.xem = 'Bằng một kỳ “' + kyGop.t + '”' + (kyGop.ho ? ' mua hộ ' + kyGop.ho : '') + '. Đúng là nó thì chọn Không tính, vì app đã nhắc ghi riêng';
    it.cat = it.type === 'transfer' ? 'move' : rule || (rec ? rec.cat || nhomDK(rec.t, it.type === 'in') : it.type === 'in' ? (it.refund ? 'hoan' : laLuong(it.note) ? 'luong' : 'ck') : C.catOf(it.note) || Bank.nhom(it.note) || (it.p2p ? 'cn' : 'khac'));
    if (it.tail && S.ui.tails && S.cfg.cards.some(c => c.n === S.ui.tails[tail])) it.card = S.ui.tails[tail];
    const d = it.type === 'transfer' || it.rec ? null : noMo(it).find(co) || it.type === 'in' && S.debts.find(co); if (d) it.debt = d.who;
    if (it.type === 'out' && !it.rec && !it.link && it.cur === 'VND' && it.amt >= LON) it.lon = true; // có thể là mua hộ, trả góp: chạm một lần để chắc
    const tay = it.link && S.tx.find(t => t.id === it.link); if (tay && !chacKhop(tay, it)) it.hoi = true;
    if (it.gn && !it.xem && S.moc && it.date === S.moc.ngay && S.moc.gio && it.time > S.moc.gio && (new Date(it.date + 'T' + it.time) - new Date(it.date + 'T' + S.moc.gio)) <= 9e5) { it.xem = 'Ngân hàng không ghi giờ mua, khoản này có thể đã nằm trong số dư bạn vừa nhập. Chạm để chọn'; it.du = 1; }
    if (tu && autoBank()) it.tu = 1; S.bank.wait.push(it);
  }
  // Thư "tiền vào" tới trước, biên lai tự chuyển tới sau: gỡ khoản tiền vào mà app đã tự ghi. Khoản bạn ghi tay, đã đổi nhóm hay đổi tên thì không đụng tới
  bankIn.go = []; const laMinh = { type: 'transfer', cat: 'move', why: 'Chuyển giữa tài khoản của mình', cap: 1 };
  for (const g of r.items) if (g.type === 'transfer' && !g.cap) {
    const w = S.bank.wait.find(k => k !== g && !k.no && !k.link && Bank.tuChuyen(k, g)); if (w && !g.toi) { g.cap = 1; w.xem = Bank.XEM_TU_CHUYEN; continue; } if (w) { g.cap = 1; Object.assign(w, laMinh); for (const k of ['rec', 'debt', 'hoi', 'maybe']) delete w[k]; continue; }
    const k = S.bank.seen.find(k => k.bk && Bank.tuChuyen(k, g)), t = k && S.tx.find(t => t.bk === k.bk && t.kind === 'in' && t.cat === 'ck' && t.vnd === k.amt && t.note === k.bank);
    if (t && !g.toi) { g.cap = 1; const { bk, ...x } = k; xoaMa('tx', t.id); S.bank.seen = S.bank.seen.filter(y => y !== k); S.bank.wait.push({ ...x, id: bk, cat: 'ck', xem: Bank.XEM_TU_CHUYEN }); continue; } // chưa chắc: đưa về chỗ chờ để bạn chọn
    if (t) { bankIn.go.push({ t, bk: k.bk, g: g.id, co: !!(S.moc && S.moc.co.includes(t.id)) }); xoaMa('tx', t.id); g.cap = k.cap = 1; k.type = 'transfer'; }
  }
  bankIn.bo = r.skipped;
  persist(); render(); bankIn.n = r.items.length;
  return [r.items.length ? r.items.length + ' giao dịch mới' : 'Không có giao dịch mới', r.dup ? r.dup + ' đã nhận trước đó' : '', r.skipped.length ? r.skipped.length + ' tin không phải giao dịch (' + [...new Set(r.skipped.map(x => x.why.split(',')[0].toLowerCase()))].join(', ') + ')' : ''].filter(Boolean).join(' · ');
}
const bankGroup = it => { // ok: ghi được ngay · link: đã ghi tay · move: không tính · look: cần xem
  if (it.no) return noCua(it) ? 'ok' : 'look';
  if (it.xem) return 'look'; if (it.link) return FinanceOS.confirmedLink(it, khopTay(it)) ? 'link' : 'look';
  if (it.type === 'unsure' || it.maybe || it.cur !== 'VND' || it.debt || it.lon) return 'look';
  return it.cat === 'move' ? 'move' : 'ok';
};
const khopTay = it => it.link && S.tx.find(t => t.id === it.link && !t.bk);
function rBank(msg) {
  const w = S.bank.wait.slice().sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time)), by = { ok: [], look: [], link: [], move: [] }; w.forEach(it => by[bankGroup(it)].push(it));
  if (msg !== undefined) { $('#bk-msg').textContent = msg; $('#bk-msg').hidden = !msg; }
  const why = it => it.no ? 'Khoản nợ này đã xong hoặc đã xóa, chọn lại nhóm' : it.xem ? it.xem : it.type === 'unsure' ? it.why || 'Không rõ tiền vào hay ra' : it.link && !khopTay(it) ? 'Khoản ghi tay không còn hoặc đã đối chiếu; kiểm tra trước khi ghi riêng' : it.link && khopTay(it) ? 'Trùng số tiền với “' + (khopTay(it).note || catName(khopTay(it).cat)) + '” bạn ghi ngày ' + dm(khopTay(it).date) + '. Chạm để chọn: cùng một khoản hay hai khoản' : it.maybe ? 'Có thể trùng với giao dịch khác' : it.cur !== 'VND' ? 'Ngoại tệ: nhập số tiền đồng' : it.lon && !it.debt ? 'Khoản lớn: trả góp hay mua hộ thì chạm để chọn' : it.debt ? (d => d ? it.debt + ' có trong Ai nợ ai: là trả nợ thì chọn “' + tenNo(d) + '”' : it.debt + ' đã xong nợ trong Ai nợ ai: ghi rồi thì chọn Không tính')(noMo(it).find(d => nameEq(d.who, it.debt))) : '';
  const row = (it, g) => `<div class="row tap" data-bk="${it.id}" role="button" tabindex="0"><div class="main"><span>${esc(it.note || it.why || it.bank || 'Giao dịch')}</span><small>${[dm(it.date) + (it.time ? ' ' + it.time : ''), g === 'link' ? '' : g === 'move' ? it.why : noCua(it) ? tenNo(noCua(it)) : catName(it.cat), it.card || it.bank].filter(Boolean).map(esc).join(' · ')}</small>${g === 'look' ? `<small class="red">${esc(why(it))}</small>` : ''}</div><span class="val ${it.type === 'in' ? 'green' : ''}">${it.cat === 'move' || it.type === 'unsure' ? money(it.amt, it.cur) : sgnCur(it)}</span></div>`;
  const sec = (g, t, foot) => by[g].length ? `<div class="sec"><div class="st">${t} (${by[g].length})</div><div class="card">${by[g].map(it => row(it, g)).join('')}</div>${foot ? `<p class="foot">${foot}</p>` : ''}</div>` : '';
  $('#bk-auto').setAttribute('aria-checked', autoBank()); $('#bk-auto-v').textContent = autoBank() ? 'Bật' : 'Tắt';
  $('#bk-list').innerHTML = sec('look', 'Cần bạn xem', 'Chạm từng dòng để chọn nhóm hoặc bỏ. Các dòng này không được ghi tự động.') + sec('ok', 'Sẽ ghi', 'Chạm để sửa nhóm. App nhớ nhóm bạn chọn cho lần sau.') + sec('link', 'Đã ghi tay, khớp ngân hàng', 'Không ghi thêm, chỉ đánh dấu là đã khớp.') + sec('move', 'Không tính chi tiêu') || '';
  const nOk = by.ok.length, rest = by.link.length + by.move.length, b = $('#bk-save'); b.hidden = !(nOk + rest); b.textContent = nOk ? 'Ghi ' + nOk + ' khoản' : 'Xong, cất ' + rest + ' giao dịch';
}
const sgnCur = it => (it.type === 'in' ? '+' : '−') + money(it.amt, it.cur);
function openBank(msg) { rBank(msg || ''); rGmail(); $('#bk-in').value = ''; if (!$('#bank').open) $('#bank').showModal(); }
// tin có giờ trước lúc nhập số dư: tiền đã nằm trong số nhập
const cuHon = it => !!S.moc && it.co === S.moc.l || !!S.moc && it.date === S.moc.ngay && !!it.time && !!S.moc.gio && it.time <= S.moc.gio;
const bankSeen = it => { S.bank.seen.push({ type: it.type, amt: it.amt, cur: it.cur, date: it.date, time: it.time, note: it.note, bank: it.bank, tail: it.tail, ref: it.ref, bk: it.id, ...(it.toi ? { toi: it.toi } : {}), ...(it.cap ? { cap: 1 } : {}), ...(it.gm ? { gm: it.gm, gf: it.gf } : {}), ...(it.man ? { man: true } : {}), ...(it.kh && it.type === 'transfer' ? { kh: it.kh } : {}), ...(it.co ? { co: it.co } : {}) }); const lim = key(new Date(NOW.getFullYear(), NOW.getMonth() - 4, 1)); S.bank.seen = S.bank.seen.filter(x => x.date >= lim).slice(-1500); };
const autoBank = () => S.cfg.autoBank !== false; // mặc định bật: khoản rõ ràng nhận từ Phím tắt được ghi ngay
const goTien = ds => ds.reduce((a, x) => a + x.t.vnd, 0), cauGo = ds => ds.length ? 'bỏ ' + money(goTien(ds)) + ' tiền vào vì là tiền bạn tự chuyển' : '';
function bankSave(auto, go = []) { // auto: chỉ ghi các khoản có dấu tu; khoản đang chờ bạn xem, vừa hoàn tác, thiếu ngày thì để yên. go: tiền vào vừa được gỡ, để Hoàn tác trả lại
  const cho = S.bank.wait.slice(), dauCu = new Set(S.bank.seen.map(k => k.bk)), cat = [], lui = []; let n = 0, k = 0, sum = 0, dk = ''; const no = [];
  for (const it of S.bank.wait.slice()) {
    const g = bankGroup(it); if (g === 'look' || auto === true && (it.noDate || !it.tu)) continue;
    if (g === 'link') { const t = S.tx.find(t => t.id === it.link); t.bk = it.id; k++; const g = ganKy(t), du = theoGio(t, it); dk += g + (du ? du.cau : ''); lui.unshift(() => { const x = S.tx.find(x => x.id === t.id); if (!x) return; if (x.bk === it.id) delete x.bk; if (du) du.lui(); if (g) { boKy(x.id); delete x.dk; } }); }
    else if (it.no) {
      const d = noCua(it), tra = traLan([d, ...cungNo(d.dir, d.who).filter(x => x !== d)], it.amt, it.date, cuHon(it)); lui.unshift(tra.lui); no.push(tra.cau); // khoản bạn chọn trước, rồi tới các khoản khác của người đó
      if (tra.du > 0) { const t = Object.assign(phanDu(d, tra.du, it.date, it.card || bankCard(it), it.note || d.who), { bk: it.id }); S.tx.push(t); if (cuHon(it)) S.moc.co.push(t.id); lui.unshift(() => xoaMa('tx', t.id)); }
    }
    else if (g === 'ok') {
      const inn = isInCat(it.cat), r = it.rec && S.cfg.recurring.find(x => x.id === it.rec && !S.recDone[recKey(it.date.slice(0, 7), x)]), t = { id: uid(), kind: inn ? 'in' : 'out', date: it.date, cat: it.cat, card: inn ? '' : it.card || bankCard(it), note: (r ? r.t : it.note || it.bank).slice(0, 80), amt: it.amt, cur: 'VND', rate: 1, base: it.amt, fee: 0, vnd: it.amt, bk: it.id };
      S.tx.push(t); if (cuHon(it)) S.moc.co.push(t.id); lui.unshift(() => { const x = S.tx.find(x => x.id === t.id) || it.gm && S.tx.find(x => x.bk === it.id); if (x) xoaMa('tx', x.id); }); if (r) S.recDone[recKey(it.date.slice(0, 7), r)] = t.id; else dk += ganKy(t); n++; sum += inn ? 0 : it.amt;
    }
    else if (g === 'move' && it.kh) { const du = theoGioKy(it); if (du) { dk += du.cau; lui.unshift(du.lui); } }
    bankSeen(it); cat.push(S.bank.seen[S.bank.seen.length - 1]); S.bank.wait = S.bank.wait.filter(x => x !== it);
  }
  if (auto === true) S.bank.wait.forEach(it => { delete it.tu; }); cho.forEach(it => { delete it.tu; });
  if (go.length) lui.push(() => { for (const x of go) { const k = S.bank.seen.find(k => k.bk === x.bk); if (k) { k.type = 'in'; } if (!S.tx.some(t => t.id === x.t.id)) { S.tx.push(x.t); if (x.co && S.moc) S.moc.co.push(x.t.id); } } });
  persist(); render(); rBank(auto === true ? undefined : '');
  if (auto !== true && !S.bank.wait.length && $('#bank').open) $('#bank').close();
  const left = auto === true ? S.bank.wait.length : 0; if (go.length) dk += ' · ' + cauGo(go); if (auto === true && !n && !k && !left && !no.length && !dk) return;
  toast(no.length ? [...no, n ? 'ghi ' + n + ' khoản' + (sum ? ', chi ' + money(sum) : '') : '', k ? 'khớp ' + k : '', left ? left + ' chờ bạn xem' : ''].filter(Boolean).join(' · ') + dk : (n ? 'Đã ghi ' + n + ' khoản' + (sum ? ', chi ' + money(sum) : '') + (k ? ' · khớp ' + k : '') + (left ? ' · ' + left + ' chờ bạn xem' : '') : left ? left + ' giao dịch chờ bạn xem' : 'Đã xong' + (k ? ' · khớp ' + k + ' khoản ghi tay' : '')) + dk, auto === true ? 9000 : 6000, 'Hoàn tác', () => {
    lui.forEach(f => f()); S.bank.seen = tru(S.bank.seen, cat); // trả các giao dịch về chỗ chờ cũ, giữ nguyên những gì cửa sổ khác vừa ghi
    const con = S.bank.wait; S.bank.wait = [...cho.filter(x => dauCu.has(x.id) || !S.bank.seen.some(k => k.bk === x.id)), ...con.filter(x => !cho.some(o => o.id === x.id))]; persist(); render(); rBank(''); toast('Đã hoàn tác'); });
}
const bankCard = it => ((it.p2p || it.ck || it.bank && !S.cfg.cards.some(c => Bank.plain(c.n).includes(Bank.plain(it.bank)))) && S.cfg.cards.find(c => /chuyển khoản|tài khoản/i.test(c.n)) || S.cfg.cards.find(c => c.n === curCard())).n;
const bankEdit = o => maForm('wait', o.id, it => {
  const fx = it.cur !== 'VND', rate = fx && (S.rates[it.cur] || {}).rate, link = khopTay(it), candidates = it.link ? FinanceOS.matchCandidates(it,S.tx) : [], hoi = !!it.link;
  return { title: 'Giao dịch ngân hàng', info: [it.bank + (it.tail ? ' ••' + it.tail : ''), dm(it.date) + (it.time ? ' ' + it.time : ''), money(it.amt, it.cur)].filter(Boolean).join(' · ') + (link ? '. Khớp với khoản bạn đã ghi: ' + (link.note || catName(link.cat)) + ' ngày ' + dm(link.date) : '') + (hoi ? '. Chọn giao dịch chính xác hoặc ghi riêng; không tự khớp.' : ''), saveLabel: hoi ? 'Xác nhận đối chiếu' : 'Xong',
    fields: [...(hoi ? [{id:'match',label:'Đối chiếu với khoản ghi tay',type:'select',value:FinanceOS.confirmedLink(it,link)?String(link.id):'',options:[['','Chọn rõ giao dịch'],...candidates.map(t=>[String(t.id),t.date+' · '+(t.note||catName(t.cat))+' · '+money(t.vnd)+' · '+(t.card||'')]),['__separate__','Hai khoản khác nhau, ghi riêng']]}] : []), { id: 'cat', label: 'Nhóm', type: 'select', value: noCua(it) ? 'no:' + it.no : it.type === 'unsure' ? 'khac' : it.cat, options: [...noMo(it).sort((a, b) => nameEq(b.who, it.debt || '') - nameEq(a.who, it.debt || '')).map(d => ['no:' + d.id, tenNo(d) + ' (còn ' + money(d.amt - d.paid) + ')']), ...BK_CATS()] }, { id: 'amt', label: 'Số tiền (đ)', type: 'amount', value: fx ? (rate ? full(C.fx(it.amt, rate, 0).total) : '') : full(it.amt) }, { id: 'date', label: 'Ngày', type: 'date', value: it.date },
      { id: 'card', label: 'Thẻ / nguồn', type: 'select', value: it.card || bankCard(it), options: [...new Set([it.card || bankCard(it), ...S.cfg.cards.map(c => c.n)])].map(n => [n, n]) }, { id: 'note', label: 'Ghi chú', type: 'text', value: it.note }], focus: false,
    save: v => {
      if (!(v.amt > 0)) { toast('Nhập số tiền'); return false; }
      const no = v.cat.startsWith('no:') && S.debts.find(d => 'no:' + d.id === v.cat); if (no) v.cat = no.dir === 'owe_me' ? 'ck' : 'cn';
      let target=null; if (hoi && !no && v.cat !== 'move') { if (!v.match) { toast('Chọn khoản ghi tay hoặc chọn Hai khoản khác nhau.'); return false; } if (v.match !== '__separate__') { target=FinanceOS.matchCandidates(it,S.tx).find(t=>String(t.id)===v.match); if(!target || v.amt!==target.vnd || (isInCat(v.cat)?'in':'out')!==target.kind || !FinanceOS.date(v.date||it.date) || Math.abs(FinanceOS.days(target.date,v.date||it.date))>1) { toast('Khoản đã đổi hoặc không khớp; kiểm tra lại trước khi xác nhận.'); return false; } } }
      const hoiRieng = v.cat === 'move' && (it.lon || it.xem || it.maybe || it.hoi || !it.p2p && !it.ck); // “Không tính” cho riêng khoản này: nhớ theo tên nơi bán thì mọi lần mua sau ở đó sẽ lặng lẽ không được ghi
      if (!target && !no && !it.no && !hoiRieng && v.cat !== it.cat && C.fold(it.note).length >= 4 && it.type !== 'unsure' && !it.debt) { const f = C.fold(it.note); S.cfg.rules = S.cfg.rules.filter(r => C.fold(r.k) !== f); S.cfg.rules.unshift({ k: it.note, cat: v.cat }); S.bank.wait.forEach(o => { if (o !== it && C.fold(o.note) === f) o.cat = v.cat; }); }
      if (v.card !== it.card && it.tail) (S.ui.tails = S.ui.tails || {})[it.bank + it.tail] = v.card;
      if (fx && v.cat !== 'move') v.note = (v.note + ' · ' + money(it.amt, it.cur)).slice(0, 80);
      bankSeen(it); // giữ dấu của bản gốc để gửi lại không bị trùng sau khi sửa
      Object.assign(it, { cat: v.cat, type: v.cat === 'move' ? 'transfer' : isInCat(v.cat) ? 'in' : 'out', amt: v.amt, cur: 'VND', date: v.date || it.date, card: v.card, note: v.note }); for (const k of ['maybe', 'lon', 'debt', 'no', 'xem', 'hoi', 'du']) delete it[k]; if (no) it.no = no.id; delete it.link; delete it.osConfirmed; if (target) { it.link=target.id; const stamp=FinanceOS.linkStamp(it,target); if(stamp)it.osConfirmed=stamp; } if (no || v.cat === 'move') delete it.rec; if (v.cat !== 'move') delete it.kh;
      setTimeout(rBank, 0); return true;
    },
    extras: [...(it.du && S.moc ? [{ label: 'Đã nằm trong số dư rồi, đừng trừ lại', fn: () => { it.co = S.moc.l; delete it.du; delete it.xem; setTimeout(rBank, 0); return true; } }] : []), ...(link ? [{ label: 'Hai khoản khác nhau, ghi riêng', fn: () => { delete it.link; delete it.hoi; delete it.osConfirmed; setTimeout(rBank, 0); return true; } }] : []), ...(it.type === 'out' && !fx && !link && !it.rec && !it.no ? [{ label: GOP_NUT, fn: () => { const v = formVals(); if (!(v.amt > 0)) { toast('Nhập số tiền'); return 'keep'; } gopForm(it, v); return 'keep'; } }] : []), { label: 'Bỏ giao dịch này', cls: 'danger', fn: () => { bankSeen(it); S.bank.wait = S.bank.wait.filter(x => x !== it); setTimeout(rBank, 0); return true; } }] };
});
// Trả góp: không tính cả khoản vào chi tiêu lúc mua mà thành khoản định kỳ, mỗi tháng một kỳ, tự hết. ho: mua hộ, mỗi kỳ ghi vào Ai nợ ai.
const GOP_NUT = 'Trả góp hoặc mua hộ', GOP = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 18, 20, 24, 30, 36, 48, 60];
const kyDau = (ngay, day, lech) => { const ym = ngay.slice(0, 7); return congThang(ym, (ngayKy({ day }, ym) >= ngay ? 0 : 1) + lech); };
const gopForm = (it, v) => maForm('wait', it.id, it => ({ title: 'Trả góp, mua hộ', info: (v.note || it.bank) + ' · ' + money(v.amt) + ' · mua ngày ' + dm(v.date || it.date), saveLabel: 'Lưu', focus: false,
  fields: [{ id: 'n', label: 'Trả trong', type: 'select', value: '', options: [['', 'Chọn số tháng'], ...GOP.map(n => [String(n), n + ' tháng × ' + money(Math.round(v.amt / n))]), ['1', 'Trả một lần (mua hộ)']] },
    { id: 'ho', label: 'Mua hộ ai', type: 'text', ph: 'để trống: của mình', max: 40 }, { id: 't', label: 'Tên khoản', type: 'text', value: ('Trả góp ' + (v.note || it.bank)).slice(0, 60), max: 60 },
    { id: 'moi', label: 'Mỗi tháng (đ)', type: 'amount', ph: 'để trống: chia đều' }, { id: 'day', label: 'Ngày trả hằng tháng', type: 'text', value: String((S.cfg.recurring.filter(r => r.tg).pop() || {}).day || (kyNgay() > 1 ? kyNgay() : +(v.date || it.date).slice(8))) },
    { id: 'dau', label: 'Kỳ đầu', type: 'select', value: '0', options: [['0', 'Kỳ gần nhất'], ['1', 'Muộn 1 tháng'], ['2', 'Muộn 2 tháng']] }],
  foot: 'App không tính cả khoản vào chi tiêu, mà mỗi tháng nhắc ghi một kỳ, đủ số tháng thì tự hết. Mua hộ thì từng kỳ ghi vào Ai nợ ai. Kỳ nào đã trả xong rồi thì bấm Bỏ qua khi app nhắc.',
  save: g => {
    const n = +g.n, day = +g.day, date = v.date || it.date, sai = (o, chu) => { const el = $(`#fm-body [data-f=${o}]`); el.focus(); toast(chu, 5000); return false; };
    if (!n) return sai('n', 'Chọn số tháng góp'); if (n === 1 && !g.ho) return sai('ho', 'Trả một lần thì nhập tên người nhờ mua');
    if (!(Number.isInteger(day) && day >= 1 && day <= 31)) return sai('day', 'Ngày trả từ 1 đến 31');
    const go = $('#fm-body [data-f=moi]').value.trim(), moi = go && n > 1 ? g.moi : Math.round(v.amt / n);
    if (!(moi > 0)) return sai('moi', 'Chưa đọc được số tiền mỗi tháng'); if (moi * n < v.amt * .5 || moi * n > v.amt * 2) return sai('moi', n + ' tháng × ' + money(moi) + ' = ' + money(moi * n) + ', lệch xa giá mua ' + money(v.amt) + '. Kiểm tra lại số mỗi tháng');
    const cho = Object.assign({}, it); delete cho.tu; let lui, cau, id;
    if (n === 1) { lui = addOwe(g.ho, v.amt, date, v.note || it.bank, '', cuHon(it)); cau = capS(g.ho) + ' nợ bạn ' + money(v.amt) + ' · không tính chi tiêu'; }
    else {
      const dau = kyDau(date, day, +g.dau), cat = OUT_CATS.some(c => c[0] === v.cat) ? v.cat : 'khac';
      id = 'tg' + uid(); S.cfg.recurring.push({ day, t: (g.t || 'Trả góp').replace(/[|\n]/g, ' ').trim().slice(0, 60) || 'Trả góp', until: congThang(dau, n - 1), amt: moi, kind: 'out', cat, id, tu: ngayKy({ day }, dau), tg: 1, mua: { amt: v.amt, t: it.note || '' }, card: v.card, ...(g.ho ? { ho: g.ho } : {}) });
      lui = () => { S.cfg.recurring = S.cfg.recurring.filter(r => r.id !== id); };
      cau = 'Đã ghi trả góp ' + money(moi) + ' × ' + n + ' tháng, từ ' + dm(ngayKy({ day }, dau)) + ' đến ' + +congThang(dau, n - 1).slice(5) + '/' + congThang(dau, n - 1).slice(0, 4) + (g.ho ? ' · mỗi kỳ ' + g.ho + ' nợ bạn' : '');
    }
    bankSeen(it); const dau1 = S.bank.seen[S.bank.seen.length - 1]; S.bank.wait = S.bank.wait.filter(x => x.id !== it.id);
    if (!S.bank.wait.length) $('#bank').close();
    toast(cau, 9000, 'Hoàn tác', () => { if (id && Object.keys(S.recDone).some(k => k.endsWith('|' + id))) return toast('Đã có kỳ được ghi hoặc bỏ qua, không hoàn tác được nữa. Muốn bỏ thì xóa ở Khoản định kỳ', 6000); lui(); S.bank.seen = tru(S.bank.seen, [dau1]); if (!S.bank.wait.some(x => x.id === cho.id)) S.bank.wait.push(cho); persist(); render(); rBank(); toast('Đã hoàn tác'); });
    setTimeout(rBank, 0); return true;
  } }));
function checkBank() {
  if (!location.hash.startsWith('#bank=')) return;
  let t = location.hash.slice(6); try { t = decodeURIComponent(t); } catch (e) {} // giữ nguyên dấu + vì đó là tiền vào
  history.replaceState(null, '', location.pathname + location.search);
  if (t.trim()) { const m = bankIn(t, true); if (!autoBank()) return openBank(m + (bankIn.go.length ? ' · ' + cauGo(bankIn.go) : '')); if (!S.bank.wait.length) return toast(m, 5000); go('hom'); bankSave(true, bankIn.go); } else toast('Chưa có thông báo ngân hàng mới', 4000);
}

/* ---------- tự đọc email ngân hàng qua cầu nối riêng của người dùng ----------
   Kho 'troly.gmail' chỉ giữ địa chỉ cầu nối và khóa của máy này (máy tự tạo), không vào bản sao lưu.
   Thư nào đã đọc thì nhớ trong sổ (S.bank.g), để khôi phục bản sao lưu cũ thì các thư sau đó được đọc lại.
   Mở app, quay lại app, hoặc đang mở thì mỗi phút hỏi một lần. */
const GKEY = 'troly.gmail', G_MA = /^([\w-]{20,200})\.([0-9a-f]{32})$/, gUrl = g => 'https://script.google.com/macros/s/' + g.d + '/exec';
let gBusy = false, gLast = 0;
const gGet = () => { try { const g = JSON.parse(localStorage.getItem(GKEY)); return g && G_MA.test(g.d + '.' + g.k) && isFinite(g.tu) ? g : null; } catch (e) { return null; } };
const gSet = g => { try { if (g) localStorage.setItem(GKEY, JSON.stringify(g)); else localStorage.removeItem(GKEY); return true; } catch (e) { return false; } };
const gSo = g => { const o = S.bank.g; return o && Array.isArray(o.da) && isFinite(o.sau) ? o : S.bank.g = { sau: g.tu, da: [], ra: '', bo: [] }; }; // da: [mã thư, giờ thư]; ra: ngày đã rà lại; bo: thư chưa đọc được
const G_CHO = 'Đang đọc dần thư cũ, giữ app mở thêm một hai phút';
const G_OFFLINE = 'Đang không có mạng';
const gLuc = t => (key(new Date(t)) === TODAY ? 'lúc ' : 'ngày ' + dm(key(new Date(t))) + ' lúc ') + new Date(t).toTimeString().slice(0, 5);
const gGoi = async (g, than) => { // thân dạng chữ, không thêm header, để không cần hỏi trước (CORS); không gửi cookie
  const c = new AbortController(), h = setTimeout(() => c.abort(), 90000);
  try { return await (await fetch(gUrl(g), { method: 'POST', body: JSON.stringify({ k: g.k, ...than }), signal: c.signal, credentials: 'omit', referrerPolicy: 'no-referrer' })).json(); } finally { clearTimeout(h); }
};
function rGmail() {
  const g = gGet(), bo = g && S.bank.g && S.bank.g.bo || [], dong = (gm, t, cls) => `<div class="row tap" data-gm="${gm}" role="button" tabindex="0"><div class="main"><span${cls ? ` class="${cls}"` : ''}>${t}</span></div></div>`;
  $('#gm-card').innerHTML = g ? `<div class="row"><div class="main"><span>${g.loi ? 'Chưa đọc được Gmail' : 'Đang tự đọc'}</span><small${g.loi ? ' class="red"' : ''}>${esc(g.loi || (g.cho ? G_CHO : g.ok ? 'Kiểm tra lần cuối ' + gLuc(g.ok) : 'Đang kết nối…'))}</small></div></div>` + (bo.length ? `<div class="row tap" data-gm="bo" role="button" tabindex="0"><div class="main"><span>${bo.length} thư app chưa đọc được</span><small class="red">${bo.slice(-3).map(x => esc(x.s + ', ' + dm(key(new Date(x.t))))).join(' · ')}</small><small>Mở Gmail xem rồi tự ghi nếu có. Chạm để ẩn</small></div></div>` : '') + dong('hoi', 'Kiểm tra ngay') + dong('chep', 'Nối thêm máy khác') + dong('ngat', 'Ngắt kết nối', 'red') : `<div class="row"><div class="main"><span>Chưa kết nối</span><small>Quét mã QR ở trang cầu nối, hoặc dán mã đã chép</small></div></div>` + dong('dan', 'Dán mã kết nối');
  $('#gm-foot').textContent = g ? 'App đọc email báo giao dịch của ngân hàng mỗi khi bạn mở app. Khoản nào ngân hàng không gửi email, ví dụ lương vào Vietcombank hay tiền mặt, thì bạn tự ghi.' : 'Kết nối rồi thì chuyển khoản hay quẹt thẻ xong, mở app là khoản đó đã được ghi.';
  $('#bk-tt').textContent = !g ? 'Dán thông báo, SMS hoặc email; app tự đọc và bỏ trùng' : g.loi ? 'Gmail: ' + g.loi : bo.length ? bo.length + ' thư app chưa đọc được, chạm để xem' : g.cho ? G_CHO : g.ok ? 'Tự đọc Gmail, kiểm tra lần cuối ' + gLuc(g.ok) : 'Tự đọc Gmail';
}
const gMoi = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('');
async function noiGmail(chu) { // chu: cả liên kết hoặc chỉ phần mã. Mã chỉ dùng một lần để cầu nối nhận khóa của máy này
  const m = String(chu || '').trim().replace(/^[^#]*#gmail=/, '').match(G_MA); if (!m) { toast('Mã kết nối Gmail không đúng, hãy lấy lại cho đủ', 5000); return; }
  if (!navigator.onLine) return toast(G_OFFLINE, 5000);
  const cu = gGet(); if (!await ask(cu ? (cu.d === m[1] ? 'Trợ lý trên máy này đã nối với Gmail rồi. Nối lại bằng mã mới?' : 'Trợ lý trên máy này đang nối với một cầu nối KHÁC. Thay bằng cầu nối trong mã này? Chỉ đồng ý khi chính bạn vừa tạo mã.') : 'Nối Trợ lý trên máy này với Gmail của bạn để tự ghi giao dịch? Chỉ đồng ý khi chính bạn vừa tạo mã này.', cu && cu.d !== m[1] ? 'Thay' : 'Kết nối')) return;
  const n = new Date(), dau = n.getDate() > 1 && await ask('Lấy luôn các giao dịch từ đầu tháng này? Khoản đã có trong app thì được khớp, không ghi hai lần.', 'Từ đầu tháng', 'Chỉ từ hôm nay');
  if (!navigator.onLine) return toast(G_OFFLINE, 5000); // có thể đã đứt mạng trong lúc bạn đọc hộp hỏi
  const tu = new Date(n.getFullYear(), n.getMonth(), dau ? 1 : n.getDate()).getTime(), g = { d: m[1], k: gMoi(), g: m[2], tu, ok: 0, loi: '', hong: 0 };
  if (!gSet(g)) return toast('Chưa lưu được kết nối: bộ nhớ trình duyệt đầy', 5000);
  const so = S.bank.g; S.bank.g = { sau: tu, da: [], ra: '', bo: [] }; gLast = 0;
  rGmail(); toast('Đang đọc email ngân hàng, lần đầu có thể mất khoảng một phút…', 20000); await hoiGmail(true);
  const x = gGet(); if (x && x.k === g.k && x.g && /Mã kết nối/.test(x.loi)) { gSet(cu); if (so) S.bank.g = so; else delete S.bank.g; persist(); rGmail(); } // mã hỏng: giữ nguyên kết nối cũ
}
const coSo = () => !!(S.tx.length || S.moc || S.debts.length || S.funds.length || S.tasks.length || S.ev.length || S.cfg.recurring.length || S.bank.wait.length);
function checkGmail() {
  if (!location.hash.startsWith('#gmail=')) return;
  const h = location.hash, ma = h.slice(7); history.replaceState(null, '', location.pathname + location.search);
  // Quét QR trên iPhone luôn mở Safari, mà biểu tượng ngoài màn hình chính có thể giữ sổ riêng: Safari đang trống thì hỏi, để không nối nhầm vào sổ trống
  if (navigator.standalone !== false || coSo() || !G_MA.test(ma)) return noiGmail(h);
  hoiHai('Safari đang mở một sổ trống. Nếu sổ của bạn nằm ở biểu tượng Trợ lý ngoài màn hình chính: bấm Chép mã, mở biểu tượng đó, vào Tiền › Giao dịch ngân hàng › Dán mã kết nối.', [{ nhan: 'Dùng sổ này' }, { nhan: 'Chép mã', lam: () => saoChep(ma, $('#dlg'), 'Đã chép mã. Giờ mở Trợ lý bằng biểu tượng ngoài màn hình chính') }]).then(i => { if (i === 0) noiGmail(ma); });
}
const gLoi = r => !r ? 'Cầu nối trả lời lạ, sẽ thử lại sau' : r.loi === 'khoa' ? 'Máy này không còn quyền đọc, hãy quét lại mã QR' : r.loi === 'ma' ? 'Mã kết nối đã dùng hoặc hết hạn, hãy lấy mã mới' : r.loi === 'gmail' ? 'Google chưa cho đọc thư. Nếu báo mãi, có thể cần cấp quyền lại trên máy tính' : 'Cầu nối báo lỗi, sẽ thử lại sau';
async function hoiGmail(noi) { // noi: báo cả khi không có gì mới
  let g = gGet(); if (!g || gBusy || LOCKED) return;
  if (!navigator.onLine) { if (noi) toast(G_OFFLINE, 5000); return; }
  // Đứt mạng giữa lần đọc: khi có mạng lại, thử ngay. Lỗi cầu nối vẫn chờ 5 phút.
  if (!noi && g.loi !== G_OFFLINE && Date.now() - gLast < (g.loi ? 3e5 : 2e4)) return;
  gBusy = true; gLast = Date.now(); let loi = '', moi = 0; const go = [];
  let dutMang = false;
  const ghiDutMang = () => { dutMang = true; };
  window.addEventListener('offline', ghiDutMang);
  try {
    for (let i = 0; i < 40; i++) {
      // mốc lùi 15 phút để không sót thư tới trễ; mỗi ngày rà lại 10 ngày một lần, phòng thư nằm trong Thư rác được chuyển ra sau
      const o = gSo(g), gui = o.da.map(x => x[0]), sau = Math.max(g.tu, o.ra === TODAY ? o.sau : Math.min(o.sau, Date.now() - 10 * 864e5)) - 9e5;
      dutMang = false;
      const r = await gGoi(g, { sau: Math.floor(sau / 1000), bo: o.da.filter(x => x[1] > sau - 864e5).map(x => x[0]), ...(g.g ? { g: g.g } : {}) });
      const now = gGet(); if (!now || now.d !== g.d || now.k !== g.k) return; // vừa ngắt kết nối giữa chừng
      if (!r || !r.ok || !Array.isArray(r.thu)) { loi = gLoi(r); break; }
      delete now.g; g = Object.assign(now, { ok: Date.now(), loi: '', hong: 0, cho: r.cho ? 1 : 0 }); gSet(g); if (LOCKED) break; // cho: Google giới hạn khoảng 100 thư mỗi phút, phút sau đọc tiếp
      const s = gSo(g), da = new Set(s.da.map(x => x[0])); if (gui.some(x => !da.has(x))) continue; // sổ vừa được khôi phục về bản cũ trong lúc chờ: câu trả lời này thiếu thư, hỏi lại
      if (!s.nhan && Array.isArray(r.nhan)) { for (const x of r.nhan) if (Array.isArray(x) && C.fold(String(x[0])).length >= 3 && BK_CATS().some(c => c[0] === x[1]) && !S.cfg.rules.some(o => C.fold(o.k) === C.fold(String(x[0])))) S.cfg.rules.push({ k: String(x[0]).slice(0, 80), cat: x[1] }); s.nhan = 1; }
      // ko: Google không mở được thư này. Thử lại 5 lần rồi báo cho bạn, không để nó chặn các thư sau
      const ko = s.ko = s.ko || {}; for (const t of r.thu) if (t && t.ko) ko[t.id] = (ko[t.id] || 0) + 1;
      const thu = r.thu.filter(t => t && typeof t.id === 'string' && Number.isFinite(t.t) && !da.has(t.id) && !(t.ko && ko[t.id] < 5)), doc = thu.filter(t => t.t >= g.tu && !t.la); // la: thư giả danh ngân hàng, bỏ qua
      if (doc.length) { bankIn(doc, true); moi += bankIn.n; go.push(...bankIn.go); s.bo = [...(s.bo || []), ...bankIn.bo.filter(x => !/không thành công|xác thực/.test(x.why)).map(x => ({ s: x.s, t: x.t }))].slice(-20); }
      if (thu.length || !r.con && s.ra !== TODAY) { s.da = [...s.da, ...thu.map(t => [t.id, t.t])].slice(-2000); s.sau = Math.max(s.sau, ...thu.map(t => t.t)); if (!r.con) s.ra = TODAY; persist(); }
      if (/^CHƯA LƯU/.test(SAVE_ERR) || !r.con || r.cho || !thu.length) break;
    }
  } catch (e) {
    const now = gGet(); if (!now || now.d !== g.d || now.k !== g.k) return;
    loi = dutMang || !navigator.onLine ? G_OFFLINE : 'Không gọi được cầu nối, sẽ thử lại sau';
  } finally {
    window.removeEventListener('offline', ghiDutMang); gBusy = false;
    const x = gGet();
    if (x && loi) {
      if (loi !== G_OFFLINE) x.hong = (x.hong || 0) + 1;
      x.loi = x.hong >= 5 && /^Không gọi/.test(loi) ? 'Không gọi được cầu nối nhiều lần liền. Có thể Google cần bạn cấp quyền lại trên máy tính' : loi;
      gSet(x);
    }
    rGmail();
  }
  if (autoBank() && (moi || go.length || S.bank.wait.some(it => it.tu))) bankSave(true, go); else if (moi) { rBank(); toast(moi + ' giao dịch mới chờ bạn duyệt' + (go.length ? ' · ' + cauGo(go) : ''), 6000); } else if (noi) { const x = gGet(); toast(loi || (x && x.cho ? G_CHO : 'Không có giao dịch mới'), 5000); }
  if (loi === G_OFFLINE && navigator.onLine) return hoiGmail(); // sự kiện online tới trong khi yêu cầu cũ còn bận
}

/* ---------- ghi nhanh: ô trên trang Hôm nay và Phím tắt trên màn hình chính (#q=…) ---------- */
// số lớn bất thường (ghi nhanh và bảng nhập dùng chung): gõ dư số 0 (35000k) hoặc gấp 10 lần khoản lớn nhất trong nhóm 60 ngày qua → hỏi lại trước khi ghi
const DEP = new Set(['an', 'dc', 'gt', 'sk', 'sieuthi', 'mua', 'khac']);
const hoiLon = (v, ten) => ask('Ghi ' + money(v) + ' cho “' + ten + '”? Số này lớn hơn mức thường ngày rất nhiều.', 'Ghi', 'Sửa lại');
function quaLon(e, text) {
  if (e.type !== 'out') return false; if (/\d{5,}\s*k(?=\s|$|[,.;+])/i.test(text) || e.cur && e.cur !== 'VND' && e.amt >= 1e8) return true; // ngoại tệ đổi ra từ 100 triệu: thường là gõ 50k theo thói quen tiền Việt
  const tu = Date.now() - 60 * 864e5, cu = S.tx.filter(x => x.kind === 'out' && x.cat === e.cat && fromKey(x.date).getTime() > tu).map(x => x.vnd);
  return DEP.has(e.cat) && cu.length >= 3 && e.amt >= 2e6 && e.amt >= 10 * Math.max(...cu);
}
// Câu có hai nghĩa: hiện hai lựa chọn để chạm, không tự đoán. Trả về 0, 1; đóng bằng phím Esc thì -1
function hoiHai(cau, hoi) {
  const d = $('#dlg'); let kq = -1; const mot = i => () => { kq = i; if (hoi[i].lam) hoi[i].lam(); d.close(); }; // lam: việc phải chạy ngay trong cú chạm, như chép vào bộ nhớ tạm
  $('#dlg-t').textContent = cau; $('#dlg-no').textContent = hoi[0].nhan; $('#dlg-ok').textContent = hoi[1].nhan; $('#dlg-no').onclick = mot(0); $('#dlg-ok').onclick = mot(1);
  return new Promise(res => { d.addEventListener('close', () => { $('#dlg-ok').onclick = $('#dlg-no').onclick = null; res(kq); }, { once: true }); d.showModal(); });
}
// Preview reads the same parser as submission, without converting currency or writing state.
function quickHint() {
  const el = $('#lm-quick-hint'); if (!el) return;
  const text = $('#quickin').value.trim();
  if (!text) { el.textContent = ''; delete el.dataset.kind; return; }
  try {
    const e = C.quickEntry(text, new Date(), S.cfg.presets, { people: S.debts.map(d => d.who), funds: S.funds.map(f => f.name) });
    if (!e) { el.textContent = ''; delete el.dataset.kind; return; }
    el.dataset.kind = e.hoi ? 'question' : e.type;
    if (e.hoi) { el.textContent = 'Có nhiều cách hiểu · app sẽ hỏi khi bạn bấm Ghi. Chưa ghi.'; return; }
    const labels = { out: 'Khoản chi', in: 'Nhận tiền', debt: 'Khoản mua hộ', lend: 'Cho mượn', borrow: 'Mình vay', payback: 'Trả nợ', save: e.withdraw ? 'Rút từ quỹ' : 'Góp vào quỹ', event: 'Lịch hẹn', annual: 'Ngày hằng năm', task: 'Việc cần làm', transfer: 'Chuyển tiền nội bộ' };
    const parts = [e.type === 'multi' ? `${e.items.length} khoản thu chi` : labels[e.type] || 'Ghi nhanh'];
    if (Number.isFinite(e.amt) && e.amt > 0) parts.push(money(e.amt, e.cur || 'VND'));
    if (e.type === 'annual') parts.push(e.d + '/' + e.m);
    else if (e.date || e.due) parts.push('ngày ' + dm(e.date || e.due));
    if (e.type === 'event' && e.time) parts.push(e.time + (e.end ? '–' + e.end : ''));
    if (e.type === 'transfer') parts.push('không tính thu chi');
    if (e.sot?.length || e.sotChu) parts.push('có phần cần kiểm tra');
    el.textContent = parts.join(' · ') + ' · Chưa ghi';
  } catch {
    el.textContent = 'Kiểm tra lại câu nhập hoặc mở bảng nhập đầy đủ. Chưa ghi.';
    el.dataset.kind = 'question';
  }
}
const traCau = text => { $('#quickin').value = text; quickHint(); $('#quickin').focus(); }; // trả câu lại ô ghi nhanh để sửa
// Ngoại tệ gõ nhanh: quy ra đồng theo tỷ giá đã lưu, giữ số gốc để dòng ghi hiện "850 JPY × 170"
const quyDong = (x, card) => { if (!x.cur || x.nt) return; const { rate } = S.rates[x.cur], k = C.fx(x.amt, rate, card ? cardOf(card).fee : 0); x.nt = { amt: x.amt, cur: x.cur, rate, base: k.base, fee: k.fee }; x.amt = k.total; };
const tienTx = x => x.nt ? { ...x.nt, vnd: x.amt } : { amt: x.amt, cur: 'VND', rate: 1, base: x.amt, fee: 0, vnd: x.amt };
const theoTyGia = x => { if (!x.nt) return ''; const g = S.rates[x.cur]; return ' (' + money(x.nt.amt, x.cur) + ' × ' + x.nt.rate.toLocaleString('vi-VN') + (C.daysBetween(fromKey(g.date), NOW) > 7 ? ', tỷ giá ngày ' + dm(g.date) : '') + ')'; };
function hoiTyGia(cur, xong) {
  openForm({ title: 'Tỷ giá ' + cur, info: 'Chỉ hỏi lần đầu, app nhớ cho các lần sau.', saveLabel: 'Ghi', fields: [{ id: 'r', label: '1 ' + cur + ' = bao nhiêu đồng', type: 'amount', ph: 'ví dụ ' + ({ JPY: '170', USD: '26000', KRW: '19' }[cur] || '1000') }],
    save: v => { if (!(v.r > 0)) { toast('Nhập tỷ giá trước'); return false; } S.rates[cur] = { rate: v.r, date: TODAY }; setTimeout(xong, 0); return true; } });
}
async function quickAdd(text, o = {}) {
  let e = C.quickEntry(text, new Date(), S.cfg.presets, { people: S.debts.map(d => d.who), funds: S.funds.map(f => f.name) }); if (!e) return;
  if (e.hoi && !o.laChi) {
    const i = o.chon ?? await hoiHai('“' + text.trim() + '”: ghi thế nào?', e.hoi); if (i < 0) return traCau(text);
    const sc = e.sotChu; o = { ...o, chon: i }; e = e.hoi[i].e; if (e && sc) e.sotChu = sc; if (!e) { go('hom'); return toast('Không ghi khoản này', 4000, 'Vẫn ghi', () => quickAdd(text, { ...o, chon: 1 })); }
  }
  if (o.laChi) { e.type = 'out'; e.cat = 'cn'; }
  const the = C.cardIn(e.note || '', S.cfg.cards.map(c => c.n)) || curCard(), theCua = x => C.cardIn(x.note, S.cfg.cards.map(c => c.n)) || C.cardIn(text.replace(/[\d.,]+\s*(?:k|tr)?\d*/gi, ' '), S.cfg.cards.map(c => c.n)) || curCard();
  const sotCur = e.cur, sotChu = e.sotChu; if (e.type !== 'transfer') {
    const thieu = (e.items || [e]).find(x => x.cur && !((S.rates[x.cur] || {}).rate > 0)); if (thieu) { traCau(text); $('#quickin').blur(); return hoiTyGia(thieu.cur, () => { $('#quickin').value = ''; quickAdd(text, o); }); }
    for (const x of e.items || [e]) quyDong(x, x.type === 'out' || x.type === 'debt' ? e.items ? theCua(x) : the : '');
    if (e.nt && !/^(?:out|in|multi)$/.test(e.type)) e.note = (e.note + theoTyGia(e)).trim();
  }
  if (!o.chac) for (const x of e.items || [e]) if (quaLon(x, text)) { if (!await hoiLon(x.amt, x.note || catName(x.cat))) return traCau(text); break; }
  let msg, undo, du = '', duTx;
  const date = e.date || TODAY, when = date === TODAY ? '' : ' · ngày ' + dm(date);
  const done = () => { // ghi nhanh thì ở yên trang Hôm nay để ghi tiếp; thông báo đã nói khoản đó vào đâu
     persist(); render(); go('hom'); toast(msg + chuDu(du) + sot, du ? 9000 : 6000, 'Hoàn tác', () => { undo(); persist(); render(); toast('Đã hoàn tác'); }, ...nutDoi(du, duTx));
  };
  // gạch nợ: "Lan trả 200k" (Lan nợ mình) hoặc "trả nợ Lan 200k" (mình nợ Lan); trả dư thì phần dư là tiền vào / khoản chi
  const sot = e.sot && e.sot.length ? ' · chưa ghi ' + e.sot.map(v => money(v, sotCur)).join(', ') + ', gõ riêng nhé' : sotChu ? ' · chưa ghi “' + sotChu + '”, gõ riêng nhé' : ''; // số có trong câu mà app không ghi
  const settle = (dir, who) => {
    const ds = cungNo(dir, who); if (!ds.length) return false;
    const k = traLan(ds, e.amt, date), extra = k.du > 0 && phanDu(ds[0], k.du, date, the, e.note);
    if (extra) S.tx.push(extra); undo = () => { k.lui(); if (extra) xoaMa('tx', extra.id); }; msg = k.cau;
    return true;
  };
  if (e.type === 'in' && e.from && settle('owe_me', e.from)) return done();
  if (e.type === 'payback') {
    const mine = S.debts.filter(x => !x.done && x.dir === 'i_owe'); if (!e.who && mine.length && mine.every(x => nameEq(x.who, mine[0].who))) e.who = mine[0].who; // “trả nợ 500k” mà mình chỉ nợ một người
    if (settle('i_owe', e.who)) return done(); e.type = 'out'; e.cat = 'cn';
  }
  if (e.type === 'transfer') { go('hom'); return toast('Không ghi: “' + e.note + '” là chuyển tiền giữa các túi của bạn.' + sot, 8000, 'Vẫn ghi chi', () => quickAdd(text, { chac: true, laChi: true })); }
  if (e.type === 'lend' || e.type === 'borrow') {
    const dir = e.type === 'lend' ? 'owe_me' : 'i_owe'; undo = addOwe(e.who, e.amt, date, e.note, dir);
    msg = (dir === 'owe_me' ? capS(e.who) + ' nợ mình ' : 'Mình nợ ' + e.who + ' ') + money(e.amt) + ' · không tính chi tiêu'; return done();
  }
  if (e.type === 'multi') {
    const ds = e.items.map(x => ({ id: uid(), kind: x.type, date: x.date || TODAY, cat: x.cat, card: x.type === 'in' ? '' : theCua(x), note: x.note.slice(0, 80), ...tienTx(x) }));
    S.tx.push(...ds); const dk = ds.map(x => { const k = ganKy(x); return k + chuDu(datDu(x, k)); }).join(''); undo = () => ds.forEach(x => xoaMa('tx', x.id));
    msg = 'Đã ghi ' + ds.length + ' khoản: ' + ds.map(x => x.note + ' ' + (x.kind === 'in' ? sgn(x.vnd, true) : money(x.vnd))).join(', ') + (ds[0].date === TODAY ? '' : ' · ngày ' + dm(ds[0].date)) + dk;
  } else if (e.type === 'out' || e.type === 'in') {
    const t = { id: uid(), kind: e.type, date, cat: e.cat, card: e.type === 'in' ? '' : the, note: e.note.slice(0, 80), ...tienTx(e) };
    const giong = S.tx.some(x => x.date === t.date && x.kind === t.kind && x.vnd === t.vnd && x.note && x.note.toLowerCase() === t.note.toLowerCase());
    S.tx.push(t); const dk = ganKy(t); du = datDu(t, dk); duTx = t; undo = () => xoaMa('tx', t.id);
    msg = (giong ? 'Trùng khoản đã có? ' : '') + (e.type === 'in' ? 'Tiền vào ' + sgn(e.amt, true) : 'Đã ghi ' + money(e.amt)) + theoTyGia(e) + ' · ' + catName(e.cat) + (e.note ? ' · ' + e.note : '') + (the !== curCard() && e.type === 'out' ? ' · ' + the : '') + when + dk;
  } else if (e.type === 'debt') {
    const who = e.who || 'Chưa ghi tên'; undo = addOwe(who, e.amt, date, e.note + ' · ' + the);
    msg = who + ' nợ mình ' + money(e.amt) + ' · không tính chi tiêu';
  } else if (e.type === 'save') {
    // gửi / rút tiết kiệm là chuyển tiền vào ra quỹ: quỹ có tên trong câu, hoặc quỹ duy nhất; chưa có quỹ thì mở form tạo quỹ
    const f = S.funds.find(x => x.name === e.fund) || (S.funds.length === 1 ? S.funds[0] : null), d = e.withdraw ? -e.amt : e.amt, did = g => (d < 0 ? 'Đã rút ' + money(e.amt) + ' từ quỹ ' : 'Đã bỏ ' + money(e.amt) + ' vào quỹ ') + g.name;
    const lack = g => { if (g.saved + d >= 0) return false; toast('Quỹ ' + g.name + ' chỉ còn ' + money(g.saved), 4000); return true; };
    if (!f) {
      go('tien');
      if (!S.funds.length) { if (d < 0) return toast('Chưa có quỹ nào để rút', 4000); fundForm(null, e.amt); return toast('Tạo quỹ trước, số tiền này là “Đã có sẵn”', 4000); }
      return openForm({ title: d < 0 ? 'Rút từ quỹ nào?' : 'Bỏ vào quỹ nào?', info: money(e.amt) + ' · ' + e.note, saveLabel: d < 0 ? 'Rút' : 'Bỏ vào', fields: [{ id: 'f', label: 'Quỹ', type: 'select', value: String(S.funds[0].id), options: S.funds.map(x => [String(x.id), x.name]) }],
        save: v => { const g = S.funds.find(x => String(x.id) === v.f); if (!g) { toast('Quỹ này vừa bị xóa ở cửa sổ khác', 4000); return false; } if (lack(g)) return false; g.saved += d; g.log.push({ date, amt: d }); toast(did(g)); return true; } });
    }
    if (lack(f)) return go('tien');
    undo = theoMa('funds', f, ['saved', 'log'], () => { f.saved += d; f.log.push({ date, amt: d }); });
    msg = did(f) + ' · không tính chi tiêu';
  } else if (e.type === 'annual') {
    const a = { d: e.d, m: e.m, t: capS(e.title).slice(0, 80) }; if (e.y) a.y = e.y; S.cfg.annual.push(a); undo = () => { S.cfg.annual = tru(S.cfg.annual, [a]); };
    msg = 'Ngày quan trọng hằng năm · ' + a.t + ' ' + e.d + '/' + e.m + ' · nhắc trước 3 ngày';
  } else if (e.type === 'event') {
    const ev = { id: uid(), date: e.date, time: e.time, end: e.end, title: e.title.slice(0, 100), place: e.place, note: '' };
    S.ev.push(ev); undo = () => xoaMa('ev', ev.id);
    msg = 'Lịch hẹn ' + dm(e.date) + (e.time ? ' ' + e.time : '') + ' · ' + ev.title;
  } else {
    const k = { id: uid(), t: e.title.slice(0, 100), due: e.due || '', done: false };
    S.tasks.push(k); undo = () => xoaMa('tasks', k.id);
    msg = 'Đã thêm việc · ' + k.t + (k.due ? ' · hạn ' + (k.due === TODAY ? 'hôm nay' : dm(k.due)) : '') + (!('chon' in o) && /\s\d{2,3}$/.test(k.t) && C.catOf(k.t) ? ' · nếu là tiền, gõ ' + k.t.match(/\d+$/)[0] + 'k' : '');
  }
  done();
}
const nameEq = (a, b) => C.fold(a) === C.fold(b);
const capS = w => { w = String(w || ''); return w.charAt(0).toUpperCase() + w.slice(1); }; // viết hoa chữ đầu câu: "anh Hùng nợ mình" → "Anh Hùng nợ mình"
function checkQuick() {
  if (!location.hash.startsWith('#q=')) return;
  let text = ''; try { text = decodeURIComponent(location.hash.slice(3).replace(/\+/g, ' ')).trim(); } catch (e) {}
  history.replaceState(null, '', location.pathname + location.search);
  if (!text) return;
  const last = S.ui.lastQ; // mở lại cùng một liên kết trong 60 giây thì không ghi trùng
  if (last && last.t === text && Date.now() - last.at < 60000) return;
  S.ui.lastQ = { t: text, at: Date.now() }; quickAdd(text);
}
function openEvent(ev, day) {
  EDIT = ev || null; EDIT_EV = true;
  $('#sh-save').textContent = ev ? 'Lưu' : 'Thêm'; $('#sh-del').hidden = !ev; $('#sh-del').textContent = 'Xóa lịch hẹn'; $('#sh-dk').hidden = $('#sh-du').hidden = true;
  $('#qtext').value = ''; $('#qprev').textContent = 'Gõ tự nhiên: “Gặp anh Tuấn thứ 2 9h-10h tại VP”';
  $('#ev-title').value = ev ? ev.title : ''; $('#ev-date').value = ev ? ev.date : (day || TODAY);
  $('#ev-time').value = ev ? ev.time || '' : ''; $('#ev-end').value = ev ? ev.end || '' : '';
  $('#ev-place').value = ev ? ev.place || '' : ''; $('#ev-note').value = ev ? ev.note || '' : '';
  setKind('ev'); ghiGoc(); if (!$('#sheet').open) $('#sheet').showModal();
  if (!ev) setTimeout(() => $('#qtext').focus(), 50);
}
function quick() {
  const t = $('#qtext').value.trim(); if (!t) return;
  const r = C.parseQuick(t, new Date());
  $('#ev-title').value = r.title; $('#ev-date').value = r.date; $('#ev-time').value = r.time; $('#ev-end').value = r.end; if (r.place) $('#ev-place').value = r.place;
  const d = fromKey(r.date), diff = C.daysBetween(NOW, d);
  $('#qprev').textContent = (diff === 0 ? 'Hôm nay' : diff === 1 ? 'Ngày mai' : DOW[d.getDay()]) + ', ' + dm(r.date) + (d.getFullYear() !== NOW.getFullYear() ? '/' + d.getFullYear() : '') + (r.time ? ' · ' + r.time + (r.end ? '–' + r.end : '') : ' · cả ngày') + (r.place ? ' · ' + r.place : '');
}
function saveEvent(thenIcs) {
  if (daMat()) return;
  const title = $('#ev-title').value.trim(), date = $('#ev-date').value;
  if (!title) { toast('Nhập tiêu đề lịch hẹn'); $('#qtext').focus(); return; }
  if (!date) { toast('Chọn ngày'); return; }
  const time = $('#ev-time').value, end = time ? $('#ev-end').value : '';
  if (end && end <= time) { toast('Giờ kết thúc phải sau giờ bắt đầu'); return; }
  const e = { id: EDIT ? EDIT.id : uid(), date, time, end, title: title.slice(0, 100), place: $('#ev-place').value.trim().slice(0, 100), note: $('#ev-note').value.trim().slice(0, 200) };
  const wasEdit = !!EDIT;
  if (EDIT) S.ev = S.ev.map(x => x.id === e.id ? e : x); else S.ev.push(e);
  SEL = date; const d = fromKey(date); VIEW = { y: d.getFullYear(), m: d.getMonth() };
  persist(); $('#sheet').close(); render();
  toast((wasEdit ? 'Đã lưu ' : 'Đã thêm ') + dm(date) + (time ? ' ' + time : '') + ' · ' + e.title);
  if (thenIcs) exportIcs(e);
}
function exportIcs(e) {
  const n = new Date(), stamp = n.getUTCFullYear() + pad(n.getUTCMonth() + 1) + pad(n.getUTCDate()) + 'T' + pad(n.getUTCHours()) + pad(n.getUTCMinutes()) + pad(n.getUTCSeconds()) + 'Z';
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([C.ics(e, stamp)], { type: 'text/calendar;charset=utf-8' })); a.download = 'lich-hen-' + e.date + '.ics';
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
}

/* ---------- ghi chi nhanh ---------- */
let TAP = null;
function quickSpend(p, amt) {
  const tx = { id: uid(), kind: 'out', date: TODAY, cat: p.cat, card: curCard(), note: p.t, amt, cur: 'VND', rate: 1, base: amt, fee: 0, vnd: amt };
  S.tx.push(tx); const dk = ganKy(tx), du = datDu(tx, dk); persist(); render();
  toast('Đã ghi ' + p.t + ' ' + money(amt) + dk + chuDu(du), du ? 9000 : 5000, 'Hoàn tác', () => { xoaMa('tx', tx.id); persist(); render(); toast('Đã hoàn tác'); }, ...nutDoi(du, tx));
}
function presetForm(p) {
  const read = () => num($('#fm-body [data-f=amt]').value), c = p, i = S.cfg.presets.indexOf(p), dung = x => x && x.t === c.t && x.cat === c.cat; // ô nhanh không có mã: tìm theo chỗ và tên
  moForm(() => dung(S.cfg.presets[i]) ? S.cfg.presets[i] : S.cfg.presets.find(dung), p => ({ title: p.t, saveLabel: 'OK', info: 'Giá mặc định ' + money(p.amt) + ' · ' + catName(p.cat) + ' · ' + curCard(),
    fields: [{ id: 'amt', label: 'Số tiền lần này', type: 'amount', value: p.amt.toLocaleString('vi-VN') }],
    save: v => { if (!(v.amt > 0)) { toast('Nhập số tiền'); return false; } quickSpend(p, v.amt); return true; },
    extras: [{ label: 'Ghi và đặt làm giá mặc định', fn: () => { const a = read(); if (!(a > 0)) { toast('Nhập số tiền'); return 'keep'; } p.amt = a; quickSpend(p, a); return true; } }] }));
  setTimeout(() => { const el = $('#fm-body [data-f=amt]'); if (el) el.select(); }, 60);
}

/* ---------- biểu mẫu nhỏ: việc, quỹ, nợ, ghi chú ---------- */
function addTask(text) {
  const r = C.parseQuick(text, NOW);
  const t = { id: uid(), t: ((r.hasDate && r.title ? r.title : text.trim()) + (r.hasDate && r.time ? ' ' + r.time : '')).slice(0, 100), due: r.hasDate ? r.date : '', done: false };
  if (!t.t) return;
  S.tasks.push(t); persist(); render();
  toast('Đã thêm việc' + (t.due ? ' · hạn ' + (t.due === TODAY ? 'hôm nay' : dm(t.due)) : ''));
}
function editTask(o) {
  maForm('tasks', o.id, t => ({ title: 'Sửa việc', fields: [{ id: 't', label: 'Việc', type: 'text', value: t.t }, { id: 'due', label: 'Hạn', type: 'date', value: t.due }],
    save: v => { if (!v.t) { toast('Nhập nội dung việc'); return false; } t.t = v.t; t.due = v.due; return true; },
    extras: [{ label: 'Xóa việc', cls: 'danger', fn: () => { xoaMa('tasks', t.id); return true; } }] }));
}
function fundForm(f, start) {
  if (!f) return openForm({ title: 'Quỹ mới', fields: [{ id: 'name', label: 'Tên quỹ', type: 'text', ph: 'vd Đi Nhật' }, { id: 'target', label: 'Mục tiêu', type: 'amount', ph: 'vd 30tr' }, { id: 'deadline', label: 'Hạn (tháng)', type: 'month' }, { id: 'saved', label: 'Đã có sẵn', type: 'amount', ph: '0', value: start > 0 ? start.toLocaleString('vi-VN') : '' }],
    foot: 'App tính số cần để dành mỗi tháng, làm tròn lên đến 1.000 đ.',
    save: v => { if (!v.name || !(v.target > 0)) { toast('Nhập tên và mục tiêu'); return false; } const s = v.saved > 0 ? v.saved : 0; S.funds.push({ id: uid(), name: v.name.slice(0, 40), target: v.target, deadline: v.deadline, saved: s, log: s ? [{ date: TODAY, amt: s }] : [] }); toast('Đã tạo quỹ ' + v.name); return true; } });
  maForm('funds', f.id, f => { const p = C.fundPlan(f.target, f.saved, f.deadline, NOW), lastLog = f.log[f.log.length - 1]; return { title: f.name, info: 'Đang có ' + money(f.saved) + ' / ' + money(f.target) + (p.left > 0 ? ' · còn thiếu ' + money(p.left) : ' · đã đủ'), saveLabel: 'Ghi',
    fields: [{ id: 'amt', label: 'Bỏ thêm', type: 'text', ph: p.perMonth ? p.perMonth.toLocaleString('vi-VN') : '0' }],
    foot: 'Muốn rút ra thì gõ số âm, vd -500k.' + (lastLog ? ' Lần gần nhất: ' + (lastLog.amt < 0 ? 'rút ' : 'bỏ ') + money(Math.abs(lastLog.amt)) + ' ngày ' + dm(lastLog.date) + '.' : ''),
    save: v => {
      const raw = v.amt, neg = /^[-−]/.test(raw), a = num(raw.replace(/^[-−]\s*/, ''));
      if (!(a > 0)) { toast('Nhập số tiền'); return false; }
      const d = neg ? -a : a; if (f.saved + d < 0) { toast('Quỹ chỉ còn ' + money(f.saved)); return false; }
      f.saved += d; f.log.push({ date: TODAY, amt: d }); toast((neg ? 'Đã rút ' : 'Đã bỏ vào ') + money(a)); return true;
    },
    extras: [{ label: 'Sửa quỹ', fn: () => { maForm('funds', f.id, f => ({ title: 'Sửa quỹ', fields: [{ id: 'name', label: 'Tên quỹ', type: 'text', value: f.name }, { id: 'target', label: 'Mục tiêu', type: 'amount', value: f.target.toLocaleString('vi-VN') }, { id: 'deadline', label: 'Hạn (tháng)', type: 'month', value: f.deadline }],
      save: v => { if (!v.name || !(v.target > 0)) { toast('Nhập tên và mục tiêu'); return false; } Object.assign(f, { name: v.name.slice(0, 40), target: v.target, deadline: v.deadline }); return true; } })); return 'keep'; } },
      { label: 'Xóa quỹ', cls: 'danger', confirm: 'Xóa quỹ "' + f.name + '"? Lịch sử bỏ tiền của quỹ cũng mất.', fn: () => { xoaMa('funds', f.id); return true; } }] }; });
}
const oDu = () => S.moc && S.moc.ngay === TODAY ? [{ id: 'du', label: 'Số dư vừa nhập', type: 'select', value: '', options: [['', 'chưa gồm khoản này'], ['1', 'đã gồm khoản này']] }] : [];
function debtForm(d) {
  if (!d) return openForm({ title: 'Khoản nợ mới', fields: [{ id: 'who', label: 'Ai', type: 'text', ph: 'Tên người' }, { id: 'amt', label: 'Số tiền', type: 'amount', ph: 'vd 500k' }, { id: 'dir', label: 'Chiều', type: 'select', value: 'owe_me', options: [['owe_me', 'Họ nợ tôi'], ['i_owe', 'Tôi nợ họ']] }, { id: 'date', label: 'Ngày', type: 'date', value: TODAY }, { id: 'note', label: 'Ghi chú', type: 'text', ph: 'Tùy chọn' }, ...oDu()],
    save: v => { if (!v.who || !(v.amt > 0)) { toast('Nhập tên và số tiền'); return false; } const m = { id: uid(), who: v.who.slice(0, 40), amt: v.amt, paid: 0, dir: v.dir, date: v.date || TODAY, note: v.note.slice(0, 80), done: false }; if (tinhTien(m.date) && !v.du) datTm(m, m.amt, 0); S.debts.push(m); toast('Đã ghi khoản nợ'); return true; } });
  const du = oDu(); maForm('debts', d.id, d => { const left = d.amt - d.paid; return { title: d.who, info: (d.dir === 'owe_me' ? 'Nợ bạn ' : 'Bạn nợ ') + money(d.amt) + (d.paid ? ', đã trả ' + money(d.paid) : '') + ' · còn ' + money(left), saveLabel: 'Ghi',
    fields: [{ id: 'pay', label: 'Vừa trả', type: 'amount', value: left.toLocaleString('vi-VN') }, ...du],
    foot: 'Trả một phần thì sửa số tiền. Khoản trả không cộng vào Tiền vào/ra vì đây là chuyển tiền.',
    save: v => { if (!(v.pay > 0)) { toast('Nhập số tiền'); return false; } if (v.pay > left) { toast('Lớn hơn số còn nợ (' + money(left) + ')'); return false; } const lui = traNo(d, v.pay, TODAY, !!v.du); toast('Đã ghi trả ' + money(v.pay) + (d.done ? ' · xong khoản nợ với ' + d.who : ' · còn ' + money(d.amt - d.paid)), 6000, 'Hoàn tác', () => { lui(); persist(); render(); toast('Đã hoàn tác'); }); return true; },
    extras: [{ label: 'Sửa khoản nợ', fn: () => { suaNo(d); return 'keep'; } }, { label: 'Xóa khoản nợ', cls: 'danger', confirm: 'Xóa khoản nợ với ' + d.who + '?', fn: () => { xoaNo(d); return true; } }] }; });
}
function suaNo(o) {
  maForm('debts', o.id, d => ({ title: 'Sửa khoản nợ', fields: [{ id: 'who', label: 'Ai', type: 'text', value: d.who }, { id: 'amt', label: 'Số tiền', type: 'amount', value: full(d.amt) }, { id: 'paid', label: 'Đã trả', type: 'amount', ph: '0', value: d.paid ? full(d.paid) : '' }, { id: 'date', label: 'Ngày', type: 'date', value: d.date }, { id: 'note', label: 'Ghi chú', type: 'text', value: d.note, ph: 'Tùy chọn' }],
    save: v => {
      const paid = v.paid > 0 ? v.paid : 0; if (!v.who || !(v.amt > 0)) { toast('Nhập tên và số tiền'); return false; } if (paid > v.amt) { toast('Đã trả lớn hơn số tiền nợ'); return false; }
      const m = tmCua(d), cuNo = !!S.moc && S.moc.dn.includes(d.id), ngay = v.date || d.date, pa = d.paid || 0; // chữa số gõ nhầm: chỉ phần đã ghi sau lúc nhập số dư mới tính lại
      const vay = cuNo || tinhTien(ngay) === tinhTien(d.date) ? m.vay && Math.max(0, m.vay + v.amt - d.amt) : tinhTien(ngay) ? v.amt : 0; // khoản cũ gộp thêm phần mới, kỳ hạn cũ mà mới trả: ngày cũ nhưng vẫn có phần đang tính
      const tra = paid === pa ? m.tra : m.tra || m.vay && !cuNo ? Math.max(0, m.tra + paid - pa) : 0;
      const lui = theoMa('debts', d, ['who', 'amt', 'paid', 'date', 'note', 'done', 'tra', 'tm'], () => { if (paid !== pa) d.tra = tra > 0 ? [{ date: TODAY, amt: tra, l: S.moc.l }] : []; Object.assign(d, { who: v.who.slice(0, 40), amt: v.amt, paid, date: ngay, note: v.note.slice(0, 200), done: paid >= v.amt }); if (vay !== m.vay || tra !== m.tra) datTm(d, vay, tra); });
      toast('Đã lưu khoản nợ' + (d.done ? ' · đã xong' : ' · còn ' + money(d.amt - d.paid)), 6000, 'Hoàn tác', () => { lui(); persist(); render(); toast('Đã hoàn tác'); }); return true;
    } }));
}
function noteForm(k) {
  moForm(() => ({ n: S.notes[k] || '' }), o => ({ title: 'Ghi chú ' + dm(k), fields: [{ id: 'n', label: 'Ghi chú', type: 'text', value: o.n }],
    save: v => { if (v.n) S.notes[k] = v.n.slice(0, 140); else delete S.notes[k]; return true; } }));
}

/* ---------- Cài đặt ---------- */
// ô cài đặt đọc ra rồi ghi lại đúng nội dung này, nên phải là số đầy đủ, không rút gọn
const full = v => v.toLocaleString('vi-VN', { maximumFractionDigits: 6 });
const oNganSach = id => { const nm = catName(id), b = S.cfg.budgets[id] || {}, f = x => x > 0 ? full(x) : ''; return `<div class="field"><span>${esc(nm)}</span><input data-b="${esc(id)}" data-k="lo" inputmode="decimal" data-tien placeholder="Dưới" value="${f(b.lo)}" aria-label="${esc(nm)} mức dưới"><input data-b="${esc(id)}" data-k="hi" inputmode="decimal" data-tien placeholder="Trên" value="${f(b.hi)}" aria-label="${esc(nm)} mức trên"></div>`; };
const oThe = (c, i) => `<div class="field" data-ci="${i}"><input data-c="n" value="${esc(c.n)}" style="text-align:left;color:var(--ink)" aria-label="Tên thẻ"><input data-c="fee" inputmode="decimal" placeholder="Phí %" value="${esc(String(c.fee ?? '').replace('.', ','))}" style="flex:0 0 70px" aria-label="Phí ngoại tệ %"><button type="button" class="nb" data-rmcard="${i}" aria-label="Xóa thẻ" style="color:var(--red);font-size:22px">−</button></div>`;
const oCai = () => $$('#v-cai :is([id^=s-]:not(select,button),[data-b],[data-c])').filter(el => 'value' in el), daDoi = el => el.value !== (el._goc ?? ''); // _goc: chữ lúc mở ra; ô mới thêm coi như gốc là trống
const chuaLuu = () => oCai().some(daDoi);
function xemDoi() { $('#luu').classList.toggle('noi', chuaLuu()); $$('#v-cai details').forEach(d => d.classList.toggle('doi', oCai().some(el => d.contains(el) && daDoi(el)))); }
function chonThem() { const co = new Set($$('#s-bud [data-b]').map(x => x.dataset.b)), con = OUT_CATS.filter(c => !co.has(c[0])); $('#s-them').innerHTML = '<option value="" selected disabled>Chọn nhóm</option>' + con.map(([id, n]) => `<option value="${id}">${esc(n)}</option>`).join(''); $('.them').hidden = !con.length; }
function rSettings() {
  $('#s-pre').value = S.cfg.presets.map(p => p.t + ' | ' + full(p.amt) + ' | ' + catName(p.cat)).join('\n');
  $('#s-rec').value = S.cfg.recurring.map(r => r.day + ' | ' + r.t + (r.amt > 0 ? ' | ' + (r.kind === 'in' ? '+' : '') + full(r.amt) : '') + (r.until ? ' | ' + r.until : '')).join('\n');
  $('#s-ann').value = S.cfg.annual.map(a => a.d + '/' + a.m + ' | ' + a.t + (a.y ? ' | ' + a.y : '')).join('\n');
  $('#s-rule').value = S.cfg.rules.map(r => r.k.replace(/\|/g, ' ') + ' | ' + (r.cat === 'move' ? 'Không tính' : catName(r.cat))).join('\n');
  $('#s-hab').value = S.cfg.habits.map(x => x.t + (x.s ? ' | ' + x.s : '')).join('\n');
  const B = S.cfg.budgets, dat = OUT_CATS.map(c => c[0]).filter(id => B[id] && (B[id].lo > 0 || B[id].hi > 0)); // ngân sách: chỉ hiện nhóm đã đặt
  $('#s-bud').innerHTML = dat.map(oNganSach).join(''); chonThem();
  let tr = null; try { tr = JSON.parse(banCat()); } catch (e) {} $('#b-truoc').hidden = !tr; if (tr) $('#b-truoc').textContent = 'Lấy lại bản trước khi khôi phục (' + (tr.tx || []).length + ' khoản)';
  $('#s-cards').innerHTML = S.cfg.cards.map(oThe).join('');
  const dem = (n, dv) => n ? n + ' ' + dv : 'Chưa có'; // dòng tóm tắt của từng mục
  for (const [id, chu] of [['pre', dem(S.cfg.presets.length, 'ô')], ['rec', dem(S.cfg.recurring.length, 'khoản')], ['ann', dem(S.cfg.annual.length, 'ngày')], ['hab', dem(S.cfg.habits.length, 'thói quen')], ['bud', dat.map(catName).join(', ') || 'Chưa đặt'], ['card', dem(S.cfg.cards.length, 'thẻ')], ['cao', 'Mã sao lưu · ' + dem(S.cfg.rules.length, 'quy tắc nhóm').replace('Chưa', 'chưa').replace(/có$/, 'có quy tắc nhóm')]]) $(`#c-${id} summary small`).textContent = chu;
  oCai().forEach(el => { el._goc = el.value; }); boChep(); xemDoi();
}
// Hai bên cùng sửa một ô nhiều dòng: giữ dòng bạn đã sửa, thêm dòng cửa sổ kia thêm, bỏ dòng cửa sổ kia bỏ. Cùng sửa một dòng thì theo bạn.
function gopDong(goc, kia, minh) {
  if (goc.length === kia.length && goc.length === minh.length) return minh.map((l, i) => l === goc[i] ? kia[i] : l);
  const ten = l => { const c = l.split('|').map(x => x.trim()); return C.fold(/^[\d\/.-]+$/.test(c[0]) && c[1] || c[0]); }, sua = tru(minh, goc).map(ten);
  return [...tru(minh, tru(goc, kia)), ...tru(kia, goc).filter(l => !sua.includes(ten(l)))];
}
function lamMoiCai() { // cửa sổ khác vừa đổi Cài đặt: vẽ lại theo bản mới, giữ những ô đang sửa dở
  if (!chuaLuu()) { if (view() === 'cai') rSettings(); return; }
  const doi = el => daDoi(el) ? el.value : null, dong = v => v.split('\n').map(x => x.trim()).filter(Boolean), van = $$('#v-cai textarea[id^=s-]').filter(daDoi).map(el => [el, el._goc, el.value]), bud = $$('#s-bud [data-b]').map(el => [el.dataset.b, el.dataset.k, doi(el), el.value]);
  const the = $$('#s-cards [data-ci]').map((d, i) => { const [n, fee] = ['n', 'fee'].map(k => d.querySelector(`[data-c=${k}]`)); return { i, goc: n._goc, n: doi(n), fee: doi(fee), moi: n._goc === undefined && { n: n.value, fee: fee.value } }; }), cu = the.filter(x => !x.moi), mat = [];
  rSettings();
  van.forEach(([el, goc, v]) => { el.value = gopDong(dong(goc), dong(el._goc), dong(v)).join('\n'); });
  for (const [b, k, v, chu] of bud) { if (v === null && chu) continue; const o = () => $(`#s-bud [data-b="${CSS.escape(b)}"][data-k=${k}]`); if (!o()) { $('#s-bud').insertAdjacentHTML('beforeend', oNganSach(b)); chonThem(); } if (v !== null) o().value = v; }
  for (const x of the) {
    if (x.moi) { $('#s-cards').insertAdjacentHTML('beforeend', oThe(x.moi, $$('#s-cards [data-ci]').length)); continue; }
    if (x.n === null && x.fee === null) continue; const c = S.cfg.cards; let j = c.findIndex(o => o.n === x.goc);
    if (j < 0 && cu.length === c.length && !cu.some(o => o.goc === c[x.i].n)) j = x.i; // cùng số thẻ, cùng chỗ, tên lạ: cửa sổ kia vừa đổi tên thẻ này
    if (j < 0) mat.push(x.goc); else for (const k of ['n', 'fee']) if (x[k] !== null) $(`#s-cards [data-ci="${j}"] [data-c=${k}]`).value = x[k];
  }
  xemDoi(); toast('Cửa sổ khác vừa đổi Cài đặt. App đã gộp vào đây, phần bạn đang sửa vẫn còn' + (mat.length ? ', trừ thẻ vừa bị xóa bên kia: ' + mat.join(', ') : ''), 6000);
}
function luuCai() { if (!readSettings()) return false; persist(); fillSelects(); render(); rSettings(); toast('Đã lưu cài đặt' + LUU, LUU ? 6000 : 0); return true; }
const moMuc = el => { const d = el.closest('details'); if (d) d.open = true; };
const lines = id => $(id).value.split('\n').map(s => s.trim()).filter(Boolean);
// Dòng thói quen mới ứng với thói quen cũ nào: trùng tên → giống chữ nhất → cùng chỗ giữa hai dòng không đổi. Nhờ vậy đổi tên không mất chuỗi ngày.
function ghepThoiQuen(cu, ten) {
  const kq = ten.map(() => null), con = new Set(cu), nhan = (i, o) => { kq[i] = o; con.delete(o); };
  for (const f of [x => x, C.fold]) ten.forEach((t, i) => { const o = !kq[i] && [...con].find(o => f(o.t) === f(t)); if (o) nhan(i, o); });
  const chu = t => new Set(C.fold(t).split(/[^a-z0-9]+/).filter(x => x && !/^(\d+|phut|gio|lan|moi|ngay)$/.test(x))), giong = (a, b) => { const x = chu(a), y = chu(b); return x.size + y.size ? 2 * [...x].filter(w => y.has(w)).length / (x.size + y.size) : 0; };
  const cap = []; ten.forEach((t, i) => { if (!kq[i]) con.forEach(o => cap.push([giong(o.t, t), i, o])); });
  cap.filter(x => x[0] >= .5).sort((a, b) => b[0] - a[0]).forEach(([, i, o]) => { if (!kq[i] && con.has(o)) nhan(i, o); });
  ten.forEach((t, i) => { if (kq[i]) return; const j = i ? cu.indexOf(kq[i - 1]) + 1 : 0, o = [(!i || j) && cu[j], ten.length === cu.length && cu[i]].find(o => con.has(o)); if (o) nhan(i, o); }); // đứng ngay sau cùng một thói quen như trước, hoặc cùng dòng khi số dòng không đổi
  return kq;
}
let LUU = ''; // điều cần nói thêm sau “Đã lưu cài đặt”
function readSettings() {
  const toi = (el, chu, ms) => { moMuc(el); el.focus(); toast(chu, ms || 4000); return false; }, bad = (q, what, l) => toi($(q), what + ' chưa đúng mẫu: ' + l), nguyen = q => !daDoi($(q));
  let presets = [];
  if (nguyen('#s-pre')) presets = S.cfg.presets; else for (const l of lines('#s-pre')) { const [t, a, c] = l.split('|').map(s => s.trim()); const amt = num(a); if (!t || !(amt > 0) || c && catFromName(c) === 'khac' && !/^kh/i.test(c)) return bad('#s-pre', 'Dòng ghi nhanh', l); presets.push({ t: t.slice(0, 24), amt, cat: catFromName(c) }); }
  let rec = [];
  if (nguyen('#s-rec')) rec = S.cfg.recurring; else for (const l of lines('#s-rec')) {
    const [d, t, ...rest] = l.split('|').map(s => s.trim()), day = parseInt(d, 10);
    if (!(day >= 1 && day <= 31) || !t) return bad('#s-rec', 'Dòng định kỳ', l);
    const r = { day, t: t.slice(0, 60), until: '' };
    for (const x of rest) {
      if (!x) continue;
      if (/^\d{4}-\d{2}$/.test(x)) { r.until = x; continue; }
      const inc = /^\+/.test(x), a = num(x.replace(/^[+\-−]\s*/, ''));
      if (!(a > 0)) return bad('#s-rec', 'Dòng định kỳ', l);
      r.amt = a; r.kind = inc ? 'in' : 'out';
      r.cat = nhomDK(t, inc);
    }
    rec.push(r);
  }
  let ann = [];
  if (nguyen('#s-ann')) ann = S.cfg.annual; else for (const l of lines('#s-ann')) {
    const [dmS, t, y] = l.split('|').map(s => s.trim()), m = (dmS || '').match(/^(\d{1,2})[\/.-](\d{1,2})$/);
    const yy = y ? parseInt(y, 10) : null;
    if (!m || !t || +m[2] < 1 || +m[2] > 12 || +m[1] < 1 || +m[1] > new Date(2024, +m[2], 0).getDate() || (y && !(yy > 1900 && yy <= NOW.getFullYear()))) return bad('#s-ann', 'Dòng ngày hằng năm', l);
    ann.push({ d: +m[1], m: +m[2], t: t.slice(0, 60), y: yy });
  }
  let rules = [];
  if (nguyen('#s-rule')) rules = S.cfg.rules; else for (const l of lines('#s-rule')) { const [k, c] = l.split('|').map(s => s.trim()), f = C.fold(c), hit = BK_CATS().find(([id, n]) => { const x = C.fold(n.replace(/^(Chi|Vào): /, '')); return f && (x === f || x.startsWith(f)); }); if (!k || C.fold(k).length < 3 || !hit) return bad('#s-rule', 'Dòng quy tắc', l); rules.push({ k: k.slice(0, 80), cat: hit[0] }); }
  const hl = lines('#s-hab').slice(0, 8).map(l => l.split('|').map(x => x.trim())).filter(x => x[0]), hc = ghepThoiQuen(S.cfg.habits, hl.map(x => x[0].slice(0, 60)));
  const habs = nguyen('#s-hab') ? S.cfg.habits : hl.map(([t, s], i) => ({ id: hc[i] ? hc[i].id : 'h' + Date.now().toString(36) + i, t: t.slice(0, 60), s: (s || '').slice(0, 80) }));
  if (!habs.length) return toi($('#s-hab'), 'Cần ít nhất một thói quen');
  const budgets = JSON.parse(JSON.stringify(S.cfg.budgets)); let sai = null;
  $$('[data-b]').filter(daDoi).forEach(el => { const x = num(el.value); if (el.value.trim() && !(x >= 0)) sai = sai || [el, 'Ngân sách ' + catName(el.dataset.b)]; (budgets[el.dataset.b] = budgets[el.dataset.b] || {})[el.dataset.k] = x > 0 ? x : 0; });
  $$('#s-cards [data-c=fee]').forEach(el => { const f = C.parsePercent(el.value); if (el.value.trim() && !(f < 100)) sai = sai || [el, 'Phí thẻ']; }); // ô có chữ mà đọc không ra thì báo, không coi là trống
  if (sai) return toi(sai[0], sai[1] + ' chưa đọc được: ' + sai[0].value.trim() + (sai[1] === 'Phí thẻ' ? '. Gõ như 3 hoặc 2,5' : '. Gõ như 3tr hoặc 3,5tr'), 5000);
  for (const id in budgets) if (budgets[id].lo > 0 && budgets[id].hi > 0 && budgets[id].lo > budgets[id].hi) { const o = $(`[data-b="${CSS.escape(id)}"]`); if (o) return toi(o, 'Mức dưới của ' + catName(id) + ' lớn hơn mức trên'); }
  const cards = $$('#s-cards [data-ci]').map(d => { const old = S.cfg.cards[+d.dataset.ci] || {}; if (old.n && ![...d.querySelectorAll('input')].some(daDoi)) return old; const f = C.parsePercent(d.querySelector('[data-c=fee]').value); return Object.assign({}, old, { n: d.querySelector('[data-c=n]').value.trim() || 'Thẻ', fee: isFinite(f) ? f : null }); });
  if (new Set(cards.map(c => c.n)).size !== cards.length) return toi($('#s-cards [data-c=n]'), 'Hai thẻ đang trùng tên');
  const ren = new Map(S.cfg.cards.map((old, i) => [old.n, cards[i] ? cards[i].n : old.n])); // đổi tên một lượt, để đổi chéo A↔B không gộp hai thẻ
  S.tx.forEach(t => { if (ren.has(t.card)) t.card = ren.get(t.card); }); if (ren.has(S.ui.card)) S.ui.card = ren.get(S.ui.card);
  for (const k in S.ui.tails) if (ren.has(S.ui.tails[k])) S.ui.tails[k] = ren.get(S.ui.tails[k]); S.bank.wait.forEach(it => { if (ren.has(it.card)) it.card = ren.get(it.card); }); S.cfg.recurring.forEach(r => { if (ren.has(r.card)) r.card = ren.get(r.card); }); // số thẻ ngân hàng đã nhớ và giao dịch đang chờ cũng theo tên mới
  const dt = habs.map(h => [S.cfg.habits.find(o => o.id === h.id), h]).filter(([o, h]) => o && o.t !== h.t).map(([o, h]) => ' · “' + o.t + '” đổi thành “' + h.t + '”, giữ số ngày cũ');
  Object.assign(S.cfg, { presets, recurring: giveIds(rec, S.cfg.recurring), annual: ann, habits: habs, budgets, cards, rules });
  const them = S.cfg.recurring.filter(r => !r.tu); them.forEach(r => { r.tu = TODAY; });
  LUU = dt.join('') + ganCu(S, them).map(t => ' · ' + t + ': khoản đã ghi tháng này được tính là kỳ này').join('');
  return true;
}

/* ---------- sao lưu / cấu hình ---------- */
function b64enc(str) { const b = new TextEncoder().encode(str); let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode.apply(null, b.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function b64dec(t) { t = t.trim().replace(/-/g, '+').replace(/_/g, '/'); const s = atob(t + '==='.slice((t.length + 3) % 4)); return new TextDecoder().decode(Uint8Array.from(s, c => c.charCodeAt(0))); }
async function loadConfig(o) {
  if (!(await ask('Nạp cấu hình cá nhân (thẻ, ngân sách, khoản định kỳ, thói quen…)? Dữ liệu đã ghi vẫn giữ nguyên.'))) return false;
  const cfg = Object.assign({}, o.cfg); if (Array.isArray(cfg.recurring)) cfg.recurring = giveIds(cfg.recurring.map(r => { r = Object.assign({}, r); delete r.id; if (!r.tg) delete r.tu; return r; }), S.cfg.recurring);
  else if (!Array.isArray(cfg.reminders)) cfg.recurring = S.cfg.recurring; // cấu hình không nói tới khoản định kỳ
  const gop = S.cfg.recurring.filter(r => r.tg); // trả góp là tiền đang nợ thật, không phải cấu hình
  S = normalize(Object.assign({}, S, { cfg })); S.cfg.recurring.push(...gop.filter(r => !S.cfg.recurring.some(x => x.id === r.id)));
  persist(); fillSelects(); render(); rSettings(); toast('Đã nạp cấu hình'); return true;
}
async function checkSetup() {
  if (!location.hash.startsWith('#setup=')) return;
  const code = location.hash.slice(7); history.replaceState(null, '', location.pathname + location.search);
  try { const o = JSON.parse(b64dec(code)); if (o && o.cfg) await loadConfig(o); } catch (e) { toast('Mã cấu hình không đọc được'); }
}

const banSao = () => ({ ...S, ui: { ...S.ui, lastBackup: Date.now() } }); // bản mang đi có ghi giờ sao lưu, để máy khôi phục không báo “chưa sao lưu”
// Sao lưu một chạm: iPhone mở bảng Chia sẻ → Lưu vào Tệp (iCloud Drive); máy tính thì tải file xuống
async function backup() {
  const txt = JSON.stringify(banSao(), null, 1), name = 'tro-ly-sao-luu-' + TODAY, done = () => { S.ui.lastBackup = Date.now(); persist(); CU.add('hom'); veTrang(); };
  for (const [ext, type] of [['.json', 'application/json'], ['.txt', 'text/plain']]) {
    let f; try { f = new File([txt], name + ext, { type }); if (!navigator.canShare || !navigator.canShare({ files: [f] })) continue; } catch (e) { continue; }
    try { await navigator.share({ files: [f] }); done(); toast('Đã sao lưu ' + S.tx.length + ' khoản thu chi'); return; }
    catch (e) { if (e && e.name === 'AbortError') return toast('Chưa sao lưu: bạn đã đóng bảng chia sẻ', 4000); }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.download = name + '.json'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); done(); toast('Đã tải file sao lưu xuống máy');
}

const demTx = s => { const d = s.tx.reduce((a, t) => t.date > a ? t.date : a, ''); return s.tx.length + ' khoản thu chi' + (d ? ' (mới nhất ' + dm(d) + '/' + d.slice(0, 4) + ')' : ''); };
const coDuLieu = s => s.tx.length + s.debts.length + s.funds.length + s.ev.length + s.tasks.length + Object.keys(s.hab).length > 0;
// Thay toàn bộ dữ liệu: cất bản đang dùng trước, có Hoàn tác ngay và nút lấy lại trong Cài đặt
async function thayBang(moi) {
  const cu = JSON.stringify(S), cat = banCat(), ve2 = () => { persist(); fillSelects(); render(); rSettings(); };
  if (coDuLieu(S)) { try { localStorage.setItem(TRUOC, cu); } catch (e) { if (!await ask('Máy không đủ chỗ cất bản đang dùng. Sau khi thay và đóng app sẽ không lấy lại được. Vẫn thay?', 'Vẫn thay')) return false; } }
  LOCKED = false; SAVE_ERR = ''; warn(); S = moi; ve2();
  toast('Đã khôi phục ' + S.tx.length + ' khoản', 10000, 'Hoàn tác', () => { S = normalize(JSON.parse(cu)); try { if (cat === null) localStorage.removeItem(TRUOC); else localStorage.setItem(TRUOC, cat); } catch (e) {} ve2(); toast('Đã hoàn tác'); });
  return true;
}

/* ---------- vẽ & điều hướng ---------- */
function fillSelects() {
  const keep = (sel, html) => { const el = $(sel), old = el.value; el.innerHTML = html; el.value = old; if (el.selectedIndex < 0) el.selectedIndex = 0; };
  keep('#cur', CURS.map(c => `<option>${c}</option>`).join('')); keep('#card', S.cfg.cards.map(c => `<option>${esc(c.n)}</option>`).join(''));
}
// Chỉ vẽ trang đang mở; trang ẩn ghi nhớ là "cũ" và được vẽ lúc mở tới.
const VE = { hom: rHome, thang: rMonth, tien: rMoney, viec: rTasks }, CU = new Set(Object.keys(VE));
function osSnapshot() {
  const ky = C.kyLuong(kyNgay(), NOW), ym = TODAY.slice(0,7), open = new Map();
  const add = (r,m) => { if ((r.kind || 'out') !== 'out' || !(r.amt > 0)) return; const id = recKey(m,r); open.set(id,{id,date:ngayKy(r,m),amt:r.amt}); };
  recDueNow().forEach(({r,ym:m})=>add(r,m));
  for(let i=0;i<3;i++){const m=congThang(ym,i);for(const r of S.cfg.recurring)if(kyMo(r,m))add(r,m);}
  return {today:TODAY,periodStart:ky.tu,periodEnd:ky.den,balance:S.moc?dangCo().co:null,anchor:S.moc?S.moc.ngay:null,anchorIdentity:S.moc?JSON.stringify([S.moc.l,S.moc.ngay,S.moc.so]):null,tx:S.tx.map(t=>({...t,catLabel:catName(t.cat)})),funds:S.funds.map(f=>({saved:f.saved})),commitments:[...open.values()],pending:S.bank.wait.length,tasks:dueTasks().length,openDebts:S.debts.filter(d=>!d.done).length};
}
function veTrang() { const v = view(); if (CU.delete(v)) { VE[v](); if (v === 'hom' || v === 'thang' || v === 'tien') FinanceOS.render(v,osSnapshot()); } }
function render() { for (const k in VE) CU.add(k); veTrang(); rBadge(); }
const CUON = {}; // chỗ đang cuộn của từng trang
let luuT = 0;
const luuTab = () => { if (luuT) { clearTimeout(luuT); luuT = 0; persist(); } }; // đổi trang chỉ là lựa chọn nhỏ: ghi sau, không bắt thao tác chờ ghi cả sổ
addEventListener('pagehide', luuTab); document.addEventListener('visibilitychange', () => { if (document.hidden) luuTab(); });
function go(v) {
  const cu = view(), doi = cu !== v; if (doi && cu) CUON[cu] = window.scrollY;
  $$('#tabs button').forEach((b, i) => { const on = b.dataset.go === v; b.toggleAttribute('aria-current', on); if (on) $('#tabs .ind').style.transform = `translateX(${i * 100}%)`; });
  $('#tabs .ind').style.opacity = v === 'cai' ? 0 : 1;
  if (doi) $$('.view').forEach(s => s.hidden = s.id !== 'v-' + v);
  if (v !== 'cai') veTrang(); else if (!chuaLuu()) rSettings(); // link ghi nhanh có thể rời Cài đặt giữa chừng: quay lại vẫn còn phần đang sửa dở
  if (S.ui.tab !== v) { S.ui.tab = v; clearTimeout(luuT); luuT = setTimeout(luuTab, 400); }
  window.scrollTo(0, doi && v !== 'cai' ? CUON[v] || 0 : 0);
}
const view = () => (($$('.view').find(s => !s.hidden) || {}).id || '').slice(2);

/* ---------- sự kiện ---------- */
document.addEventListener('click', async e => {
  const t = e.target.closest('button,[role=button],[role=switch]'); if (!t || t.closest('#toast')) return;
  const ds = t.dataset;
  if (ds.backup !== undefined) return backup();
  if (ds.bank !== undefined) return openBank();
  if (ds.gm === 'hoi') { toast('Đang kiểm tra…', 20000); return hoiGmail(true); }
  if (ds.gm === 'ngat') { if (await ask('Ngắt kết nối Gmail trên máy này? Các khoản đã ghi vẫn giữ nguyên.', 'Ngắt')) { const g = gGet(); if (g) gGoi(g, { thoi: 1 }).catch(() => {}); gSet(null); rGmail(); toast('Đã ngắt kết nối Gmail'); } return; }
  if (ds.gm === 'bo') { if (S.bank.g) { S.bank.g.bo = []; persist(); } return rGmail(); }
  if (ds.gm === 'chep') { // mỗi máy một khóa riêng; mã này chỉ dùng được một lần
    const g = gGet(); if (!g) return; toast('Đang lấy mã…', 20000); let r = null; try { r = await gGoi(g, { moi: 1 }); } catch (e) {} if (!r || !r.ok || !/^[0-9a-f]{32}$/.test(r.g)) return toast(r ? gLoi(r) : 'Không gọi được cầu nối, thử lại sau', 5000); toast('Đã có mã', 1000);
    return hoiHai('Mã nối thêm một máy, dùng một lần trong 30 phút. Chép xong, mở Trợ lý ở máy kia, vào Tiền › Giao dịch ngân hàng › Dán mã kết nối. Đừng gửi mã cho người khác.', [{ nhan: 'Đóng' }, { nhan: 'Chép mã', lam: () => saoChep(g.d + '.' + r.g, $('#gm-card'), 'Đã chép mã nối cho máy khác') }]); }
  if (ds.gm === 'dan') { let t = ''; try { t = await navigator.clipboard.readText(); } catch (e) {} if (G_MA.test(t.trim().replace(/^[^#]*#gmail=/, ''))) return noiGmail(t); return openForm({ title: 'Nối với Gmail', info: 'Dán mã lấy từ trang cầu nối hoặc từ máy đã nối.', saveLabel: 'Tiếp tục', fields: [{ id: 'ma', label: 'Mã kết nối', type: 'text', max: 400 }], save: v => { setTimeout(() => noiGmail(v.ma), 50); return true; } }); }
  if (ds.bk) { const it = S.bank.wait.find(x => x.id === ds.bk); if (it) bankEdit(it); return; }
  if (ds.xemngay !== undefined) return GiaoDien.chuyen(() => { const d = fromKey(TODAY); VIEW = { y: d.getFullYear(), m: d.getMonth() }; SEL = TODAY; go('thang'); $('#dtitle').scrollIntoView({ block: 'start' }); });
  if (ds.go) {
    if (view() === 'cai' && ds.go !== 'cai' && chuaLuu()) { if (!await ask('Có thay đổi trong Cài đặt chưa lưu.', 'Lưu', 'Bỏ thay đổi')) rSettings(); else if (!luuCai()) return; }
    return GiaoDien.chuyen(() => { go(ds.go); const m = ds.muc && $('#' + ds.muc); if (m) { m.open = true; m.scrollIntoView({ block: 'start' }); } });
  }
  if (ds.osEntry === 'in' || ds.osEntry === 'out') return openSheet(null,TODAY,{kind:ds.osEntry});
  if (ds.add !== undefined) { const v = view(); if (v === 'viec') { $('#taskin').focus(); return; } return openSheet(null, v === 'thang' ? SEL : TODAY); }
  if (ds.pre) { // chạm 1 lần: ghi ngay theo giá mặc định · chạm 2 lần: sửa giá rồi bấm OK
    const i = +ds.pre, p = S.cfg.presets[i]; if (!p) return;
    if (TAP && TAP.i === i) { clearTimeout(TAP.t); TAP = null; return presetForm(p); }
    if (TAP) { clearTimeout(TAP.t); TAP.ghi(); } // đang chờ ô khác: ghi ngay ô đó, không được bỏ mất
    const ghi = () => { TAP = null; quickSpend(p, p.amt); const o = $(`#chips [data-pre="${i}"]`); if (o) { o.classList.add('vua'); setTimeout(() => o.classList.remove('vua'), 280); } };
    TAP = { i, ghi, t: setTimeout(ghi, 300) };
    return;
  }
  if (ds.recgo || ds.recskip) {
    if (Date.now() - LAN_KY < 400) return; LAN_KY = Date.now(); // chạm đúp: dòng dưới vừa trượt lên đúng chỗ ngón tay
    const k = ds.recgo || ds.recskip, ym = k.slice(0, 7), r = S.cfg.recurring.find(x => recKey(ym, x) === k); if (!r) return;
    if (ds.recskip) { S.recDone[k] = 'skip'; persist(); render(); toast('Đã bỏ qua ' + (ym === TODAY.slice(0, 7) ? 'tháng này' : thang(ym)), 5000, 'Hoàn tác', () => { if (S.recDone[k] === 'skip') delete S.recDone[k]; persist(); render(); }); return; }
    if (r.ho) {
      if (S.recDone[k]) return; return noKy(r.ho, r.amt, ngayKy(r, ym), r.t, k);
    }
    PENDING = { type: 'rec', key: k, amt: r.amt }; openSheet(null, ngayKy(r, ym), { kind: r.kind || 'out', amt: r.amt, cat: r.cat || nhomDK(r.t, r.kind === 'in'), note: r.t });
    if (r.card && S.cfg.cards.some(c => c.n === r.card)) { $('#card').value = r.card; ghiGoc(); } return;
  }
  if (ds.recmo) {
    const k = ds.recmo, r = S.cfg.recurring.find(x => recKey(k.slice(0, 7), x) === k); if (!r || S.recDone[k] !== 'skip') return;
    delete S.recDone[k]; persist(); render(); return toast('Đã mở lại · ' + r.t + ' ' + thang(k.slice(0, 7)) + ' chưa ghi', 5000, 'Hoàn tác', () => { if (!S.recDone[k]) S.recDone[k] = 'skip'; persist(); render(); toast('Đã hoàn tác'); });
  }
  if (ds.addEv) return openEvent(null, ds.addEv);
  if (ds.ev) { const ev = S.ev.find(x => String(x.id) === ds.ev); if (ev) openEvent(ev); return; }
  if (ds.addDay) return openSheet(null, ds.addDay);
  if (ds.edit) { const tx = S.tx.find(x => String(x.id) === ds.edit); if (tx) openSheet(tx); return; }
  if (ds.note) return noteForm(ds.note);
  if (ds.kind) { if (EDIT || PENDING) return; if (ds.kind === 'ev' && KIND !== 'ev') return openEvent(null, $('#dt').value || TODAY); if (ds.kind !== 'ev' && KIND === 'ev') openSheet(null, $('#ev-date').value); setKind(ds.kind); syncRate(); previewTx(); return; }
  if (ds.day) return chonNgay(ds.day);
  if (ds.nhom) { NHOM.cat = NHOM.cat === ds.nhom ? '' : ds.nhom; rMonth(); const o = $(`#mcat [data-nhom="${CSS.escape(ds.nhom)}"]`); if (o) o.focus({ preventScroll: true }); return; }
  if (ds.h) { const h = Object.assign({}, S.hab[TODAY]); h[ds.h] = !h[ds.h]; S.hab[TODAY] = h; persist(); render(); return; }
  if (ds.tdone) { const k = S.tasks.find(x => String(x.id) === ds.tdone); if (!k) return; k.done = !k.done; k.doneAt = k.done ? Date.now() : null; persist(); render(); if (k.done) toast('Đã xong: ' + k.t, 4000, 'Hoàn tác', () => { const x = S.tasks.find(x => x.id === k.id); if (x) { x.done = false; x.doneAt = null; } persist(); render(); }); return; }
  if (ds.task) { const k = S.tasks.find(x => String(x.id) === ds.task); if (k) editTask(k); return; }
  if (ds.cleartasks !== undefined) { const n = S.tasks.filter(x => x.done).length; if (await ask('Xóa ' + n + ' việc đã xong?', 'Xóa')) { S.tasks = S.tasks.filter(x => !x.done); persist(); render(); } return; }
  if (ds.fund) { const f = S.funds.find(x => String(x.id) === ds.fund); if (f) fundForm(f); return; }
  if (ds.moc !== undefined) return mocForm();
  if (ds.newfund !== undefined) return fundForm(null);
  if (ds.debt) { const d = S.debts.find(x => String(x.id) === ds.debt); if (d) debtForm(d); return; }
  if (ds.newdebt !== undefined) return debtForm(null);
  if (ds.molai) { const d = S.debts.find(x => String(x.id) === ds.molai); if (!d) return; const lui = moLai(d); persist(); render(); return toast('Đã mở lại · ' + d.who + ' còn ' + money(d.amt - d.paid), 6000, 'Hoàn tác', () => { lui(); persist(); render(); toast('Đã hoàn tác'); }); }
  if (ds.donedebts !== undefined) { S.ui.showDone = !S.ui.showDone; persist(); rMoney(); return; }
  if (ds.deldebt) { const d = S.debts.find(x => String(x.id) === ds.deldebt); if (d && await ask('Xóa hẳn khoản đã xong với ' + d.who + ' (' + money(d.amt) + ')?', 'Xóa')) { const x = S.debts.find(x => x.id === d.id); if (x) xoaNo(x); persist(); rMoney(); toast('Đã xóa'); } return; }
  if (ds.fx !== undefined) {
    const ten = FORM.extras[+ds.fx].label, nut = () => { lamMoiForm(); if (FORM.mat) toast(MAT_CHU, 6000); return !FORM.mat && FORM.extras.find(x => x.label === ten); };
    let x = nut(); if (!x || x.confirm && (!(await ask(x.confirm, 'Xóa')) || !(x = nut()))) return;
    const r = x.fn(); if (r === 'keep') return; $('#form').close(); persist(); render(); return;
  }
  if (ds.rmcard !== undefined) { // chỉ đụng đúng thẻ này, các ô khác đang sửa dở vẫn còn nguyên
    const i = +ds.rmcard, c = S.cfg.cards[i], bo = d => { d.remove(); $$('#s-cards [data-ci]').forEach((d, k) => { d.dataset.ci = k; d.querySelector('[data-rmcard]').dataset.rmcard = k; }); xemDoi(); };
    if (!c) return bo(t.closest('[data-ci]')); // thẻ vừa thêm, chưa lưu
    if (S.cfg.cards.length < 2) return toast('Cần giữ ít nhất một thẻ / nguồn');
    if (await ask('Xóa "' + c.n + '"? Các khoản chi cũ vẫn giữ tên này.', 'Xóa')) { const j = S.cfg.cards.findIndex(x => x.n === c.n); if (j < 0) return; if (S.cfg.cards.length < 2) return toast('Cần giữ ít nhất một thẻ / nguồn'); S.cfg.cards.splice(j, 1); for (const k in S.ui.tails) if (S.ui.tails[k] === c.n) delete S.ui.tails[k]; S.bank.wait.forEach(it => { if (it.card === c.n) delete it.card; }); persist(); bo($(`#s-cards [data-ci="${j}"]`)); $('#c-card summary small').textContent = S.cfg.cards.length + ' thẻ'; fillSelects(); render(); }
    return;
  }
  switch (t.id) {
    case 'mprev': case 'mnext': { const d = new Date(VIEW.y, VIEW.m + (t.id === 'mnext' ? 1 : -1), 1); VIEW = { y: d.getFullYear(), m: d.getMonth() }; SEL = ymOf(d) === TODAY.slice(0, 7) ? TODAY : key(d); rMonth(); return; }
    case 'bk-close': return $('#bank').close();
    case 'bk-save': return bankSave();
    case 'bk-auto': S.cfg.autoBank = !autoBank(); persist(); rBank(); return;
    case 'bk-read': { let v = $('#bk-in').value.trim(); if (!v) { try { v = (await navigator.clipboard.readText()).trim(); } catch (er) {} } if (!v) { $('#bk-in').focus(); return toast('Dán nội dung thông báo vào ô trên'); } $('#bk-in').value = ''; rBank(bankIn(v)); return; }
    case 'sh-cancel': return $('#sheet').close();
    case 'sh-save': return KIND === 'ev' ? saveEvent(false) : saveSheet();
    case 'sh-ics': return saveEvent(true);
    case 'sh-del':
      if (EDIT && EDIT_EV) { if (await ask('Xóa lịch hẹn "' + EDIT.title + '" ngày ' + dm(EDIT.date) + '?', 'Xóa')) { S.ev = S.ev.filter(x => x.id !== EDIT.id); persist(); $('#sheet').close(); render(); toast('Đã xóa'); } return; }
      if (EDIT && await ask('Xóa khoản ' + money(EDIT.vnd) + ' ngày ' + dm(EDIT.date) + '?', 'Xóa')) { const id = EDIT.id; boKy(id); S.tx = S.tx.filter(x => x.id !== id); persist(); $('#sheet').close(); render(); toast('Đã xóa'); }
      return;
    case 'sh-du': {
      const x = EDIT; if (daMat() || !x || !S.moc) return; if (oBang().some(el => el.value !== el._goc)) return toast('Bạn đang sửa dở khoản này. Bấm Lưu trước, rồi mở lại để chọn', 5000); 
      $('#sheet').close(); baoCo(datCo(x.id, !S.moc.co.includes(x.id), true)); return;
    }
    case 'sh-dk': { const x = EDIT, k = x && kyCua(x.id); if (!k) return; const dk = x.dk, luiCo = macDinhTrong(x) && datCo(x.id, false); boKy(x.id); x.dk = 0; persist(); $('#sheet').close(); render(); toast('Đã gỡ · khoản định kỳ ' + thang(k.slice(0, 7)) + (dk === 2 ? ' trở lại bỏ qua' : ' trở lại chưa ghi') + (luiCo ? ' · Đang có ' + sgn(dangCo().co) : ''), 6000, 'Hoàn tác', () => { if (luiCo) luiCo(); const t = S.tx.find(o => o.id === x.id); if (t && (S.recDone[k] || 'skip') === 'skip') { S.recDone[k] = t.id; t.dk = dk; } persist(); render(); toast('Đã hoàn tác'); }); return; }
    case 'fm-cancel': return $('#form').close();
    case 'fm-save': { lamMoiForm(); if (FORM && FORM.mat) return toast(MAT_CHU, 6000); const sai = FORM && FORM.fields.map(x => x.type === 'amount' ? $(`#fm-body [data-f=${x.id}]`).value.trim() : '').find(x => x && !isFinite(num(x))); if (sai) { toast('Chưa đọc được “' + sai + '”. Gõ như 500k hoặc 1,5tr', 4000); return; } }
      if (FORM && FORM.save(formVals()) !== false) { $('#form').close(); persist(); render(); } return;
    case 'addcard': { const n = $$('#s-cards [data-ci]').length; $('#s-cards').insertAdjacentHTML('beforeend', oThe({ n: 'Thẻ mới ' + (n + 1) }, n)); xemDoi(); $('#s-cards [data-ci]:last-child [data-c=n]').select(); return; }
    case 's-save': if (luuCai()) document.activeElement.blur(); return;
    case 'copy': return saoChep(TONG, t, 'Đã sao chép');
    case 'b-exp': return backup();
    case 'b-copy': if (await saoChep(b64enc(JSON.stringify(banSao())), t, 'Đã sao chép mã sao lưu. Dán vào Ghi chú để cất.')) { S.ui.lastBackup = Date.now(); persist(); CU.add('hom'); } return;
    case 'b-imp': {
      const raw = $('#b-in').value.trim(); if (!raw) return toast('Dán mã trước');
      let o; try { o = JSON.parse(raw.startsWith('{') ? raw : b64dec(raw)); } catch (er) { return toast('Mã không đọc được'); }
      if (o && o.merge === true && Array.isArray(o.tx)) { // gói bổ sung: thêm khoản chưa có, gỡ khoản được chỉ định, thêm khoản nợ chưa có
        const rm = new Set((o.remove || []).map(String)), rmN = S.tx.filter(x => rm.has(String(x.id))).length;
        const have = new Set(S.tx.map(x => String(x.id))), add = o.tx.filter(x => x && x.id && x.date && x.vnd > 0 && !have.has(String(x.id)) && !rm.has(String(x.id)));
        const haveD = new Set(S.debts.map(x => String(x.id))), addD = (o.debts || []).filter(x => x && x.id && x.amt > 0 && !haveD.has(String(x.id)));
        const inn = add.filter(x => x.kind === 'in').reduce((s, x) => s + x.vnd, 0), out = add.filter(x => x.kind !== 'in').reduce((s, x) => s + x.vnd, 0);
        if (!add.length && !rmN && !addD.length) return toast('Dữ liệu này đã có trong app');
        const msg = [add.length ? 'thêm ' + add.length + ' giao dịch (vào ' + money(inn) + ', ra ' + money(out) + ')' : '', rmN ? 'gỡ ' + rmN + ' giao dịch không phải chi tiêu' : '', addD.length ? 'thêm ' + addD.length + ' khoản nợ' : ''].filter(Boolean).join('; ');
        if (await ask((o.label ? o.label + ': ' : '') + msg + '. Dữ liệu đã có sẽ không bị lặp.', 'Đồng ý')) {
          S.tx.forEach(x => { if (rm.has(String(x.id))) boKy(x.id); }); S.tx = S.tx.filter(x => !rm.has(String(x.id))); add.forEach(x => { if (!x.kind) x.kind = 'out'; S.tx.push(x); ganKy(x); });
          addD.forEach(x => { const d = Object.assign({ paid: 0, done: false, note: '', dir: 'owe_me' }, x); delete d.tm; if (tinhTien(d.date || '')) datTm(d, d.amt, d.paid); S.debts.push(d); });
          persist(); render(); $('#b-in').value = ''; toast('Đã cập nhật dữ liệu');
        }
        return;
      }
      if (o && o.cfg && !Array.isArray(o.tx)) { if (await loadConfig(o)) $('#b-in').value = ''; return; }
      if (!(o && o.cfg && Array.isArray(o.tx))) return toast('Mã không đúng định dạng');
      const moi = normalize(o); if (await ask('Trên máy đang có ' + demTx(S) + '. Bản sao lưu có ' + demTx(moi) + '. Khôi phục sẽ thay toàn bộ dữ liệu trên máy bằng bản sao lưu.', 'Khôi phục') && await thayBang(moi)) $('#b-in').value = '';
      return;
    }
    case 'b-truoc': { let o; try { o = normalize(JSON.parse(banCat())); } catch (er) { return toast('Bản này không đọc được'); } if (await ask('Trên máy đang có ' + demTx(S) + '. Bản trước khi khôi phục có ' + demTx(o) + '. Lấy lại bản đó?', 'Lấy lại')) await thayBang(o); return; }
  }
});
$('#b-file').addEventListener('change', async e => { const f = e.target.files[0]; if (!f) return; try { $('#b-in').value = (await f.text()).trim(); $('#b-imp').click(); } catch (er) { toast('Không đọc được file'); } e.target.value = ''; });
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role=button],[role=switch]')) { e.preventDefault(); e.target.click(); } });
for (const d of ['#sheet', '#form', '#bank']) $(d).addEventListener('click', e => { if (e.target === $(d)) $(d).close(); });
$('#bank').addEventListener('close', boChep);
$$('dialog').forEach(d => new MutationObserver(() => { if (d.open ? d.id === 'bank' : d.contains($('#toast'))) datToast(); }).observe(d, { attributes: true, attributeFilter: ['open'] })); // mở biểu mẫu thì thông báo cũ ở yên phía sau, để không hoàn tác đúng khoản đang sửa
$('#sheet').addEventListener('close', () => { PENDING = null; EDIT = null; MAT = false; $('#kindseg').hidden = false; });
$('#form').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) { e.preventDefault(); $('#fm-save').click(); } });
$('#qtext').addEventListener('input', quick);
$('#qtext').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); saveEvent(false); } });
// Ô tiền tự chấm phân nhóm khi đang gõ số trơn (10000000 → 10.000.000). Chấm của app chỉ để nhìn: gõ thêm bất cứ thứ gì
// không phải chữ số (k, tr, dấu lẻ) thì bỏ chấm đó đi, chuỗi đọc ra đúng như người dùng gõ. _cham = giá trị app đã chấm
const SO_TRON = /^(\d*|\d{1,3}(\.\d{3})+)$/;
document.addEventListener('beforeinput', e => { if (e.target.matches?.('[data-tien]')) e.target._truoc = e.target.value; }, true);
document.addEventListener('input', e => {
  const o = e.target; if (!o.matches?.('[data-tien]')) return;
  const truoc = o._truoc ?? '', v = o.value, cua = truoc !== '' && truoc === o._cham, them = e.data ?? e.dataTransfer?.getData('text') ?? '';
  const so = /^\d+$/.test(them) && SO_TRON.test(truoc), xoa = /^delete/.test(e.inputType) && (cua || truoc === o.defaultValue && SO_TRON.test(truoc));
  o._cham = undefined;
  let moi = v;
  if ((so || xoa) && /^[\d.]+$/.test(v)) moi = o._cham = v.replace(/\./g, '').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  else if (cua && !xoa) moi = v.startsWith(truoc) ? truoc.replace(/\./g, '') + v.slice(truoc.length) : v.replace(/\./g, '');
  if (moi === v) return;
  const soTruoc = v.slice(0, o.selectionStart ?? v.length).replace(/\./g, '').length; // giữ con trỏ sau đúng chữ số vừa gõ
  const cuoi = v.length - (o.selectionStart ?? v.length); // bỏ chấm thì con trỏ tính từ cuối chuỗi, vì chữ vừa gõ có thể chính là dấu chấm
  o.value = moi;
  let i = 0; for (let n = 0; i < moi.length && n < soTruoc; i++) if (moi[i] !== '.') n++;
  if (o._cham !== moi) i = Math.max(0, moi.length - cuoi);
  o.setSelectionRange?.(i, i);
}, true);
// Nút 000: bàn phím số của iPhone không thêm phím được. Ô số tiền lớn có nút cố định; ô trong biểu mẫu thì nút đi theo ô đang gõ
const NUT000 = document.createElement('button'); NUT000.type = 'button'; NUT000.className = 'k000'; NUT000.textContent = '000'; NUT000.setAttribute('aria-label', 'Thêm ba số 0');
let O_TIEN = null;
document.addEventListener('focusin', e => { const o = e.target; if (!o.matches?.('[data-tien]') || o.id === 'amt' || o.dataset.b) return; /* ô ngân sách hai ô một hàng: chèn nút sẽ đẩy ô đi ngay dưới ngón tay */ O_TIEN = o; o.before(NUT000); });
document.addEventListener('focusout', e => { if (e.target === O_TIEN) { NUT000.remove(); O_TIEN = null; } });
const them000 = o => {
  if (!o || !SO_TRON.test(o.value) || !/[1-9]/.test(o.value)) return;
  const moi = (o.value.replace(/\./g, '').replace(/^0+/, '') + '000').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  o.focus(); o._truoc = ''; o.value = moi; o.setSelectionRange(moi.length, moi.length);
  o.dispatchEvent(new Event('input', { bubbles: true })); o._cham = moi; // xem trước chạy lại; chấm này là của app
};
document.addEventListener('pointerdown', e => { if (e.target.closest?.('.k000')) e.preventDefault(); }); // giữ bàn phím không đóng
document.addEventListener('click', e => { const b = e.target.closest?.('.k000'); if (!b) return; e.preventDefault(); them000(b === NUT000 ? O_TIEN : $('#amt')); });
$('#amt').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); saveSheet(); } });
['#amt', '#card', '#rate', '#note'].forEach(s => $(s).addEventListener('input', previewTx));
$('#cur').addEventListener('change', () => { syncRate(); previewTx(); });
$('#taskf').addEventListener('submit', e => { e.preventDefault(); const v = $('#taskin').value.trim(); if (!v) return; addTask(v); $('#taskin').value = ''; $('#taskprev').textContent = 'Gõ kèm hạn nếu có: mai, thứ 6, 20/12…'; });
$('#taskin').addEventListener('input', () => { const v = $('#taskin').value.trim(), r = v ? C.parseQuick(v, NOW) : null; $('#taskprev').textContent = r && r.hasDate ? 'Hạn: ' + DOW[fromKey(r.date).getDay()] + ' ' + dm(r.date) + ' · ' + r.title : 'Gõ kèm hạn nếu có: mai, thứ 6, 20/12…'; });
let quickHintTimer = 0;
$('#quickin').addEventListener('input', () => { clearTimeout(quickHintTimer); quickHintTimer = setTimeout(quickHint, 120); });
$('#quickf').addEventListener('submit', e => { e.preventDefault(); clearTimeout(quickHintTimer); const v = $('#quickin').value.trim(); if (!v) { quickHint(); $('#quickin').blur(); return openSheet(null, TODAY); } $('#quickin').value = ''; quickHint(); $('#quickin').blur(); quickAdd(v); });
$('#v-cai').addEventListener('input', e => { if (e.target.id !== 's-them') xemDoi(); });
$('#s-them').addEventListener('change', e => { const id = e.target.value; $('#s-bud').insertAdjacentHTML('beforeend', oNganSach(id)); chonThem(); $(`#s-bud [data-b="${id}"][data-k=hi]`).focus(); });
addEventListener('beforeunload', e => { if (chuaLuu()) e.preventDefault(); });
if (window.visualViewport) for (const ev of ['resize', 'scroll']) visualViewport.addEventListener(ev, () => { $('#luu').style.setProperty('--kb', Math.max(0, innerHeight - visualViewport.height - visualViewport.offsetTop) + 'px'); });
document.addEventListener('focusin', e => { if (e.target.matches('.view input, .view textarea')) document.body.classList.add('typing'); });
// rời ô gõ thì thanh mục hiện lại và nút Lưu đổi chỗ: đợi nhấc tay xong mới đổi, để không chen vào đúng chỗ đang chạm
let nhan = false; const hetGo = () => { if (!nhan && !document.activeElement.matches('.view input, .view textarea')) document.body.classList.remove('typing'); };
document.addEventListener('mousedown', () => { nhan = true; }, true); document.addEventListener('mouseup', () => { nhan = false; setTimeout(hetGo, 30); }, true);
document.addEventListener('focusout', hetGo);
window.addEventListener('storage', e => { // cửa sổ khác vừa lưu: nạp lại, rồi làm mới mọi biểu mẫu đang mở
  if (e.key !== KEY || !e.newValue) return; const cu = S.cfg, the = $('#card').value;
  try { S = normalize(JSON.parse(e.newValue)); render(); } catch (er) { return; }
  fillSelects(); if (EDIT && !EDIT_EV && KIND === 'out') themChon('#card', the, the || 'Chưa rõ');
  lamMoiBang(); lamMoiForm(); if ($('#bank').open) rBank(); if (!giong(cu, S.cfg)) lamMoiCai();
});

if ('serviceWorker' in navigator) {
  const had = !!navigator.serviceWorker.controller;
  // có bản mới: tự tải lại một lần để dùng ngay, không phải đóng mở app; mỗi lần quay lại app thì kiểm tra cập nhật
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !reloaded && !$('#sheet').open && !$('#form').open && !$('#bank').open && !chuaLuu()) { reloaded = true; location.reload(); } });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => { document.addEventListener('visibilitychange', () => { if (!document.hidden && navigator.onLine) reg.update().catch(() => {}); }); }).catch(() => {});
}
$('#ver').textContent = 'Finance OS 03.1 · chạy offline · dữ liệu chỉ lưu trên máy này';

FinanceOS.mount();
fillSelects(); rBadge(); warn();
if (MOC && !SAVE_ERR) persist(); // giữ mốc bắt đầu theo dõi khoản định kỳ của dữ liệu từ bản cũ
if (GAN.length) toast('Khoản đã ghi tháng này được tính là khoản định kỳ: ' + GAN.join(', '), 7000);
go(S.ui.tab && S.ui.tab !== 'cai' && $('#v-' + S.ui.tab) ? S.ui.tab : 'hom');
checkSetup(); checkQuick(); checkBank(); checkGmail(); rGmail(); hoiGmail();
window.addEventListener('hashchange', () => { checkSetup(); checkQuick(); checkBank(); checkGmail(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) hoiGmail(); }); window.addEventListener('online', () => hoiGmail()); setInterval(() => { if (!document.hidden) hoiGmail(); }, 60000);
})();
