$('#home').insertAdjacentHTML('beforeend','<button id="mine" class="glass">My video</button>');
document.body.insertAdjacentHTML('beforeend','<div id="vid"><canvas id="vc"></canvas><div id="vmsg"></div><div id="vbar" class="glass"><input id="vsize" type="range" min="6" max="20" value="9" aria-label="Character size"><button id="vplay">Pause</button><button id="vcol">Video colours</button><button id="vsnd">Sound off</button><button id="vnew">Another clip</button><button id="vx">Close</button></div><input id="vfile" type="file" accept="video/*" hidden></div>');
const V=document.createElement('video');V.loop=V.muted=V.playsInline=true;
const small=document.createElement('canvas'),sc=small.getContext('2d',{willReadFrequently:true});
let own=true,cube;
function cubeAtlas(){if(cube)return cube;const c=document.createElement('canvas');c.width=24*G.length;c.height=24*125;const x=c.getContext('2d');x.font='bold 22px monospace';x.textAlign='center';x.textBaseline='middle';
for(let j=0;j<125;j++){x.fillStyle=`rgb(${[j/25|0,(j/5|0)%5,j%5].map(n=>55+n*50)})`;for(let i=0;i<G.length;i++)x.fillText(G[i],i*24+12,j*24+12)}return cube=c}
function frame(){if(!$('#vid').classList.contains('on'))return;requestAnimationFrame(frame);if(V.readyState<2)return;
const cv=$('#vc'),d=min(devicePixelRatio,1.25),w=cv.clientWidth,hh=cv.clientHeight;if(cv.width!=floor(w*d)||cv.height!=floor(hh*d)){cv.width=w*d;cv.height=hh*d}
const x=cv.getContext('2d');x.setTransform(d,0,0,d,0,0);x.fillStyle='#05071a';x.fillRect(0,0,w,hh);
const s=min(w/V.videoWidth,hh/V.videoHeight),fw=V.videoWidth*s,fh=V.videoHeight*s,cell=max(+$('#vsize').value,Math.sqrt(fw*fh/4000)),cols=max(1,floor(fw/cell)),rows=max(1,floor(fh/cell));
if(small.width!=cols||small.height!=rows){small.width=cols;small.height=rows}sc.drawImage(V,0,0,cols,rows);
const px=sc.getImageData(0,0,cols,rows).data,a=own?cubeAtlas():atlas(pal),ox=(w-cols*cell)/2,oy=(hh-rows*cell)/2;
for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const k=(j*cols+i)*4,r=px[k],g=px[k+1],b=px[k+2],l=(r*.3+g*.59+b*.11)/255,n=floor(min(1,l*1.15)*(G.length-1));if(!n)continue;
const z=cell*(1+l*.45),X=ox+i*cell-(z-cell)/2,Y=oy+j*cell-(z-cell)/2-l*cell*.35;
if(own){const boost=1/max(.35,max(r,g,b)/255),q=v=>min(4,v*boost/51|0);x.drawImage(a,n*24,(q(r)*25+q(g)*5+q(b))*24,24,24,X,Y,z,z)}else x.drawImage(a,n*32,floor(l*23)*32,32,32,X,Y,z,z)}}
const pick=()=>{$('#vfile').value='';$('#vfile').click()};
const close=()=>{$('#vid').classList.remove('on');V.pause()};
$('#mine').onclick=pick;$('#vnew').onclick=pick;$('#vx').onclick=close;
$('#vfile').onchange=e=>{const f=e.target.files[0];if(!f)return;URL.revokeObjectURL(V.src);V.src=URL.createObjectURL(f);$('#vmsg').textContent='';const was=$('#vid').classList.contains('on');$('#vid').classList.add('on');V.play().catch(()=>{});$('#vplay').textContent='Pause';if(!was)frame()};
V.onerror=()=>$('#vmsg').textContent='This clip can’t be played. Try an MP4.';
$('#vplay').onclick=()=>{V.paused?V.play():V.pause();$('#vplay').textContent=V.paused?'Pause':'Play'};
V.onplay=()=>$('#vplay').textContent='Pause';V.onpause=()=>$('#vplay').textContent='Play';
$('#vplay').onclick=()=>V.paused?V.play():V.pause();
$('#vcol').onclick=()=>{own=!own;$('#vcol').textContent=own?'Video colours':'App colours'};
$('#vsnd').onclick=()=>{V.muted=!V.muted;$('#vsnd').textContent=V.muted?'Sound off':'Sound on'};
const back1=back;back=()=>{if($('#vid').classList.contains('on')){close();return true}return back1()};
