/* Shared by every page. PAGE is empty on the homepage. */
const PAGE=document.body.dataset.page||'',$=id=>document.getElementById(id);
const WA='https://wa.me/97433350520';
const EN={demo:"Concept preview proposed for Estidama Training Center. Not officially live.",
nTr:"Trainers",nNews:"News",nGal:"Gallery",menu:"Menu",mHome:"Home",mHomeS:"About us and our vision",mProg:"Upcoming programs",mProgS:"Register your interest",mTr:"Trainers",mTrS:"Estidama program experts",mSvc:"Trainer services",mSvcS:"Accreditation, membership, halls",mNews:"News & articles",mNewsS:"The latest from Estidama",mGal:"Media gallery",mGalS:"Photos from our workshops",mImp:"Your impact",mImpS:"Calculate your training reach",mStory:"Our story & partners",mStoryS:"The Estidama community",mContact:"Contact us",mContactS:"On the Doha Corniche",mWa:"WhatsApp",trTag:"Trainers",trH:"Experts who make trainers.",trP:"The trainers and experts who led the workshops of the Estidama Professional Training Program. Tap any trainer to see the workshops they delivered.",joinP:"A trainer who wants to join the Estidama community?",joinB:"Apply for trainer accreditation",nwTag:"News & articles",nwH:"What's happening at Estidama.",glTag:"Media gallery",glH:"Moments from our workshops.",glP:"From Estidama program sessions and events in Doha. Tap any photo to enlarge it.",glMore:"More photos and videos on Instagram",read:"Read the story",ledBy:"Led by",nextArt:"Next story",share:"Share",copied:"Link copied",back:"Back to news",readIg:"View on Instagram",newB:"New",sessions:"Workshops led",photo:"Photo",nProg:"Programs",nImpact:"Your impact",nSvc:"Trainer services",nStory:"Our story",nContact:"Contact",ctaS:"Join a program",
eyebrow:"Accredited by Qatar's Ministry of Education and Higher Education",h1a:"We prepare the trainer…",h1b:"who prepares others.",
lede:"At Estidama, training doesn't stop with you. We equip you with real skills and recognised credentials, so your impact reaches your team, your organisation and your community. That's how knowledge becomes sustainable.",
cta1:"Explore upcoming programs",cta2:"Calculate your impact",t1:"In collaboration with ICF Doha Chapter",t2:"On the Doha Corniche",
s1:"Learn",s2:"Master",s3:"Train",s4:"Inspire others",loopCap:"Our vision: sustainable talent that develops more talent",
n1:"followers learning with us on Instagram",n2:"posts of free training content",n3:"cohorts of the Estidama train-the-trainer program",n4:"hours a day, 9 AM to 9 PM",
pTag:"Upcoming programs",pH:"Choose the next step in your path.",pP:"Programs led by accredited experts, in person on the Corniche or online. Register your interest and our team will send you the details and dates.",
fAll:"All",fCoach:"Coaching",fTtt:"Train the trainer",fSkills:"Skills",fTech:"Technology",fFamily:"Family",
pNote:"Dates are announced first on our social accounts. Register your interest to hear before everyone else.",
iTag:"Impact calculator",iH:"One trainer… how many people does their impact reach?",iP:"This is Estidama in one idea. When you train to train others, your impact multiplies generation after generation. Try it yourself.",
iPer:"Each trainer trains",iGen:"Generations",g1:"1",g2:"2",g3:"3",g4:"4",iTotal:"people reached by your training",
sTag:"Services for trainers and organisations",sH:"Accreditation, membership and training halls. All in one place.",sP:"Pick a service, fill in a few details, and your request reaches us instantly on WhatsApp.",
send:"Send request on WhatsApp",stTag:"Our story",stH:"A team that believes training is a mission.",
stP:"We are a team that believes in change through building people's skills and abilities, and that training is one of the most powerful ways to change individuals and society. We set out to achieve our vision through the Estidama Professional Training program.",
y1:"2022",y1h:"Estidama Training Center launches",y1p:"With one clear vision: sustainable talent that develops more talent.",
y2:"2024",y2h:"Third cohort of the Estidama program",y2p:"Hands-on specialist sessions, including media-appearance training with broadcaster Marwa Saleh.",
y3:"November 2026",y3h:"Collaboration with ICF Doha Chapter",y3p:"To support professional coaching culture and deliver programs to international professional standards.",
y4:"December 2026",y4h:"Partnership with Shareek International Training Center, Oman",y4p:"A step toward deeper collaboration to grow the coaching profession in the region.",
qText:"A highly professional centre, transparent about the details of every program, with excellent, motivating communication. And a lively, easy-to-reach location on the Corniche.",qCite:"From Estidama's reviews on Google Maps",
paTag:"Partners and organisations we've worked with",pa1:"ICF Doha Chapter",pa2:"Shareek International Training Center, Oman",pa3:"Qatar University",pa4:"Community College of Qatar",pa5:"Qatar Red Crescent",pa6:"Ministry of Culture and Sports",pa7:"Ministry of Administrative Development, Labour & Social Affairs",pa8:"Ministry of Education & Higher Education",
cTag:"Visit us",cH:"On the Doha Corniche, ready for you.",cP:"Reach us however suits you. WhatsApp gets the fastest reply.",cWa:"WhatsApp",cPhone:"Centre phone",cMail:"Email",cHours:"Daily, 9 AM to 9 PM",
dir:"Get directions in Google Maps",foot:"© 2026 Estidama Training Center. Doha, Qatar.",openYes:"Open now",openNo:"Closed now · opens 9 AM",
regInterest:"Register interest",price:"Price",mode:"Format",trainer:"Trainer",inPerson:"In person",remote:"Online",workshop:"Workshop",cohort:"Cohort-based",
msgProg:"Hello Estidama, I'd like to register my interest in:",name:"Full name",namePh:"Your name",org:"Organisation (optional)",orgPh:"Where you work",details:"Details",detailsPh:"Anything we should know",
date:"Preferred date",people:"Attendees",dur:"Duration",half:"Half day",full:"Full day",multi:"Several days",specialty:"Specialty / title",specialtyPh:"e.g. Leadership, Coaching",
msgSvc:"Hello Estidama, I'd like to request:",errName:"Please add your name.",
crumb:"Home",more:"Keep exploring",backP:"Back"};
const AR={};document.querySelectorAll('[data-t]').forEach(e=>AR[e.dataset.t]=e.textContent);
Object.assign(AR,{openYes:"مفتوح الآن",openNo:"مغلق الآن · نفتح 9 صباحاً",regInterest:"سجّل اهتمامك",price:"الرسوم",mode:"النمط",trainer:"المدرب",inPerson:"حضوري",remote:"عن بُعد",workshop:"ورشة عمل",cohort:"دفعة تدريبية",
msgProg:"مرحباً استدامة، أرغب في تسجيل اهتمامي في:",name:"الاسم الكامل",namePh:"اسمك",org:"جهة العمل (اختياري)",orgPh:"أين تعمل",details:"تفاصيل",detailsPh:"أي معلومة تود إضافتها",
date:"التاريخ المفضل",people:"عدد الحضور",dur:"المدة",half:"نصف يوم",full:"يوم كامل",multi:"عدة أيام",specialty:"التخصص / المسمى",specialtyPh:"مثال: القيادة، الكوتشينج",
msgSvc:"مرحباً استدامة، أرغب في طلب:",errName:"يرجى كتابة الاسم.",read:"اقرأ الخبر",ledBy:"قدّم الورشة",nextArt:"الخبر التالي",share:"مشاركة",copied:"تم نسخ الرابط",readIg:"شاهد على إنستغرام",newB:"جديد",sessions:"الورش التي قدّمها"});
let L='ar';const T=k=>(L==='ar'?AR:EN)[k]||k;

/* ---------- programs ---------- */
const PROGS=[
 {k:'coach',kindAr:'كوتشينج',kindEn:'Coaching',ar:'برنامج الكوتش المحترف ACC',en:'ACC Professional Coach Program',
  dAr:'تأهيل وفق كفاءات الاتحاد الدولي للكوتشينج (ICF)، مع تطبيق على جلسات فعلية ومراجعة للأداء، لبناء أساس مهني واضح في الكوتشينج.',
  dEn:'Training built on the International Coaching Federation (ICF) competencies, with real practice sessions and performance review, for a solid professional foundation in coaching.',
  mode:'inPerson',price:'13,000',tAr:'',tEn:''},
 {k:'ttt',kindAr:'إعداد المدربين',kindEn:'Train the trainer',ar:'برنامج استدامة للتدريب الاحترافي',en:'Estidama Professional Training Program',
  dAr:'برنامجنا الأساسي لإعداد المدربين: جلسات تطبيقية تشمل مهارات التقديم، والظهور الإعلامي، وتصميم الحقائب التدريبية. الدفعة القادمة قريباً.',
  dEn:'Our flagship train-the-trainer program: hands-on sessions covering delivery, media appearance and training-material design. Next cohort coming soon.',
  mode:'cohort',price:'',tAr:'',tEn:''},
 {k:'tech',kindAr:'تقنية',kindEn:'Technology',ar:'أساسيات الذكاء الاصطناعي – المستوى التأسيسي',en:'AI Fundamentals – Foundation Level',
  dAr:'تعلّم كتابة الأوامر الدقيقة، والبحث وتحليل المعلومات، وإنشاء المحتوى والصور، وإعداد العروض والمستندات.',
  dEn:'Learn to write precise prompts, research and analyse information, create content and images, and build presentations and documents.',
  mode:'remote',price:'',tAr:'د. عيسى الحر',tEn:'Dr. Issa Al-Hurr'},
 {k:'skills',kindAr:'مهارات',kindEn:'Skills',ar:'ورشة الثقة في الإلقاء',en:'Confident Public Speaking Workshop',
  dAr:'المشاعر طبيعية، لكن الثقة في الإلقاء مهارة تُدرَّب وتُصقل. نحوّل رهبة الكلمة إلى حضور يفرض نفسه.',
  dEn:'Nerves are natural, but confident speaking is a skill you can train. Turn stage fright into real presence.',
  mode:'workshop',price:'',tAr:'الخبيرة رشيدة مزكاني',tEn:'Rashida Mazkani'},
 {k:'family',kindAr:'الأسرة',kindEn:'Family',ar:'أبناؤك مصدر التأثير',en:'Raising Teens Who Influence',
  dAr:'مع بداية المراهقة تتسع دائرة المؤثرات في حياة الأبناء. برنامج يساعد الأسرة على تمكين أبنائها من التأثير الإيجابي بدل التأثّر.',
  dEn:'As adolescence begins, more voices shape your children. A program that helps families empower teens to influence positively, not just be influenced.',
  mode:'workshop',price:'',tAr:'',tEn:''},
 {k:'coach',kindAr:'كوتشينج',kindEn:'Coaching',ar:'جلسة كوتشينج فردية',en:'One-to-one Coaching Session',
  dAr:'جلسة خاصة مع كوتش معتمد لتحديد أهدافك المهنية أو الشخصية ووضع خطة عملية لتحقيقها.',
  dEn:'A private session with an accredited coach to define your professional or personal goals and build a practical plan.',
  mode:'inPerson',price:'',tAr:'',tEn:''}
];
const ICONS={mode:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
trainer:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="7" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/></svg>',
arrow:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>'};
let filter='all';
function renderProgs(anim){const box=$('progs');if(!box)return;box.innerHTML='';
PROGS.forEach((p,i)=>{if(filter!=='all'&&p.k!==filter)return;const el=document.createElement('article');el.className='prog'+(anim?' enter':'');el.style.animationDelay=(anim?i*60:0)+'ms';
const t=L==='ar'?p.tAr:p.tEn;
el.innerHTML='<span class="kind k-'+p.k+'">'+(L==='ar'?p.kindAr:p.kindEn)+'</span><h3>'+(L==='ar'?p.ar:p.en)+'</h3><p>'+(L==='ar'?p.dAr:p.dEn)+'</p>'+
'<div class="meta"><span>'+ICONS.mode+T(p.mode)+'</span>'+(t?'<span>'+ICONS.trainer+t+'</span>':'')+(p.price?'<span class="price">'+p.price+(L==='ar'?' ر.ق':' QAR')+'</span>':'')+'</div>'+
'<button class="go" type="button">'+T('regInterest')+ICONS.arrow+'</button>';
el.querySelector('.go').onclick=()=>window.open(WA+'?text='+encodeURIComponent(T('msgProg')+'\n'+(L==='ar'?p.ar:p.en)),'_blank','noopener');box.appendChild(el)})}
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{filter=b.dataset.f;document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));renderProgs(true)});

/* ---------- services ---------- */
const SVCS=[
 {id:'trainer',ar:['طلب اعتماد مدرب','للمدربين الراغبين في الاعتماد من استدامة'],en:['Trainer accreditation','For trainers seeking Estidama accreditation'],icon:'★',fields:['name','specialty','details']},
 {id:'material',ar:['اعتماد مادة تدريبية','اعتماد الحقائب والمواد التدريبية'],en:['Training-material accreditation','Accreditation for training kits and materials'],icon:'▤',fields:['name','specialty','details']},
 {id:'program',ar:['اعتماد برنامج أو مبادرة','للجهات والمبادرات التدريبية'],en:['Program or initiative accreditation','For organisations and training initiatives'],icon:'◎',fields:['name','org','details']},
 {id:'member',ar:['عضوية استدامة','انضم لمجتمع المدربين المعتمدين'],en:['Estidama membership','Join our community of accredited trainers'],icon:'∞',fields:['name','specialty']},
 {id:'renew',ar:['تجديد بطاقة المدرب','تجديد بطاقة المدرب المعتمد من استدامة'],en:['Renew trainer card','Renew your Estidama trainer card'],icon:'↻',fields:['name']},
 {id:'hall',ar:['حجز قاعة تدريبية','قاعات مجهّزة على كورنيش الدوحة'],en:['Book a training hall','Equipped halls on the Doha Corniche'],icon:'▦',fields:['name','org','date','people','dur']}
];
let svc=SVCS.find(x=>'#'+x.id===location.hash)||SVCS[0];
function field(f){const lab=T(f==='people'?'people':f==='dur'?'dur':f);
if(f==='dur')return '<label class="fld"><span>'+lab+'</span><select data-f="dur"><option>'+T('half')+'</option><option>'+T('full')+'</option><option>'+T('multi')+'</option></select></label>';
if(f==='date')return '<label class="fld"><span>'+lab+'</span><input type="date" data-f="date"></label>';
if(f==='people')return '<label class="fld"><span>'+lab+'</span><input type="number" min="1" max="200" value="20" data-f="people"></label>';
if(f==='details')return '<label class="fld"><span>'+lab+'</span><textarea rows="3" data-f="details" placeholder="'+T('detailsPh')+'"></textarea></label>';
return '<label class="fld"><span>'+lab+'</span><input type="text" data-f="'+f+'" placeholder="'+T(f+'Ph')+'"></label>'}
function renderSvc(anim){const list=$('svcList');if(!list)return;list.innerHTML='';
SVCS.forEach(s=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed',s===svc?'true':'false');const x=L==='ar'?s.ar:s.en;
b.innerHTML='<i aria-hidden="true">'+s.icon+'</i><span>'+x[0]+'<small>'+x[1]+'</small></span>';b.onclick=()=>{svc=s;renderSvc(true)};list.appendChild(b)});
const x=L==='ar'?svc.ar:svc.en,fs=svc.fields,body=document.getElementById('svcBody');
let html='<h3>'+x[0]+'</h3><p class="d">'+x[1]+'</p>';
const small=fs.filter(f=>['date','people','dur'].includes(f));
fs.filter(f=>!small.includes(f)).forEach(f=>html+=field(f));
if(small.length){html+='<div class="row">'+small.slice(0,2).map(field).join('')+'</div>'+(small[2]?field(small[2]):'')}
html+='<p class="err" style="color:#ffb3b3;font-size:14px;min-height:1em"></p>';
body.innerHTML='<div class="'+(anim?'swap':'')+'">'+html+'</div>'}
if($('svcForm'))$('svcForm').onsubmit=e=>{e.preventDefault();const v={};document.querySelectorAll('#svcBody [data-f]').forEach(i=>v[i.dataset.f]=i.value.trim());
if(!v.name){document.querySelector('#svcBody .err').textContent=T('errName');return}
const x=L==='ar'?svc.ar:svc.en;const lines=[T('msgSvc')+' '+x[0]];
Object.entries(v).forEach(([k,val])=>{if(val)lines.push(T(k)+': '+val)});
window.open(WA+'?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener')};

/* ---------- infinity runner ---------- */
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if($('inf')){const path=document.getElementById('inf'),runner=document.getElementById('runner'),len=path.getTotalLength();
const nodes=[...document.querySelectorAll('.loop .node')];
nodes.forEach(n=>{const p=path.getPointAtLength(len*parseFloat(n.dataset.at));n.setAttribute('transform','translate('+p.x+' '+p.y+')')});
path.style.strokeDasharray=len;path.style.strokeDashoffset=reduce?0:len;
if(!reduce){path.animate([{strokeDashoffset:len},{strokeDashoffset:0}],{duration:2200,easing:'cubic-bezier(.6,.1,.2,1)',fill:'forwards'})}
let t0=null;function step(ts){if(!t0)t0=ts;const f=((ts-t0)/9000)%1;const p=path.getPointAtLength(len*f);runner.setAttribute('cx',p.x);runner.setAttribute('cy',p.y);
nodes.forEach(n=>{const a=parseFloat(n.dataset.at);const d=(f-a+1)%1;n.classList.toggle('on',d<.22)});requestAnimationFrame(step)}
if(!reduce)setTimeout(()=>requestAnimationFrame(step),1600);else nodes.forEach(n=>n.classList.add('on'))}

/* ---------- impact rings ---------- */
const per=document.getElementById('per'),perOut=document.getElementById('perOut'),totalEl=document.getElementById('total'),svg=document.getElementById('rings');
let gens=3,shown=0;
function fmt(n){return new Intl.NumberFormat('en-US').format(n)}
function countTo(el,to,dur){const from=shown;const st=performance.now();if(reduce){el.textContent=fmt(to);shown=to;return}
function f(now){const k=Math.min(1,(now-st)/dur);const e=1-Math.pow(1-k,3);const v=Math.round(from+(to-from)*e);el.textContent=fmt(v);if(k<1)requestAnimationFrame(f);else shown=to}requestAnimationFrame(f)}
function drawRings(){if(!svg)return;const n=+per.value;perOut.textContent=fmt(n);let total=0,html='';const R=[0,70,135,195,245],cols=['#6C0D37','#8F2357','#2C9A63','#007E43'];
html+='<circle cx="0" cy="0" r="22" fill="#6C0D37"/><text x="0" y="6" text-anchor="middle" font-size="15" font-weight="700" fill="#fff" font-family="Readex Pro">'+(L==='ar'?'أنت':'You')+'</text>';
for(let g=1;g<=gens;g++){const count=Math.pow(n,g);total+=count;const vis=Math.min(count,[0,20,70,130,180][g]);
html+='<circle class="ring" r="'+R[g]+'"/>';
for(let i=0;i<vis;i++){const a=(i/vis)*Math.PI*2+g*.3;const x=Math.cos(a)*R[g],y=Math.sin(a)*R[g];const r=[0,9,5.5,4,3][g];
html+='<circle class="dot" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r+'" fill="'+cols[g-1]+'" style="animation-delay:'+(g*180+i*(500/vis)).toFixed(0)+'ms"/>'}}
svg.innerHTML=html;countTo(totalEl,total,900)}
if(per)per.addEventListener('input',drawRings);
document.querySelectorAll('#gens button').forEach(b=>b.onclick=()=>{gens=+b.dataset.g;document.querySelectorAll('#gens button').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));drawRings()});

/* ---------- open now (Doha 9–21) ---------- */
function openNow(){if(!$('openNow'))return;const h=+new Intl.DateTimeFormat('en-GB',{hour:'numeric',hour12:false,timeZone:'Asia/Qatar'}).format(new Date());const o=h>=9&&h<21;
const el=document.getElementById('openNow');el.className='open-now '+(o?'yes':'no');el.querySelector('span').textContent=T(o?'openYes':'openNo')}
setInterval(openNow,60000);

/* ---------- count-up band + reveal ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;io.unobserve(el);
if(el.dataset.count){const to=+el.dataset.count,suf=el.dataset.suffix||'';const st=performance.now();
(function f(now){const k=Math.min(1,(now-st)/1400),v=Math.round(to*(1-Math.pow(1-k,3)));el.textContent=fmt(v)+suf;if(k<1&&!reduce)requestAnimationFrame(f);else el.textContent=fmt(to)+suf})(st)}
else el.classList.add('in');if(el.id==='impact-anchor')drawRings()}),{threshold:.25});
document.querySelectorAll('[data-count],.reveal').forEach(el=>io.observe(el));
const ringIO=new IntersectionObserver(es=>{if(es[0].isIntersecting){ringIO.disconnect();drawRings()}},{threshold:.3});if(svg){if(PAGE)drawRings();else ringIO.observe(svg)}


/* ---------- articles (Estidama's own news, hosted on this site) ---------- */
const ARTS={
shareek:{nw:1,d:['ديسمبر 2026','Dec 2026'],brand:'shareek',ig:1,t:['شراكة مع مركز شريك التدريب الدولي في سلطنة عُمان','Partnership with Shareek International Training Center, Oman'],
 p:{ar:['وقّع مركز استدامة للتدريب شراكة مع مركز شريك التدريب الدولي في سلطنة عُمان، في خطوة نحو مزيد من التعاون الإقليمي لتطوير مهنة الكوتشينج.','تفتح هذه الشراكة الباب أمام برامج مشتركة وتبادل للخبرات بين المدربين في قطر وعُمان.'],
 en:['Estidama Training Center has partnered with Shareek International Training Center in the Sultanate of Oman, a step towards closer regional cooperation in professional coaching.','The partnership opens the way to joint programs and an exchange of experience between trainers in Qatar and Oman.']}},
icf:{nw:1,d:['نوفمبر 2026','Nov 2026'],brand:'partners/icf-doha.png',ig:1,t:['تعاون مع الاتحاد الدولي للكوتشينج – فرع الدوحة','Collaboration with ICF Doha Chapter'],
 p:{ar:['أعلن مركز استدامة للتدريب عن تعاونه مع الاتحاد الدولي للكوتشينج – فرع الدوحة، لدعم ثقافة الكوتشينج الاحترافي في قطر.','يهدف التعاون إلى تقديم برامج وفق المعايير المهنية الدولية، وفتح مسارات أوضح للمدربين الراغبين في الاعتماد الدولي.'],
 en:['Estidama Training Center announced a collaboration with the International Coaching Federation (ICF) Doha Chapter to support professional coaching culture in Qatar.','The collaboration aims to deliver programs built on international professional standards, with clearer paths for trainers seeking international accreditation.']}},
dialog:{d:['25 أغسطس 2024','25 Aug 2024'],img:'media/n1.jpg',t:['جلسة حوار مفتوحة مع المدربين','An open dialogue session with the trainers'],
 p:{ar:['ضمن جلسات برنامج استدامة للتدريب الاحترافي، نُفّذت جلسة حوار مفتوحة بحضور جميع مدربي البرنامج، لمناقشة خطوات الاجتياز وفرق العمل وخطوات تقديم العرض النهائي.','ثم ناقش الحضور الأسئلة الأساسية: ماذا بعد اجتياز برنامج استدامة؟ كيف يمكن للمدرب الانطلاق؟ ما شراكات برنامج استدامة في المجتمع؟ كيف سيتم التسويق للمدربين؟ كيف يمكن اعتماد الشهادات؟ وما خطوات تعزيز دور المدربين في المجتمع؟ وغيرها من الأسئلة التي طرحها المتدربون.','وفي ختام الجلسة التُقطت صورة جماعية لجميع الحضور.'],
 en:['As part of the Estidama Professional Training Program, an open dialogue session was held with all of the program\'s trainers to discuss the steps to graduate, the work teams, and how to present the final project.','The group then discussed the key questions: what comes after the Estidama program? How does a new trainer get started? What partnerships does the program have in the community? How will trainers be marketed? How are certificates accredited? And how can trainers play a bigger role in society?','The session ended with a group photo of everyone who attended.']}},
media:{d:['7 أغسطس 2024','7 Aug 2024'],img:'media/n2.jpg',t:['الظهور الإعلامي مع الإعلامية مروة صالح','Media appearance training with Marwa Saleh'],
 p:{ar:['ضمن جلسات برنامج استدامة، نُفّذت جلسة متخصصة في الظهور الإعلامي، درّبت فيها الإعلامية مروة صالح المدربين من خلال تجربة عملية لجلسات الحوار والنقاش الإعلامي.','وتم خلالها تقييم ردود الأفعال، وتحديد خطوات الظهور الإعلامي المناسب لكل متدرب حسب مجال تخصصه.','وصف المتدربون التجربة بأنها منحتهم دفعة إعلامية كبيرة للوقوف أمام الكاميرا والحوار المباشر مع وسائل الإعلام بمختلف أنواعها.'],
 en:['As part of the Estidama program, a specialist session on media appearance was held. TV presenter Marwa Saleh trained the participants through hands-on interview and panel-debate practice.','Each participant\'s reactions were assessed, and the right approach to media appearances was set out for each person according to their field.','Participants said the session gave them a real boost in confidence for standing in front of the camera and speaking directly with every kind of media.']}},
mulla:{d:['1 أغسطس 2024','1 Aug 2024'],img:'media/n3.jpg',t:['زيارة الفنانة مريم الملا لبرنامج استدامة 3','Artist Maryam Al-Mulla visits Estidama 3'],
 p:{ar:['يتشرف برنامج استدامة باستضافة كوادر مميزة من دولة قطر ضمن ساعات التدريب، لينقلوا تجاربهم وخبراتهم إلى المتدربين.','وفي هذا الإطار استضاف البرنامج الفنانة مريم الملا في لقاء مميز، تحدثت فيه عن تجربتها في الرسم وكيف حوّلته من هواية إلى احتراف، ثم إلى تدريب الآخرين على هذا الإبداع.','كما أشادت بدورة إعداد المدربين التي اجتازتها بإشراف د. عيسى الحر، وبأثرها الكبير في مسيرتها التدريبية.'],
 en:['The Estidama program regularly hosts distinguished people from Qatar during its training hours to share their experience with participants.','As part of this, the program welcomed artist Maryam Al-Mulla, who spoke about how she turned drawing from a hobby into a profession, and then into training others.','She also praised the Training of Trainers course she completed under Dr. Issa Al-Hurr, and the big difference it made to her work as a trainer.']}},
games:{d:['28 يوليو 2024','28 Jul 2024'],img:'media/n4.jpg',t:['الألعاب التدريبية: الواقعية والإلكترونية','Training games, live and digital'],
 p:{ar:['انطلق اليوم الحادي عشر من برنامج استدامة بجلساته الثلاث تحت عنوان «الألعاب التدريبية»، بقيادة المدربة سارة بوجسوم والمدربة فاطمة الشروقي.','استعرضت الورشة مجموعة من الألعاب التدريبية الواقعية والافتراضية والإلكترونية، وطُبّقت مباشرة مع المتدربين مع تحديد نوع كل لعبة واحتياجاتها.'],
 en:['Day eleven of the Estidama program, across its three sessions, was titled "Training games" and led by trainers Sara Bu Jassoum and Fatima Al-Shorouqi.','The workshop showed a range of live, virtual and digital training games. Participants played each one on the spot and worked out what kind of game it is and what it needs to run.']}},
summer:{d:['16 يوليو 2024','16 Jul 2024'],img:'media/n5.jpg',t:['استدامة يشارك في «صيفك غير 5»','Estidama joins "Saifak Ghair 5"'],
 p:{ar:['يشارك مدربو برنامج استدامة للتدريب الاحترافي في تنفيذ ورش ودورات برنامج «صيفك غير 5» الذي تنظمه جمعية قطر الخيرية خلال الفترة من 7 إلى 31 يوليو 2024.','يضم البرنامج الصيفي مهارات حياتية، وبرامج رياضية، وأسس البروتوكول، وتحفيز الخيال بالقصص، وتنمية القدرات اللغوية والتعبيرية، ورحلات ترفيهية، بما يعزز مهارات بناء الشخصية لدى المشاركين.'],
 en:['Trainers from the Estidama Professional Training Program are delivering workshops and courses in "Saifak Ghair 5", Qatar Charity\'s summer program, running from 7 to 31 July 2024.','The program covers life skills, sports, the basics of protocol, storytelling to spark imagination, language and self-expression skills, and leisure trips, all helping participants build character.']}},
charisma:{d:['14 يوليو 2024','14 Jul 2024'],img:'media/n6.jpg',t:['صناعة كاريزما المدرب','Building trainer charisma'],
 p:{ar:['انطلق اليوم الثامن من برنامج استدامة بجلساته الثلاث تحت عنوان «صناعة كاريزما المدرب»، بقيادة المدربة غادة أبوجسوم والمدربة فوزية الحر.','تعرّف المتدربون خلال الورشة على أسس وقواعد كاريزما المدرب، والخطوات التسع التي يكوّن بها كل متدرب كاريزماه الخاصة، كما استعرضت الورشة بناء الهوية الخاصة للمدرب التي تعكس قيمه التدريبية والمجال الذي يدرّب فيه.'],
 en:['Day eight of the Estidama program, across its three sessions, was titled "Building trainer charisma" and led by trainers Ghada Abu Jassoum and Fawzia Al-Hurr.','Participants learned the foundations of a trainer\'s charisma and the nine steps each of them can use to build their own. The workshop also covered building a personal trainer identity that reflects their values and the field they train in.']}},
day:{d:['21 يوليو 2024','21 Jul 2024'],img:'media/g5.jpg',t:['مهارة إدارة اليوم التدريبي','Running a training day'],
 p:{ar:['انطلق اليوم العاشر من برنامج استدامة بجلساته الثلاث تحت عنوان «مهارة إدارة اليوم التدريبي»، بقيادة المدرب د. عيسى الحر.','استعرضت الورشة خطوات ربط العروض بمدة الورشة، وكيفية تنظيم المادة التدريبية والتطبيقات العملية خلال المدة المحددة.','كما تعلّم المتدربون إدارة وقت الورشة باحترافية، وتقسيمه على الجلسات بما يتناسب مع المادة من جهة، ومع الفئة المستهدفة من جهة أخرى.'],
 en:['Day ten of the Estidama program, across its three sessions, was titled "Running a training day" and led by Dr. Issa Al-Hurr.','The workshop covered how to fit presentations to the length of a workshop, and how to organise training material and hands-on activities within the time available.','Participants also learned to manage workshop time professionally, dividing it across sessions to suit both the material and the audience.']}},
barriers:{d:['18 يوليو 2024','18 Jul 2024'],img:'media/g8.jpg',t:['الحواجز النفسية والتغلب عليها','Overcoming psychological barriers'],
 p:{ar:['انطلق اليوم التاسع من برنامج استدامة بجلساته الثلاث تحت عنوان «الحواجز النفسية والتغلب عليها»، بقيادة المدرب حمد الشمري والدكتور سلطان الهاجري.','تعرّف المتدربون على الحواجز التي قد تواجههم كمدربين في مراحل مختلفة: أثناء التجهيز للورشة، وأثناء تنفيذها، وبعد تنفيذها.','وطُبّقت مجموعة من الحواجز النفسية والمادية والإلكترونية لقياس ردود أفعال المتدربين وتقييمها، ثم وُضعت منهجية واضحة لخطوات تجاوز هذه الحواجز في بيئة التدريب الحقيقية.'],
 en:['Day nine of the Estidama program, across its three sessions, was titled "Overcoming psychological barriers" and led by trainer Hamad Al-Shammari and Dr. Sultan Al-Hajri.','Participants learned about the barriers trainers can face at each stage: while preparing a workshop, while delivering it, and afterwards.','They worked through a series of psychological, physical and digital barriers so their reactions could be measured and assessed, then set out a clear method for getting past these barriers in real training settings.']}},
types:{d:['4 يونيو 2024','4 Jun 2024'],img:'media/g2.jpg',t:['التصنيفات الشخصية','Personality types'],
 p:{ar:['انطلق اليوم السادس من برنامج استدامة بجلساته الثلاث تحت عنوان «التصنيفات الشخصية»، بقيادة المدرب حمد الشمري والمدربة رشيدة مزكاني.','تعرّف المتدربون على أنماط الشخصية المختلفة، وعلى اختلاف المدربين في شخصياتهم وأفكارهم وسلوكياتهم.','كما استعرضت الورشة الفروق بين هذه الأنماط، وكيفية التعامل معها، وكيف نكيّف التدريب بما يتناسب مع طبيعة الشخصيات الموجودة في القاعة.'],
 en:['Day six of the Estidama program, across its three sessions, was titled "Personality types" and led by trainers Hamad Al-Shammari and Rashida Mazkani.','Participants explored different personality types and how trainers differ in personality, thinking and behaviour.','The workshop also covered the differences between these types, how to work with each, and how to adapt training to the personalities in the room.']}},
fourmat:{d:['4 يونيو 2024','4 Jun 2024'],img:'media/g3.jpg',t:['نظام الفورمات <bdi>4-MAT</bdi>','The 4-MAT system'],
 p:{ar:['انطلق اليوم الخامس من برنامج استدامة بجلساته الثلاث تحت عنوان «نظام الفورمات 4-MAT»، بقيادة الدكتور عيسى صالح الحر والدكتورة مريم محمد العمادي.','تدرّب المتدربون على معايير الفورمات، ومن خلال هذه الورشة والورشة التالية يتعرّفون على أكثر من 42 معياراً تدريبياً.','ويتدرّب المدربون من خلالها على تقييم الذات وتقييم الآخرين، إذ يُعدّ نظام الفورمات من أعلى معايير التقييم لمنظومة التدريب بكل جوانبها.'],
 en:['Day five of the Estidama program, across its three sessions, was titled "The 4-MAT system" and led by Dr. Issa Saleh Al-Hurr and Dr. Maryam Mohammed Al-Emadi.','Participants trained on the 4-MAT standards. Across this workshop and the next, they learn more than 42 training standards.','They use them to practise assessing themselves and others, as 4-MAT is one of the highest standards for evaluating every part of a training program.']}}};
const NEWS_ORDER=['shareek','icf','dialog','media','mulla','games','summer','charisma'];

/* ---------- trainers ---------- */
const TRAINERS=[
 {ar:'د. عيسى صالح الحر',en:'Dr. Issa Saleh Al-Hurr',m:'ع',lead:1,rAr:'المشرف على دورة إعداد المدربين، ومدرب أساسيات الذكاء الاصطناعي',rEn:'Supervises the Training of Trainers course; teaches AI fundamentals',s:['fourmat','day']},
 {ar:'د. مريم محمد العمادي',en:'Dr. Maryam Mohammed Al-Emadi',m:'م',rAr:'معايير التدريب ونظام الفورمات',rEn:'Training standards and the 4-MAT system',s:['fourmat']},
 {ar:'حمد الشمري',en:'Hamad Al-Shammari',m:'ح',rAr:'الحواجز النفسية وأنماط الشخصية',rEn:'Psychological barriers and personality types',s:['barriers','types']},
 {ar:'د. سلطان الهاجري',en:'Dr. Sultan Al-Hajri',m:'س',rAr:'الحواجز النفسية والتغلب عليها',rEn:'Overcoming psychological barriers',s:['barriers']},
 {ar:'رشيدة مزكاني',en:'Rashida Mazkani',m:'ر',rAr:'أنماط الشخصية وفن الإلقاء',rEn:'Personality types and public speaking',s:['types']},
 {ar:'غادة أبوجسوم',en:'Ghada Abu Jassoum',m:'غ',rAr:'صناعة كاريزما المدرب وهويته',rEn:'Trainer charisma and identity',s:['charisma']},
 {ar:'فوزية الحر',en:'Fawzia Al-Hurr',m:'ف',rAr:'صناعة كاريزما المدرب',rEn:'Building trainer charisma',s:['charisma']},
 {ar:'سارة بوجسوم',en:'Sara Bu Jassoum',m:'س',rAr:'الألعاب التدريبية الواقعية والإلكترونية',rEn:'Live and digital training games',s:['games']},
 {ar:'فاطمة الشروقي',en:'Fatima Al-Shorouqi',m:'ف',rAr:'الألعاب التدريبية الواقعية والإلكترونية',rEn:'Live and digital training games',s:['games']},
 {ar:'الإعلامية مروة صالح',en:'Marwa Saleh, TV presenter',m:'م',rAr:'التدريب على الظهور الإعلامي والحوار أمام الكاميرا',rEn:'Media training: interviews and speaking on camera',s:['media']}];
function renderTrainers(){const box=$('trainersList');if(!box)return;box.innerHTML='';const i=L==='ar'?0:1;
TRAINERS.forEach(t=>{const b=document.createElement('div');b.className='tr reveal in'+(t.lead?' lead':'');b.setAttribute('role','button');b.tabIndex=0;b.setAttribute('aria-expanded','false');
const links=t.s.map(k=>'<a href="#news/'+k+'" data-art="'+k+'"><span>'+ARTS[k].t[i]+'</span><span>'+T('read')+'</span></a>').join('');
b.innerHTML='<div class="mono" aria-hidden="true"><span>'+(i?t.en.replace(/^Dr\.\s*/,'')[0]:t.m)+'</span></div><h3>'+(i?t.en:t.ar)+'</h3><p class="role">'+(i?t.rEn:t.rAr)+'</p><div class="more"><small style="opacity:.7">'+T('sessions')+'</small>'+links+'</div>';
const tog=e=>{if(e.target.closest('a'))return;const open=b.getAttribute('aria-expanded')==='true';box.querySelectorAll('.tr').forEach(x=>x.setAttribute('aria-expanded','false'));b.setAttribute('aria-expanded',open?'false':'true')};
b.onclick=tog;b.onkeydown=e=>{if(e.target.closest('a'))return;if(e.key==='Enter'||e.key===' '){e.preventDefault();tog(e)}};box.appendChild(b)})}
if($('joinBtn')&&!PAGE)$('joinBtn').onclick=()=>{svc=SVCS.find(x=>x.id==='trainer');renderSvc(true)};

/* ---------- news ---------- */
const phHtml=(a,cls)=>a.brand?(a.brand==='shareek'?'<div class="'+cls+' brand"><span class="pt-mark">شريك<small>SHAREEK</small></span></div>':'<div class="'+cls+' brand"><img src="'+a.brand+'" alt="" loading="lazy"></div>'):'<div class="'+cls+'"><img src="'+a.img+'" alt="" loading="lazy"></div>';
function renderNews(){const box=$('newsList');if(!box)return;box.innerHTML='';const i=L==='ar'?0:1;
(PAGE==='news'?NEWS_ORDER.concat(Object.keys(ARTS).filter(k=>!NEWS_ORDER.includes(k))):NEWS_ORDER).forEach(k=>{const n=ARTS[k];const a=document.createElement('a');a.className='nw'+(n.nw?' new':'');a.href='#news/'+k;a.dataset.art=k;
a.innerHTML=phHtml(n,'ph')+'<div class="bd"><time>'+(n.nw?T('newB')+' · ':'')+n.d[i]+'</time><h3>'+n.t[i]+'</h3><p>'+n.p[i?'en':'ar'][0]+'</p><span class="go">'+T('read')+'</span></div>';box.appendChild(a)})}
const nwBox=document.getElementById('newsList');
const nwStep=d=>{const w=(nwBox.querySelector('.nw')||{offsetWidth:300}).offsetWidth+16;nwBox.scrollBy({left:d*w*(document.documentElement.dir==='rtl'?-1:1),behavior:'smooth'})};
if($('nwNext')){document.getElementById('nwNext').onclick=()=>nwStep(1);document.getElementById('nwPrev').onclick=()=>nwStep(-1)}

/* ---------- article reader ---------- */
const rd=document.getElementById('reader');let rdKey=null,rdFrom=null;
const NEWSHASH=PAGE?'':'#news';
function renderReader(){if(!rdKey||!rd)return;const a=ARTS[rdKey],i=L==='ar'?0:1;
const who=TRAINERS.filter(t=>t.s.includes(rdKey));
const order=NEWS_ORDER.concat(Object.keys(ARTS).filter(k=>!NEWS_ORDER.includes(k)));const nx=order[(order.indexOf(rdKey)+1)%order.length];
document.getElementById('rdBody').innerHTML=phHtml(a,'rd-ph')+'<div class="rd-in"><time>'+a.d[i]+'</time><h1>'+a.t[i]+'</h1>'+a.p[i?'en':'ar'].map(x=>'<p>'+x+'</p>').join('')+
(who.length?'<div class="rd-who"><small>'+T('ledBy')+'</small><div>'+who.map(t=>'<span><b class="mono" aria-hidden="true"><span>'+(i?t.en.replace(/^Dr\.\s*/,'')[0]:t.m)+'</span></b>'+(i?t.en:t.ar)+'</span>').join('')+'</div></div>':'')+
(a.ig?'<a class="btn btn-o" href="https://instagram.com/estidamaqa" target="_blank" rel="noopener">'+T('readIg')+'</a>':'')+
'<a class="rd-next" href="#news/'+nx+'" data-art="'+nx+'"><small>'+T('nextArt')+'</small><b>'+ARTS[nx].t[i]+'</b></a></div>';
document.getElementById('rdShare').textContent=T('share')}
function openArt(k,push){if(!ARTS[k]||!rd)return;const wasOpen=rd.classList.contains('open');rdKey=k;if(!wasOpen)rdFrom=document.activeElement;renderReader();rd.scrollTop=0;
if(!wasOpen){rd.classList.add('open');document.body.classList.add('locked');document.getElementById('rdBack').focus()}
if(push!==false){if(wasOpen)history.replaceState({art:k},'','#news/'+k);else history.pushState({art:k},'','#news/'+k)}}
function closeArt(fromPop){if(!rd||!rd.classList.contains('open'))return;rd.classList.remove('open');document.body.classList.remove('locked');rdKey=null;
if(!fromPop){if(history.state&&history.state.art)history.back();else history.replaceState(null,'',location.pathname+location.search+NEWSHASH)}
rdFrom&&rdFrom.focus&&rdFrom.focus()}
document.addEventListener('click',e=>{const a=e.target.closest('[data-art]');if(!a)return;e.preventDefault();openArt(a.dataset.art)});
if(rd){document.getElementById('rdBack').onclick=()=>closeArt();
document.getElementById('rdShare').onclick=async()=>{const url=new URL(PAGE?'news.html':'',location.href.split('#')[0]).href+'#news/'+rdKey;const title=ARTS[rdKey].t[L==='ar'?0:1].replace(/<[^>]+>/g,'');
try{if(navigator.share){await navigator.share({title,url});return}await navigator.clipboard.writeText(url);document.getElementById('rdShare').textContent=T('copied')}catch(_){}};
addEventListener('popstate',()=>{const m=location.hash.match(/^#news\/(\w+)/);if(m&&ARTS[m[1]])openArt(m[1],false);else closeArt(true)});
{const m=location.hash.match(/^#news\/(\w+)/);if(m&&ARTS[m[1]]){history.replaceState(null,'',location.pathname+location.search+NEWSHASH);history.pushState({art:m[1]},'','#news/'+m[1]);openArt(m[1],false)}}}

/* ---------- gallery ---------- */
const GAL=[['g2',900,1200],['g3',1024,683],['g8',1024,819],['g5',1089,1200],['g4',1024,683],['g1',900,1200],['g7',1024,819],['g6',960,1200],['g9',1024,819]];
if(PAGE==='gallery')GAL.push(['n1',624,351],['n3',624,351],['n4',405,720],['n6',405,720],['n2',405,720]);
const gal=$('gal'),thumb=k=>'media/'+k+(k[0]==='g'?'-t':'')+'.jpg';
if(gal)GAL.forEach(([k,w,h],i)=>{const b=document.createElement('button');b.type='button';b.innerHTML='<img src="'+thumb(k)+'" width="'+w+'" height="'+h+'" alt="" loading="lazy">';b.onclick=()=>openLb(i);b.setAttribute('aria-label',(L==='ar'?'صورة ':'Photo ')+(i+1));gal.appendChild(b)});
const lb=document.getElementById('lb'),lbImg=document.getElementById('lbImg');let li=0,lastFocus=null;
function showLb(){lbImg.src='media/'+GAL[li][0]+'.jpg';document.getElementById('lbC').textContent=(li+1)+' / '+GAL.length;new Image().src='media/'+GAL[(li+1)%GAL.length][0]+'.jpg'}
function openLb(i){li=i;lastFocus=document.activeElement;showLb();lb.classList.add('open');document.body.classList.add('locked');document.getElementById('lbX').focus()}
function closeLb(){lb.classList.remove('open');document.body.classList.remove('locked');lastFocus&&lastFocus.focus()}
const lbGo=d=>{li=(li+d+GAL.length)%GAL.length;showLb()};
if(lb){document.getElementById('lbX').onclick=closeLb;document.getElementById('lbN').onclick=()=>lbGo(1);document.getElementById('lbP').onclick=()=>lbGo(-1);
lb.onclick=e=>{if(e.target===lb)closeLb()};
let tx=0;lb.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>50){const rtl=document.documentElement.dir==='rtl';lbGo((dx<0)!==rtl?1:-1)}},{passive:true});}

/* ---------- menu ---------- */
const sheet=document.getElementById('sheet'),menuBtn=document.getElementById('menuBtn');
function openMenu(){sheet.classList.add('open');document.body.classList.add('locked');menuBtn.setAttribute('aria-expanded','true');
sheet.querySelectorAll('nav a').forEach((a,i)=>{a.style.transitionDelay=(60+i*35)+'ms'});document.getElementById('sheetX').focus()}
function closeMenu(){sheet.classList.remove('open');document.body.classList.remove('locked');menuBtn.setAttribute('aria-expanded','false');sheet.querySelectorAll('nav a').forEach(a=>a.style.transitionDelay='0ms')}
menuBtn.onclick=openMenu;document.getElementById('sheetX').onclick=()=>{closeMenu();menuBtn.focus()};
sheet.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',closeMenu));
document.getElementById('sheetLang').onclick=()=>{setLang(L==='ar'?'en':'ar')};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(lb&&lb.classList.contains('open'))closeLb();else if(rd&&rd.classList.contains('open'))closeArt();else if(sheet.classList.contains('open')){closeMenu();menuBtn.focus()}}
if(lb&&lb.classList.contains('open')){const rtl=document.documentElement.dir==='rtl';if(e.key==='ArrowRight')lbGo(rtl?-1:1);if(e.key==='ArrowLeft')lbGo(rtl?1:-1)}});

/* ---------- language ---------- */
function setLang(l){L=l;try{localStorage.setItem('estidama-lang',l)}catch(_){}
document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';
document.querySelectorAll('[data-t]').forEach(e=>{const v=(l==='ar'?AR:EN)[e.dataset.t];if(v)e.textContent=v});
document.getElementById('lang').textContent=l==='ar'?'English':'العربية';
const pt=document.body.dataset.title;document.title=pt?T(pt)+(l==='ar'?' | مركز استدامة للتدريب':' | Estidama Training Center'):l==='ar'?'مركز استدامة للتدريب | Estidama Training Center – Doha':'Estidama Training Center | Doha, Qatar';
renderProgs(false);renderSvc(false);renderTrainers();renderNews();renderReader();document.getElementById('sheetLang').textContent=l==='ar'?'English':'العربية';openNow();document.querySelectorAll('[data-count]').forEach(el=>{if(el.textContent!=='0')el.textContent=fmt(+el.dataset.count)+(el.dataset.suffix||'')});
if(svg&&svg.innerHTML){shown=0;drawRings()}}
document.getElementById('lang').onclick=()=>setLang(L==='ar'?'en':'ar');
{let saved=null;try{saved=localStorage.getItem('estidama-lang')}catch(_){}
if(saved==='en')setLang('en');else{renderProgs(false);renderSvc(false);renderTrainers();renderNews();openNow()}}
