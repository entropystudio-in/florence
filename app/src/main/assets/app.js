const $=s=>document.querySelector(s),{sin,cos,hypot,atan2,abs,floor,min,max,exp,random}=Math;
const fr=v=>v-floor(v),h=(x,y)=>fr(sin(x*127.1+y*311.7)*43758.5);
function noise(x,y){const i=floor(x),j=floor(y),f=fr(x),g=fr(y),u=f*f*(3-2*f),v=g*g*(3-2*g),a=h(i,j),b=h(i+1,j),c=h(i,j+1),d=h(i+1,j+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
const fbm=(x,y)=>noise(x,y)*.57+noise(x*2,y*2)*.29+noise(x*4,y*4)*.14;
let C=0;
const S={
"Smoke":(x,y,t)=>{const q=fbm(x*3,y*3+t*.4),v=fbm(x*3+q*2.5,y*3+t*.7+q);C=q;return max(0,v-.3)*2},
"Tide":(x,y,t)=>{let v=0;for(let i=0;i<4;i++){const w=y-(.25+i*.18+sin(x*(5+i)+t*(1+i*.3))*.05);v=max(v,exp(-w*w*900))}C=y;return v},
"Topography":(x,y,t)=>{const n=fbm(x*2.5+t*.08,y*2.5-t*.05);C=n;return abs(fr(n*11)-.5)<.13?.9:.08},
"Aurora":(x,y,t)=>{const n=fbm(x*4+sin(y*2+t*.3),t*.2);C=n+y*.4;return max(0,sin(n*12+x*3))*(1-y*.8)},
"Rainfall":(x,y,t)=>{const k=floor(x*60),v=fr(y*.9-t*(.25+h(k,1)*.5)+h(k,2));C=h(k,3);return v**5},
"Vortex":(x,y,t)=>{const dx=x-.5*A,dy=y-.5,r=hypot(dx,dy),v=sin(atan2(dy,dx)*4+r*28-t*3);C=r+t*.05;return max(0,v)*max(0,1-r*1.3)},
"Embers":(x,y,t)=>{const n=fbm(x*6,y*5+t*1.6),v=max(0,n*1.7-(1-y)*1.3);C=v;return v},
"Plasma":(x,y,t)=>{const v=(sin(x*9+t)+sin(y*7-t*1.3)+sin((x+y)*6+t*.7)+sin(hypot(x-.5,y-.5)*14-t))/8+.5;C=v*1.5;return v},
"Galaxy":(x,y,t)=>{const a=x-.5*A,b=y-.5,r=hypot(a,b),s=sin(atan2(b,a)*2+Math.log(r+.02)*9-t);C=r*2;return max(0,s)*exp(-r*3)+exp(-r*r*120)+(h(floor(x*70),floor(y*70))>.985?.6:0)},
"Starfield":(x,y,t)=>{const a=x-.5*A,b=y-.5,r=hypot(a,b)+.01,k=floor((atan2(b,a)+3.15)*40),v=fr(.25/r+t*(.3+h(k,1)*.4)+h(k,2));C=h(k,3);return v**8*min(1,r*4)},
"Ripple pond":(x,y,t)=>{let v=0;for(let i=0;i<3;i++){const r=hypot(x-A*h(i,4),y-h(i,7));v+=sin(r*45-t*3)*exp(-r*3)}C=v*.4+.5;return abs(v)},
"Lava lamp":(x,y,t)=>{let v=0;for(let i=0;i<6;i++){const a=x-A*(.5+.35*sin(t*(.2+i*.07)+i*2)),b=y-(.5+.4*sin(t*(.3+i*.05)+i));v+=.008/(a*a+b*b+.001)}C=v*.5;return v>.55?min(1,v):v*.15},
"Fireflies":(x,y,t)=>{let v=0;for(let i=0;i<14;i++){const a=x-A*fr(h(i,1)+sin(t*.1+i)*.15),b=y-fr(h(i,2)+sin(t*.13+i*3)*.15);v+=.00025*(1+sin(t*2+i*5))/(a*a+b*b+.0002)}C=x/A;return v},
"Snowfall":(x,y,t)=>{let v=0;for(let i=1;i<4;i++){const s=12*i,a=x*s+sin(y*4+t+i)*.5,b=y*s-t*(.5+i*.4),k=floor(a),l=floor(b);if(h(k,l+i*31)>.82)v=max(v,1-hypot(fr(a)-.5,fr(b)-.5)*2)}C=.3+y*.3;return v},
"Code waterfall":(x,y,t)=>{const k=floor(x*45),l=floor(y*45),v=fr(t*(.2+h(k,9)*.4)-y*.7+h(k,8));C=v;return v**3*(.5+h(k,l+floor(t*6))*.7)},
"Silk":(x,y,t)=>{let a=x,b=y;for(let i=1;i<4;i++){a+=sin(b*3*i+t*.5)*.25/i;b+=cos(a*3*i+t*.4)*.25/i}C=a*.5+b*.3;return .5+.5*sin((a+b)*9)},
"Kaleidoscope":(x,y,t)=>{const a=x-.5*A,b=y-.5,r=hypot(a,b),q=abs(fr(atan2(b,a)*.955+t*.03)-.5),v=noise(r*9-t*.6,q*7+sin(t*.2)*3);C=v+r;return max(0,v-.3)*1.8},
"Lightning":(x,y,t)=>{let v=0;for(let i=0;i<3;i++){const p=A*(i+.5)/3+(fbm(y*6+i*9,t*1.5)-.5)*.5;v=max(v,.008/(abs(x-p)+.008))}C=v;return v>.12?v:0},
"Dunes":(x,y,t)=>{let v=.04;C=0;for(let i=0;i<5;i++){const e=.25+i*.16+(noise(x*2+t*(.05+i*.03),i*5)-.5)*.3;if(y>e){v=.25+exp(-(y-e)*25)*.75;C=i*.22}}return v},
"Spiral tunnel":(x,y,t)=>{const a=x-.5*A,b=y-.5,r=hypot(a,b)+.02,u=.3/r+t,q=atan2(b,a)*3+u;C=u*.15;return max(0,sin(u*7)*sin(q*2))*min(1,r*3)},
"Heartbeat":(x,y,t)=>{let v=0;for(let i=0;i<4;i++){const p=fr(x*1.2-t*.3+i*.23),s=exp(-((p-.5)**2)*900)*.11-exp(-((p-.55)**2)*900)*.05;v=max(v,exp(-((y-.2-i*.2+s)**2)*3000))}C=x/A;return v},
"Cells":(x,y,t)=>{const a=x*6,b=y*6,i=floor(a),j=floor(b);let m=9,n=9;for(let k=-1;k<2;k++)for(let l=-1;l<2;l++){const p=h(i+k,j+l)*6.28,d=hypot(i+k+.5+.4*sin(t+p)-a,j+l+.5+.4*cos(t*.8+p)-b);if(d<m){n=m;m=d}else if(d<n)n=d}C=m;return max(.05,1-(n-m)*4)},
"Fireworks":(x,y,t)=>{let v=0;for(let i=0;i<4;i++){const u=t*.45+i*.27,k=floor(u),p=fr(u),a=x-A*h(k,i),b=y-.15-h(i,k)*.5-p*p*.15,r=hypot(a,b),q=sin(atan2(b,a)*14),w=exp(-((r-p*.35)**2)*1500)*(1-p)*(q>0?1.4:.2);if(w>v){v=w;C=h(k,i+3)*2}}return v},
"Interference":(x,y,t)=>{const a=hypot(x-A*(.5+.3*sin(t*.3)),y-.3),b=hypot(x-A*(.5-.3*sin(t*.3)),y-.7),v=sin(a*60-t*2)+sin(b*60-t*2);C=a;return abs(v)/2},
"Globe":(x,y,t)=>{const a=(x-.5*A)/Math.min(.4,A*.45),b=(y-.5)/Math.min(.4,A*.45),q=a*a+b*b;if(q>1){C=.9;return h(floor(x*60),floor(y*60))>.98?.4:0}const z=Math.sqrt(1-q),lon=atan2(a,z)+t*.5,n=fbm(lon*2.2,b*3+7),land=n>.5;C=land?n+.5:.1;return max(.08,(z*.7-a*.3-b*.3))*(land?1.3:.55)},
"Ocean 3D":(x,y,t)=>{if(y<.35){const m=hypot(x-.5*A,y-.2);C=1+y;return m<.09?1:exp(-m*14)*.5}const z=.25/(y-.32),w=(x-.5*A)*z*4,v=sin(w*2+t)*.3+sin(z*5+t*2)*.4+noise(w*2,z*3+t)*.7;C=.2+v*.4;return max(0,min(1,.35+v*.55))*min(1,2/(z+.6))},
"Mountain flight":(x,y,t)=>{for(let i=0;i<7;i++){const z=1-fr(t*.12+i/7),d=.15+z*z*2,w=(x-.5*A)*d,e=.5+(.28-fbm(w*3,floor(t*.12+i/7)*5.3+i*9)*.55)/d*.6;if(y>e&&y<e+.035/d+.02){C=i*.17;return min(1,1.15-z*.75)}}C=1.3;return h(floor(x*50),floor(y*50))>.985?.5:0},
"Double helix":(x,y,t)=>{const p=y*12+t*1.5,c=x-.5*A;let v=0;for(let i=0;i<2;i++){const q=p+i*3.14,d=abs(c-sin(q)*.2),z=(cos(q)+1)/2,w=d<.015+z*.025?.3+z*.7:0;if(w>v){v=w;C=i*.8+.1}}if(!v&&abs(c)<abs(sin(p))*.2&&fr(y*22)<.3){v=.25;C=.5}return v}
};
let A=1,tx=0,ty=0;const names=Object.keys(S),P=[[160,340],[-40,80],[130,290],[40,200],[0,360]],atl=[];
const G=" .·:-=+*%#@";
function atlas(p){if(atl[p])return atl[p];const c=document.createElement('canvas');c.width=32*G.length;c.height=32*24;const x=c.getContext('2d');x.font="bold 28px monospace";x.textAlign="center";x.textBaseline="middle";
for(let j=0;j<24;j++){x.fillStyle=`hsl(${P[p][0]+(P[p][1]-P[p][0])*j/23},100%,${58+(j%8)*3}%)`;for(let i=0;i<G.length;i++)x.fillText(G[i],i*32+16,j*32+16)}return atl[p]=c}
const load=(k,d)=>{try{return JSON.parse(localStorage[k])}catch(e){return d}};
let liked=load('liked',[]),pal=load('pal',0),seed=0,T=0,cur=null,drops=[];
const on=id=>$('#'+id).classList.contains('on'),buzz=()=>navigator.vibrate&&navigator.vibrate(8);
function draw(cv,name,cell,p,t,live){if(!cv)return;const d=live?min(devicePixelRatio,1.25):1,w=cv.clientWidth,hh=cv.clientHeight;if(!w)return;
if(cv.width!=floor(w*d)||cv.height!=floor(hh*d)){cv.width=w*d;cv.height=hh*d}
const x=cv.getContext('2d');x.setTransform(d,0,0,d,0,0);x.fillStyle=live&&on('trail')?'rgba(5,7,26,.18)':'#05071a';x.fillRect(0,0,w,hh);
cell=max(cell,Math.sqrt(w*hh/(live?3200:800)));const a=atlas(p),f=S[name];A=w/hh;
for(let py=0;py<hh;py+=cell)for(let px=0;px<w;px+=cell){let u=px/hh,v=py/hh;
if(live)for(const r of drops){const dx=u-r.x,dy=v-r.y,q=hypot(dx,dy)+.001,age=T-r.t,k=sin((q-age*.5)*50)*exp(-abs(q-age*.5)*18-age*1.5)*.06;u+=dx/q*k;v+=dy/q*k}
const val=max(0,min(1,f(u,v,t+seed))),g=floor(val*(G.length-1));if(g>0){const k=floor(abs(fr((C+t*.03)*.5)*2-1)*23)*32,z=cell*(.8+val*val),ox=px+cell*.62-z/2+(tx+sin(t*.4)*.5)*val*cell*3,oy=py+cell*.62-z/2+(ty+cos(t*.3)*.3-.6)*val*cell*2;
x.globalAlpha=.45+val*.55;x.drawImage(a,g*32,k,32,32,ox,oy,z,z);x.globalAlpha=1}}}
function card(n){const e=document.createElement('div');e.className='card glass';e.dataset.n=n;e.innerHTML=`<canvas></canvas><b class="glass">${n}</b>`;return e}
function fill(el,list){el.innerHTML='';list.forEach((n,i)=>{const c=card(n);c.style.animationDelay=i*70+'ms';c.onclick=()=>open(n,c);el.append(c)})}
function open(n,from){cur=n;buzz();$('#name').textContent=n;const v=$('#view');if(from){const r=from.getBoundingClientRect();v.style.transition='none';v.style.clipPath=`inset(${r.top}px ${innerWidth-r.right}px ${innerHeight-r.bottom}px ${r.left}px round 26px)`;v.offsetWidth;v.style.transition=v.style.clipPath=''}v.classList.add('on');snap(2)}
function back(){if(on('view')){if(det<2){snap(2);return true}$('#view').classList.remove('on');cur=null;return true}if(tab){go(0);return true}return false}
let tab=0;function go(i){tab=i;buzz();['home','deck','liked'].forEach((id,j)=>$('#'+id).classList.toggle('off',i!=j));$('#ind').style.transform=`translateX(${i*92}px)`;$('#fab').style.display=i?'none':'';if(i==2){fill($('#grid2'),liked);$('#empty').hidden=liked.length>0}}
/* bottom sheet: full, half, peek; spring physics */
const sh=$('#sheet');let det=2,sy=2000,vy=0,drag=null;const stops=()=>[innerHeight*.08,innerHeight*.5,innerHeight-54];
function snap(i){det=i}
$('#grab').onpointerdown=e=>{drag={o:e.clientY-sy,y:e.clientY,s:sy};e.target.setPointerCapture(e.pointerId)};
$('#grab').onpointermove=e=>{if(!drag)return;vy=(e.clientY-drag.y)*60;drag.y=e.clientY;const n=e.clientY-drag.o,top=stops()[0];sy=n<top?top+(n-top)*.25:n};
$('#grab').onpointerup=()=>{const s=stops(),p=abs(sy-drag.s)<6?s[det==2?1:2]:sy+vy*.15;det=s.indexOf(s.reduce((a,b)=>abs(b-p)<abs(a-p)?b:a));drag=null;buzz()};
let down;const big=$('#big');
big.addEventListener('pointermove',e=>{if(e.buttons){tx=(e.clientX/innerWidth-.5)*2.4;ty=(e.clientY/innerHeight-.5)*2}});
const ripple=e=>{if(on('ripple')){drops.push({x:e.clientX/innerHeight,y:e.clientY/innerHeight,t:T});if(drops.length>5)drops.shift()}};
big.onpointerdown=e=>{down=[e.clientX,e.clientY];ripple(e)};big.onpointerup=e=>{if(hypot(e.clientX-down[0],e.clientY-down[1])>90)ripple(e)};
document.querySelectorAll('.sw').forEach(s=>s.onclick=e=>{e.preventDefault();s.classList.toggle('on');buzz()});
P.forEach((p,i)=>{const b=document.createElement('button');b.className='chip'+(i==pal?' on':'');b.style.background=`linear-gradient(135deg,hsl(${p[0]},90%,65%),hsl(${p[1]},90%,65%))`;b.onclick=e=>{e.preventDefault();pal=i;localStorage.pal=i;document.querySelectorAll('.chip').forEach((c,j)=>c.classList.toggle('on',i==j));buzz()};$('#chips').append(b)});
/* card stack */
let di=0;const st=$('#stack');
function deal(){st.innerHTML='';for(let k=2;k>=0;k--){const c=card(names[(di+k)%names.length]);c.style.cssText=`transform:translateY(${k*18}px) scale(${1-k*.05});transition:.35s;background:#0b1030`;st.append(c);if(!k)swipe(c)}}
function swipe(c){let s,dx=0;c.onpointerdown=e=>{s=[e.clientX,e.clientY];dx=0;c.setPointerCapture(e.pointerId);c.style.transition='none'};
c.onpointermove=e=>{if(!s)return;dx=e.clientX-s[0];c.style.transform=`translate(${dx}px,${(e.clientY-s[1])*.3}px) rotate(${dx/18}deg)`;c.style.boxShadow=`0 0 60px ${dx>0?'#35f0b0':'#ff4f7a'}`};
c.onpointerup=()=>{s=null;c.style.transition='.45s cubic-bezier(.3,1.6,.5,1)';if(abs(dx)>100)fling(dx>0?1:-1);else{c.style.transform='';c.style.boxShadow='';if(abs(dx)<5)open(c.dataset.n,c)}}}
let busy;function fling(d){if(busy)return;busy=1;const c=st.lastChild,n=c.dataset.n;buzz();c.style.transition='.4s';c.style.transform=`translateX(${d*140}vw) rotate(${d*30}deg)`;if(d>0&&!liked.includes(n)){liked.push(n);localStorage.liked=JSON.stringify(liked)}setTimeout(()=>{di++;deal();busy=0},300)}
/* parallax and liquid pull to refresh */
const home=$('#home'),ptr=$('#ptr');let py=null,pull=0;
home.onscroll=()=>{$('#head').style.transform=`translateY(${home.scrollTop*.4}px)`;$('#head').style.opacity=1-home.scrollTop/160};
home.addEventListener('touchstart',e=>py=home.scrollTop?null:e.touches[0].clientY);
home.addEventListener('touchmove',e=>{if(py===null)return;pull=max(0,e.touches[0].clientY-py);const v=90*(1-exp(-pull/160));ptr.style.transition='';ptr.style.height=v+'px';ptr.style.lineHeight=v+'px';ptr.textContent=pull>180?'≋≋≋ release ≋≋≋':'~'.repeat(floor(v/6))});
home.addEventListener('touchend',()=>{ptr.style.transition='.6s cubic-bezier(.3,2,.5,1)';ptr.style.height=0;if(pull>180){seed=random()*100;buzz();fill($('#grid'),[...names].sort(()=>random()-.5))}pull=0});
const fab=$('#fab');fab.onclick=()=>{fab.classList.add('wide');fab.textContent='Surprising you';setTimeout(()=>{open(names[floor(random()*names.length)],fab);fab.classList.remove('wide');fab.textContent='✦'},550)};
let last=0,n=0,since=0;
function loop(now){const dt=min(.05,(now-last)/1000);last=now;T+=dt;n++;
if(cur){draw(big,cur,+$('#size').value,pal,T*$('#speed').value,true);
since=on('auto')?since+dt:0;if(since>30){since=0;cur=names[(names.indexOf(cur)+1)%names.length];$('#name').textContent=cur}
if(!drag){vy+=((stops()[det]-sy)*110-vy*19)*dt;sy+=vy*dt}sh.style.transform=`translateY(${sy}px)`}
else if(n%5==0){let q=0;document.querySelectorAll('.page:not(.off) .card:not(.skel)').forEach(c=>{const cv=c.firstChild,key=pal+'_'+cv.clientWidth+'_'+seed;if(q>1||!cv.clientWidth||cv.dataset.k==key)return;q++;cv.dataset.k=key;draw(cv,c.dataset.n,9,pal,3.5)})};
requestAnimationFrame(loop)}
$('#grid').innerHTML='<div class="card skel"></div>'.repeat(6);
setTimeout(()=>fill($('#grid'),names),900);deal();requestAnimationFrame(loop);
