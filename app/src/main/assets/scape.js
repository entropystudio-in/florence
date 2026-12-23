/* Painted landscapes: still layer painted once, moving things drawn over it each frame. */
const SC={ /* sky top, sky low, hills, water, grass, leaves x3, drifting thing */
"Lakeside summer":['#1d5a63','#c8e6a0','#2f6b4a','#1b8a94','#4f7a1f','#2e5d1e','#6fa32a','#d6e858','#e9ff9a'],
"Autumn swing":['#5b3a6e','#ffc48a','#8a4a3c','#3d6d8c','#8a5a1c','#8c2f17','#e0691f','#ffc233','#ff8a3d'],
"Winter hush":['#24386b','#cfe2f5','#7d97bd','#4a78a8','#dce8f5','#8fa9c9','#c4d8ee','#ffffff','#ffffff'],
"Blossom spring":['#5d8fd6','#ffd9e6','#7a9a7e','#4fb0c4','#76a84a','#c24f86','#f283b4','#ffd0e2','#ffb3d1'],
"Moonlit lake":['#05071f','#2c3f7a','#14284a','#10305e','#123a3a','#0f2f3f','#1f5a66','#57b6a8','#fff3a0']};
const cache={},rnd=i=>h(i,7.31),R=(g,c,x,y,w,hh)=>{g.fillStyle=c;g.fillRect(x|0,y|0,Math.ceil(w),Math.ceil(hh))};
function still(name,w,H){const key=name+w+'x'+H;if(cache[key])return cache[key];const c=document.createElement('canvas');c.width=w;c.height=H;const g=c.getContext('2d'),P_=SC[name],hz=H*.5;
const grad=(a,b,y0,y1)=>{const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,a);q.addColorStop(1,b);return q};
R(g,grad(P_[0],P_[1],0,hz),0,0,w,hz);g.fillStyle='#fff8dc';g.globalAlpha=.85;g.beginPath();g.arc(w*.3,H*.2,w*.05,0,7);g.fill();g.globalAlpha=1;
for(let l=0;l<2;l++){g.fillStyle=P_[2];g.globalAlpha=.55+l*.45;for(let x=0;x<w;x++){const y=hz-H*(.14-l*.07)*noise(x/w*7+l*9,l);g.fillRect(x,y,1,hz-y)}}g.globalAlpha=1;
R(g,grad(P_[1],P_[3],hz,hz+H*.14),0,hz,w,H*.3);
for(let x=0;x<w;x++){const y=H*(.74+.05*noise(x/w*5,3));R(g,P_[4],x,y,1,H-y)}
for(let i=0;i<w*H*.09;i++){const y=H*(.76+rnd(i)*.24);R(g,P_[5+(i%3)],rnd(i+1)*w,y,1,1+rnd(i+2)*2)}
g.fillStyle='#3a2418';g.beginPath();g.moveTo(w*.84,H*.86);g.quadraticCurveTo(w*.92,H*.5,w*.86,0);g.lineTo(w,0);g.lineTo(w,H*.86);g.fill();R(g,'#6b4426',w*.89,H*.15,w*.02,H*.66);R(g,'#3a2418',w*.3,H*.19,w*.62,H*.018);
for(let i=0;i<520;i++){const side=i%4==0,x=side?w*(.76+rnd(i)*.28):rnd(i)*w,y=side?rnd(i+3)*H*.55:rnd(i+3)**2*H*.27;g.fillStyle=P_[5+(rnd(i+5)*2.9+(y<H*.08?0:.1)|0)];g.beginPath();g.ellipse(x,y,w*(.012+rnd(i+9)*.025),H*.012,0,0,7);g.fill()}
return cache[key]=c}
function scape(name,w,H,t){const b=still(name,w,H),P_=SC[name];lc.drawImage(b,0,0);const hz=H*.5|0,shore=H*.75|0;
for(let y=hz;y<shore;y++){const d=(y-hz)/(shore-hz),off=sin(y*.9+t*2)*d*2.5+sin(y*.33-t*1.3)*d*2;lc.globalAlpha=.6*(1-d*.6);lc.drawImage(b,0,max(0,hz-(y-hz)*1.6)|0,w,1,off|0,y,w,1)}
for(let i=0;i<70;i++){const v=max(0,sin(t*(1+rnd(i)*2)+i*2));lc.globalAlpha=v;R(lc,'#f4ffe8',w*(.3+(rnd(i+1)-.5)*rnd(i+2)*.7),hz+rnd(i+3)*(shore-hz),1+v*2,1)}
lc.globalAlpha=.9;for(let i=0;i<34;i++){const x=w*(i<22?i/46:.62+(i-22)/34),len=H*(.14+rnd(i)*.24);for(let k=0;k<len;k+=2)R(lc,P_[5+((k/2+i)%3|0)],x+sin(t*.9+i*.7+k*.04)*k/len*3,k+H*.04,1,2)}
const a=sin(t*1.25)*.07,L=H*.45,top=H*.2;lc.globalAlpha=1;
for(const dx of[-.07,.07])for(let k=0;k<L;k++)R(lc,k%3?'#c9a56a':'#8d6b3c',w*(.55+dx)+sin(a)*k,top+k,1,1);
R(lc,'#7a4a25',w*.455+sin(a)*L,top+L,w*.19,H*.016);
for(let i=0;i<45;i++){const f=fr(rnd(i)+t*(.03+rnd(i+4)*.04));R(lc,P_[8],fr(rnd(i+2)+sin(t*.6+i)*.02+f*.15)*w,f*H,1+(i%2),1+(i%3==0))}}
const draw0=draw;draw=(cv,name,cell,p,t,live)=>{if(!SC[name])return draw0(cv,name,cell,p,t,live);const d=min(devicePixelRatio,1.5),r=size(cv,d);if(!r)return;const[x,W,H]=r;
const s=max(3,Math.round(max(cell*d*.55,Math.sqrt(W*H/(live?16000:2600))))),cols=Math.ceil(W/s),rows=Math.ceil(H/s);fit(cols,rows);lc.globalAlpha=1;scape(name,cols,rows,t);lc.globalAlpha=1;paint(x,s,cols,rows,0,0)};
names.unshift(...Object.keys(SC));
{const b=document.createElement('button');b.textContent='Landscapes';b.onclick=()=>fill($('#grid'),Object.keys(SC));$('#filters').append(b)}
/* light and dark */
$('#home').insertAdjacentHTML('beforeend','<button id="theme" class="glass"></button>');
function theme(v){light=v;localStorage.light=v?1:'';document.body.classList.toggle('light',v);$('#theme').textContent=v?'Dark':'Light';document.querySelectorAll('.card canvas').forEach(c=>delete c.dataset.k)}
$('#theme').onclick=()=>theme(!light);theme(!!localStorage.light);
