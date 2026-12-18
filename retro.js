'use strict'
const retroModes={art:'완성',plain:'제목 숨기기',mono:'흑백'}
const retroLabels={era:'시대 배경',look:'디자인 특징',type:'타이포그래피',color:'배색과 HEX 코드',make:'제작 순서'}
const retroEras={
 '1950년대':'가정에는 라디오와 무늬 직물, 거리에는 여행 광고와 대형 간판이 들어섰습니다. 멀리서 읽는 간판과 손에 드는 음반의 글자 크기를 비교해 보세요.',
 '1960년대':'만화의 인쇄 망점과 휘어지는 색 띠가 주목받던 시기, 국제 경기의 표장은 정밀한 반복선과 기호를 썼습니다. 같은 반복이 착시와 질서를 어떻게 만드는지 살펴보세요.',
 '1970년대':'공공 표지와 기업 로고는 선의 규칙을 다듬고, 펑크 음반은 오려 붙인 글자로 그 규칙을 깼습니다. 한국의 문화지에서는 한글 가로짜기의 간격을 새로 설계했습니다.',
 '1980년대':'가구의 화려한 무늬, 에어브러시 광택, 매킨토시의 작은 픽셀이 공존했습니다. 표면의 해상도와 재료에 따라 글자의 윤곽이 어떻게 달라지는지 비교해 보세요.',
 '1990년대':'독립 음악지의 닳은 인쇄 질감과 초기 웹의 작은 타일이 서로 다른 화면을 만들었습니다. 겹치고 잘라낸 활자에서 무엇이 먼저 읽히는지 확인해 보세요.'
}
const retroLibrary=retroRows.map(([name,en,subject,use,look,type,color,make,pal,org,related],i)=>{
 const id='VR'+(i+1),group=Object.keys(retroEras)[i>>3],colors=pal.split(' ').map(v=>'#'+v)
 const source=retroSources[i],notes={era:retroEras[group],look,type,color,make}
 const analysis=[group+' · '+name+' · '+en,subject+' / '+use+' 창작 예시',...Object.entries(notes).map(([k,v])=>retroLabels[k]+' — '+v),'시안용 팔레트 '+colors.join(' '),org+' · '+source].join('\n')
 const prompt=`제목은 ‘${subject}’. ${group} ${name}(${en})의 특징을 살린 ${use} 시안을 가로 5:4 비율로 만들어줘.
${make}
타이포그래피는 다음 기준을 적용해줘. ${type}
${color} 권장 팔레트는 ${colors.join(' ')}.
제목의 철자는 그대로 유지해줘. 새 구도와 독자적인 도형으로 구성하고, 완성 시안 아래에 ${group}의 특징이 잘 보이는 부분 두 곳을 설명해줘.`
 const fix=`이 ${use}에서 ${group} ${name}의 특징이 드러나는지 점검해줘. ${look} ${type} ${color} ${retroRows[+related-1][0]}와 혼동할 만한 요소를 짚고, 원래 제목과 주제를 유지하면서 글자와 배색만 바꾸는 수정 프롬프트를 써줘.`
 const aliases=group.slice(0,4)+'s '+group.slice(2)+' '+group.slice(2,4)+'s '+(i%8===7?'한국 한글 국내 ':'')
 return {id,no:i+1,name,en,subject,site:group+' · '+subject,group,colors,notes,analysis,prompt,fix,use,org,source,related:+related,desc:look,mix:`${group} ${name}(${en})의 특징을 적용해줘. ${type} ${color}`,tags:'빈티지 레트로 vintage retro '+aliases+org+' '+subject+' '+colors.join(' ')}
})
atlas.items.push(...retroLibrary)
let retroGallery='art',retroPair
const retroIntro=()=>`<div><strong>${group||'빈티지와 레트로'}</strong><p>${retroEras[group]||'빈티지는 그 시대에 만들어진 원작을, 레트로는 그 감각을 오늘 다시 해석한 디자인을 가리킵니다. 세부 분류에서 연대를 고르고, 40개 시안에서 원작 자료와 제작법을 확인하세요.'}</p></div>${button('guide','retro','빈티지·레트로 감성 비교','두 시안 비교 '+icon('arrow'))}`
const retroPicker=()=>`<select id="retroGallery" aria-label="빈티지·레트로 감성 도판 보기">${Object.entries(retroModes).map(([k,v])=>`<option value="${k}" ${k===retroGallery?'selected':''}>${v}</option>`).join('')}</select>`
const retroMode=k=>panel.querySelector(`[data-action="${k}"][aria-pressed=true]`).dataset.id
const retroView=()=>colorSwitch('retroView',Object.entries(retroModes),retroGallery,'도판 보기')
const retroField=example=>`<label class="retroField">${example?'제목 바꾸기':'공통 제목'}<input id="retroTitle" type="text" maxlength="16" autocomplete="off" placeholder="${example||'예) AFTER HOURS'}"></label>`
const retroHeading=()=>$('#retroTitle').value.trim().replace(/[\u0000-\u001F]/g,'')
function retroStudio(a){
 return `<div class="retroStudio">${retroView()}<div id="retroBoard">${retroArt.frame(a,retroGallery)}</div>
 ${retroField(a.subject)}
 <small>${a.use} · 도판과 배색은 원작의 특징을 응용한 창작 예시입니다. 제목을 바꾸면 제작 프롬프트에도 반영됩니다.</small>
 <div class="mtOptions"><button data-action="retroSave" data-id="svg">도판 SVG ↓</button><button data-action="retroSave" data-id="png">PNG 1600 × 1280 ↓</button></div>
 <a class="retroSource" href="${a.source}" target="_blank" rel="noopener noreferrer">실제 사례　${a.org} ↗</a></div>`
}
const retroPlayer=(()=>{
 let item,last
 function mount(a){
  item=a;last=a.subject
  $('#retroTitle').oninput=()=>{
   const title=retroHeading()||item.subject,field=$('#prompt')
   if(field)field.value=field.value.replace('‘'+last+'’',()=>'‘'+title+'’')
   last=title
   if(retroMode('retroView')==='plain')panel.querySelector('[data-action=retroView][data-id=art]').click()
   else redraw()
  }
 }
 function redraw(){$('#retroBoard').innerHTML=retroArt.frame(item,retroMode('retroView'),last)}
 async function save(kind){
  const mode=retroMode('retroView'),xml=retroArt.svg(item,mode,last)
  const link=document.createElement('a')
  link.download='VR'+String(item.no).padStart(3,'0')+'-'+mode+'.'+kind
  let blob=new Blob([xml],{type:'image/svg+xml;charset=utf-8'})
  if(kind==='png'){
   const c=document.createElement('canvas'),img=new Image()
   c.width=1600;c.height=1280
   img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml)
   await img.decode();c.getContext('2d').drawImage(img,0,0)
   blob=await new Promise(resolve=>c.toBlob(resolve))
  }
  link.href=URL.createObjectURL(blob);link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 }
 return {mount,redraw,save}
})()
function retroNote(a,k){
 return `<section><h4>${retroLabels[k]}</h4><p>${a.notes[k]}</p>${k==='color'?infoSwatches(a):''}</section>`
}
function retroDetail(a,heading){
 show(`<div class="drawingSheet info">
 <div class="tag">빈티지·레트로 감성　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls"><span>시간의 인쇄물　·　${a.subject}</span><button data-action="retroCompare">두 시안 비교 ↗</button></div>
 <div class="mtStudy"><div>${retroStudio(a)}<div class="brandFiles"><button data-action="retroColors">팔레트 복사</button><button data-action="retroAnalysis">분석과 출처 복사</button></div></div>
 <div class="mtNotes">${Object.keys(retroLabels).map(k=>retroNote(a,k)).join('')}</div></div>
 <div class="typeInfo brandInfo"><div>${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="12">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail VR')
 retroPlayer.mount(a)
}
function retroGuide(start){
 const era=retroLibrary.find(a=>a.group===group)
 const a=get(start)||era||retroPair?.[0]||retroLibrary[1]
 const b=(!start&&!era&&retroPair?.[1])||retroLibrary[a.related-1]
 const select=(x,i)=>`<select id="retroPick${i}" aria-label="작품 ${i}">${retroLibrary.map(v=>`<option value="${v.id}" ${x===v?'selected':''}>${v.group}　${v.name}</option>`).join('')}</select>`
 return `<h3>빈티지·레트로 감성 비교</h3><p>두 시안에 같은 제목을 넣고 배색과 글자의 차이를 비교해 보세요. 그림을 누르면 해당 감성의 제작 프롬프트가 열립니다.</p>
 <div class="edLab mtLab retroLab"><div>${select(a,1)}${select(b,2)}</div>${retroView()}${retroField()}
 <div id="retroPair"></div>${colorSwitch('retroMode',Object.entries(retroLabels),'type','분석 기준')}
 <div id="retroNotes"></div><div class="brandFiles"><button data-action="retroCopy">비교 프롬프트 복사</button></div></div>`
}
function retroCompare(){
 retroPair=[$('#retroPick1').value,$('#retroPick2').value].map(get)
 $('#retroTitle').oninput=()=>{
  if(retroMode('retroView')==='plain')panel.querySelector('[data-action=retroView][data-id=art]').click()
  else retroCompare()
 }
 $('#retroPair').innerHTML=retroPair.map(a=>`<button data-action="detail" data-id="${a.id}">${retroArt.frame(a,retroMode('retroView'),retroHeading()||a.subject)}${a.group} · ${a.name} ↗</button>`).join('')
 retroCompareNotes()
}
function retroCompareNotes(){
 $('#retroNotes').innerHTML=retroPair.map(a=>`<div class="mtNotes">${retroNote(a,retroMode('retroMode'))}</div>`).join('')
}
function retroAction(key,id,b){
 if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
 if(key==='retroView')$('#retroPair')?retroCompare():retroPlayer.redraw()
 if(key==='retroSave')retroPlayer.save(id)
 if(key==='retroCompare'){
  const heading=retroHeading()
  openGuide('retro',current.id)
  if(heading){
   $('#retroTitle').value=heading
   retroCompare()
  }
 }
 if(key==='retroColors')copy(current.colors.join(' '),'팔레트를 복사했어요.')
 if(key==='retroAnalysis')copy(current.analysis)
 if(key==='retroMode')retroCompareNotes()
 if(key==='retroCopy')copy(`${retroHeading()?'공통 제목 ‘'+retroHeading()+'’을 사용해줘. ':''}두 시안에서 ${retroLabels[retroMode('retroMode')]} 항목을 비교해줘. ${retroModes[retroMode('retroView')]} 보기에서 확인할 수 있는 근거를 짚고, 두 개념을 함께 쓸 때 각 개념이 담당할 요소를 구분하고 하나의 제작 프롬프트로 합쳐줘.\n`+retroPair.map(a=>a.analysis).join('\n\n'))
}
