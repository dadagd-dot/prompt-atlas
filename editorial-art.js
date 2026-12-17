'use strict'
const editorialModes={original:'원본',grid:'그리드',type:'글자 위계',wire:'구조도'}
const editorialArt=(()=>{
 const labels=['표지','왼쪽 내지','오른쪽 내지']
 const colors={h:'#ff4724',t:'#0865ed',n:'#00875c'}
 function overlay(page,mode){
  const {boxes}=page
  if(mode==='grid'){
   const axis=k=>[...new Set(boxes.flatMap(b=>[b[k],b[k]+b[k+2]]))].filter(x=>x>0&&x<100)
   const lines=axis(1).map(x=>'M'+x+' 0v100').join('')+axis(2).map(y=>'M0 '+y+'h100').join('')
   return `<rect width="100" height="100" fill="#101827" opacity=".23"/><path d="${lines}" stroke="#cdff47" stroke-width=".9" vector-effect="non-scaling-stroke"/>`
  }
  if(mode==='type')return '<rect width="100" height="100" fill="white" opacity=".38"/>'+boxes.map(([kind,x,y,w,h])=>{
   const color=colors[kind]
   return color?`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}" fill-opacity=".21" stroke="${color}" stroke-width="1.8" vector-effect="non-scaling-stroke" ${kind==='n'?'stroke-dasharray="3 2"':''}/>`:''
  }).join('')
  const shapes=boxes.map(([kind,x,y,w,h])=>{
   if(kind==='i')return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#d9dedb"/><path d="M${x} ${y}l${w} ${h}m0 -${h}l-${w} ${h}" stroke="#a6b1ac" stroke-width=".32"/>`
   if(kind==='h')return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ed532d"/>`
   const count=Math.max(1,Math.round(h/(kind==='n'?1.5:2.1)))
   return `<g fill="${kind==='t'?'#232526':'#607e72'}">${Array.from({length:count},(_,j)=>`<rect x="${x}" y="${y+j*h/count}" width="${w*(j===count-1?.64:1)}" height="${h/count*.48}"/>`).join('')}</g>`
  })
  return '<rect width="100" height="100" fill="#fff"/>'+shapes.filter((_,i)=>boxes[i][0]==='i').join('')+shapes.filter((_,i)=>boxes[i][0]!=='i').join('')
 }
 function page(a,i,mode,tag='span'){
  const p=a.pages[i],label=labels[i]+' · '+a.work+' · '+editorialModes[mode]
  const attrs=tag==='button'?`data-action="edZoom" data-id="${i}" aria-label="${esc(label)} 확대"`:''
  return `<${tag} class="edPage" style="--ratio:${p.ratio}" ${attrs}>${mode==='wire'?'':`<img loading="${tag==='button'?'eager':'lazy'}" src="${p.img}" alt="${esc(label)}">`}${mode==='original'?'':`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${overlay(p,mode)}</svg>`}</${tag}>`
 }
 function plate(a,mode='original',detail=false){
  const tag=detail?'button':'span'
  return `<span class="edPlate" style="--paper:#${a.tone}">${page(a,0,mode,tag)}<span class="edOpen" style="--spread:${a.pages[1].ratio+a.pages[2].ratio}">${page(a,1,mode,tag)}${page(a,2,mode,tag)}</span></span>`
 }
 function diagram(a){
  const widths=a.pages.map(p=>Math.round(p.ratio*500))
  const width=widths.reduce((x,y)=>x+y)+128
  let x=32
  const pages=a.pages.map((p,i)=>{
   const elem=`<g transform="translate(${x} 64)" id="page-${i}"><text y="-17" font-family="sans-serif" font-size="15">${labels[i]} · PDF ${p.num}</text><g transform="scale(${widths[i]/100} 5)">${overlay(p,'wire')}<rect width="100" height="100" fill="none" stroke="#828a86" stroke-width=".15"/></g></g>`
   x+=widths[i]+(i===0?64:0)
   return elem
  }).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 645" width="${width}" height="645"><rect width="100%" height="100%" fill="#eeefed"/>${pages}<text x="32" y="599" font-family="sans-serif" font-size="17">${esc(a.name+'   /   '+a.work+'   ·   '+a.credit)}</text><text x="32" y="625" font-family="sans-serif" font-size="14">Prompt Atlas    /    주황 면 · 제목　　 검은 줄 · 본문　　 녹색 줄 · 보조 글　　 회색 면 · 도판　　 /　　 관찰에 따른 근사 구조</text></svg>`
 }
 return {plate,page,diagram,labels}
})()
