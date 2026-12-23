/* a short, deliberate pause between touch and action; the ripple answers at once */
addEventListener('click',e=>{const el=e.target.closest('button,.card,.sw');if(!el||!e.isTrusted||el.closest('#nav'))return;e.preventDefault();e.stopPropagation();setTimeout(()=>el.click(),60)},true);
function dropdown(title,kids){const h=document.createElement('button'),d=document.createElement('div'),b=document.createElement('div');h.className='head';h.textContent=title;d.className='drop';b.append(...kids);d.append(b);return[h,d]}
const toggle=(h,d)=>{const open=!d.classList.contains('on');d.classList.toggle('on',open);h.classList.toggle('on',open);buzz();return open};
const rows=ids=>ids.map(i=>$('#'+i).closest('label')),end=$('#sheet > .clay'),groups=[];
for(const [t,ids] of [['Motion',['speed','auto','ripple']],['Appearance',['size','chips','trail']],['Sound',['sound']]]){const [h,d]=dropdown(t,rows(ids));end.before(h,d);groups.push([h,d]);h.onclick=()=>{groups.forEach(([a,b])=>{if(b!=d){a.classList.remove('on');b.classList.remove('on')}});if(toggle(h,d))snap(0)}}
const fl=$('#filters'),[fh,fd]=dropdown('All',[]);fh.id='fhead';fd.id='fdrop';fl.before(fh,fd);fd.firstChild.append(fl);fh.onclick=()=>toggle(fh,fd);
fl.addEventListener('click',e=>{const b=e.target.closest('button');if(b){fh.textContent=b.textContent.trim();setTimeout(()=>{fd.classList.remove('on');fh.classList.remove('on')},250)}});
