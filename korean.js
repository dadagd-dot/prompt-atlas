'use strict'
const koreanModes={art:'완성',plain:'제목 숨기기',mono:'흑백'}
const koreanLabels={era:'시대 배경',look:'디자인 특징',type:'한글 타이포그래피',color:'배색과 HEX 코드',make:'제작 순서'}
const koreanEras={
 '선사부터 고려까지':'토기에 새긴 빗금, 금관에 매단 옥, 칠기에 박은 자개를 살펴보세요. 한글이 생기기 전의 유물에서 따온 선과 비례를 오늘의 한글에 적용했습니다.',
 '조선의 글과 그림':'한글 목판본과 도자기, 산수화와 풍속화에 남은 여백을 비교해 보세요. 붓이 지나간 곳과 비워 둔 곳이 어떻게 서로를 드러내는지 살핍니다.',
 '조선 후기와 근대':'생활 속 문양과 바느질에서 개화기 신문과 일제강점기 잡지로 시선을 옮깁니다. 문양이 들어간 자리와 활자가 차지한 자리를 비교해 보세요.',
 '해방 이후부터 1990년대':'기관 표장과 상품 광고에서 출발해 한글 실험과 국제 행사로 이어집니다. 가게 진열대나 경기장처럼 읽는 거리가 달라질 때 무엇을 남겼을까요?',
 '2000년대 이후':'한옥의 선을 옮긴 도시 서체부터 동네 간판에서 출발한 글꼴까지, 익숙한 모양을 새 매체에 맞게 고르는 과정을 살펴보세요.'
}
const koreanLibrary=koreanRows.map(([name,en,subject,use,look,type,color,make,pal,org,related],i)=>{
 const id='KR'+(i+1),group=Object.keys(koreanEras)[i>>3],colors=pal.split(' ').map(v=>'#'+v)
 const source=koreanSources[i],notes={era:koreanEras[group],look,type,color,make}
 const analysis=[group+' · '+name+' · '+en,subject+' / '+use+' 창작 예시',...Object.entries(notes).map(([k,v])=>koreanLabels[k]+' — '+v),'시안용 팔레트 '+colors.join(' '),org+' · '+source].join('\n')
 const prompt=`제목은 ‘${subject}’. ${name}(${en})의 조형 원리를 오늘의 한글 디자인으로 옮긴 ${use} 시안을 가로 5:4 비율로 만들어줘.
${make}
한글은 다음 기준으로 조판해줘. ${type}
${color} 권장 팔레트는 ${colors.join(' ')}.
제목의 철자는 그대로 유지해줘. 새 구도와 독자적인 도형으로 구성하고, 완성 시안 아래에 ${org}에서 얻은 조형 단서와 새로 설계한 한글 표현을 나누어 설명해줘.`
 const fix=`이 ${use}에서 ${group} · ${name}의 특징이 드러나는지 점검해줘. ${look} ${type} ${color} ${koreanRows[+related-1][0]}와 혼동할 만한 요소를 짚고, 현재의 한글 제목과 주제를 유지하면서 글자와 배색만 바꾸는 수정 프롬프트를 써줘.`
 const aliases=([ '신석기 토기','백제','신라','통일신라','고려 고려청자','고려 나전칠기','고려 불화','고려 직지' ][i]||'')+' '+['전통 한국미 고대','전통 한국미 조선시대','개항기 개화기 근대 일제강점기','근현대 현대 복고 레트로','현대 동시대 브랜딩'][i>>3]
 return {id,no:i+1,name,en,subject,site:group+' · '+subject,group,colors,notes,analysis,prompt,fix,use,org,source,related:+related,desc:look,mix:`${group} · ${name}(${en})의 특징을 적용해줘. ${type} ${color}`,tags:'한국적인 감성 한국적 감성 한국미 한국 디자인 한글 Korean aesthetics '+aliases+' '+org+' '+subject+' '+colors.join(' ')}
})
atlas.items.push(...koreanLibrary)
let koreanGallery='art',koreanPair
const koreanIntro=()=>`<div><strong>${group||'한국의 조형 언어'}</strong><p>${koreanEras[group]||'빗살무늬토기부터 오늘의 도시 서체까지 40편을 모았습니다. 세부 분류에서 시대를 고르고 같은 한글 제목을 두 시안에 넣어 보세요. 한글과 배색은 현대적 응용입니다.'}</p></div>${button('guide','korean','한국적 감성 비교','두 시안 비교 '+icon('arrow'))}`
const koreanPicker=()=>`<select id="koreanGallery" aria-label="한국적 감성 도판 보기">${Object.entries(koreanModes).map(([k,v])=>`<option value="${k}" ${k===koreanGallery?'selected':''}>${v}</option>`).join('')}</select>`
const koreanMode=k=>panel.querySelector(`[data-action="${k}"][aria-pressed=true]`).dataset.id
const koreanView=()=>colorSwitch('koreanView',Object.entries(koreanModes),koreanGallery,'도판 보기')
const koreanField=example=>`<label class="koreanField">${example?'제목 바꾸기':'공통 제목'}<input id="koreanTitle" type="text" maxlength="16" autocomplete="off" placeholder="${example||'예) 우리의 봄'}"></label>`
const koreanHeading=()=>$('#koreanTitle').value.trim().replace(/[\u0000-\u001F]/g,'')
function koreanStudio(a){
 return `<div class="koreanStudio">${koreanView()}<div id="koreanBoard">${koreanArt.frame(a,koreanGallery)}</div>
 ${koreanField(a.subject)}
 <small>${a.use} · 한글 조판과 배색은 오늘의 창작 예시입니다. 서체는 기기에 따라 달라집니다. 제목을 바꾸면 제작 프롬프트에도 반영됩니다.</small>
 <div class="mtOptions"><button data-action="koreanSave" data-id="svg">도판 SVG ↓</button><button data-action="koreanSave" data-id="png">PNG 1600 × 1280 ↓</button></div>
 <a class="koreanSource" href="${a.source}" target="_blank" rel="noopener noreferrer">실제 사례　${a.org} ↗</a></div>`
}
const koreanPlayer=(()=>{
 let item,last
 function mount(a){
  item=a;last=a.subject
  $('#koreanTitle').oninput=()=>{
   const title=koreanHeading()||item.subject,field=$('#prompt')
   if(field)field.value=field.value.replace('‘'+last+'’',()=>'‘'+title+'’')
   last=title
   if(koreanMode('koreanView')==='plain')panel.querySelector('[data-action=koreanView][data-id=art]').click()
   else redraw()
  }
 }
 function redraw(){$('#koreanBoard').innerHTML=koreanArt.frame(item,koreanMode('koreanView'),last)}
 async function save(kind){
  const mode=koreanMode('koreanView'),xml=koreanArt.svg(item,mode,last)
  const link=document.createElement('a')
  link.download='KR'+String(item.no).padStart(3,'0')+'-'+mode+'.'+kind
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
function koreanNote(a,k){
 return `<section><h4>${koreanLabels[k]}</h4><p>${a.notes[k]}</p>${k==='color'?infoSwatches(a):''}</section>`
}
function koreanDetail(a,heading){
 show(`<div class="drawingSheet info">
 <div class="tag">한국적 감성　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls"><span>한국의 조형 언어　·　${a.subject}</span><button data-action="koreanCompare">두 시안 비교 ↗</button></div>
 <div class="mtStudy"><div>${koreanStudio(a)}<div class="brandFiles"><button data-action="koreanColors">팔레트 복사</button><button data-action="koreanAnalysis">분석과 출처 복사</button></div></div>
 <div class="mtNotes">${Object.keys(koreanLabels).map(k=>koreanNote(a,k)).join('')}</div></div>
 <div class="typeInfo brandInfo"><div>${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="12">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail KR')
 koreanPlayer.mount(a)
}
function koreanGuide(start){
 const era=koreanLibrary.find(a=>a.group===group)
 const a=get(start)||era||koreanPair?.[0]||koreanLibrary[10]
 const b=(!start&&!era&&koreanPair?.[1])||koreanLibrary[a.related-1]
 const select=(x,i)=>`<select id="koreanPick${i}" aria-label="작품 ${i}">${koreanLibrary.map(v=>`<option value="${v.id}" ${x===v?'selected':''}>${v.group}　${v.name}</option>`).join('')}</select>`
 return `<h3>한국적 감성 비교</h3><p>두 시안에 같은 제목을 넣고 배색과 글자의 차이를 비교해 보세요. 그림을 누르면 해당 감성의 제작 프롬프트가 열립니다.</p>
 <div class="edLab mtLab koreanLab"><div>${select(a,1)}${select(b,2)}</div>${koreanView()}${koreanField()}
 <div id="koreanPair"></div>${colorSwitch('koreanMode',Object.entries(koreanLabels),'type','분석 기준')}
 <div id="koreanNotes"></div><div class="brandFiles"><button data-action="koreanCopy">비교 프롬프트 복사</button></div></div>`
}
function koreanCompare(){
 koreanPair=[$('#koreanPick1').value,$('#koreanPick2').value].map(get)
 $('#koreanTitle').oninput=()=>{
  if(koreanMode('koreanView')==='plain')panel.querySelector('[data-action=koreanView][data-id=art]').click()
  else koreanCompare()
 }
 $('#koreanPair').innerHTML=koreanPair.map(a=>`<button data-action="detail" data-id="${a.id}">${koreanArt.frame(a,koreanMode('koreanView'),koreanHeading()||a.subject)}${a.group} · ${a.name} ↗</button>`).join('')
 koreanCompareNotes()
}
function koreanCompareNotes(){
 $('#koreanNotes').innerHTML=koreanPair.map(a=>`<div class="mtNotes">${koreanNote(a,koreanMode('koreanMode'))}</div>`).join('')
}
function koreanAction(key,id,b){
 if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
 if(key==='koreanView')$('#koreanPair')?koreanCompare():koreanPlayer.redraw()
 if(key==='koreanSave')koreanPlayer.save(id)
 if(key==='koreanCompare'){
  const heading=koreanHeading()
  openGuide('korean',current.id)
  if(heading){
   $('#koreanTitle').value=heading
   koreanCompare()
  }
 }
 if(key==='koreanColors')copy(current.colors.join(' '),'팔레트를 복사했어요.')
 if(key==='koreanAnalysis')copy(current.analysis)
 if(key==='koreanMode')koreanCompareNotes()
 if(key==='koreanCopy')copy(`${koreanHeading()?'공통 제목 ‘'+koreanHeading()+'’을 사용해줘. ':''}두 시안에서 ${koreanLabels[koreanMode('koreanMode')]} 항목을 비교해줘. ${koreanModes[koreanMode('koreanView')]} 보기에서 확인할 수 있는 근거를 짚고, 두 개념을 함께 쓸 때 각 개념이 담당할 요소를 구분하고 하나의 제작 프롬프트로 합쳐줘.\n`+koreanPair.map(a=>a.analysis).join('\n\n'))
}
