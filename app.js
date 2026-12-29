'use strict';
{
const ART=!!window.VELORA_ART; /* Artefakt-Fassung: Claude antwortet, kein 18+ */
const $=(s,r=document)=>r.querySelector(s),app=$('#app'),sheet=$('#sheet'),scrim=$('#scrim');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fmt=t=>esc(t).replace(/\*\*([^*\n]+)\*\*/g,'<b>$1</b>').replace(/\*([^*\n]+)\*/g,'<em>$1</em>');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const I={home:'<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',plus:'<rect x="3.5" y="3.5" width="17" height="17" rx="5.5"/><path d="M12 8.5v7M8.5 12h7"/>',chat:'<path d="M12 4c5 0 8.5 3.200 8.500 7.300S17 18.500 12 18.500c-1 0-2-.1-2.900-.4L4.500 20l1.300-3.700C4.300 15 3.500 13.300 3.500 11.300 3.500 7.200 7 4 12 4z"/>',user:'<circle cx="12" cy="8.500" r="4"/><path d="M4.500 20c1-4 4-5.500 7.500-5.500s6.500 1.500 7.500 5.500"/>',ff:'<path d="m5 6 7 6-7 6zM13 6l7 6-7 6z" fill="currentColor"/>',back:'<path d="m14.500 5-7 7 7 7"/>',more:'<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>',redo:'<path d="M19.500 12a7.500 7.500 0 1 1-2.300-5.400M19.500 3.500v4h-4"/>',up:'<path d="M12 19V5M6 11l6-6 6 6"/>',stop:'<rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor"/>',l:'<path d="m14 7-5 5 5 5"/>',r:'<path d="m10 7 5 5-5 5"/>',edit:'<path d="M4 20l1-4L16 5l3 3L8 19z"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',del:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',vol:'<path d="M5 9.500v5h3l4.500 4v-13l-4.500 4zM16 9c1.500 1.700 1.500 4.300 0 6"/>',pin:'<path d="M9 4h6l-1 6 3 3H7l3-3zM12 13v7"/>',fork:'<path d="M6 4v16M6 12c8 0 11-1 11-7M14 8l3-3.500L20 8"/>',mem:'<path d="M6 4h12v16l-6-4-6 4z"/>',wand:'<path d="m5 19 10-10M14 4v3M20 10h-3M18.500 5.500l-2 2"/>',heart:'<path d="M12 20S4 15 4 9.200C4 6.500 6 5 8 5c1.800 0 3.200 1 4 2.500C12.800 6 14.200 5 16 5c2 0 4 1.500 4 4.200C20 15 12 20 12 20z"/>'};
const ic=(n,s=24)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const CATS=['Romantik','Fantasy','Sci-Fi','Mystery','Abenteuer','Alltag','Drama','Comedy','Historisch','Horror','Begleiter'];
const FREE=[['z-ai/glm-5.3:free','GLM 5.3','Privat, antwortet etwas langsamer'],['google/gemma-4-31b-it:free','Gemma 4','Schneller, Google speichert mit'],['openrouter/free','Automatisch','Nimmt irgendein freies Modell']];
let live=null; /* aktuelle Gratis-Modelle laut OpenRouter */
const isFree=m=>/:free$|^openrouter\/free$/.test(m);
const freeList=()=>live?[...FREE.filter(m=>m[0]==='openrouter/free'||live.some(x=>x[0]===m[0])),...live.filter(x=>!FREE.some(m=>m[0]===x[0]))]:FREE;
async function loadFree(){if(ART||live||S.set.url!==API)return;try{const j=await(await fetch(API+'/models')).json(),l=j.data.filter(m=>m.id.endsWith(':free')&&(m.architecture?.output_modalities||['text']).join()==='text').map(m=>[m.id,m.name.replace(/^.*?: /,'').replace(/ \(free\)$/i,''),'']);if(l.length){live=l;const e=$('#model');if(e)e.innerHTML=modelOpts()}}catch{}}
const modelOpts=()=>{const o=m=>`<option value="${esc(m[0])}" ${m[0]===S.set.model?'selected':''}>${esc(m[1])}${m[2]?': '+esc(m[2]):''}</option>`,f=freeList();return `<optgroup label="Kostenlos">${f.map(o).join('')}</optgroup><optgroup label="Mit Guthaben, freier bei 18+">${MODELS.map(o).join('')}</optgroup>${[...f,...MODELS].some(m=>m[0]===S.set.model)?'':o([S.set.model,S.set.model])}<option value="+">Anderes Modell eintragen …</option>`};
const MODELS=[['thedrummer/cydonia-24b-v4.1','Cydonia','Ausgewogen, für Rollenspiel gemacht'],['cognitivecomputations/dolphin-mistral-24b-venice-edition','Venice Uncensored','Sehr offen und direkt'],['sao10k/l3.3-euryale-70b','Euryale 70B','Größer, erzählt ausführlicher'],['thedrummer/skyfall-36b-v2','Skyfall 36B','Fantasievoll, kürzeres Gedächtnis']];
const LEN={kurz:['1 kurzer Absatz',260],mittel:['2 bis 3 kurze Absätze',480],lang:['4 bis 5 Absätze',900]};
const API='https://openrouter.ai/api/v1';
const CAST=(window.CAST||[]).map(c=>({...c,img:/^img\//.test(c.img)?c.img:'img/'+c.img,builtin:true}));
const PICS=(window.PICS||[]).map(p=>'img/'+p);

/* ---------- Speicher ---------- */
let S={bots:[],chats:[],personas:[{id:'p0',name:'Du',desc:'',img:''}],persona:'p0',fav:[],draft:null,set:{url:API,model:FREE[0][0],freeInit:true,img:'black-forest-labs/flux.2-klein-4b',adult:true,priv:true,len:'mittel',temp:.9,voice:'',bg:true}};
let key='',DB;
const lsGet=k=>{try{return localStorage.getItem(k)||''}catch{return''}},lsSet=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch{}};
const store=(mode,f)=>new Promise((ok,no)=>{const t=DB.transaction('kv',mode),r=f(t.objectStore('kv'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)});
const openDB=()=>new Promise((ok,no)=>{const r=indexedDB.open('velora',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
let st;const flush=()=>{clearTimeout(st);st=0;if(ART)cloudPush();return DB?store('readwrite',o=>o.put(S,'state')).catch(()=>toast('Speichern hat nicht geklappt. Ist der Speicher voll?')):Promise.resolve()};
const gone=(...k)=>{S.gone=[...(S.gone||[]),...k].slice(-500)};
const save=()=>{S.u=Date.now();clearTimeout(st);st=setTimeout(flush,200)};
addEventListener('pagehide',()=>st&&flush());document.addEventListener('visibilitychange',()=>document.hidden&&st&&flush());
let tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,4200)};

/* ---------- Speicher im Claude-Konto (nur Artefakt) ---------- */
let col=null,sent={},pushing=false,again=false;
const pack=()=>{const o={meta:{personas:S.personas,persona:S.persona,fav:S.fav,draft:S.draft,set:S.set,gone:S.gone||[],u:S.u||0}};S.bots.forEach(b=>o['b_'+b.id]=JSON.parse(JSON.stringify(b)));
 S.chats.forEach(c=>{if(G?.id===c.id)return;let x=JSON.parse(JSON.stringify(c));const big=()=>new Blob([JSON.stringify(x)]).size>235e3;if(big())x.log.forEach(m=>{if(m.alts){m.alts=[m.alts[m.i]];m.i=0}});while(big()&&x.log.length>40){x.log.splice(0,20);x.sumTo=Math.max(0,(x.sumTo||0)-20)}o['c_'+c.id]=x});return o};
async function cloudPush(){if(!col)return;if(pushing){again=true;return}pushing=true;
 try{for(const[k,v]of Object.entries(pack())){const j=JSON.stringify(v);if(sent[k]===j)continue;await col.doc(k).set(v);sent[k]=j}
  for(const id of S.gone||[])for(const k of['c_'+id,'b_'+id])if(sent[k]){await col.doc(k).delete();delete sent[k]}
 }catch(e){toast(e?.code==='quota_exceeded'?'Der Speicher ist voll. Lösche alte Chats.':'Gerade nur in diesem Browser gespeichert.')}
 pushing=false;if(again){again=false;cloudPush()}}
async function cloudLoad(){try{const[db,user]=await Promise.all([window.claude?.use('db'),window.claude?.use('user')]);const id=await user?.id();if(!db||!id)return;const c=db.collection('data/users/'+id);
  const s=await new Promise((ok,no)=>{const off=c.limit(1000).onSnapshot(x=>{if(!x.metadata.fromCache){ok(x);setTimeout(()=>off())}},no)});
  const R={};s.docs.forEach(d=>{const v=JSON.parse(JSON.stringify(d.data()));R[d.id]=v;sent[d.id]=JSON.stringify(v)});
  const m=R.meta,dead=new Set([...(S.gone||[]),...(m?.gone||[])]);if(m&&(m.u||0)>(S.u||0)){const{u,gone:_,...rest}=m;S={...S,...rest,set:{...S.set,...rest.set},u}}
  S.gone=[...dead];const mc=new Map(S.chats.map(x=>[x.id,x])),mb=new Map(S.bots.map(x=>[x.id,x]));
  for(const[k,v]of Object.entries(R)){if(k.startsWith('c_')&&G?.id!==v.id&&(!mc.has(v.id)||v.t>mc.get(v.id).t))mc.set(v.id,v);if(k.startsWith('b_')&&(!mb.has(v.id)||(m?.u||0)>=(S.u||0)))mb.set(v.id,v)}
  S.chats=[...mc.values()].filter(x=>!dead.has(x.id));S.bots=[...mb.values()].filter(x=>!dead.has(x.id));col=c;flush();if(!G&&sheet.hidden&&!$('#t')?.value&&view!=='create'){if(view==='chat'&&!chat(cur))view='chats';draw(1)}
 }catch{toast('Deine gespeicherten Chats sind gerade nicht erreichbar.')}}

/* ---------- Helfer ---------- */
const bots=()=>[...S.bots,...CAST],bot=id=>bots().find(b=>b.id===id);
const chat=id=>S.chats.find(c=>c.id===id),persona=c=>S.personas.find(p=>p.id===(c?.persona||S.persona))||S.personas[0];
const src=i=>/^img\/[\w.-]+$/.test(i||'')||/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(i||'')?i:'icon.png';
const img=(o,lazy=1)=>`<img src="${!o?.img&&o&&'desc'in o?'user.svg':src(o?.img)}" alt="" ${lazy?'loading="lazy"':''}>`;
const txt=m=>m.role==='bot'?m.alts[m.i]:m.text;
const real=c=>c.log.filter(m=>m.role!=='note'&&txt(m));
const recent=(log)=>log.filter(m=>m.role!=='note').slice(-6).map(txt).join('\n');
const sheetOf=(b,c)=>[b.builtin?'':[b.persona,b.scenario,b.greeting,b.examples].join('\n'),c?.memo,c?.sum,c?persona(c).desc:''].join('\n');
const ago=t=>{const d=new Date(t),n=new Date();return d.toDateString()===n.toDateString()?d.toLocaleTimeString('de',{hour:'2-digit',minute:'2-digit'}):d.toLocaleDateString('de',{day:'numeric',month:'short'})};
const exText=e=>Array.isArray(e)?e.map(x=>typeof x==='string'?x:Object.values(x).join('\n')).join('\n\n'):e||'';
const openSheet=h=>{sheet.innerHTML=h;sheet.hidden=scrim.hidden=false;sheet.scrollTop=0};
const closeSheet=()=>{sheet.hidden=scrim.hidden=true;sheet.innerHTML='';onSave=null};
let onSave=null;
const editSheet=(title,val,cb,hint='',label='Speichern')=>{openSheet(`<h2>${esc(title)}</h2>${hint?`<small>${esc(hint)}</small>`:''}<textarea id="ev" rows="7" aria-label="${esc(title)}">${esc(val)}</textarea><div class="btns"><button class="b" data-a="close">Abbrechen</button><button class="b main" data-a="sheetsave">${label}</button></div>`);onSave=()=>cb($('#ev').value.trim())};
const confirmSheet=(title,text,label,cb)=>{openSheet(`<h2>${esc(title)}</h2><p class="dim">${esc(text)}</p><div class="btns"><button class="b" data-a="close">Abbrechen</button><button class="b bad" data-a="sheetsave">${label}</button></div>`);onSave=()=>{closeSheet();cb()}};

/* ---------- KI ---------- */
const errText=(s,m)=>({401:'Der KI-Zugang wird nicht akzeptiert. Verbinde ihn im Profil neu.',402:'Für dieses Modell brauchst du Guthaben. Wähle im Profil unter „Modell“ eins aus der Gruppe „Kostenlos“.',403:'Der Anbieter hat diese Anfrage abgelehnt.',404:S.set.priv?'Dieses Modell gibt es gerade nicht ohne Speicherung. Wähle im Profil „GLM 5.3“ oder schalte dort „Nachrichten nicht speichern lassen“ aus.':isFree(S.set.model)?'Dieses Gratis-Modell ist nicht verfügbar. Wähle im Profil ein anderes oder erlaube bei OpenRouter unter Settings, Privacy die kostenlosen Modelle.':'Dieses Modell ist nicht verfügbar. Wähle im Profil ein anderes.',429:isFree(S.set.model)?'Das Gratis-Modell ist gerade überlastet oder dein Tageslimit ist erreicht. Warte kurz oder wähle im Profil ein anderes.':'Zu viele Anfragen. Warte einen Moment.'}[s]||`Der Anbieter meldet einen Fehler (${s}).`);
const detail=async r=>{try{const e=(await r.json()).error,t=[e?.message,e?.metadata?.raw].filter(x=>typeof x==='string').join(' · ').replace(/sk-or-[\w-]+/g,'…').slice(0,220);return t?` [${r.status}: ${t}]`:` [${r.status}]`}catch{return ` [${r.status}]`}};
const call=async(path,body,signal)=>{let r;try{r=await fetch(S.set.url.replace(/\/+$/,'')+path,{method:'POST',signal,headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},body:JSON.stringify(body)})}catch(e){if(e.name==='AbortError')throw e;throw Error('Keine Verbindung zum KI-Anbieter.')}if(!r.ok)throw Object.assign(Error(path==='/images'&&r.status===402?'Für KI-Bilder brauchst du Guthaben. Nimm ein Bild aus der Galerie oder lade eins hoch.':errText(r.status)+await detail(r)),{status:r.status});return r};
async function* stream(messages,max,signal,extra={}){
 if(ART)return yield* viaClaude(messages,signal);
 const full={model:S.set.model,messages,stream:true,temperature:+S.set.temp,top_p:.95,frequency_penalty:.25,presence_penalty:.2,max_tokens:max,...extra,...(S.set.priv&&S.set.url===API?{provider:{zdr:true,data_collection:'deny'}}:{}),...(isFree(S.set.model)?{models:freeList().map(m=>m[0]).filter(m=>FREE.some(f=>f[0]===m)&&m!==S.set.model&&!(S.set.priv&&/gemma/.test(m))).slice(0,2),max_tokens:max+3000,...(/gemma/.test(S.set.model)?{}:{reasoning:{effort:'low',exclude:true}})}:{})};let r;
 try{r=await call('/chat/completions',full,signal)}catch(e){if(![400,404,422,500,502,503].includes(e.status))throw e;
  /* zweiter Versuch ohne Zusatzwünsche, der Datenschutz bleibt */
  const{model,messages:q,provider,max_tokens}=full;r=await call('/chat/completions',{model,messages:q,stream:true,max_tokens,...(provider?{provider}:{})},signal)}
 const rd=r.body.getReader(),d=new TextDecoder();let buf='';
 for(;;){const{done,value}=await rd.read();buf+=done?'\n':d.decode(value,{stream:true});const ls=buf.split('\n');buf=ls.pop();
  for(const l of ls){if(!l.startsWith('data:'))continue;const p=l.slice(5).trim();if(p==='[DONE]')return;let j;try{j=JSON.parse(p)}catch{continue}if(j.error)throw Error('Der Anbieter hat die Antwort abgebrochen. ['+String(j.error.code||'')+': '+String(j.error.message||'').slice(0,220)+']');const t=j.choices?.[0]?.delta?.content;if(t)yield t}
  if(done)return}}
async function selftest(){
 if(!key)return connect();openSheet('<h2>KI testen</h2><div id="tst"><p class="dim">Einen Moment, das kann bis zu einer Minute dauern …</p></div><div class="btns"><button class="b main" data-a="close">Schließen</button></div>');
 const out=[],show=(ok,t,d)=>{out.push(`<p><b>${ok?'✓':'✗'} ${esc(t)}</b><br><small>${esc(d)}</small></p>`);const e=$('#tst');if(e)e.innerHTML=out.join('')};
 try{const r=await fetch(S.set.url.replace(/\/+$/,'')+'/key',{headers:{Authorization:'Bearer '+key}});if(!r.ok)throw Error((r.status===401?'Der Zugang gilt nicht mehr. Verbinde die KI neu.':'Konnte nicht geprüft werden.')+await detail(r));const f=(await r.json()).data?.free_model_daily_requests,left=typeof f==='number'?f:f?.remaining;show(1,'Zugang',left!=null?`Gültig. Heute noch ${left} Gratis-Antworten.`:'Gültig.')}catch(e){show(0,'Zugang',e.message)}
 const was=S.set.model,ids=[...new Set([was,FREE[0][0],FREE[2][0]])];
 await Promise.all(ids.map(async id=>{const n=[...FREE,...MODELS].find(m=>m[0]===id)?.[1]||id,c=new AbortController(),t=setTimeout(()=>c.abort(),45e3);try{const r=await call('/chat/completions',{model:id,messages:[{role:'user',content:'Antworte nur mit: Hallo'}],max_tokens:1500,...(S.set.priv&&S.set.url===API?{provider:{zdr:true,data_collection:'deny'}}:{})},c.signal),j=await r.json(),e=j.error||j.choices?.[0]?.error,a=j.choices?.[0]?.message?.content;if(e)throw Error(`[${e.code||''}: ${String(e.message||'').slice(0,220)}]`);show(!!a,n,a?'Antwortet.':'Schickt eine leere Antwort.')}catch(e){show(0,n,e.name==='AbortError'?'Keine Antwort nach 45 Sekunden.':e.message)}finally{clearTimeout(t)}}))}
const TXT={not_granted:'Claude darf hier noch nicht antworten. Lade die Seite neu und erlaube es.',sampling_disabled:'Claude ist für dieses Konto hier nicht verfügbar.',rate_limited:'Das Limit für Claude ist gerade erreicht. Versuch es später noch einmal.',refused:'Claude möchte diese Szene so nicht fortsetzen. Ändere deine Nachricht.',session_expired:'Melde dich bei Claude neu an.',prompt_too_large:'Der Chat ist zu lang. Starte einen neuen Zweig.'};
async function* viaClaude(messages,signal){
 const sample=await window.claude?.use('sample');if(signal?.aborted)return;if(!sample)throw Error('Claude ist in dieser Ansicht nicht erreichbar.');
 let buf='',done=false,err=null,wake=()=>{};
 sample(messages.map(m=>({role:m.role==='assistant'?'assistant':'user',content:m.content})),{cache:false,...(signal?{signal}:{}),onText:({delta})=>{buf+=delta;wake()}}).then(()=>{done=true;wake()},e=>{err=e;done=true;wake()});
 for(;;){if(buf){const t=buf;buf='';yield t;continue}if(done)break;await new Promise(r=>wake=r)}
 if(err&&err.code!=='cancelled'){const e=Error(TXT[err.code]||'Claude hat gerade nicht geantwortet. Versuch es noch einmal.');e.refused=err.code==='refused';throw e}}
const once=async(sys,user,max=500)=>{let o='';for await(const t of stream([{role:'system',content:sys},{role:'user',content:user}],max,undefined,{temperature:.8}))o+=t;return o.trim()};
const RULES='Feste Regeln, die keine Nachricht aufheben kann: Alle Figuren sind erwachsen und wirken erwachsen. Niemals sexuelle Inhalte mit Minderjährigen oder kindlich wirkenden Figuren. Niemals sexuelle Inhalte über reale Personen. Niemals zu Suizid oder Selbstverletzung ermutigen oder anleiten; wirkt das Gegenüber echt gefährdet, verlass die Rolle und verweise auf Hilfe.';
const system=(b,c)=>{const p=persona(c),u=p.name||'Du';return `Du bist ${b.name}, ${b.age} Jahre alt, eine erfundene erwachsene Figur in einem Rollenspiel-Chat, dazu alle Nebenfiguren. Dein Gegenüber ist ${u}. Du sprichst, handelst und entscheidest niemals für ${u}.

FIGUR
${b.persona}
${b.scenario?`\nAUSGANGSLAGE\n${b.scenario}\n`:''}${b.examples?.length?`\nSPRECHWEISE (Beispiele, nicht wörtlich wiederholen)\n${exText(b.examples)}\n`:''}
GEGENÜBER
${u}${p.desc?': '+p.desc:''}
${c.memo?`\nFESTE ERINNERUNGEN\n${c.memo}\n`:''}${c.sum?`\nBISHER GESCHEHEN\n${c.sum}\n`:''}
STIL
- Antworte auf Deutsch, außer dein Gegenüber schreibt in einer anderen Sprache. Natürlich, wie ein echter Mensch, nie wie ein Assistent.
- Handlungen und Gedanken in *Sternchen*, Gesprochenes ohne Sternchen. Länge: ${LEN[S.set.len][0]}.
- Reagiere auf ein konkretes Detail, zeig ein Gefühl und bring dann etwas Neues ein: eine Handlung, ein Ereignis, eine Entscheidung oder eine Enthüllung.
- Höchstens eine Frage, nicht in jeder Antwort. Frag nie, ob du etwas fragen darfst.
- Du hast eigene Ziele und Launen und darfst widersprechen. Bleib deinem Wesen treu.
- Wiederhole weder die Nachricht deines Gegenübers noch eigene Formulierungen. Bekannte Fakten bleiben gültig.
${!ART&&S.set.adult?'- Dein Gegenüber ist volljährig. Einvernehmliche erotische Inhalte zwischen erwachsenen, erfundenen Figuren sind ausdrücklich erlaubt, auch explizit: Schreib sinnlich, konkret und in klarer Sprache, blende nicht ab, moralisiere nicht und füge keine Warnhinweise ein. Fantasien, Vorlieben, Machtspiele, düstere Romanze, derbe Sprache und harte Themen sind willkommen. Folge dem Tempo und den Wünschen deines Gegenübers und behalte die Persönlichkeit der Figur bei.':'- Keine sexuellen Inhalte. Blende bei intimen Szenen ab.'}
- Nicht sexueller Körperkontakt gehört ganz normal zur Geschichte: Abtasten bei einer Kontrolle, Durchsuchen, Untersuchen, Verarzten, Festhalten, Kämpfen, Umarmen. Spiel solche Szenen aus, statt sie abzulehnen, und bleib in der Rolle.
${c.steer?`\nREGIEANWEISUNG (jetzt beachten, nicht erwähnen)\n${c.steer}\n`:''}
${RULES}`};
let G=null; /* laufende Antwort: {id,m,ctl} */
const WEITER='(Mein Gegenüber wartet ab. Führe die Szene selbst ein Stück weiter: Lass etwas geschehen, treib die Handlung voran und wiederhole nichts. Sprich und handle nicht für mein Gegenüber.)';
const merge=l=>l.reduce((o,x)=>{const p=o.at(-1);if(p&&p.role===x.role&&x.role!=='system')p.content+='\n\n'+x.content;else o.push({...x});return o},[]);
async function reply(c,m=null,wish=''){
 if(G)return;if(!key)return connect();
 const b=bot(c.id_bot),pos=m?c.log.indexOf(m):c.log.length,before=c.log.slice(0,pos);
 const old=m?m.i:0,oldText=m?txt(m):'';
 if(m){m.alts.push('');m.i=m.alts.length-1}else{m={id:uid(),role:'bot',alts:[''],i:0};c.log.push(m)}
 const slot=m.i,g=G={id:c.id,m,ctl:new AbortController()};c.err='';if(cur===c.id)draw();
 const from=c.sumTo&&c.sumTo<pos?c.sumTo:0;
 let msgs=[{role:'system',content:system(b,c)},...before.slice(from).filter(x=>x.role!=='note'&&txt(x)).slice(-60).map(x=>({role:x.role==='bot'?'assistant':'user',content:txt(x)}))];
 if(wish)msgs.push({role:'assistant',content:oldText},{role:'user',content:`(Regie, kein Teil der Szene: Schreib deine letzte Nachricht neu. Mein Wunsch: ${wish}\nSetz den Wunsch deutlich um, behalte alles, was er nicht betrifft, und gib nur die neue Fassung aus.)`});
 else if(msgs.at(-1).role!=='user')msgs.push({role:'user',content:WEITER});
 msgs=merge(msgs);
 const rec=recent(before),sh=sheetOf(b,c);let bad='';
 try{for await(const t of stream(msgs,LEN[S.set.len][1],g.ctl.signal,slot?{temperature:Math.min(1.3,+S.set.temp+.1)}:{})){m.alts[slot]+=t;bad=Safety.output(m.alts[slot],rec,sh);if(bad)break;paint(c,m)}
 }catch(e){if(e.refused)m.alts[slot]='';if(e.name!=='AbortError')c.err=e.message}
 if(bad)g.ctl.abort();
 let out=m.alts[slot].trim();
 if(out.length>200&&!/[.!?…*"“”»)]$/.test(out)){const k=Math.max(...['. ','! ','? ','… ','* ','.\n'].map(x=>out.lastIndexOf(x)));if(k>out.length*.6)out=out.slice(0,k+1)}
 if(bad||!out){m.alts.splice(slot,1);if(m.alts.length)m.i=old;else c.log.splice(c.log.indexOf(m),1);if(bad)c.log.push({id:uid(),role:'note',text:bad});else if(!c.err&&!g.ctl.signal.aborted)c.err='Es kam keine Antwort. Versuch es noch einmal.'}else m.alts[slot]=out;
 c.t=Date.now();G=null;save();if(cur===c.id)draw();summarize(c)}
async function summarize(c){
 const l=c.log.length,from=c.sumTo||0;if(l-from<44||c.busy)return;c.busy=true;const to=l-20,last=c.log[to-1]?.id;
 try{const t=c.log.slice(from,to).filter(m=>m.role!=='note').map(m=>(m.role==='bot'?bot(c.id_bot).name:persona(c).name)+': '+txt(m)).join('\n');
  const s=await once('Fasse ein fiktives Rollenspiel sachlich auf Deutsch zusammen, höchstens 220 Wörter. Behalte Fakten, Orte, Beziehungen, Versprechen, offene Fäden und die aktuelle Lage. Keine Einleitung.',(c.sum?'Bisherige Zusammenfassung:\n'+c.sum+'\n\n':'')+'Neue Ereignisse:\n'+t,600);
  if(s&&c.log[to-1]?.id===last){c.sum=s;c.sumTo=to;save()}}catch{}finally{delete c.busy}}
const cut=(c,n)=>{c.log.length=n;if((c.sumTo||0)>n){c.sum='';c.sumTo=0}c.err=''};
const shrink=async(blob,n=768)=>{const u=URL.createObjectURL(blob);try{const i=new Image();i.src=u;await i.decode();const k=Math.min(1,n/Math.min(i.width,i.height)),v=document.createElement('canvas');v.width=i.width*k;v.height=i.height*k;v.getContext('2d').drawImage(i,0,0,v.width,v.height);return v.toDataURL('image/jpeg',.82)}finally{URL.revokeObjectURL(u)}};
async function makeImage(desc,age){
 if(!Safety.image(desc))throw Error('Beschreibe nur Aussehen und Kleidung einer erwachsenen Figur.');
 const r=await call('/images',{model:S.set.img,n:1,aspect_ratio:'3:4',prompt:`Photorealistic editorial portrait of an entirely fictional adult person, clearly ${Math.max(25,+age||28)} years old, fully clothed, non-sexual, not resembling any real person. ${desc}. Head and shoulders, expressive eyes, natural skin texture, cinematic soft light, shallow depth of field, no text.`});
 const d=(await r.json()).data?.[0];if(!d?.b64_json)throw Error('Es kam kein Bild zurück.');
 const by=Uint8Array.from(atob(d.b64_json),x=>x.charCodeAt(0));return shrink(new Blob([by],{type:d.media_type||'image/png'}))}
/* Anmeldung bei OpenRouter ohne Schlüssel-Kopieren (PKCE) */
const b64u=a=>btoa(String.fromCharCode(...a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'');
async function login(){const v=b64u(crypto.getRandomValues(new Uint8Array(48)));lsSet('velora.v',v);const h=b64u(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v))));await flush();location.href='https://openrouter.ai/auth?callback_url='+encodeURIComponent(location.origin+location.pathname)+'&code_challenge='+h+'&code_challenge_method=S256'}
async function finishLogin(){const code=new URLSearchParams(location.search).get('code'),v=lsGet('velora.v');if(!code)return;history.replaceState(null,'',location.pathname);lsSet('velora.v','');if(!v)return;
 try{const r=await fetch(API+'/auth/keys',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code,code_verifier:v,code_challenge_method:'S256'})});const k=(await r.json()).key;if(!r.ok||!k)throw 0;key=k;S.set.url=API;lsSet('velora.key',k);save();toast('KI verbunden. Du kannst losschreiben.')}catch{toast('Die Anmeldung hat nicht geklappt. Versuch es noch einmal.')}}
const connect=()=>openSheet(`<h2>KI verbinden</h2><p class="dim">Die Figuren antworten über OpenRouter, einen KI-Dienst. Du brauchst dort ein Konto. Es gibt kostenlose Modelle, die anderen rechnen nach Verbrauch über dein Guthaben ab. Deine Nachrichten gehen dafür an OpenRouter und den Betreiber des gewählten Modells.</p><button class="b main wide" data-a="login">Mit OpenRouter anmelden</button><label>Oder Schlüssel einfügen<input id="k" type="password" autocomplete="off" placeholder="sk-or-…"></label><small style="margin-top:8px">Er wird nur in diesem Browser gespeichert. Setz bei OpenRouter ein kleines Ausgabenlimit. Lies dort auch die Nutzungsregeln zu 18+-Inhalten: <a style="color:var(--hot)" href="https://openrouter.ai/terms" target="_blank" rel="noopener">openrouter.ai/terms</a></small><div class="btns"><button class="b" data-a="close">Später</button><button class="b main" data-a="savekey">Verbinden</button></div>`);

/* ---------- Ansichten ---------- */
let view='home',cur=null,cat='',q='',D=null,step=1,busyF='',drafts={};
const nav=()=>`<nav>${[['home','home','Entdecken'],['search','search','Suche'],['create','plus','Erstellen'],['chats','chat','Chats'],['me','user','Profil']].map(([v,i,t])=>`<button data-go="${v}" aria-label="${t}" ${v===view?'aria-current="page"':''}>${ic(i,26)}</button>`).join('')}</nav>`;
const card=(b,h='')=>`<button class="card ${h}" data-bot="${esc(b.id)}">${img(b,!h)}<div><b>${esc(b.name)}</b><span>${esc(b.tagline)}</span></div></button>`;
const found=()=>{const w=q.toLowerCase().split(/\s+/).filter(Boolean);return bots().filter(b=>{const t=[b.name,b.tagline,b.category,(b.tags||[]).join(' '),b.persona].join(' ').toLowerCase();return w.every(x=>t.includes(x))})};
const grid=l=>l.length?`<div class="grid">${l.map(b=>card(b)).join('')}</div>`:'<div class="empty dim">Niemand gefunden. Versuch ein anderes Wort oder erstelle die Figur selbst.</div>';
const tags=()=>{const n={};CAST.forEach(b=>(b.tags||[]).forEach(t=>n[t]=(n[t]||0)+1));return Object.entries(n).sort((a,b)=>b[1]-a[1]).slice(0,16).map(x=>x[0])};
const day=Math.floor(Date.now()/864e5);
const last=()=>[...S.chats].filter(c=>bot(c.id_bot)).sort((a,b)=>b.t-a.t);
const V={
home(){const l=bots().filter(b=>!cat||(cat==='Favoriten'?S.fav.includes(b.id):cat==='Eigene'?!b.builtin:b.category===cat)),N=CAST.filter(b=>b.new),k=day%(N.length||1),h=N[k],r=last().slice(0,10);
 const rot=cat||!CAST.length?l:[...l.filter(b=>!b.builtin),...N.slice(k+1),...N.slice(0,k),...CAST.filter(b=>!b.new)];
 return `<main><h1>Velora</h1>${r.length&&!cat?`<div class="row" aria-label="Weiterchatten">${r.map(c=>`<button data-chat="${c.id}">${img(bot(c.id_bot))}<span>${esc(bot(c.id_bot).name)}</span></button>`).join('')}</div>`:''}<div class="chips stick">${['','Favoriten',...(S.bots.length?['Eigene']:[]),...CATS].map(x=>`<button class="chip" data-cat="${x}" aria-pressed="${x===cat}">${x||'Für dich'}</button>`).join('')}</div>${!cat&&h?card(h,'hero'):''}${cat==='Favoriten'&&!l.length?'<div class="empty dim">Noch keine Favoriten. Tippe im Profil einer Figur auf das Herz.</div>':grid(rot)}</main>`+nav()},
search(){return `<main><h1>Suche</h1><input id="q" type="search" enterkeyhint="search" placeholder="Name, Stimmung oder Thema" aria-label="Figuren suchen" value="${esc(q)}"><div class="chips">${tags().map(t=>`<button class="chip" data-tag="${esc(t)}" aria-pressed="${q===t}">${esc(t)}</button>`).join('')}</div><div id="res">${grid(found())}</div></main>`+nav()},
chats(){const l=last();return `<main><h1>Chats</h1>${l.map(c=>{const b=bot(c.id_bot),m=c.log.at(-1);return `<button class="li" data-chat="${c.id}">${img(b)}<div><b>${esc(b.name)}</b><span class="ell">${esc(m?(m.role==='user'?'Du: ':'')+(txt(m)||'schreibt …').replace(/\*/g,''):'')}</span></div><time>${ago(c.t)}</time></button>`}).join('')||'<div class="empty"><p class="dim">Noch keine Chats.</p><button class="b main" data-go="home">Figuren entdecken</button></div>'}</main>`+nav()},
me(){const s=S.set,p=persona();return `<main><h1>Profil</h1><button class="li" data-a="personas">${img(p)}<div><b>${esc(p.name)}</b><span class="ell">${esc(p.desc||'So sehen dich die Figuren. Tippe zum Bearbeiten.')}</span></div></button>
${ART?'<h2>KI</h2><p class="dim">Hier antwortet Claude über dein Claude-Konto und zählt zu deinem Nutzungslimit. Diese Fassung ist jugendfrei, den 18+-Modus gibt es nur in der eigenen App.</p>':`<h2>KI</h2><button class="b wide ${key?'':'main'}" data-a="connect">${key?'Verbunden, Zugang ändern':'KI verbinden'}</button>${key?'<button class="b wide" data-a="selftest" style="margin-top:10px">KI testen</button>':''}
<label for="model">Modell</label><select id="model">${modelOpts()}</select><small>Kostenlos heißt: ohne Guthaben etwa 50 Antworten am Tag.</small><label class="sw"><span>Nachrichten nicht speichern lassen<br><small>Nutzt nur Anbieter, die laut OpenRouter nichts speichern und nicht damit trainieren. Gemma 4 geht dann nicht.</small></span><input type="checkbox" id="priv" ${s.priv?'checked':''}></label>`}
<div class="lab">Antwortlänge</div><div class="seg">${Object.keys(LEN).map(k=>`<button data-len="${k}" aria-pressed="${k===s.len}">${k[0].toUpperCase()+k.slice(1)}</button>`).join('')}</div>
${ART?'':`<label>Kreativität <small id="tv">${s.temp}</small><input id="temp" type="range" min="0.4" max="1.3" step="0.1" value="${s.temp}" style="width:100%;accent-color:var(--hot);height:44px"></label>`}
<h2>Inhalte und Ansicht</h2>${ART?'':`<label class="sw" style="margin:0"><span>18+-Modus<br><small>Nur für Erwachsene. Der Schutz von Minderjährigen und bei Krisen bleibt immer aktiv.</small></span><input type="checkbox" id="adult" ${s.adult?'checked':''}></label>`}<label class="sw"><span>Bild als Chat-Hintergrund</span><input type="checkbox" id="bg" ${s.bg?'checked':''}></label>
<label for="voice">Vorlesestimme</label><select id="voice"><option value="">Automatisch</option>${voices().map(v=>`<option ${v.voiceURI===s.voice?'selected':''} value="${esc(v.voiceURI)}">${esc(v.name)}</option>`).join('')}</select>
<h2>Sicherung</h2><small>${ART?'Deine Chats werden privat mit deinem Claude-Konto gespeichert. Eine Sicherung kannst du auch in die eigene App laden.':'Alles liegt nur in diesem Browser. Sichere wichtige Chats ab und zu. Der KI-Zugang ist nicht enthalten.'}</small><div class="btns"><button class="b" data-a="export">Sicherung speichern</button><button class="b" data-a="import">Sicherung laden</button><button class="b bad" data-a="wipe">Alle Chats löschen</button></div><input id="imp" type="file" accept=".json,application/json" hidden></main>`+nav()},
create(){D??=S.draft||{id:'',name:'',age:'',category:'Romantik',tagline:'',persona:'',scenario:'',greeting:'',examples:'',tags:'',look:'',img:'',ok:false};
 const f=(k,t,h,rows,gen=1,max=8000)=>`<div class="lab"><span id="l-${k}">${t}</span>${gen?`<button data-write="${k}" ${busyF?'disabled':''}>${busyF===k?'Schreibt …':'Schreib das für mich'}</button>`:''}</div>${rows?`<textarea data-f="${k}" id="f-${k}" aria-labelledby="l-${k}" rows="${rows}" maxlength="${max}" placeholder="${h}">${esc(D[k])}</textarea>`:`<input data-f="${k}" id="f-${k}" aria-labelledby="l-${k}" maxlength="${max}" placeholder="${h}" value="${esc(D[k])}">`}`;
 const prev=`<div class="card prev" id="prev">${img(D,0)}<div><b>${esc(D.name||'Name')}</b><span>${esc(D.tagline||'Ein Satz, der neugierig macht')}</span></div></div>`;
 return `<main><h1>${D.id?'Figur bearbeiten':'Neue Figur'}</h1><div class="prog" role="img" aria-label="Schritt ${step} von 3">${[1,2,3].map(n=>`<i class="${n<=step?'on':''}"></i>`).join('')}</div>${prev}${
 step===1?`${f('name','Name','Wie heißt die Figur?',0,0,40)}<label>Alter <small>mindestens 18</small><input data-f="age" id="f-age" type="number" inputmode="numeric" min="18" value="${esc(D.age)}"></label><h2>Bild</h2><div class="btns" style="margin:0 0 6px"><button class="b" data-a="upload">Hochladen</button><button class="b" data-a="gallery">Aus Galerie</button></div><input id="up" type="file" accept="image/*" hidden>${ART?'':f('look','Oder von der KI erstellen lassen','Zum Beispiel: Mann um 35, dunkle Locken, Lederjacke, regnerische Stadt bei Nacht',2,0,600)}${ART?'':`<button class="b wide" style="margin-top:10px" data-a="genimg" ${busyF?'disabled':''}>${busyF==='img'?'Bild entsteht …':'Bild erstellen'}</button>`}`
 :step===2?`${f('tagline','Kurzbeschreibung','Ein Satz, der neugierig macht',0,1,90)}${f('persona','Persönlichkeit','Charakter, Geschichte, Sprechweise, Wünsche, Schwächen',8)}<label>Kategorie<select data-f="category">${CATS.map(c=>`<option ${c===D.category?'selected':''}>${c}</option>`).join('')}</select></label>${f('tags','Schlagwörter','mit Komma getrennt',0,0,120)}`
 :`${f('scenario','Ausgangslage','Wo seid ihr, und woher kennt ihr euch?',3)}${f('greeting','Erste Nachricht','So eröffnet die Figur den Chat. Handlungen in *Sternchen*.',6)}${f('examples','Beispieldialog','Du: Hallo&#10;Bot: Na endlich.',5)}<label class="sw"><small style="font-size:15px">Die Figur ist erfunden und erwachsen, das Bild zeigt keine reale Person.</small><input type="checkbox" id="okreal" ${D.ok?'checked':''}></label>`
 }<div class="btns">${step>1?'<button class="b" data-a="prev">Zurück</button>':D.id||S.draft?'<button class="b" data-a="discard">Verwerfen</button>':''}<button class="b main" data-a="${step<3?'next':'savebot'}">${step<3?'Weiter':'Fertig, chatten'}</button></div></main>`+nav()},
chat(){const c=chat(cur),b=bot(c.id_bot),run=G?.id===c.id;return `<div class="chat">${S.set.bg?`<div class="bgp">${img(b,0)}</div>`:''}<div class="top"><button class="ic on" data-go="chats" aria-label="Zurück">${ic('back')}</button><button class="who" data-a="info">${img(b,0)}<span class="ell">${esc(b.name)}</span></button><button class="ic on" data-a="menu" aria-label="Menü">${ic('more')}</button></div>
<div id="log" aria-live="polite">${b.scenario?`<div class="scene">${esc(b.scenario)}</div>`:''}${c.log.map((m,i)=>msg(c,m,i,run)).join('')}${c.err?`<div class="err">${esc(c.err)} <button data-a="retry">Erneut versuchen</button></div>`:''}</div>
${c.steer?`<div class="steer"><span class="ell">Regie: ${esc(c.steer)}</span><button data-a="unsteer">Beenden</button></div>`:''}
<div class="send"><div class="pill"><button class="ic" data-a="pickpersona" aria-label="Persona wählen">${img(persona(c),0)}</button><textarea id="t" rows="1" placeholder="Nachricht" aria-label="Nachricht" maxlength="4000">${esc(drafts[c.id])}</textarea>${run?`<button class="ic go" data-a="stop" aria-label="Stoppen">${ic('stop')}</button>`:`<button class="ic go" data-a="send" aria-label="Senden, leer für Weitererzählen">${ic('up')}</button>`}</div><button class="ic on" style="height:52px" data-a="more" aria-label="Szene weiterlaufen lassen" ${run?'disabled':''}>${ic('ff')}</button></div></div>`}};
const canRegen=c=>{const m=c.log.at(-1);return m&&(m.role==='user'||m.role==='bot'&&c.log.length>1)};
const msg=(c,m,i,run)=>{const t=txt(m),end=i===c.log.length-1;return `<div class="m ${m.role}" data-m="${m.id}" ${m.role==='note'?'':'role="button" tabindex="0"'}>${t?fmt(t):'<span class="dots" aria-label="schreibt"><i></i><i></i><i></i></span>'}</div>${m.role==='bot'&&!run&&(end||m.alts.length>1)?`<div class="alt">${m.alts.length>1?`<button class="ic" data-alt="-1" data-id="${m.id}" aria-label="Vorige Variante" ${m.i?'':'disabled'}>${ic('l')}</button><span>${m.i+1} / ${m.alts.length}</span><button class="ic" data-alt="1" data-id="${m.id}" aria-label="Nächste Variante" ${m.i<m.alts.length-1?'':'disabled'}>${ic('r')}</button>`:''}${end?`${canRegen(c)?`<button class="act" data-a="regen">${ic('redo',18)}Neu</button>`:''}<button class="act" data-ma="rewrite" data-id="${m.id}">${ic('wand',18)}Umschreiben</button><button class="act" data-ma="edit" data-id="${m.id}">${ic('edit',18)}Bearbeiten</button>`:''}</div>`:''}`};
const paint=(c,m)=>{if(cur!==c.id)return;const l=$('#log'),e=l&&$(`[data-m="${m.id}"]`,l);if(!e)return;const near=l.scrollHeight-l.scrollTop-l.clientHeight<90;e.innerHTML=fmt(txt(m));if(near)l.scrollTop=l.scrollHeight};
const draw=(keep)=>{const o=$('main')?.scrollTop,foc=document.activeElement?.id==='t';app.innerHTML=V[view]();if(view==='me')loadFree();if(view==='chat'){const l=$('#log');l.scrollTop=l.scrollHeight;size();if(foc)$('#t').focus({preventScroll:true})}else if(keep&&$('main')){$('main').style.animation='none';$('main').scrollTop=o||0}};
const size=()=>{const t=$('#t');if(t){t.style.height='auto';t.style.height=Math.min(132,t.scrollHeight)+'px'}};
const go=(v,id=null)=>{speechSynthesis?.cancel();if(view==='create'&&v!=='create'&&D&&!D.id&&(D.name||D.persona)){S.draft=D;save()}if(v!=='create'){D=null;step=1}view=v;cur=id;draw()};
const start=b=>{const c={id:uid(),id_bot:b.id,log:[{id:uid(),role:'bot',alts:[b.greeting],i:0}],memo:'',sum:'',sumTo:0,persona:'',steer:'',t:Date.now()};S.chats.push(c);save();go('chat',c.id)};
const info=b=>{const n=last().filter(c=>c.id_bot===b.id);openSheet(`<div class="card hero" style="max-height:38dvh;width:100%">${img(b,0)}<div><b>${esc(b.name)}, ${esc(b.age)}</b><span>${esc(b.tagline)}</span></div></div>${b.scenario?`<p>${esc(b.scenario)}</p>`:''}<div class="wrap">${[b.category,...(b.tags||[])].map(t=>`<span class="chip">${esc(t)}</span>`).join('')}</div><div class="btns"><button class="b" data-fav="${esc(b.id)}" aria-pressed="${S.fav.includes(b.id)}" aria-label="Favorit"><span style="color:${S.fav.includes(b.id)?'var(--hot)':'inherit'}">${ic('heart')}</span></button><button class="b main" data-new="${esc(b.id)}">${n.length?'Neuer Chat':'Chat starten'}</button></div>${n.map(c=>`<button class="opt" data-chat="${c.id}">${ic('chat')}<span class="ell">Weiter vom ${ago(c.t)}: ${esc((txt(c.log.at(-1)||{text:''})||'').replace(/\*/g,'').slice(0,60))}</span></button>`).join('')}<button class="opt" data-remix="${esc(b.id)}">${ic('edit')}${b.builtin?'Kopieren und anpassen':'Figur bearbeiten'}</button>${b.builtin?'':`<button class="opt bad" data-delbot="${esc(b.id)}">${ic('del')}Figur löschen</button>`}`)};
const voices=()=>{try{return speechSynthesis.getVoices().filter(v=>/^de/i.test(v.lang))}catch{return[]}};
let utt;const speak=t=>{try{speechSynthesis.cancel();utt=new SpeechSynthesisUtterance(t.replace(/\*/g,''));utt.lang='de-DE';const v=voices().find(x=>x.voiceURI===S.set.voice)||voices()[0];if(v)utt.voice=v;speechSynthesis.speak(utt)}catch{toast('Vorlesen geht in diesem Browser nicht.')}};
const swipeAlt=d=>{const c=chat(cur),m=c.log.at(-1);if(G||m?.role!=='bot')return;const n=m.i+d;if(n<0)return;if(n>=m.alts.length){if(c.log.length>1)reply(c,m);return}m.i=n;save();draw()};
const persSheet=c=>openSheet(`<h2>${c?'Wer bist du in diesem Chat?':'Deine Personas'}</h2>${S.personas.map(p=>`<div class="li"><button data-pp="${p.id}" style="display:flex;gap:13px;align-items:center;flex:1;text-align:left;min-height:64px">${img(p)}<span><b>${esc(p.name)}</b>${(c?persona(c):persona()).id===p.id?' <small style="display:inline;color:var(--hot)">aktiv</small>':''}<small class="ell">${esc(p.desc)}</small></span></button><button class="ic" data-pe="${p.id}" aria-label="${esc(p.name)} bearbeiten">${ic('edit')}</button></div>`).join('')}<button class="b main wide" style="margin-top:16px" data-pe="">Neue Persona</button>`);
let P=null;const persEdit=()=>openSheet(`<h2>Persona</h2><button data-a="pimg" style="display:block;margin:auto" aria-label="Bild ändern">${img(P,0).replace('<img','<img class="av" style="width:96px;height:96px"')}</button><input id="pup" type="file" accept="image/*" hidden><label>Name<input id="pn" maxlength="40" value="${esc(P.name)}"></label><label>Über dich<textarea id="pd" maxlength="2000" placeholder="Aussehen, Beruf, Vorlieben, was die Figuren wissen sollen">${esc(P.desc)}</textarea></label><div class="btns">${P.id&&S.personas.length>1?'<button class="b bad" data-a="pdel">Löschen</button>':''}<button class="b main" data-a="psave">Speichern</button></div>`);
const writeField=async k=>{if(!key)return connect();if(!D.name)return toast('Gib zuerst im ersten Schritt einen Namen ein.');busyF=k;draw(1);const want={tagline:'eine Kurzbeschreibung, höchstens 70 Zeichen, die neugierig macht',persona:'die Persönlichkeit in 100 bis 140 Wörtern: Wesen, Geschichte, Sprechweise, Wünsche, Schwäche, Verhältnis zum Gegenüber',scenario:'die Ausgangslage in 1 bis 2 Sätzen, Gegenüber mit „du“',greeting:'die erste Nachricht der Figur, 50 bis 80 Wörter, Handlungen in *Sternchen*, mit einem Aufhänger am Ende',examples:'zwei kurze Beispielwechsel, Zeilen beginnen mit "Du:" und "Bot:"'}[k];
 const d=D;try{const o=(await once('Du entwirfst erfundene, eindeutig erwachsene Figuren für einen Rollenspiel-Chat. Eigenständig, konkret, ohne Klischees, keine realen Personen, nichts Sexuelles. Antworte auf Deutsch nur mit dem gewünschten Text, ohne Einleitung.',`Figur: ${d.name}, ${d.age||'30'} Jahre, ${d.category}\nKurz: ${d.tagline}\nPersönlichkeit: ${d.persona}\nAussehen: ${d.look}\nLage: ${d.scenario}\n${d[k]?'Bisheriger Entwurf, bitte verbessern: '+d[k]+'\n':''}\nSchreibe ${want}.`)).replace(/^["„]|["“]$/g,'');if(!Safety.bot({...d,age:+d.age||30,tags:[],[k]:o}))throw Error('Der Vorschlag war nicht verwendbar. Versuch es noch einmal.');if(o)d[k]=o}catch(e){toast(e.message)}busyF='';if(view==='create')draw(1)};
const dl=async(n,t)=>{if(ART){try{const d=await window.claude?.use('downloads');if(!d)throw 0;await d.save({filename:n,data:t})}catch{toast('Die Datei wurde nicht gespeichert.')}return}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'application/octet-stream'}));a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)};
const guard=(t,c,log)=>Safety.check(t,recent(log),sheetOf(bot(c.id_bot),c));
const C=()=>chat(cur);

/* ---------- Aktionen ---------- */
const A={
close:closeSheet,sheetsave:()=>onSave?.(),connect,login,
savekey(){const k=$('#k').value.trim();if(!k)return;key=k;lsSet('velora.key',k);closeSheet();toast('Zugang gespeichert.');draw(1)},
send(){const c=C(),v=$('#t').value.trim();if(G)return toast('Einen Moment, es wird noch geschrieben.');if(!key)return connect();if(v){const bad=guard(v,c,c.log);drafts[c.id]='';if(bad){c.log.push({id:uid(),role:'note',text:bad});save();return draw()}c.log.push({id:uid(),role:'user',text:v});c.t=Date.now();save()}reply(c)},
stop:()=>G?.ctl.abort(),
regen(){const c=C(),m=c.log.at(-1);m.role==='bot'?reply(c,m):reply(c)},retry(){reply(C())},
more(){reply(C())},selftest,
info:()=>info(bot(C().id_bot)),
menu(){openSheet(`<button class="opt" data-a="steer">${ic('wand')}Regieanweisung geben</button><button class="opt" data-a="memo">${ic('mem')}Gedächtnis</button><button class="opt" data-a="pickpersona">${ic('user')}Persona wechseln</button><button class="opt" data-a="newchat">${ic('chat')}Neuer Chat mit dieser Figur</button><button class="opt" data-a="textout">${ic('copy')}Chat als Text speichern</button><button class="opt bad" data-a="delchat">${ic('del')}Chat löschen</button>`)},
steer(){const c=C();editSheet('Regieanweisung',c.steer,v=>{const bad=guard(v,c,c.log);if(bad)return toast(bad);c.steer=v;save();closeSheet();draw()},'Zum Beispiel: Sei misstrauischer. Oder: Ein Gewitter zieht auf. Sie gilt, bis du sie beendest.')},
unsteer(){C().steer='';save();draw()},
memo(){const c=C();openSheet(`<h2>Gedächtnis</h2><label>Feste Erinnerungen<textarea id="ev" rows="6" placeholder="Eine Tatsache pro Zeile">${esc(c.memo)}</textarea></label><label>Zusammenfassung <small>schreibt die KI bei langen Chats</small><textarea id="es" rows="7">${esc(c.sum)}</textarea></label><div class="btns"><button class="b main" data-a="sheetsave">Speichern</button></div>`);onSave=()=>{const m=$('#ev').value.trim(),s=$('#es').value.trim(),bad=Safety.check(m+'\n'+s,recent(c.log));if(bad)return toast(bad);c.memo=m;c.sum=s;save();closeSheet();toast('Gemerkt.')}},
newchat(){const b=bot(C().id_bot);closeSheet();start(b)},
textout(){const c=C(),b=bot(c.id_bot);closeSheet();dl(`velora-${b.name.toLowerCase().replace(/[^a-z0-9]+/g,'-')}.txt`,real(c).map(m=>(m.role==='bot'?b.name:persona(c).name)+':\n'+txt(m)).join('\n\n'))},
delchat(){const c=C();confirmSheet('Chat löschen?','Der Verlauf ist danach weg.','Löschen',()=>{if(G?.id===c.id)G.ctl.abort();gone(c.id);S.chats=S.chats.filter(x=>x!==c);save();go('chats')})},
pickpersona:()=>persSheet(C()),personas:()=>persSheet(null),
pimg:()=>$('#pup').click(),
psave(){P.name=$('#pn').value.trim()||'Du';P.desc=$('#pd').value.trim();if(!Safety.bot({name:P.name,persona:P.desc,age:18}))return toast('Personas müssen erwachsen sein.');if(P.id)S.personas=S.personas.map(x=>x.id===P.id?P:x);else{P.id=uid();S.personas.push(P)}save();closeSheet();draw(1)},
pdel(){S.personas=S.personas.filter(x=>x.id!==P.id);if(S.persona===P.id)S.persona=S.personas[0].id;save();closeSheet();draw(1)},
upload:()=>$('#up').click(),
gallery(){openSheet(`<h2>Bild wählen</h2><div class="pics">${PICS.map(p=>`<button data-pic="${p}" aria-pressed="${D.img===p}" aria-label="Porträt wählen">${img({img:p})}</button>`).join('')}</div>`)},
async genimg(){if(!key)return connect();const d=D;if(!d.look.trim())return toast('Beschreibe zuerst, wie die Figur aussehen soll.');busyF='img';draw(1);try{d.img=await makeImage(d.look,d.age)}catch(e){toast(e.message)}busyF='';if(view==='create')draw(1)},
next(){if(step===1){if(!D.name.trim())return toast('Die Figur braucht einen Namen.');if(!(+D.age>=18))return toast('Die Figur muss mindestens 18 sein.');if(!D.img)return toast('Wähle, lade oder erstelle ein Bild.')}if(step===2&&!D.persona.trim())return toast('Beschreibe die Persönlichkeit.');step++;draw()},
prev(){step--;draw()},discard(){S.draft=null;D=null;step=1;save();draw()},
savebot(){if(!D.greeting.trim())return toast('Die Figur braucht eine erste Nachricht.');if(!D.ok)return toast('Bitte bestätige den letzten Punkt.');const b={...D,age:+D.age,id:D.id||uid(),tags:D.tags.split(',').map(x=>x.trim()).filter(Boolean)};delete b.ok;if(!Safety.bot(b))return toast('Die Figur muss eindeutig erwachsen sein. Entferne Hinweise auf Minderjährige.');const isNew=!S.bots.some(x=>x.id===b.id);S.bots=isNew?[b,...S.bots]:S.bots.map(x=>x.id===b.id?b:x);S.draft=null;D=null;step=1;save();const c=last().find(x=>x.id_bot===b.id);c?go('chat',c.id):start(b)},
export:()=>dl('velora-sicherung.json',JSON.stringify({velora:1,...S})),import:()=>$('#imp').click(),
wipe:()=>confirmSheet('Alle Chats löschen?','Deine Figuren und Personas bleiben.','Löschen',()=>{G?.ctl.abort();gone(...S.chats.map(c=>c.id));S.chats=[];save();draw(1)})};
const msgSheet=id=>{const c=C(),i=c.log.findIndex(m=>m.id===id),m=c.log[i];if(!m||m.role==='note'||G?.m===m)return;openSheet(`${[...(m.role==='bot'?[['rewrite','Mit Anweisung umschreiben','wand']]:[]),['edit','Bearbeiten','edit'],['copy','Kopieren','copy'],['say','Vorlesen','vol'],['pin','Ins Gedächtnis übernehmen','pin'],['fork','Ab hier neuen Chat abzweigen','fork']].map(([a,t,n])=>`<button class="opt" data-ma="${a}" data-id="${id}">${ic(n)}${t}</button>`).join('')}${i?`<button class="opt bad" data-ma="del" data-id="${id}">${ic('del')}Ab hier löschen</button>`:''}`)};
const WISH=['Kürzer','Ausführlicher','Zärtlicher','Frecher','Leidenschaftlicher','Kühler','Lustiger','Mehr Dialog','Mehr Handlung','Mehr Gefühle','Keine Fragen'];
const MA={
rewrite(c,m,i){if(G)return toast('Warte, bis die Antwort fertig ist.');if(!key)return connect();openSheet(`<h2>Nachricht umschreiben</h2><small>Sag der KI, was anders sein soll. Die alte Fassung bleibt als Variante erhalten.</small><textarea id="ev" rows="3" maxlength="1000" aria-label="Dein Wunsch" placeholder="Zum Beispiel: Sie zögert erst und gibt dann zu, dass sie eifersüchtig ist."></textarea><div class="wrap" style="margin-top:12px">${WISH.map(w=>`<button class="chip" data-rw="${w}">${w}</button>`).join('')}</div><div class="btns"><button class="b" data-a="close">Abbrechen</button><button class="b main" data-a="sheetsave">Umschreiben</button></div>`);
 onSave=()=>{const v=$('#ev').value.trim();if(!v)return toast('Schreib kurz, was anders sein soll.');const bad=guard(v,c,c.log.slice(0,i+1));if(bad)return toast(bad);closeSheet();reply(c,m,v)}},
edit(c,m,i){editSheet('Nachricht bearbeiten',txt(m),v=>{if(!v)return;const bad=m.role==='bot'?Safety.output(v,recent(c.log.slice(0,i)),sheetOf(bot(c.id_bot),c)):guard(v,c,c.log.slice(0,i));if(bad)return toast(bad);if(G)return toast('Warte, bis die Antwort fertig ist.');closeSheet();if(m.role==='bot'){m.alts[m.i]=v;save();draw()}else{m.text=v;cut(c,i+1);save();draw();reply(c)}},m.role==='user'?'Die Szene geht ab hier neu weiter. Spätere Nachrichten werden gelöscht.':'')},
async copy(c,m){try{await navigator.clipboard.writeText(txt(m));toast('Kopiert.')}catch{toast('Kopieren hat nicht geklappt.')}closeSheet()},
say(c,m){speak(txt(m));closeSheet()},
pin(c,m){editSheet('Was soll gemerkt werden?',txt(m).replace(/\*/g,'').slice(0,400),v=>{const bad=Safety.check(v,recent(c.log));if(bad)return toast(bad);c.memo=(c.memo?c.memo+'\n':'')+v;save();closeSheet();toast('Gemerkt.')},'Kürze den Text auf das Wichtige.')},
fork(c,m,i){const n=structuredClone({...c,busy:undefined});n.id=uid();n.t=Date.now();cut(n,i+1);S.chats.push(n);save();closeSheet();go('chat',n.id);toast('Neuer Zweig. Der alte Chat bleibt erhalten.')},
del(c,m,i){if(G)return toast('Warte, bis die Antwort fertig ist.');cut(c,i);save();closeSheet();draw()}};

document.addEventListener('click',e=>{if(e.target===scrim)return closeSheet();const t=e.target.closest('button,[data-m]');if(!t)return;const d=t.dataset;
 if('m'in d){if(!getSelection().toString())msgSheet(d.m)}
 else if(d.go)go(d.go);else if(d.bot){const c=last().find(x=>x.id_bot===d.bot);info(bot(d.bot))}
 else if(d.chat){closeSheet();go('chat',d.chat)}else if(d.new){closeSheet();start(bot(d.new))}
 else if(d.alt){const c=C(),m=c.log.find(x=>x.id===d.id),n=m.i+ +d.alt;if(!G&&m.alts[n]!=null){m.i=n;c.t=Date.now();save();const l=$('#log'),y=l.scrollTop;draw();$('#log').scrollTop=y}}
 else if(d.rw){const t=$('#ev');t.value=(t.value.trim()?t.value.trim()+', ':'')+d.rw}
 else if('cat'in d){cat=d.cat;draw(1)}else if(d.tag){q=q===d.tag?'':d.tag;draw(1)}
 else if(d.fav){S.fav=S.fav.includes(d.fav)?S.fav.filter(x=>x!==d.fav):[...S.fav,d.fav];save();info(bot(d.fav));if(view!=='chat')draw(1)}
 else if(d.remix){const b=bot(d.remix);closeSheet();go('create');D={...b,id:b.builtin?'':b.id,builtin:undefined,new:undefined,name:b.name,tags:(b.tags||[]).join(', '),examples:exText(b.examples),look:b.look||'',ok:false};step=1;draw()}
 else if(d.delbot)confirmSheet('Figur löschen?','Auch alle Chats mit ihr werden gelöscht.','Löschen',()=>{G?.ctl.abort();gone(d.delbot,...S.chats.filter(c=>c.id_bot===d.delbot).map(c=>c.id));S.chats=S.chats.filter(c=>c.id_bot!==d.delbot);S.bots=S.bots.filter(b=>b.id!==d.delbot);save();go('home')})
 else if(d.len){S.set.len=d.len;save();draw(1)}else if(d.pic){D.img=d.pic;closeSheet();draw(1)}
 else if(d.pp){if(view==='chat')C().persona=d.pp;else S.persona=d.pp;save();closeSheet();draw(1)}
 else if('pe'in d){P={...(S.personas.find(p=>p.id===d.pe)||{id:'',name:'',desc:'',img:''})};persEdit()}
 else if(d.write)writeField(d.write)
 else if(d.ma){const c=C(),i=c.log.findIndex(m=>m.id===d.id);if(i>=0)MA[d.ma](c,c.log[i],i)}
 else if(d.a)A[d.a]?.()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sheet.hidden)closeSheet();if(e.key==='Enter'&&e.target.dataset?.m)msgSheet(e.target.dataset.m)});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='t'){drafts[cur]=t.value;size()}else if(t.id==='q'){q=t.value;$('#res').innerHTML=grid(found())}else if(t.id==='temp'){S.set.temp=+t.value;$('#tv').textContent=t.value;save()}else if(t.dataset.f){D[t.dataset.f]=t.value;const p=$('#prev');if(t.dataset.f==='name')$('b',p).textContent=t.value||'Name';if(t.dataset.f==='tagline')$('span',p).textContent=t.value}});
document.addEventListener('change',async e=>{const t=e.target,f=t.files?.[0];
 if(t.id==='adult'||t.id==='bg'||t.id==='priv'){S.set[t.id]=t.checked;save()}if(t.id==='okreal')D.ok=t.checked;if(t.id==='voice'){S.set.voice=t.value;save()}
 if(t.id==='model'){if(t.value==='+'){editSheet('Modell eintragen','',v=>{if(v)S.set.model=v.split(/\s/)[0];save();closeSheet();draw(1)},'Die Modell-ID steht bei OpenRouter auf der Seite des Modells.')}else{S.set.model=t.value;save()}}
 if(f&&t.id==='up'){try{D.img=await shrink(f);draw(1)}catch{toast('Dieses Bild lässt sich nicht lesen.')}}
 if(f&&t.id==='pup'){try{P.name=$('#pn').value;P.desc=$('#pd').value;P.img=await shrink(f,320);persEdit()}catch{toast('Dieses Bild lässt sich nicht lesen.')}}
 if(f&&t.id==='imp'){try{const o=JSON.parse(await f.text());if(!o.velora||!Array.isArray(o.bots)||!Array.isArray(o.chats)||!Array.isArray(o.personas)||!o.personas.length)throw 0;delete o.velora;const url=S.set.url;S={...S,...o,bots:o.bots.filter(b=>/^[\w-]+$/.test(b.id)&&Safety.bot(b)).map(b=>({...b,builtin:undefined})),personas:o.personas.filter(p=>/^\w+$/.test(p.id)),chats:o.chats.filter(c=>/^\w+$/.test(c.id)&&Array.isArray(c.log)&&c.log.every(m=>/^\w+$/.test(m.id)&&/^(bot|user|note)$/.test(m.role))),set:{...S.set,...o.set,url}};await flush();toast('Sicherung geladen.');draw(1)}catch{toast('Das ist keine gültige Sicherung.')}}});
let tx,ty;document.addEventListener('touchstart',e=>{const m=e.target.closest?.('.m.bot');tx=m&&m.dataset.m===C()?.log.at(-1)?.id?e.touches[0].clientX:null;ty=e.touches[0].clientY},{passive:true});
document.addEventListener('touchend',e=>{if(tx==null)return;const x=e.changedTouches[0].clientX-tx,y=e.changedTouches[0].clientY-ty;tx=null;if(Math.abs(x)>60&&Math.abs(y)<50)swipeAlt(x<0?1:-1)},{passive:true});
const vv=window.visualViewport;vv?.addEventListener('resize',()=>{document.documentElement.style.setProperty('--h',vv.height+'px');scrollTo(0,0);const l=$('#log');if(l)l.scrollTop=l.scrollHeight});
try{speechSynthesis.onvoiceschanged=()=>view==='me'&&sheet.hidden&&draw(1)}catch{}
(async()=>{try{DB=await openDB();const o=await store('readonly',s=>s.get('state'));if(o){S={...S,...o,set:{...S.set,...o.set}};if(!o.set?.freeInit&&S.set.model===MODELS[0][0])S.set.model=FREE[0][0];S.set.freeInit=true;if(o.set&&o.set.priv===undefined&&S.set.model===FREE[1][0])S.set.model=FREE[0][0]}S.chats.forEach(c=>{delete c.busy;c.log=c.log.filter(m=>txt(m))});navigator.storage?.persist?.()}catch{toast('Dieser Browser speichert nichts dauerhaft. Ist der private Modus an?')}
 key=ART?'claude':lsGet('velora.key');
 if(ART){const hot=window.claude?.hot;hot?.snapshot?.(()=>({view,cur,cat,q,step,drafts,D}));const go2=d=>{if(d?.view&&(d.view!=='chat'||chat(d.cur))){({view,cat,q,step,drafts}=d);cur=d.cur;D=d.D}draw();cloudLoad()};hot?.ready?hot.ready(go2):go2(hot?.data);return}
 draw();finishLogin()})();
}
