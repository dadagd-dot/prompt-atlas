'use strict'
const analogModes={photo:'사진풍',art:'도해',plain:'도해 · 입자 끄기',mono:'도해 · 흑백'}
const analogLabels={meaning:'뜻과 맥락',look:'시각적 단서',diff:'비슷한 말과의 차이',make:'제작 과정',color:'컬러 배색'}
const analogGroups=['수집과 진열','종이와 인쇄','사진과 조합','시간과 표면']
const analogRelated=[2,1,2,1,6,5,27,6,1,11,10,13,14,13,12,31,18,17,20,19,22,21,24,23,26,25,29,29,28,31,30,18]
const analogLibrary=analogRows.map(([name,en,subject,meaning,look,diff,use,make,pal],i)=>{
 const id='AG'+(i+1),group=analogGroups[i>>3],colors=pal.split(' ').map(v=>'#'+v)
 const source=analogSources[i]
 const org=source.includes('bodleian')?'옥스퍼드 보들리언 도서관':source.includes('loc.gov')?'미국 의회도서관':source.includes('metmuseum')?'메트로폴리탄 미술관':source.includes('moma.org')?'뉴욕 현대미술관':source.includes('si.edu')?'스미스소니언':source.includes('getty.edu')?'게티':source.includes('bl.uk')?'영국도서관':'런던 내셔널 갤러리'
 const color=`기본 팔레트 ${colors.join(" · ")}`
 const notes={meaning,look,diff,make,color}
 const analysis=[name+' · '+en,subject+' / '+use,...Object.entries(notes).map(([k,v])=>analogLabels[k]+' — '+v),org+' · '+source].join('\n')
 const prompt=`‘${subject}’를 주제로 ${use} 디자인을 만들어줘. 핵심 키워드는 ${name}(${en})이야. ${meaning}
${look} ${make}
${color}. 소재의 특성과 물건이 쓰인 맥락이 드러나게 해줘. 모든 곳에 같은 빛바램이나 얼룩을 넣는 표현은 피하고, 글자가 있다면 작은 크기에서도 위계가 보이게 해줘. 5:4 콘셉트 시안과 소재의 특징이 잘 보이는 부분 확대를 함께 보여줘.`
 const fix=`이 디자인에서 ${name}(${en})의 단서가 무엇인지 분석해줘. ${diff} ${look} ${use}에 어울리도록 유지할 요소와 덜어낼 요소를 각각 두 가지씩 고르고 수정 프롬프트를 작성해줘.`
 const aliases=['이페메라 덧없는 인쇄물 종이 수집','분더캄머 분더카머 쿤스트카머 쿤스트캄머 Kunstkammer cabinet of curiosities 호기심의 방','하바리움 압화 식물표본','스크랩 북','오브제 트루베 objet trouvé','아쌍블라주 앗상블라주','메멘토 모리 memento mori','트롱프 뢰유 trompe loeil','벽보','광고지','엑스리브리스 장서인','우드컷','동판화 해칭','동판 부식','석판 인쇄 리토그래피','마블지 에브루','청사진 사이아노타입','카메라리스','은판사진 다게레오타이프','철판사진 틴타이프','입체사진','알부민 인화','꼴라주','포토 몽타주','녹청 패티나','반점','크라클레 크랙','팰림프세스트 양피지','펜티멘티','워터 마크','발무늬','프로따주 탁본']
 return {id,no:i+1,name,en,subject,site:subject,group,colors,notes,analysis,prompt,fix,use,org,source,desc:meaning,mix:`${name}(${en})의 감각을 적용해줘. ${look}`,tags:'아날로그 감성 analog vintage 빈티지 레트로 아카이브 '+aliases[i]+' '+subject+' '+make}
})
atlas.items.push(...analogLibrary)
let analogGallery='photo',analogPair
const analogIntro=()=>`<div><strong>물건이 남긴 말</strong><p>종이와 수집품, 사진과 표면에서 찾은 32가지 용어입니다. 사진풍 예시와 도해를 번갈아 보며 재료의 질감과 구조를 살펴보세요. 사진풍 이미지는 AI로 제작했습니다.</p></div>${button('guide','analog','아날로그 감성 비교','두 용어 비교 '+icon('arrow'))}`
const analogPicker=()=>`<select id="analogGallery" aria-label="아날로그 도판 보기">${Object.entries(analogModes).map(([k,v])=>`<option value="${k}" ${k===analogGallery?'selected':''}>${v}</option>`).join('')}</select>`
const analogMode=k=>panel.querySelector(`[data-action="${k}"][aria-pressed=true]`).dataset.id
const analogView=()=>colorSwitch('analogView',Object.entries(analogModes),analogGallery,'도판 보기')
function analogStudio(a){
 return `<div class="analogStudio">${analogView()}<div id="analogBoard">${analogArt.frame(a,analogGallery)}</div>
 <small>${a.subject}　/　${a.use}용 창작 예시 · 사진풍 이미지는 AI로 제작했습니다.</small>
 <div class="mtOptions" id="analogPhotoFile" ${analogGallery==='photo'?'':'hidden'}><a target="_blank" rel="noopener" href="${analogArt.photo(a)}">${location.protocol==='file:'?'사진풍 원본 열기 · 새 창에서 저장':'원본 크기'} ↗</a> ${location.protocol==='file:'?'':`<a download href="${analogArt.photo(a)}">사진풍 이미지 저장 · WebP ↓</a>`}</div>
 <div class="mtOptions" id="analogDiagramFiles" ${analogGallery==='photo'?'hidden':''}><button data-action="analogSave"  data-id="svg">도판 SVG ↓</button><button data-action="analogSave" data-id="png">PNG 1600 × 1280 ↓</button></div>
 <a class="analogSource" href="${a.source}" target="_blank" rel="noopener noreferrer">${a.org} · ${a.name} 참고 자료 ↗</a></div>`
}
const analogPlayer=(()=>{
 let item
 function mount(a){item=a}
 function redraw(){
  const mode=analogMode('analogView')
  $('#analogBoard').innerHTML=analogArt.frame(item,mode)
  $('#analogPhotoFile').hidden=mode!=='photo'
  $('#analogDiagramFiles').hidden=mode==='photo'
 }
 async function save(kind){
  const mode=analogMode('analogView'),xml=analogArt.svg(item,mode)
  const link=document.createElement('a')
  link.download='AG'+String(item.no).padStart(3,'0')+'-'+mode+'.'+kind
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
function analogNote(a,k){
 return `<section><h4>${analogLabels[k]}</h4><p>${a.notes[k]}</p>${k==='color'?infoSwatches(a):''}</section>`
}
function analogDetail(a,heading){
 show(`<div class="drawingSheet info">
 <div class="tag">아날로그 감성　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls"><span>물건이 남긴 말　·　${a.subject}</span><button data-action="analogCompare">두 용어 비교 ↗</button></div>
 <div class="mtStudy"><div>${analogStudio(a)}<div class="brandFiles"><button data-action="analogAnalysis">용어와 출처 복사</button></div></div>
 <div class="mtNotes">${Object.keys(analogLabels).map(k=>analogNote(a,k)).join('')}</div></div>
 <div class="typeInfo brandInfo"><div>${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="12">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail AG')
 analogPlayer.mount(a)
}
function analogGuide(start){
 const a=get(start)||analogPair?.[0]||analogLibrary[0],b=(!start&&analogPair?.[1])||analogLibrary[analogRelated[a.no-1]-1]
 const select=(x,i)=>`<select id="analogPick${i}" aria-label="작품 ${i}">${analogLibrary.map(v=>`<option value="${v.id}" ${x===v?'selected':''}>${code(v.id)}　${v.name}</option>`).join('')}</select>`
 return `<h3>아날로그 감성 비교</h3><p>사진풍 예시(AI 제작)와 도해로 시각적 단서를 비교하세요. 그림을 누르면 용어별 제작 프롬프트와 참고 자료가 열립니다.</p>
 <div class="edLab mtLab analogLab"><div>${select(a,1)}${select(b,2)}</div>${analogView()}
 <div id="analogPair"></div>${colorSwitch('analogMode',Object.entries(analogLabels),'meaning','분석 기준')}
 <div id="analogNotes"></div><div class="brandFiles"><button data-action="analogCopy">비교 프롬프트 복사</button></div></div>`
}
function analogCompare(){
 analogPair=[$('#analogPick1').value,$('#analogPick2').value].map(get)
 $('#analogPair').innerHTML=analogPair.map(a=>`<button data-action="detail" data-id="${a.id}">${analogArt.frame(a,analogMode('analogView'))}${a.subject} ↗</button>`).join('')
 analogCompareNotes()
}
function analogCompareNotes(){
 $('#analogNotes').innerHTML=analogPair.map(a=>`<div class="mtNotes">${analogNote(a,analogMode('analogMode'))}</div>`).join('')
}
function analogAction(key,id,b){
 if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
 if(key==='analogView')$('#analogPair')?analogCompare():analogPlayer.redraw()
 if(key==='analogSave')analogPlayer.save(id)
 if(key==='analogCompare')openGuide('analog',current.id)
 if(key==='analogAnalysis')copy(current.analysis)
 if(key==='analogMode')analogCompareNotes()
 if(key==='analogCopy')copy(`다음 두 아날로그 감성 용어에서 ${analogLabels[analogMode('analogMode')]}의 차이를 분석해줘. ${analogModes[analogMode('analogView')]} 보기에서 확인할 수 있는 근거를 짚고, 두 개념을 함께 쓸 때 각 개념이 담당할 요소를 구분하고 하나의 제작 프롬프트로 합쳐줘.\n`+analogPair.map(a=>a.analysis).join('\n\n'))
}
