'use strict'
const paletteRoles=['바탕','도형','강조','문자']
const paletteKeys=['paper','form','accent','ink']
const colorRefs=[
 ['Adobe · 색상환과 배색','https://www.adobe.com/uk/creativecloud/design/discover/color-wheel.html'],
 ['W3C · CSS 색상 표기','https://www.w3.org/TR/css-color-4/#the-hsl-notation'],
 ['W3C · 문자 대비 기준','https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html']
]
atlas.guide.refs.C=colorRefs
function rgb(hex){return hex.slice(1).match(/../g).map(x=>parseInt(x,16))}
function hsl(hex){
 const [r,g,b]=rgb(hex).map(x=>x/255)
 const hi=Math.max(r,g,b),lo=Math.min(r,g,b),d=hi-lo,l=(hi+lo)/2
 const h=!d?0:hi===r?(g-b)/d:hi===g?(b-r)/d+2:(r-g)/d+4
 const s=d?d/(1-Math.abs(2*l-1)):0
 return [Math.round(360+h*60)%360,Math.round(100*s),Math.round(100*l)]
}
function formatColor(hex,format){
 if(format==='RGB')return 'rgb('+rgb(hex).join(', ')+')'
 if(format==='HSL'){
  const [h,s,l]=hsl(hex)
  return `hsl(${h}, ${s}%, ${l}%)`
 }
 return hex
}
function luminance(hex){
 const [r,g,b]=rgb(hex).map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4)
 return .2126*r+.7152*g+.0722*b
}
function inkContrast([paper,,,ink]){
 const a=luminance(paper),b=luminance(ink)
 return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)
}
const motifs=[
 ['Orbit','오른쪽의 커다란 타원 궤도 안에 강조색 원을 띄워줘.'],
 ['Bloom','오른쪽을 가득 채우는 열두 장의 꽃잎과 둥근 강조색 꽃술을 그려줘.'],
 ['Pulse','오른쪽에 세로로 긴 타원들을 부채꼴로 겹치고 가운데에 강조색 원을 놓아줘.'],
 ['Dune','오른쪽에는 아치 모양의 하늘과 강조색 해를 놓고 아래는 굽이치는 바탕색 모래 언덕으로 잘라줘.']
]
function repeatShape(n,fn){return Array.from({length:n},(_,i)=>fn(i)).join('')}
function poster([paper,form,accent,ink],motif){
 const title=motifs[motif][0]
 const marks=[
  `<g transform="translate(545 235) rotate(28)"><ellipse rx="184" ry="310" fill="${form}"/>
   ${repeatShape(9,i=>`<ellipse rx="${176-i*11}" ry="${299-i*19}" fill="none" stroke="${paper}" stroke-width="2.6"/>`)}
   <circle r="103" fill="${accent}"/></g>`,
  `<g transform="translate(537 231) rotate(10)" fill="${form}">
   ${repeatShape(12,i=>`<ellipse transform="rotate(${i*30})" cy="-142" rx="53" ry="135"/>`)}
   <circle r="94" fill="${accent}"/></g>`,
  `<g transform="translate(540 236)" fill="${form}">
   ${repeatShape(20,i=>`<ellipse transform="rotate(${i*9})" rx="${52+i*1.9}" ry="268" stroke="${paper}" stroke-width="3"/>`)}
   <circle r="106" fill="${accent}"/></g>`,
  `<path fill="${form}" d="M326 460V242a220 220 0 1 1 440 0v218Z"/>
   <circle fill="${accent}" cx="540" cy="195" r="110"/>
   ${repeatShape(7,i=>`<path d="M311 ${290+i*27} q95 -64 217 -13t220 -25" fill="none" stroke="${paper}" stroke-width="${3+i*2.6}"/>`)}`
 ][motif]
 return `<rect width="720" height="460" fill="${paper}"/>${marks}
 <g fill="${ink}" font-family="Arial,Helvetica,sans-serif">
 <text x="26" y="108" font-weight="bold" font-size="${[106,99,102,106][motif]}" letter-spacing="-7">${title}</text>
 <path stroke="${ink}" stroke-width="2" d="M34 137h212"/>
 <text x="33" y="166" font-size="20" font-weight="bold" letter-spacing="-.6">Form Studies</text>
 <text x="245" y="166" font-size="19" text-anchor="end">0${motif+1}</text>
 <g transform="translate(55 404)">${repeatShape(6,i=>`<rect x="-3" y="-23" width="6" height="46" transform="rotate(${30*i})"/>`)}</g>
 <text x="96" y="401" font-size="16" font-weight="bold">Atlas Editions</text>
 <text x="96" y="421" font-size="15">Seoul — KR</text></g>`
}
function packaging([paper,form,accent,ink]){
 // Two cylindrical tins with the same printed inks, reversed graphic and label fields.
 const tin=(x,y,body,mark,lit)=>`<g transform="translate(${x} ${y})">
 <ellipse cx="45" cy="325" rx="161" ry="18" fill="#000" opacity=".27" filter="url(#soft)"/>
 <ellipse cy="320" rx="95" ry="12" fill="#000" opacity=".38"/>
 <path d="M-94 2H94V317Q94 338 -94 322Z" fill="${body}"/>
 <ellipse cy="318" rx="94" ry="11" fill="${body}"/>
 <g clip-path="url(#can)">
 <g transform="translate(0 185)" fill="${mark}">${repeatShape(12,i=>`<ellipse transform="rotate(${i*30})" cy="-65" rx="25" ry="70"/>`)}</g>
 <circle cy="185" r="45" fill="${accent}"/>
 <path fill="${paper}" d="M-94 22Q0 42 94 22V109Q0 129 -94 109Z"/>
 <g fill="${ink}" font-family="Arial,sans-serif" text-anchor="middle">
 <text y="91" font-size="62" letter-spacing="-5" font-weight="bold">Flora</text>
 <text y="109" font-size="10" letter-spacing="2">${lit}</text>
 </g></g>
 <path d="M-95 1H95V23Q0 44 -95 23Z" fill="${body}"/>
 <path d="M-94 25Q0 45 94 25M-94 314Q0 334 94 314" stroke="#000" opacity=".32" stroke-width="2" fill="none"/>
 <path d="M-95 1H95L94 318Q94 338 -94 322Z" fill="url(#foil)"/>
 <ellipse rx="95" ry="11" fill="${body}" stroke="url(#foil)" stroke-width="2"/>
 <ellipse rx="92" ry="10" fill="#fff" opacity=".19"/>
 <ellipse rx="86" ry="8" fill="none" stroke="#000" opacity=".22"/></g>`
 return `<defs><linearGradient id="foil">
 <stop stop-opacity=".28"/><stop offset=".15" stop-color="white" stop-opacity=".08"/><stop offset=".29" stop-color="white" stop-opacity=".32"/><stop offset=".45" stop-color="white" stop-opacity=".02"/><stop offset=".87" stop-opacity=".28"/><stop offset="1" stop-opacity=".11"/></linearGradient>
 <filter id="soft" x="-50%" width="200%" y="-250%" height="600%"><feGaussianBlur stdDeviation="11"/></filter>
 <clipPath id="can"><rect x="-94" y="10" width="188" height="299"/></clipPath></defs>
 <rect width="720" height="460" fill="${paper}"/>
 <path fill="${form}" opacity=".13" d="M0 324L720 283V460H0Z"/>
 ${tin(456,47,form,paper,'TEA  /  02')}${tin(256,84,paper,form,'TEA  /  01')}`
}
function colorSrc(colors,motif=0,pack=false){
 const art=pack?packaging(colors):poster(colors,motif)
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="920" viewBox="0 0 720 460">${art}</svg>`)
}
function colorRecipe(colors,areas){
 return colors.map((c,i)=>paletteRoles[i]+' '+c+(areas?' '+areas[i]+'%':'')).join(' · ')
}
function colorPrompt(a,pack){
 const subject=pack?'Flora 차 패키지 두 종을 나란히 놓은 스튜디오 목업을 만들어줘. 원통형 틴 케이스에 바탕색과 도형색을 서로 바꾼 큰 꽃무늬를 넣고 꽃술은 강조색으로 통일해줘. 상단 라벨은 둘 다 바탕색으로 하고 문자색으로 Flora를 적어줘.':
 `「${motifs[a.motif][0]}」를 제목으로 가로형 전시 포스터를 디자인해줘. 왼쪽 위에 굵은 산세리프 제목을 놓고, ${motifs[a.motif][1]} 평면 색으로 표현해줘.`
 return subject+'\n'+a.mix
}
const paletteLibrary=paletteRows.map(([n,name,en,hex,areas,desc,use,how,fix,tags])=>{
 const colors=hex.split(' ').map(s=>'#'+s),weights=areas.split(' ').map(Number)
 const motif=n>=29?(n>=31?1:0):(n-1)%4
 const mix=name+' 방식으로 네 색을 사용해줘.\n'+colorRecipe(colors,weights)+'\n면적은 시안의 출발점으로 삼고, 작은 글자는 바탕색 위에 놓아줘.'
 const entry={id:'C'+n,name,en,group:paletteGroups[Math.floor((n-1)/8)],colors,weights,motif,desc,use,how,fix,mix,
 tags:tags+' 색채 팔레트 color colour palette 색조합 컬러코드 HEX RGB HSL '+fix+' '+motifs[motif][0],
 src:colorSrc(colors,motif)}
 entry.prompt=colorPrompt(entry,false)
 return entry
})
atlas.items.push(...paletteLibrary)

function colorStrip(a){
 return `<div class="miniSwatches">${a.colors.map((c,i)=>button('chip',c,paletteRoles[i]+' '+c+' 복사',`<i style="background:${c}"></i><span>${c}</span>`)).join('')}</div>`
}
function paletteCopy(colors,format){
 if(format==='CSS')return ':root {\n'+colors.map((c,i)=>'  --'+paletteKeys[i]+': '+c+';').join('\n')+'\n}'
 return colors.map(c=>formatColor(c,format)).join('\n')
}
function contrastReadout(colors){
 const value=inkContrast(colors)
 return `<b>문자 / 바탕　${(Math.floor(value*100)/100).toFixed(2)}:1</b>　${value>=4.5?'일반 문자 AA 충족':'일반 문자 AA 미달'}`
}
let paletteFormat='HEX',colorDrafts
function swatchList(a){
 const list=a.colors.map((c,i)=>{
  const value=formatColor(c,paletteFormat)
  return button('chip',value,paletteRoles[i]+' '+value+' 복사',`<i style="background:${c}"></i><span>${paletteRoles[i]}</span><em>${a.weights[i]}%</em><code>${value}</code>${icon('copy')}`,'swatch')
 })
 return `<div class="swatches">${list.join('')}</div>
 <div class="areaBar" aria-hidden="true">${a.colors.map((c,i)=>`<i style="background:${c};width:${a.weights[i]}%"></i>`).join('')}</div>
 <small>비율은 권장 면적입니다. 색을 누르면 코드가 복사됩니다.</small>
 <div class="colorLinks">${button('paletteCopy',a.id,'네 가지 색상 코드 복사',icon('copy')+paletteFormat+' 전체 복사')}${button('cssCopy',a.id,'CSS 변수 복사','CSS 변수 복사')}</div>`
}
function colorSwitch(action,options,active,label){
 return `<div class="colorSwitch" role="group" aria-label="${label}">${options.map(([k,v])=>`<button data-action="${action}" data-id="${k}" aria-pressed="${active===k}">${v}</button>`).join('')}</div>`
}
function paletteArt(a,pack){
 return picture(pack?{...a,src:colorSrc(a.colors,a.motif,true)}:a,a.name+(pack?' 패키지':' 포스터'))
}
function paletteDetail(a,heading){
 colorDrafts={poster:a.prompt,pack:colorPrompt(a,true)}
 show(`<div class="detailBody">
 <div class="visual palettePanel">
 ${colorSwitch('paletteArt',[['poster','포스터'],['pack','패키지']],'poster','적용 예시')}
 <div class="palettePreview">${paletteArt(a,false)}</div>
 <div class="swatchHead"><h4>컬러 코드</h4>${colorSwitch('format',['HEX','RGB','HSL'].map(k=>[k,k]),paletteFormat,'코드 형식')}</div>
 <div id="colorCodes">${swatchList(a)}</div>
 <div class="contrast">${contrastReadout(a.colors)}</div>
 </div>
 <div class="info">
 <div class="tag">컬러 배색　/　${a.group}</div>
 <h3>${a.name}${saveBtn(a)}</h3><small>${a.en}</small>
 <p>${a.desc}</p>
 <h4>${a.use}에 적용하기</h4><p>${a.how}</p>
 ${button('paletteLab',a.id,'이 배색으로 실험하기','이 배색으로 실험하기 '+icon('arrow'),'typeLink')}
 <div class="prompt"><label for="prompt">제작 프롬프트</label>
 <textarea id="prompt" data-design="poster" rows="6">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div>
 ${notes([['결과 수정 프롬프트',a.fix]],true)}
 <div class="links"><button data-action="mix">프롬프트 조합 열기 ↗</button></div>
 </div></div>`,heading,'detail C')
}
function paletteAction(key,id,b){
 if(key==='chip')return copy(id,'컬러 코드를 복사했어요.')
 if(key==='paletteCopy'||key==='cssCopy')return copy(paletteCopy(current.colors,key==='cssCopy'?'CSS':paletteFormat),'네 색의 코드를 복사했어요.')
 if(key==='paletteLab')return openGuide('color',id)
 if(key==='labReset'||key==='copyScheme'||key==='labCSS'){
  const pane=b.closest('.scheme')
  if(key==='labReset')return loadScheme(pane)
  const colors=schemeColors(pane)
  if(!colors)return notify('여섯 자리 HEX 코드를 확인하세요.')
  if(key==='labCSS')return copy(paletteCopy(colors,'CSS'),'CSS 변수를 복사했어요.')
  return copy('현재 디자인에 다음 배색을 적용해줘.\n'+colorRecipe(colors)+'\n글자가 놓인 바탕과 글자색의 대비를 확인하고 강조색은 시선을 모을 곳에만 사용해줘.')
 }
 b.closest('.colorSwitch').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
 if(key==='format'){
  paletteFormat=id
  $('#colorCodes').innerHTML=swatchList(current)
 }else if(key==='labArt'){
  panel.querySelectorAll('.scheme').forEach(updateScheme)
 }else{
  const field=$('#prompt')
  colorDrafts[field.dataset.design]=field.value
  field.dataset.design=id
  field.value=colorDrafts[id]
  $('.palettePreview').innerHTML=paletteArt(current,id==='pack')
 }
}
function paletteGuide(start){
 const first=start?get(start):get('C31')
 const other=first.id==='C31'?'C32':first.id==='C32'?'C31':first.id==='C29'?'C30':first.id==='C30'?'C29':first.id==='C1'?'C2':'C1'
 const pair=[first,get(other)]
 return `<h3>같은 디자인에 두 가지 배색</h3>
 <p>두 시안의 색을 눌러 바꾸거나 HEX 코드를 입력하세요. 실험한 색은 원본에 저장되지 않습니다.</p>
 ${colorSwitch('labArt',[['poster','포스터'],['pack','패키지']],'poster','비교할 디자인')}
 <div id="paletteLab" data-motif="${first.motif}">${pair.map((a,i)=>{
 const label=i?'B':'A'
 return `<section class="scheme"><label>${label}<select aria-label="시안 ${label} 배색">${paletteLibrary.map(x=>`<option value="${x.id}" ${x===a?'selected':''}>${code(x.id)}　${x.name}</option>`).join('')}</select></label>
 <img alt="시안 ${label}"/>
 <div class="colorInputs">${paletteRoles.map(role=>`<label><input type="color" aria-label="${label} ${role} 색 선택">${role}<input type="text" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="7" aria-label="${label} ${role} HEX"></label>`).join('')}</div>
 <div class="contrast" aria-live="polite"></div>
 <div class="colorLinks">${button('copyScheme',a.id,'시안 '+label+' 배색 지시문 복사',icon('copy')+'지시문 복사')}${button('labCSS',a.id,'시안 '+label+' CSS 변수 복사','CSS 복사')}${button('labReset',a.id,'시안 '+label+' 초기화','초기화')}</div></section>`
 }).join('')}</div>
 <h3>배색을 읽는 순서</h3>
 ${notes([
 ['바탕과 문자부터','바탕과 문자의 sRGB 상대 휘도로 대비를 계산합니다. 일반 크기의 웹 텍스트는 WCAG 2.2 AA 기준 4.5:1 이상을 목표로 합니다. 이 수치는 단색 바탕 위의 문자에만 해당하며 도형 위에 얹은 글자나 사진은 따로 확인하세요.'],
 ['색, 비율, 역할을 나누어 보기','C029와 C030은 바탕과 글자만 맞바꾼 예시입니다. C031과 C032는 주황을 그대로 유지하고 주변색을 바꿉니다. 색상환 설명은 CSS HSL을 기준으로 하며 무채색의 색상각은 편의상 0으로 표시합니다.'],
 ['도판에서 실제 작업으로','각 비율은 시안에 쓸 면적 제안입니다. 포스터는 네 가지 평면색으로, 패키지는 빛과 그림자를 더해 표현했습니다. 팔레트의 원본 값은 sRGB HEX이며 HSL은 반올림한 값입니다. 생성 이미지의 실제 색은 다를 수 있으니 최종 편집 시 코드를 직접 적용하세요. 인쇄는 출력 프로파일에 따라 변환하고 교정쇄에서 확인하세요.']
 ])}<div class="links">${links(colorRefs)}</div>`
}
function schemeColors(pane){
 const values=Array.from(pane.querySelectorAll('[type=text]'),el=>el.value.replace(/^#?/,'#').toUpperCase())
 return values.every(s=>/^#[\dA-F]{6}$/.test(s))?values:null
}
function updateScheme(pane){
 const colors=schemeColors(pane),readout=pane.querySelector('.contrast')
 if(!colors){readout.textContent='여섯 자리 HEX 코드를 입력하세요.';return}
 pane.querySelector('img').src=colorSrc(colors,Number($('#paletteLab').dataset.motif),$('[data-action=labArt][data-id=pack]').getAttribute('aria-pressed')==='true')
 readout.innerHTML=contrastReadout(colors)
}
function loadScheme(pane){
 const a=get(pane.querySelector('select').value)
 pane.querySelectorAll('.colorInputs label').forEach((label,i)=>{
  for(const input of label.querySelectorAll('input')){
   input.value=a.colors[i]
   input.removeAttribute('aria-invalid')
  }
 })
 updateScheme(pane)
}
function schemeInput(el){
 const pane=el.closest('.scheme')
 if(el.tagName==='SELECT')return loadScheme(pane)
 const field=el.closest('label').querySelector('[type=text]')
 if(el.type==='color')field.value=el.value.toUpperCase()
 const valid=/^#?[\da-f]{6}$/i.test(field.value)
 field.setAttribute('aria-invalid',!valid)
 if(valid&&el===field)el.closest('label').querySelector('[type=color]').value=field.value.replace(/^#?/,'#')
 updateScheme(pane)
}
