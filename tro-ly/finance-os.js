/* Finance OS 03.1: derived views only; never persist or initiate network access. */
(function(root) {
'use strict';
const DAY = 86400000;
const date = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(Date.parse(s+'T00:00:00Z')) && new Date(s+'T00:00:00Z').toISOString().slice(0,10) === s;
const days = (a,b) => date(a) && date(b) ? Math.round((Date.parse(b)-Date.parse(a))/DAY) : NaN;
const plus = (d,n) => new Date(Date.parse(d)+n*DAY).toISOString().slice(0,10);
const cash = n => Number.isSafeInteger(n);
const pos = n => cash(n) && n > 0;
const validId = id => (typeof id === 'number' || typeof id === 'string') && /^[1-9]\d{0,15}$/.test(String(id)) && pos(Number(id));
function ledger(input) {
  const rows=Array.isArray(input)?input:[], counts=new Map();
  for(const t of rows) if(t && validId(t.id)) counts.set(String(t.id),(counts.get(String(t.id))||0)+1);
  const ok=rows.filter(t=>t && validId(t.id) && counts.get(String(t.id))===1 && date(t.date) && ['in','out'].includes(t.kind) && pos(t.vnd));
  return {rows:ok,invalid:rows.length-ok.length};
}
function sums(rows) {
  let income=0,out=0;
  for(const t of rows) { if(t.kind==='in') income+=t.vnd; else out+=t.vnd; }
  return cash(income)&&cash(out)?{income,out,net:income-out}:null;
}
const fold = s => String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/đ/g,'d').trim();
function filterRows(rows,f) {
  const q=fold(f.query).split(/\s+/).filter(Boolean), num=q.join('').replace(/[.,]/g,'');
  return rows.filter(t=> (!f.from||t.date>=f.from)&&(!f.to||t.date<=f.to)&&(!f.kind||t.kind===f.kind)&&(!f.cat||String(t.cat??'')===f.cat)&&(!f.source||(f.source==='bank'?!!t.bk:!t.bk))&&(!q.length||String(f.query).trim()===t.date||q.every(w=>fold([t.note,t.cat,t.catLabel,t.card,t.vnd].join(' ')).includes(w))||(/^\d+$/.test(num)&&String(t.vnd)===num)))
    .slice().sort((a,b)=>b.date.localeCompare(a.date)||Number(b.id)-Number(a.id));
}
function calculate(input, fundMode) {
  const L=ledger(input.tx), today=date(input.today)?input.today:'', actual=L.rows.filter(t=>t.date<=today), period=actual.filter(t=>t.date.slice(0,7)===today.slice(0,7)), month=sums(period);
  const funds=Array.isArray(input.funds)?input.funds:[], reserve=funds.reduce((a,f)=>a+(f&&cash(f.saved)&&f.saved>=0?f.saved:0),0);
  const fundInvalid=funds.some(f=>!f||!cash(f.saved)||f.saved<0)||!cash(reserve);
  const commitments=Array.isArray(input.commitments)?input.commitments:[], unique=new Set(); let commitmentInvalid=false;
  for(const c of commitments){if(!c||typeof c.id!=='string'||unique.has(c.id)||!date(c.date)||!pos(c.amt))commitmentInvalid=true;else unique.add(c.id);}
  const end=input.periodEnd, remaining=days(input.today,end)+1, balance=!L.invalid&&cash(input.balance)&&date(input.anchor)&&input.anchor<=today?input.balance:null;
  const invalid=L.invalid||!month||fundInvalid||commitmentInvalid||!date(input.today)||!Number.isInteger(remaining)||remaining<1||remaining>32||!Number.isInteger(input.pending)||input.pending<0;
  const excluded=fundMode==='inside'?reserve:0;
  function dueThrough(endDate){
    if(commitmentInvalid||!date(endDate))return null;
    const a=commitments.filter(c=>c.date<=endDate).reduce((n,c)=>n+c.amt,0);
    const b=L.rows.filter(t=>t.kind==='out'&&t.date>input.today&&t.date<=endDate).reduce((n,t)=>n+t.vnd,0);
    return cash(a+b)?a+b:null;
  }
  const due=dueThrough(end), age=days(input.anchor,input.today);
  let reason=invalid?'Dữ liệu cần kiểm tra':balance===null?'Chưa có mốc số dư hợp lệ':age>30?'Số dư đã quá 30 ngày; hãy đối chiếu lại':input.pending?'Còn giao dịch ngân hàng chờ duyệt':reserve>0&&!['inside','outside'].includes(fundMode)?'Chọn cách tính quỹ trước khi lập kế hoạch':due===null?'Tổng khoản dự kiến vượt giới hạn':null;
  const net=reason?null:balance-excluded-due; if(!reason&&!cash(net))reason='Tổng kế hoạch vượt giới hạn an toàn'; const free=cash(net)?Math.max(0,net):null;
  const forecast=[7,15,30].map(n=>{const d=date(input.today)?plus(input.today,n-1):null, cost=dueThrough(d), value=reason||cost===null?null:balance-excluded-cost;return {n,date:d,cost,value:cash(value)?value:null};});
  const bars=date(input.today)?Array.from({length:14},(_,i)=>{const d=plus(input.today,i-13),sum=sums(actual.filter(t=>t.date===d));return {date:d,out:sum?sum.out:null};}):[];
  return {month:L.invalid?null:month,reserve:fundInvalid?null:reserve,due,remaining,balance,reason,free,net:cash(net)?net:null,daily:free===null?null:Math.floor(free/remaining),forecast,bars,invalid:L.invalid,ledger:L.rows,age};
}
// A proposed match is not a confirmed match. Bind the confirmation to both exact records.
function linkStamp(it,t){return it&&t&&String(it.link)===String(t.id)&&it.cur==='VND'&&it.type===t.kind&&pos(it.amt)&&it.amt===t.vnd&&date(it.date)&&date(t.date)?JSON.stringify([t.id,t.date,t.kind,t.vnd,t.note,t.cat,t.card,it.id,it.date,it.type,it.amt,it.cur,it.note,it.cat,it.card,it.time,it.ref]):null;}
const confirmedLink=(it,t)=>{const stamp=linkStamp(it,t);return !!stamp&&it.osConfirmed===stamp;};
function matchCandidates(it,tx){if(!it||it.cur!=='VND'||!pos(it.amt)||!date(it.date)||!['in','out'].includes(it.type))return [];return ledger(tx).rows.filter(t=>!t.bk&&t.kind===it.type&&t.vnd===it.amt&&Math.abs(days(t.date,it.date))<=1).sort((a,b)=>Math.abs(days(a.date,it.date))-Math.abs(days(b.date,it.date))||Number(b.id)-Number(a.id));}
const api={date,days,ledger,sums,filterRows,calculate,linkStamp,confirmedLink,matchCandidates};
if(typeof module!=='undefined'&&module.exports){module.exports=api;return;}
const $=s=>document.querySelector(s), E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=new Intl.NumberFormat('vi-VN'), money=n=>cash(n)?nf.format(n)+' đ':'—', short=d=>date(d)?d.slice(8)+'/'+d.slice(5,7):'—';
let data=null, fundMode='', limit=30, filters={period:'all',query:'',kind:'',cat:'',source:''};
function setText(sel,t){const el=$(sel);if(el)el.textContent=t;}
function stable(sel,html){const e=$(sel);if(e&&e._osHTML!==html){e._osHTML=html;e.innerHTML=html;}}
function showPlan(){
  if(!data)return;const m=calculate(data,fundMode), p=m.month;
  setText('#os-balance',money(m.balance));setText('#os-anchor',m.balance===null?'Nhập mốc số dư để bắt đầu':`Mốc ${short(data.anchor)} · số dư theo sổ, chưa đối chiếu ngân hàng`);
  setText('#os-in',money(p?p.income:null));setText('#os-out',money(p?p.out:null));
  setText('#os-free',money(m.free));setText('#os-daily',m.daily===null?'—':money(m.daily)+'/ngày');
  setText('#os-period',`Đến ${short(data.periodEnd)} · ${Number.isInteger(m.remaining)?m.remaining:'—'} ngày`);
  setText('#os-reserve',money(m.reserve));setText('#os-due',money(m.due));
  setText('#os-plan-note',m.reason|| (m.net<0?`Thiếu ${money(-m.net)} so với các khoản đã biết.`:'Ước tính sau khi trừ khoản đã biết, không phải hạn mức đảm bảo.'));
  const fm=$('#os-fund-mode');if(fm){fm.hidden=m.reserve===0||m.reserve===null;fm.value=fundMode;}
  setText('#os-balance-action',m.balance===null?'Nhập số dư':'Đối chiếu số dư');
  stable('#os-forecast',m.forecast.map(x=>`<div><small>${x.n} ngày · ${E(short(x.date))}</small><b>${E(money(x.value))}</b><small>Khoản đã biết ${E(money(x.cost))}</small></div>`).join(''));
  const max=Math.max(1,...m.bars.map(x=>x.out||0));stable('#os-chart',(m.invalid?[]:m.bars).map(x=>`<i title="${E(short(x.date)+' · '+money(x.out))}" style="--bar:${Math.max(3,(x.out||0)/max*100)}%"></i>`).join(''));
  setText('#os-chart-label',m.invalid?'Có dữ liệu không hợp lệ; chưa tổng hợp':m.bars.length?`${short(m.bars[0].date)} – ${short(data.today)} · ${money(sums(m.ledger.filter(t=>t.date>=m.bars[0].date&&t.date<=data.today))?.out)}`:'Chưa có dữ liệu');
  setText('#os-bank-count',String(data.pending));setText('#os-task-count',String(data.tasks));
  setText('#os-obligation-count',String(data.commitments.filter(c=>c.date<=plus(data.today,6)).length));
  setText('#os-debt-note',`Nợ đang mở: ${data.openDebts} khoản. Quỹ, nợ và lịch chi ngoài sổ cần được đối chiếu riêng.`);
  setText('#os-data-warning',m.invalid?`${m.invalid} giao dịch không đủ điều kiện tính hoặc trùng ID. Không sửa/xóa tự động; kiểm tra bản sao lưu.`:'');
  $('#os-data-warning').hidden=!m.invalid;
}
function renderExplorer(){
  if(!data)return;const m=ledger(data.tx), f={...filters};
  if(f.period==='month'){f.from=data.today.slice(0,7)+'-01';f.to=data.today;}else if(f.period==='cycle'){f.from=data.periodStart;f.to=data.today;}else if(f.period==='today'){f.from=f.to=data.today;}else if(f.period==='future'){f.from=plus(data.today,1);} 
  const rows=filterRows(m.rows,f), t=sums(rows), grouped=[];
  for(const x of rows.slice(0,limit)){const prior=grouped[grouped.length-1];if(!prior||prior.date!==x.date)grouped.push({date:x.date,rows:[x]});else prior.rows.push(x);}
  setText('#os-count',`${rows.length} giao dịch${m.invalid?' · '+m.invalid+' mục cần kiểm tra':''}`);setText('#os-totals',t?`Thu ${money(t.income)} · Chi ${money(t.out)} · Ròng ${money(t.net)}`:'Tổng vượt giới hạn an toàn');
  stable('#os-list',grouped.map(g=>`<div class="os-date">${E(g.date)}</div>${g.rows.map(x=>`<button type="button" class="os-tx" data-edit="${E(x.id)}"><span class="os-dot ${x.kind==='in'?'os-positive':''}" aria-hidden="true">${x.kind==='in'?'↙':'↗'}</span><span class="os-tx-main"><b>${E(x.note||x.catLabel||'Giao dịch')}</b><small>${E([x.catLabel,x.card,x.bk?'Ngân hàng':'Ghi tay',x.date>data.today?'Ngày tương lai':''].filter(Boolean).join(' · '))}</small></span><strong class="${x.kind==='in'?'os-positive':''}">${x.kind==='in'?'+':'−'}${E(money(x.vnd))}</strong></button>`).join('')}`).join('')||'<p class="os-empty">Không có giao dịch phù hợp. Thử đổi bộ lọc hoặc ghi khoản mới.</p>');
  $('#os-more').hidden=rows.length<=limit;
  const options=[['','Tất cả nhóm'],...new Map(m.rows.map(x=>[String(x.cat??''),String(x.catLabel||x.cat||'Chưa rõ')])).entries()].filter((x,i)=>i===0||x[0]);
  const select=$('#os-cat');if(select){const html=options.map(([v,n])=>`<option value="${E(v)}">${E(n)}</option>`).join('');if(select._osHTML!==html){select.innerHTML=html;select._osHTML=html;select.value=filters.cat;if(select.selectedIndex<0){filters.cat='';select.value='';renderExplorer();}}}
}
function render(v,d){
  if(data&&(data.anchorIdentity!==d.anchorIdentity||data.anchor!==d.anchor))fundMode='';
  data=d;
  if(v==='hom'||v==='tien')showPlan();
  if(v==='thang')renderExplorer();
}
function mount(){
  const fm=$('#os-fund-mode');if(fm)fm.addEventListener('change',()=>{fundMode=fm.value;showPlan();});
  const inputs={query:'#os-search',period:'#os-period-filter',kind:'#os-kind',cat:'#os-cat',source:'#os-source'};
  for(const [k,s] of Object.entries(inputs)){const el=$(s);if(el)el.addEventListener(k==='query'?'input':'change',()=>{filters[k]=el.value;limit=30;renderExplorer();});}
  $('#os-reset')?.addEventListener('click',()=>{filters={period:'all',query:'',kind:'',cat:'',source:''};for(const [k,s] of Object.entries(inputs))$(s).value=filters[k];limit=30;renderExplorer();});
  $('#os-more')?.addEventListener('click',()=>{limit+=30;renderExplorer();});
  $('#os-calendar-jump')?.addEventListener('click',()=>$('#mname')?.scrollIntoView({block:'start'}));
}
root.FinanceOS=Object.freeze({...api,render,mount});
})(typeof window!=='undefined'?window:globalThis);
