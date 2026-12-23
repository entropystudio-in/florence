/* liquid pull to refresh: a drop that follows the finger, then wobbles back */
document.body.insertAdjacentHTML('beforeend','<svg id="liq"><defs><linearGradient id="lg" x1="0" x2="1"><stop stop-color="#7cf5e0"/><stop offset="1" stop-color="#b48cff"/></linearGradient></defs><path fill="url(#lg)" opacity=".85"/><circle fill="url(#lg)"/></svg>');
let ly=null,ld=0,lv=0,lt=0,lx=0,held=false,lp=0;
home.addEventListener('touchstart',e=>{ly=home.scrollTop?null:e.touches[0].clientY});
home.addEventListener('touchmove',e=>{if(ly===null)return;held=true;lx=e.touches[0].clientX;const d=max(0,e.touches[0].clientY-ly);if(d>180&&lt<=95)buzz();lt=130*(1-exp(-d/180))});
const drop=()=>{held=false;lt=0;ly=null};home.addEventListener('touchend',drop);home.addEventListener('touchcancel',drop);
(function goo(now){const dt=min(.033,(now-lp)/1000)||0;lp=now;lv+=((lt-ld)*(held?600:220)-lv*(held?40:9))*dt;ld+=lv*dt;if(!held&&abs(ld)<.5&&abs(lv)<2){ld=lv=0;$('#liq path').setAttribute('d','');$('#liq circle').setAttribute('r',0);return requestAnimationFrame(goo)}
const W=innerWidth,d=ld,w=max(30,150-d*.6),p=$('#liq path'),c=$('#liq circle'),show=abs(d)>1&&!tab&&!cur;
p.setAttribute('d',show?`M0 0H${W}C${lx+w*2} 0 ${lx+w*.6} ${d*.15} ${lx+w*.25} ${d*.7}C${lx+w*.1} ${d*1.08} ${lx-w*.1} ${d*1.08} ${lx-w*.25} ${d*.7}C${lx-w*.6} ${d*.15} ${lx-w*2} 0 0 0Z`:'');
c.setAttribute('cx',lx);c.setAttribute('cy',d*(d>85?1.25:.9));c.setAttribute('r',show?max(0,min(16,d/6)):0);requestAnimationFrame(goo)})(0);
/* the tab highlight stretches like a drop while it travels */
const go1=go;go=i=>{if(i!=tab)$('#ind').animate([{scale:'1 1'},{scale:'1.45 .84',offset:.4},{scale:'.94 1.04',offset:.75},{scale:'1 1'}],{duration:520,easing:'ease-in-out'});go1(i)};
/* morphing button: circle, squash, pill, loader, then it opens into the scene */
let morphing=false;const wait=a=>a.finished;
fab.onclick=async()=>{if(morphing)return;morphing=true;buzz();const o={fill:'forwards',easing:'cubic-bezier(.3,1.5,.5,1)'};
await wait(fab.animate([{},{transform:'scale(1.3,.7)',borderRadius:'50% 50% 40% 40%'},{transform:'scale(.85,1.2)',borderRadius:'40% 60% 55% 45%'},{transform:'none',borderRadius:'28px'}],{duration:420}));
fab.textContent='Surprising you';await wait(fab.animate([{width:'56px'},{width:'190px'}],{...o,duration:380}));await new Promise(r=>setTimeout(r,450));
fab.classList.add('spin');await wait(fab.animate([{width:'190px'},{width:'56px'}],{...o,duration:380}));await new Promise(r=>setTimeout(r,500));
buzz();open(names[floor(random()*names.length)],fab);setTimeout(()=>{fab.getAnimations().forEach(a=>a.cancel());fab.classList.remove('spin');fab.textContent='✦';morphing=false},600)};
