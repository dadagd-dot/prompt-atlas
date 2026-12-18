'use strict'
const inkKinds={design:'디자인 시안',sample:'제작 의뢰서',fix:'샘플 검수'}
const inkModes={surface:'적용 예시',use:'발색·질감 비교',both:'함께 보기'}
function inkPrompt(a,kind='design',subject='',spec=''){
 const lead=`‘${subject||a.use}’에 ${a.name} (${a.en}) 사용을 검토하고 있어.
${spec?'작업 조건 — '+spec:'수량, 소재, 규격과 납기는 미정이야.'}
${a.desc}
검토할 인쇄 방식 — ${a.method}
소재 후보 — ${a.material}
발색 — ${a.color}
질감 — ${a.texture}`
 const note='조건이 맞지 않으면 이유와 대안을 알려줘. 장비와 잉크 제품별 수치, 비용은 임의로 확정하지 마.'
 if(kind==='sample')return `${lead}
제작처에 보낼 제작 의뢰서를 써줘. ${a.left} 조건과 ${a.right} 조건의 차이를 확인할 수 있는 견본을 요청해줘.
${a.check}
분판과 인쇄 순서, 호환 제품, 견본 승인 기준, 본생산 수량별 견적과 납기를 구분하고 미정 사항은 질문으로 모아줘. ${note}`
 if(kind==='fix')return `${lead}
실물 샘플 검수표를 만들어줘. ${a.left} 조건과 ${a.right} 조건에서 발색과 표면을 어떻게 점검할지 설명해줘.
${a.check}
사진으로 확인할 수 있는 부분과 직접 만져 보거나 시험해야 하는 부분을 구분하고, 문제별 원인 후보와 재교정 요청 문구를 써줘. ${note}`
 return `${lead}
${subject&&subject!==a.use?'다음 '+a.use+' 예시를 새 대상에 맞게 바꿔줘. ':''}${a.make}
디자인 시안은 전체 모습과 인쇄면을 확대한 모습으로 구성해줘. 같은 도안으로 ‘${a.left}’와 ‘${a.right}’의 차이를 두 컷으로 보여줘. 화면에서 재현하기 어려운 효과는 실물 확인 사항으로 표시해줘.
${a.check} ${note}`
}
const inkLibrary=inkRows.map(([name,en,use,desc,color,texture,method,material,make,check,left,right,peer,related,tags],i)=>{
 const no=i+1,num='IK'+String(no).padStart(3,'0')
 const source=inkSources[i],org=['Adobe','Adobe','Adobe','Inkcups','ScreenPrinting.com','Intaglio Printmaker','DayGlo','SCHLENK','ECKART','ScreenPrinting.com','OliKrom','Matsui','Roland DG','Sun Chemical','Roland DG','Holmen','American Soybean Association','RISO','Epson','Epson','Epson','ScreenPrinting.com','ScreenPrinting.com','ScreenPrinting.com'][i]
 const a={id:'IK'+no,no,num,name,en,use,site:use,desc,color,texture,method,material,make,check,left,right,peer:'IK'+peer,related,source,org,group:inkGroups[Math.floor(i/6)],src:'inks/'+num+'.webp',applied:'inks/'+num+'.svg'}
 a.tags=[tags,'인쇄 잉크 종류 printing ink',color,texture,method,material,make,check,org].join(' ')
 a.prompt=inkPrompt(a);a.sample=inkPrompt(a,'sample');a.fix=inkPrompt(a,'fix')
 a.mix=`${name}의 발색과 질감을 반영해줘. ${color} ${texture} ${make}`
 return a
})
atlas.items.push(...inkLibrary)
let inkGallery='surface',inkPair
const inkIntro=()=>`<div><strong>${group||'인쇄 잉크 24편'}</strong><p>색을 나누는 방식, 빛에 반응하는 효과, 굳는 방식을 구분해 보세요. 형광 별색도 UV로 굳힐 수 있습니다.</p></div>${button('guide','inks','두 잉크 비교','두 잉크 비교 '+icon('arrow'))}`
const inkPicker=()=>`<select id="inkGallery" aria-label="잉크 도판 보기">${Object.entries(inkModes).map(([k,v])=>`<option value="${k}" ${inkGallery===k?'selected':''}>${v}</option>`).join('')}</select>`
function inkFrame(a,mode='surface',zoomable=false){
 return `<span class="txPhotos ${mode}">${(mode==='both'?['surface','use']:[mode]).map(v=>{
  const pic=v==='surface',label=pic?a.use:'발색·질감 비교'
  const img=`<img src="${pic?a.src:a.applied}" alt="${esc(pic?a.use+' · '+a.make:a.left+' / '+a.right+' · '+a.color+' '+a.texture)}" loading="${zoomable?'eager':'lazy'}" width="504" height="504">`
  return zoomable?`<button data-action="zoom" data-id="${a.id}" aria-label="${label} 확대">${img}<span>${label} ${icon('zoom')}</span></button>`:img
 }).join('')}</span>`
}
const inkStudio=(()=>{
 let mode='both',kind='design',subject='',spec='',drafts={}
 const source=a=>`<a class="pmLink" href="${esc(a.source)}" target="_blank" rel="noopener noreferrer">${esc(a.org)} · 참고 자료 ↗</a>`
 const views=()=>colorSwitch('ikView',Object.entries(inkModes),mode,'이미지 보기')
 const field=ph=>`<label class="txField">적용 대상<input id="ikSubject" maxlength="80" placeholder="${ph}" value="${esc(subject)}" autocomplete="off"></label><label class="txField">수량 · 소재 · 규격 · 납기<input id="ikSpec" maxlength="260" placeholder="예) 500부, 비코팅지, A5, 2주" value="${esc(spec)}" autocomplete="off"></label>`
 const file=(path,label)=>`<a download="${path.split('/').pop()}" href="${globalThis.inkDownloads?.[path]||path}">${label} ↓</a>`
 const trade=a=>`<p><strong class="ikPro">발색</strong>　${a.color}</p><p><strong class="ikCon">질감</strong>　${a.texture}</p>`
 const fit=a=>`<p><strong>인쇄 방식</strong>　${a.method}</p><p><strong>소재</strong>　${a.material}</p>`
 function detailView(a,heading){
  if(guideTab!=='inks'||!inkPair?.includes(a)){mode='both';subject='';spec=''}
  kind='design';drafts={}
  show(`<div class="drawingSheet info">
  <div class="tag">인쇄 잉크　/　${a.group}</div>
  <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
  <div class="drawingControls">${views()}<button data-action="ikCompare">두 잉크 비교 ↗</button></div>
  <div class="txStudy"><div>
  <div id="ikBoard">${inkFrame(a,mode,true)}</div>
  <small>AI로 만든 적용 시안과 비교 모식도입니다. 발색·광택·촉감은 실제 소재에 찍은 견본으로 확인하세요.</small>
  <div class="brandFiles">${file(a.src,'시안 WebP')}${file(a.applied,'비교 SVG')}<button data-action="ikNotes">잉크 메모 복사</button></div>
  <section class="txPalette"><h4>${a.use} 디자인</h4><p>${a.make}</p></section>
  <section class="txPalette"><h4>${a.left}　/　${a.right}</h4><p>${a.check}</p></section>
  </div><div class="mtNotes"><section><h4>특징과 원리</h4><p>${a.desc}</p></section>
  <section><h4>색과 표면</h4>${trade(a)}</section>
  <section><h4>적합한 인쇄 조건</h4>${fit(a)}
  ${source(a)}${a.related?`<button class="ikLink" data-action="ikRelated" data-id="${a.related}">${cats[get(a.related).cat]} · ${get(a.related).name} 보기 ↗</button>`:''}</section></div></div>
  <div class="typeInfo brandInfo"><div class="txOptions"><h4>제작 방향</h4>
  ${colorSwitch('ikKind',Object.entries(inkKinds),kind,'프롬프트 종류')}
  ${field(a.use)}<small id="ikTip"></small><button data-action="ikReset" id="ikReset" hidden>편집 내용 대신 현재 설정 적용</button></div>
  <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="11"></textarea>
  <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail IK')
  $('#prompt').oninput=()=>{drafts[kind]=$('#prompt').value;$('#ikReset').hidden=false}
  refresh()
 }
 function refresh(){
  $('#prompt').value=drafts[kind]??inkPrompt(current,kind,subject,spec)
  $('#ikReset').hidden=drafts[kind]===undefined
  $('#ikTip').textContent=kind==='design'?'조건을 바꾸면 프롬프트에 반영됩니다. 직접 편집한 문장은 유지됩니다.':kind==='sample'?'제작처에 확인할 사양과 비용을 정리합니다.':'시안과 교정쇄 사진, 발주 조건을 함께 첨부하세요.'
 }
 function guide(start){
  const a=get(start)||inkPair?.[0]||inkLibrary.find(x=>x.group===group)||inkLibrary[0]
  const b=start?get(a.peer):inkPair?.[1]||get(a.peer)
  if(!start&&!inkPair){mode=inkGallery;subject='';spec=''}
  const pick=(v,i)=>`<select id="ik${i}" aria-label="비교 잉크 ${i}">${inkLibrary.map(t=>`<option value="${t.id}" ${v===t?'selected':''}>${t.name}</option>`).join('')}</select>`
  return `<h3>두 잉크 비교</h3><p>같은 작업 조건에서 두 인쇄 잉크의 적합성을 비교해 보세요. 도판을 누르면 상세 설명이 열립니다.</p>
  <div class="txLab">${views()}<div class="ptPick">${pick(a,1)}${pick(b,2)}</div><div id="ikPair"></div>
  ${field('예) 전시 안내장')}<div class="brandFiles"><button data-action="ikCopy">비교 프롬프트 복사</button><span id="ikStatus" aria-live="polite"></span></div></div>`
 }
 function compare(){
  inkPair=[$('#ik1').value,$('#ik2').value].map(get)
  $('#ikPair').innerHTML=inkPair.map(a=>`<div><button data-action="detail" data-id="${a.id}">${inkFrame(a,mode)}<b>${a.name} ↗</b></button><p>${a.desc}</p>${trade(a)}${fit(a)}${source(a)}</div>`).join('')
  const same=inkPair[0]===inkPair[1]
  $('#ikStatus').textContent=same?'서로 다른 두 잉크를 선택해 주세요.':''
  $('[data-action=ikCopy]').disabled=same
 }
 function change(el){
  if(el.id==='ik1'||el.id==='ik2'){compare();return}
  subject=$('#ikSubject').value.trim();spec=$('#ikSpec').value.trim()
  if($('#prompt'))refresh()
 }
 function handle(key,id,b){
  if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
  if(key==='ikView'){
   mode=id
   if($('#ikPair'))compare()
   else $('#ikBoard').innerHTML=inkFrame(current,mode,true)
  }
  if(key==='ikKind'){kind=id;refresh()}
  if(key==='ikReset'){delete drafts[kind];refresh()}
  if(key==='ikNotes')copy([current.name+' · '+(subject||current.use),spec,current.desc,current.method,current.material,current.color,current.texture,current.make,current.left+' / '+current.right,current.check,current.source].filter(Boolean).join('\n'),'잉크 메모를 복사했어요.')
  if(key==='ikRelated')detail(get(id),[current,get(id)])
  if(key==='ikCompare')openGuide('inks',current.id)
  if(key==='ikCopy')copy(`‘${subject||'전시 안내장'}’에 아래 두 잉크를 적용할 수 있는지 비교해줘.
${spec||'미정인 수량과 소재, 규격, 납기를 먼저 질문해줘.'}
${inkPair.map((a,i)=>`${i+1}. ${a.name} (${a.en}) — ${a.method} · ${a.material} / ${a.color} ${a.texture}`).join('\n')}
인쇄 방식과 소재 적합성, 발색, 질감, 두 잉크의 병용 가능성, 초기 비용과 수량별 단가, 일정과 샘플 검수 항목을 표로 정리해줘. 적용할 수 없는 조건도 표시하고, 견적이 없으면 수치 대신 제작처에 확인할 질문을 적어줘. 어떤 상황에서 추천이 바뀌는지도 알려줘.`)
 }
 return {detail:detailView,guide,compare,handle,change}
})()
