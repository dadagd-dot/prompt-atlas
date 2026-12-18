'use strict'
const japaneseModes={art:'완성',plain:'제목 숨기기',mono:'흑백'}
const japaneseLabels={era:'시대 배경',look:'디자인 특징',type:'타이포그래피',color:'배색과 HEX 코드',make:'제작 순서'}
const japaneseEras={
 '고전 문학과 중세 미학':'헤이안 문학과 서예, 노와 다도에서 감정과 간격을 읽습니다. 사례는 후대의 작품도 포함합니다. 모노노아와레처럼 옛 작품을 설명하는 말이 뒤에 정립되기도 했습니다.',
 '에도의 취향과 공예':'복식과 판화, 공예에서 소재가 빛과 무늬를 만드는 방식을 살펴보세요. 수리나 칠 기법의 시작을 에도 시대로 한정하지 않고 서로 어울리는 사례를 묶었습니다.',
 '개항기부터 쇼와 전기':'1850년대 말 개항 이후 처음 보는 도시 풍경을 담은 목판화와 백화점 포스터, 브랜드 문화지가 등장했습니다. 종이 위에서 새 물건을 소개하는 방법을 비교해 보세요.',
 '전후부터 1990년대 초':'가전과 조명, 국제 행사, 공연 포스터와 패션을 다룹니다. 선 하나가 종이의 살이 되기도 하고 옷의 주름이나 거리에서 읽히는 표식이 되기도 합니다.',
 '1990년대 이후의 시각 문화':'거리 패션과 휴대전화에서 전시와 브랜드로 시선을 옮깁니다. 오래된 시각 언어가 지금도 쓰이는 사례와 이 시기에 등장한 표현을 함께 살펴봅니다.'
}
const japaneseLibrary=japaneseRows.map(([name,en,subject,use,look,type,color,make,pal,org,related],i)=>{
 const id='JP'+(i+1),group=Object.keys(japaneseEras)[i>>3],colors=pal.split(' ').map(v=>'#'+v)
 const source=japaneseSources[i],notes={era:japaneseEras[group],look,type,color,make}
 const analysis=[group+' · '+name+' · '+en,subject+' / '+use+' 창작 예시',...Object.entries(notes).map(([k,v])=>japaneseLabels[k]+' — '+v),'시안용 팔레트 '+colors.join(' '),org+' · '+source].join('\n')
 const prompt=`제목은 ‘${subject}’. ${name}(${en})의 조형 원리를 오늘의 디자인으로 옮긴 ${use} 시안을 가로 5:4 비율로 만들어줘.
${make}
글자는 다음 기준으로 조판해줘. ${type}
${color} 권장 팔레트는 ${colors.join(' ')}.
제목의 철자는 그대로 유지해줘. 새 구도와 독자적인 도형으로 구성하고, 완성 시안 아래에 ${org}에서 얻은 조형 단서와 새로 설계한 글자 표현을 나누어 설명해줘.`
 const fix=`이 ${use}에서 ${group} · ${name}의 특징이 드러나는지 점검해줘. ${look} ${type} ${color} ${japaneseRows[+related-1][0]}와 혼동할 만한 요소를 짚고, 현재의 제목과 주제를 유지하면서 글자와 배색만 바꾸는 수정 프롬프트를 써줘.`
 const aliases=['모노노아와레 物の哀れ 덧없음','미야비 궁정','치라시가키 가나','에마키모노 두루마리','유현 유우겐 yūgen','여백 공간 간격','파묵 하츠보쿠','와비 사비 와비사비 미학','이키 에도 멋','림파 린파파','금분 옻칠','시보리 홀치기','우키요에 목판화 ukiyoe','히로시게 소나기','화조화 카초가','킨츠기 킨츠쿠로이 긴츠기 금수선','요코하마','개화','겐로쿠','타이쇼 로망 다이쇼 로만 대정낭만','신한가 신판화','민예운동 밍게이 야나기 소에쓰','모가 긴자','하나츠바키 시세이도','쇼와 복고','와시 아카리','도쿄 올림픽','언더그라운드','아와즈','나가이','미타테 다나카','플리츠 이세이 미야케','카와이 카와이이 귀여움','이모티콘 도코모','수퍼플랫 무라카미','무지 무인양품 MUJI 미니멀리즘','유니클로 UNIQLO','넨도','이치마츠 바둑판','망가 만화 만가'][i]
 return {id,no:i+1,name,en,subject,site:subject,group,colors,notes,analysis,prompt,fix,use,org,source,related:+related,desc:look,mix:`${group} · ${name}(${en})의 특징을 적용해줘. ${type} ${color}`,tags:'일본적인 감성 일본적 감성 일본미 일본 디자인 Japanese aesthetics '+aliases+' '+org+' '+subject+' '+colors.join(' ')}
})
atlas.items.push(...japaneseLibrary)
let japaneseGallery='art',japanesePair
const japaneseIntro=()=>`<div><strong>${group||'일본의 조형 언어'}</strong><p>${japaneseEras[group]||'와비사비에서 슈퍼플랫까지, 미학 용어와 디자인 기법 40편을 다섯 시기로 묶었습니다. 같은 제목을 넣고 글자와 배색을 비교해 보세요.'}</p></div>${button('guide','japanese','일본적 감성 비교','두 시안 비교 '+icon('arrow'))}`
const japanesePicker=()=>`<select id="japaneseGallery" aria-label="일본적 감성 도판 보기">${Object.entries(japaneseModes).map(([k,v])=>`<option value="${k}" ${k===japaneseGallery?'selected':''}>${v}</option>`).join('')}</select>`
const japaneseMode=k=>panel.querySelector(`[data-action="${k}"][aria-pressed=true]`).dataset.id
const japaneseView=()=>colorSwitch('japaneseView',Object.entries(japaneseModes),japaneseGallery,'도판 보기')
const japaneseField=example=>`<label class="japaneseField">${example?'제목 바꾸기':'공통 제목'}<input id="japaneseTitle" type="text" maxlength="16" autocomplete="off" placeholder="${example||'예) 春の光'}"></label>`
const japaneseHeading=()=>$('#japaneseTitle').value.trim().replace(/[\u0000-\u001F]/g,'')
function japaneseStudio(a){
 return `<div class="japaneseStudio">${japaneseView()}<div id="japaneseBoard">${japaneseArt.frame(a,japaneseGallery)}</div>
 ${japaneseField(a.subject)}
 <small>${a.use} · 도판과 팔레트는 현대적으로 해석한 창작 예시입니다. 서체는 기기에 따라 달라집니다. 제목을 바꾸면 제작 프롬프트에도 반영됩니다.</small>
 <div class="mtOptions"><button data-action="japaneseSave" data-id="svg">도판 SVG ↓</button><button data-action="japaneseSave" data-id="png">PNG 1600 × 1280 ↓</button></div>
 <a class="japaneseSource" href="${a.source}" target="_blank" rel="noopener noreferrer">실제 사례　${a.org} ↗</a>${[1,5,8,9].includes(a.no)?'<br><a class="japaneseSource" href="https://plato.stanford.edu/entries/japanese-aesthetics/" target="_blank" rel="noopener noreferrer">미학 용어 해설 · Stanford Encyclopedia of Philosophy ↗</a>':''}</div>`
}
const japanesePlayer=(()=>{
 let item,last
 function mount(a){
  item=a;last=a.subject
  $('#japaneseTitle').oninput=()=>{
   const title=japaneseHeading()||item.subject,field=$('#prompt')
   if(field)field.value=field.value.replace('‘'+last+'’',()=>'‘'+title+'’')
   last=title
   if(japaneseMode('japaneseView')==='plain')panel.querySelector('[data-action=japaneseView][data-id=art]').click()
   else redraw()
  }
 }
 function redraw(){$('#japaneseBoard').innerHTML=japaneseArt.frame(item,japaneseMode('japaneseView'),last)}
 async function save(kind){
  const mode=japaneseMode('japaneseView'),xml=japaneseArt.svg(item,mode,last)
  const link=document.createElement('a')
  link.download='JP'+String(item.no).padStart(3,'0')+'-'+mode+'.'+kind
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
function japaneseNote(a,k){
 return `<section><h4>${japaneseLabels[k]}</h4><p>${a.notes[k]}</p>${k==='color'?infoSwatches(a):''}</section>`
}
function japaneseDetail(a,heading){
 show(`<div class="drawingSheet info">
 <div class="tag">일본적 감성　/　${a.group}</div>
 <h3><span>${a.name} <em lang="ja">${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls"><span>일본의 조형 언어　·　${a.subject}</span><button data-action="japaneseCompare">두 시안 비교 ↗</button></div>
 <div class="mtStudy"><div>${japaneseStudio(a)}<div class="brandFiles"><button data-action="japaneseColors">팔레트 복사</button><button data-action="japaneseAnalysis">분석과 출처 복사</button></div></div>
 <div class="mtNotes">${Object.keys(japaneseLabels).map(k=>japaneseNote(a,k)).join('')}</div></div>
 <div class="typeInfo brandInfo"><div>${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="12">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail JP')
 japanesePlayer.mount(a)
}
function japaneseGuide(start){
 const era=japaneseLibrary.find(a=>a.group===group)
 const a=get(start)||era||japanesePair?.[0]||japaneseLibrary[7]
 const b=(!start&&!era&&japanesePair?.[1])||japaneseLibrary[a.related-1]
 const select=(x,i)=>`<select id="japanesePick${i}" aria-label="작품 ${i}">${japaneseLibrary.map(v=>`<option value="${v.id}" ${x===v?'selected':''}>${v.group}　${v.name}</option>`).join('')}</select>`
 return `<h3>일본적 감성 비교</h3><p>두 시안에 같은 제목을 넣고 배색과 글자의 차이를 비교해 보세요. 그림을 누르면 해당 감성의 제작 프롬프트가 열립니다.</p>
 <div class="edLab mtLab japaneseLab"><div>${select(a,1)}${select(b,2)}</div>${japaneseView()}${japaneseField()}
 <div id="japanesePair"></div>${colorSwitch('japaneseMode',Object.entries(japaneseLabels),'type','분석 기준')}
 <div id="japaneseNotes"></div><div class="brandFiles"><button data-action="japaneseCopy">비교 프롬프트 복사</button></div></div>`
}
function japaneseCompare(){
 japanesePair=[$('#japanesePick1').value,$('#japanesePick2').value].map(get)
 $('#japaneseTitle').oninput=()=>{
  if(japaneseMode('japaneseView')==='plain')panel.querySelector('[data-action=japaneseView][data-id=art]').click()
  else japaneseCompare()
 }
 $('#japanesePair').innerHTML=japanesePair.map(a=>`<button data-action="detail" data-id="${a.id}">${japaneseArt.frame(a,japaneseMode('japaneseView'),japaneseHeading()||a.subject)}${a.group} · ${a.name} ↗</button>`).join('')
 japaneseCompareNotes()
}
function japaneseCompareNotes(){
 $('#japaneseNotes').innerHTML=japanesePair.map(a=>`<div class="mtNotes">${japaneseNote(a,japaneseMode('japaneseMode'))}</div>`).join('')
}
function japaneseAction(key,id,b){
 if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
 if(key==='japaneseView')$('#japanesePair')?japaneseCompare():japanesePlayer.redraw()
 if(key==='japaneseSave')japanesePlayer.save(id)
 if(key==='japaneseCompare'){
  const heading=japaneseHeading()
  openGuide('japanese',current.id)
  if(heading){
   $('#japaneseTitle').value=heading
   japaneseCompare()
  }
 }
 if(key==='japaneseColors')copy(current.colors.join(' '),'팔레트를 복사했어요.')
 if(key==='japaneseAnalysis')copy(current.analysis)
 if(key==='japaneseMode')japaneseCompareNotes()
 if(key==='japaneseCopy')copy(`${japaneseHeading()?'공통 제목 ‘'+japaneseHeading()+'’을 사용해줘. ':''}두 시안에서 ${japaneseLabels[japaneseMode('japaneseMode')]} 항목을 비교해줘. ${japaneseModes[japaneseMode('japaneseView')]} 보기에서 확인할 수 있는 근거를 짚고, 두 개념을 함께 쓸 때 각 개념이 담당할 요소를 구분하고 하나의 제작 프롬프트로 합쳐줘.\n`+japanesePair.map(a=>a.analysis).join('\n\n'))
}
