'use strict'
const bindModes={surface:'책 시안',use:'제본 구조',both:'함께 보기'}
const bindKinds={design:'책 디자인',sample:'제작 의뢰서',fix:'원고 점검'}
function bindPrompt(a,kind='design',subject=''){
 const title=`‘${subject||a.use}’에 ${a.name} (${a.en}) 방식을 적용`
 const info=`${a.desc}
제본 구조 — ${a.structure}`
 if(kind==='sample')return `${title}하려고 해. 제본소에 보낼 제작 의뢰서 초안을 작성해줘.
${info}
원고 준비 — ${a.prep}
제작 — ${a.process}
검수 — ${a.check}
이 예시를 목표 판형에 맞게 조정해줘. 완성 크기, 쪽수와 장수, 수량, 종이 결·두께, 표지와 내지, 읽는 방향, 납기 중 모르는 값은 비워 둬. 본문을 묶는 방법과 표지 조립 방법을 구분하고, 필요한 치수와 여백, 전개도, 실물 가제본에서 확인할 사항을 질문 목록으로 만들어줘.`
 if(kind==='fix')return `${title}할 예정이야. 첨부한 표지와 본문 원고를 제본 전에 점검해줘.
${info}
${a.prep} ${a.process}
${a.check}
쪽 순서, 접힘 방향, 안쪽 여백과 재단, 펼침 이미지의 손실을 살펴보고 발견한 문제를 쪽 번호와 수정 방법으로 정리해줘. 첨부하지 않은 원고나 제본소 규격은 먼저 요청하고, 종이 모형이나 실물로만 판단할 사항을 따로 표시해줘.`
 return `${title}한 책 디자인 시안을 만들어줘.
${info}
${subject&&subject!==a.use?'다음 '+a.use+' 예시의 조형 원리를 새 대상에 맞게 바꿔줘. ':''}${a.make}
완성품이 보이는 사선 사진과 결합부가 보이는 근접 사진을 나란히 보여줘. 실제 재료와 두께, 앞뒤 방향을 일관되게 유지해줘. ${a.check} 이 기준을 만족하도록 구조를 잡아줘.
${a.colors.join(' ')}를 화면용 배색으로 참고하고 임의의 상표와 설명 문구는 넣지 말아줘.`
}
const bindLibrary=bindRows.map(([name,en,tags,use,desc,structure,make,prep,process,check,org,look,peer],i)=>{
 const no=i+1,num='BD'+String(no).padStart(3,'0')
 const a={id:'BD'+no,no,num,name,en,group:bindGroups[Math.floor(i/6)],use,site:use,desc,structure,make,prep,process,check,org,look,source:bindSources[i],peer:'BD'+peer,
 src:'binding/'+num+'.webp',applied:'binding/'+num+'.svg',colors:bindTones[i].split(' ').map(x=>'#'+x)}
 a.prompt=bindPrompt(a)
 a.sample=bindPrompt(a,'sample')
 a.fix=bindPrompt(a,'fix')
 a.mix=`${name} (${en}) 방식으로 제본해줘. ${structure} ${make}`
 a.tags=[tags,'제본 기법 bookbinding binding 장정 책 디자인',prep,process,check,org,look,a.colors.join(' ')].join(' ')
 return a
})
atlas.items.push(...bindLibrary)
let bindGallery='surface',bindPair
const bindIntro=()=>`<div><strong>${group||'제본 기법 36편'}</strong><p>${group?'책 시안과 구조도를 대조하며 제작 과정을 살펴보세요.':'사철은 내지를 묶는 방식이고 양장은 표지를 씌우는 방식입니다. 한 권에 함께 쓸 수 있어요.'}</p></div>${button('guide','binding','두 기법 비교','두 기법 비교 '+icon('arrow'))}`
const bindPicker=()=>`<select id="bindGallery" aria-label="기법 도판 보기">${Object.entries(bindModes).map(([k,v])=>`<option value="${k}" ${bindGallery===k?'selected':''}>${v}</option>`).join('')}</select>`
function bindFrame(a,mode='surface',zoomable=false){
 const shots=mode==='both'?['surface','use']:[mode]
 return `<span class="txPhotos ${mode}">${shots.map(v=>{
  const src=v==='use'?a.applied:a.src,label=v==='use'?a.name+' 구조':a.use
  const img=`<img src="${src}" alt="${esc(v==='use'?label+' · '+a.structure:label)}" loading="${zoomable?'eager':'lazy'}" width="492" height="492">`
  return zoomable?`<button data-action="zoom" data-id="${a.id}" aria-label="${label} 확대">${img}<span>${label} ${icon('zoom')}</span></button>`:img
 }).join('')}</span>`
}
const bindStudio=(()=>{
 let mode='both',kind='design',subject='',drafts={}
 const source=a=>`<a class="pmLink" href="${esc(a.source)}" target="_blank" rel="noopener noreferrer">${esc(a.org)} ↗</a>`
 const views=()=>colorSwitch('bdView',Object.entries(bindModes),mode,'이미지 보기')
 const field=ph=>`<label class="txField">적용 대상<input id="bdSubject" maxlength="80" placeholder="${ph}" value="${esc(subject)}" autocomplete="off"></label>`
 const swatches=a=>`${infoSwatches(a)}<small>책 시안의 밝기 구간별로 추출한 화면 참고색입니다.</small>`
 function detailView(a,heading){
  if(guideTab!=='binding'||!bindPair?.includes(a)){mode='both';subject=''}
  kind='design';drafts={}
  show(`<div class="drawingSheet info">
  <div class="tag">제본 기법　/　${a.group}</div>
  <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
  <div class="drawingControls">${views()}<button data-action="bdCompare">두 기법 비교 ↗</button></div>
  <div class="txStudy"><div>
  <div id="bdBoard">${bindFrame(a,mode,true)}</div>
  <small>책은 AI로 만든 디자인 시안입니다. 구조도의 주황색은 핵심 부위이며 실제 치수와 축척은 다릅니다. 눌러서 확대하세요.</small>
  <div class="brandFiles"><a download="${a.num}-book.webp" href="${globalThis.bindDownloads?.[a.src]||a.src}">책 시안 WebP ↓</a><a download="${a.num}-structure.svg" href="${globalThis.bindDownloads?.[a.applied]||a.applied}">구조도 SVG ↓</a><button data-action="bdColors">배색 복사</button></div>
  <section class="txPalette bdBuild"><h4>제본 구조</h4><p>${a.structure}</p></section><section class="txPalette"><h4>시안 배색</h4>${swatches(a)}</section></div>
  <div class="mtNotes"><section><h4>기법의 특징</h4><p>${a.desc}</p></section>
  <section><h4>${a.use}에 적용하기</h4><p>${a.make}</p></section>
  <section><h4>제작 과정</h4><ol class="pfSteps"><li><b>원고 준비</b> ${a.prep}</li><li><b>제작</b> ${a.process}</li><li><b>검수</b> ${a.check}</li></ol></section>
  <section><h4>실제 사례와 제작 자료</h4>${source(a)}<p>${a.look}</p></section></div></div>
  <div class="typeInfo brandInfo"><div class="txOptions"><h4>제작 방향</h4>
  ${colorSwitch('bdKind',Object.entries(bindKinds),kind,'프롬프트 종류')}
  ${field(a.use)}<small id="bdTip"></small><button data-action="bdReset" id="bdReset" hidden>편집 내용 대신 현재 설정 적용</button></div>
  <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="11"></textarea>
  <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail BD')
  $('#prompt').oninput=()=>{drafts[kind]=$('#prompt').value;$('#bdReset').hidden=false}
  refresh()
 }
 function refresh(){
  $('#prompt').value=drafts[kind]??bindPrompt(current,kind,subject)
  $('#bdReset').hidden=drafts[kind]===undefined
  $('#bdTip').textContent=kind==='design'?'대상을 바꾸면 프롬프트에 반영됩니다. 직접 편집한 문장은 유지됩니다.':kind==='sample'?'원하는 사양을 추가한 뒤 제본소에 보낼 의뢰서 초안을 요청해 보세요.':'원고와 제본소의 작업 지침을 함께 첨부하세요.'
 }
 function guide(start){
  const a=get(start)||bindPair?.[0]||bindLibrary.find(x=>x.group===group)||bindLibrary[0]
  const b=start?get(a.peer):bindPair?.[1]||get(a.peer)
  if(!start&&!bindPair){mode=bindGallery;subject=''}
  const pick=(v,i)=>`<select id="bd${i}" aria-label="비교 기법 ${i}">${bindLibrary.map(t=>`<option value="${t.id}" ${v===t?'selected':''}>${t.name}</option>`).join('')}</select>`
  return `<h3>두 기법 비교</h3><p>같은 대상에 서로 다른 기법을 적용하는 비교 프롬프트를 만들어 보세요. 도판을 누르면 해당 항목이 열립니다.</p>
  <div class="txLab">${views()}<div class="ptPick">${pick(a,1)}${pick(b,2)}</div><div id="bdPair"></div>
  ${field('예) 독립 사진집')}<div class="brandFiles"><button data-action="bdCopy">비교 프롬프트 복사</button><span id="bdStatus" aria-live="polite"></span></div></div>`
 }
 function compare(){
  bindPair=[$('#bd1').value,$('#bd2').value].map(get)
  $('#bdPair').innerHTML=bindPair.map(a=>`<div><button data-action="detail" data-id="${a.id}">${bindFrame(a,mode)}<b>${a.name} ↗</b></button><p>${a.desc}</p><p><strong>구조</strong> · ${a.structure}</p>${infoSwatches(a)}<p>검수 · ${a.check}</p>${source(a)}</div>`).join('')
  const same=bindPair[0]===bindPair[1]
  $('#bdStatus').textContent=same?'서로 다른 두 기법을 선택해 주세요.':''
  $('[data-action=bdCopy]').disabled=same
 }
 function change(el){
  if(el.id!=='bdSubject'){compare();return}
  subject=el.value.trim()
  if($('#prompt'))refresh()
 }
 function handle(key,id,b){
  if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
  if(key==='bdView'){
   mode=id
   if($('#bdPair'))compare()
   else $('#bdBoard').innerHTML=bindFrame(current,mode,true)
  }
  if(key==='bdKind'){kind=id;refresh()}
  if(key==='bdReset'){delete drafts[kind];refresh()}
  if(key==='bdColors')copy(current.colors.join(' '),'배색을 복사했어요.')
  if(key==='bdCompare')openGuide('binding',current.id)
  if(key==='bdCopy')copy(`‘${subject||'독립 사진집'}’에 두 기법을 각각 적용한 시안을 같은 크기로 나란히 만들어줘. 판형, 카메라 각도, 배경과 광원 위치는 고정해줘.
${bindPair.map((a,i)=>`${i+1}안 · ${a.name} (${a.en}) — ${a.structure} ${a.check}`).join('\n')}
같은 내용을 펼칠 때 중앙이 얼마나 가리는지, 책장 넘김과 내구성은 어떻게 달라지는지 설명해줘. 두 방식을 한 권에 함께 적용할 수 있는지 짚고 가제본에서 확인할 항목도 알려줘.`)
 }
 return {detail:detailView,guide,compare,handle,change}
})()
