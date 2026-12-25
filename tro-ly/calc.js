// Lõi tính toán của Trợ lý — hàm thuần, không phụ thuộc giao diện, có kiểm thử ở tests/calc.test.js.
// Quy ước: tiền VND làm tròn đến 1 đồng; ngoại tệ theo số lẻ của từng loại (JPY, KRW: 0; còn lại: 2).
(function (g) {
  'use strict';

  // Làm tròn chuẩn "nửa lên", tránh lỗi số thực kiểu 1.005 → 1.00
  function round(x, d) {
    d = d || 0;
    if (!isFinite(x)) return NaN;
    const f = Math.pow(10, d);
    const y = Number((Math.abs(x) * f).toPrecision(15));
    return (Math.sign(x) * Math.round(y)) / f;
  }
  function floor(x, d) {
    d = d || 0;
    const f = Math.pow(10, d);
    return Math.floor(Number((x * f).toPrecision(15))) / f;
  }

  const DECIMALS = { VND: 0, JPY: 0, KRW: 0, TWD: 0, IDR: 0 };
  const dec = cur => (cur in DECIMALS ? DECIMALS[cur] : 2);

  // Đọc số tiền gõ tay: "50k", "1,5tr", "1.234.567", "12.50", "1,234.5", "2 tr"
  function parseAmount(s) {
    if (typeof s === 'number') return s;
    let t = String(s || '').trim().toLowerCase().replace(/\s+/g, '').replace(/[₫đ]|vnd$/g, '');
    // cách nói tắt: 1tr2 = 1,2 triệu · 1tr25 = 1,25 triệu · 2k5 = 2.500
    const sh = t.match(/^(\d+)(tr|triệu|k)(\d{1,3})$/);
    if (sh) return round(parseFloat(sh[1] + '.' + sh[3]) * (sh[2] === 'k' ? 1e3 : 1e6), 6);
    const m = t.match(/^(\d[\d.,]*)(k|tr|m|triệu|nghìn|ngàn)?$/);
    if (!m) return NaN;
    let num = m[1], unit = m[2];
    let v;
    if (unit) {
      // có đơn vị: dấu chấm hoặc phẩy đều là dấu thập phân (1.5tr = 1,5tr)
      if ((num.match(/[.,]/g) || []).length > 1) return NaN;
      v = parseFloat(num.replace(',', '.'));
      v *= (unit === 'k' || unit === 'nghìn' || unit === 'ngàn') ? 1e3 : 1e6;
      return round(v, 6);
    }
    const hasDot = num.includes('.'), hasCom = num.includes(',');
    if (hasDot && hasCom) {
      // dấu xuất hiện sau cùng là dấu thập phân
      const decSep = num.lastIndexOf('.') > num.lastIndexOf(',') ? '.' : ',';
      const thou = decSep === '.' ? ',' : '.';
      const [a, b, ...rest] = num.split(decSep);
      if (rest.length) return NaN;
      if (!new RegExp('^\\d{1,3}(\\' + thou + '\\d{3})*$').test(a)) return NaN;
      v = parseFloat(a.split(thou).join('') + '.' + b);
    } else if (hasDot || hasCom) {
      const sep = hasDot ? '.' : ',';
      // theo cách viết Việt Nam: một dấu phẩy là thập phân (12,5 · 8,875);
      // dấu chấm chia nhóm 3 số (1.234 · 1.234.567) hoặc nhiều dấu phẩy (1,234,567) là phân cách hàng nghìn
      const groups = new RegExp('^\\d{1,3}(\\' + sep + '\\d{3})+$').test(num);
      if (groups && (sep === '.' || num.split(',').length > 2)) v = parseFloat(num.split(sep).join(''));
      else if ((num.split(sep).length) === 2) v = parseFloat(num.replace(sep, '.'));
      else return NaN;
    } else v = parseFloat(num);
    return isFinite(v) ? v : NaN;
  }

  // Quy đổi ngoại tệ → VND, cộng phí giao dịch ngoại tệ của thẻ (% trên số tiền đã quy đổi)
  function fx(amount, rate, feePct) {
    if (!(amount >= 0) || !(rate > 0)) return null;
    const base = round(amount * rate);
    const fee = round(base * (feePct || 0) / 100);
    return { base, fee, total: base + fee };
  }
  // Mỗi ngày còn được tiêu: (ngân sách − đã chi) ÷ số ngày còn lại tính cả hôm nay; làm tròn xuống
  function dailyAllowance(budget, spent, date) {
    const d = date || new Date();
    const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    const daysLeft = last - d.getDate() + 1;
    const remain = budget - spent;
    return { daysLeft, remain, perDay: remain > 0 ? floor(remain / daysLeft) : 0 };
  }

  // Số ngày giữa hai ngày theo lịch (không lệch vì giờ mùa hè hay múi giờ)
  function daysBetween(a, b) {
    const u = x => Date.UTC(x.getFullYear(), x.getMonth(), x.getDate());
    return Math.round((u(b) - u(a)) / 864e5);
  }

  // Phần trăm: dấu chấm hay phẩy đều là dấu thập phân (2,5 = 2.5; 8,875 = 8.875)
  function parsePercent(s) {
    const t = String(s ?? '').trim().replace('%', '').replace(/\s/g, '');
    if (!/^\d+([.,]\d+)?$/.test(t)) return NaN;
    return parseFloat(t.replace(',', '.'));
  }

  // Đọc nhanh một dòng lịch hẹn tiếng Việt: "Họp KH Gas Xanh 14h30 mai", "Gặp anh Tuấn thứ 5 9h-10h30 tại VP",
  // "Call đối tác 2/1 15:00", "chiều 3h ngày kia cafe". Trả về {title, date 'YYYY-MM-DD', time 'HH:MM'|'', end, place}.
  function parseQuick(text, now) {
    now = now || new Date();
    const base = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const p2 = n => String(n).padStart(2, '0');
    const k = d => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
    let s = ' ' + String(text || '').replace(/\s+/g, ' ').trim() + ' '; const dau = s[1];
    // iPhone tự viết hoa chữ đầu câu: "Mai nộp báo cáo" là ngày mai; "Mai Linh gọi lại" thì Mai là tên
    if (!/^ Mai \p{Lu}/u.test(s)) s = ' ' + s.charAt(1).toLowerCase() + s.slice(2);
    if (!/[^\x00-\x7f]/.test(s)) for (const [a, b] of [['thu ([2-7])', 'thứ $1'], ['chu nhat', 'chủ nhật'], ['tuan sau', 'tuần sau'], ['hom nay', 'hôm nay'], ['ngay mai', 'ngày mai'], ['ngay kia', 'ngày kia']]) s = s.replace(new RegExp('\\s' + a + '(?=\\s)', 'gi'), ' ' + b);
    if (!/[^\x00-\x7f]/.test(s.replace(/thứ|chủ nhật|tuần|hôm|ngày/g, ''))) for (const [a, b] of [['sang', 'sáng'], ['trua', 'trưa'], ['chieu', 'chiều'], ['toi', 'tối']]) s = s.replace(new RegExp('((?:\\d|h|gio)\\s+)' + a + '(?=\\s)', 'gi'), '$1' + b).replace(new RegExp('\\s' + a + '(?=\\s+(?:(?:nay|mai|mot)\\s+)?\\d{1,2}\\s*(?:h|g|:)|\\s+(?:nay|mai)\\s)', 'gi'), ' ' + b);
    s = s.replace(/(\d{1,2})\s*(?:h|giờ)\s+rưỡi(?=\s)/gi, '$1h30');
    // "tối nay 7h ăn cơm" = "7h tối hôm nay ăn cơm"; "chiều mai 3h-5h" = "mai chiều 3h-5h"
    const NGAY = { nay: 'hôm nay', mai: 'mai', 'mốt': 'mốt' };
    s = s.replace(/\s(sáng|trưa|chiều|tối)\s+(nay|mai|mốt)\s+(\d{1,2}\s*(?:h|g|giờ|:)\s*(?:\d{2})?)(?=\s(?!\s*(?:-|–|đến|tới)\s))/gi, (_, b, n, g) => ` ${g.trim()} ${b} ${NGAY[n.toLowerCase()]}`)
      .replace(/\s(sáng|trưa|chiều|tối)\s+(nay|mai|mốt)(?=\s)/gi, (_, b, n) => ` ${NGAY[n.toLowerCase()]} ${b}`).replace(/(\d{1,2}\s*(?:h|g|giờ|:)\s*(?:\d{2})?)\s(hôm nay|mai|mốt)\s(sáng|trưa|chiều|tối)(?=\s)/gi, '$1 $3 $2');
    let date = null, time = '', end = '', place = '';
    const cut = re => { const m = s.match(re); if (m) s = s.replace(m[0], ' '); return m; };
    const add = n => { const d = new Date(base); d.setDate(d.getDate() + n); return d; };

    // địa điểm: "tại ..." / "ở ..." / "@..." đến hết câu
    let m = cut(/\s(?:tại|ở|@)\s*([^,;]+?)\s*$/i);
    if (m) {
      place = m[1].trim();
      // "họp 9h tại VP mai": ngày/giờ gõ sau địa điểm vẫn là ngày/giờ, không phải một phần địa điểm
      const back = (' ' + place + ' ').match(/\s(?:hôm nay|hnay|ngày mai|mai|ngày kia|ngày mốt|mốt|thứ\s*(?:[2-7]|hai|ba|tư|năm|sáu|bảy)|chủ nhật|cn|t[2-7]|\d{1,2}[\/.-]\d{1,2}(?:[\/.-]\d{2,4})?|(?:sáng|trưa|chiều|tối)?\s*\d{1,2}\s*(?:h|g|giờ|:)\s*\d{0,2})(?=\s)/i);
      if (back) { const i = back.index; s = s + (' ' + place + ' ').slice(i) + ' '; place = (' ' + place + ' ').slice(0, i).trim(); }
    }

    // giờ, có thể kèm buổi và khoảng: 9h, 14h30, 9:15, 9 giờ 15, 3h chiều, 9h-10h30
    const T = '(\\d{1,2})\\s*(?:h|g|giờ|:)\\s*(\\d{2})?(?:\\s*(?:p|phút))?';
    const toTime = (hh, mm, part) => {
      let H = +hh; const M = mm ? +mm : 0;
      if (part && /chiều|tối|pm/i.test(part) && H < 12) H += 12;
      if (part && /trưa/i.test(part) && H < 11) H += 12;
      if (part && /sáng|am/i.test(part) && H === 12) H = 0;
      return H <= 23 && M <= 59 ? p2(H) + ':' + p2(M) : '';
    };
    const PART = '(sáng|trưa|chiều|tối|am|pm)';
    m = cut(new RegExp('\\s' + PART + '?\\s*' + T + '\\s*(?:-|–|đến|tới)\\s*' + T + '\\s*' + PART + '?(?=\\s)', 'i'));
    if (m) { const part = m[1] || m[6]; time = toTime(m[2], m[3], part); end = toTime(m[4], m[5], part); }
    else {
      // ưu tiên buổi đứng sau giờ ("7h tối") để không nuốt nhầm chữ phía trước ("Ăn tối 7h")
      if ((m = cut(new RegExp('\\s' + T + '\\s*' + PART + '(?=\\s)', 'i')))) time = toTime(m[1], m[2], m[3]);
      // buổi đứng trước giờ ("Ăn tối 7h", "cafe chiều 3h"): dùng để hiểu giờ nhưng giữ chữ đó trong tiêu đề
      else if ((m = s.match(new RegExp('\\s' + PART + '\\s+(' + T + ')(?=\\s)', 'i')))) { time = toTime(m[3], m[4], m[1]); s = s.replace(m[2], ' '); }
      else if ((m = cut(new RegExp('\\s' + T + '(?=\\s)', 'i')))) time = toTime(m[1], m[2]);
    }
    if (time && end && end <= time) end = '';

    // ngày
    const DOWS = [['chủ nhật|cn', 0], ['thứ hai|thứ 2|t2', 1], ['thứ ba|thứ 3|t3', 2], ['thứ tư|thứ 4|t4', 3], ['thứ năm|thứ 5|t5', 4], ['thứ sáu|thứ 6|t6', 5], ['thứ bảy|thứ 7|t7', 6]];
    if ((m = cut(/\s(\d{1,2})[\/.-](\d{1,2})(?:[\/.-](\d{2,4}))?(?=\s)/))) {
      const d = +m[1], mo = +m[2]; let y = m[3] ? +m[3] : base.getFullYear(); if (y < 100) y += 2000;
      let dt = new Date(y, mo - 1, d);
      // ngày đã qua ≤ 60 ngày thì giữ năm nay (vd việc quá hạn), xa hơn thì hiểu là năm sau
      if (dt.getMonth() === mo - 1 && dt.getDate() === d) { if (!m[3] && dt < base && daysBetween(dt, base) > 60) dt = new Date(y + 1, mo - 1, d); date = dt; }
    } else if (cut(/\s(?:hôm nay|hnay|bữa nay)(?=\s)/i)) date = base;
    else if (cut(/\s(?:ngày kia|ngày mốt|mốt)(?=\s)/)) date = add(2);
    else if (cut(/\s(?:ngày mai|mai)(?=\s)/)) date = add(1);
    else {
      for (const [names, dw] of DOWS) {
        const mm2 = cut(new RegExp('\\s(?:(?:vào\\s)?(' + names + '))(\\s(?:tuần sau|tuần tới|tuần này))?(?:\\s(?:này|tới))?(?=\\s)', 'i'));
        // tuần tính từ thứ hai: thứ tư gõ "thứ 2 tuần sau" là thứ hai kế tiếp
        if (mm2) { const diff = (dw - base.getDay() + 7) % 7, t2 = -((base.getDay() + 6) % 7) + (dw + 6) % 7; date = add(!mm2[2] ? diff : /này/i.test(mm2[2]) ? t2 : t2 + 7); break; } // cùng thứ với hôm nay → hôm nay
      }
    }
    // "hôm nay" mặc định; nếu chỉ có giờ và giờ đã qua trong ngày thì vẫn để hôm nay (người dùng thấy và sửa)
    const title = s.replace(/\s+(lúc|vào|ngày)(?=\s*$)/i, ' ').replace(/^[\s,;:-]+|[\s,;:-]+$/g, '').replace(/\s{2,}/g, ' ');
    const out = { title: title && dau !== dau.toLowerCase() && title[0] === dau.toLowerCase() && String(text).trim().toLowerCase().startsWith(title.toLowerCase().slice(0, 3)) ? dau + title.slice(1) : title, date: k(date || base), time, end, place };
    Object.defineProperty(out, 'hasDate', { value: !!date }); // không liệt kê, để việc cần làm biết người dùng có gõ hạn hay không
    return out;
  }

  // Tệp .ics để thêm vào Lịch iPhone (giờ địa phương của máy, nhắc trước 15 phút)
  function ics(ev, stamp) {
    const esc = t => String(t || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
    const d = ev.date.replace(/-/g, '');
    const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Tro ly//VI', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT', 'UID:' + ev.id + '@tro-ly', 'DTSTAMP:' + stamp];
    if (ev.time) {
      const [h, mi] = ev.time.split(':').map(Number);
      const st = d + 'T' + ev.time.replace(':', '') + '00';
      let en;
      if (ev.end) en = d + 'T' + ev.end.replace(':', '') + '00';
      else { const t = h * 60 + mi + 60; en = t < 1440 ? d + 'T' + String(Math.floor(t / 60)).padStart(2, '0') + String(t % 60).padStart(2, '0') + '00' : d + 'T235900'; }
      L.push('DTSTART:' + st, 'DTEND:' + en);
    } else {
      const [y, mo, dd] = ev.date.split('-').map(Number); const n = new Date(y, mo - 1, dd + 1);
      L.push('DTSTART;VALUE=DATE:' + d, 'DTEND;VALUE=DATE:' + n.getFullYear() + String(n.getMonth() + 1).padStart(2, '0') + String(n.getDate()).padStart(2, '0'));
    }
    L.push('SUMMARY:' + esc(ev.title));
    if (ev.place) L.push('LOCATION:' + esc(ev.place));
    if (ev.note) L.push('DESCRIPTION:' + esc(ev.note));
    if (ev.time) L.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(ev.title), 'TRIGGER:-PT15M', 'END:VALARM');
    L.push('END:VEVENT', 'END:VCALENDAR');
    return L.join('\r\n') + '\r\n';
  }

  // Quỹ tiết kiệm: số tháng còn lại tính cả tháng hiện tại tới hết tháng hạn; số cần để dành mỗi tháng làm tròn LÊN đến 1.000 ₫
  function fundPlan(target, saved, deadlineYM, now) {
    now = now || new Date();
    const left = Math.max(target - saved, 0);
    if (!deadlineYM) return { left, months: null, perMonth: null };
    const [y, m] = deadlineYM.split('-').map(Number);
    const months = (y - now.getFullYear()) * 12 + (m - 1 - now.getMonth()) + 1;
    if (months <= 0) return { left, months: 0, perMonth: left > 0 ? left : 0, late: left > 0 };
    return { left, months, perMonth: left > 0 ? Math.ceil(left / months / 1000) * 1000 : 0 };
  }
  // Lần tới của một ngày hằng năm (29/2 rơi vào 28/2 ở năm không nhuận); trả về {date, days, age}
  function annualNext(d, m, birthYear, now) {
    now = now || new Date();
    const base = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const at = y => { const last = new Date(y, m, 0).getDate(); return new Date(y, m - 1, Math.min(d, last)); };
    let y = base.getFullYear(), dt = at(y);
    if (dt < base) dt = at(++y);
    return { date: dt, days: daysBetween(base, dt), age: birthYear ? y - birthYear : null };
  }

  // "Hùng trả hộ mình ly cà phê", "Lan mua giùm vé": người đó bỏ tiền, mình nợ
  const nhoHo = (note, people) => { const m = String(note || '').trim().match(/^(.{1,30}?)\s+(?:(?:đã|vừa|mới)\s+)?(?:mua|trả|ứng|đặt)\s+(?:hộ|giùm|dùm|giúp)(?=\s|$)/i); if (m && isPerson(m[1], people)) return m[1].trim();
    const g = String(note || '').match(/(?:^|\s)((?:(?:anh|chị|em|cô|chú|bác)\s+)?\S+)\s+(?:mua|trả|ứng|đặt)\s+(?:hộ|giùm|dùm|giúp)\s+(?:mình|tôi)(?=\s|$)/iu); return g && isPerson(g[1], people) && (/\p{Lu}\p{Ll}*$/u.test(g[1]) || (people || []).some(p => fold(p) === fold(g[1]))) ? g[1] : ''; }; // "tiền phim 110k Khoa trả hộ mình"
  // Nhận ra khoản mua hộ trong ghi chú: "mua hộ acb", "Mua giùm cho chị Lan", "trả dùm anh Hùng tiền taxi"
  // → { who } (who rỗng nếu không ghi tên); không phải mua hộ → null
  function buyFor(note, people) {
    const m = String(note || '').trim().match(/(?:^|\s)(?:mua|trả|ứng|đặt)\s+(?:hộ|giùm|dùm|giúp)(?=\s|$)\s*(.*)$/i);
    if (!m || nhoHo(note, people)) return null;
    let who = m[1].replace(/^(cho|cho bạn|bạn)\s+/i, '').trim();
    who = who.split(/\s+(?:tiền|món|đơn|cái|ly|hộp)\b/i)[0].trim().slice(0, 40);
    // "mua hộ Lan bánh mì": tên là phần viết hoa (kèm xưng hô), hoặc tên đã có trong Ai nợ ai; phần sau là món đồ
    const w = who.split(/\s+/), x = /^(?:anh|chị|em|cô|chú|bác|ông|bà|dì|cậu|mợ|sếp|bạn)$/i.test(w[0]) && w[1] ? 1 : 0; let n = x; while (n < w.length && /^\p{Lu}/u.test(w[n])) n++;
    const quen = (people || []).filter(p => (fold(who) + ' ').startsWith(fold(p) + ' ')).sort((a, b) => b.length - a.length)[0];
    if (quen) who = quen; else if (n > x && n < w.length) who = w.slice(0, n).join(' '); else if (n === x && w.length > x + 1 && CAT_WORDS.some(([, r]) => r.test(w.slice(x + 1).join(' '))) && !CAT_WORDS.some(([, r]) => r.test(w.slice(0, x + 1).join(' ')))) who = w.slice(0, x + 1).join(' ');
    else if (!x && n === 0 && CAT_WORDS.some(([, r]) => r.test(who))) who = ''; // "mua hộ bánh mì": không ghi tên ai
    return { who: who ? who.charAt(0).toUpperCase() + who.slice(1) : '' };
  }

  // Phân loại một dòng ghi nhanh: "cà phê 35k" → chi; "+2tr Hùng trả" / "nhận lương 17,8tr" → tiền vào;
  // "mua hộ acb 200k" → nợ; "họp KH 14h mai" → lịch hẹn; còn lại → việc cần làm
  // so theo TỪ trọn vẹn (Unicode), tránh "xăng" khớp "ăn", "bé" khớp "be"; nhóm cụ thể đứng trước nhóm chung
  const W = list => new RegExp('(?:^|[^\\p{L}\\p{N}])(?:' + list + ')(?=$|[^\\p{L}\\p{N}])', 'iu');
  const CAT_WORDS = [['mua', /^mua\s+(?:điện thoại|máy)(?=$|\s)/iu], ['nha', W('tiền nhà|thuê nhà|tiền phòng|tiền trọ')], ['hd', W('tiền điện|điện|tiền nước|nước sinh hoạt|internet|wifi|tiền mạng|mạng nhà|tiền net|cước|hóa đơn|điện thoại|nạp thẻ|nạp (?:4g|5g|data)|gói cước|truyền hình|ống nước')],
    ['ai', W('claude|chatgpt|openai|elevenlabs|gemini|cursor')], ['dl', W('du lịch|khách sạn|vé máy bay|homestay|resort')],
    ['cn', /^(?:gửi|cho|ck|ck cho)\s+(?:mẹ|bố|ba|má|ông|bà|em|anh|chị|vợ|chồng)(?=$|\s)/iu], ['cn', W('chuyển cho|chuyển|biếu|mừng cưới|đám cưới|lì xì')],
    ['dc', W('grab|be|xanh sm|gojek|taxi|xăng|đổ xăng|gửi xe|vé xe|sửa xe|rửa xe|đi lại|xe ôm|vé tàu|cầu đường|phí đường|(?:thay|đổi) nhớt|vá xe|bơm xe')],
    ['sieuthi', W('siêu thị|nước (?:giặt|xả|rửa chén|rửa bát|lau sàn|lau nhà|tẩy)|bột giặt|giấy vệ sinh|winmart|winmart\\+|co\\.?op|coopmart|bách hóa xanh|bách hóa|king food|circle k|gs25|7-eleven|ministop|lotte mart|aeon|go!|emart')],
    ['sk', W('thuốc(?! lá)|nhà thuốc|khám|khám bệnh|bệnh viện|nha khoa|nhổ răng|bảo hiểm y tế|gym|cắt tóc|hớt tóc|gội đầu|spa|massage')],
    ['an', W('cà phê|cafe|coffee|ăn|ăn sáng|ăn trưa|ăn tối|cơm|phở|bún|hủ tiếu|mì|trà|trà sữa|bánh|bánh mì|nước(?! hoa| giặt| xả| rửa| lau| tẩy)|cà fê|cà phe|caphe|hoa quả|bia|lẩu|quán|nhậu|sữa(?! rửa| tắm| dưỡng)|kem(?! đánh| chống| dưỡng)|đi chợ|chợ|rau|thịt|trái cây|chè|xôi|cháo|gà rán|pizza|nướng|đồ ăn|highlands|phúc long|starbucks|katinat|shopeefood|grabfood|baemin|foods?|nhà hàng|restaurant|ramen|sushi|udon|soba')],
    ['gt', W('xem phim|phim|cgv|galaxy|karaoke|netflix|spotify|youtube premium|game|bida|concert|hẹn hò|bạn gái|người yêu')],
    ['mua', W('shopee|lazada|tiki|tiktok shop|mua|quần|áo|giày|sách|mỹ phẩm|sữa rửa mặt|sữa tắm|dầu gội|kem đánh răng|kem chống nắng|quà|hoa')]];
  // gõ không dấu ("an trua", "do xang"): chỉ dùng khi cả câu không có dấu nào, để "an" không lẫn với chữ có dấu
  const KHONG_DAU = [['sieuthi', W('sieu thi|bach hoa')], ['hd', W('dien nuoc')], ['dc', W('do xang|xang|gui xe|rua xe|sua xe|ve xe')], ['nha', W('tien nha|tien tro|tien phong')], ['hd', W('tien dien|tien nuoc|hoa don')], ['sk', W('cat toc|mua thuoc|kham benh|nha khoa')], ['gt', W('xem phim')],
    ['an', W('ca phe|caphe|cf|cafe|an(?! ninh| toan)|an sang|an trua|an toi|com|com trua|pho|bun|bun bo|mi|tra sua|tra da|banh mi|nuoc|lau|nhau|di cho|trai cay|sua|kem|che|xoi|chao')], ['mua', W('mua|quan|giay|qua')]];
  const nhomCua = note => (CAT_WORDS.find(([, r]) => r.test(note)) || (!/[^\x00-\x7f]/.test(note) && KHONG_DAU.find(([, r]) => r.test(note))) || ['khac'])[0];
  const cap = w => { w = String(w || '').trim(); return w.charAt(0).toUpperCase() + w.slice(1); };
  // so tên không phân biệt dấu, hoa thường, xưng hô: "Hùng" = "anh hùng"
  const fold = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/^(anh|chi|em|co|chu|bac|ban|a|c|e)\s+/, '').trim();
  const GIADINH = /^(?:mẹ|bố|ba|má|ông|bà|ông nội|bà nội|ông ngoại|bà ngoại|vợ|chồng|sếp|người yêu|bạn gái|dì|cậu|mợ|cô|chú|bác|anh|chị)$/i;
  const KIN = /^(?:anh|chị|em|cô|chú|bác|bạn|ông|bà|mẹ|ba|bố|má|dì|cậu|mợ|thím|dượng|sếp|a|c|e)\s+\S/i;
  // chữ chỉ hành động hoặc đồ vật: có mặt trong cụm từ thì cụm đó không phải tên người
  const NOT_PERSON = W('mua|bán|đi|ăn|uống|nhờ|phải|cần|chưa|sẽ|quên|đặt|thuê|gửi|nhận|sửa|làm|chơi|cho|đóng|nộp|đã|được|bị|tiền|phí|lãi|góp|cọc|nợ|lại|hết|trước|sau|đủ|lương|phòng|xe|đồ|hàng|nhà|vé|sách|máy|hóa đơn|thẻ|ngân hàng|điện thoại|mình|tôi|laptop|khoản|đơn|bill|dịch vụ|thuế|bảo hiểm|học phí');
  // có phải tên người không: đã có trong danh sách nợ, có xưng hô, một từ, hoặc mọi từ đều viết hoa
  function isPerson(who, people) {
    who = String(who || '').trim(); if (!who) return false;
    if ((people || []).some(p => fold(p) === fold(who))) return true;
    const w = who.split(/\s+/); if (w.length > 4 || NOT_PERSON.test(who)) return false;
    if (KIN.test(who)) return true;
    if (/^(?:em|bạn|anh|chị)$/i.test(who) || CAT_WORDS.some(([, r]) => r.test(who))) return false;
    return w.length === 1 || w.every(x => /^\p{Lu}/u.test(x));
  }
  // "Lan trả 200k", "+2tr Hùng trả nợ", "anh Tuấn hoàn tiền 500k" → người trả tiền cho mình.
  // "xe máy trả góp", "đi ăn trả", "mua áo trả" không phải người → ''
  function payer(note, people) {
    const m = String(note || '').match(/^(.{1,30}?)\s+(?:(?:đã|vừa mới|vừa|mới)\s+)?(?:trả(?!\s+(?:góp|trước))|chuyển (?:trả|lại)|gửi (?:trả|lại)|đưa (?:trả|lại)|hoàn(?!\s+thành|\s+thiện|\s+tất))(?=\s|$)/i);
    return m && !/\S\s+Hoàn(?=[\s,]|$)/.test(note) && !/^(?:đã|vừa|mới|vừa mới|ck|chuyển khoản|thẻ|tiền mặt|hoàn)$/i.test(m[1]) && (isPerson(m[1], people) || /^bạn$/i.test(m[1])) ? cap(m[1]) : '';
  }
  // "cơm 50k Lan trả", "lẩu 300k sếp bao": người khác trả bữa đó
  function nguoiTra(note, people) {
    const m = String(note).match(/^(.*?\S)\s+((?:(?:anh|chị|em|cô|chú|bác)\s+)?\S+)\s+(?:trả|bao|đãi|khao|mời)(?:\s+(?:rồi|hết|tiền))?$/iu); if (!m || isPerson(m[1] + ' ' + m[2], people) || /^(?:anh|chị|em|cô|chú|bác|ông|bà|bạn|thằng|con|nhỏ|bé|đứa)$/i.test(m[1])) return ''; // "chị Mai trả": trả cho mình
    const w = m[2]; return /^(?:sếp|mẹ|bố|ba|má|vợ|chồng)$/i.test(w) || (people || []).some(p => fold(p) === fold(w)) || /\p{Lu}\p{Ll}*$/u.test(w) && isPerson(w, people) ? cap(w) : '';
  }
  // câu có nói rõ là tiền VÀO không; chữ "nhận", "thu", "thưởng" đứng một mình chưa đủ ("nhận hàng", "áo thu đông", "thu phí")
  // "shopee hoàn", "hoàn vé": tiền về. "hoàn thành", "phí hoàn vé", "hoàn tiền cho khách", "chờ hoàn" thì không
  const HOAN = /(^|\s)hoàn(?=[\s,]|$)(?!\s+(?:thành|thiện|tất|cảnh|toàn|hảo|công|kiếm|mỹ|vũ|lưu|nguyên|(?:(?:lại|trả|tiền|cọc|vé)\s+)*cho(?=\s|$)))/i, KHONG_HOAN = /^(?:phí|đóng|mất|mua|mình|tôi|nhớ)(?=\s|$)/i;
  const TEN_HOAN = /\S\s+Hoàn(?=[\s,]|$)/; // "cơm với Hoàn", "khám Hoàn Mỹ": viết hoa giữa câu là tên riêng
  const hoanVe = note => !TEN_HOAN.test(note) && (HOAN.test(note) || /(^|\s)cashback(?=\s|$)/i.test(note)) && !KHONG_HOAN.test(note);
  // Ai hoàn: sàn, shop, hãng, vé, đơn... hoặc câu mở đầu bằng "hoàn tiền, hoàn vé". Ngoài ra ("bánh hoàn 20k") thì hỏi
  const BEN_HOAN = /^hoàn(?=\s|$)|(?:^|[\s,])(?:shopee|shopeefood|lazada|tiki|tiktok|sendo|shop|sàn|grab|be|xanh sm|gojek|hãng|app|web|amazon|apple|google|netflix|claude|agoda|booking|traveloka|klook|vietjet|vna|bamboo|rạp|cgv|nhà xe|khách sạn|homestay|bảo hiểm|ngân hàng|bank|thẻ|vib|vpbank|uob|bidv|vcb|momo|zalopay|chủ nhà|chủ trọ|quán|trường|trung tâm|sân|vé|đơn|hàng|công ty|cty|được|cashback)(?=[\s,]|$)/i, chacHoan = note => BEN_HOAN.test(note);
  const TRA_COC = /^(?!(?:mình|tôi|đã|vừa|mới|mai|phải|nhớ|chưa)\s).+\s(?:trả|đưa)\s+(?:lại\s+)?(?:tiền\s+)?cọc$/i, UNG = /(^|\s)nhận\s+(?:tạm ứng|phụ cấp)(?=\s|$)|^phụ cấp(?!\s+cho\s)(?=\s|$)|(^|\s)được thanh toán(?=\s|$)|^kế toán\s+(?:chuyển|trả|hoàn|ck)(?=\s|$)/i;
  const HUI = /(^|\s)(?:(?:lấy|nhận|rút)\s+(?:được\s+)?(?:tiền\s+)?(?:họ\s+)?hụi|(?:hốt|lãnh|lĩnh)\s+(?:được\s+)?(?:tiền\s+)?(?:hụi|họ))(?=\s|$)/i;
  function saysIncome(note) {
    if (/(^|\s)(?:bị )?trừ lương(?=\s|$)|(^|\s)hoàn (?:lại )?(?:tiền )?cho(?=\s|$)/i.test(note)) return false;
    return HUI.test(note) || TRA_COC.test(note) || UNG.test(note) || /(^|\s)(?:lương)(?=\s|$)/i.test(note) && !/(^|\s)(?:trả|phát|ứng)\s+lương(?=\s|$)/i.test(note)
      || /^nhận$|(^|\s)nhận\s+(?:được|tiền|chuyển khoản|ck|thưởng|hoàn|lì xì|cọc|lại|từ|của)(?=\s|$)/i.test(note)
      || /^thu$|^thu\s+(?:tiền|nợ|nhập|hồi|về|lại)(?=\s|$)/i.test(note)
      || /(^|\s)(?:được\s+(?:chuyển|cho|tặng|thưởng|hoàn|trả|lì xì|mừng)|hoàn tiền|hoàn lại|tiền thưởng)(?=\s|$)/i.test(note)
      || /^(?:lấy lại|hoàn|nhận lại) (?:tiền )?cọc(?!\s+cho)(?=\s|$)|^(?:tiền )?lãi(?: tiết kiệm| ngân hàng)?$|^trúng (?:số|thưởng)(?=\s|$)|^(?:hoàn ứng|ứng lương|tiền hoa hồng)(?!\s+cho)(?=\s|$)|^hoa hồng (?:tháng|quý|doanh số|bán hàng)(?=\s|$)|^trả hàng(?!\s+(?:cho|khách))(?=\s|$)/i.test(note)
      || /^thưởng(?!\s+(?:cho|thức|trà))(?=\s|$)|^trả lại$/i.test(note) || /^bán\s/i.test(note);
  }
  // số KHÔNG có đơn vị (k, tr, đ) có phải tiền không: loại số điện thoại, năm, số phòng, mã đơn, số đo
  function looksLikeMoney(tok, v, before, after) {
    if (/^0/.test(tok) || v < 1000) return false;
    if (/(?:^|\s)phòng\s*:?\s*$/i.test(before) && v >= 100000 && /[.,]/.test(tok)) return true; // "phòng 2.800.000" là tiền phòng, "phòng 1203" là số phòng
    if (/(?:^|\s)(?:năm|phòng|số|mã|mã số|mã đơn|mã hàng|mã khách|số đơn|số hợp đồng|đơn số|đt|sđt|gọi|tel|zalo|lô|căn|tầng|đơn hàng|hợp đồng|hđ|công văn|kế hoạch|quyển|trang|biển số|xe số)\s*:?\s*$/i.test(before)) return false;
    if (/^\s*(?:tấn|tạ|kg|g|gr|km|m|m2|m3|mm|cm|lít|l|ml|chai|bình|người|lần|bước|trang|từ|calo|kcal|kwh|w|mah|gb|mb)(?=[\s,.;]|$)/i.test(after)) return false;
    if (/[.,]/.test(tok)) return true;               // 85.000
    if (v >= 1900 && v <= 2100 && v !== 2000) return false; // năm
    if (tok.length === 4) return v % 500 === 0;        // 5000, 2500; không phải 1203
    return tok.length <= 8 || v % 1000 === 0;          // 35000, 231550
  }
  // ngày gõ kèm một khoản tiền: "hôm qua", "hôm kia", "20/12", "ngày 20/12" → 'YYYY-MM-DD' (không có → null)
  function moneyDate(s, now) {
    const base = new Date(now.getFullYear(), now.getMonth(), now.getDate()), p2 = n => String(n).padStart(2, '0');
    const k = d => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
    let m;
    if ((m = s.match(/(^|\s)(?:hôm qua|hqua|(?:sáng|trưa|chiều|tối|đêm) (?:hôm )?qua(?!\s+(?:nhà|bên|chỗ|quán|đường|cầu)))(?=[\s,;.]|$)/i))) { base.setDate(base.getDate() - 1); return { date: k(base), cut: m[0] }; }
    if ((m = s.match(/(^|\s)hôm kìa(?=[\s,;.]|$)/i))) { base.setDate(base.getDate() - 3); return { date: k(base), cut: m[0] }; }
    if ((m = s.match(/(^|\s)(\d{1,2}|một|hai|ba|bốn|năm) (?:ngày|hôm) trước(?=[\s,;.]|$)/i))) { base.setDate(base.getDate() - ({ 'một': 1, hai: 2, ba: 3, 'bốn': 4, 'năm': 5 }[m[2].toLowerCase()] || +m[2])); return { date: k(base), cut: m[0] }; }
    if ((m = s.match(/(^|\s)tuần trước(?=[\s,;.]|$)/i))) { base.setDate(base.getDate() - 7); return { date: k(base), cut: m[0] }; }
    // "ngày 19": ngày 19 gần nhất đã qua. "3 ngày 2 đêm" thì không phải ngày
    if ((m = s.match(/(^|[^\d]\s|^\s*)ngày\s+(\d{1,2})(?=[\s,;.]|$)(?!\s+(?:đêm|lần|ly|cữ|bữa))/i)) && +m[2] >= 1 && +m[2] <= 31) { const d = +m[2]; for (let i = 0; i < 3; i++) { const x = new Date(base.getFullYear(), base.getMonth() - i, d); if (x.getDate() === d && x <= base) return { date: k(x), cut: 'ngày ' + m[0].split(/ngày\s/i)[1] }; } }
    if ((m = s.match(/(^|\s)hôm kia(?=[\s,;.]|$)/i))) { base.setDate(base.getDate() - 2); return { date: k(base), cut: m[0] }; }
    if ((m = s.match(/(^|\s)(?:hôm nay|hnay)(?=\s|$)/i))) return { date: k(base), cut: m[0] };
    // "phở 50k t7", "thứ 7": lần gần nhất đã qua của thứ đó (hôm nay nếu trùng)
    const WD = [['chủ nhật|cn', 0], ['thứ hai|thứ 2|t2', 1], ['thứ ba|thứ 3|t3', 2], ['thứ tư|thứ 4|t4', 3], ['thứ năm|thứ 5|t5', 4], ['thứ sáu|thứ 6|t6', 5], ['thứ bảy|thứ 7|t7', 6]];
    for (const [names, dw] of WD) if ((m = s.match(new RegExp('(^|\\s)(?:' + names + ')(?=\\s|$)(?!\\s+(?:này|tới|sau|tuần (?:này|sau|tới))(?=\\s|$))', 'i')))) { base.setDate(base.getDate() - (base.getDay() - dw + 7) % 7); return { date: k(base), cut: m[0] }; }
    if ((m = s.match(/(^|\s)(?:ngày\s+)?(\d{1,2})[\/.-](\d{1,2})(?:[\/.-](\d{2,4}))?(?=[\s,;]|$)(?!\s+(?:lít|kg|cái|hộp|phần|ổ|con|chai|ly|tô|gói|cân|ký)(?:\s|$))/i))) {
      const d = +m[2], mo = +m[3]; let y = m[4] ? +m[4] : base.getFullYear(); if (y < 100) y += 2000;
      let dt = new Date(y, mo - 1, d);
      if (dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
      // khoản tiền thường là đã chi: ngày xa hơn 30 ngày về sau hiểu là năm trước (gõ 28/12 vào ngày 2/1)
      if (!m[4] && daysBetween(base, dt) > 30) dt = new Date(y - 1, mo - 1, d);
      // cuối tháng 12 gõ "1/1", "5/1": là đầu năm tới, không phải gần một năm trước
      else if (!m[4] && dt < base) { const sau = new Date(y + 1, mo - 1, d); if (daysBetween(base, sau) <= 30) dt = sau; }
      return { date: k(dt), cut: m[0] };
    }
    return null;
  }
  const fromYmd = k => new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8));
  // ctx (tùy chọn): { people: tên đang có trong Ai nợ ai, funds: tên các quỹ tiết kiệm }
  // “trả VIB 2tr”, “trả nợ uob one”: trả thẻ của ngân hàng đó. Còn chữ khác theo sau (trả góp, trả lãi vib) thì không phải
  const NH = '(?:vcb|vietcombank|vib|vpbank|vp ?bank|uob|bidv|hsbc|msb|tcb|techcombank|acb|tpbank|agribank|vietinbank|sacombank)', TEN_THE = '(?:one|super|card|visa|jcb|hybrid|platinum|freeways)';
  const TRA_NH = new RegExp('^(?:(?:mình|tôi|minh|toi)\\s+)?(?:(?:đã|da|vừa mới|vừa|vua|mới)\\s+)?(?:trả|thanh toán|tt|đóng)\\s+(?:(?:tiền|dư nợ|nợ|no|hết|het|nốt|not|bớt)\\s+)*(?:' + NH + '|(?:thẻ|the)(?:\\s+(?:tín dụng|tin dung|' + NH + '|của mình|tháng(?:\\s+(?:này|trước|\\d+))?))*)(?:\\s+' + TEN_THE + ')*(?:\\s+(?:xong|rồi|hết))?$', 'i');
  const TUI = /^(?:chuyển|ck)\s+(?:tiền\s+)?(?:sang|qua|vào|về)\s+(?:tài khoản\s+|tk\s+|thẻ\s+)?(?:vcb|vietcombank|vib|myvib|vpbank|vp|uob|bidv|hsbc|max|msb|tcb|techcombank|acb|mb|tpbank|agribank|vietinbank|sacombank|momo|zalopay)$/i, TU_TUI = /^(?:chuyển|ck)\s+(?:tiền\s+)?từ\s+(?:tk\s+|thẻ\s+)?\S+\s+(?:sang|qua|vào|về)\s+(?:tài khoản\s+|tk\s+|thẻ\s+)?(?:vcb|vietcombank|vib|myvib|vpbank|vp|uob|bidv|hsbc|max|msb|tcb|techcombank|acb|mb|tpbank|agribank|vietinbank|sacombank|momo|zalopay|ví|tiền mặt|ví tiền mặt)$/i;
  // việc chưa xảy ra: "mai trả Lan 200k", "tuần sau đóng học phí 2tr". "Mai" là tên người thì không tính
  const DA_CHI = /(^|\s)(?:đã|vừa|rồi)(?=\s|$)/i, VIEC = 'trả|đóng|nộp|mua|gửi|chuyển|ck|đặt|thanh toán|nạp|rút|lấy|đưa|cho|tặng|đổ|đổi|hủy|huỷ|sửa|thay|đi|ăn|gọi|nhận|thu|đòi|mời';
  const sapToi = (note, people) => {
    if (DA_CHI.test(note)) return false; if (/(^|\s)(?:(?:sáng|trưa|chiều|tối|ngày) (?:mai|mốt)|(?:tuần|tháng) (?:sau|tới)|(?:thứ (?:[2-7]|hai|ba|tư|năm|sáu|bảy)|chủ nhật|cn|t[2-7]) (?:này|tới|sau))(?=\s|$)/i.test(note)) return true;
    if (/^mai\s+(?:(?:anh|chị|em|cô|chú|bác)\s+)?\p{Lu}\p{Ll}*\s+(?:trả|chuyển|đưa|gửi)(?=\s|$)/u.test(note)) return true; // "mai Lan trả": chưa trả. "Mai Lan trả" là tên người
    if (!new RegExp('^mai\\s+(?:' + VIEC + ')(?=\\s|$)', 'i').test(note)) return false; // "Mai Linh", "mai vàng" không phải ngày mai
    const chu = /^mai\s+(?:trả|cho|gửi|chuyển|ck|tặng|mời|đưa)(?:\s+(?:mình|tôi|em|lại|nợ))*$/i.test(note); return chu ? /^mai/.test(note) && !(people || []).some(p => fold(p) === 'mai') : true; // "Mai trả 200k": bạn tên Mai
  };
  // Câu có nhiều số tiền. Nguyên tắc: chỉ tách khi chắc, không chắc thì ghi một khoản và báo số còn lại (sot), không bao giờ im lặng.
  const CHUNG = /(?:^|\s)(?:đi chợ|chợ|siêu thị|mua đồ|mua sắm|đi chơi|hóa đơn|bill|shopee|lazada|tiki)\s*$/i; // tên chung thì số đi kèm có thể là tổng
  const laTong = (raw, found) => found.length > 2 && found[0].v * 2 === found.reduce((a, f) => a + f.v, 0) && CHUNG.test(raw.slice(0, found[0].at));
  const VAI = /(^|\s)(?:còn|giảm|bớt|trừ|sale|giá|gốc|tổng|hết|tất cả|gồm|trong đó|thối|đưa|trả trước|đặt trước|cọc trước|từ|đến|tới|mỗi|phần|người|chia|trả|nợ|mượn|vay|mua hộ|mua giùm|hoặc|hay|voucher|mã|khuyến mãi|km|xu|freeship|miễn|cashback|hoàn|trúng|vốn|lãi)(?=[\s,;.]|$)/i;
  const gon = t => t.replace(/^[\s,.;+\-]+|[\s,;:+]+$/g, '').replace(/^(?:và|với|rồi|xong|thêm|sau đó)\s+/i, '');
  function nhieuKhoan(raw, found, now, presets, ctx) {
    if (VAI.test(raw) || found.some(f => !f.dv && (f.v < 1000 || f.v % 500))) return null; // số không đơn vị phải tròn kiểu tiền: 4.000, 35000
    let ve = []; let from = 0; const re = /[,;]\s*(?=\D)|\s(?:và|rồi|xong|sau đó)\s/gi; let m;
    while ((m = re.exec(raw))) { ve.push([from, m.index]); from = m.index + m[0].length; } ve.push([from, raw.length]);
    // vế không có tiền ("20/12, cà phê 35k") nhập vào vế sau
    const co = v => found.filter(f => f.at >= v[0] && f.at < v[1]).length; ve = ve.reduce((a, v) => { if (a.length && !co(a[a.length - 1])) a[a.length - 1][1] = v[1]; else a.push(v); return a; }, []);
    if (ve.length > 1 && !co(ve[ve.length - 1])) { ve[ve.length - 2][1] = ve[ve.length - 1][1]; ve.pop(); }
    let cau;
    if (ve.length > 1 && ve.every(v => co(v) === 1)) cau = ve.map(v => gon(raw.slice(v[0], v[1])));
    else { // không có dấu ngăn: khoản nào cũng phải ra nhóm chi rõ ràng
      let t = 0; cau = found.map((f, i) => { const c = raw.slice(t, i === found.length - 1 ? raw.length : f.at + f.len); t = f.at + f.len; return gon(c); });
      if (laTong(raw, found)) return null; // "đi chợ 130k rau 50k thịt 80k"
      if (cau.some(c => { const t = c.replace(/\d\S*/g, ' ').trim(); return nhomCua(t) === 'khac' && !khoanPhong(t.replace(/^.*:\s*/, '')); })) return null;
    }
    const items = cau.map(c => /\p{L}{2}/u.test(c.replace(/\d+(?:[.,]\d+)*\s*(?:k|tr|triệu|nghìn|ngàn|đ|vnd)\d*/gi, '')) ? quickEntry(c, now, presets, ctx) : null);
    if (items.some(x => !x || x.sot || x.type !== 'out' && x.type !== 'in')) return null;
    const ng = [...new Set(items.map(x => x.date).filter(Boolean))]; if (ng.length === 1) items.forEach(x => { x.date = ng[0]; }); // "hôm qua cơm 30k, trà đá 5k": một ngày dùng chung
    const ten = items.map(x => x.note.replace(/^.*:\s*/, '')), nuoc = t => /^nước$/i.test(t), nhaCua = ten.some(t => khoanPhong(t) && !nuoc(t) && !/(?:đt|điện thoại)$/i.test(t)); // "nước 10k điện thoại 200k", "điện 200k, nước 10k": nước uống
    items.forEach((x, i) => { if (x.type === 'out' && khoanPhong(ten[i]) && (!nuoc(ten[i]) || nhaCua && x.amt >= 20000)) x.cat = khoanPhong(ten[i]); });
    return { type: 'multi', items };
  }
  // Không tách được thì xem từng số đóng vai gì: tổng, tiền đưa, tiền thối, còn lại, giảm giá. Trả về [số tiền thật, các số chưa ghi]
  function vaiTro(raw, found) {
    const vai = found.map((f, i) => {
      const tr = raw.slice(i ? found[i - 1].at + found[i - 1].len : 0, f.at), sau = raw.slice(f.at + f.len, i + 1 < found.length ? found[i + 1].at : raw.length), la = x => new RegExp('(?:^|[\\s,;])(?:' + x + ')\\s*:?\\s*$', 'i').test(tr);
      if (la('(?:giảm|bớt|sale|hạ|giá|khuyến mãi|km|trừ)(?:\\s+(?:giá\\s+)?\\d+\\s*%)?\\s+còn|giảm giá còn')) return 'cuoi';
      if (i && la('tổng|tổng cộng|cộng lại|tất cả|hết|hết tổng|hết tất cả')) return 'tong';
      if (i && la('còn|còn lại|còn nợ|dư|còn thiếu')) return 'con';
      if (la('đưa')) return 'dua';
      if (i && la('thối|thối lại|thừa lại|trả lại')) return 'thoi';
      if (i && (/(?:^|\s)mỗi(?:\s+\p{L}+)?\s*$/iu.test(tr) || /(?:^|\s)\d+\s+\p{L}+\s*$/u.test(tr) && found[0].v % f.v === 0 && found[0].v === f.v * +tr.match(/(\d+)\s+\p{L}+\s*$/u)[1])) return 'moi';
      if (i && (la('giảm|giảm giá|bớt|trừ|voucher|mã|mã giảm|khuyến mãi|km|xu') || /^\s*(?:voucher|xu|khuyến mãi)(?=\s|$)/i.test(sau))) return 'giam';
      return 'gia'; });
    const cua = v => found.filter((f, i) => vai[i] === v), dau = found[0], cong = a => a.reduce((x, f) => x + f.v, 0), T = cong(found);
    const cuoi = cua('cuoi')[0], tong = cua('tong')[0], gia = cua('gia'), giam = cong(cua('giam')), dua = cua('dua')[0], thoi = cua('thoi')[0];
    if (cuoi) return { ...cuoi, sot: [] }; if (tong) return { ...tong, sot: [] };
    if (laTong(raw, found) || /(?:^|\s)(?:gồm|trong đó)(?=[\s:]|$)/i.test(raw) && dau.v >= T - dau.v) return { ...dau, sot: [] }; // một số bằng tổng các số kia thì chính nó là tổng
    if (!gia.length && dua && thoi && dua.v > thoi.v) return { ...dua, v: dua.v - thoi.v, sot: [] };
    const g = gia[0] || dau, sot = gia.slice(1).map(x => x.v), con = cua('con')[0];
    if (con && con.at > g.at) return { ...g, sot, cat: t => t.slice(0, con.at).replace(/\s*(?:còn(?:\s+(?:lại|nợ|thiếu))?|dư)\s*$/i, '') + t.slice(con.at + con.len) }; // "trả lại Mạnh 500k còn nợ 1tr"
    return giam && giam < g.v ? { ...g, v: g.v - giam, sot } : { ...g, sot };
  }
  // Cách nói tiền: "3 triệu rưỡi", "1 triệu 2", "3 triệu 500", "2 trăm", "1 triệu 250 nghìn" → dạng gọn mà phần dưới đọc được
  const noiTien = t => t.replace(/(\d+(?:[.,]\d+)?)\s*củ(?!\s+(?:rưỡi|khoai|hành|tỏi|cà|sắn|gừng|cải|nghệ|dền|đậu|lạc|sen|quả|ấu|riềng)|\s+\d)(?=[\s,;.]|$)/gi, '$1tr').replace(/(\d+)\s*(?:triệu|tr|củ)\s+rưỡi(?=[\s,;.]|$)/gi, '$1tr5').replace(/(\d+)\s*trăm\s+rưỡi(?=[\s,;.]|$)/gi, '$150k').replace(/(\d+)\s*trăm(?:\s*(?:nghìn|ngàn|k))?(?=[\s,;.]|$)/gi, '$100k')
    .replace(/(\d+)\s*triệu\s+(\d{2,3})\s*(?:nghìn|ngàn|k)(?=[\s,;.]|$)/gi, (_, a, b) => a + 'tr' + b.padStart(3, '0')).replace(/(\d+)\s*triệu\s+([1-9]00|[1-9]50|[1-9])(?=\s*(?:[,;.]|$))/gi, '$1tr$2').replace(/(\d+)\s*triệu\s+([1-9]00|[1-9]50)(?=\s)/gi, '$1tr$2');
  // Gõ không dấu cả câu: thêm dấu cho những chữ quyết định tiền vào hay ra, nợ, chuyển ví. Cụm dài xét trước ("tra sua" không phải "trả")
  const THEM_DAU = [['tra sua', 'trà sữa'], ['tra da', 'trà đá'], ['tra dao', 'trà đào'], ['bun bo', 'bún bò'], ['pho bo', 'phở bò'], ['di cho', 'đi chợ'], ['tra gop', 'trả góp'], ['the tin dung', 'thẻ tín dụng'], ['tra the', 'trả thẻ'], ['tra no the tin dung', 'trả nợ thẻ tín dụng'], ['tra no the vib', 'trả nợ thẻ vib'], ['tra no the uob', 'trả nợ thẻ uob'], ['tra no the vpbank', 'trả nợ thẻ vpbank'], ['tra no', 'trả nợ'], ['tra lai', 'trả lại'], ['thu no', 'thu nợ'], ['hoan tien', 'hoàn tiền'], ['hoan ve', 'hoàn vé'], ['hoan coc', 'hoàn cọc'], ['shopee hoan', 'shopee hoàn'], ['lazada hoan', 'lazada hoàn'], ['tiki hoan', 'tiki hoàn'], ['huy don', 'hủy đơn'], ['huy ve', 'hủy vé'], ['huy phong', 'hủy phòng'], ['huy chuyen', 'hủy chuyến'], ['lay hui', 'lấy hụi'], ['hot hui', 'hốt hụi'], ['gui lai', 'gửi lại'], ['chuyen khoan', 'chuyển khoản'], ['rut tien', 'rút tiền'], ['tiet kiem', 'tiết kiệm'], ['mua ho', 'mua hộ'], ['li xi', 'lì xì'], ['hom qua', 'hôm qua'], ['hom kia', 'hôm kia'], ['toi qua', 'tối qua'], ['ngay mai', 'ngày mai'],
    ['luong', 'lương'], ['thuong tet', 'thưởng tết'], ['nhan', 'nhận'], ['tra', 'trả'], ['muon', 'mượn'], ['chuyen', 'chuyển'], ['nap', 'nạp'], ['rut', 'rút'], ['tien mang', 'tiền mạng'], ['cuoc mang', 'cước mạng'], ['mang nha', 'mạng nhà'], ['tien nha', 'tiền nhà'], ['tien tro', 'tiền trọ'], ['tien phong', 'tiền phòng'], ['tien dien', 'tiền điện'], ['tien nuoc', 'tiền nước'], ['tien', 'tiền'], ['me', 'mẹ'], ['trieu', 'triệu'], ['nghin', 'nghìn'], ['ngan', 'ngàn'], ['ruoi', 'rưỡi']];
  const themDau = t => { if (/[^\x00-\x7f]/.test(t)) return t; for (const [a, b] of THEM_DAU) t = t.replace(new RegExp('(^|[\\s,;])' + a + '(?=[\\s,;.]|$)', 'gi'), (x, d) => { const c = x.slice(d.length); return d + (c[0] === c[0].toUpperCase() ? b[0].toUpperCase() + b.slice(1) : b); }); return t; };
  // Ngoại tệ: "850 yên", "¥850", "20 nghìn yên", "3 man" (30.000 yên), "20 đô". "yên xe", "yên tâm", "trả 200k Yên" không phải tiền yên
  const LOAI = [['JPY', 'yên(?!\\s+(?:xe|tâm|sau|trước|ngựa|bái|ổn|bình|tĩnh|phận|lòng|nghỉ|ắng))|yen|jpy|円|¥'], ['USD', 'đô(?!\\s+(?:thị|sing|úc|hồng))(?:\\s+(?:la|mỹ))?|dollars?|usd|\\$'], ['KRW', 'won|krw|₩'], ['EUR', 'euro?|€'], ['THB', 'baht?|thb'], ['CNY', 'tệ|cny|rmb'], ['SGD', 'sgd|đô sing'], ['TWD', 'twd'], ['HKD', 'hkd'], ['MYR', 'myr|ringgit'], ['AUD', 'aud|đô úc'], ['GBP', 'gbp|£']];
  const SO = '\\d+(?:[.,]\\d+)*', HET = '(?![\\p{L}\\p{N}])', NGOAI = [];
  for (const [cur, u] of LOAI) NGOAI.push([cur, new RegExp('(^|[\\s+(,;])(' + SO + ')\\s*(k|nghìn|ngàn|nghin|ngan|triệu|trieu|tr|trăm|tram)?\\s*(' + u + ')' + HET, 'giu')]);
  NGOAI.push(['JPY', new RegExp('(^|[\\s+(,;])(' + SO + ')\\s*(man)(\\d?)(\\s+rưỡi)?(?:\\s*(?:yên|yen|円))?(?!\\s+(?:hinh|hình))' + HET, 'giu')], ['JPY', new RegExp('(^|[\\s+(,;])(?:¥|jpy\\s?)(' + SO + ')(k)?' + HET, 'giu')], ['USD', new RegExp('(^|[\\s+(,;])(?:\\$|usd\\s?)(' + SO + ')(k)?' + HET, 'giu')]);
  function tienNgoai(raw) {
    const ds = []; for (const [cur, re] of NGOAI) for (const m of raw.matchAll(re)) {
      if (m[4] === 'Yên') continue; // viết hoa riêng chữ này là tên người
      const n = /^\d{1,3}(?:[.,]\d{3})+$/.test(m[2]) ? +m[2].replace(/[.,]/g, '') : parseAmount(m[2]), u = (m[3] || '').toLowerCase();
      const v = round(n * (u === 'man' ? 1e4 : /^(?:triệu|trieu|tr)$/.test(u) ? 1e6 : /^(?:trăm|tram)$/.test(u) ? 100 : u ? 1e3 : 1) + (u !== 'man' ? 0 : m[5] ? 5e3 : +m[4] * 1e3), dec(cur));
      const at = m.index + m[1].length, len = m[0].length - m[1].length; if (v > 0 && !ds.some(d => at < d.at + d.len && d.at < at + len)) ds.push({ cur, v, at, len, chu: raw.substr(at, len) });
    }
    return ds.sort((a, b) => a.at - b.at);
  }
  // Đổi tiền là chuyển giữa các túi của mình: "đổi 20 nghìn yên 3tr3", "đổi 5tr sang yên", "mua 30000 yên". Mua đồ bằng yên thì không phải
  const TEN = '(?:tiền\\s+)?(?:yên|yen|đô|đô la|usd|won|baht|euro|tệ|nhật|ngoại tệ|jpy)', DUOI = '(?:\\s+(?:ở|tại|để|đi|cho|hết|mất|với|giá|tiệm|được|là)(?:\\s.*)?|\\s*,?\\s*|\\s+(?:sang|ra|lấy|thành|qua)\\s+(?:tiền\\s+)?(?:việt|vnd|đồng))$', DAUDOI = '^(?:(?:đi|đã|vừa|mới)\\s+)*';
  const DOI_TIEN = new RegExp(DAUDOI + '(?:đổi|bán|mua)\\s+(?:được\\s+)?(?:tiền\\s+)?\\uE000' + DUOI + '|' + DAUDOI + '(?:đổi|mua|bán)\\s+' + TEN + DUOI + '|' + DAUDOI + 'đổi\\s+(?:tiền\\s+)?(?:sang|ra|lấy|thành|qua)\\s+(?:' + TEN + '|\\uE000)' + DUOI, 'iu');
  // Câu có ngoại tệ đọc bằng đúng bộ luật tiền Việt: đổi tạm 850 yên thành 850000đ (gấp nghìn để giữ số lẻ), đọc xong trả lại
  function cauNgoaiTe(raw, ds, now, presets, ctx) {
    const thay = f => { let t = raw; for (const d of ds.slice().reverse()) t = t.slice(0, d.at) + f(d) + t.slice(d.at + d.len); return t; }, dau = thay(() => '\uE000'), lai = t => { let i = 0; return t.replace(/\uE000/g, () => ds[i++ % ds.length].chu); };
    const ve = raw.split(/\s*[,;]\s+|\s(?:và|rồi|xong)\s/i), conChu = v => { let t = v; for (const d of tienNgoai(v)) t = t.replace(d.chu, ' '); return /\p{L}{2}/u.test(t.replace(/\d+(?:[.,]\d+)*\s*(?:k|tr|triệu|nghìn|ngàn|đ|vnd)?\d*/gi, ' ')) && !/^\s*(?:hết|tổng|là|tức|khoảng|cỡ)(?=\s|$)/i.test(t); };
    if (ve.length > 1 && /\d/.test(dau) && ve.every(conChu)) { const items = ve.map(v => quickEntry(v, now, presets, ctx)); if (items.every(x => x && (x.type === 'out' || x.type === 'in') && !x.sot && !x.hoi)) return { type: 'multi', items }; // "mua áo 5000 yên và cơm 200k"
      if (items[0] && items[0].amt) { items[0].sotChu = ve.slice(1).join(', '); return items[0]; } } // "mua áo 5000 yên và trả Lan 200k": ghi vế đầu, báo vế sau chưa ghi
    if (/\d/.test(dau) || /[^\s]/.test(dau) && DOI_TIEN.test(dau.trim())) { // có cả tiền Việt: số tiền Việt là số thật đã trả, ngoại tệ giữ trong ghi chú
      const e = quickEntry(dau, now, presets, ctx), chuan = x => { for (const k of ['note', 'title', 'who']) if (x[k]) x[k] = lai(x[k]); (x.hoi || []).forEach(h => h.e && chuan(h.e)); return x; };
      if (e && (e.amt || e.type === 'multi')) { (e.items || [e]).forEach(chuan); return e; }
    }
    const cur = ds[0].cur; if (ds.some(d => d.cur !== cur)) return { type: 'task', title: raw, due: '' }; // hai loại tiền trong một câu: không cộng được, để thành việc
    const tam = d => ' ' + Math.round(d.v * 1000) + 'đ', cau = thay(tam).trim(), e = quickEntry(cau, now, presets, ctx), chia = v => round(v / 1000, dec(cur)); if (!e) return e;
    const chu = t => ds.reduce((x, d) => x.replace(tam(d).trim(), d.chu), t).replace(/của ([\d.]+) đ$/, (_, n) => 'của ' + (+n.replace(/\./g, '') / 1000).toLocaleString('vi-VN') + ' ' + cur);
    const nguoc = x => { if (x.amt) { x.amt = chia(x.amt); x.cur = cur; } if (x.sot) x.sot = x.sot.map(chia); for (const k of ['note', 'title']) if (x[k]) x[k] = chu(x[k]); (x.hoi || []).forEach(h => h.e && nguoc(h.e)); return x; };
    (e.items || [e]).forEach(nguoc); if ((e.type === 'out' || e.type === 'in') && DOI_TIEN.test(dau.trim())) return { type: 'transfer', amt: e.amt, note: raw, cur };
    return e;
  }
  // Tiền phòng, điện, nước gộp một câu: "nước" cạnh "tiền phòng", "điện" là tiền nước, không phải nước uống
  const PHONG = new RegExp('^(?:(?:hôm qua|hôm kia|hôm nay|sáng nay|đã|đóng|trả|nộp|với|cả|tiền|phí)\\s+)*(?:(phòng|nhà|trọ|thuê nhà|thuê phòng)|(điện|nước|điện nước|wifi|mạng|internet|net|rác|truyền hình|đt|điện thoại))(?:\\s+(?:tháng\\s*(?:này|trước|\\d+)|t\\d+))?$', 'iu');
  const khoanPhong = note => { const m = String(note).trim().match(PHONG); return m ? m[1] ? 'nha' : 'hd' : ''; };
  // hoi: câu thật sự có hai nghĩa. Kết quả vẫn là cách hiểu cũ, app hiện hai lựa chọn để chạm; e = null là không ghi gì
  const CTY = '(?:công ty|cty|cơ quan)', CTY_CHO = new RegExp('^' + CTY + '(?:\\s+[^\\s\\d]+){0,3}?\\s+(?:(?:đã|vừa|mới)\\s+)?(?:trả(?!\\s+(?:góp|hàng|trước))|chuyển|hoàn|ck|phát|thưởng|thanh toán|ứng)(?=\\s|$)', 'iu'), CTY_TRA = new RegExp('\\s' + CTY + '\\s+(?:(?:sẽ|đã)\\s+)?(?:trả|thanh toán|chi|bao|lo|chịu)(\\s+(?:lại|sau))?$|\\s' + CTY + '\\s+(sẽ (?:trả|hoàn)|hoàn lại|trả lại|trả sau)$', 'iu');
  function quickEntry(text, now, presets, ctx) {
    const people = (ctx && ctx.people) || [], funds = (ctx && ctx.funds) || [];
    let raw = String(text || '').normalize('NFC').trim().replace(/\s+/g, ' ');
    if (!raw) return null;
    const nt = tienNgoai(raw); if (nt.length) return cauNgoaiTe(raw.replace(/[\s,;.!?]+$/, ''), nt, now || new Date(), presets, ctx);
    now = now || new Date(); const goc = raw;
    raw = noiTien(themDau(raw)).replace(/((?:nghìn|ngàn|triệu|k|tr|\d))\s*đồng(?=[\s,;.]|$)/gi, '$1').replace(/[,;.]+$/, '');
    // "siêu thị 320k (sữa 90k, trứng 45k)": trong ngoặc là chi tiết, số đã nằm trong khoản chính
    let ngoac = ''; if (/\d/.test(raw.replace(/\([^)]*\)/g, ''))) raw = raw.replace(/\s*\(([^)]*)\)/g, (_, x) => { ngoac += ' (' + x.trim() + ')'; return ' '; }).trim();
    // số tiền: có đơn vị (k, tr, triệu, nghìn, đ) hoặc số ≥ 1.000; không lấy giờ (14h, 9:30) hay ngày (2/1)
    const re = /(^|[\s+])(\d+(?:tr|k)\d{1,3}|\d{1,3}(?:[.,]\d{3})+|\d+(?:[.,]\d+)?)\s*(k|tr|triệu|nghìn|ngàn|đ|vnd|₫)?(?=$|[\s,.;+*×/])/gi;
    let m; const found = [];
    while ((m = re.exec(raw))) {
      const unit = (m[3] || '').toLowerCase(), short = /\d(tr|k)\d/.test(m[2]);
      if (/^\d{1,3}(?:,\d{3})+$/.test(m[2]) && !/^(?:k|tr|triệu|nghìn|ngàn)$/.test(unit)) m[2] = m[2].replace(/,/g, '.'); // "35,000đ": tiền Việt không có số lẻ
      const v = short ? parseAmount(m[2]) : parseAmount(m[2] + (unit === 'triệu' ? 'tr' : unit === 'nghìn' || unit === 'ngàn' ? 'k' : unit === 'đ' || unit === 'vnd' || unit === '₫' ? '' : unit));
      if (!(v > 0)) continue;
      const at = m.index + m[1].length, before = raw.slice(0, at), after = raw.slice(m.index + m[0].length);
      if (!unit && !short && !looksLikeMoney(m[2], v, before, after)) continue;
      if (unit === 'k' && (/(?:^|\s)chạy(?:\s+bộ)?\s*$/i.test(before) || v <= 8000 && /(?:^|\s)(?:màn hình|tivi|tv|video|camera)\s*$/i.test(before))) continue; // chạy 5k, tivi 4k
      found.push({ v, at: m.index + m[1].length, len: m[0].length - m[1].length, dv: !!(unit || short) });
    }
    // "cơm 30k + nước 10k" → cộng các số nối bằng dấu +; còn lại chỉ lấy số đầu tiên
    let use = found.slice(0, 1);
    if (found.length > 1 && found.slice(1).every((f, i) => /\+/.test(raw.slice(found[i].at + found[i].len, f.at)))) use = found;
    let sot = [];
    if (found.length > 1 && use.length === 1) {
      const nh = nhieuKhoan(raw, found, now, presets, ctx); if (nh) return nh;
      const vt = vaiTro(raw, found);
      if (vt.sot.length) { // "cho Hà mượn 200k cơm 30k": vế đầu là nợ, quỹ, ví thì giữ đúng loại; số sau báo là chưa ghi
        const d = found[0], dau = quickEntry(raw.slice(0, d.at + d.len), now, presets, ctx);
        if (dau && ['lend', 'borrow', 'payback', 'debt', 'save', 'transfer', 'in'].includes(dau.type)) { dau.sot = found.slice(1).map(f => f.v); return dau; }
      }
      use = [vt]; sot = vt.sot; if (vt.cat) raw = vt.cat(raw);
    }
    // "cà phê 35k x2": nhân số lượng khi x2 đứng ngay sau số tiền
    const nhan = use.length === 1 && raw.slice(use[0].at + use[0].len).match(/^(?:\s*\/\s*\p{L}+)?\s*[x×*]\s?([2-9]|[1-9]\d)(?=\s|$)/iu)
      || use.length === 1 && raw.slice(0, use[0].at).match(/(?:^|\s)([2-9]|[1-9]\d{1,2})\s+\p{L}+(?:\s\p{L}+){0,3}\s+[x×*]\s?$/u); // "2 ly cafe x 25k"
    if (nhan) { use = [{ ...use[0], v: round(use[0].v * +nhan[1]) }]; }
    if (use.length) {
      let note = raw; for (const f of use.slice().reverse()) note = note.slice(0, f.at) + ' ' + note.slice(f.at + f.len);
      note = note.replace(/\s\+\s/g, ', ').replace(/\s+/g, ' ').replace(/^[\s+\-:,]+|[\s:,+]+$/g, '').replace(/\s+,/g, ','); if (nhan) note = note.replace(/\s*\/\s*\p{L}+(?=\s+[x×*])/u, '').replace(/\s+[x×*]$/, ''); if (found.length > 1) note = note.replace(/\s+còn$/i, '');
      const amt = round(use.reduce((a, f) => a + f.v, 0), 6);
      const md = moneyDate(note, now); let date = null;
      if (md && /(^|\s)(?:vé|đặt|cọc|phòng|tour|khách sạn|homestay)(?=\s|$)/i.test(note) && !DA_CHI.test(note) && (/ngày/i.test(md.cut) || daysBetween(now, fromYmd(md.date)) > 0)) { /* giữ ngày trong ghi chú */ }
      else if (md) { date = md.date; note = note.replace(new RegExp(md.cut.trim().replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&'), 'i'), ' ').replace(/\s+/g, ' ').replace(/^[\s,;:]+|[\s,;:]+$/g, ''); }
      const bf = buyFor(note, people);
      if (sapToi(note, people)) { const q = parseQuick(raw, now);
        return { type: 'task', title: goc, due: q.hasDate ? q.date : '' }; }
      if (date && daysBetween(now, fromYmd(date)) > 0 && !DA_CHI.test(note)) return { type: 'task', title: goc.replace(md.cut.trim(), ' ').replace(/\s+/g, ' ').trim(), due: date }; // ngày chưa tới: việc cần làm, chưa phải đã chi
      if (date && daysBetween(now, fromYmd(date)) > 0) date = null; // "đã cọc phòng 28/12": trả hôm nay cho ngày sau
      const out = o => { if (sot.length) o.sot = sot; if (ngoac && o.note !== undefined) o.note += ngoac; if (!o.date) delete o.date; if (!o.from) delete o.from; if (!o.fund) delete o.fund; if (!o.hoi) delete o.hoi; else if (sot.length) o.hoi.forEach(h => { if (h.e) h.e.sot = sot; }); return o; };
      if (bf) return out({ type: 'debt', amt, who: bf.who.replace(/\s*\d+(?:[.,]\d+)*(?:k|tr|đ)?\d*\s*$/i, ''), note, date });
      const cty = note.match(CTY_TRA); if (cty && (cty[1] || cty[2])) return out({ type: 'debt', amt, who: 'Công ty', note, date });
      const ai = cty ? 'Công ty' : nguoiTra(note, people); if (ai) return out({ type: 'out', amt, cat: nhomCua(note), note, date, hoi: [/\s(?:trả|bao)\s+[\d.,]+(?:k|tr)?\d*$/i.test(raw) && !cty ? { nhan: ai + ' trả mình', e: { type: 'in', amt, cat: 'ck', note, from: ai, date: date || undefined } } : { nhan: ai + ' trả, không ghi', e: null }, { nhan: 'Mình ứng, ' + ai.replace(/^(?:Công ty|Sếp|Mẹ|Bố|Ba|Má|Vợ|Chồng)$/, x => x.toLowerCase()) + ' nợ', e: { type: 'debt', amt, who: ai, note, date: date || undefined } }] });
      const ho = nhoHo(note, people); if (ho) return out({ type: 'borrow', amt, who: ho, note, date });
      // "Lan chưa trả 200k", "phải trả Lan 200k": chưa xảy ra → là việc cần nhớ, chưa phải thu chi
      if (/(^|\s)(?:chưa|sẽ|phải|nhớ|cần)\s+(?:trả|đóng|chuyển|nộp|mua|đòi|thu)(?=\s|$)|^(?:nhớ|nhắc|đòi)\s/i.test(note)) return { type: 'task', title: raw, due: date || '' };
      // quỹ tiết kiệm: chỉ khi ghi rõ gửi/bỏ/rút tiết kiệm hoặc quỹ có tên trùng quỹ của mình; "đóng quỹ công ty" là khoản chi
      const nf = ' ' + fold(note) + ' ', fund = /(^|\s)(?:quỹ|tiết kiệm|để dành)(?=\s|$)/i.test(note) ? funds.find(f => fold(f) && nf.includes(' ' + fold(f) + ' ')) : '';
      const putIn = /^(?:gửi|bỏ|để dành|cất|nạp|thêm|chuyển)?\s*(?:tiền\s+)?(?:vào\s+)?tiết kiệm(?=\s|$)|^để dành(?=\s|$)|^(?:gửi|bỏ|cất|nạp|thêm)\s+(?:tiền\s+)?(?:vào\s+)?quỹ(?=\s|$)/i.test(note);
      if (/^rút\s/i.test(note) && (fund || /(^|\s)(?:quỹ|tiết kiệm)(?=\s|$)/i.test(note))) return out({ type: 'save', amt, note, date, fund, withdraw: true });
      if ((fund || putIn) && !/^\+/.test(raw)) return out({ type: 'save', amt, note, date, fund });
      // chuyển tiền giữa các túi của mình: trả thẻ tín dụng, rút tiền mặt, nạp ví → không phải chi tiêu (chi bằng thẻ đã tính lúc mua)
      if (/^(?:trả|thanh toán|tt|đóng)\s+(?:tiền\s+|dư nợ\s+|hết\s+)?(?:thẻ|sao kê)(?:\s|$)|(?:^|\s)(?:rút tiền|rút tiền mặt|nạp ví|nạp tiền vào ví|nạp (?:tiền )?(?:vào )?(?:ví )?(?:momo|zalopay|zalo pay|shopeepay|vnpay|viettel money)|chuyển sang tài khoản|chuyển qua tài khoản)(?:[\s,]|$)|^rút(?:\s+(?:atm|ở atm|tiền atm))?$/i.test(note) || TUI.test(note) || TU_TUI.test(note) || TRA_NH.test(note) || DOI_TIEN.test(note)) return out({ type: 'transfer', amt, note, date });
      // nx: câu bỏ chữ "vừa, mới, đã" và "nốt, bớt, thêm" để nhận ra ai trả, ai mượn; ghi chú vẫn giữ nguyên chữ người dùng gõ
      const NM = '([^\\d,;]{1,30}?)', BAN = /^(?:bạn|em|anh|chị|bạn thân|bạn cùng phòng|đồng nghiệp|hàng xóm)$/i, nx = note.replace(/(^|\s)(?:vừa mới|vừa|mới|đã)\s+(?=(?:trả|cho|mượn|vay|chuyển|gửi|đưa|nợ|ck)(?:\s|$))/gi, '$1').replace(/(^|\s)(trả|mượn|vay)\s+(?:nốt|bớt|thêm|dần|đỡ|tạm|hết(?=\s+nợ))(?=\s|$)/gi, '$1$2').replace(/^(?:mình|tôi)\s+(?=(?:vay|mượn|trả|cho)\s)/i, '').replace(/^(?:ck|chuyển khoản|chuyển)\s+(?=trả\s)/i, '').replace(/^(trả\s.+?)\s+(?:nốt|bớt|thêm|dần)$/i, '$1');
      // cho mượn / vay mượn / trả nợ người khác
      let mm;
      if ((mm = nx.match(new RegExp('^cho\\s+' + NM + '\\s+(?:mượn|vay)$', 'i')) || nx.match(new RegExp('^cho\\s+(?:mượn|vay)\\s+' + NM + '$', 'i'))) && (isPerson(mm[1], people) || BAN.test(mm[1].trim()))) return out({ type: 'lend', amt, who: cap(mm[1]), note, date });
      if ((mm = nx.match(new RegExp('^' + NM + '\\s+cho\\s+(?:mình|tôi|em|tao)?\\s*(?:mượn|vay)$', 'i')) || nx.match(new RegExp('^(?:mượn|vay)(?:\\s+tiền)?(?:\\s+của)?\\s+' + NM + '$', 'i'))) && (isPerson(mm[1], people) || /^vay\s/i.test(note))) return out({ type: 'borrow', amt, who: mm[1].trim(), note, date });
      if ((mm = nx.match(new RegExp('^' + NM + '\\s+(?:mượn|vay)(?:\\s+(?:mình|tôi|tiền|thêm))*$', 'i'))) && !/(?:^|\s)(?:mình|tôi|em|trả|góp|đi|cho|lãi|khoản|nợ)(?:\s|$)/i.test(mm[1]) && (isPerson(mm[1], people) || /^bạn$/i.test(mm[1]))) return out({ type: 'lend', amt, who: cap(mm[1]), note, date });
      if (/^cho (?:mượn|vay)(?:\s+tiền)?$/i.test(nx)) return out({ type: 'lend', amt, who: 'Chưa ghi tên', note, date });
      if ((mm = nx.match(new RegExp('^(?:mình\\s+|tôi\\s+)?hoàn(?:\\s+(trả|lại|tiền))*\\s+(cho\\s+)?' + NM + '$', 'i'))) && isPerson(mm[3], people) && (mm[1] === 'trả' || mm[2] || people.some(p => fold(p) === fold(mm[3])))) return out({ type: 'payback', amt, who: mm[3].trim(), note, date });
      // "nợ Thông 150k", "mình nợ Thông 150k" → mình nợ; "Thông nợ 150k" → Thông nợ mình. "nợ tiền nhà" không phải tên người
      if ((mm = nx.match(new RegExp('^(?:(?:mình|tôi)\\s+)?nợ\\s+' + NM + '(?:\\s+tiền\\s+.+)?$', 'i'))) && !/^(?:xấu|cũ|cước|thẻ|net|mạng)$/i.test(mm[1]) && isPerson(mm[1], people)) return out({ type: 'borrow', amt, who: mm[1].trim(), note, date });
      if ((mm = nx.match(new RegExp('^' + NM + '\\s+(?:còn\\s+)?nợ(?:\\s+(?:mình|tôi))?(?:\\s+tiền\\s+.+)?$', 'i'))) && !/(?:^|\s)(?:mình|tôi|trả|đòi|thu|xóa|hết|còn|ghi|quên)(?:\s|$)/i.test(mm[1]) && isPerson(mm[1], people)) return out({ type: 'lend', amt, who: mm[1].trim(), note, date });
      // người khác đưa tiền cho mình: "mẹ cho 500k", "anh Tuấn chuyển 2tr". "mình cho Lan", "cho mẹ", "mua cho" vẫn là chi
      if ((mm = nx.match(new RegExp('^(?:được\\s+)?' + NM + '\\s+(?:cho|tặng|biếu|gửi|đưa|chuyển khoản|chuyển|ck|lì xì|mừng)(?:\\s+(?:mình|tôi|con|cháu|em))?$', 'i'))) && !/^(?:mình|tôi|đã|mua|đi|vừa|phí|tiền|lệ phí)$/i.test(mm[1]) && (GIADINH.test(mm[1]) || /^\p{Lu}/u.test(mm[1]) && isPerson(mm[1], people) || KIN.test(mm[1]) && isPerson(mm[1], people))) return out({ type: 'in', amt, cat: 'ck', note, from: payer(nx, people), date });
      if (/^trả nợ$/i.test(nx)) return out({ type: 'payback', amt, who: '', note, date });
      if ((mm = nx.match(new RegExp('^(?:trả(?:\\s+lại)?|(?:gửi|đưa|chuyển)\\s+(?:lại|trả))(?:\\s+nợ)?(?:\\s+cho)?\\s+' + NM + '(?:\\s+tiền\\s+.+)?$', 'i'))) && (isPerson(mm[1], people) || /^bạn$/i.test(mm[1]))) return out({ type: 'payback', amt, who: mm[1].trim(), note, date });
      const thu = nx.match(new RegExp('^thu\\s+(?:nợ|tiền|lại)(?:\\s+(?:của|từ))?\\s+' + NM + '$', 'i'));
      const plus = /^\+/.test(raw), from = thu && isPerson(thu[1], people) ? thu[1].trim() : payer(note, people);
      const hv0 = found.length === 1 && hoanVe(note), hv = hv0 && chacHoan(note), congTy = CTY_CHO.test(note);
      if (hv && /(^|\s)(?:chờ|đợi|chưa|sẽ)(?=\s|$)/i.test(note)) return { type: 'task', title: goc, due: date || '' };
      if (plus || from || congTy || hv || saysIncome(note)) return out({ type: 'in', amt, cat: /lương|thưởng|hoa hồng|phụ cấp/i.test(note) ? 'luong' : /hoàn tiền|^trả hàng/i.test(note) || hv && !congTy && !saysIncome(note) ? 'hoan' : /^bán\s/i.test(note) || HUI.test(note) ? 'vao_khac' : 'ck', note, from, date, hoi: from && /^Mai trả$/.test(note) && !people.some(p => fold(p) === 'mai') ? [{ nhan: 'Bạn tên Mai trả mình', e: { type: 'in', amt, cat: 'ck', note, from } }, { nhan: 'Ngày mai mình trả', e: { type: 'task', title: goc, due: parseQuick('mai', now).date } }] : undefined });
      // "ăn tối 320k chia 2", "lẩu 600k chia đôi": chỉ ghi phần của mình, giữ tổng trong ghi chú
      const ch = note.match(/(?:^|\s)chia\s+(đôi|hai|ba|bốn|[2-9]|1\d)(?:\s+(?:người|với\s+.{1,30}))?$/i);
      if (ch) { const n = { 'đôi': 2, hai: 2, ba: 3, 'bốn': 4 }[ch[1].toLowerCase()] || +ch[1], ten = note.slice(0, ch.index).trim(), c = nhomCua(ten); return out({ type: 'out', amt: round(amt / n), cat: c, note: (ten + ' · 1/' + n + ' của ' + String(amt).replace(/\B(?=(\d{3})+$)/g, '.') + ' đ').replace(/^ · /, ''), date }); }
      const pre = (presets || []).find(p => note && note.toLowerCase() === String(p.t).toLowerCase());
      if (hv0) { const c = nhomCua(note), chung = { amt, note, date: date || undefined }; return out({ type: 'out', amt, cat: c, note, date, hoi: [{ nhan: 'Tiền hoàn về', e: { type: 'in', cat: 'hoan', ...chung } }, { nhan: 'Mình chi', e: { type: 'out', cat: c, ...chung } }] }); }
      const cat = pre ? pre.cat : khoanPhong(note) === 'nha' ? 'nha' : nhomCua(note);
      const huy = /(^|\s)(?:hủy|huỷ|cancel)(?=\s|$)/i.test(note) && !/(^|\s)(?:phí|phạt|mất|cọc|trừ)(?=\s|$)/i.test(note);
      return out({ type: 'out', amt, cat, note, date, hoi: huy ? [{ nhan: 'Không mất tiền', e: null }, { nhan: 'Vẫn mất tiền', e: { type: 'out', amt, cat, note, date: date || undefined } }] : undefined });
    }
    const q = parseQuick(raw, now);
    if (q.time) return { type: 'event', title: q.title || raw, date: q.date, time: q.time, end: q.end, place: q.place };
    // "sinh nhật mẹ 15/3": ngày lặp lại hằng năm, không phải việc một lần. Ngày giỗ tính theo âm lịch nên không tự lặp theo dương lịch
    const am = raw.match(/^((?:sinh nhật|sn|kỷ niệm|kỉ niệm)(?:\s+.+?)?)\s+(?:ngày\s+)?(\d{1,2})[\/.-](\d{1,2})(?:[\/.-]((?:19|20)\d{2}))?$/i);
    if (am && +am[3] >= 1 && +am[3] <= 12 && +am[2] >= 1 && +am[2] <= new Date(2024, +am[3], 0).getDate()) return { type: 'annual', title: am[1], d: +am[2], m: +am[3], y: am[4] ? +am[4] : 0 };
    // có ngày nhưng không có giờ ("gọi lại KH thứ 6") là việc có hạn, không phải lịch hẹn
    if (q.hasDate) return { type: 'task', title: (q.title || raw) + (q.place ? ' tại ' + q.place : ''), due: q.date };
    const tran = raw.match(/^(.*\p{L}.*)\s(\d{2,3})$/u); // "trà sữa 45": tiền hay việc?
    const chi = tran && catOf(tran[1]) ? quickEntry(raw + 'k', now, presets, ctx) : null; // đọc lại như thể có gõ k, để giữ ngày, chia tiền...
    if (chi && chi.type === 'out' && !chi.hoi) return { type: 'task', title: raw, due: '', hoi: [{ nhan: 'Chi ' + tran[2] + '.000 đ', e: chi }, { nhan: 'Là việc cần làm', e: { type: 'task', title: raw, due: '' } }] };
    return { type: 'task', title: raw, due: '' };
  }

  // nhóm chi đoán từ nội dung; không thấy thì ''
  const catOf = note => (CAT_WORDS.find(([, r]) => r.test(String(note || ''))) || [''])[0];
  // So tháng đang xem với tháng trước. Tháng hiện tại thì chỉ so tới cùng ngày, để không so 20 ngày với cả tháng.
  function monthCompare(txs, y, m, now) {
    const ym = (yy, mm) => yy + '-' + String(mm + 1).padStart(2, '0'), pv = new Date(y, m - 1, 1), cur = now.getFullYear() === y && now.getMonth() === m;
    const days = new Date(y, m + 1, 0).getDate(), pdays = new Date(y, m, 0).getDate(), upto = cur ? now.getDate() : 31, k = ym(y, m), pk = ym(pv.getFullYear(), pv.getMonth());
    const a = {}, b = {}; let tot = 0, prev = 0, prevFull = 0;
    for (const t of txs) {
      if ((t.kind || 'out') !== 'out') continue; const d = +t.date.slice(8);
      if (t.date.startsWith(k) && d <= upto) { a[t.cat] = (a[t.cat] || 0) + t.vnd; tot += t.vnd; }
      else if (t.date.startsWith(pk)) { prevFull += t.vnd; if (d <= Math.min(upto, pdays) || upto >= days) { b[t.cat] = (b[t.cat] || 0) + t.vnd; prev += t.vnd; } }
    }
    const cats = [...new Set([...Object.keys(a), ...Object.keys(b)])].map(c => ({ cat: c, now: a[c] || 0, prev: b[c] || 0, diff: (a[c] || 0) - (b[c] || 0) })).sort((x, z) => Math.abs(z.diff) - Math.abs(x.diff));
    return { current: cur, upto: cur ? upto : days, total: tot, prev, prevFull, diff: tot - prev, cats, days };
  }
  // Kỳ lương: từ ngày D tháng này tới trước ngày D tháng sau. Tháng thiếu ngày thì lấy ngày cuối tháng.
  function kyLuong(d, now) {
    const k = t => t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
    const dau = (y, m) => new Date(y, m, Math.min(d, new Date(y, m + 1, 0).getDate())), y = now.getFullYear(), m = now.getMonth(), i = now.getDate() >= dau(y, m).getDate() ? 0 : -1;
    const het = dau(y, m + i + 1); het.setDate(het.getDate() - 1); return { tu: k(dau(y, m + i)), den: k(het) };
  }
  // Tiền đang có = số đã nhập + vào − chi kể từ lúc nhập − phần cho mượn tăng thêm. moc: { so, ngay, gio, l, co, dn, bu }
  // co: mã các khoản đã có lúc nhập, tiền của chúng nằm sẵn trong số nhập nên sửa hay xóa sau đó cũng không đổi số đang có.
  // Mỗi khoản nợ tự nhớ tm: { l, vay, tra }: phần cho mượn và phần trả đã trao tay sau lúc nhập (l trùng moc.l). Không có tm thì không tính.
  // bu: phần của những khoản nợ đã xóa mà tiền đã trao thật. dn: mã các khoản nợ đã có lúc nhập.
  const rong = (txs, loc) => txs.reduce((a, t) => loc(t) ? a + (t.kind === 'in' ? t.vnd : -t.vnd) : a, 0);
  const noRong = ds => ds.reduce((a, d) => a + (d.done ? 0 : (d.dir === 'owe_me' ? 1 : -1) * (d.amt - (d.paid || 0))), 0);
  function dangCo(moc, txs, debts, today) {
    const co = new Set(moc.co), thuChi = rong(txs, t => t.date >= moc.ngay && t.date <= today && !co.has(t.id)), muon = (moc.bu || 0) + debts.reduce((a, d) => a + (d.tm && d.tm.l === moc.l ? (d.dir === 'owe_me' ? 1 : -1) * (d.tm.vay - d.tm.tra) : 0), 0);
    return { co: moc.so + thuChi - muon, thuChi, muon };
  }
  // thẻ được nhắc trong câu: "cơm 55k vib", "xăng 80k thẻ uob", "cơm 50k tiền mặt". Chỉ nhận khi tên đứng cuối câu hoặc sau thẻ/bằng/quẹt
  function cardIn(note, cards) {
    const f = t => fold(t).replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim(), n = ' ' + f(note) + ' ', hop = a => a && (n.endsWith(' ' + a + ' ') || [' the ', ' bang ', ' quet ', ' ca the '].some(k => n.includes(k + a + ' ')));
    const ds = (cards || []).map(c => { const ph = String(c).split('/').map(f).filter(Boolean), dau = ph[0] ? ph[0].split(' ')[0] : ''; return { c, ph, dau: /^[a-z0-9]{3,}$/.test(dau) && !/^(?:tien|the|tai|chuyen|khac|ngan)$/.test(dau) ? dau : '' }; });
    const day = ds.flatMap(d => d.ph.map(x => ({ c: d.c, x }))).filter(o => hop(o.x) && o.x !== 'chuyen khoan').sort((a, b) => b.x.length - a.x.length)[0]; if (day) return day.c;
    const ngan = ds.filter(d => d.dau && hop(d.dau)); return ngan.length === 1 ? ngan[0].c : '';
  }
  const Calc = { cardIn,  payer, moneyDate, quickEntry, buyFor, fundPlan, annualNext, parseQuick, ics, parsePercent, round, floor, dec, parseAmount, fx, dailyAllowance, daysBetween, looksLikeMoney, isPerson, fold, catOf, monthCompare, kyLuong, rong, noRong, dangCo };
  if (typeof module !== 'undefined' && module.exports) module.exports = Calc; else g.Calc = Calc;
})(this);
