document.body.insertAdjacentHTML('afterbegin','<canvas id="bg"></canvas>');
$('#view canvas').insertAdjacentHTML('afterend','<canvas id="glow" width="160" height="100"></canvas>');
$('#home').insertAdjacentHTML('beforeend','<button id="aa" class="glass">Import font</button>');
document.body.insertAdjacentHTML('beforeend','<div id="set" class="glass"><h2 id="fname">Interface font</h2><button class="clay" id="choose">Choose a .ttf or .otf file</button><button id="reset">Use the default font</button><button id="done">Done</button><input id="file" type="file" hidden></div>');
const hr=new Date().getHours();$('#head p').textContent=(hr<5?'Late night.':hr<12?'Good morning.':hr<17?'Good afternoon.':'Good evening.')+' Stay a while. Version 2.7';
/* custom font, kept in IndexedDB; animation glyphs stay monospace */
const db=new Promise((ok,no)=>{const r=indexedDB.open('florence',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>ok(r.result);r.onerror=no});
const store=async(m,f)=>f((await db).transaction('f',m).objectStore('f'));
let face;async function use(buf){const f=new FontFace('florenceUser',buf);await f.load();if(face)document.fonts.delete(face);document.fonts.add(face=f);document.body.classList.add('custom')}
store('readonly',s=>{const r=s.get('font');r.onsuccess=()=>r.result&&use(r.result)});
$('#aa').onclick=()=>$('#set').classList.add('on');$('#done').onclick=()=>$('#set').classList.remove('on');
$('#choose').onclick=()=>$('#file').click();
$('#file').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const b=await f.arrayBuffer();await use(b);store('readwrite',s=>s.put(b,'font'));$('#fname').textContent=f.name}catch(x){$('#fname').textContent='That file isn’t a readable font'}e.target.value=''};
$('#reset').onclick=()=>{document.body.classList.remove('custom');store('readwrite',s=>s.delete('font'));$('#fname').textContent='Interface font'};
const back0=back;back=()=>{if($('#set').classList.contains('on')){$('#set').classList.remove('on');return true}return back0()};
/* soft generated ambience */
$('#sheet .clay').insertAdjacentHTML('beforebegin','<label>Ambient sound<span class="sw" id="sound"><i></i></span></label>');
let ac;$('#sound').onclick=()=>{const s=$('#sound');s.classList.toggle('on');buzz();if(!ac){ac=new AudioContext();const b=ac.createBuffer(1,ac.sampleRate*8,ac.sampleRate),d=b.getChannelData(0);let v=0;for(let i=0;i<d.length;i++){v=(v+.02*(random()*2-1))/1.02;d[i]=v*3}
const n=ac.createBufferSource();n.buffer=b;n.loop=true;const lp=ac.createBiquadFilter();lp.frequency.value=500;const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=.07;lg.gain.value=280;l.connect(lg).connect(lp.frequency);const g=ac.createGain();g.gain.value=.25;n.connect(lp).connect(g).connect(ac.destination);n.start();l.start();
for(const hz of [110,164.8,220.6]){const o=ac.createOscillator(),q=ac.createGain();o.frequency.value=hz;q.gain.value=.018;o.connect(q).connect(ac.destination);o.start()}}
s.classList.contains('on')?ac.resume():ac.suspend()};
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden||!$('#sound').classList.contains('on')?ac.suspend():ac.resume()});
addEventListener('resize',()=>delete $('#bg').dataset.d);
/* zen mode: controls fade out until the next touch */
let idle=performance.now();addEventListener('pointerdown',()=>{idle=performance.now();$('#view').classList.remove('zen')},true);
let k=0;(function amb(now){k++;if(cur){if(det==2&&now-idle>5000)$('#view').classList.add('zen');}else if(k>2&&!$('#bg').dataset.d){$('#bg').dataset.d=1;draw($('#bg'),'Smoke',18,pal,3)}requestAnimationFrame(amb)})(0);
