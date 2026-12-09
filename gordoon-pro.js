(()=> {
'use strict';
const KEY='gordoon_pro_v1';
const defaults={profile:{name:'',height:'',weight:'',age:''},done:{},weightLog:[],water:0};
let data;try{data={...defaults,...JSON.parse(localStorage.getItem(KEY)||'{}')};}catch(e){data={...defaults};}
const save=()=>localStorage.setItem(KEY,JSON.stringify(data));
const drills=[
 {id:'dribble',name:'دریبل مارپیچ',cat:'کنترل توپ',kind:'time',value:45,sets:3,desc:'توپ را با لمس‌های کوتاه بین موانع حرکت بده؛ سر را بالا نگه دار و با هر دو پا تمرین کن.',cue:'۶ تا ۸ مانع را با فاصله ۵۰ تا ۷۰ سانتی‌متر بچین.',icon:'⚽',anim:'zig'},
 {id:'pass',name:'پاس به دیوار',cat:'پاس و دریافت',kind:'reps',value:20,sets:3,desc:'با داخل پا به هدف مشخص پاس بده و توپ را با لمس اول کنترل کن.',cue:'۲۰ پاس با پای راست و ۲۰ پاس با پای چپ؛ بدن رو به هدف باشد.',icon:'↗️',anim:'pass'},
 {id:'sprint',name:'شتاب کوتاه',cat:'سرعت',kind:'time',value:20,sets:5,desc:'با شدت بالا مسیر کوتاه را طی کن و با قدم‌های کنترل‌شده برگرد.',cue:'فضای امن ۵ تا ۱۰ متر؛ بین تکرارها ۴۰ تا ۶۰ ثانیه استراحت.',icon:'💨',anim:'run'},
 {id:'cone',name:'تغییر جهت',cat:'چابکی',kind:'reps',value:6,sets:3,desc:'بین دو نقطه حرکت کن، زانوها کمی خم و مرکز ثقل پایین باشد.',cue:'۶ رفت‌وبرگشت؛ هر دو سمت را تمرین کن.',icon:'🔀',anim:'zig'},
 {id:'juggle',name:' روپایی',cat:'مهارت توپ',kind:'time',value:60,sets:3,desc:'توپ را با ضربه‌های نرم و کوتاه در هوا نگه دار؛ از هر دو پا استفاده کن.',cue:'با تعداد کم شروع کن و به‌تدریج رکوردت را بالا ببر.',icon:'⚽',anim:'ball'},
 {id:'shot',name:'شوت به هدف',cat:'شوت‌زنی',kind:'reps',value:10,sets:4,desc:'پای تکیه‌گاه کنار توپ، مچ پای ضربه‌زن محکم و نگاه به هدف.',cue:'۱۰ شوت با دقت؛ ابتدا با شدت متوسط و سپس افزایش قدرت.',icon:'🥅',anim:'shot'},
 {id:'plank',name:'پلانک مرکزی',cat:'قدرت و استقامت',kind:'time',value:30,sets:3,desc:'بدن را در یک خط نگه دار؛ شکم را منقبض کن و کمر را گود نکن.',cue:'۳۰ ثانیه؛ در صورت افت فرم زودتر توقف کن.',icon:'🧍',anim:'plank'},
 {id:'warm',name:'گرم‌کردن پویا',cat:'آماده‌سازی',kind:'time',value:40,sets:2,desc:'راه‌رفتن تند، بالا آوردن زانو و چرخش کنترل‌شده مفاصل.',cue:'پیش از تمرین اصلی ۵ تا ۸ دقیقه گرم کن.',icon:'🔥',anim:'run'}
];
const today=()=>new Date().toISOString().slice(0,10);
const dayDone=()=>data.done[today()]||{};
const total=()=>drills.reduce((n,d)=>n+(dayDone()[d.id]||[]).filter(Boolean).length,0);
const planned=()=>drills.reduce((n,d)=>n+d.sets,0);
const pct=()=>Math.min(100,Math.round(total()/planned()*100));
const style=document.createElement('style');style.textContent=`
#gpro-launch{position:fixed;z-index:40;left:16px;bottom:calc(88px + env(safe-area-inset-bottom));border:0;border-radius:16px;background:#172b4d;color:#fff;padding:12px 15px;font:700 12px inherit;box-shadow:0 8px 25px #14254444}
#gpro{position:fixed;inset:0;z-index:60;background:#f5f7fc;color:#182235;display:none;font-family:inherit;overflow:auto;padding-bottom:calc(82px + env(safe-area-inset-bottom))}
#gpro.open{display:block}#gpro .gp-head{position:sticky;top:0;z-index:3;background:#f5f7fcee;backdrop-filter:blur(12px);padding:calc(16px + env(safe-area-inset-top)) 18px 12px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e8ecf4}
#gpro h2{font-size:19px;margin:0}#gpro .gp-sub{font-size:10px;color:#7b8798;margin-top:3px}#gpro .gp-close{border:0;background:#e8edf5;border-radius:12px;padding:9px 12px;color:#34435c}
#gpro .gp-body{padding:14px 16px 24px;max-width:500px;margin:auto}#gpro .gp-card{background:white;border:1px solid #edf0f6;border-radius:19px;padding:14px;margin-bottom:11px;box-shadow:0 8px 24px #1d31500a}
#gpro .gp-hero{background:linear-gradient(135deg,#243d69,#536fe6);color:white;border-radius:22px;padding:17px;margin-bottom:12px}
#gpro .gp-row{display:flex;align-items:center;justify-content:space-between;gap:10px}#gpro .gp-muted{font-size:11px;color:#8792a3}#gpro .gp-num{font-size:28px;font-weight:800;direction:ltr}
#gpro .gp-track{height:8px;background:#e9edf5;border-radius:20px;overflow:hidden;margin:10px 0}#gpro .gp-track i{display:block;height:100%;background:#21b58b;border-radius:20px}
#gpro .gp-hero .gp-track{background:#ffffff35}#gpro .gp-hero .gp-track i{background:#fff}
#gpro .gp-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0 14px}#gpro .gp-stat{background:#fff;border-radius:15px;padding:12px 8px;text-align:center;border:1px solid #edf0f6}#gpro .gp-stat b{font-size:17px;display:block}#gpro .gp-stat small{font-size:9px;color:#8993a3}
#gpro .gp-tabs{position:fixed;bottom:0;left:0;right:0;z-index:4;background:#ffffffed;border-top:1px solid #e8ecf4;display:flex;justify-content:space-around;padding:8px 4px calc(8px + env(safe-area-inset-bottom));backdrop-filter:blur(12px)}
#gpro .gp-tabs button{border:0;background:none;color:#8792a3;font-size:10px;display:flex;flex-direction:column;align-items:center;gap:3px;padding:3px 7px}#gpro .gp-tabs button b{font-size:18px}#gpro .gp-tabs button.active{color:#526ce0;font-weight:800}
#gpro .gp-section{display:none}#gpro .gp-section.active{display:block}
#gpro .gp-drill{display:flex;align-items:center;gap:11px;padding:12px;background:#fff;border:1px solid #edf0f6;border-radius:17px;margin:8px 0}
#gpro .gp-emoji{width:43px;height:43px;border-radius:14px;background:#eef2ff;display:grid;place-items:center;font-size:22px}
#gpro .gp-drill .gp-info{flex:1;min-width:0}#gpro .gp-info b{font-size:12px}#gpro .gp-info small{display:block;color:#8792a3;font-size:10px;margin-top:3px}
#gpro button.gp-action{border:0;border-radius:11px;background:#536fe6;color:#fff;padding:9px 11px;font-size:10px;font-weight:700}#gpro button.gp-light{background:#edf0ff;color:#536fe6}
#gpro .gp-visual{height:155px;border-radius:17px;background:radial-gradient(circle at 50% 45%,#344d79,#15233e);position:relative;overflow:hidden;display:grid;place-items:center;margin:12px 0;color:white}
#gpro .gp-field{position:absolute;inset:12px;border:1px solid #ffffff35;border-radius:12px}
#gpro .gp-player{font-size:47px;position:relative;z-index:1;animation:gpMove 1.7s ease-in-out infinite alternate}
#gpro .gp-ball{font-size:22px;position:absolute;bottom:32px;left:22%;animation:gpBall 1.2s ease-in-out infinite alternate}
#gpro .gp-cones{position:absolute;bottom:27px;right:20%;font-size:22px;letter-spacing:10px}
@keyframes gpMove{from{transform:translateX(-28px) rotate(-5deg)}to{transform:translateX(28px) rotate(5deg)}}@keyframes gpBall{from{transform:translateX(0)}to{transform:translateX(115px)}}
#gpro .gp-steps{font-size:11px;line-height:2;color:#637086}#gpro .gp-controls{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
#gpro .gp-set{display:flex;justify-content:space-between;align-items:center;padding:9px 10px;border-radius:12px;background:#f5f7fb;margin:6px 0;font-size:11px}
#gpro .gp-set.done{background:#e5f7f0;color:#168466}
#gpro input{border:1px solid #e1e6ef;border-radius:10px;padding:9px;width:100%;font:inherit;font-size:12px}
#gpro .gp-chart{height:130px;display:flex;align-items:end;gap:8px;padding:12px 4px 0;border-bottom:1px solid #e8ecf4}
#gpro .gp-bar{flex:1;border-radius:8px 8px 2px 2px;background:linear-gradient(180deg,#7188f2,#536fe6);min-height:4px;position:relative}
#gpro .gp-bar small{position:absolute;bottom:-20px;left:50%;transform:translateX(-50%);font-size:9px;color:#8590a0}
#gpro .gp-note{font-size:10px;line-height:1.9;color:#8792a3}
#gpro .gp-stage-title{font-size:13px;font-weight:800;margin:14px 0 8px}
#gpro .gp-stage-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:9px 0 13px}
#gpro .gp-stage{background:#f3f6fc;border:1px solid #e7ecf5;border-radius:13px;padding:9px 5px;text-align:center;min-width:0}
#gpro .gp-stage-art{height:68px;border-radius:10px;background:linear-gradient(145deg,#e4ebff,#f8faff);display:grid;place-items:center;font-size:31px;margin-bottom:7px}
#gpro .gp-stage b{font-size:10px;display:block;margin-bottom:4px}
#gpro .gp-stage small{font-size:9px;line-height:1.6;color:#68758b;display:block}
`;document.head.appendChild(style);
const root=document.createElement('div');root.id='gpro';root.innerHTML=`
<header class="gp-head"><div><h2>گردون | مربی شخصی</h2><div class="gp-sub">تمرین هوشمند • فوتبال • پیشرفت</div></div><button class="gp-close" id="gp-close">بستن ✕</button></header>
<div class="gp-body">
<section class="gp-section active" data-page="home" id="gp-home"></section>
<section class="gp-section" data-page="football" id="gp-football"></section>
<section class="gp-section" data-page="strength" id="gp-strength"></section>
<section class="gp-section" data-page="progress" id="gp-progress"></section>
<section class="gp-section" data-page="profile" id="gp-profile"></section>
</div>
<nav class="gp-tabs"><button class="active" data-tab="home"><b>⌂</b>امروز</button><button data-tab="football"><b>⚽</b>فوتبال</button><button data-tab="strength"><b>💪</b>بدنسازی</button><button data-tab="progress"><b>▥</b>پیشرفت</button><button data-tab="profile"><b>♙</b>پروفایل</button></nav>`;
document.body.appendChild(root);
const launch=document.createElement('button');launch.id='gpro-launch';launch.textContent='✦ گردون حرفه‌ای';document.body.appendChild(launch);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function open(){root.classList.add('open');renderAll()}function close(){root.classList.remove('open')}
launch.addEventListener('click',open);root.querySelector('#gp-close').addEventListener('click',close);
root.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{root.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('active',x===b));root.querySelectorAll('.gp-section').forEach(s=>s.classList.toggle('active',s.dataset.page===b.dataset.tab));}));
function renderHome(){const d=dayDone();const minutes=Object.entries(d).reduce((n,[id,a])=>n+(a||[]).filter(Boolean).length*(drills.find(x=>x.id===id)?.kind==='time'?1:2),0);document.querySelector('#gp-home').innerHTML=`
<div class="gp-hero"><div class="gp-row"><b>هدف تمرین امروز</b><span> ${new Date().toLocaleDateString('fa-IR')}</span></div><div class="gp-num">${pct()}٪</div><div class="gp-track"><i style="width:${pct()}%"></i></div><div class="gp-row"><small>${total()} ست انجام‌شده</small><small>${planned()} ست برنامه‌ریزی‌شده</small></div></div>
<div class="gp-stats"><div class="gp-stat"><b>${total()}</b><small>ست تکمیل‌شده</small></div><div class="gp-stat"><b>${minutes}</b><small>واحد تمرین*</small></div><div class="gp-stat"><b>${Object.values(d).filter(a=>a?.some(Boolean)).length}</b><small>حرکت انجام‌شده</small></div></div>
<div class="gp-card"><div class="gp-row"><b>برنامه امروز</b><span class="gp-muted">قابل تنظیم در هر حرکت</span></div>${drills.slice(0,4).map(d=>drillCard(d)).join('')}</div>
<p class="gp-note">* زمان واقعی تمرین پس از استفاده از تایمر ثبت می‌شود؛ فعلاً این عدد فقط شاخص فعالیت است.</p>`;}
function drillCard(d){const count=(dayDone()[d.id]||[]).filter(Boolean).length;return `<div class="gp-drill"><div class="gp-emoji">${d.icon}</div><div class="gp-info"><b>${d.name}</b><small>${d.sets} ست • ${d.kind==='time'?d.value+' ثانیه':'هر ست '+d.value+' تکرار'} • ${count}/${d.sets} تکمیل</small></div><button class="gp-action gp-light" data-open="${d.id}">جزئیات</button></div>`;}
function renderLists(){document.querySelector('#gp-football').innerHTML='<h3>تمرینات فوتبال</h3><p class="gp-muted">مهارت، سرعت، چابکی و کنترل توپ</p>'+drills.filter(d=>d.id!=='plank').map(drillCard).join('');document.querySelector('#gp-strength').innerHTML='<h3>قدرت و آمادگی جسمانی</h3><p class="gp-muted">تمرینات مکمل فوتبال و تقویت عضلات</p>'+drills.filter(d=>['plank','warm','sprint'].includes(d.id)).map(drillCard).join('');}
function renderProgress(){const hist=[];for(let i=6;i>=0;i--){const dt=new Date();dt.setDate(dt.getDate()-i);const k=dt.toISOString().slice(0,10);hist.push({k,n:Object.values(data.done[k]||{}).reduce((n,a)=>n+(a||[]).filter(Boolean).length,0)});}const max=Math.max(1,...hist.map(x=>x.n));document.querySelector('#gp-progress').innerHTML='<h3>گزارش پیشرفت</h3><div class="gp-card"><b>ست‌های تکمیل‌شده در ۷ روز اخیر</b><div class="gp-chart">'+hist.map(x=>'<div class="gp-bar" style="height:'+Math.max(4,x.n/max*100)+'%"><small>'+new Date(x.k).toLocaleDateString('fa-IR',{weekday:'short'})+'</small></div>').join('')+'</div></div><div class="gp-card"><b>رکوردهای ثبت‌شده</b><p class="gp-note">با تکمیل تمرین‌ها، نمودار به‌صورت خودکار به‌روزرسانی می‌شود. وزن خود را در پروفایل ثبت کن تا روند تغییرات وزن نیز قابل پیگیری باشد.</p></div>';}
function renderProfile(){const p=data.profile;document.querySelector('#gp-profile').innerHTML='<h3>مشخصات شخصی</h3><div class="gp-card"><label class="gp-muted">نام</label><input id="gp-name" value="'+esc(p.name)+'" placeholder="نام شما"><br><br><div class="gp-row"><div style="flex:1"><label class="gp-muted">قد (سانتی‌متر)</label><input id="gp-height" type="number" value="'+esc(p.height)+'" placeholder="مثلاً 175"></div><div style="flex:1"><label class="gp-muted">وزن (کیلوگرام)</label><input id="gp-weight" type="number" value="'+esc(p.weight)+'" placeholder="مثلاً 75"></div></div><br><label class="gp-muted">سن</label><input id="gp-age" type="number" value="'+esc(p.age)+'" placeholder="سن"><div class="gp-controls"><button class="gp-action" id="gp-save-profile">ذخیره مشخصات</button><button class="gp-action gp-light" id="gp-add-weight">ثبت وزن امروز</button></div><p id="gp-bmi" class="gp-note">'+bmiText()+'</p></div>';}
function bmiText(){let h=Number(data.profile.height)/100,w=Number(data.profile.weight);return h>0&&w>0?'BMI فعلی: '+(w/(h*h)).toFixed(1):'برای محاسبه BMI قد و وزن را وارد کن.';}
function renderAll(){renderHome();renderLists();renderProgress();renderProfile();bindDrills();document.querySelector('#gp-save-profile')?.addEventListener('click',()=>{data.profile={name:document.querySelector('#gp-name').value,height:document.querySelector('#gp-height').value,weight:document.querySelector('#gp-weight').value,age:document.querySelector('#gp-age').value};save();renderProfile();});document.querySelector('#gp-add-weight')?.addEventListener('click',()=>{const w=Number(document.querySelector('#gp-weight').value);if(w>0){data.weightLog.push({date:today(),weight:w});save();alert('وزن امروز ثبت شد.');}});}
function bindDrills(){root.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>showDrill(b.dataset.open)));}
function stageMarkup(id){
 const stages={
 dribble:[['چیدمان موانع','🔺　🔺　🔺','موانع را با فاصله منظم بچین.'],['حرکت مارپیچ','🏃‍♂️ ⚽','با لمس‌های کوتاه و هر دو پا از بین موانع عبور کن.'],['خروج و کنترل','⚽ 🏃','پس از آخرین مانع توپ را کنترل و سرعت را حفظ کن.']],
 pass:[['آماده‌سازی','🧍 ⚽ ▯','روبه‌روی دیوار و در فاصله مناسب بایست.'],['ضربه با داخل پا','🦶 ⚽ ▯','پای تکیه‌گاه را کنار توپ بگذار و با داخل پا پاس بده.'],['دریافت توپ','🧍 ⚽','توپ برگشتی را نرم کنترل و حرکت را تکرار کن.']],
 sprint:[['حالت شروع','🧍‍♂️　🏁','پشت خط شروع، بدن کمی متمایل به جلو.'],['شتاب‌گیری','🏃‍♂️ 💨','با گام‌های قدرتمند مسیر کوتاه را سریع طی کن.'],['بازگشت آرام','🚶‍♂️','آرام برگرد و پیش از تکرار استراحت کن.']],
 cone:[['قرار دادن نشان‌ها','🔺　　 🔺','دو نشان را با فاصله چند متر قرار بده.'],['حرکت جانبی','🏃‍♂️ ↔️','زانوها خم و مرکز ثقل پایین؛ به سمت نشان حرکت کن.'],['تغییر مسیر','↩️ 🏃','با فشار پای بیرونی جهت را عوض کن.']],
 juggle:[['شروع با توپ','🧍 ⚽','توپ را با دست رها کن و آماده ضربه شو.'],['ضربه نرم','🦶 ⚽','با روی پا ضربه کوتاه بزن؛ توپ نزدیک بدن بماند.'],['تناوب پاها','🦶 ⚽ 🦶','به‌نوبت از هر دو پا استفاده کن و تعادل را حفظ کن.']],
 shot:[['نشانه‌گیری','🧍 ⚽ 🥅','هدف را انتخاب کن و به سمت آن روبه‌رو شو.'],['پای تکیه‌گاه','🦶 ⚽','پای غیرضربه‌زن را کنار توپ قرار بده.'],['ضربه و پیگیری','🏃‍♂️ ⚽ 🥅','مچ را محکم نگه دار و حرکت پا را به سمت هدف ادامه بده.']],
 plank:[['قرارگیری','🧎‍♂️','ساعدها را زیر شانه‌ها روی زمین بگذار.'],['حفظ خط بدن','🧍‍♂️','بدن از سر تا پاشنه در یک خط مستقیم باشد.'],['تنفس و پایان','⏱️','شکم را منقبض و آرام نفس بکش؛ با افت فرم توقف کن.']],
 warm:[['راه‌رفتن تند','🚶‍♂️','با قدم‌های سریع بدن را آماده کن.'],['بالا آوردن زانو','🏃‍♂️','زانوها را یکی‌یکی تا حد راحت بالا بیاور.'],['حرکت مفاصل','🙆‍♂️','شانه و مفاصل را نرم و کنترل‌شده حرکت بده.']]
 };
 const a=stages[id]||stages.warm;
 return '<div class="gp-stage-grid">'+a.map((s,i)=>'<div class="gp-stage"><div class="gp-stage-art">'+s[1]+'</div><b>مرحله '+(i+1)+' • '+s[0]+'</b><small>'+s[2]+'</small></div>').join('')+'</div>';
}
function showDrill(id){const d=drills.find(x=>x.id===id);if(!d)return;const done=dayDone()[id]||Array(d.sets).fill(false);const modal=document.createElement('div');modal.style.cssText='position:fixed;inset:0;z-index:80;background:#101a2dcc;display:flex;align-items:end;justify-content:center';modal.innerHTML='<div style="background:#fff;border-radius:24px 24px 0 0;width:min(500px,100%);max-height:92vh;overflow:auto;padding:20px 18px calc(25px + env(safe-area-inset-bottom));color:#182235"><div class="gp-row"><b>'+d.name+'</b><button class="gp-close">بستن ✕</button></div><div class="gp-stage-title">آموزش تصویری مرحله‌به‌مرحله</div>'+stageMarkup(d.id)+'<p class="gp-note">'+d.desc+'</p><div class="gp-card"><b>راهنمای اجرا</b><p class="gp-steps">'+d.cue+'</p></div><div class="gp-row"><b>ست‌های تمرین</b><span class="gp-muted">'+(d.kind==='time'?'زمان‌دار':'تکراری')+'</span></div><div class="gp-controls"><label class="gp-muted">تعداد ست<input id="gp-sets" type="number" min="1" max="10" value="'+d.sets+'"></label><label class="gp-muted">'+(d.kind==='time'?'ثانیه در هر ست':'تکرار در هر ست')+'<input id="gp-value" type="number" min="1" value="'+d.value+'"></label></div><div id="gp-set-list"></div><div class="gp-card"><div class="gp-muted">تایمر تمرین / استراحت</div><div class="gp-num" id="gp-clock" style="text-align:center">00:00</div><div class="gp-controls"><button class="gp-action" id="gp-timer">شروع تایمر</button><button class="gp-action gp-light" id="gp-rest">استراحت ۳۰ ثانیه</button></div></div><button class="gp-action" id="gp-apply" style="width:100%">ذخیره تنظیمات ست‌ها</button></div>';document.body.appendChild(modal);modal.querySelector('.gp-close').onclick=()=>modal.remove();let timer=null,seconds=0;const clock=modal.querySelector('#gp-clock');function tick(){clock.textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');}function start(sec){clearInterval(timer);seconds=sec;tick();timer=setInterval(()=>{seconds--;tick();if(seconds<=0){clearInterval(timer);if(navigator.vibrate)navigator.vibrate([200,100,200]);}},1000);}modal.querySelector('#gp-timer').onclick=()=>start(d.kind==='time'?Number(modal.querySelector('#gp-value').value):60);modal.querySelector('#gp-rest').onclick=()=>start(30);
function sets(){const n=Math.max(1,Math.min(10,Number(modal.querySelector('#gp-sets').value)||1));const a=dayDone()[id]||[];modal.querySelector('#gp-set-list').innerHTML=Array.from({length:n},(_,i)=>'<div class="gp-set '+(a[i]?'done':'')+'" data-set="'+i+'"><span>ست '+(i+1)+' • '+(d.kind==='time'?modal.querySelector('#gp-value').value+' ثانیه':modal.querySelector('#gp-value').value+' تکرار')+'</span><button class="gp-action '+(a[i]?'gp-light':'')+'" data-check="'+i+'">'+(a[i]?'تکمیل شد ✓':'ثبت ست')+'</button></div>').join('');modal.querySelectorAll('[data-check]').forEach(btn=>btn.onclick=()=>{const arr=dayDone()[id]||Array(n).fill(false);arr[Number(btn.dataset.check)]=!arr[Number(btn.dataset.check)];dayDone()[id]=arr;save();sets();renderHome();});}sets();modal.querySelector('#gp-apply').onclick=()=>{d.sets=Math.max(1,Math.min(10,Number(modal.querySelector('#gp-sets').value)||1));d.value=Math.max(1,Number(modal.querySelector('#gp-value').value)||d.value);save();modal.remove();renderAll();};}
renderAll();
})();