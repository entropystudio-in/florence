/* every abstract scene gets a layered colour story: two ramps (dark to bright) blended by C */
const TH={
forest:['04140f 14532d 4d7c0f a3e635 f7fee7','03181c 0f4c5c 0f9d8a 5eead4 ecfeff'],
ocean:['03071e 023e8a 0096c7 48cae4 caf0f8','0a0933 3a0ca3 4361ee 4cc9f0 e0fbfc'],
fire:['140300 6a040f d00000 f48c06 ffea80','1a0208 800f2f ff4d6d ff9e00 fff3b0'],
dusk:['120a2e 5a189a c9184a ff8fa3 ffe5d9','0b132b 3d348b 7678ed f7b801 fff1c1'],
aurora:['020617 064e3b 10b981 a7f3d0 f0fdfa','0c0624 4c1d95 a855f7 f0abfc fdf4ff'],
candy:['1b0a2a 7b2cbf ff5d8f ffd166 fffcf2','04202c 118ab2 06d6a0 ffd166 fdffb6']};
const PICK={Smoke:'dusk',Tide:'ocean',Topography:'forest',Aurora:'aurora',Rainfall:'ocean',Vortex:'candy',Embers:'fire',Plasma:'candy',Galaxy:'dusk',Starfield:'ocean',"Ripple pond":'forest',"Lava lamp":'fire',Fireflies:'forest',Snowfall:'ocean',"Code waterfall":'forest',Silk:'dusk',Kaleidoscope:'candy',Lightning:'aurora',Dunes:'fire',"Spiral tunnel":'aurora',Heartbeat:'candy',Cells:'forest',Fireworks:'candy',Interference:'aurora',Globe:'ocean',"Ocean 3D":'dusk',"Mountain flight":'dusk',"Double helix":'aurora'};
let natural=localStorage.natural!=='0',load_=1;
const rich={};function richLut(name){const key=name+light;if(rich[key])return rich[key];const out=new Uint8ClampedArray(24*32*3),paper=[243,241,234];
const ramps=TH[PICK[name]||'dusk'].map(r=>r.split(' ').map(x=>[0,2,4].map(i=>parseInt(x.substr(i,2),16))));
const at=(r,v)=>{const p=v*(r.length-1),i=min(r.length-2,floor(p)),f=p-i;return r[i].map((c,k)=>c+(r[i+1][k]-c)*f)};
for(let j=0;j<24;j++)for(let k=0;k<32;k++){const v=k/31,m=j/23,a=at(ramps[0],light?.85-v*.55:v),b=at(ramps[1],light?.85-v*.55:v);
for(let c=0;c<3;c++){let col=a[c]+(b[c]-a[c])*m;if(light)col+=(paper[c]-col)*max(0,1-v*2.2);out[(j*32+k)*3+c]=col}}return rich[key]=out}
const redo=()=>document.querySelectorAll('.card canvas').forEach(c=>delete c.dataset.k);
const own_=document.createElement('button');own_.className='chip';own_.textContent='✦';own_.setAttribute('aria-label','Scene colours');$('#chips').prepend(own_);
$('#chips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;e.preventDefault();natural=b==own_;localStorage.natural=natural?'1':'0';own_.classList.toggle('on',natural);if(natural)document.querySelectorAll('.chip').forEach(c=>c!=own_&&c.classList.remove('on'));redo()});
if(natural){document.querySelectorAll('.chip').forEach(c=>c.classList.remove('on'));own_.classList.add('on')}redo();
