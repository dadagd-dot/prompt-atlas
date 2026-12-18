'use strict'
const proofKinds={design:'디자인 시안',sample:'교정 의뢰서',fix:'색 차이 진단'}
const proofModes={surface:'적용 예시',use:'조건별 비교',both:'함께 보기'}
function proofPrompt(a,kind='design',subject='',spec=''){
 const lead=`‘${subject||a.use}’의 인쇄 색상을 검토하고 있어. 검토할 항목은 ‘${a.name} (${a.en})’야.
${spec?'작업 조건 — '+spec:'용지와 인쇄 방식, 출력 프로파일은 미정이야.'}
${a.desc}
화면 — ${a.screen}
인쇄 — ${a.print}
확인 절차 — ${a.setup}
주의 — ${a.caution}`
 const note='프로파일과 허용 색차는 제작처와 합의할 항목으로 남기고 측정값이나 팬톤 번호를 추측하지 마.'
 if(kind==='sample')return `${lead}
인쇄소에 보낼 교정 의뢰서를 써줘. 원본과 최종 PDF 버전, 색 변환 담당자, 용지와 잉크, 교정 방식, 관찰 조건과 승인 범위를 구분해줘.
${a.check}
교정 비용과 일정, 제출할 견본, 재교정 조건을 확인하는 질문을 덧붙여줘. ${note}`
 if(kind==='fix')return `${lead}
‘${a.left}’와 ‘${a.right}’를 비교할 때 발생할 수 있는 색 차이를 진단해줘.
${a.check}
원인을 파일, 화면, 출력과 조명으로 구분하고 확인할 설정, 한 번에 한 변수씩 바꾸는 점검 순서, 재교정 승인 기준을 표로 정리해줘. 사진으로 판단하기 어려운 항목과 필요한 측정 자료를 표시해줘. ${note}`
 return `${lead}
${subject&&subject!==a.use?'다음 '+a.use+' 예시를 새 대상에 맞게 재구성해줘. ':''}${a.make}
전체 레이아웃과 핵심 색상 부분을 확대한 디자인 시안을 만들어줘. ‘${a.left}’와 ‘${a.right}’를 같은 축척으로 비교하고, 화면용 예시와 실물로 확인할 항목을 구분해줘.
${a.check} ${note}`
}
const proofLibrary=proofRows.map(([name,en,use,desc,screen,print,setup,caution,make,check,left,right,peer,related,tags],i)=>{
 const no=i+1,num='CP'+String(no).padStart(3,'0')
 const source=proofSources[i],org=['ICC','ICC','Adobe','Adobe','Adobe','Adobe','Pantone','Pantone','Adobe','Adobe','Adobe','Adobe','Adobe','Adobe','Adobe','JohnsByrne','Fogra','U.S. GPO','PaperWorks','Sappi','ICC','CIE','U.S. GPO','EPack'][i]
 const a={id:'CP'+no,no,num,name,en,use,site:use,desc,screen,print,setup,caution,make,check,left,right,peer:'CP'+peer,related,source,org,group:proofGroups[Math.floor(i/6)],src:'proofs/'+num+'.webp',applied:'proofs/'+num+'.svg'}
 a.tags=[tags,'인쇄 색상 관리 교정 컬러 매니지먼트 print color management proofing',screen,print,setup,caution,make,check,org].join(' ')
 a.prompt=proofPrompt(a);a.sample=proofPrompt(a,'sample');a.fix=proofPrompt(a,'fix')
 a.mix=`${name} 기준으로 검토해줘. ${make} ${setup} ${check}`
 return a
})
atlas.items.push(...proofLibrary)
let proofGallery='surface',proofPair
const proofIntro=()=>`<div><strong>${group||'인쇄 색상 관리와 교정 24편'}</strong><p>화면과 인쇄물의 색이 달라지는 이유를 찾고, 파일 설정부터 실물 승인까지 확인해 보세요.</p></div>${button('guide','proofs','두 기법 비교','두 기법 비교 '+icon('arrow'))}`
const proofPicker=()=>`<select id="proofGallery" aria-label="색상 교정 도판 보기">${Object.entries(proofModes).map(([k,v])=>`<option value="${k}" ${proofGallery===k?'selected':''}>${v}</option>`).join('')}</select>`
function proofFrame(a,mode='surface',zoomable=false){
 return `<span class="txPhotos ${mode}">${(mode==='both'?['surface','use']:[mode]).map(v=>{
  const pic=v==='surface',label=pic?a.use:'조건별 비교'
  const img=`<img src="${pic?a.src:a.applied}" alt="${esc(pic?a.use+' · '+a.make:a.left+' / '+a.right+' · '+a.screen+' '+a.print)}" loading="${zoomable?'eager':'lazy'}" width="504" height="504">`
  return zoomable?`<button data-action="zoom" data-id="${a.id}" aria-label="${label} 확대">${img}<span>${label} ${icon('zoom')}</span></button>`:img
 }).join('')}</span>`
}
const proofStudio=(()=>{
 let mode='both',kind='design',subject='',spec='',drafts={}
 const source=a=>`<a class="pmLink" href="${esc(a.source)}" target="_blank" rel="noopener noreferrer">${esc(a.org)} · 참고 자료 ↗</a>`
 const views=()=>colorSwitch('cpView',Object.entries(proofModes),mode,'이미지 보기')
 const field=ph=>`<label class="txField">적용 대상<input id="cpSubject" maxlength="80" placeholder="${ph}" value="${esc(subject)}" autocomplete="off"></label><label class="txField">용지 · 인쇄 방식 · 색 기준<input id="cpSpec" maxlength="260" placeholder="예) 미색 모조지, 옵셋 4도, ICC 미정" value="${esc(spec)}" autocomplete="off"></label>`
 const file=(path,label)=>`<a download="${path.split('/').pop()}" href="${globalThis.proofDownloads?.[path]||path}">${label} ↓</a>`
 const trade=a=>`<p><strong class="cpPro">화면</strong>　${a.screen}</p><p><strong class="cpCon">인쇄</strong>　${a.print}</p>`
 const fit=a=>`<div><strong>설정 순서</strong><ol class="cpSteps">${a.setup.split(/[①②③]/).slice(1).map(step=>`<li>${step.trim()}</li>`).join('')}</ol></div><p><strong>주의점</strong>　${a.caution}</p>`
 function detailView(a,heading){
  if(guideTab!=='proofs'||!proofPair?.includes(a)){mode='both';subject='';spec=''}
  kind='design';drafts={}
  show(`<div class="drawingSheet info">
  <div class="tag">인쇄 색상 관리와 교정　/　${a.group}</div>
  <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
  <div class="drawingControls">${views()}<button data-action="cpCompare">두 기법 비교 ↗</button></div>
  <div class="txStudy"><div>
  <div id="cpBoard">${proofFrame(a,mode,true)}</div>
  <small>색 차이를 설명하기 위한 예시입니다. 특정 ICC로 변환하거나 팬톤 칩을 측정한 값이 아닙니다. 색 승인은 실물 교정쇄로 진행하세요.</small>
  <div class="brandFiles">${file(a.src,'시안 WebP')}${file(a.applied,'비교 SVG')}<button data-action="cpNotes">교정 메모 복사</button></div>
  <section class="txPalette"><h4>적용 예시 · ${a.use}</h4><p>${a.make}</p></section>
  <section class="txPalette"><h4>${a.left}　/　${a.right}</h4><p>${a.check}</p></section>
  </div><div class="mtNotes"><section><h4>특징과 원리</h4><p>${a.desc}</p></section>
  <section><h4>화면과 인쇄물의 차이</h4>${trade(a)}</section>
  <section><h4>설정과 주의점</h4>${fit(a)}
  ${source(a)}${a.related?`<button class="cpLink" data-action="cpRelated" data-id="${a.related}">${cats[get(a.related).cat]} · ${get(a.related).name} 보기 ↗</button>`:''}</section></div></div>
  <div class="typeInfo brandInfo"><div class="txOptions"><h4>제작 방향</h4>
  ${colorSwitch('cpKind',Object.entries(proofKinds),kind,'프롬프트 종류')}
  ${field(a.use)}<small id="cpTip"></small><button data-action="cpReset" id="cpReset" hidden>편집 내용 대신 현재 설정 적용</button></div>
  <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="11"></textarea>
  <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail CP')
  $('#prompt').oninput=()=>{drafts[kind]=$('#prompt').value;$('#cpReset').hidden=false}
  refresh()
 }
 function refresh(){
  $('#prompt').value=drafts[kind]??proofPrompt(current,kind,subject,spec)
  $('#cpReset').hidden=drafts[kind]===undefined
  $('#cpTip').textContent=kind==='design'?'조건을 바꾸면 프롬프트에 반영됩니다. 직접 편집한 문장은 유지됩니다.':kind==='sample'?'인쇄소에 요청할 교정 조건과 승인 범위를 정리합니다.':'원본 프로파일과 교정 조건, 측정 결과를 함께 알려 주세요.'
 }
 function guide(start){
  const a=get(start)||proofPair?.[0]||proofLibrary.find(x=>x.group===group)||proofLibrary[0]
  const b=start?get(a.peer):proofPair?.[1]||get(a.peer)
  if(!start&&!proofPair){mode=proofGallery;subject='';spec=''}
  const pick=(v,i)=>`<select id="cp${i}" aria-label="비교 기법 ${i}">${proofLibrary.map(t=>`<option value="${t.id}" ${v===t?'selected':''}>${t.name}</option>`).join('')}</select>`
  return `<h3>두 기법 비교</h3><p>같은 작업 조건에서 두 기법의 쓰임을 비교해 보세요. 도판을 누르면 상세 설명이 열립니다.</p>
  <div class="txLab">${views()}<div class="ptPick">${pick(a,1)}${pick(b,2)}</div><div id="cpPair"></div>
  ${field('예) 전시 안내장')}<div class="brandFiles"><button data-action="cpCopy">비교 프롬프트 복사</button><span id="cpStatus" aria-live="polite"></span></div></div>`
 }
 function compare(){
  proofPair=[$('#cp1').value,$('#cp2').value].map(get)
  $('#cpPair').innerHTML=proofPair.map(a=>`<div><button data-action="detail" data-id="${a.id}">${proofFrame(a,mode)}<b>${a.name} ↗</b></button><p>${a.desc}</p>${trade(a)}${fit(a)}${source(a)}</div>`).join('')
  const same=proofPair[0]===proofPair[1]
  $('#cpStatus').textContent=same?'서로 다른 두 기법을 선택해 주세요.':''
  $('[data-action=cpCopy]').disabled=same
 }
 function change(el){
  if(el.id==='cp1'||el.id==='cp2'){compare();return}
  subject=$('#cpSubject').value.trim();spec=$('#cpSpec').value.trim()
  if($('#prompt'))refresh()
 }
 function handle(key,id,b){
  if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
  if(key==='cpView'){
   mode=id
   if($('#cpPair'))compare()
   else $('#cpBoard').innerHTML=proofFrame(current,mode,true)
  }
  if(key==='cpKind'){kind=id;refresh()}
  if(key==='cpReset'){delete drafts[kind];refresh()}
  if(key==='cpNotes')copy([current.name+' · '+(subject||current.use),spec,current.desc,current.setup,current.caution,current.screen,current.print,current.make,current.left+' / '+current.right,current.check,current.source].filter(Boolean).join('\n'),'교정 메모를 복사했어요.')
  if(key==='cpRelated')detail(get(id),[current,get(id)])
  if(key==='cpCompare')openGuide('proofs',current.id)
  if(key==='cpCopy')copy(`‘${subject||'전시 안내장'}’에 아래 두 기법을 적용할 수 있는지 비교해줘.
${spec||'용지와 출력 조건이 미정이면 먼저 질문해줘.'}
${proofPair.map((a,i)=>`${i+1}. ${a.name} (${a.en}) — ${a.setup} · ${a.caution} / ${a.screen} ${a.print}`).join('\n')}
각 기법을 쓰는 단계와 필요한 설정, 화면에서 확인할 것, 실물에서만 확인할 것, 승인 전에 요청할 자료를 비교표로 정리해줘. 두 기법을 함께 쓸 수 있다면 순서와 이유를 설명해줘. 기준과 측정값은 추측하지 마.`)
 }
 return {detail:detailView,guide,compare,handle,change}
})()
