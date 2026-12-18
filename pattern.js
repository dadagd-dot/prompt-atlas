'use strict'
const patternRefs=[
 ['Adobe · 반복 타일과 오프셋','https://helpx.adobe.com/uk/illustrator/desktop/paint-and-fill/create-and-edit-patterns/edit-patterns.html'],
 ['Spoonflower · 반복 방식 비교','https://support.spoonflower.com/hc/en-us/articles/204444650-Repeat-Options'],
 ['건국대 공개강의 · 텍스타일 프린트 용어','https://contents.kocw.or.kr/contents4/document/lec/2012/KonKuk/YangNaHye/4-2.pdf#page=2']
]
const patternModes={art:'반복 보기',grid:'구조 보기',tile:'타일 한 장'}
function patternPrompt(a,motif=a.motif,size=100,colors=a.colors){
 return `${a.use}에 쓸 ${a.name}(${a.en}) 패턴을 만들어줘.
주 모티프는 ${patternMotifs[motif]}. ${a.make}
중심 간격을 유지하고 모티프의 기준 크기를 ${size}%로 설정해줘. 배경은 ${colors[0]}, 세부 형태에는 ${colors.slice(1).join(' ')}을 사용해줘.
${a.band?'위아래 여백을 포함한 정사각형 원본을 만들고 좌우 경계만 연결해줘.':'반복 타일의 가로세로 비율은 '+(a.no===8?'20:23':'1:1')+'. 양옆과 위아래에서 잘린 모양이 반대편에 정확히 연결되게 해줘.'}
인쇄용 무늬만 담은 평면 타일과 ${a.band?'가로 세 번':'가로세로 세 번씩'} 이어 붙인 미리보기를 분리해서 보여줘. 글자와 테두리, 제품 목업은 빼줘.`
}
const patternLibrary=patternRows.map(([g,name,en,tags,use,desc,make,check,peer,motif,pal],i)=>{
 const no=i+1,group=patternGroups[g],colors=patternPalettes[pal].split(' ').map(c=>'#'+c)
 const a={id:'PT'+no,no,group,name,en,use,site:use,desc,make,check,peer:'PT'+peer,motif:+motif,colors,band:no===16||no===17}
 a.tags=[tags,'모티프 패턴 배열 텍스타일 패브릭 패턴디자인 surface pattern seamless repeat',patternMotifs[motif],check].join(' ')
 a.mix=name+'('+en+')의 규칙을 적용해줘. '+make+' '+(a.band?'양옆으로만 이어지게 해줘.':'상하좌우 경계를 연결해줘.')
 a.prompt=patternPrompt(a)
 a.fix=`이 ${use} 무늬를 ${name} 관점에서 검토해줘. ‘${check}’를 점검 기준으로 삼고, 원본의 모티프와 배색은 유지하면서 위치와 간격, 회전각을 어떻게 바꿀지 구체적으로 제안해줘.`
 return a
})
atlas.items.push(...patternLibrary)
let patternGallery='art',patternPair
const patternIntro=()=>`<div><strong>${group||'패턴 배열 32편'}</strong><p>${group?'그림을 열어 모티프와 크기를 바꿔 보세요.':'같은 모양도 간격과 방향에 따라 다른 무늬가 됩니다. 구조 보기에서 점선은 반복 타일, 점은 모티프 중심입니다.'}</p></div>${button('guide','patterns','두 배열 비교','두 배열 비교 '+icon('arrow'))}`
const patternPicker=()=>`<select id="patternGallery" aria-label="패턴 도판 보기">${Object.entries(patternModes).map(([k,v])=>`<option value="${k}" ${patternGallery===k?'selected':''}>${v}</option>`).join('')}</select>`
const patternStudio=(()=>{
 let mode,motif,size,palette,custom=false
 function reset(a){
  mode=patternGallery;motif=a.motif;size=100;palette=a.colors;custom=false
 }
 const image=a=>patternArt.frame(a,mode,motif,size,palette)
 const prompt=a=>patternPrompt(a,motif,size,palette)
 const controls=()=>`<div class="ptTools">
 ${colorSwitch('patternView',Object.entries(patternModes),mode,'배열 보기')}
 <div class="ptAdjust"><label>모티프<select id="ptMotif">${patternMotifs.map((v,i)=>`<option value="${i}" ${i===motif?'selected':''}>${v}</option>`).join('')}</select></label>
 <label>크기<input id="ptSize" type="range" min="60" max="125" step="5" value="${size}"><output for="ptSize">${size}%</output></label></div></div>`
 function hint(a){
  const axis=a.band?'좌우 연결 전용':'상하좌우 연결'
  return mode==='grid'?'점선은 타일 경계, 점과 짧은 선은 중심과 방향을 표시합니다. '+axis+'.':mode==='tile'?axis+' · '+(a.no===8?'1440 × 1656':'1440 × 1440')+' px · 배열이 이미 적용된 타일입니다. 추가 이동 없이 이어 붙이세요.':a.use+' 적용 예시 · '+axis+' · 크기를 키우면 이웃한 모양이 겹칠 수 있습니다.'
 }
 function redraw(){
  const pair=$('#ptPair')
  $('.ptAdjust output').textContent=size+'%'
  if(pair){
   patternPair=[$('#ptA').value,$('#ptB').value].map(get)
   pair.innerHTML=patternPair.map(a=>`<div><button data-action="detail" data-id="${a.id}">${image(a)}<b>${a.name} ↗</b></button>
   <small>${hint(a)}</small><p>${a.desc}</p><p>${a.make}</p></div>`).join('')
   const same=patternPair[0]===patternPair[1]
   $('#ptStatus').textContent=same?'두 번째 배열을 다른 항목으로 바꿔 주세요.':'두 배열에 같은 모티프와 배색을 적용했습니다. 그림을 누르면 상세 설명이 열립니다.'
   $('[data-action=patternCopy]').disabled=same
  }else{
   $('#ptBoard').innerHTML=image(current)
   $('#ptHint').textContent=hint(current)
  }
 }
 function change(el){
  if(el.id==='ptMotif'||el.id==='ptSize'){
   motif=Number($('#ptMotif').value);size=Number($('#ptSize').value)
   if($('#prompt')){
    if(!custom)$('#prompt').value=prompt(current)
    else $('#ptRefresh').hidden=false
   }
  }
  redraw()
 }
 function detailView(a,heading){
  if(guideTab!=='patterns'||!patternPair?.includes(a))reset(a)
  custom=false
  const more=`<div class="mtNotes">
  <section><h4>배열 원리</h4><p>${a.desc}</p></section>
  <section><h4>만드는 순서</h4><p>${a.make}</p></section>
  <section><h4>반복할 때 확인할 점</h4><p>${a.check}</p></section>
  <section><h4>시안 배색</h4>${infoSwatches({colors:palette})}</section></div>`
  show(`<div class="drawingSheet info"><div class="tag">패턴 배열　/　${a.group}</div>
  <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
  <div class="drawingControls"><span>${a.use}</span><button data-action="patternCompare">두 배열 비교 ↗</button></div>
  <div class="mtStudy"><div>${controls()}<div id="ptBoard">${image(a)}</div><small id="ptHint">${hint(a)}</small>
  <div class="brandFiles"><button data-action="patternSave" data-id="svg">타일 SVG ↓</button><button data-action="patternSave" data-id="png">타일 PNG ↓</button><button data-action="patternSave" data-id="preview">반복 예시 PNG ↓</button><button data-action="patternColors">배색 복사</button></div></div>${more}</div>
  <div class="typeInfo brandInfo"><div>${notes([['결과 수정 프롬프트',a.fix]],true)}
  <div class="links">${links([patternRefs[a.no<=8?0:2],patternRefs[1]])}</div></div>
  <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="11">${esc(prompt(a))}</textarea>
  <button id="ptRefresh" data-action="patternRefresh" hidden>현재 설정으로 편집 내용 덮어쓰기</button>
  <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail PT')
  $('#prompt').oninput=()=>{custom=true}
 }
 function guide(start){
  const a=get(start)||patternPair?.[0]||patternLibrary.find(v=>v.group===group)||patternLibrary[0]
  const b=start?get(a.peer):patternPair?.[1]||get(a.no===1?'PT3':a.peer)
  if(!start&&!patternPair)reset(a)
  const pick=(x,k)=>`<select id="pt${k}" aria-label="비교 배열 ${k}">${patternLibrary.map(v=>`<option value="${v.id}" ${v===x?'selected':''}>${v.name}</option>`).join('')}</select>`
  return `<h3>패턴 배열 비교</h3><p id="ptStatus" aria-live="polite"></p><div class="ptLab">${controls()}<div class="ptPick">${pick(a,'A')}${pick(b,'B')}</div><div id="ptPair"></div><div class="brandFiles"><button data-action="patternCopy">비교 프롬프트 복사</button></div>
  <p>그리드는 반복 단위의 위치를, 스트라이프는 띠의 흐름을, 토스드는 모양을 흩어 놓는 방식을 설명합니다. 한 무늬에 여러 원리가 함께 쓰일 수 있습니다.</p><div class="links">${links(patternRefs)}</div></div>`
 }
 async function save(kind){
  const preview=kind==='preview',xml=patternArt.svg(current,preview?'art':'tile',motif,size,palette)
  const link=document.createElement('a')
  link.download=code(current.id)+'-'+(preview?'repeat':'tile')+'-'+(motif+1)+'-'+size+(kind==='svg'?'.svg':'.png')
  let blob=new Blob([xml],{type:'image/svg+xml;charset=utf-8'})
  if(kind!=='svg'){
   const c=document.createElement('canvas'),img=new Image()
   img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml)
   await img.decode();c.width=img.naturalWidth;c.height=img.naturalHeight
   c.getContext('2d').drawImage(img,0,0)
   blob=await new Promise(resolve=>c.toBlob(resolve))
  }
  link.href=URL.createObjectURL(blob);link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 }
 function handle(key,id,b){
  if(key==='patternView'){
   mode=id
   b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
   redraw()
  }
  if(key==='patternRefresh'){custom=false;$('#prompt').value=prompt(current);b.hidden=true}
  if(key==='patternSave')save(id).catch(()=>notify('이미지를 저장할 수 없습니다. 다시 시도해 주세요.'))
  if(key==='patternColors')copy(palette.join(' '),'배색을 복사했어요.')
  if(key==='patternCompare')openGuide('patterns',current.id)
  if(key==='patternCopy')copy(`같은 ${patternMotifs[motif]} 모티프를 기준 크기의 ${size}%로, 같은 팔레트 ${palette.join(' ')}로 사용해 두 무늬를 나란히 제작해줘.\n${patternPair.map(a=>a.name+' ('+a.en+') — '+a.make+' '+(a.band?'좌우 연결.':'상하좌우 연결.')).join('\n')}\n각 반복 단위와 연결한 결과를 함께 보여주고 간격과 방향이 달라진 곳을 짚어줘.`)
 }
 return {detail:detailView,guide,redraw,change,handle}
})()
