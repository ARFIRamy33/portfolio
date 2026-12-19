// Liens publics facultatifs. Coller les URL complètes entre les guillemets.
const profil = {GitHub:"", LinkedIn:"", Email:"", Automata:"", Enigma:""};
const paths={
 out:"M5 19 19 5M6 5h13v13",down:"M12 3v18m-7-7 7 7 7-7",
 user:"M5 21v-2a7 5 0 0 1 14 0v2M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
 move:"M2 12h20m-4-4 4 4-4 4M6 8l-4 4 4 4M12 2v20M8 6l4-4 4 4M8 18l4 4 4-4",
 pause:"M8 5v14m8-14v14",play:"M6 4v16l13-8Z"
};
function icon(name){
 return '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
}
document.querySelectorAll('i').forEach(el=>el.innerHTML=icon(el.dataset.icon));
function addLink(parent,key,title){
 if(!profil[key])return;
 const a=document.createElement('a');
 a.href=(key==='Email'?'mailto:':'')+profil[key];
 a.className='pill';
 a.innerHTML=title+icon('out');
 parent.append(a);
}
for(const key of ['GitHub','LinkedIn','Email'])addLink(document.querySelector('#links'),key,key);

const dialog=document.querySelector('dialog');
function demo(mode){
 const name=mode?'Enigma':'Automata';
 dialog.querySelector('h3').textContent=name;
 const label=dialog.querySelector('label');
 label.textContent=mode?'Recherche dans trois titres. Chaque mot trouvé rapporte un point.':'Le mot contient-il un nombre impair de 1 ? Saisis des 0 et des 1.';
 const input=document.createElement('input');
 input.maxLength=48;
 input.value=mode?'automates Python':'1011';
 label.append(input);
 const repo=document.querySelector('#repo');
 repo.replaceChildren();
 addLink(repo,name,'Voir le dépôt');
 const result=document.querySelector('#result');
 input.oninput=()=>{
   const value=input.value.trim();
   if(!mode){
     if(/[^01]/.test(value)){result.textContent='Utilise uniquement 0 et 1.';return}
     let state=0,trace=['q₀'];
     for(const bit of value){state^=Number(bit);trace.push(state?'q₁':'q₀')}
     result.textContent=trace.join(' → ')+'\n'+(state?'Mot accepté':'Mot refusé');
   }else{
     const words=new Set(value.toLowerCase().match(/\p{L}+/gu)||[]);
     const titles=['Automates finis en Python','Introduction aux automates','Recherche documentaire en Java'];
     const rows=titles.map(title=>({title,score:title.toLowerCase().split(' ').filter(x=>words.has(x)).length}));
     result.textContent=rows.filter(r=>r.score).sort((a,b)=>b.score-a.score).map(r=>r.score+' / '+words.size+'   '+r.title).join('\n')||'Aucun résultat. Essaie « Java » ou « automates ».';
   }
 };
 input.oninput();
 dialog.showModal();
}
