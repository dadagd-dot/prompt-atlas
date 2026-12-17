'use strict'
const layoutModes={pair:'나란히',design:'완성 시안',overlay:'겹쳐 보기',grid:'구조만'}
let galleryGrid=false
function layoutGallery(){
 return `<div><strong>완성 시안과 그리드</strong><p>파란색은 영역, 빨간색은 기준선과 축입니다. 도판을 열어 완성 시안과 구조를 비교하세요.</p></div><div class="layoutTools"><button data-action="galleryGrid" aria-pressed="${galleryGrid}">${galleryGrid?'안내선 끄기':'안내선 켜기'}</button>${button('guide','layout','그리드 실험','그리드 실험 '+icon('arrow'))}</div>`
}
function layoutPreview(a,mode){
 const panels=mode==='pair'?['design','plan']:[mode]
 return panels.map(k=>{
  const name=k==='plan'?'구조 분석':layoutModes[k]
  return `<figure><figcaption>${name}</figcaption><button class="drawingZoom" data-action="diagramZoom" data-id="${k}" aria-label="${a.name} ${name} 확대">${layoutSvg(a,k)}${icon('zoom')}</button></figure>`
 }).join('')
}
function layoutDetail(a,heading){
 const controls=colorSwitch('layoutMode',Object.entries(layoutModes),'pair','그리드 표시 방식')
 show(`<div class="drawingSheet info">
 <div class="tag">레이아웃·그리드　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls">${controls}<button data-action="gridFile" data-id="${a.id}">그리드 SVG 저장 ↓</button></div>
 <div class="drawingPreview">${layoutPreview(a,'pair')}</div>
 <div class="drawingKey"><b>영역·열</b><b>기준선·축</b><span>960 × 600 px</span></div>
 <div class="typeInfo">
 <div><h4>${a.use}</h4><p>${a.desc}</p>
 <dl><dt>구조 수치 <small>px</small></dt><dd>${a.spec}</dd><dt>도판 읽기</dt><dd>${a.how}</dd></dl></div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="7">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div>
 ${notes([['결과 수정 프롬프트',a.fix]],true)}
 <div class="links"><button data-action="guide" data-id="layout">그리드 실험 ↗</button><button data-action="mix">프롬프트 조합 열기 ↗</button></div>
 </div>`,heading,'detail D')
}
function saveGuides(svg,name){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}))
 a.download='Prompt-Atlas-'+name+'-grid.svg'
 document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),15000)
}
function layoutAction(key,id,b){
 if(key==='galleryGrid'){
  galleryGrid=!galleryGrid
  b.textContent=galleryGrid?'안내선 끄기':'안내선 켜기'
  b.setAttribute('aria-pressed',galleryGrid)
  document.querySelectorAll('.card.D .art').forEach(el=>el.innerHTML=layoutSvg(get(el.dataset.id),galleryGrid?'overlay':'design'))
 }else if(key==='diagramZoom'){
  zoom.innerHTML=button('shrink','','확대 닫기',icon('close'),'icon')+layoutSvg(current,id)
  zoom.showModal()
 }else if(key==='gridFile'){
  saveGuides(layoutSvg(current,'grid'),code(id))
 }else if(key==='layoutMode'){
  b.closest('.colorSwitch').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
  $('.drawingPreview').innerHTML=layoutPreview(current,id)
 }else if(key==='resetTracks')openGuide('layout')
 else if(key==='copyTracks')copy(renderTracks().prompt)
 else if(key==='saveTracks')saveGuides(renderTracks().svg,'custom')
}
function layoutGuide(){
 const ranges=[['열 수',1,12,6,1],['행 수',1,8,3,1],['바깥 여백',0,120,48,4],['칸 사이 간격',0,40,12,2]]
 return `<h3>그리드 실험</h3><p>960 × 600px 판면을 균등하게 나눕니다. 행과 열을 바꿔 한 칸의 크기를 확인하고, 안내선만 담은 SVG를 편집 도구에 가져가세요.</p>
 <div id="trackLab"><div id="trackView"></div>
 <div class="trackSettings">${ranges.map(([name,min,max,value,step])=>`<label>${name}<output></output><input type="range" min="${min}" max="${max}" value="${value}" step="${step}" aria-label="${name}"></label>`).join('')}</div>
 <p aria-live="polite" id="trackStats"></p>
 <div class="actions">${button('copyTracks','','그리드 지시문 복사',icon('copy')+'지시문 복사','solid')}${button('saveTracks','','그리드 SVG 저장','SVG 저장 ↓','full')}${button('resetTracks','','그리드 초기화','초기화')}</div></div>
 <h3>구조를 읽는 순서</h3>${notes([
 ['판면과 여백','내용이 놓일 영역의 바깥 경계를 먼저 봅니다. 펼침면은 제본 방향을, 화면은 탐색 메뉴와 본문의 경계를 살펴보세요. 도판 수치는 이 시안에 맞춘 예시입니다.'],
 ['열, 행, 모듈','전체 폭에서 좌우 여백과 열 사이 간격의 합을 빼고 열 수로 나누면 한 열의 폭이 됩니다. 가로로 여러 칸을 묶을 때는 그 사이 간격도 포함합니다.'],
 ['정렬선과 예외','겹쳐 보기에서 빨간 선이 글자 기준선과 이미지 경계에 맞는지 확인하세요. 구조만 보기에서는 영역의 크기와 비례를 비교할 수 있습니다. 곡선이나 사선 구성은 축이 주된 안내선입니다.'],
 ['제작에 활용하기','시안은 기존 도감의 AI 생성 사진과 일러스트를 사용해 새로 구성한 디자인 예시입니다. 그리드 SVG에는 사진과 글자가 포함되지 않습니다. 저장한 파일을 작업물 위에 올리고, 정확한 치수는 최종 편집 단계에서 맞추세요.']
 ])}<div class="links">${links(layoutRefs)}</div>`
}
function renderTracks(){
 const [n,r,m,g]=Array.from(panel.querySelectorAll('#trackLab input'),(el,i)=>{
  el.previousElementSibling.value=el.value+(i>=2?'px':'')
  return Number(el.value)
 })
 const xs=layoutTracks(m,m,960-2*m,600-2*m,n,g)
 const ys=layoutTracks(m,m,960-2*m,600-2*m,r,g,false)
 const cells=xs.flatMap(([x,,w])=>ys.map(([,y,,h])=>[x,y,w,h]))
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="960" height="600" viewBox="0 0 960 600" aria-label="${n}열 ${r}행 그리드">${layoutGuides(cells,'')}</svg>`
 $('#trackView').innerHTML=svg
 const size=cells[0].slice(2).map(x=>+x.toFixed(2)).join(' × ')
 $('#trackStats').textContent=`${n}열 × ${r}행　/　${cells.length}칸　/　한 칸 ${size}px`
 return {svg,prompt:`960×600px 판면의 사방에 ${m}px 여백을 두고 ${n}열 ${r}행의 균등한 그리드를 만들어줘. 칸 사이 가로·세로 간격은 ${g}px, 한 칸의 크기는 약 ${size}px로 해줘. 이미지와 글의 양끝을 열에 맞추고 여러 칸을 합칠 때는 그 사이 간격도 포함해줘. 완성본에서는 안내선을 숨겨줘.`}
}
