const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const menu=$('.menu')
function toggle(open){menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰';$('nav').classList.toggle('open',open)}
menu.onclick=()=>toggle(!$('nav').classList.contains('open'))
all('header a').forEach(a=>a.onclick=()=>toggle(false))
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
function active(){let section=all('main section').filter(s=>s.getBoundingClientRect().top<=150).pop();all('nav a').forEach(a=>a.classList.toggle('current',a.hash==='#'+section?.id))}
onscroll=active;active()
let slide=0
all('.controls button').forEach((b,i)=>b.onclick=()=>{
slide=(slide+(i?1:2))%3
all('.scene img').forEach((img,j)=>img.classList.toggle('visible',slide===j))
$('.controls span').textContent='0'+(slide+1);$('.track i').style.width=(slide+1)*100/3+'%'})
$('.stats').innerHTML=[['panel',64,'MW','Installation & commissioning completed'],['doc',323,'MW','Solar consultancy portfolio'],['bolt',350,'MW','Ongoing private PPA projects'],['land','1,374','acres','Land acquired for clients']].map(([icon,n,u,l])=>'<div><svg><use href="#'+icon+'"/></svg><div><b>'+n+' <small>'+u+'</small></b><span>'+l+'</span></div></div>').join('')
function details(id,data){$(id).innerHTML=data.map(([a,b],i)=>'<details '+(!i?'open':'')+'><summary>'+a+'</summary><p>'+b+'</p></details>').join('')}
details('#offers',[
['Installation & commissioning','Depending on the contract, we plan site mobilisation, install mounts and modules, coordinate cabling and electrical work, and support testing, documentation and handover. Authorised parties handle energisation and acceptance.'],
['Solar & EPC consultancy','We review technical and commercial information, define responsibilities, plan implementation and report progress to project stakeholders.'],
['Private power purchase agreements','Private power purchase agreements (PPAs) connect solar producers with electricity buyers. We help coordinate land and grid information, approvals and contract milestones for these projects.']])
details('#values',[['Quality checks','We use specifications, checklists and inspection records to identify and resolve issues before requesting acceptance.'],['Site safety','Daily plans account for site hazards, supervision, protective equipment and authorised electrical procedures.'],['Clear communication','We assign each action to a person and report confirmed progress separately from assumptions and pending decisions.'],['Responsible delivery','We plan material handling, work area upkeep and waste management around each site’s requirements.']])
const projects=[['Installation & commissioning',64,'Completed',1],['Sambhajinagar, Maharashtra',126,'Consultancy provided',2],['Beed, Maharashtra',74,'Consultancy provided',2],['Rajasthan',100,'Consultancy provided',2],['Nanded, Maharashtra · Government PPA',23,'Consultancy completed',2],['Private PPA project 01',100,'Ongoing',3],['Private PPA project 02',250,'Ongoing',3]]
function buttons(selector,labels,fn,initial=0){const box=$(selector);labels.forEach((label,i)=>{let b=document.createElement('button');b.textContent=label;box.append(b);b.onclick=()=>{for(const item of box.children)item.setAttribute('aria-pressed',item===b);fn(i)}});box.children[initial].click()}
buttons('.filters',['All projects','Completed I&C','Consultancy','Private PPA'],i=>$('#list').innerHTML=projects.filter(p=>!i||p[3]===i).map(([place,mw,status])=>'<div><b>'+place+'</b><strong>'+mw+' MW</strong><span>'+status+'</span></div>').join(''))
const modal=$('dialog')
;[[7,'Mounting foundations'],[8,'Mounting structures'],[9,'Installed solar modules']].forEach(([n,label])=>{let b=document.createElement('button');b.innerHTML='<img loading="lazy" alt="'+label+'" src="'+n+'.webp">';$('.gallery').append(b);b.onclick=()=>{modal.querySelector('img').src=n+'.webp';modal.querySelector('p').textContent=label;modal.showModal()}})
modal.onclick=e=>{if(e.target.tagName!=='IMG')modal.close()}
const metrics=['Consultancy','I&C works','EPC consultancy','Project financing','PPA takeovers']
$('ol').innerHTML=[['Define the engagement','Agree on objectives, deliverables, responsibilities and reporting.'],['Review project readiness','Check site constraints, technical records and dependencies.'],['Plan resources and milestones','Set priorities, allocate resources and schedule reviews.'],['Execute and coordinate','Coordinate site teams, record progress and escalate issues.'],['Verify and close','Review inspections, test records and open actions before handover.']].map(([a,b])=>'<li><b>'+a+'</b><p>'+b+'</p></li>').join('')
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('enter');observer.unobserve(e.target)}}))
all('h2,.photo,article,.gallery,li').forEach(el=>observer.observe(el))
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const colours=['#ffcf71','#ff916b','#ff5798']
const series=[[58,105,160],[12,20,32],[40,70,100],[15,30,55],[60,120,170]]
const percent=n=>Number(n.toFixed(1))+'%'
const graph=$('.graph')
let selected=2,line=4
function draw(i){
 line=i
 const data=series[i],sum=data.reduce((a,b)=>a+b),unit=i===3?'crore':'MW',money=i===3?'₹':'',fmt=n=>money+n+' '+unit
 const year=j=>'FY 202'+(3+j)+'–2'+(4+j)
 $('#metricName').textContent=metrics[i]+' · Three-year total'
 $('#total').innerHTML=money+'<span>'+sum+'</span> <small>'+unit+'</small>'
 $('#compare').innerHTML='<b>+'+percent(100*(data[2]/data[0]-1))+'</b> FY 2025–26 vs FY 2023–24'
 let offset=0
 $('.ring g').innerHTML=data.map((value,j)=>{
 let share=value/sum*100
 let segment='<circle cx="120" cy="120" r="94" pathLength="100" fill="none" stroke="'+colours[j]+'" stroke-width="16" stroke-dasharray="'+(share-.85)+' '+(100-share+.85)+'" stroke-dashoffset="'+(-offset)+'"/>'
 offset+=share;return segment}).join('')
 $('#years').innerHTML=data.map((n,j)=>'<button style="--tone:'+colours[j]+';--share:'+100*n/data[2]+'%;--delay:'+j*90+'ms"><span class="row"><span>'+year(j)+'</span><b>'+fmt(n)+'</b><small>'+(j?'+'+percent(100*(n/data[j-1]-1)):'Base year')+'</small></span><span class="rail"><i></i></span></button>').join('')
 const years=all('#years button')
 function focus(j){
 selected=j
 years.forEach((b,k)=>b.setAttribute('aria-pressed',k===j))
 all('.ring g circle').forEach((c,k)=>c.style.strokeWidth=k===j?23:15)
 $('#focusYear').innerHTML=year(j)+'<b style="color:'+colours[j]+'">'+percent(100*data[j]/sum)+'</b>of '+fmt(sum)
 }
 all(".ring g circle").forEach((arc,j)=>arc.onclick=()=>focus(j))
 years.forEach((b,j)=>b.onclick=()=>focus(j));focus(selected)
 graph.classList.remove('animate');void graph.offsetWidth;graph.classList.add('animate')
}
buttons('.metrics',metrics,draw,4)
let numbers=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return
 numbers.unobserve(target)
 if(target===graph){draw(line);return}
 if(reduce.matches)return
 const node=target.firstChild,amount=Number(node.data.replace(',','')),start=performance.now()
 function tick(now){const t=Math.min(1,Math.max(0,(now-start)/1100));node.data=Math.round(amount*(1-(1-t)**3)).toLocaleString('en-IN')+' ';if(t<1)requestAnimationFrame(tick)}
 requestAnimationFrame(tick)
}),{threshold:.25})
all('.stats b,.graph').forEach(el=>numbers.observe(el))
function scrollLine(){$('#progress').style.transform='scaleX('+scrollY/(document.documentElement.scrollHeight-innerHeight)+')'}
addEventListener('scroll',scrollLine,{passive:true});scrollLine()
addEventListener('load',()=>{active();scrollLine()})
