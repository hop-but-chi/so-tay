// Kho âm thanh trong máy: 78 file MP3 (giọng thu sẵn), tải một lần rồi nghe được khi không có mạng.
// Mỗi file có cỡ và mã riêng: cập nhật app không phải tải lại, chỉ file đổi nội dung mới tải lại.
// Danh sách dưới đây do lệnh  node tools/phien-ban.js --ghi  tạo ra, không sửa tay.
const AUDIO = {"C":[695520,"b398bb9b"],"E0":[393504,"cbbace22"],"E1":[438912,"51243b5e"],"E10":[469632,"1dbf93e7"],"E11":[517248,"d306b5d4"],"E12":[479424,"d1848037"],"E13":[395808,"f8341197"],"E14":[442176,"a141c1a3"],"E15":[413280,"d4089a05"],"E16":[447168,"e089ee10"],"E17":[398400,"0c61280a"],"E18":[369120,"ee7eb731"],"E19":[341088,"b78cb176"],"E2":[383232,"cf15981d"],"E20":[325920,"3c9d05fc"],"E21":[354720,"f4753107"],"E22":[320256,"5fef28d1"],"E23":[352128,"77879513"],"E24":[353760,"15e10e28"],"E25":[305664,"f9a9ad05"],"E3":[348864,"1d482f3d"],"E4":[485664,"dac8313b"],"E5":[395808,"0adc3376"],"E6":[484992,"62267440"],"E7":[427968,"1df884ae"],"E8":[442080,"55ca18ac"],"E9":[430176,"0064f0dc"],"L1":[759360,"d5825af2"],"L10":[763680,"d483a899"],"L11":[830496,"20f79ac0"],"L12":[871296,"dad74b93"],"L13":[727104,"c0dedb85"],"L14":[822720,"dc715c30"],"L15":[751584,"12693a83"],"L16":[876192,"cbe07382"],"L17":[828000,"b93f4a4b"],"L18":[755616,"9a5319fa"],"L19":[748512,"3b63f373"],"L2":[649920,"377fc25b"],"L20":[650976,"3e853f08"],"L21":[727104,"20b3e6ec"],"L22":[717216,"9aa56243"],"L23":[815808,"2e3f1ff8"],"L24":[753408,"32d3f5d4"],"L25":[700128,"b38eb2ff"],"L3":[599424,"dd393346"],"L4":[726144,"b53b571e"],"L5":[718272,"6cebaae9"],"L6":[861024,"3d7deee3"],"L7":[766080,"5b714f1c"],"L8":[794112,"7f92c1eb"],"L9":[851808,"4806d194"],"N1":[244320,"14773c57"],"N10":[101760,"87ab234b"],"N11":[165984,"48b297c4"],"N12":[193152,"44786de9"],"N13":[142368,"c451b91b"],"N14":[140832,"7cc77d44"],"N15":[244992,"4290e12e"],"N16":[103872,"7a7c5435"],"N17":[184128,"b861231c"],"N18":[206688,"f8feaf8c"],"N19":[234624,"2d03d50b"],"N2":[168192,"3b2d868a"],"N20":[248928,"e4dc150d"],"N21":[285888,"9f6ec98e"],"N22":[117312,"ec3d4378"],"N23":[145248,"22e39b02"],"N24":[208416,"13603448"],"N25":[239616,"d1de3ac9"],"N3":[163200,"2a96a760"],"N4":[156960,"e3eb7bda"],"N5":[155520,"3ff7b303"],"N6":[136512,"df2f19f6"],"N7":[144096,"27c6c9bb"],"N8":[202944,"1067c90b"],"N9":[190944,"19190a07"],"NC":[31872,"967e7c8a"]};
const AmThanh = (() => {
  const KHO = 'son5-am-thanh', ids = Object.keys(AUDIO), url = id => 'audio/' + id + '.mp3?v=' + AUDIO[id][1];
  const st = { co: 0, tong: ids.length, byteCo: 0, byteTong: ids.reduce((a, i) => a + AUDIO[i][0], 0), chay: false, loi: '' };
  const A = { st, bao: () => {} }, xong = new Set(), dang = {};
  const mo = async () => { try { return 'caches' in window ? await caches.open(KHO) : null; } catch (e) { return null; } };
  const danhDau = id => { if (!xong.has(id)) { xong.add(id); st.co = xong.size; st.byteCo += AUDIO[id][0]; A.bao(); } };
  async function dung(id, buf) { // đủ cỡ và đúng mã mới nhận (mạng quán cà phê hay trả về trang đăng nhập)
    if (buf.byteLength !== AUDIO[id][0]) return false;
    if (!(window.crypto && crypto.subtle)) return true;
    const h = new Uint8Array(await crypto.subtle.digest('SHA-256', buf)); return [...h.slice(0, 4)].map(x => x.toString(16).padStart(2, '0')).join('') === AUDIO[id][1];
  }
  async function tai(id) {
    const r = await fetch(url(id), { cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status);
    const buf = await r.arrayBuffer(); if (!await dung(id, buf)) throw new Error('file tải về không đúng');
    const c = await mo(); if (c) try { await c.put(url(id), new Response(buf.slice(0), { headers: { 'content-type': 'audio/mpeg' } })); danhDau(id); } catch (e) { e.khongLuu = true; e.buf = buf; throw e; }
    return buf;
  }
  // Lấy một file để phát: trong máy trước, thiếu mới tải
  A.lay = async id => {
    if (!AUDIO[id]) throw new Error('không có file');
    const c = await mo(), hit = c && await c.match(url(id));
    if (hit) { const b = await hit.arrayBuffer(); if (b.byteLength === AUDIO[id][0]) return b; await c.delete(url(id)); if (xong.delete(id)) { st.co = xong.size; st.byteCo -= AUDIO[id][0]; } }
    try { return await (dang[id] || (dang[id] = tai(id).finally(() => { delete dang[id]; }))); }
    catch (e) { if (e.buf) return e.buf; throw e; } // bộ nhớ đầy vẫn phát được, chỉ không cất lại
  };
  A.dem = async () => { const c = await mo(); if (!c) { st.loi = 'trình duyệt này không lưu được để nghe offline'; A.bao(); return; } const co = new Set((await c.keys()).map(r => new URL(r.url).pathname.split('/').pop() + new URL(r.url).search)); for (const id of ids) if (co.has(id + '.mp3?v=' + AUDIO[id][1])) danhDau(id); A.bao(); };
  // Tải hết những file còn thiếu, 3 file một lúc. Gặp lỗi thì dừng và báo, không tự thử lại vô hạn.
  A.taiHet = async () => {
    if (st.chay) return; st.chay = true; st.loi = ''; A.bao(); let dungLai = false; const cho = ids.filter(id => !xong.has(id));
    await Promise.all([0, 1, 2].map(async () => { while (cho.length && !dungLai) { const id = cho.shift(); try { await (dang[id] || (dang[id] = tai(id).finally(() => { delete dang[id]; }))); } catch (e) { dungLai = true; st.loi = e.khongLuu ? 'máy hết chỗ trống, chưa tải đủ' : navigator.onLine ? 'tải bị ngắt, bấm để tải tiếp' : 'mất mạng, sẽ tải tiếp khi có mạng'; } } }));
    st.chay = false;
    if (st.co === st.tong) { const c = await mo(), giu = new Set(ids.map(id => new URL(url(id), location.href).href)); if (c) for (const r of await c.keys()) if (!giu.has(r.url)) await c.delete(r); } // bỏ file của bản cũ
    A.bao();
  };
  return A;
})();
