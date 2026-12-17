'use strict'
const pictoModes={pair:'구조와 완성',base:'기본 도형',grid:'그리드',measure:'치수',final:'완성'}
const pictoArt=(()=>{
 const ns='http://www.w3.org/2000/svg'
 const metadata=a=>`<metadata>${esc(a.site+' / '+a.url+'\n'+pictoLicenses[a.k].text)}</metadata>`
 function figure(a,options={}){
  const {colors=a.colors,stroke=2,outline=false}=options
  if(outline){
   const body=a.body.replace(/ (fill|opacity)="[^"]+"/g,'')
   return `<g fill="none" stroke="#223B66" stroke-width="${a.n/140}" stroke-linejoin="round" stroke-linecap="round">${body}</g>`
  }
  if(!a.k)return `<g fill="none" stroke="${colors[0]}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${a.body}</g>`
  if(a.k===3)return a.body.replace(/fill="(#[a-f0-9]{6})"/gi,(_,hex)=>`fill="${colors[a.colors.indexOf(hex)]}"`)
  return `<g fill="${colors[0]}">${a.body}</g>`
 }
 function iconSVG(a,size=a.n,options={},save=false){
  return `<svg xmlns="${ns}" width="${size}" height="${size}" viewBox="0 0 ${a.n} ${a.n}" role="img" aria-label="${a.subject}">${save?metadata(a):''}${figure(a,options)}</svg>`
 }
 function guide(a,base=false){
  const {n,unit}=a,thin=n/300,parts=['','']
  for(let j=0;j<=n;j+=unit)parts[+(j%(4*unit)===0)]+=`M${j} 0V${n}M0 ${j}H${n}`
  let circles=''
  const d=a.sketch.replace(/@([\d.]+),([\d.]+),([\d.]+)/g,(_,x,y,r)=>{
   circles+=`<circle cx="${x}" cy="${y}" r="${r}"/>`
   return ''
  })
  return `<g fill="none" stroke-width="${thin}"><path stroke="#D9E1EB" d="${parts[0]}"/><path stroke="#B2C2D6" d="${parts[1]}"/>
  <g stroke="#2169DD" stroke-width="${thin*(base?2.1:1.45)}" ${base?'':'stroke-dasharray="'+n/60+' '+n/90+'"'}>
  ${circles}${d.trim()?' <path d="'+d+'"/>':''}</g></g>`
 }
 function marks(a){
  const [x,y,X,Y]=a.segment,t=a.n/135
  return `<g stroke="white" stroke-width="${t*2.3}"><path d="M${x} ${y}L${X} ${Y}"/></g><g fill="#F3410A"><path stroke="#F3410A" stroke-width="${t}" d="M${x} ${y}L${X} ${Y}"/>${[[x,y],[X,Y]].map(([cx,cy])=>`<circle cx="${cx}" cy="${cy}" r="${t*1.25}" stroke="white" stroke-width="${t*.42}"/>`).join('')}</g>`
 }
 function plate(a,m='pair',save=false){
  const {n}=a,pair=m==='pair',size=pair?244:302
  const frame=(cx,content)=>`<g transform="translate(${cx-size/2} ${(372-size)/2}) scale(${size/n})">${content}</g>`
  const legend=(cx,label)=>`<text x="${cx}" y="372" text-anchor="middle" font-family="monospace" font-size="16" letter-spacing="1.8" fill="#506070">${label}</text>`
  const study=guide(a,m==='base')+(m==='base'?'':figure(a,{outline:true}))
  const inside=pair?frame(166,study)+frame(474,figure(a))+legend(166,`${n} × ${n}`)+legend(474,['STROKE','FILL','DUOTONE','FLAT'][a.k]):
   m==='final'?frame(320,figure(a))+legend(320,a.site.toUpperCase()):
   m==='measure'?frame(320,'<g opacity=".62">'+figure(a)+'</g>'+marks(a))+legend(320,`${a.value}u  /  ${pictoRound(a.value*24/n)}px @24`):
   frame(320,study)+legend(320,`${n} × ${n}   /   ${a.unit}u`)
  return `<svg xmlns="${ns}" viewBox="0 0 640 400" role="img" aria-label="${a.subject} · ${pictoModes[m]}">${save?metadata(a):''}<rect width="640" height="400" fill="${m==='final'||m==='measure'?'#FFFFFF':'#F4F7FB'}"/>${pair?'<rect x="320" width="320" height="400" fill="#FFFFFF"/>':''}${inside}</svg>`
 }
 return {iconSVG,plate}
})()
