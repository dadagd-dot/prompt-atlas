'use strict'
const webModes={original:'화면',grid:'그리드',type:'글자 위계',color:'배색'}
const webArt=(()=>{
 function guides(s,mode){
  const {w,h,axes,types,samples}=s
  if(mode==='grid'||mode==='map'){
   const path=axes[0].map(x=>`M${x*w/100} 0v${h}`).join('')+axes[1].map(y=>`M0 ${y*h/100}h${w}`).join('')
   const on=mode==='grid'
   return `<rect width="${w}" height="${h}" fill="${on?'#081829':'#ffffff'}" opacity="${on?.25:1}"/><path d="${path}" stroke="${on?'#d7ff51':'#98acae'}" fill="none" stroke-width="${on?1:1.6}" vector-effect="non-scaling-stroke"/>`
  }
  if(mode==='type'||mode==='box'){
   return (mode==='type'?`<rect width="100%" height="100%" fill="white" opacity=".4"/>`:'')+types.map(([,,,x,y,b,c],i)=>{
    const color=i?'#095de6':'#ed421b'
    return `<rect x="${x}" y="${y}" width="${b}" height="${c}" fill="${color}" fill-opacity=".24" stroke="${color}" stroke-width="2" vector-effect="non-scaling-stroke" ${i?'stroke-dasharray="4 2"':''}/>`
   }).join('')
  }
  return samples.map(([x,y],i)=>`<g transform="translate(${x*w/100} ${y*h/100})"><circle r="${w>500?22:18}" fill="#161616" stroke="white" stroke-width="3"/><text y="8" text-anchor="middle" font-size="24" font-family="Arial, sans-serif" font-weight="700" fill="white">${i+1}</text></g>`).join('')
 }
 function screen(a,i,m,detail=false){
  const s=a.screens[i],title=a.site+' '+webSizes[i]+' '+webModes[m],tag=detail?'button':'span'
  const action=detail?`data-action="webZoom" data-id="${i}" aria-label="${esc(title)} 확대"`:''
  return `<${tag} ${action} class="webScreen" style="--ratio:${s.w/s.h}"><img loading="${detail?'eager':'lazy'}" src="${s.src}" alt="${esc(title)}">${m==='original'?'':`<svg viewBox="0 0 ${s.w} ${s.h}" aria-hidden="true">${guides(s,m)}</svg>`}</${tag}>`
 }
 function plate(a,m='original',detail=false){
  return `<span class="webPlate">${screen(a,0,m,detail)}${screen(a,1,m,detail)}</span>`
 }
 function diagram(a){
  const sections=a.screens.map((s,i)=>`<g transform="translate(${i?1540:40} 115)">
  <text y="-18" font-size="22">${webSizes[i]}　${s.w} × ${s.h}</text>
  ${guides(s,'map')}${guides(s,'box')}
  ${s.types.map(([size,weight],j)=>`<text y="${945+j*34}" font-size="21" fill="${j?'#095de6':'#c23712'}">${a.roles[j]}　${size}px / ${weight}</text>`).join('')}
  ${webPalette(s).map((c,j)=>`<rect y="${1000+j*38}" width="70" height="34" fill="${c}"/><text x="84" y="${1025+j*38}" font-size="21">${c}</text>`).join('')}</g>`).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1970 1350" width="1970" height="1350" font-family="sans-serif" fill="#161616"><rect width="100%" height="100%" fill="#eceeed"/><text x="40" y="50" font-size="30">${esc(a.name+'   /   '+a.site)}</text>${sections}<text x="40" y="1310" font-size="20">Prompt Atlas　/　관찰한 정렬선 · CSS 글자 크기와 굵기 · 화면 표본색　/　${esc(a.url)}</text></svg>`
 }
 return {plate,screen,diagram}
})()
