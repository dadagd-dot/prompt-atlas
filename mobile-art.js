'use strict'
const mobileModes={original:'화면',flow:'사용자 흐름',grid:'구성',type:'글자 위계',color:'배색'}
const mobileArt=(()=>{
 function rect(s,[x,y,w,h],style){
  return `<rect x="${x*s.w/100}" y="${y*s.h/100}" width="${w*s.w/100}" height="${h*s.h/100}" ${style}/>`
 }
 function overlay(a,i,m){
  const s=a.screens[i],{w,h}=s
  if(m==='grid'||m==='wire'){
   const wire=m==='wire'
   return s.lines.concat(100).map((y,j)=>{
    const start=j?s.lines[j-1]:0
    return `<rect y="${h*start/100}" width="${w}" height="${(y-start)*h/100}" fill="${wire?(j%2?'#f0f1ef':'white'):(j%2?'#073638':'#171717')}" fill-opacity="${wire?1:.26}" stroke="${wire?'#999':'#dcff4c'}" stroke-width="2"/>`
   }).join('')
  }
  if(m==='type')return `<rect width="100%" height="100%" fill="white" opacity=".34"/>`+s.type.map((box,j)=>{
   const c=j?'#1459e0':'#ec441b'
   return rect(s,box,`fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="4" ${j?'stroke-dasharray="8 4"':''}`)
  }).join('')
  if(m==='flow'){
   if(i)return ''
   const [x,y,b,c]=a.focus
   const [l,t,r,d]=[x*w/100,y*h/100,b*w/100,c*h/100]
   return `<path d="M0 0H${w}V${h}H0Z M${l} ${t}h${r}v${d}h-${r}Z" fill-rule="evenodd" fill="#000" opacity=".46"/>${rect(s,a.focus,'rx="8" fill="none" stroke="white" stroke-width="10"')}${rect(s,a.focus,'rx="8" fill="none" stroke="#ff4c21" stroke-width="6"')}`
  }
  return s.samples.map(([x,y],j)=>`<g transform="translate(${x*w/100} ${y*h/100})"><circle r="25" fill="#181818" stroke="white" stroke-width="4"/><text y="10" text-anchor="middle" font-size="30" font-family="Arial,sans-serif" font-weight="700" fill="white">${j+1}</text></g>`).join('')
 }
 function screen(a,i,m,detail=false,step=1){
  const s=a.screens[i],tag=detail?'button':'span',alt=a.site+' · '+s.label+' · '+mobileModes[m]
  const attrs=detail?`data-action="mobZoom" data-id="${i}" aria-label="${alt} 확대"`:''
  return `<${tag} class="mobScreen" style="--ratio:${s.w/s.h}" ${attrs}><img loading="${detail?'eager':'lazy'}" src="${s.src}" width="${s.w}" height="${s.h}" alt="${alt}">${m==='original'||(m==='flow'&&step!==1)?'':`<svg viewBox="0 0 ${s.w} ${s.h}" aria-hidden="true">${overlay(a,i,m)}</svg>`}</${tag}>`
 }
 function plate(a,m='original',detail=false,step=1){
  return `<span class="mobPlate" style="--tint:${a.screens[0].samples[2][2]}" data-step="${m==='flow'?step:'all'}">${a.screens.map((s,i)=>`<span class="mobFrame">${screen(a,i,m,detail,step)}${detail?`<span>${s.label}</span>`:''}</span>`).join('')}</span>`
 }
 function diagram(a){
  const screens=a.screens.map((s,i)=>`<g transform="translate(${i?624:48} 159)"><text y="-18" font-size="22">${s.label}</text>
   <g transform="scale(.79)">${overlay(a,i,'wire')}${overlay(a,i,'type')}${i?'':rect(s,a.focus,'fill="none" stroke="#111" stroke-width="5" stroke-dasharray="12 5"')}</g>
   ${mobilePalette(s).map((c,j)=>`<rect x="${j*96}" y="880" width="92" height="32" fill="${c}"/><text x="${j*96}" y="934" font-size="16">${c}</text>`).join('')}</g>`).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1056" height="1200" viewBox="0 0 1056 1200" font-family="sans-serif" fill="#181818"><rect width="100%" height="100%" fill="#e3e5e2"/><text x="48" y="50" font-size="28">${esc(a.name+'  /  '+a.site)}</text><text x="48" y="92" font-size="21">${esc(a.flow.join('   →   '))}</text>${screens}<text x="48" y="1145" font-size="18">검은 점선 · 조작 및 관찰 영역　　주황 · 주요 글자　　파랑 · 보조 글자　　/　　도감에서 재구성한 흐름</text><text x="48" y="1176" font-size="16">${esc(a.url)}</text></svg>`
 }
 return {screen,plate,diagram}
})()
