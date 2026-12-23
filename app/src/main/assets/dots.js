let light=false;const gap=()=>light?'#f3f1ea':'#04060d';
/* Dot matrix: one pixel per dot, scaled up, then a mask with round holes on top. */
const low=document.createElement('canvas'),lc=low.getContext('2d',{willReadFrequently:true}),masks={},luts=[];
function lut(p){const key=p+(light?'l':'d');if(luts[key])return luts[key];const out=new Uint8ClampedArray(24*32*3);
for(let j=0;j<24;j++){const hue=((P[p][0]+(P[p][1]-P[p][0])*j/23)%360+360)%360;for(let k=0;k<32;k++){const v=k/31,L=light?.92-v*.5:.07+v*.63+(v>.85?(v-.85):0),a=.9*min(L,1-L),o=(j*32+k)*3;
[0,8,4].forEach((n,c)=>{const q=(n+hue/30)%12;out[o+c]=255*(L-a*max(-1,min(q-3,9-q,1)))})}}return luts[key]=out}
function mask(x,s){let m=masks[s+gap()];if(!m){const c=document.createElement('canvas');c.width=c.height=s;const g=c.getContext('2d');g.fillStyle=gap();g.fillRect(0,0,s,s);g.globalCompositeOperation='destination-out';g.beginPath();g.arc(s/2,s/2,s*.44,0,7);g.fill();m=masks[s+gap()]=c}return x.createPattern(m,'repeat')}
function size(cv,d){const W=floor(cv.clientWidth*d),H=floor(cv.clientHeight*d);if(!W||!H)return;if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}const x=cv.getContext('2d');x.fillStyle=gap();x.fillRect(0,0,W,H);return[x,W,H]}
function paint(x,s,cols,rows,ox,oy){x.imageSmoothingEnabled=false;x.drawImage(low,0,0,cols,rows,ox,oy,cols*s,rows*s);x.save();x.translate(ox,oy);x.fillStyle=mask(x,s);x.fillRect(0,0,cols*s,rows*s);x.restore()}
function fit(cols,rows){if(low.width!=cols||low.height!=rows){low.width=cols;low.height=rows}}
let prev=new Float32Array(0);
draw=(cv,name,cell,p,t,live)=>{if(!cv)return;const t0=performance.now();const d=min(devicePixelRatio,1.5),r=size(cv,d);if(!r)return;const[x,W,H]=r;
const s=max(4,Math.round(max(cell*d*.6,Math.sqrt(W*H/(live?9000*load_:2000))))),cols=Math.ceil(W/s),rows=Math.ceil(H/s);fit(cols,rows);
const img=lc.createImageData(cols,rows),px=img.data,L=natural?richLut(name):lut(p),f=S[name],trail=live&&on('trail');A=W/H;if(live&&prev.length!=cols*rows)prev=new Float32Array(cols*rows);
for(let j=0,i=0;j<rows;j++)for(let c=0;c<cols;c++,i++){let u=(c+.5)*s/H,v=(j+.5)*s/H;
if(live){u+=tx*.04;v+=ty*.04;for(const q of drops){const dx=u-q.x,dy=v-q.y,h0=hypot(dx,dy)+.001,age=T-q.t,k=sin((h0-age*.5)*50)*exp(-abs(h0-age*.5)*18-age*1.5)*.06;u+=dx/h0*k;v+=dy/h0*k}}
let val=max(0,min(1,f(u,v,t+seed)));if(live){if(trail)val=max(val,prev[i]*.9);prev[i]=val}
const o=(floor(abs(fr((C+t*.03)*.5)*2-1)*23)*32+floor(val*31))*3;px[i*4]=L[o];px[i*4+1]=L[o+1];px[i*4+2]=L[o+2];px[i*4+3]=255}
lc.putImageData(img,0,0);paint(x,s,cols,rows,0,0);if(live){const ms=performance.now()-t0;load_=max(.4,min(1.3,load_*(ms>11?.96:ms<6?1.01:1)))}};
frame=()=>{if(!$('#vid').classList.contains('on'))return;requestAnimationFrame(frame);if(V.readyState<2)return;const d=min(devicePixelRatio,1.5),r=size($('#vc'),d);if(!r)return;const[x,W,H]=r;
const k=min(W/V.videoWidth,H/V.videoHeight),w=V.videoWidth*k,h=V.videoHeight*k,s=max(4,Math.round(max(+$('#vsize').value*d,Math.sqrt(w*h/7000)))),cols=max(1,floor(w/s)),rows=max(1,floor(h/s));fit(cols,rows);
lc.drawImage(V,0,0,cols,rows);if(!own){const img=lc.getImageData(0,0,cols,rows),px=img.data,L=lut(pal);for(let i=0;i<px.length;i+=4){const l=(px[i]*.3+px[i+1]*.59+px[i+2]*.11)/255,o=(floor(l*23)*32+floor(l*31))*3;px[i]=L[o];px[i+1]=L[o+1];px[i+2]=L[o+2]}lc.putImageData(img,0,0)}
paint(x,s,cols,rows,(W-cols*s)/2,(H-rows*s)/2)};
$('#size').closest('label').firstChild.textContent='Dot size';$('#vsize').setAttribute('aria-label','Dot size');
