$('#head').insertAdjacentHTML('afterend','<div id="filters"></div>');
const cats={All:names,"3D":["Globe","Ocean 3D","Mountain flight","Double helix","Spiral tunnel","Starfield"],Sky:["Aurora","Galaxy","Starfield","Fireworks","Lightning","Snowfall"],Nature:["Smoke","Tide","Embers","Ripple pond","Fireflies","Dunes","Rainfall"],Flow:["Vortex","Plasma","Lava lamp","Silk","Kaleidoscope","Spiral tunnel","Cells","Interference","Topography"],Code:["Code waterfall","Heartbeat"]};
Object.keys(cats).forEach((k,i)=>{const b=document.createElement('button');b.textContent=k;b.className=i?'':'on';b.onclick=()=>{buzz();document.querySelectorAll('#filters button').forEach(x=>x.classList.toggle('on',x==b));fill($('#grid'),cats[k])};$('#filters').append(b)});
document.querySelectorAll('#nav button').forEach((b,i)=>b.innerHTML=`<span>${'▦❖♥'[i]}</span>${b.textContent}`);
const go0=go;go=i=>{go0(i);['home','deck','liked'].forEach((id,j)=>$('#'+id).classList.toggle('left',j<i))};
$('#name').outerHTML='<div id="top"><h2 id="name"></h2><button id="heart">♥</button></div>';
$('#view').insertAdjacentHTML('beforeend','<div id="title"></div>');
const mark=()=>$('#heart').classList.toggle('on',liked.includes(cur));
const open0=open;open=(n,c)=>{open0(n,c);mark();const t=$('#title');t.textContent=n;t.classList.remove('show');t.offsetWidth;t.classList.add('show')};
$('#heart').onclick=()=>{liked=liked.includes(cur)?liked.filter(x=>x!=cur):[...liked,cur];localStorage.liked=JSON.stringify(liked);mark();buzz();if(tab==2){fill($('#grid2'),liked);$('#empty').hidden=liked.length>0}};
new MutationObserver(mark).observe($('#name'),{childList:true});
addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(b&&!b.closest('#nav')){const r=b.getBoundingClientRect(),s=document.createElement('i');s.className='ink';s.style.left=e.clientX-r.left+'px';s.style.top=e.clientY-r.top+'px';b.append(s);setTimeout(()=>s.remove(),600)}
const c=e.target.closest('#grid .card,#grid2 .card');if(c){const r=c.getBoundingClientRect();c.style.transform=`perspective(600px) rotateY(${(e.clientX-r.left-r.width/2)/r.width*14}deg) rotateX(${-(e.clientY-r.top-r.height/2)/r.height*14}deg) scale(.96)`;const up=()=>{c.style.transform='';removeEventListener('pointerup',up);removeEventListener('pointercancel',up)};addEventListener('pointerup',up);addEventListener('pointercancel',up)}});
