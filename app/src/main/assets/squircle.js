/* Superellipse corners |x/a|^4 + |y/a|^4 = 1. Curvature falls to zero where the
   curve meets the straight edge, so the join is G2 continuous. Newer WebViews do
   this natively with corner-shape; older ones get the same curve as a clip path. */
if(!CSS.supports('corner-shape','squircle')){
const path=(w,h,r)=>{r=min(r*1.3,w/2,h/2);const p=[];
[[w-r,r,-1],[w-r,h-r,0],[r,h-r,1],[r,r,2]].forEach(([cx,cy,q])=>{for(let i=0;i<=16;i++){const a=(q+i/16)*Math.PI/2,c=cos(a),s=sin(a);p.push(`${(cx+r*Math.sign(c)*Math.sqrt(abs(c))).toFixed(1)} ${(cy+r*Math.sign(s)*Math.sqrt(abs(s))).toFixed(1)}`)}});
return`path("M${p.join('L')}Z")`};
const shape=el=>{const w=el.offsetWidth,h=el.offsetHeight;if(!w||!h)return;const v=getComputedStyle(el).borderTopLeftRadius,r=v.includes('%')?min(w,h)*parseFloat(v)/100:parseFloat(v);el.style.clipPath=path(w,h,r)};
const sel='.card,.card b,.clay,.head,.sw,.sw i,.chip,#nav,#ind,#set,#sheet,#sheet label,#vbar,#vbar button,#filters button,#aa,#mine,#heart';
const ro=new ResizeObserver(es=>es.forEach(e=>shape(e.target))),watch=()=>document.querySelectorAll(sel).forEach(el=>ro.observe(el,{box:'border-box'}));
new MutationObserver(watch).observe(document.body,{childList:true,subtree:true});watch()}
