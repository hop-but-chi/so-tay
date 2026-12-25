// Đọc thông báo ngân hàng (thông báo app, SMS, email, chữ trong ảnh chụp) thành giao dịch chờ duyệt.
// Hàm thuần, không phụ thuộc giao diện; kiểm thử ở tests/bank.test.js. Không giữ lại số dư hay số tài khoản đầy đủ.
(function (g) {
  'use strict';
  const C = typeof module !== 'undefined' && module.exports ? require('./calc.js') : g.Calc;
  const pad = n => String(n).padStart(2, '0');
  // bỏ dấu, chữ thường, GIỮ NGUYÊN ĐỘ DÀI để cắt được đúng đoạn trên bản gốc
  const plain = s => Array.from(s).map(ch => { const b = ch === 'đ' || ch === 'Đ' ? 'd' : ch.normalize('NFD')[0].toLowerCase(); return b.length === ch.length ? b : ch; }).join('');
  const THANG = 'jan feb mar apr may jun jul aug sep oct nov dec'.split(' ');
  // ngày kiểu 22DEC26 (HSBC) và 2026-12-22 (Alipay) đổi về ngày/tháng/năm; tiền Alipay "¥12.50", "12.50元" là nhân dân tệ
  const chuan = s => { s = s.replace(/(?<![\w])(\d{1,2})[ -]?(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*[ -]?(\d{4}|\d{2})(?!\d)/gi, (m, d, t, y) => d + '/' + (THANG.indexOf(t.toLowerCase()) + 1) + '/' + y).replace(/(?<!\d)(20\d\d)-(\d{1,2})-(\d{1,2})(?!\d)/g, '$3/$2/$1');
    s = s.replace(/(\d)\.{2,}(\d)/g, '$1xxx$2'); // số thẻ 411111...1234
    return /alipay|支付宝/i.test(s) ? s.replace(/[¥￥]\s*(?=\d)/g, 'CNY ').replace(/(\d)\s*(?:元|RMB)/gi, '$1 CNY ') : s; };
  const tidy = s => chuan(String(s || '')).normalize('NFC').replace(/\[[^\]]*\]\([^)]*\)/g, ' ').replace(/[*|#_]+/g, ' ').replace(/[ \t\u00a0]+/g, ' ').replace(/\s*\n\s*/g, ' \n ').trim();
  const BANKS = [['VIB', /\bvib\b|myvib|^max\b/], ['VPBank', /vp ?bank|\bvpb/], ['UOB', /\buob\b/], ['BIDV', /\bbidv\b|^smartbanking\b/], ['HSBC', /\bhsbc\b/], ['Nam A Bank', /\bnam a bank\b|\bnamabank\b|^open banking\b/], ['Alipay', /alipay|支付宝/], ['Vietcombank', /vietcombank|\bvcb\b/], ['Techcombank', /techcombank|\btcb\b/], ['MB', /\bmb ?bank\b/], ['ACB', /\bacb\b/], ['TPBank', /tpbank/], ['Momo', /\bmomo\b/], ['ZaloPay', /zalopay/]];
  const CUR = 'vnd|vnđ|dong|₫|d|usd|eur|jpy|krw|cny|thb|sgd|twd|hkd|myr|aud|gbp';
  const curOf = c => { c = (c || '').toLowerCase(); return !c || /^(vn|d|đ|₫)/.test(c) ? 'VND' : c.toUpperCase(); };

  function value(tok, cur) { // "2,701,234" và "2.701.234" đều là 2701234; ngoại tệ "12.99" giữ số lẻ
    if (cur === 'VND') return Number(tok.replace(/[.,]\d{2}$/, '').replace(/[.,]/g, ''));
    const m = tok.match(/^(.*?)(?:[.,](\d{1,2}))?$/); return Number(m[1].replace(/[.,]/g, '') + (m[2] ? '.' + m[2] : ''));
  }
  // số dư, hạn mức, phí không phải số tiền giao dịch
  const LABEL_SKIP = /(?:so du(?: cuoi| kha dung| hien tai)?|\bsd(?:c|kd)?|du cuoi|available(?: limit| balance)?|balance|han muc(?: con lai| kha dung)?|\bhm(?:kd|cl)?|phi(?: gd| giao dich)?|fee(?: amount)?|so tien phi)\s*(?:\/[^:0-9]{0,30})?[:=]?\s*$/;
  const LABEL_AMT = /(?:\bgd|giao dich|gia tri|so tien[^:0-9]{0,24}|amount|ps|phat sinh|付款|支付|支出|消费|收款|到账|退款|chi tieu|thanh toan|chuyen khoan|chuyen|nhan|transaction of|transfer of)\s*(?:\/[^:0-9]{0,30})?[:=]?\s*$/;
  function amounts(s, p) {
    const out = [], re = new RegExp('([+\\-−–])?\\s?(?:(' + CUR + ')\\s?)?(\\d{1,3}(?:[.,]\\d{3})+(?:[.,]\\d{2})?|\\d+(?:[.,]\\d{1,2})?)\\s?(' + CUR + ')?(?![\\w/:]|[.,]\\d)', 'g');
    let m;
    while ((m = re.exec(p))) {
      const at = m.index, sign = m[1] ? (m[1] === '+' ? 1 : -1) : 0, cur = m[4] || m[2];
      const prev = /\s/.test(m[0][0]) ? ' ' : p[at - 1] || ' ';
      if (/[\w/:.,]/.test(prev) || !cur && !(sign && /[.,]\d{3}/.test(m[3]))) continue; // không đơn vị thì phải có dấu +/− và dấu ngăn nghìn
      if (sign && !/[.,]\d{3}/.test(m[3]) && /\d$/.test(p.slice(0, at)) && !/\s/.test(m[0][0])) continue;                             // "14-12" là ngày
      const cu = curOf(cur), v = value(m[3], cu); if (!(v > 0) || cu === 'VND' && v < 100) continue;
      const before = p.slice(Math.max(0, at - 44), at), after = p.slice(re.lastIndex, re.lastIndex + 40);
      if (LABEL_SKIP.test(before) || /^\s*(?:han muc con lai|available limit|so du kha dung)(?!\s*[:=])/.test(after)) continue;
      out.push({ v, cur: cu, sign, at, label: LABEL_AMT.test(before) });
    }
    return out;
  }
  function when(p, now) {
    let date = '', time = '', m;
    for (const re of [/(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4}|\d{2})(?!\d)/g, /(?<![\d.,])(\d{1,2})\/(\d{1,2})(?![\d\/.,])/g]) {
      while (!date && (m = re.exec(p))) {
        let y = m[3] ? +m[3] : now.getFullYear(); if (y < 100) y += 2000;
        let d = new Date(y, +m[2] - 1, +m[1]);
        if (+m[1] < 1 || +m[2] < 1 || d.getMonth() !== +m[2] - 1 || d.getDate() !== +m[1]) continue;
        if (!m[3] && d - now > 864e5) d = new Date(y - 1, +m[2] - 1, +m[1]);
        const age = (now - d) / 864e5; if (age < -1.5 || age > 400) continue;
        date = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
        const near = p.slice(Math.max(0, m.index - 20), re.lastIndex + 14).match(/(?<!\d)([01]?\d|2[0-3])[:h]([0-5]\d)(?!\d{2})/);
        if (near) time = pad(near[1]) + ':' + near[2];
      }
      if (date) break;
    }
    if (!time && (m = p.match(/(?<![\d:])([01]?\d|2[0-3]):([0-5]\d)(?::[0-5]\d)?(?!\d)/))) time = pad(m[1]) + ':' + m[2];
    return { date, time };
  }
  const cutEnd = t => t.replace(/\s*(?:[.;,|]|\n).*$/s, m => /^\s*[.,]\s*\S/.test(m) && !/^\s*[.,]\s*(?:so du|sd|neu|vui|de |ma |lien|if |please)/.test(plain(m)) ? m.split('\n')[0] : '').trim();
  function grab(s, p, re) { const m = re.exec(p); if (!m) return ''; const at = m.index + m[0].length, end = p.slice(at).search(/\s(?:de biet|de duoc|neu quy|vui long|ma giao dich|ma gd|ma\/|so du|sd[:c]|sdc|vao luc|vao ngay|trang thai|thoi gian|cam on|if you|please|approval|details of|noi dung|tran trong|luc \d|ngay \d)|\s\n|$/); return s.slice(at, at + (end < 0 ? 200 : end)); }
  function noteOf(s, p) {
    let t = grab(s, p, /(?:^|[\s.;,|])(?:tai(?!\s?khoan)|at)\s*(?:\/\s*at)?\s*:?\s+(?=\S)/) || '';
    t = t.replace(/^\s*at\s*[:|]?\s+(?=\S)/i, '');
    if (!/[a-z]{2}/i.test(plain(t)) || /^\W*[\d.,]+\s*(?:vnd|vnđ|đ|d)?\W*$/i.test(t) || BANKS.some(([, r]) => { const m = r.exec(plain(t)); return m && m.index === 0; }) && /[:\-+]?\s*\d/.test(t)) t = ''; // "TK … tại BIDV -500,000VND" không phải nơi chi
    const nd = grab(s, p, /(?:^|[\s.;,|])(?:nd|noi dung(?: chuyen tien| giao dich| gd| ck)?|ndck|description|memo|content)\s*(?:\/\s*[a-z ]{0,24})?\s*[:\-]\s*(?=\S)/);
    t = (t || nd).replace(/\s+/g, ' ').replace(/^[\s:.\-/]+|[\s:.\-/]+$/g, '');
    return cutEnd(t).slice(0, 80);
  }

  // Chữ do người khác tự đặt (nội dung chuyển tiền, tên nơi bán, tên người) không được quyết định đây là loại tin gì:
  // "ATM COFFEE" không phải rút tiền, "cho bạn vay tiền" không phải quảng cáo. Che lại bằng dấu ~, giữ nguyên độ dài.
  // dong: che giá trị của các dòng có nhãn (thư). nd: che nội dung chuyển tiền giữa câu. het: che thêm nơi bán giữa câu, chỗ này ranh giới không chắc.
  const DONG = /(?:^|\n )(?:beneficiary name|beneficiary bank name|remitter.?s name|details of payment|bill code\/customer code|dien giai|nha cung cap|noi dung[a-z ]*\/?[a-z ]*:|(tai(?! ?khoan)|at)(?:\/ ?at)?\s*:?)\s+(?=[^\s:])/g;
  const NOI = /(?:^|[\s.;,|])(?:tai(?!\s?khoan)|at)\s*(?:\/\s*at)?\s*:?\s+(?=\S)/g, ND = /(?:^|[\s.;,|])(?:nd|noi dung(?: chuyen tien| giao dich| gd| ck)?|ndck|description|memo|content)\s*(?:\/\s*[a-z ]{0,24})?\s*[:\-]\s*(?=\S)/g;
  const HET = /\s(?:de biet|de duoc|neu quy|vui long|ma giao dich|ma gd|ma\/|so du|sd[:c]|sdc|vao luc|vao ngay|trang thai|thoi gian|cam on|if you|please|approval|details of|noi dung|so tien|tran trong|luc \d|ngay \d)|\s\n|$/;
  function che(p, thu) {
    const phu = (x, a, b) => x.slice(0, a) + x.slice(a, b).replace(/[^\n]/g, '~') + x.slice(b), chu = { noi: '', nd: '' }; let dong = p;
    if (thu) for (const m of p.matchAll(DONG)) { const a = m.index + m[0].length, k = p.indexOf('\n', a), e = k < 0 ? p.length : k; dong = phu(dong, a, e); if (m[1]) chu.noi += ' ; ' + p.slice(a, e); }
    const giua = (x, re, k) => { for (const m of p.matchAll(re)) { const a = m.index + m[0].length, e = p.slice(a).search(HET), b = e < 0 ? p.length : a + e; chu[k] += ' ; ' + p.slice(a, b); x = phu(x, a, b); } return x; };
    const nd = giua(dong, ND, 'nd'); return { p, dong, nd, het: giua(nd, NOI, 'noi'), chu };
  }
  // Nội dung do chính ngân hàng ghi khi trả thẻ, rút tiền, nạp ví: phải đủ cụm, "tra no the anh" không tính
  const NH = '(?:vib|vp ?bank|uob|bidv|hsbc|vcb|vietcombank|tcb|techcombank|acb|mb|tpbank|sacombank|msb|ocb|shb|agribank|vietinbank|namabank|nam a)';
  const TU_MINH = new RegExp('\\b(?:thanh toan|tra no|tra|nop tien)(?: cho)? (?:du no |sao ke )?the tin dung\\b|\\bthanh toan (?:du no|sao ke)\\b|\\b(?:thanh toan|tra no) (?:du no |sao ke )?the (?:' + NH + '\\b|[\\dx*]{4,})|\\brut tien(?: mat)?(?: tai| tu)?(?: may)? atm\\b|(?:^|;)\\s*rut tien(?: mat)?\\s*(?:$|;)|\\b(?:atm|cash) withdrawal\\b|\\bnap (?:tien )?(?:vao )?vi (?:momo|zalo ?pay|shopee ?pay|vnpay|viettel|dien tu)|(?:^|;)\\s*nap (?:tien )?(?:vao )?vi\\s*(?:$|;)');
  const MAY_ATM = new RegExp('(?:^|;)\\s*(?:may )?atm(?:\\s*(?:$|;|\\d)|[\\s_-]+(?:' + NH + '\\b|[a-z]{0,8}\\d|so \\d))'); // "ATM 00123 VCB", "ATM BIDV Q7"; "ATM COFFEE" thì không
  // Ngân hàng nhận trong biên lai tự chuyển, để biết khoản "tiền vào" nào là của lần chuyển này
  const NOI_NHAN = [['Nam A Bank', /\bnam a\b/], ['VIB', /\bvib\b|quoc te/], ['VPBank', /vp ?bank|thinh vuong/], ['BIDV', /bidv|dau tu va phat trien/], ['UOB', /\buob\b|united overseas/], ['HSBC', /hsbc/], ['Vietcombank', /vietcombank|ngoai thuong/], ['Techcombank', /techcombank|ky thuong/], ['MB', /quan doi|\bmb\b/], ['ACB', /\bacb\b|a chau/], ['TPBank', /tpbank|tien phong/]];

  // Màn hình "Giao dịch thành công" (chữ trích từ ảnh chụp) và thông báo số dư của Vietcombank (…Ref MBVCB.<mã>.<nội dung>.CT tu … toi … <tên>)
  const NHAN = /^(?:tai khoan (?:nhan|nguon|thu huong)|(?:ten )?nguoi (?:nhan|thu huong|huong)|ten nguoi thu huong|ngan hang (?:nhan|thu huong)|noi dung(?: chuyen (?:tien|khoan))?|loi nhan|ma tham chieu|ma giao dich|so tham chieu|phi(?: chuyen tien| giao dich)?|hinh thuc(?: chuyen(?: tien)?)?|loai giao dich|luu mau chuyen tien|thuc hien giao dich moi|thoi gian|ngay giao dich)\s*:?$/;
  function manHinh(s, p, bank) {
    if (/bien lai (?:chuyen tien|thanh toan)|payment receipt/.test(p)) { // email "Biên lai …" của Vietcombank
      const lay = re => { const m = re.exec(p); return m ? s.slice(m.index + m[0].length - m[1].length, m.index + m[0].length).trim() : ''; };
      const ten = lay(/beneficiary name\s+([^\n]+)/), gui = lay(/remitter.?s name\s+([^\n]+)/), ma = lay(/order number\s+(\d{6,})/), o = { type: 'out', bank: 'Vietcombank' };
      if (ma) o.ref = ma; if (ten) o.note = (/[a-z]/.test(ten) ? ten : cap2(plain(ten).replace(/_/g, ' '))).slice(0, 80);
      const t = plain(ten).replace(/\s+/g, ' '), g = plain(gui).replace(/\s+/g, ' ');
      if (t && g && (t === g || t.endsWith(g) && /^[a-z0-9]{2,8} ?[-_.:/] ?$/.test(t.slice(0, -g.length)) && !/^(?:cty|ctcp|tnhh|hkd|chkd|shop)/.test(t))) { // kể cả “CTIN-NGUYEN VAN A”; “LE NGUYEN VAN A” là người khác
        const nh = plain(lay(/beneficiary bank name\s+([^\n]+)/)), toi = (NOI_NHAN.find(x => x[1].test(nh)) || [])[0]; Object.assign(o, { type: 'transfer', why: 'Chuyển giữa tài khoản của mình' }, toi ? { toi } : {}); return o; }
      if (/bien lai chuyen tien/.test(p) && !/\b(?:cty|cong ty|ho kinh doanh|hkd|cua hang|shop|store|foods?|coffee|tnhh)\b/.test(plain(ten))) o.p2p = true; else o.cty = true;
      if (TU_MINH.test(plain(lay(/details of payment\s+([^\n]+)/)))) o.xem = 'Nội dung ghi trả thẻ hoặc nạp ví: của mình thì chọn Không tính';
      o.ck = true; return o;
    }
    const vcb = p.match(/\bref:?\s*mbvcb\.(\d{6,})\.([^\n]*)/);
    if (vcb) {
      const o = { ref: vcb[1] }, at = vcb.index + vcb[0].length - vcb[2].length, rest = s.slice(at, at + vcb[2].length), q = plain(rest);
      const t = q.match(/\btoi\s+[a-z0-9]+\s+([a-z][a-z &.\-]+?)(?=\s+tai\b|\s*$)/), nd = rest.split('.').map(x => x.trim()).find(x => x && !/^ct (?:tu|den)\b/.test(plain(x)) && !/^(?=.*\d)[a-z0-9]{10,}$/i.test(x));
      const n = t ? cap2(plain(rest.slice(t.index + t[0].length - t[1].length, t.index + t[0].length))) : nd; if (n) o.note = n.slice(0, 80); if (t) o.p2p = true; return o;
    }
    if (!/(?:giao dich|chuyen (?:tien|khoan)|thanh toan) thanh cong/.test(p) || !/tai khoan nhan|nguoi nhan|nguoi thu huong|nguoi huong/.test(p)) return null;
    const L = s.split('\n').map(x => x.trim()).filter(Boolean), nhan = L.map(x => NHAN.test(plain(x)));
    const sau = re => { const i = L.findIndex(x => re.test(plain(x))); const o = []; if (i >= 0) for (let j = i + 1; j < L.length && !nhan[j]; j++) o.push(L[j]); return o; };
    const o = { man: true, type: 'out' };
    let ten = sau(/^(?:ten )?nguoi (?:nhan|thu huong|huong)|^ten nguoi thu huong/); const hoa = x => /^[\p{Lu}][\p{Lu} &.\-]*$/u.test(x), chu = x => hoa(x) && x.includes(' ') && x.length >= 6;
    const cot = !ten.length || !chu(ten[0]);
    if (cot) { const i = L.findIndex((x, j) => !nhan[j] && chu(x)); ten = i < 0 ? [] : L.slice(i); } // ảnh đọc theo cột: hết các nhãn rồi mới tới giá trị
    const giu = []; for (const x of ten) { if (!hoa(x) || giu.length && (/^(?:MB|VIB|VCB|ACB|BIDV|TPBANK|UOB)$/.test(x) || giu.join(' ').length > 45)) break; giu.push(x); }
    if (giu.length) o.note = cap2(plain(giu.join(' '))).slice(0, 80);
    // mã giao dịch: ngay sau nhãn; ảnh đọc theo cột thì lấy dãy số dài cuối cùng (dãy đầu có thể là số tài khoản nhận)
    const mg = sau(/^ma giao dich\s*:?$/), gd = !cot && mg.length ? plain(mg[0]).replace(/\s/g, '') : (p.match(/(?<![\w.,])\d{10,13}(?![\w.,])/g) || []).pop(); if (gd && /\d/.test(gd)) o.ref = gd.toUpperCase();
    return o;
  }

  // Một thông báo → { type: 'out'|'in'|'transfer'|'skip'|'unsure', amt, cur, date, time, note, bank, tail, ref, why }
  // thu: { t, f } khi là một thư từ cầu nối Gmail: nơi gửi và tiêu đề đã lọc sẵn là thư giao dịch, nên không được lặng lẽ bỏ qua
  const NOI_GUI = [[/vietcombank/, 'Vietcombank'], [/vib\.com/, 'VIB'], [/uobgroup/, 'UOB'], [/bidv/, 'BIDV'], [/namabank/, 'Nam A Bank'], [/vpb/, 'VPBank']];
  function readOne(text, now, thu) {
    const s = tidy(text).replace(/\n\s*(?:\| )?C[ảá]m ơn Quý khách đã sử dụng dịch vụ của Vietcombank[\s\S]*?(?=\n\s*\d{1,2}\/\d{1,2}\/\d{4} \d{2}:\d{2}\s*$|$)/i, ''), // chữ cuối thư, giữ lại dòng giờ nhận
      p = plain(s), M = che(p, thu), { dong, chu } = M, bank = thu && (NOI_GUI.find(x => x[0].test(thu.f)) || [])[1] || BANKS.map(([n, r]) => [n, p.search(r)]).filter(x => x[1] >= 0).sort((a, b) => a[1] - b[1]).map(x => x[0])[0] || ''; // ngân hàng nêu đầu tiên là nơi báo tin, ngân hàng nhận nằm phía sau
    // Đọc hai lần: thấy tên nơi bán và che tên nơi bán. Khớp nhau thì chắc; lệch nhau là chữ có hai nghĩa thì để bạn xem, trừ tin thất bại hay quảng cáo
    const r1 = doc(thu ? dong : M.nd), r2 = doc(M.het); if (r1.type === r2.type || !thu && r1.type === 'skip') return r1; if (!thu && r2.type === 'skip') return r2; // thư ngân hàng thì không bao giờ lặng lẽ bỏ
    const r = r1.type === 'skip' ? r2 : r1; return Object.assign(r, { xem: r.xem || 'Tin này có thể hiểu theo hai cách: chọn đúng nhóm rồi ghi' });
    function doc(q) {
    const skip = why => ({ type: 'skip', why, bank, note: s.replace(/\s+/g, ' ').slice(0, 60) });
    if (!p) return skip('Trống');
    if (/(?:\botp\b|ma xac (?:thuc|nhan)|verification code|smart ?otp)[^.\n]{0,24}?(?:la|is|:)\s*\d{4,8}\b/.test(q)) return skip('Mã xác thực, không phải giao dịch');
    if (/khong thanh cong|that bai|bi tu choi|tu choi giao dich|declined|unsuccessful|\bfailed\b|khong thuc hien duoc/.test(q)) return skip('Giao dịch không thành công');
    const l0 = amounts(s, thu ? dong : M.nd), list = l0.length ? l0 : amounts(s, p), signed = list.filter(a => a.sign);
    const a = signed[0] || list.find(x => x.label) || list[0];
    if (!a) return skip('Không thấy số tiền');
    if (!thu && !signed.length && /sao ke|du no toi thieu|den han|han thanh toan|minimum payment|payment due/.test(q) && !/da thanh toan|thanh cong|da nhan/.test(q)) return skip('Nhắc sao kê, không phải giao dịch');
    if (!thu && !signed.length && /\[qc\]|khuyen mai|uu dai|hoan (?:tien )?den|giam den|toi da|nhan ngay|tra gop 0|chi tu|mo the|vay (?:tien|nhanh|ngay|den)/.test(q) && !/da thuc hien|thanh cong|\bgd\b|vua (?:giao dich|chi tieu)|was used|bien dong/.test(q)) return skip('Quảng cáo');
    const w = when(thu ? dong : p, now), note = noteOf(s, p);
    // BIDV ghi giờ nước ngoài cho giao dịch với cửa hàng nước ngoài: lệch giờ nhận thư quá 3 tiếng thì lấy giờ nhận thư (dòng cuối, cầu nối Gmail thêm vào)
    const nhan = bank === 'BIDV' && p.match(/\n (\d{2})\/(\d{2})\/(\d{4}) (\d{2}:\d{2})$/);
    if (nhan && w.date && w.time) { const iso = nhan[3] + '-' + nhan[2] + '-' + nhan[1]; if (Math.abs(new Date(iso + 'T' + nhan[4]) - new Date(w.date + 'T' + w.time)) > 3 * 36e5) { w.date = iso; w.time = nhan[4]; } }
    const tail = (q.match(/(?:so the|the|tk|tai khoan|stk|so cuoi|ket thuc|card|account|ending(?: in)?)[^0-9\n]{0,28}((?:[\dx]{2,}[ x]*)?\d{3,4})(?!\d)/) || [])[1];
    const refM = q.match(/(?:ma giao dich|transaction code|ma gd|ma tham chieu|ref(?:erence)?|so gd|approval code|trace|\bft\d)\s*(?:\/\s*[a-z ]+)?[:.# ]*\s*([a-z0-9]*\d[a-z0-9]{4,}(?:\/[a-z0-9]{6,})?)/) || q.match(/((?=[a-z0-9]*\d)[a-z0-9]{6,})\s+ma giao dich/);
    const r = { type: 'unsure', amt: a.v, cur: a.cur, date: w.date, time: w.time, note, bank, tail: tail ? tail.replace(/\D/g, '').slice(-4) : '', ref: refM ? refM[1].split('/').pop().toUpperCase().slice(-24) : '' };
    const m = manHinh(s, p, bank); if (m) Object.assign(r, m);
    if (!r.note) { const n = p.match(/\n (?:\| )?dich vu ([a-z][^\n|]{2,60})/); if (n) r.note = s.slice(n.index + n[0].length - n[1].length, n.index + n[0].length).trim(); } // MyVIB: “Dịch vụ | Đặt vé máy bay”
    // tên người chuyển = người nhận: chuyển giữa các tài khoản của mình
    const me = (p.match(/(?:kinh gui[^:\n]{0,24}:?|dear[^:\n]{0,12}:?|chu the[^:\n]{0,24}:)\s*(?:quy khach\s*)?\n?\s*([a-z]+(?: [a-z]+){1,5}?)(?=\s*(?:\n|,|dear|ngan hang|giao dich|$))/) || [])[1];
    const to = (p.match(/(?:ten nguoi huong|nguoi nhan|beneficiary name|ten nguoi nhan)\s*:?\s*([a-z]+(?: [a-z]+){1,5}?)(?=\s*(?:\n|beneficiary|loai|so tien|stk|tk|noi dung|$))/) || [])[1];
    if (r.type === 'transfer') return r;
    const credit = /the tin dung|credit card/.test(q), atm = !r.ck && MAY_ATM.test(chu.noi), tm = !thu && !r.ck && TU_MINH.test(chu.nd), u = q + (tm ? chu.nd : '') + (atm ? ' rut tien' : '');
    if (/thanh toan (?:cho )?(?:the tin dung|du no|sao ke)|thanh toan the\b|tra no the|nhan khoan thanh toan the|payment received|rut tien|\batm\b|nap (?:tien )?vi|nap tien vao vi|cash withdrawal/.test(q) && !r.ck || tm || atm || credit && a.sign > 0 && !/hoan tien|refund|reversal|hoan tra/.test(q) || me && to && me === to)
      return Object.assign(r, { type: 'transfer', why: /rut tien|\batm\b|(?:cash|atm) with/.test(u) ? 'Rút tiền mặt' : /nap (?:tien )?/.test(u) ? 'Nạp ví' : credit || /the\b/.test(u) ? 'Trả nợ thẻ' : 'Chuyển giữa tài khoản của mình', note: note || '' });
    // số tiền không có dấu +/−: xem chữ đứng ngay trước nó ("đã chuyển 500.000", "TK … giảm 500.000")
    const pre = q.slice(Math.max(0, a.at - 40), a.at).trimEnd(), acc = /tai khoan|\btk\b|so du/.test(q);
    if (a.sign) r.type = a.sign > 0 ? 'in' : 'out';
    else if (r.man || r.type === 'out') r.type = 'out';
    else if (/huy (?:bo )?giao dich|dao giao dich|reversal/.test(q)) r.why = 'Giao dịch bị hủy hoặc hoàn lại';
    else if (/收款|到账|退款|收到/.test(p)) r.type = 'in';
    else if (/支出|付款|支付成功|消费|扣款/.test(p)) r.type = 'out';
    else if (/\b(?:da|vua) chuyen(?: di| thanh cong)?(?: so tien)?:?$/.test(pre) || acc && /\b(?:giam|bi tru|da tru|vua tru)(?: so tien)?:?$/.test(pre)) r.type = 'out';
    else if (/\b(?:da|vua) nhan(?: duoc)?(?: so tien)?:?$/.test(pre) || acc && /\b(?:tang|duoc cong|da cong|vua cong)(?: so tien)?:?$/.test(pre)) r.type = 'in';
    else if (/hoan tien|hoan tra|refund|ghi co|da nhan|nhan duoc|nhan tien|vua nhan|cong tien|credited|received|bao co/.test(q) && !/tai khoan ghi co/.test(q)) r.type = 'in';
    else if (/thanh toan|chi tieu|da thuc hien giao dich|da giao dich|chuyen (?:tien|khoan)|ghi no|tru tien|trich no|was used|debit|spent|purchase|mua hang|bao no|giao dich the|gia tri/.test(q)) r.type = 'out';
    if (!r.note && to) r.note = cap2(to);
    if (!r.note && r.type === 'out') { const n = s.match(/(?:đến|tới|cho)\s+(\p{Lu}{2,}(?: \p{Lu}+){1,5})(?!\p{L})/u); if (n) r.note = cap2(plain(n[1].trim())); } // "chuyển 500.000 VND đến NGUYEN VAN A"
    r.refund = r.type === 'in' && /hoan tien|refund|reversal|hoan tra/.test(q) || undefined;
    r.p2p = r.type === 'out' && /chuyen (?:tien|khoan)|(?:da|vua) chuyen|transfer|nguoi huong|nguoi nhan/.test(q) && !/hang hoa|dich vu\b/.test(q) || r.type === 'out' && r.p2p || undefined;
    if (r.cty) { delete r.p2p; delete r.cty; }
    if (r.type === 'unsure' && !r.why) r.why = 'Không rõ tiền vào hay ra';
    for (const k in r) if (r[k] === undefined) delete r[k];
    return r;
    }
  }
  const cap2 = t => t.replace(/(^| )([a-z])/g, (m, a, b) => a + b.toUpperCase());

  // Nhiều thông báo trong một lần dán: Phím tắt ngăn bằng dòng ---; hoặc mỗi dòng là một thông báo đủ
  function split(text) {
    if (Array.isArray(text)) return text.filter(Boolean); // từ Gmail: mỗi phần tử một thư
    const t = String(text || '').replace(/\r/g, ''); if (/\n\s*-{3,}\s*(?:\n|$)|^\s*-{3,}\s*\n/.test(t)) return t.split(/(?:^|\n)\s*-{3,}\s*(?=\n|$)/).map(x => x.trim()).filter(Boolean);
    const lines = t.split('\n').map(x => x.trim()).filter(Boolean);
    const full = l => { const p = plain(tidy(l)); return amounts(l, p).length > 0 && (/\d{1,2}[\/\-]\d{1,2}|\d{1,2}:\d{2}/.test(p)) && /\bgd\b|giao dich|\btk\b|thanh toan|the\b|chuyen/.test(p); };
    return lines.length > 1 && lines.filter(full).length > 1 && lines.every(full) ? lines : [t.trim()].filter(Boolean);
  }
  const mins = t => t ? +t.slice(0, 2) * 60 + +t.slice(3) : null;
  const sig = r => [r.type === 'transfer' ? 't' : r.type, r.amt, r.cur, r.date, r.time, r.bank, r.tail, C.fold(r.note)].join('|');
  const cungMa = (a, b) => a.ref === b.ref || a.ref.endsWith(b.ref) || b.ref.endsWith(a.ref), cungTen = (a, b) => !a.note || !b.note || C.fold(a.note) === C.fold(b.note);
  // Cùng một giao dịch? gm: mã thư Gmail, gf: nơi gửi. Ngân hàng gửi mỗi giao dịch một thư, nên hai thư khác nhau là hai giao dịch, trừ khi cùng mã tham chiếu.
  // Một bên là thư, bên kia là tin app hay bản dán: cùng ngân hàng, cùng chiều, cùng số tiền, cùng đúng phút là một, dù ghi nơi chi khác nhau.
  function same(a, b) {
    if (a.gm && a.gm === b.gm) return true;
    if (a.amt !== b.amt || a.cur !== b.cur) return false; if (a.ref && b.ref) return cungMa(a, b); if (a.gm && b.gm) return false;
    if (a.time && sig(a) === sig(b)) return true;
    if (a.date !== b.date || a.type !== b.type || !a.bank || a.bank !== b.bank || a.tail && b.tail && a.tail !== b.tail) return false;
    const motThu = !a.gm !== !b.gm; return a.time && b.time ? a.time === b.time && (motThu || cungTen(a, b)) : motThu;
  }
  // có thể trùng (thông báo app và email của cùng một lần quẹt): cùng tiền, cùng ngày, lệch giờ ít hoặc thiếu giờ
  const close = (a, b) => a.gm && b.gm && a.gf === b.gf ? sig(a) === sig(b) && !(a.ref && b.ref) : a.amt === b.amt && a.cur === b.cur && a.date === b.date && a.type === b.type && !(a.ref && b.ref && a.ref !== b.ref && a.bank === b.bank && !a.man === !b.man) && !(a.tail && b.tail && a.tail !== b.tail) && (mins(a.time) === null || mins(b.time) === null || Math.abs(mins(a.time) - mins(b.time)) <= 5);

  // Đọc cả gói và so với những gì đã biết. known: giao dịch ngân hàng đã nhận trước đây; txs: các khoản trong app
  // thẻ/nguồn tiền: tên thẻ trong app có nhiều chữ xuất hiện trong thông báo nhất; hòa nhau thì để trống
  function cardFor(p, bank, names) {
    let best = '', top = 0, tie = false; const b = plain(bank);
    for (const n of names || []) {
      const w = plain(n).split(/[^a-z0-9]+/).filter(x => x.length > 2 && !/^(the|tien|mat|chuyen|khoan|tai|credit|debit)$/.test(x)); if (b && !plain(n).includes(b)) continue;
      const k = w.filter(x => new RegExp('(^|[^a-z0-9])' + x + '($|[^a-z0-9])').test(p)).length;
      if (k > top) { best = n; top = k; tie = false; } else if (k === top && k) tie = true;
    }
    return tie ? '' : best;
  }
  const ngayGio = d => ({ date: d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()), time: pad(d.getHours()) + ':' + pad(d.getMinutes()) });
  // Một thư từ cầu nối Gmail { id, t, s, x, f, xt }. Giờ trong thư là giờ Việt Nam, đổi về giờ của máy để khớp với sổ khi ở nước ngoài
  function docThu(m, now) {
    const f = String(m.f || ''), r = readOne(String(m.s || '') + '\n' + String(m.x || '').slice(0, 2000), now, { f }); if (r.type === 'skip') { r.t = m.t; r.id = m.id; r.s = String(m.s || '').slice(0, 80); return r; }
    const v = new Date(m.t + 7 * 36e5).toISOString(), n = { date: v.slice(0, 10), time: v.slice(11, 16) }, luc = () => new Date(r.date + 'T' + r.time + ':00+07:00').getTime();
    if (!r.date) Object.assign(r, { date: n.date, time: r.time || '' });
    if (r.time && (luc() > m.t + 6e5 || r.bank === 'BIDV' && m.t - luc() > 3 * 36e5)) Object.assign(r, n); // mua sau lúc gửi thư là không thể; BIDV ghi giờ nước ngoài
    if (!r.time && r.date === n.date) { r.time = n.time; r.gn = true; } // gn: giờ nhận thư, vì ngân hàng không ghi giờ mua (UOB)
    if (r.time) Object.assign(r, ngayGio(new Date(luc())));
    r.gm = m.id; r.gf = f; if (m.xt === 0) r.xem = 'Chưa xác minh được thư này là của ngân hàng: kiểm tra trước khi ghi';
    return r;
  }
  const XEM_TU_CHUYEN = 'Trùng với lần bạn tự chuyển tiền: đúng là tiền của mình thì chọn Không tính';
  function readAll(text, now, known, txs, cards) {
    const today = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
    const res = { items: [], skipped: [], dup: 0 }, seen = (known || []).slice();
    for (const part of split(text)) {
      const r = part && part.id ? docThu(part, now) : readOne(part, now); const chu = part && part.id ? part.s + '\n' + part.x : part;
      if (r.type === 'skip') { res.skipped.push(r); continue; }
      if (!r.date) { r.date = today; r.noDate = true; }
      const cd = cardFor(plain(tidy(chu)), r.bank, cards); if (cd) r.card = cd;
      const cu = seen.filter(k => same(k, r)), k = cu.find(k => k.gm && k.gm === r.gm) || cu.find(k => k.note && r.note && C.fold(k.note) === C.fold(r.note)) || cu[0];
      if (k && r.gm && !k.gm) { k.gm = r.gm; k.gf = r.gf; } // bản dán này đã có thư của nó: thư khác cùng phút, cùng tiền là giao dịch khác
      if (k || seen.some(k => !r.time && k.maybe && k.id && sig(k) === sig(r))) { res.dup++; continue; } // không có giờ: mỗi nội dung chỉ hỏi một lần khi còn đang chờ
      // bản app cũ từng nhận tin này mà chưa hiểu là tiền ra hay vào: đang chờ thì thay bằng bản đọc đúng, đã xử lý rồi thì bỏ qua
      const u = r.type !== 'unsure' && r.time && seen.find(k => k.type === 'unsure' && ['amt', 'cur', 'date', 'time', 'bank'].every(f => k[f] === r[f])); if (u && !u.id) { res.dup++; continue; } if (u) r.thay = u.id;
      if (seen.some(k => close(k, r))) r.maybe = true;
      if (r.type === 'out' || r.type === 'in') { // đã tự ghi tay: cùng chiều, cùng số tiền, lệch tối đa 1 ngày, chưa gắn với giao dịch ngân hàng nào
        const used = new Set(res.items.map(x => x.link).filter(Boolean));
        const t = (txs || []).filter(t => !t.bk && !used.has(t.id) && (t.kind || 'out') === r.type && t.vnd === r.amt && r.cur === 'VND').map(t => ({ t, d: Math.abs(C.daysBetween(new Date(t.date + 'T00:00'), new Date(r.date + 'T00:00'))) })).filter(x => x.d <= 1).sort((a, b) => a.d - b.d)[0];
        if (t) r.link = t.t.id;
      }
      seen.push(r); res.items.push(r);
    }
    // tiền vào mà không rõ ai gửi, trùng số tiền với một lần tự chuyển sang ngân hàng khác trong vòng 15 phút: là tiền của mình, không phải thu nhập
    for (const r of res.items) { const co = r.type === 'in' && !r.cap ? n => seen.find(g => tuChuyen(r, g) === n) : () => null, g = co(1); if (!g && co(2)) { co(2).cap = 1; r.xem = XEM_TU_CHUYEN; } if (g) { g.cap = r.cap = 1; r.type = 'transfer'; r.why = 'Chuyển giữa tài khoản của mình'; delete r.link; } }
    return res;
  }
  // Nhóm chi theo tên nơi nhận mà ngân hàng ghi không dấu, viết hoa. Chỉ dùng cho tin ngân hàng, không dùng cho câu gõ tay.
  const NHOM = [
    ['sk', /\b(?:pharmacity|nha thuoc|long chau|an khang|medicare|guardian|hasaki|benh vien|phong kham|nha khoa|pharmacy|clinic)\b/],
    ['dc', /\b(?:plx|petrolimex|pvoil|petro|xang dau|cay xang|grab|xanh sm|green sm|gsm|sua xe|rua xe|gui xe|giu xe|parking|vetc|epass)\b/],
    ['dl', /\b(?:ve may bay|vietjet|vietnam airlines|bamboo airways|vietravel|traveloka|agoda|booking\.?com|khach san|hotel|homestay)\b/],
    ['sieuthi', /\b(?:wincommerce|wcm|winmart|co\.?op(?:mart|food|xtra)?|bach hoa xanh|bhx|lotte mart|aeon|emart|big ?c|go!|mega market|food market|gs25|circle k|7-?eleven|ministop|family ?mart|satra)\b/],
    ['mua', /\b(?:shopee|lazada|tiki|tiktok shop|uniqlo|zara|h&m|charles (?:and|&) keith|dien may xanh|the gioi di dong|thegioididong|cellphones|fpt shop|decathlon|muji|miniso)\b/],
    ['gt', /\b(?:cgv|galaxy cinema|lotte cinema|bhd star|karaoke|netflix|spotify)\b/],
    ['an', /\b(?:banh ?(?:mi|cuon|canh|bao|xeo|trang|flan|bot loc|ngot)|com (?:tam|ga|van phong|nieu|chien|trua)|bun (?:bo|cha|rieu|dau|ca|mam|thit)|pho (?:bo|ga|ha noi)|mien (?:ga|luon|pho)|mi (?:quang|cay)|hu tieu|chao (?:long|ga|ech)|xoi|lau|luon|ga ran|quan oc|pizza|burger|kfc|lotteria|jollibee|mcdonald|bbq|sushi|ramen|nha hang|quan (?:an|nhau|com|bun|pho)|restaurant|bistro|kitchen|food|foods|tiem (?:flan|che|tra|an|banh)|flan|tra (?:sua|tac|chanh|da)|sinh to|nuoc mia|ca phe|caphe|cafe|cofe|coffee|espress|espresso|everyhalf|highlands|phuc long|katinat|starbucks|bakery|gong cha|shopeefood|befood)\b/],
  ];
  const HO = /^(?:nguyen|tran|le|pham|hoang|huynh|phan|vu|vo|dang|bui|do|ho|ngo|duong|ly|dinh|mai|truong|cao|dao|ha|luu|luong|trinh|doan|vuong|lam|thai|ta|quach|chau|to|trieu|kieu|phung|dam|tang|la) (?!kinh doanh)[a-z]+(?: [a-z]+){0,3}(?: \d+)?$/; // họ tên người: “Ho Thi Lau” không phải quán lẩu
  const nhom = note => { const p = plain(String(note || '')).replace(/[_\s]+/g, ' ').replace(/^banhcuon/, 'banh cuon ').trim(); if (HO.test(p)) return ''; const g = NHOM.find(x => x[1].test(p)); return g ? g[0] : ''; };
  // Tiền vào k có phải là đầu bên kia của lần tự chuyển g? Phải đúng ngân hàng nhận ghi trên biên lai, tới trong 15 phút sau lúc chuyển, và mỗi lần chuyển chỉ khớp một khoản
  const tuChuyen = (k, g) => { const d = mins(k.time) - mins(g.time); return k.type === 'in' && g.type === 'transfer' && !k.note && !k.cap && !g.cap && k.bank !== g.bank && (!g.toi || g.toi === k.bank) && k.amt === g.amt && k.cur === g.cur && k.date === g.date && !!k.time && !!g.time && d >= -1 && d <= 15 ? g.toi ? 1 : 2 : 0; }; // 1: chắc; 2: biên lai không ghi ngân hàng nhận (chuyển qua thẻ) nên để bạn xem
  const Bank = { XEM_TU_CHUYEN, nhom, readOne, readAll, split, same, close, plain, tuChuyen };
  if (typeof module !== 'undefined' && module.exports) module.exports = Bank; else g.Bank = Bank;
})(this);
