const $=id=>document.getElementById(id)
const fields=['role','city','mode','company','order'].map($)
const read=(k,d)=>JSON.parse(localStorage.getItem('mira.'+k)||'null')||d
const save=(k,v)=>localStorage.setItem('mira.'+k,JSON.stringify(v))
const filters=read('filters',[])
fields.forEach((el,i)=>{if(filters[i])el.value=filters[i];el.oninput=()=>{save('filters',fields.map(f=>f.value));render(tab)}})
const states=read('status',{})
const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()
function matches(j,f){
 const [role,city,mode,company]=f.map(clean)
 const text=clean(j.title+' '+j.place)
 return role.split(/\s+/).every(t=>clean(j.title+' '+j.company).includes(t))&&clean(j.place).includes(city)&&(!company||company===clean(j.company))&&(!mode||(mode==='worldwide'?/worldwide|anywhere in the world/.test(clean(j.place)):({remoto:/remot|home office|home based|worldwide/,hibrido:/hybrid|hibrid/,presencial:/presencial|on.site|in.office/})[mode]?.test(text)))
}
const feed='https://raw.githubusercontent.com/Kalebreus/portifolio/main/mira-vagas/vagas.json'
let remote=[],jobs=[],tab=0,limit=15,loaded=false
const el=(tag,text,cls='')=>{const e=document.createElement(tag);e.textContent=text;e.className=cls;return e}
const brands={Canonical:['C','#b94016'],GitLab:['GL','#833d95'],Datadog:['DD','#632ca6'],Elastic:['E','#006878'],Stripe:['S','#5348cb'],'Stone':['S','#077b50'],'Wellhub':['W','#9232b8'],'VTEX':['V','#cf1558'],'Wildlife Studios':['WS','#234a7d']}
function render(t){
 tab=t
 document.querySelectorAll('nav button').forEach((b,i)=>b.classList.toggle('active',[0,2,3,1][i]===t))
 const list=$('list'), f=fields.map(x=>x.value)
 list.replaceChildren()
 if(t===1){
 list.append(el('h2','Prompts personalizados'))
 ;['Adaptar meu currículo','Simular uma entrevista','Planejar um projeto de portfólio'].forEach((title,i)=>{
 const card=el('article',''),copy=el('button','Copiar prompt'),box=el('div','')
 const prompt=title+' para '+(f.slice(0,4).filter(Boolean).join(', ')||'uma vaga a definir')+'. '+['Compare a vaga com meu currículo e sugira ajustes sem inventar experiência.','Faça uma pergunta por vez e dê feedback com exemplos.','Sugira três projetos com etapas e critérios de sucesso.'][i]+' Peça os dados que faltarem antes de começar.'
 box.append(el('b',title),el('small',prompt));copy.onclick=async()=>{try{await navigator.clipboard.writeText(prompt);copy.textContent='Copiado ✓'}catch{window.prompt('Copie o texto',prompt)}}
 card.append(box,copy);list.append(card)})
 return}
 const key=t===2?'saved':'applied'
 const all=new Map((t===4?remote:jobs).map(j=>[j.url,j]))
 if(t===2||t===3)for(const s of Object.values(states))if(!all.has(s.job.url))all.set(s.job.url,{...s.job,old:true})
 const results=[...all.values()].filter(j=>(t===0||t===4||states[j.url]?.[key])&&matches(j,f)).sort((a,b)=>$('order').selectedIndex?a.company.localeCompare(b.company):Date.parse(b.date)-Date.parse(a.date))
 list.append(el('h2',({0:'Vagas encontradas',2:'Vagas salvas',3:'Candidaturas enviadas',4:'Resultados do n8n'})[t]+' · '+results.length))
 if(!results.length)list.append(el('p',!loaded?'Aguardando dados…':t===2?'Use Salvar em uma vaga ou limpe os filtros.':t===3?'Após se candidatar no site da empresa, marque “Já me candidatei”.':'Tente um cargo mais amplo ou limpe os filtros.'))
 results.slice(0,limit).forEach(j=>{
 const card=el('article',''),box=el('div',''),[name,color]=brands[j.company],icon=el('em',name)
 icon.style.background=color
 box.append(el('label',j.company+'   ·   '+(j.old?'Fora da coleta atual':new Date(j.date).toLocaleDateString('pt-BR'))),el('b',j.title),el('small',j.place))
 card.append(icon,box)
 for(const [k,off,on] of [['saved','☆ Salvar','★ Salva'],['applied','Já me candidatei','✓ Enviei']]){
 const active=!!states[j.url]?.[k],b=el('button',active?on:off,active?'on':'')
 b.setAttribute('aria-pressed',active)
 b.onclick=()=>{states[j.url]={...states[j.url],job:j,[k]:!active};save('status',states);render(t)}
 card.append(b)}
 const a=el('a','Ver vaga ↗');a.href=j.url;a.target='_blank';a.rel='noreferrer';card.append(a);list.append(card)
 })
 if(results.length>limit){let more=el('button','Mostrar mais vagas');more.onclick=()=>{limit+=15;render(t)};list.append(more)}
 if(t===0){
 const q=encodeURIComponent(f.slice(0,4).filter(Boolean).join(' '))
 list.append(el('h2','Ampliar a busca'))
 const bar=el('div','','bar')
 for(const [name,url] of Object.entries({LinkedIn:'https://www.linkedin.com/jobs/search/?keywords=',Indeed:'https://br.indeed.com/jobs?q=',Gupy:'https://www.google.com/search?q=site%3Agupy.io%2Fjobs%2F+',Google:'https://www.google.com/search?q=vagas+'})){
 let a=el('a',name+' ↗');a.href=url+q;a.target='_blank';a.rel='noreferrer';bar.append(a)}
 list.append(bar)}
}
$('clear').onclick=()=>{fields.forEach(e=>e.tagName==='SELECT'?e.selectedIndex=0:e.value='');save('filters',[]);render(tab)}
$('search').onsubmit=e=>{e.preventDefault();limit=15;render(0);$('list').scrollIntoView()}
function valid(j){return Object.hasOwn(brands,j.company)&&/^https:\/\/(?:([\w-]+\.)*greenhouse\.io|stripe\.com|careers\.datadoghq\.com|jobs\.elastic\.co)\//.test(j.url)&&typeof j.title==='string'&&typeof j.place==='string'}
async function refresh(){
 for(const url of [feed,'vagas.json'])try{
 const r=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(10000)}),data=await r.json()
 const next=data.jobs.filter(valid)
 if(!next.length)continue
 jobs=next;loaded=true;$('sync').textContent='● Coleta de '+new Date(data.time).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})+(url===feed?'':' · cópia local')+(data.stale?.length?' · Sem atualização: '+data.stale.join(', '):'')
 if(tab!==4)render(tab);return
 }catch{}
 $('sync').textContent='Sem conexão com a base. Tente recarregar.';loaded=true;render(tab)
}
async function run(){
 const hook=$('hook')
 if(!/^https:\/\//i.test(hook.value)||!hook.checkValidity())return $('config').showModal()
 $('msg').textContent='Consultando o n8n…'
 try{
 const r=await fetch(hook.value,{method:'POST',body:new URLSearchParams({cargo:fields[0].value,local:fields[1].value,modalidade:fields[2].value}),credentials:'omit',signal:AbortSignal.timeout(20000)})
 const data=await r.json()
 if(!Array.isArray(data.jobs))throw Error()
 remote=data.jobs.filter(valid);render(4);$('msg').textContent='Consulta concluída.'}
 catch{$('msg').textContent='Falha na consulta. Confira o fluxo publicado, a URL e o CORS.'}
 $('msg').scrollIntoView()
}
render(0);refresh();setInterval(refresh,900000)
