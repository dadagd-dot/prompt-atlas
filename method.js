'use strict'
const methodKinds={design:'디자인 시안',sample:'제작 의뢰서',fix:'샘플 검수'}
const methodModes={surface:'적용 예시',use:'인쇄 원리',both:'함께 보기'}
const methodSteps=a=>a.steps.map((step,i)=>`${i+1}. ${step}`).join('\n')
function methodPrompt(a,kind='design',subject='',spec=''){
 const target=subject||a.use
 const lead=`‘${target}’에 ${a.name} (${a.en}) 방식을 검토하고 있어.
${spec?'작업 조건 — '+spec:'수량과 소재, 판형과 납기는 미정이야.'}
${a.principle}
${a.pro} ${a.con}`
 const note='작업 조건과 공정이 맞지 않으면 그 이유와 대안을 먼저 제안해줘. 장비별 수치나 비용은 임의로 확정하지 마.'
 if(kind==='sample')return `${lead}
담당 제작처에 보낼 제작 의뢰서 초안을 써줘. 미정인 항목은 질문으로 모으고 수량, 완성 규격, 소재, 색상 수, 원고 형식, 교정 방법과 납기를 구분해줘.
예상 제작 과정
${methodSteps(a)}
검수 기준 — ${a.check}
초기 준비비, 수량에 따른 제작비, 가공 및 배송비를 나눠 견적을 요청해줘. ${note}`
 if(kind==='fix')return `${lead}
샘플 검수표를 만들어줘. ${a.check}
${methodSteps(a)}
각 단계에서 발생할 수 있는 문제, 눈으로 확인할 위치, 실물로 시험할 항목, 수정 요청을 표에 정리해줘. 사진만으로 판단하기 어려운 부분은 검증에 필요한 견본을 명시해줘. ${note}`
 return `${lead}
인쇄 방식의 특징이 드러나는 디자인 시안을 만들어줘.
${subject&&subject!==a.use?'다음은 '+a.use+'의 구성 예시야. 새 대상의 내용과 형태에 맞춰 바꿔줘. ':''}${a.make}
제품 전체 모습과 표면의 세부를 같은 조명에서 보여줘. 소재 고유의 결, 색이 겹치는 지점과 가장자리를 과장하지 말고 구현해줘.
${a.check} ${note}`
}
const methodLibrary=methodRows.map(([name,en,use,desc,principle,pro,con,make,process,check,peer,related,tags],i)=>{
 const no=i+1,num='IM'+String(no).padStart(3,'0')
 const source=methodSources[i],org=['Prepressure','Prepressure','V&A','Prepressure','Prepressure','V&A','Prepressure','V&A','Inkcups','V&A','SPGPrints','RISO','Epson','HP Indigo','Epson','Roland DG','Epson','HP PageWide','Epson','Epson','Zebra','Zebra','V&A','Highpoint Center for Printmaking'][i]
 const a={id:'IM'+no,no,num,name,en,use,site:use,desc,principle,pro,con,make,steps:process.split(';'),check,peer:'IM'+peer,related:+related?'PF'+related:null,source,org,group:methodGroups[Math.floor(i/6)],src:'methods/'+num+'.webp',applied:'methods/'+num+'.svg'}
 a.tags=[tags,'인쇄 방식 종류 printing process',principle,pro,con,make,org].join(' ')
 a.prompt=methodPrompt(a);a.sample=methodPrompt(a,'sample');a.fix=methodPrompt(a,'fix')
 a.mix=`${name} 방식의 인쇄 특성을 반영해줘. ${principle} ${make}`
 return a
})
atlas.items.push(...methodLibrary)
let methodGallery='surface',methodPair
const methodIntro=()=>`<div><strong>${group||'인쇄 방식 24편'}</strong><p>소재에 그림이 옮겨지는 과정과 완성 예시를 비교해 보세요.</p></div>${button('guide','methods','두 방식 비교','두 방식 비교 '+icon('arrow'))}`
const methodPicker=()=>`<select id="methodGallery" aria-label="인쇄 도판 보기">${Object.entries(methodModes).map(([k,v])=>`<option value="${k}" ${methodGallery===k?'selected':''}>${v}</option>`).join('')}</select>`
function methodFrame(a,mode='surface',zoomable=false){
 return `<span class="txPhotos ${mode}">${(mode==='both'?['surface','use']:[mode]).map(v=>{
  const pic=v==='surface',label=pic?a.use:'인쇄 원리'
  const img=`<img src="${pic?a.src:a.applied}" alt="${esc(pic?a.use+' · '+a.make:a.principle)}" loading="${zoomable?'eager':'lazy'}" width="504" height="504">`
  return zoomable?`<button data-action="zoom" data-id="${a.id}" aria-label="${label} 확대">${img}<span>${label} ${icon('zoom')}</span></button>`:img
 }).join('')}</span>`
}
const methodStudio=(()=>{
 let mode='both',kind='design',subject='',spec='',drafts={}
 const source=a=>`<a class="pmLink" href="${esc(a.source)}" target="_blank" rel="noopener noreferrer">${esc(a.org)} · 참고 자료 ↗</a>`
 const views=()=>colorSwitch('imView',Object.entries(methodModes),mode,'이미지 보기')
 const field=ph=>`<label class="txField">적용 대상<input id="imSubject" maxlength="80" placeholder="${ph}" value="${esc(subject)}" autocomplete="off"></label><label class="txField">수량 · 소재 · 규격 · 납기<input id="imSpec" maxlength="260" placeholder="예) 500부, 비코팅지, A5, 2주" value="${esc(spec)}" autocomplete="off"></label>`
 const file=(path,label)=>`<a download="${path.split('/').pop()}" href="${globalThis.methodDownloads?.[path]||path}">${label} ↓</a>`
 const trade=a=>`<p><strong class="imPro">장점</strong>　${a.pro}</p><p><strong class="imCon">제약</strong>　${a.con}</p>`
 function detailView(a,heading){
  if(guideTab!=='methods'||!methodPair?.includes(a)){mode='both';subject='';spec=''}
  kind='design';drafts={}
  show(`<div class="drawingSheet info">
  <div class="tag">인쇄 방식　/　${a.group}</div>
  <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
  <div class="drawingControls">${views()}<button data-action="imCompare">두 방식 비교 ↗</button></div>
  <div class="txStudy"><div>
  <div id="imBoard">${methodFrame(a,mode,true)}</div>
  <small>AI로 만든 적용 시안과 원리를 단순화한 모식도입니다. 도판을 눌러 확대하세요.</small>
  <div class="brandFiles">${file(a.src,'시안 WebP')}${file(a.applied,'원리 SVG')}<button data-action="imNotes">공정 메모 복사</button></div>
  <section class="txPalette"><h4>제작 과정</h4><ol class="imSteps">${a.steps.map((s,i)=>`<li><span>0${i+1}</span>${s}</li>`).join('')}</ol></section>
  <section class="txPalette"><h4>${a.use}에 적용하기</h4><p>${a.make}</p></section>
  </div><div class="mtNotes"><section><h4>특징</h4><p>${a.desc}</p></section>
  <section><h4>인쇄 원리</h4><p>${a.principle}</p></section>
  <section><h4>선택 기준</h4>${trade(a)}</section>
  <section><h4>샘플에서 확인할 것</h4><p>${a.check}</p>
  ${source(a)}${a.related?`<button class="imLink" data-action="imRelated" data-id="${a.related}">인쇄·후가공의 ${get(a.related).name} 보기 ↗</button>`:''}</section></div></div>
  <div class="typeInfo brandInfo"><div class="txOptions"><h4>제작 방향</h4>
  ${colorSwitch('imKind',Object.entries(methodKinds),kind,'프롬프트 종류')}
  ${field(a.use)}<small id="imTip"></small><button data-action="imReset" id="imReset" hidden>편집 내용 대신 현재 설정 적용</button></div>
  <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="11"></textarea>
  <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail IM')
  $('#prompt').oninput=()=>{drafts[kind]=$('#prompt').value;$('#imReset').hidden=false}
  refresh()
 }
 function refresh(){
  $('#prompt').value=drafts[kind]??methodPrompt(current,kind,subject,spec)
  $('#imReset').hidden=drafts[kind]===undefined
  $('#imTip').textContent=kind==='design'?'조건을 바꾸면 프롬프트에 반영됩니다. 직접 편집한 문장은 유지됩니다.':kind==='sample'?'제작처에 확인할 사양과 비용을 정리합니다.':'시안과 교정쇄 사진, 발주 조건을 함께 첨부하세요.'
 }
 function guide(start){
  const a=get(start)||methodPair?.[0]||methodLibrary.find(x=>x.group===group)||methodLibrary[0]
  const b=start?get(a.peer):methodPair?.[1]||get(a.peer)
  if(!start&&!methodPair){mode=methodGallery;subject='';spec=''}
  const pick=(v,i)=>`<select id="im${i}" aria-label="비교 방식 ${i}">${methodLibrary.map(t=>`<option value="${t.id}" ${v===t?'selected':''}>${t.name}</option>`).join('')}</select>`
  return `<h3>두 방식 비교</h3><p>같은 작업 조건에서 두 인쇄 방식의 적합성을 비교해 보세요. 도판을 누르면 상세 설명이 열립니다.</p>
  <div class="txLab">${views()}<div class="ptPick">${pick(a,1)}${pick(b,2)}</div><div id="imPair"></div>
  ${field('예) 전시 안내장')}<div class="brandFiles"><button data-action="imCopy">비교 프롬프트 복사</button><span id="imStatus" aria-live="polite"></span></div></div>`
 }
 function compare(){
  methodPair=[$('#im1').value,$('#im2').value].map(get)
  $('#imPair').innerHTML=methodPair.map(a=>`<div><button data-action="detail" data-id="${a.id}">${methodFrame(a,mode)}<b>${a.name} ↗</b></button><p>${a.principle}</p>${trade(a)}<p>${a.steps.join(' → ')}</p>${source(a)}</div>`).join('')
  const same=methodPair[0]===methodPair[1]
  $('#imStatus').textContent=same?'서로 다른 두 방식을 선택해 주세요.':''
  $('[data-action=imCopy]').disabled=same
 }
 function change(el){
  if(el.id==='im1'||el.id==='im2'){compare();return}
  subject=$('#imSubject').value.trim();spec=$('#imSpec').value.trim()
  if($('#prompt'))refresh()
 }
 function handle(key,id,b){
  if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
  if(key==='imView'){
   mode=id
   if($('#imPair'))compare()
   else $('#imBoard').innerHTML=methodFrame(current,mode,true)
  }
  if(key==='imKind'){kind=id;refresh()}
  if(key==='imReset'){delete drafts[kind];refresh()}
  if(key==='imNotes')copy([current.name+' · '+(subject||current.use),spec,current.principle,current.pro,current.con,methodSteps(current),current.check,current.source].filter(Boolean).join('\n'),'공정 메모를 복사했어요.')
  if(key==='imRelated')detail(get(id),[current,get(id)])
  if(key==='imCompare')openGuide('methods',current.id)
  if(key==='imCopy')copy(`‘${subject||'전시 안내장'}’에 아래 두 방식을 적용할 수 있는지 비교해줘.
${spec||'미정인 수량과 소재, 규격, 납기를 먼저 질문해줘.'}
${methodPair.map((a,i)=>`${i+1}. ${a.name} (${a.en}) — ${a.pro} ${a.con}`).join('\n')}
소재 적합성, 표현할 수 있는 선과 색, 초기 비용과 수량별 단가, 일정과 샘플 검수 항목을 표로 정리해줘. 적용할 수 없는 조건도 표시하고, 견적이 없으면 수치 대신 제작처에 확인할 질문을 적어줘. 어떤 상황에서 추천이 바뀌는지도 알려줘.`)
 }
 return {detail:detailView,guide,compare,handle,change}
})()
