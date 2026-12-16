"use strict";
const profile={contactUrl:"mailto:udaybandari2580@gmail.com"};
const esc=v=>String(v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
const concise=(v,unit)=>unit==="INR"?(v>=1000?"₹"+(v/1000).toFixed(1)+"k":"₹"+v):v;
const metrics=(p,kind)=>'<div class="'+kind+'">'+p.metrics.map(([label,value])=>'<div><small>'+esc(label)+'</small><b>'+esc(value)+'</b></div>').join("")+'</div>';
function chart(p){
  if(p.visual==="line")return '<div class="line-chart"><canvas data-chart="'+esc(p.id)+'" role="img" aria-label="'+esc(p.series.map(x=>x[0]+": "+concise(x[1],p.unit)).join(", "))+'"></canvas><div class="chart-labels">'+p.series.map(x=>'<span>'+esc(x[0])+'</span>').join("")+'</div></div>';
  const max=Math.max(...p.series.map(x=>x[1]),1);
  return '<div class="plot" role="img" aria-label="'+esc(p.series.map(x=>x[0]+": "+concise(x[1],p.unit)).join(", "))+'">'+p.series.map(([k,v])=>'<div class="bar-group"><span class="bar-value">'+esc(concise(v,p.unit))+'</span><div class="bar" style="height:'+Math.max(2,v/max*69)+'%"></div><span class="bar-label">'+esc(k)+'</span></div>').join("")+'</div>';
}
function visual(p){return '<div class="preview-window"><div class="preview-title"><span>'+esc(p.category)+'</span><small>Sample dataset</small></div>'+metrics(p,"mini-metrics")+chart(p)+'</div>';}
let projects=[];
function draw(){
  document.querySelectorAll("canvas[data-chart]").forEach(c=>{
    const p=projects.find(x=>x.id===c.dataset.chart);if(!p||!c.clientWidth)return;
    const w=c.clientWidth,h=c.clientHeight,dpr=Math.min(devicePixelRatio||1,2);
    c.width=w*dpr;c.height=h*dpr;const ctx=c.getContext("2d");ctx.scale(dpr,dpr);
    const pad=12,max=Math.max(...p.series.map(x=>x[1]))*1.15;
    const points=p.series.map((x,i)=>[pad+i*(w-pad*2)/(p.series.length-1),h-9-x[1]/max*(h-20)]);
    ctx.strokeStyle="#e2ebe2";ctx.lineWidth=1;
    for(let i=1;i<=3;i++){const y=i*(h-10)/3;ctx.beginPath();ctx.moveTo(pad,y);ctx.lineTo(w-pad,y);ctx.stroke();}
    const gradient=ctx.createLinearGradient(0,0,0,h);gradient.addColorStop(0,"rgba(60,139,94,.22)");gradient.addColorStop(1,"rgba(60,139,94,.015)");
    ctx.beginPath();ctx.moveTo(points[0][0],h-7);points.forEach(x=>ctx.lineTo(...x));ctx.lineTo(points.at(-1)[0],h-7);ctx.closePath();ctx.fillStyle=gradient;ctx.fill();
    ctx.beginPath();points.forEach((x,i)=>i?ctx.lineTo(...x):ctx.moveTo(...x));ctx.strokeStyle="#347e5c";ctx.lineWidth=2.7;ctx.lineJoin="round";ctx.stroke();
    ctx.fillStyle="#347e5c";points.forEach(([x,y])=>{ctx.beginPath();ctx.arc(x,y,3,0,Math.PI*2);ctx.fill();});
    ctx.font="10px system-ui";ctx.textAlign="center";ctx.fillStyle="#436953";points.forEach(([x,y],i)=>ctx.fillText(concise(p.series[i][1],p.unit),Math.max(24,Math.min(w-24,x)),Math.max(11,y-9)));
  });
}
const dialog=document.querySelector("#case-dialog");
dialog.querySelector(".close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
function openStudy(id){
  const p=projects.find(x=>x.id===id);if(!p)return;
  document.querySelector("#case-content").innerHTML='<p class="eyebrow">'+esc(p.category)+' · Practice case study</p><h2 id="case-title">'+esc(p.title)+'</h2><p>'+esc(p.description)+'</p>'+visual(p)+'<button class="preview-link" data-gallery="'+p.id+'">View workbook images ↗</button><h3>Approach</h3><p>'+esc(p.method)+'</p><h3>Key finding &amp; recommendation</h3><p>'+esc(p.insight)+'</p><h3>Project skills</h3><div class="skills">'+p.skills.map(s=>'<span>'+esc(s)+'</span>').join("")+'</div><p class="chart-caveat">All records are synthetic. This is a learning project, not client work.</p><a class="btn primary" href="projects/'+esc(p.id)+'.xlsx" download>Download Excel workbook ↓</a>';
  dialog.showModal();requestAnimationFrame(draw);
}
async function init(){
  try{
    projects=window.portfolioProjects;
    if(!Array.isArray(projects)||projects.length!==4)throw Error("Could not load project data");
    const retail=projects[0];
    document.querySelector("#hero-metrics").innerHTML=retail.metrics.map(([label,value])=>'<div><small>'+esc(label)+'</small><strong>'+esc(value)+'</strong></div>').join("");
    document.querySelector("#hero-chart").innerHTML=chart(retail);
    document.querySelector("#projects").innerHTML=projects.map(p=>'<article class="project-card"><div class="project-preview">'+visual(p)+'<button class="preview-link" data-gallery="'+p.id+'">View workbook images ↗</button></div><div class="project-copy"><span class="category">'+esc(p.category)+'</span><h3>'+esc(p.title)+'</h3><p>'+esc(p.description)+'</p><div class="skills">'+p.skills.map(s=>'<span>'+esc(s)+'</span>').join("")+'</div><div class="project-actions"><button type="button" data-open="'+esc(p.id)+'">Read case study ↗</button><a href="projects/'+esc(p.id)+'.xlsx" download aria-label="Download '+esc(p.title)+' workbook">Download Excel ↓</a></div></div></article>').join("");
    document.querySelector("#projects").addEventListener("click",e=>{const btn=e.target.closest("[data-open]");if(btn)openStudy(btn.dataset.open);});
    if(profile.contactUrl){const a=document.createElement("a");a.className="btn";a.href=profile.contactUrl;a.textContent="Contact Uday ↗";document.querySelector("#contact-actions").replaceChildren(a);}
    draw();
    window.addEventListener("resize",draw);
  }catch(err){document.querySelector("#projects").textContent="The project data could not be loaded. Please open this website through a local or hosted web server.";}
}
init();

const viewer=document.createElement('dialog');
viewer.id='viewer';
viewer.setAttribute('aria-labelledby','viewer-title');
viewer.innerHTML='<div class="viewer-head"><strong id="viewer-title"></strong><button aria-label="Close gallery" id="dismiss">×</button></div><div class="viewer-tools"><button id="summary">Dashboard</button><button id="records">Data sample</button><button id="zoom">Zoom in</button></div><div class="photo" tabindex="0" aria-label="Workbook preview"><img></div><div class="viewer-foot"><button id="prev">← Previous</button><span aria-live="polite"></span><button id="next">Next →</button></div>';
document.body.append(viewer);
const findInViewer=q=>viewer.querySelector(q);
let current=0,records=false;
function zoomImage(on){
 findInViewer('.photo').classList.toggle('expanded',on);
 findInViewer('#zoom').textContent=on?'Fit image':'Zoom in';
 findInViewer('.photo').scrollTo(0,0);
}
function showPhoto(){
 const p=projects[current];
 findInViewer('#viewer-title').textContent=p.title;
 const image=findInViewer('img');
 image.alt=p.title+(records?' — sample rows from the Excel Data sheet':' — Excel summary and chart');
 image.src='screenshots/'+p.id+(records?'-data.png':'-summary.jpg');
 findInViewer('#summary').setAttribute('aria-pressed',String(!records));
 findInViewer('#records').setAttribute('aria-pressed',String(records));
 findInViewer('.viewer-foot span').textContent=(current+1)+' / '+projects.length;
 zoomImage(false);
}
document.addEventListener('click',e=>{
 const target=e.target.closest('[data-gallery]');
 if(!target)return;
 current=projects.findIndex(p=>p.id===target.dataset.gallery);
 records=false;showPhoto();viewer.showModal();
});
function stepPhoto(n){current=(current+n+projects.length)%projects.length;showPhoto()}
findInViewer('#prev').onclick=()=>stepPhoto(-1);
findInViewer('#next').onclick=()=>stepPhoto(1);
findInViewer('#summary').onclick=()=>{records=false;showPhoto()};
findInViewer('#records').onclick=()=>{records=true;showPhoto()};
findInViewer('#dismiss').onclick=()=>viewer.close();
findInViewer('img').onclick=findInViewer('#zoom').onclick=()=>zoomImage(!findInViewer('.photo').classList.contains('expanded'));
viewer.addEventListener('keydown',e=>{
 if(findInViewer('.photo').classList.contains('expanded'))return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stepPhoto(e.key==='ArrowLeft'?-1:1)}
});
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
