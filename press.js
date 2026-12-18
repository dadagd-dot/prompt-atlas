'use strict'
const pressModes={surface:'표면 확대',use:'적용 예시',both:'함께 보기'}
const pressKinds={design:'제품 시안',sample:'제작 의뢰서',fix:'원고 점검'}
function pressPrompt(a,kind='design',subject=''){
 const use=subject||a.use
 const heading=`‘${use}’에 ${a.name} (${a.en}) 기법을 적용`
 if(kind==='sample')return `${heading}하려고 해. 인쇄소에 보낼 제작 의뢰서 초안을 써줘.
의도 — ${a.desc}
원고 준비 — ${a.prep}
제작 방식 — ${a.process}
검수 기준 — ${a.check}
위 예시를 ‘${use}’의 구조와 용도에 맞게 바꿔줘. 완성 크기, 수량, 소재, 인쇄 면수, 색 수, 납기 중 모르는 값은 빈칸으로 남겨줘. 업체에 확인할 파일 형식, 판 분리 여부, 최소 재현 크기, 허용 오차, 실물 교정과 비용을 질문 목록으로 정리해줘.`
 if(kind==='fix')return `${heading}할 예정이야. 첨부한 원고를 인쇄 전에 점검해줘.
${a.desc}
${a.prep} ${a.process}
검수할 때는 다음 사항을 특히 봐줘. ${a.check}
원고에서 확인 가능한 문제는 위치, 예상 결과, 수정 순서로 정리해줘. 화면으로 확인할 수 없는 항목은 원본 파일에서 볼 것과 실물 견본으로 판단할 것으로 나눠줘. 인쇄소 규격이나 파일이 없으면 필요한 자료부터 물어봐 줘.`
 return `${heading}한 사실적인 제품 사진 시안을 만들어줘.
${a.desc}
${subject&&subject!==a.use?'기준 예시인 '+a.use+'의 원리를 새 대상의 재질과 형태에 맞게 바꿔줘. ':''}${a.make}
완성품의 전체 형태와 가공 부위를 확대한 장면을 나란히 보여줘. ${a.light}
색감은 ${a.colors.join(' ')}를 화면 참고용으로만 써줘. ${a.no===20?'번호 외에는':'별도 설명이나'} 글자와 상표를 넣지 말고 실제로 인쇄할 수 있는 구조로 표현해줘.`
}
const pressLibrary=pressRows.map(([name,en,tags,use,desc,make,prep,process,check,org,look,peer],i)=>{
 const no=i+1,num='PF'+String(no).padStart(3,'0'),family=Math.floor(i/6)
 const a={id:'PF'+no,no,num,name,en,group:pressGroups[family],use,site:use,desc,make,prep,process,check,org,look,source:pressSources[i],peer:'PF'+peer,
  src:'printing/'+num+'.webp',applied:'printing/'+num+'-use.webp',colors:pressTones[i].split(' ').map(x=>'#'+x)}
 a.light=[
 '넓은 옆광을 비추고 박의 경계에서 종이와 광택이 어떻게 달라지는지 보여줘.',
 '낮은 측광으로 눌린 방향과 종이의 높낮이를 구분해줘. 그늘은 실제 요철에만 남겨줘.',
 '긴 창에서 들어오는 빛으로 코팅의 반사 범위와 경계를 표현해줘.',
 '고른 확산광 아래 잉크의 가장자리와 소재의 결을 원래 비율대로 보여줘.',
 '실제 부착면과 배경이 잉크색에 미치는 영향을 자연스럽게 담아줘.',
 '비스듬한 각도에서 재단면과 종이의 두께가 드러나게 해줘.'
 ][family]
 a.prompt=pressPrompt(a)
 a.sample=pressPrompt(a,'sample')
 a.fix=pressPrompt(a,'fix')
 a.mix=`${name} (${en}) 기법을 적용해줘. ${desc} ${a.light}`
 a.tags=[tags,'printing print finishing 인쇄 및 후가공',prep,process,check,org,look,a.colors.join(' ')].join(' ')
 return a
})
atlas.items.push(...pressLibrary)
let pressGallery='surface',pressPair
const pressIntro=()=>`<div><strong>${group||'인쇄·후가공 36편'}</strong><p>${group?'표면을 확대하고 제작 과정과 검수 기준을 살펴보세요.':'표면과 완성품을 함께 보고 원고 준비부터 제작, 검수까지 따라가 보세요.'}</p></div>${button('guide','printing','두 기법 비교','두 기법 비교 '+icon('arrow'))}`
const pressPicker=()=>`<select id="pressGallery" aria-label="기법 도판 보기">${Object.entries(pressModes).map(([k,v])=>`<option value="${k}" ${pressGallery===k?'selected':''}>${v}</option>`).join('')}</select>`
function pressFrame(a,mode='surface',zoomable=false){
 const shots=mode==='both'?['surface','use']:[mode]
 return `<span class="txPhotos ${mode}">${shots.map(v=>{
  const src=v==='use'?a.applied:a.src,label=v==='use'?a.use:a.name+' 표면'
  const img=`<img src="${src}" alt="${label}" loading="${zoomable?'eager':'lazy'}" width="492" height="492">`
  return zoomable?`<button data-action="zoom" data-id="${a.id}" aria-label="${label} 확대">${img}<span>${label} ${icon('zoom')}</span></button>`:img
 }).join('')}</span>`
}
const pressStudio=(()=>{
 let mode='both',kind='design',subject='',drafts={}
 const source=a=>`<a class="pmLink" href="${esc(a.source)}" target="_blank" rel="noopener noreferrer">${esc(a.org)} ↗</a>`
 const views=()=>colorSwitch('pfView',Object.entries(pressModes),mode,'이미지 보기')
 const field=ph=>`<label class="txField">적용 대상<input id="pfSubject" maxlength="80" placeholder="${ph}" value="${esc(subject)}" autocomplete="off"></label>`
 const swatches=a=>`${infoSwatches(a)}<small>앞 세 색은 표면 이미지의 암부·중간·명부에서 추출했고 뒤 두 색은 적용 예시에서 추출했습니다. 화면용 HEX이며 박과 잉크는 실물 견본으로 확인하세요.</small>`
 function detailView(a,heading){
  if(guideTab!=='printing'||!pressPair?.includes(a)){mode='both';subject=''}
  kind='design';drafts={}
  show(`<div class="drawingSheet info">
  <div class="tag">인쇄·후가공　/　${a.group}</div>
  <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
  <div class="drawingControls">${views()}<button data-action="pfCompare">두 기법 비교 ↗</button></div>
  <div class="txStudy"><div>
  <div id="pfBoard">${pressFrame(a,mode,true)}</div>
  <small>표면과 적용 예시는 AI로 제작한 학습용 이미지입니다. 사진을 누르면 확대됩니다.</small>
  <div class="brandFiles"><a download="${a.num}-surface.webp" href="${globalThis.pressDownloads?.[a.src]||a.src}">표면 WebP ↓</a><a download="${a.num}-use.webp" href="${globalThis.pressDownloads?.[a.applied]||a.applied}">적용 예시 WebP ↓</a><button data-action="pfColors">배색 복사</button></div>
  <section class="txPalette"><h4>시안 배색</h4>${swatches(a)}</section></div>
  <div class="mtNotes"><section><h4>기법의 특징</h4><p>${a.desc}</p></section>
  <section><h4>${a.use}에 적용하기</h4><p>${a.make}</p></section>
  <section><h4>제작 과정</h4><ol class="pfSteps"><li><b>원고 준비</b> ${a.prep}</li><li><b>제작</b> ${a.process}</li><li><b>검수</b> ${a.check}</li></ol></section>
  <section><h4>실제 사례와 제작 자료</h4>${source(a)}<p>${a.look}</p></section></div></div>
  <div class="typeInfo brandInfo"><div class="txOptions"><h4>제작 방향</h4>
  ${colorSwitch('pfKind',Object.entries(pressKinds),kind,'프롬프트 종류')}
  ${field(a.use)}<small id="pfTip"></small><button data-action="pfReset" id="pfReset" hidden>편집 내용 대신 현재 설정 적용</button></div>
  <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="11"></textarea>
  <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail PF')
  $('#prompt').oninput=()=>{drafts[kind]=$('#prompt').value;$('#pfReset').hidden=false}
  refresh()
 }
 function refresh(){
  $('#prompt').value=drafts[kind]??pressPrompt(current,kind,subject)
  $('#pfReset').hidden=drafts[kind]===undefined
  $('#pfTip').textContent=kind==='design'?'대상을 바꾸면 프롬프트에 반영됩니다. 직접 편집한 문장은 유지됩니다.':kind==='sample'?'원하는 사양을 추가한 뒤 인쇄소에 보낼 의뢰서 초안을 요청해 보세요.':'원고와 인쇄소의 작업 지침을 함께 첨부하세요.'
 }
 function guide(start){
  const a=get(start)||pressPair?.[0]||pressLibrary.find(x=>x.group===group)||pressLibrary[0]
  const b=start?get(a.peer):pressPair?.[1]||get(a.peer)
  if(!start&&!pressPair){mode=pressGallery;subject=''}
  const pick=(v,i)=>`<select id="pf${i}" aria-label="비교 기법 ${i}">${pressLibrary.map(t=>`<option value="${t.id}" ${v===t?'selected':''}>${t.name}</option>`).join('')}</select>`
  return `<h3>두 기법 비교</h3><p>같은 대상에 서로 다른 기법을 적용하는 비교 프롬프트를 만들어 보세요. 도판을 누르면 해당 항목이 열립니다.</p>
  <div class="txLab">${views()}<div class="ptPick">${pick(a,1)}${pick(b,2)}</div><div id="pfPair"></div>
  ${field('예) 선물 상자')}<div class="brandFiles"><button data-action="pfCopy">비교 프롬프트 복사</button><span id="pfStatus" aria-live="polite"></span></div></div>`
 }
 function compare(){
  pressPair=[$('#pf1').value,$('#pf2').value].map(get)
  $('#pfPair').innerHTML=pressPair.map(a=>`<div><button data-action="detail" data-id="${a.id}">${pressFrame(a,mode)}<b>${a.name} ↗</b></button><p>${a.desc}</p>${infoSwatches(a)}<p>검수 · ${a.check}</p>${source(a)}</div>`).join('')
  const same=pressPair[0]===pressPair[1]
  $('#pfStatus').textContent=same?'서로 다른 두 기법을 선택해 주세요.':''
  $('[data-action=pfCopy]').disabled=same
 }
 function change(el){
  if(el.id!=='pfSubject'){compare();return}
  subject=el.value.trim()
  if($('#prompt'))refresh()
 }
 function handle(key,id,b){
  if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
  if(key==='pfView'){
   mode=id
   if($('#pfPair'))compare()
   else $('#pfBoard').innerHTML=pressFrame(current,mode,true)
  }
  if(key==='pfKind'){kind=id;refresh()}
  if(key==='pfReset'){delete drafts[kind];refresh()}
  if(key==='pfColors')copy(current.colors.join(' '),'배색을 복사했어요.')
  if(key==='pfCompare')openGuide('printing',current.id)
  if(key==='pfCopy')copy(`‘${subject||'선물 상자'}’에 두 기법을 각각 적용한 시안을 같은 크기로 나란히 만들어줘. 제품 형태, 카메라 각도, 배경과 광원 위치는 고정해줘.
${pressPair.map((a,i)=>`${i+1}안 · ${a.name} (${a.en}) — ${a.desc} 화면 참고색은 ${a.colors.slice(0,3).join(' ')}.`).join('\n')}
같은 위치의 표면을 확대해 함께 보여주고 가공 범위, 빛의 반사와 단면 차이를 설명해줘. 두 공정에 필요한 원고와 실물 교정 항목도 각각 알려줘.`)
 }
 return {detail:detailView,guide,compare,handle,change}
})()
