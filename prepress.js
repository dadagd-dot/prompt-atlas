'use strict'
const prepressKinds={design:'데이터 제작',sample:'오류 수정',fix:'입고 전 검수'}
const prepressModes={surface:'설정 예시',use:'오류 예시',both:'함께 보기'}
const prepressCalcs={
 bleed:{label:'도련 포함 크기',fields:[['완성 폭 mm',100],['완성 높이 mm',150],['사방 도련 mm',3,0]],result:([w,h,b])=>`${w} × ${h} mm에 사방 ${b} mm 추가 → ${+(w+2*b).toFixed(3)} × ${+(h+2*b).toFixed(3)} mm`,note:'배경을 연장할 영역입니다. 재단 표시와 인쇄소용 정보 영역은 제외합니다.'},
 ink:{label:'총잉크량',fields:[['C %',70,0,100],['M %',60,0,100],['Y %',50,0,100],['K %',100,0,100],['예시 한도 %',300,1,400]],result:([c,m,y,k,l])=>{const total=+(c+m+y+k).toFixed(3);return `${c} + ${m} + ${y} + ${k} = ${total}% · ${l}% ${total>l?'초과':'이내'}`},note:'CMYK 한 지점의 예시입니다. 실제 한도는 용지와 출력 조건에 맞춰 입력하세요.'},
 ppi:{label:'가로 유효 해상도',fields:[['원본 폭 px',1200,1],['배치 폭 mm',101.6],['목표 ppi',300,1]],result:([px,w,goal])=>`${px}px ÷ (${w}mm ÷ 25.4) ≈ ${+(px*25.4/w).toFixed(1)}ppi · ${goal}ppi에 필요한 폭 ${Math.ceil(w*goal/25.4-1e-9)}px`,note:'가로 한 축의 예시입니다. 세로도 같은 방식으로 확인하고 실제 납품 기준을 우선하세요.'}
}
function prepressPrompt(a,kind='design',subject='',spec='',calc=''){
 const lead=`‘${subject||a.use}’ 인쇄 데이터에서 ${a.name} (${a.en}) 항목을 다뤄줘.`
 const base=`${lead}
${spec?'받은 제작 조건 — '+spec:'제작처 지침이 없으면 필요한 조건부터 질문해줘.'}
${calc?'계산 조건과 결과 — '+calc+'\n':''}다음은 ${a.use}의 작업 예시야. 수치와 공정은 실제 발주 사양에 맞춰 조정해줘. 예시와 입력값이 다르면 제작처 지침과 입력값을 우선하고 서로 충돌하면 확인을 요청해줘.
${a.make}`
 const proof='자료에서 확인할 수 있는 사실과 인쇄소에 문의할 사항을 구분해줘. 원본 없이 파일 검사를 완료했다고 단정하지 마.'
 if(kind==='sample')return `${base}
오류 사례 — ${a.wrong}
첨부 원고에서 같은 증상이 생기는 원인을 가능성 순으로 정리하고 각 원인을 구별하는 검사법을 알려줘. 원본을 보존하고 복제본에서 수정하는 순서와 수정 전후 차이를 설명해줘.
재검사 — ${a.check}
${proof}`
 if(kind==='fix')return `${base}
납품 전 점검표를 만들어줘. ${a.check}
${a.bad} 같은 문제가 있는지 확인하고 페이지·개체, 근거, 판정, 필요한 조치 순서로 표를 작성해줘. 파일이나 검사 결과가 없으면 확인 불가로 표시하고 필요한 자료를 요청해줘.
${proof}`
 return `${base}
${a.desc}
편집 파일 설정, 디자인 적용, 최종 출력 확인 순서로 구체적인 작업 지침을 작성해줘. ${a.good} 예시와 ${a.bad} 예시를 같은 구도로 나란히 보여 주고 차이가 생기는 부분을 확대해줘.
${a.check}
${proof}`
}
const prepressLibrary=prepressRows.map(([name,en,use,desc,make,wrong,check,good,bad,ref,peer,tags],i)=>{
 const no=i+1,num='PD'+String(no).padStart(3,'0'),[org,source]=prepressSources[ref]
 const a={id:'PD'+no,no,num,name,en,use,site:use,desc,make,wrong,check,good,bad,org,source,peer:'PD'+peer,group:prepressGroups[Math.floor(i/8)],
  src:'prepress/'+num+'.svg',applied:'prepress/'+num+'-error.svg',
  calc:[1,2,3,4].includes(no)?'bleed':[12,13,14].includes(no)?'ink':[23,24,25,29].includes(no)?'ppi':null}
 a.tags=[tags,'인쇄 데이터 제작 프리프레스 prepress 인쇄용 파일 입고',wrong,good,bad,org].join(' ')
 a.prompt=prepressPrompt(a);a.sample=prepressPrompt(a,'sample');a.fix=prepressPrompt(a,'fix')
 a.mix=`${a.name} 기준을 적용해줘. ${a.make} ${a.check}`
 return a
})
atlas.items.push(...prepressLibrary)
let prepressGallery='surface',prepressPair
const prepressIntro=()=>`<div><strong>${group||'인쇄용 데이터 제작 32편'}</strong><p>같은 시안의 설정과 오류를 비교해 보세요. 수치와 납품 방식은 인쇄소의 작업 지침을 우선합니다.</p><button class="pdList" data-action="pdList">입고 체크리스트 ${group?8:32}개 복사</button></div>${button('guide','prepress','두 항목 비교','두 항목 비교 '+icon('arrow'))}`
const prepressList=(scope='')=>prepressGroups.filter(g=>!scope||g===scope).map(g=>g+'\n'+prepressLibrary.filter(a=>a.group===g).map(a=>'□ '+a.name+' — '+a.check).join('\n')).join('\n\n')
const prepressPicker=()=>`<select id="prepressGallery" aria-label="제작 예시 보기">${Object.entries(prepressModes).map(([k,v])=>`<option value="${k}" ${prepressGallery===k?'selected':''}>${v}</option>`).join('')}</select>`
function prepressFrame(a,mode='surface',zoomable=false){
 return `<span class="txPhotos ${mode}">${(mode==='both'?['surface','use']:[mode]).map(v=>{
  const ok=v==='surface',label=ok?a.good:a.bad
  const img=`<img src="${ok?a.src:a.applied}" alt="${a.use} · ${prepressModes[v]} · ${label}" loading="${zoomable?'eager':'lazy'}" width="640" height="640">`
  return zoomable?`<button data-action="zoom" data-id="${a.id}" aria-label="${label} 확대">${img}<span>${label} ${icon('zoom')}</span></button>`:img
 }).join('')}</span>`
}
const prepressStudio=(()=>{
 let mode='both',kind='design',subject='',spec='',drafts={}
 const source=a=>`<a class="pmLink" href="${esc(a.source)}" target="_blank" rel="noopener noreferrer">${esc(a.org)} ↗</a>`
 const views=()=>colorSwitch('pdView',Object.entries(prepressModes),mode,'이미지 보기')
 const field=ph=>`<label class="txField">적용 대상<input id="pdSubject" maxlength="80" placeholder="${ph}" value="${esc(subject)}" autocomplete="off"></label><label class="txField">인쇄소 요청 사양<input id="pdSpec" maxlength="240" placeholder="예) 낱쪽 PDF/X-4, 사방 도련 3mm" value="${esc(spec)}" autocomplete="off"></label>`
 const file=(path,label)=>`<a download="${path.split('/').pop()}" href="${globalThis.prepressDownloads?.[path]||path}">${label} SVG ↓</a>`
 function calculator(a){
  const c=prepressCalcs[a.calc]
  if(!c)return ''
  return `<section class="txPalette"><h4>${c.label} 계산기</h4><div class="pdInputs">${c.fields.map(([title,v,min=0.001,max=1000000],i)=>`<label>${title}<input id="pdN${i}" type="number" step="${title.endsWith('px')?'1':'0.001'}" min="${min}" max="${max}" value="${v}"></label>`).join('')}</div><output id="pdResult" aria-live="polite"></output><small>${c.note} 입력값은 프롬프트에 반영되며 도판은 고정 예시입니다.</small></section>`
 }
 function detail(a,heading){
  if(guideTab!=='prepress'||!prepressPair?.includes(a)){mode='both';subject='';spec=''}
  kind='design';drafts={}
  show(`<div class="drawingSheet info">
  <div class="tag">인쇄용 데이터 제작　/　${a.group}</div>
  <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
  <div class="drawingControls">${views()}<button data-action="pdCompare">두 항목 비교 ↗</button></div>
  <div class="txStudy"><div>
  <div id="pdBoard">${prepressFrame(a,mode,true)}</div>
  <small>${a.use} 적용 예시입니다. 일부 AI 이미지를 사용했고, 오류와 색 차이는 이해를 돕기 위해 강조했습니다. 도판을 누르면 확대됩니다.</small>
  <div class="brandFiles">${file(a.src,'설정 예시')}${file(a.applied,'오류 예시')}<button data-action="pdNotes">검수 메모 복사</button></div>
  ${calculator(a)}<section class="txPalette"><h4>함께 확인할 항목</h4><button class="pdRelated" data-action="pdCompare">${get(a.peer).name} 비교 ↗</button></section></div>
  <div class="mtNotes"><section><h4>원리와 적용</h4><p>${a.desc}</p></section>
  <section><h4 class="pdGood">올바른 설정</h4><p>${a.make}</p></section>
  <section><h4 class="pdBad">잘못된 예시</h4><p>${a.wrong}</p></section>
  <section><h4>최종 확인</h4><p>${a.check}</p>${source(a)}</section></div></div>
  <div class="typeInfo brandInfo"><div class="txOptions"><h4>제작 방향</h4>
  ${colorSwitch('pdKind',Object.entries(prepressKinds),kind,'프롬프트 종류')}
  ${field(a.use)}<small id="pdTip"></small><button data-action="pdReset" id="pdReset" hidden>편집 내용 대신 현재 설정 적용</button></div>
  <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="11"></textarea>
  <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail PD')
  $('#prompt').oninput=()=>{drafts[kind]=$('#prompt').value;$('#pdReset').hidden=false}
  refresh()
 }
 function refresh(){
  let calc=''
  if(current.calc){
   const inputs=Array.from(document.querySelectorAll('.pdInputs input'))
   if(inputs.every(el=>el.value!==''&&el.validity.valid))calc=prepressCalcs[current.calc].result(inputs.map(el=>el.valueAsNumber))
   $('#pdResult').textContent=calc||'입력 범위를 확인하세요. 유효한 수치만 프롬프트에 반영됩니다.'
  }
  $('#prompt').value=drafts[kind]??prepressPrompt(current,kind,subject,spec,calc)
  $('#pdReset').hidden=drafts[kind]===undefined
  $('#pdTip').textContent=kind==='design'?'설정은 자동으로 반영됩니다. 직접 편집한 문장은 유지됩니다.':kind==='sample'?'오류가 보이는 부분과 원본 설정을 함께 첨부하세요.':'발주 사양과 납품용 PDF, 검사 보고서를 함께 첨부하세요.'
 }
 function guide(start){
  const a=get(start)||prepressPair?.[0]||prepressLibrary.find(x=>x.group===group)||prepressLibrary[0]
  const b=start?get(a.peer):prepressPair?.[1]||get(a.peer)
  if(!start&&!prepressPair){mode=prepressGallery;subject='';spec=''}
  const pick=(v,i)=>`<select id="pd${i}" aria-label="비교 항목 ${i}">${prepressLibrary.map(t=>`<option value="${t.id}" ${v===t?'selected':''}>${t.name}</option>`).join('')}</select>`
  return `<h3>두 항목 비교</h3><p>설정과 오류를 대조하고 두 항목을 함께 검수하는 프롬프트를 만들어 보세요.</p>
  <div class="txLab">${views()}<div class="ptPick">${pick(a,1)}${pick(b,2)}</div><div id="pdPair"></div>
  ${field('예) 현대미술 도록')}<div class="brandFiles"><button data-action="pdCopy">비교 프롬프트 복사</button><span id="pdStatus" aria-live="polite"></span></div></div>`
 }
 function compare(){
  prepressPair=[$('#pd1').value,$('#pd2').value].map(get)
  $('#pdPair').innerHTML=prepressPair.map(a=>`<div><button data-action="detail" data-id="${a.id}">${prepressFrame(a,mode)}<b>${a.name} ↗</b></button><p>${a.desc}</p><p><strong class="pdGood">설정</strong>　${a.make}</p><p><strong class="pdBad">오류</strong>　${a.wrong}</p><p>${a.check}</p>${source(a)}</div>`).join('')
  const same=prepressPair[0]===prepressPair[1]
  $('#pdStatus').textContent=same?'서로 다른 두 항목을 선택해 주세요.':''
  $('[data-action=pdCopy]').disabled=same
 }
 function change(el){
  if(el.id==='pd1'||el.id==='pd2'){compare();return}
  subject=$('#pdSubject').value.trim();spec=$('#pdSpec').value.trim()
  if($('#prompt'))refresh()
 }
 function handle(key,id,b){
  if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
  if(key==='pdView'){
   mode=id
   if($('#pdPair'))compare()
   else $('#pdBoard').innerHTML=prepressFrame(current,mode,true)
  }
  if(key==='pdKind'){kind=id;refresh()}
  if(key==='pdReset'){delete drafts[kind];refresh()}
  if(key==='pdList')copy(prepressList(group),'입고 체크리스트를 복사했어요.')
  if(key==='pdNotes')copy([current.name+' · '+(subject||current.use),spec,current.make,current.wrong,current.check,$('#pdResult')?.textContent,current.source].filter(Boolean).join('\n'),'검수 메모를 복사했어요.')
  if(key==='pdCompare')openGuide('prepress',current.id)
  if(key==='pdCopy')copy(`‘${subject||'현대미술 도록'}’ 인쇄 원고에 다음 두 항목을 함께 적용해 점검해줘.
${spec||'인쇄소 지침이 필요한 부분은 따로 표시해줘.'}
${prepressPair.map((a,i)=>`${i+1}. ${a.name} (${a.en}) — ${a.make} ${a.check}`).join('\n')}
각 오류가 어떻게 보이고 어느 단계에서 구별되는지 표로 비교해줘. 예시 수치보다 발주 사양을 우선하고 실제 파일을 확인할 수 없는 항목은 검사 방법을 알려줘.`)
 }
 return {detail,guide,compare,handle,change}
})()
