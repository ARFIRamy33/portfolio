(() => {
const labels = [
 ['Bonjour ! Je suis Ramy AI. Que veux-tu savoir sur Ramy ?','Projets','Compétences','Parcours','Contact','Pose ta question…','Réponses locales · sans IA générative','Recommencer','Fermer','Envoyer','Je n’ai pas cette information. Tu peux demander directement à Ramy.','Voir les projets','Son profil','Écrire à Ramy','Langue'],
 ['Hi! I’m Ramy AI. What would you like to know about Ramy?','Projects','Skills','Background','Contact','Ask a question…','Local answers · no generative AI','Start over','Close','Send','I don’t have that information. You can ask Ramy directly.','View projects','About Ramy','Email Ramy','Language'],
 ['مرحباً! أنا مساعد رامي. ماذا تريد أن تعرف عنه؟','المشاريع','المهارات','المسار الدراسي','التواصل','اكتب سؤالك…','إجابات محلية دون ذكاء اصطناعي توليدي','محادثة جديدة','إغلاق','إرسال','لا أملك هذه المعلومة. يمكنك سؤال رامي مباشرة.','عرض المشاريع','عن رامي','راسل رامي','اللغة']
];
const facts = {
 projects:['Ramy a réalisé Automata, Enigma et GiftCard. Choisis un projet pour découvrir son fonctionnement.','Ramy built Automata, Enigma and GiftCard. Pick a project to learn more.','أنجز رامي ثلاثة مشاريع. اختر أحدها لمعرفة المزيد.'],
 skills:['Ramy maîtrise JavaScript et C. Il utilise aussi Python pour Automata et Java pour Enigma.','Ramy is proficient in JavaScript and C. He also uses Python for Automata and Java for Enigma.','يتقن رامي JavaScript وC، ويستخدم Python في Automata وJava في Enigma.'],
 bio:['Ramy Arfi étudie l’informatique. Il aime les maths, les algorithmes et l’IA, surtout la manière dont une machine apprend à partir d’exemples.','Ramy Arfi studies computer science. He enjoys maths, algorithms and AI, especially how machines learn from examples.','يدرس رامي عرفي علوم الحاسوب ويحب الرياضيات والخوارزميات والذكاء الاصطناعي، خصوصاً كيف تتعلم الآلات من الأمثلة.'],
 contact:['Écris à Ramy à ramyarfi32@gmail.com ou sur Instagram @arfi_ramy.','Email Ramy at ramyarfi32@gmail.com or message @arfi_ramy on Instagram.','راسل رامي عبر البريد ramyarfi32@gmail.com أو عبر إنستغرام ‎@arfi_ramy.'],
 Automata:['Automata étend automata-lib en Python pour parcourir, déterminiser et minimiser des automates finis. Dans la démo, compare 1011 et 101 pour suivre les changements d’état.','Automata extends Python’s automata-lib to traverse, determinize and minimize finite automata. Compare 1011 and 101 in the demo to trace the state changes.','يوسّع Automata مكتبة automata-lib بلغة Python لاستكشاف الآلات المنتهية وتحويلها إلى آلات حتمية وتصغيرها. جرّب 1011 و101 لتتبّع الحالات.'],
 Enigma:['Enigma est un moteur de recherche documentaire en Java et Maven. Dans l’équipe, Ramy a travaillé sur la pondération des termes, la recherche configurable et l’évaluation des requêtes.','Enigma is a Java and Maven document search engine. Ramy worked on term weighting, configurable search and query evaluation as part of the team.','Enigma محرك بحث في الوثائق باستخدام Java وMaven. عمل رامي ضمن الفريق على ترجيح الكلمات وضبط البحث وتقييم الاستعلامات.'],
 GiftCard:['GiftCard est un site consacré aux cartes cadeaux. Ramy n’a pas précisé les technologies utilisées.','GiftCard is a gift card website. Ramy hasn’t listed its technology stack.','GiftCard موقع لبطاقات الهدايا. لم يحدد رامي التقنيات المستخدمة.']
};
const projects=['Automata','Enigma','GiftCard'];
function match(raw,lang,last){
 const q=raw.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^\p{L}\d]+/gu,' ').trim();
 if(/[ء-ي]/.test(q))lang=2;
 else if(/\b(what|how|explain|where|why|tell|his|who|which|about|skills|projects|hello|hi|does|can|languages|background|thanks|show|your|more|and)\b/.test(q))lang=1;
 else if(/\b(qui|quel\w*|ses|son|parle|bonjour|salut|projets?|competences|parcours|comment|que|est|et|merci|langages?|plus|fait)\b/.test(q))lang=0;
 let key='';
 if(/github/.test(q))key='github';
 else if(/contact|joindre|ecrire|mail|insta|reach|تواصل|بريد|اتصل/.test(q))key='contact';
 else if(/salaire|\bage\b|salary|telephone|phone|universit|عمر|هاتف|جامعة/.test(q))key='unknown';
 else if(/automata|automate|اوتوماتا/.test(q))key=projects[0];
 else if(/enigma|moteur de recherche|search engine|انيغما|محرك بحث/.test(q))key=projects[1];
 else if(/gift ?card|cadeau|هدايا/.test(q))key=projects[2];
 else if(last && /langage|language|techno|stack|detail|plus|more|role|contrib|outil|framework|built with|تقني|لغة|المزيد|دوره/.test(q))key=last;
 else if(/projet|project|مشروع|مشاريع|مشاريعه/.test(q))key='projects';
 else if(/competenc|maitris|langag|language|techno|skills?|python|java|\bc\b|stack|مهار|لغات|يتقن/.test(q))key='skills';
 else if(/parcours|etudi|etude|\bformation|profil|passion|math|algorith|\bia\b|\bai\b|who|qui est|presente|about|background|education|study|studies|رامي|دراس|مسار|رياضيات|ذكاء|^ramy/.test(q))key='bio';
 else if(/^(bonjour|salut|hello|hi|salam|مرحبا|السلام عليكم)\b|^(مرحبا|السلام عليكم)$/.test(q))key='hello';
 return {key,lang};
}
if(typeof module!=='undefined' && module.exports){module.exports=match;return}
const host=document.createElement('div');
document.body.append(host);
const root=host.attachShadow({mode:'open'});
root.innerHTML=`
<style>
*{box-sizing:border-box}button,input,select{font:inherit;color:inherit}button,select{cursor:pointer}
button{border:0;background:transparent;border-radius:20px;padding:8px;color:#ded6fa}
button:hover,a:hover{background:#49346d;color:white}
:focus-visible{outline:2px solid #bca4ff;outline-offset:2px}
.wrap{position:fixed;right:18px;bottom:max(18px,env(safe-area-inset-bottom));z-index:20;font:15px/1.45 Arial,sans-serif;color:#f8f6ff}
#open,header,form,.chips,.row{display:flex;align-items:center;gap:8px}
#open{padding:10px 17px 10px 11px;background:#201936;border:1px solid #a48aff99;box-shadow:0 6px 25px #07021880;border-radius:40px;font-weight:bold}
#open:hover{background:#39295e}
.avatar{display:grid;place-items:center;background:linear-gradient(140deg,#e5daff,#9065ff);border-radius:50%;width:34px;height:34px;color:#21123e;font:bold 24px Georgia}
section{width:min(380px,calc(100vw - 36px));height:min(525px,calc(100dvh - 45px));display:flex;flex-direction:column;background:#12101ff7;backdrop-filter:blur(20px);border:1px solid #ad8bff55;border-radius:23px;box-shadow:0 14px 60px #0009;overflow:hidden}
[hidden]{display:none!important}
header{padding:13px;border-bottom:1px solid #ffffff19}strong{flex:1}header button{font-size:21px;padding:4px 7px}
select{background:#29223e;border:0;border-radius:9px;padding:6px;font-size:13px}
#log{flex:1;overflow:auto;overscroll-behavior:contain;padding:14px;min-height:45px}
p{margin:0 0 10px;padding:11px 14px;background:#28233c;border-radius:15px;max-width:94%;width:fit-content;overflow-wrap:anywhere}
.me{margin-inline-start:auto;background:#c4acff;color:#160d25}
.chips{flex-wrap:wrap;gap:6px;margin-bottom:12px}
.chips button,a{border:1px solid #ad8bff66;color:#d4beff;padding:6px 11px;border-radius:18px;font-size:13px;text-decoration:none}
form{margin:0 12px;border-radius:18px;background:#090914;border:1px solid #ffffff30;padding:5px}
input{flex:1;width:0;background:none;border:0;padding:8px;font-size:16px}
form button{background:#bb9fff;color:#161024;font-size:21px;width:38px;height:38px;padding:0}
small{text-align:center;color:#bbb1ce;font-size:11px;padding:7px}
@media(prefers-reduced-motion:no-preference){.wait{animation:typing .45s alternate infinite}@keyframes typing{to{opacity:.35}}}
</style>
<div class="wrap"><button id="open" aria-controls="panel" aria-expanded="false"><span class="avatar" aria-hidden="true">π</span>Ramy AI</button>
<section hidden id="panel" role="dialog" aria-label="Ramy AI">
<header><span class="avatar" aria-hidden="true">π</span><strong>Ramy AI</strong><select><option>FR</option><option>EN</option><option>عربي</option></select><button id="reset">↻</button><button id="close">×</button></header>
<div id="log" role="log" aria-live="polite"></div>
<form><input maxlength="320" autocomplete="off" dir="auto" required><button id="send">↑</button></form><small></small></section></div>`;
const $=s=>root.querySelector(s), panel=$('section'), log=$('#log'), input=$('input'), menu=$('select');
let lang=0,last='',timer;
function language(n){
 lang=n;menu.selectedIndex=n;panel.dir=n===2?'rtl':'ltr';panel.lang=['fr','en','ar'][n];
 const t=labels[n];input.placeholder=t[5];$('small').textContent=t[6];
 ['#reset','#close','#send','select','input'].forEach((s,i)=>{
 const el=$(s);el.title=t[[7,8,9,14,5][i]];el.setAttribute('aria-label',el.title);
 });
}
function bubble(text,cls=''){
 const p=document.createElement('p');p.className=cls;p.textContent=text;p.dir='auto';log.append(p);log.scrollTop=log.scrollHeight;return p;
}
function choices(items){
 const box=document.createElement('div');box.className='chips';
 for(const [name,target] of items){
 const link=/^(#|https:|mailto:)/.test(target);
 const el=document.createElement(link?'a':'button');el.textContent=name;
 if(link){el.href=target;if(target.startsWith('#'))el.onclick=()=>toggle(false)}
 else el.onclick=()=>ask(name,target);
 box.append(el);
 }
 log.append(box);log.scrollTop=log.scrollHeight;
}
function welcome(){
 bubble(labels[lang][0]);choices(labels[lang].slice(1,5).map((v,i)=>[v,['projects','skills','bio','contact'][i]]));
}
function ask(raw,forced){
 const value=raw.trim();if(!value||timer)return;
 const m=match(value,lang,last);const key=forced||m.key;
 language(forced?lang:m.lang);
 const t=labels[lang];input.value='';bubble(value,'me');
 const pending=bubble('•••','wait');
 timer=setTimeout(()=>{
 timer=null;pending.remove();
 if(key==='hello'){welcome();return}
 last=projects.includes(key)?key:'';
 if(key==='github'){choices([['GitHub · ARFIRamy33','https://github.com/ARFIRamy33']]);return}
 bubble(facts[key]?.[lang]||t[10]);
 if(key==='projects')choices(projects.map(p=>[p,p]));
 if(last||key==='projects')choices([[t[11],'#projets']]);
 else if(key==='skills'||key==='bio')choices([[t[12],'#profil']]);
 else choices([[t[13],'mailto:ramyarfi32@gmail.com'],['Instagram','https://www.instagram.com/arfi_ramy/']]);
 },matchMedia('(prefers-reduced-motion: reduce)').matches?0:380);
}
function toggle(on){
 panel.hidden=!on;$('#open').hidden=on;$('#open').setAttribute('aria-expanded',String(on));
 (on?input:$('#open')).focus({preventScroll:true});log.scrollTop=log.scrollHeight;
}
$('#open').onclick=()=>toggle(true);$('#close').onclick=()=>toggle(false);
root.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
$('form').onsubmit=e=>{e.preventDefault();ask(input.value)};
menu.onchange=()=>{clearTimeout(timer);timer=null;log.querySelector('.wait')?.remove();language(menu.selectedIndex);welcome()};
$('#reset').onclick=()=>{clearTimeout(timer);timer=null;last='';log.replaceChildren();input.value='';welcome();input.focus()};
language(0);welcome();
})();
