'use strict'
const digitalModes={art:'완성',plain:'제목 숨기기',mono:'흑백'}
const digitalLabels={meaning:'뜻과 맥락',look:'시각적 특징',color:'컬러 배색',diff:'비슷한 감성과의 차이',make:'제작 과정'}
const digitalGroups=['인터넷과 대중문화','미래상과 공간','인터페이스','디지털 조형']
const digitalLibrary=digitalRows.map(([name,en,subject,use,meaning,look,color,diff,make,pal,org,related,aliases],i)=>{
 const id='DG'+(i+1),group=digitalGroups[i>>3],colors=pal.split(' ').map(v=>'#'+v)
 const source=digitalSources[i],notes={meaning,look,color,diff,make}
 const analysis=[name+' · '+en,subject+' / '+use,...Object.entries(notes).map(([k,v])=>digitalLabels[k]+' — '+v),colors.join(' '),org+' · '+source].join('\n')
 const prompt=`제목은 ‘${subject}’. ${name} 감성이 드러나는 ${use} 시안을 5:4 가로 화면으로 만들어줘. 핵심 키워드는 ${en}이야.
${look}
${color} 기본 팔레트는 ${colors.join(' ')}.
${make}
이름을 가려도 특징이 보이는 구성을 원해. 제목은 지정한 표기를 유지하고, 보조 문구는 매체에 필요한 정보로 제한해줘. 완성 시안과 함께 작은 썸네일, 흑백에서의 정보 위계도 보여줘.`
 const fix=`이 ${use} 시안에서 ${name}(${en})의 특징을 찾아줘. ${diff} ${look} ${color} 색을 뺐을 때도 남는 특징을 짚고, ${digitalRows[+related-1][0]}와 혼동되는 부분이 있다면 구도·타이포그래피·배색을 각각 어떻게 바꿀지 수정 프롬프트로 정리해줘.`
 return {id,no:i+1,name,en,subject,site:subject,group,colors,notes,analysis,prompt,fix,use,org,source,related:+related,desc:meaning,mix:`${name}(${en})의 감각을 적용해줘. ${look} ${color}`,tags:'디지털 감성 digital aesthetic '+aliases+' '+subject+' '+make+' '+colors.join(' ')}
})
atlas.items.push(...digitalLibrary)
let digitalGallery='art',digitalPair
const digitalIntro=()=>`<div><strong>화면의 기억</strong><p>음반 커버부터 인터페이스까지, 32가지 디지털 감성을 모았습니다. 같은 제목을 두 시안에 넣어 구도와 배색을 비교해 보세요.</p></div>${button('guide','digital','디지털 감성 비교','두 감성 비교 '+icon('arrow'))}`
const digitalPicker=()=>`<select id="digitalGallery" aria-label="디지털 감성 도판 보기">${Object.entries(digitalModes).map(([k,v])=>`<option value="${k}" ${k===digitalGallery?'selected':''}>${v}</option>`).join('')}</select>`
const digitalMode=k=>panel.querySelector(`[data-action="${k}"][aria-pressed=true]`).dataset.id
const digitalView=()=>colorSwitch('digitalView',Object.entries(digitalModes),digitalGallery,'도판 보기')
const digitalField=example=>`<label class="digitalField">${example?'제목 바꾸기':'공통 제목'}<input id="digitalTitle" type="text" maxlength="16" autocomplete="off" placeholder="${example||'예) AFTER HOURS'}"></label>`
const digitalHeading=()=>$('#digitalTitle').value.trim().replace(/[\u0000-\u001F]/g,'')
function digitalStudio(a){
 return `<div class="digitalStudio">${digitalView()}<div id="digitalBoard">${digitalArt.frame(a,digitalGallery)}</div>
 ${digitalField(a.subject)}
 <small>${a.use} · 도감용 창작 예시입니다. 입력한 제목은 시안과 제작 프롬프트에 반영됩니다. 비우면 기본 제목으로 돌아갑니다.</small>
 <div class="mtOptions"><button data-action="digitalSave" data-id="svg">도판 SVG ↓</button><button data-action="digitalSave" data-id="png">PNG 1600 × 1280 ↓</button></div>
 <a class="digitalSource" href="${a.source}" target="_blank" rel="noopener noreferrer">${a.org} ↗</a></div>`
}
const digitalPlayer=(()=>{
 let item,last
 function mount(a){
  item=a;last=a.subject
  $('#digitalTitle').oninput=()=>{
   const title=digitalHeading()||item.subject,field=$('#prompt')
   if(field)field.value=field.value.replace('‘'+last+'’',()=>'‘'+title+'’')
   last=title
   if(digitalMode('digitalView')==='plain')panel.querySelector('[data-action=digitalView][data-id=art]').click()
   else redraw()
  }
 }
 function redraw(){$('#digitalBoard').innerHTML=digitalArt.frame(item,digitalMode('digitalView'),last)}
 async function save(kind){
  const mode=digitalMode('digitalView'),xml=digitalArt.svg(item,mode,last)
  const link=document.createElement('a')
  link.download='DG'+String(item.no).padStart(3,'0')+'-'+mode+'.'+kind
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
function digitalNote(a,k){
 return `<section><h4>${digitalLabels[k]}</h4><p>${a.notes[k]}</p>${k==='color'?infoSwatches(a):''}</section>`
}
function digitalDetail(a,heading){
 show(`<div class="drawingSheet info">
 <div class="tag">디지털 감성　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls"><span>화면의 기억　·　${a.subject}</span><button data-action="digitalCompare">두 감성 비교 ↗</button></div>
 <div class="mtStudy"><div>${digitalStudio(a)}<div class="brandFiles"><button data-action="digitalColors">팔레트 복사</button><button data-action="digitalAnalysis">분석과 출처 복사</button></div></div>
 <div class="mtNotes">${Object.keys(digitalLabels).map(k=>digitalNote(a,k)).join('')}</div></div>
 <div class="typeInfo brandInfo"><div>${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="12">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail DG')
 digitalPlayer.mount(a)
}
function digitalGuide(start){
 const a=get(start)||digitalPair?.[0]||digitalLibrary[1],b=(!start&&digitalPair?.[1])||digitalLibrary[a.related-1]
 const select=(x,i)=>`<select id="digitalPick${i}" aria-label="작품 ${i}">${digitalLibrary.map(v=>`<option value="${v.id}" ${x===v?'selected':''}>${code(v.id)}　${v.name}</option>`).join('')}</select>`
 return `<h3>디지털 감성 비교</h3><p>두 시안에 같은 제목을 넣고 배색과 글자의 차이를 비교해 보세요. 그림을 누르면 해당 감성의 제작 프롬프트가 열립니다.</p>
 <div class="edLab mtLab digitalLab"><div>${select(a,1)}${select(b,2)}</div>${digitalView()}${digitalField()}
 <div id="digitalPair"></div>${colorSwitch('digitalMode',Object.entries(digitalLabels),'meaning','분석 기준')}
 <div id="digitalNotes"></div><div class="brandFiles"><button data-action="digitalCopy">비교 프롬프트 복사</button></div></div>`
}
function digitalCompare(){
 digitalPair=[$('#digitalPick1').value,$('#digitalPick2').value].map(get)
 $('#digitalTitle').oninput=()=>{
  if(digitalMode('digitalView')==='plain')panel.querySelector('[data-action=digitalView][data-id=art]').click()
  else digitalCompare()
 }
 $('#digitalPair').innerHTML=digitalPair.map(a=>`<button data-action="detail" data-id="${a.id}">${digitalArt.frame(a,digitalMode('digitalView'),digitalHeading()||a.subject)}${a.name} ↗</button>`).join('')
 digitalCompareNotes()
}
function digitalCompareNotes(){
 $('#digitalNotes').innerHTML=digitalPair.map(a=>`<div class="mtNotes">${digitalNote(a,digitalMode('digitalMode'))}</div>`).join('')
}
function digitalAction(key,id,b){
 if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
 if(key==='digitalView')$('#digitalPair')?digitalCompare():digitalPlayer.redraw()
 if(key==='digitalSave')digitalPlayer.save(id)
 if(key==='digitalCompare'){
  const heading=digitalHeading()
  openGuide('digital',current.id)
  if(heading){
   $('#digitalTitle').value=heading
   digitalCompare()
  }
 }
 if(key==='digitalColors')copy(current.colors.join(' '),'팔레트를 복사했어요.')
 if(key==='digitalAnalysis')copy(current.analysis)
 if(key==='digitalMode')digitalCompareNotes()
 if(key==='digitalCopy')copy(`${digitalHeading()?'공통 제목 ‘'+digitalHeading()+'’을 사용해줘. ':''}두 시안에서 ${digitalLabels[digitalMode('digitalMode')]} 항목을 비교해줘. ${digitalModes[digitalMode('digitalView')]} 보기에서 확인할 수 있는 근거를 짚고, 두 개념을 함께 쓸 때 각 개념이 담당할 요소를 구분하고 하나의 제작 프롬프트로 합쳐줘.\n`+digitalPair.map(a=>a.analysis).join('\n\n'))
}
