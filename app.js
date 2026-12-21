const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const copy=o=>JSON.parse(JSON.stringify(o));
let S={me:null,meals:{},done:{},lifts:{},hist:{},weights:{},plan:null,custom:[],recent:[],cfg:{},adv:false};
try{Object.assign(S,JSON.parse(localStorage.getItem('wt')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('wt',JSON.stringify(S))}catch(e){}};
const key=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const plan=()=>S.plan||(S.plan=copy(PLAN));
const GRP={};for(const g in EX)EX[g].forEach(e=>GRP[e[0]]=g);
const DEF={Cardio:[1,'20–30 min'],Mobility:[1,'10 min'],Core:[3,'10–15']};
const cfg=n=>{const d=DEF[GRP[n]]||[3,'8–12'];return Object.assign({s:d[0],r:d[1]},S.cfg[n])};
const FOODS=RAW.split('\n').map(l=>{const[n,s,k,p]=l.split('|');return{n:n.split('/')[0],a:n.toLowerCase().split('/'),s,k:+k,p:+p}});
const BIGF=(typeof BIG!='undefined'?BIG:[]).map(([n,s,k,p])=>({n,a:[n.toLowerCase()],s,k,p}));
const staples=()=>S.custom.concat(FOODS);
const allFoods=()=>S.custom.concat(FOODS,BIGF);

// ---------- Calendar and workouts ----------
let offset=0,cur=new Date(),editing=false;
function calendar(){
 const start=new Date();start.setDate(start.getDate()-(start.getDay()+6)%7+offset*7);
 const days=[...Array(7)].map((_,i)=>{const d=new Date(start);d.setDate(start.getDate()+i);return d});
 const f=d=>d.toLocaleDateString('en-US',{month:'short',day:'numeric'});
 $('range').textContent=f(days[0])+' to '+f(days[6]);
 $('week').innerHTML='';
 days.forEach(d=>{const p=plan()[d.getDay()],b=document.createElement('button');
  b.className='day'+(key(d)==key(cur)?' on':'');
  b.innerHTML=`<span>${esc(p.t)}<small>${esc(p.w)}</small></span><span>${d.toLocaleDateString('en-US',{weekday:'short'})} ${d.getDate()}${key(d)==key(new Date())?'<small>Today</small>':''}</span>`;
  b.onclick=()=>{cur=d;editing=false;calendar();if(innerWidth<760)$('detail').scrollIntoView()};$('week').append(b)});
 detail();
}
function detail(){
 const day=cur.getDay(),p=plan()[day],k=key(cur),done=S.done[k]||(S.done[k]={});
 $('mode').textContent=S.adv?'Mode: Advanced':'Mode: Simple';
 let h=`<div class="row"><h2 style="flex:1;margin:0">${esc(p.t)}, ${cur.toLocaleDateString('en-US',{weekday:'long'})}</h2><button id="ed">${editing?'Done':'Edit day'}</button></div>`;
 if(editing){
  const ok=w=>p.w=='Gym'?w!='h':p.w=='Home'?w!='g':true;
  const opts=Object.keys(EX).map(g=>{const o=EX[g].filter(e=>ok(e[1])).map(e=>`<option>${esc(e[0])}</option>`).join('');return o?`<optgroup label="${g}">${o}</optgroup>`:''}).join('');
  h+=`<div class="row"><label>Day name<input id="tn" value="${esc(p.t)}"></label><label>Where<select id="tw">${['Gym','Home','Rest'].map(w=>`<option${w==p.w?' selected':''}>${w}</option>`).join('')}</select></label></div><div class="row"><label>Add an exercise<select id="px">${opts}</select></label><button id="addx" class="go">Add</button></div>`;
 }else if(!S.adv&&p.w=='Gym')h+='<p class="note">Start with 2 sets for two weeks. Stop with about 2 good reps left, and add weight once every set reaches the top of the rep range.</p>';
 if(!p.ex.length)h+='<p>No workout today. Rest is part of the plan.</p>';
 p.ex.forEach((x,i)=>{const g=GRP[x],c=cfg(x),w=!['Cardio','Mobility'].includes(g)&&(S.adv||g!='Core');
  h+=`<div class="ex${w||editing?'':' w1'}"><label><input type="checkbox" data-i="${i}" ${done[i]?'checked':''}><span>${esc(x)}${S.adv?'':`<br><small class="note">${c.s} × ${esc(c.r)}</small>`}</span></label>${editing?`<button data-rm="${i}">Remove</button>`:w?`<input type="number" inputmode="decimal" placeholder="lb" aria-label="Weight for ${esc(x)}" data-x="${esc(x)}" value="${esc(S.lifts[x]||'')}">`:''}`;
  if(S.adv)h+=`<div class="sub"><input type="number" min="1" inputmode="numeric" aria-label="Sets" data-s="${esc(x)}" value="${c.s}"><input aria-label="Reps" data-r="${esc(x)}" value="${esc(c.r)}"></div>`;
  h+='</div>'});
 if(editing)h+='<p><button id="rst">Reset this day to the default</button></p>';
 $('detail').innerHTML=h;
}
$('detail').onchange=e=>{const t=e.target,x=t.dataset,k=key(cur),p=plan()[cur.getDay()];
 if(x.x!==undefined){S.lifts[x.x]=t.value;const h=S.hist[x.x]||(S.hist[x.x]=[]),w=+t.value,l=h[h.length-1];if(w>0){if(l&&l.d==k)l.w=w;else h.push({d:k,w})}}
 else if(x.i!==undefined)(S.done[k]||(S.done[k]={}))[x.i]=t.checked;
 else if(x.s!==undefined)(S.cfg[x.s]=S.cfg[x.s]||{}).s=Math.max(1,+t.value||3);
 else if(x.r!==undefined)(S.cfg[x.r]=S.cfg[x.r]||{}).r=t.value;
 else if(t.id=='tn')p.t=t.value||'Workout';
 else if(t.id=='tw'){p.w=t.value;if(p.w=='Rest')p.ex=[];calendar()}
 save()};
$('detail').onclick=e=>{const t=e.target,x=t.dataset,p=plan()[cur.getDay()],k=key(cur);
 if(t.id=='ed'){editing=!editing;calendar();return}
 if(x.rm!==undefined){p.ex.splice(+x.rm,1);S.done[k]={}}
 else if(t.id=='addx'){const v=$('px').value;if(!v||p.ex.includes(v))return;p.ex.push(v)}
 else if(t.id=='rst'){S.plan[cur.getDay()]=copy(PLAN[cur.getDay()]);S.done[k]={}}
 else return;
 save();detail()};
$('prev').onclick=()=>{offset--;editing=false;calendar()};$('next').onclick=()=>{offset++;editing=false;calendar()};
$('mode').onclick=()=>{S.adv=!S.adv;save();detail()};

// ---------- Targets ----------
function targets(){
 const m=S.me,bmr=10*m.lb/2.2046+6.25*(m.ft*12+m.inch)*2.54-5*m.age+(m.sex=='M'?5:-161),tdee=bmr*(m.act||1.375);
 let kc=tdee,pm=.7;
 if(m.age>=18){if(m.goal=='lose')kc=Math.max(tdee-350,bmr,m.sex=='M'?1500:1200);if(m.goal=='gain'){kc=tdee+250;pm=.8}}
 return{kc:Math.round(kc/10)*10,pr:m.age<18?0:Math.round(m.lb*pm)};
}

// ---------- Food ----------
const NUM={a:1,an:1,one:1,two:2,three:3,four:4,five:5,six:6,half:.5};
function estimate(text){
 let kc=0,pr=0,hits=[],miss=[];
 const list=staples().flatMap(f=>f.a.map(a=>[a,f])).sort((x,y)=>y[0].length-x[0].length);
 text.toLowerCase().replace(/(\d+)\s*\/\s*(\d+)/g,(m,a,b)=>a/b).split(/,|\+|&|\band\b|\bwith\b|\n/).forEach(part=>{
  if(!part.trim())return;
  const m=part.match(/\d*\.?\d+|\b(half|one|two|three|four|five|six|an|a)\b/),n=m?(NUM[m[0]]??+m[0]):1;
  const oz=part.match(/(\d*\.?\d+)\s*(oz|ounce)/);
  let rest=part,first=true;
  list.forEach(([a,f])=>{const r=new RegExp('\\b'+a.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(es|s)?\\b');
   if(!r.test(rest))return;rest=rest.replace(r,' ');
   let q=first?n:1;first=false;
   const so=f.s.match(/^(\d+) oz/);if(oz&&so)q=oz[1]/so[1];
   kc+=f.k*q;pr+=f.p*q;hits.push((+q.toFixed(2))+' × '+f.n.toLowerCase())});
  if(first)miss.push(part.trim());
 });
 return{kc:Math.round(kc),pr:Math.round(pr),hits,miss};
}
let today=key(new Date()),pick=null;
function food(){
 today=key(new Date());
 S.meals=S.meals[today]?{[today]:S.meals[today]}:{};
 const list=S.meals[today]||[],t=S.me?targets():{kc:0,pr:0};
 const kc=list.reduce((a,m)=>a+m.kc,0),pr=list.reduce((a,m)=>a+m.pr,0);
 $('totals').innerHTML=`<h2>Today</h2><div class="big">${kc}</div><div>of about ${t.kc} calories</div><div class="bar"><i style="width:${Math.min(100,kc/t.kc*100||0)}%"></i></div><div>Protein: ${pr} g${t.pr?' of about '+t.pr+' g':''}</div>`+(S.me&&S.me.age<18?'<p class="note">Under 18: this is a maintenance estimate. Ask a doctor before cutting calories.</p>':'')+list.map((m,i)=>`<div class="ex" style="grid-template-columns:1fr auto"><span>${esc(m.d)}<br><small class="note">${m.kc} cal, ${m.pr} g protein</small></span><button data-i="${i}">Remove</button></div>`).join('');
 $('mine').innerHTML=S.custom.map((f,i)=>`<div class="ex" style="grid-template-columns:1fr auto"><span>${esc(f.n)}<br><small class="note">${f.k} cal, ${f.p} g per serving</small></span><button data-c="${i}">Delete</button></div>`).join('')||'<p class="note">Foods you save will show up here.</p>';
 chips();
}
function chips(){
 const t=$('desc').value.trim().toLowerCase(),tk=t.split(/\s+/).filter(Boolean),all=allFoods();
 let m;
 if(tk.length){const hit=f=>tk.every(w=>f.a.some(a=>a.includes(w)));
  m=[S.custom,FOODS,BIGF].flatMap(src=>src.filter(hit).sort((x,y)=>x.n.length-y.n.length)).slice(0,10)}
 else m=S.recent.map(n=>all.find(f=>f.n==n)).filter(Boolean);
 $('chips').innerHTML=m.map(f=>`<button data-n="${esc(f.n)}">${esc(f.n)} · ${esc(f.s)} · ${f.k} cal</button>`).join('')||(t?'<span class="note">No match. Type the numbers yourself or tap Estimate.</span>':'');
}
function fill(){const q=+$('qty').value||0;$('kc').value=Math.round(pick.k*q);$('pr').value=Math.round(pick.p*q)}
$('desc').oninput=()=>{pick=null;chips()};
$('qty').oninput=()=>{if(pick)fill()};
$('chips').onclick=e=>{const n=e.target.dataset.n;if(!n)return;pick=allFoods().find(f=>f.n==n);$('desc').value=pick.n;$('qty').value=1;fill();$('found').textContent='One serving: '+pick.s+'. Change servings if you had more or less.'};
$('est').onclick=()=>{const r=estimate($('desc').value);pick=null;$('qty').value=1;$('kc').value=r.kc||'';$('pr').value=r.kc?r.pr:'';
 $('found').textContent=(r.hits.length?'Counted: '+r.hits.join(', ')+'. ':'No foods recognized. Enter the numbers yourself. ')+(r.miss.length?'Not counted: '+r.miss.join(', ')+'.':'')};
$('add').onclick=()=>{const kc=+$('kc').value,pr=+$('pr').value,q=+$('qty').value;
 if(!(kc>0)){$('found').textContent='Pick a food or tap Estimate first, or enter calories.';return}
 food();const name=$('desc').value.trim()||'Meal';
 (S.meals[today]||(S.meals[today]=[])).push({d:name+(pick&&q!=1?' × '+q:''),kc,pr:Math.max(0,pr)});
 if(pick)S.recent=[pick.n].concat(S.recent.filter(n=>n!=pick.n)).slice(0,8);
 pick=null;['desc','kc','pr'].forEach(i=>$(i).value='');$('qty').value=1;$('found').textContent='';save();food()};
$('mk').onclick=()=>{const n=$('desc').value.trim(),kc=+$('kc').value,q=+$('qty').value||1;
 if(!n||!(kc>0)){$('found').textContent='Enter a name and calories first, then save.';return}
 S.custom=S.custom.filter(f=>f.n.toLowerCase()!=n.toLowerCase());
 S.custom.unshift({n,a:[n.toLowerCase()],s:'1 serving',k:Math.round(kc/q),p:Math.round((+$('pr').value||0)/q)});
 save();food();$('found').textContent='Saved “'+n+'” as one serving.'};
$('totals').onclick=e=>{const i=e.target.dataset.i;if(i===undefined)return;(S.meals[today]||[]).splice(i,1);save();food()};
$('mine').onclick=e=>{const i=e.target.dataset.c;if(i===undefined)return;S.custom.splice(i,1);save();food()};

// ---------- Progress ----------
function prog(){
 $('weights').innerHTML=Object.entries(S.weights).reverse().map(([d,w])=>`<div class="row"><span style="flex:1">${esc(d)}</span><b>${esc(w)} lb</b></div>`).join('')||'<p class="note">No weigh-ins yet.</p>';
 $('lifts').innerHTML=Object.keys(S.hist).filter(n=>S.hist[n].length).map(n=>{const h=S.hist[n],b=Math.max(...h.map(x=>x.w));return `<div class="row"><span style="flex:1">${esc(n)}</span><span>${h[h.length-1].w} lb <small class="note">best ${b}</small></span></div>`}).join('')||'<p class="note">Enter a weight next to an exercise to start your lift history.</p>';
}
$('addw').onclick=()=>{const w=+$('bw').value;if(!(w>0))return;S.weights[key(new Date())]=w;if(S.me)S.me.lb=w;$('bw').value='';save();prog();food()};
$('exp').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='workout-backup.json';a.click()};
$('imp').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||typeof d!='object')throw 0;Object.assign(S,d);save();location.reload()}catch(x){alert('That file could not be read.')}};r.readAsText(f)};

// ---------- Setup, tabs, startup ----------
function setup(){const m=S.me||{};$('ft').value=m.ft||'';$('in').value=m.inch??'';$('lb').value=m.lb||'';$('age').value=m.age||'';$('sex').value=m.sex||'F';$('goal').value=m.goal||'lose';$('act').value=m.act||1.375;$('setup').hidden=false}
$('edit').onclick=setup;
$('save').onclick=()=>{const me={ft:+$('ft').value,inch:+$('in').value,lb:+$('lb').value,age:+$('age').value,sex:$('sex').value,goal:$('goal').value,act:+$('act').value};
 if(!(me.ft>=3&&me.ft<=7&&me.inch>=0&&me.inch<12&&me.lb>=70&&me.lb<=600&&me.age>=13&&me.age<=100)){$('err').textContent='Check your entries: height in feet and inches, weight in pounds, and age 13 or older.';return}
 if(me.age<18)me.goal='maintain';
 S.me=me;save();$('setup').hidden=true;food()};
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('on',x==b));['cal','food','prog'].forEach(id=>$(id).hidden=id!=b.dataset.t);scrollTo(0,0)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&today!=key(new Date())){cur=new Date();offset=0;calendar();food()}});
setInterval(()=>{if(today!=key(new Date()))food()},60000);
calendar();food();prog();if(!S.me||!S.me.sex)setup();
