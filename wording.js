'use strict'
const wordingKinds={design:'문구 작성',sample:'지면과 화면 배치',fix:'원문 검토'}
const wordingModes={surface:'적용 예시',use:'수정 전후',both:'함께 보기'}
const wordingNote='가상의 편집 예시입니다. 해외 자료는 표현과 배치 참고용입니다. 게시 전 실제 조건과 권리 관계, 적용 지역·업종·매체의 기준을 확인하세요.'
function wordingPrompt(a,kind='design',subject='',spec=''){
 const lead=`‘${subject||a.use}’에 쓸 ${a.name} (${a.en}) 문구를 준비하고 있어.
${spec?'내가 제공한 조건과 원문 — '+spec:'대상과 조건, 승인된 원문은 먼저 질문해줘.'}
문구의 역할 — ${a.desc}
참고 구조
${a.template}
검토할 점 — ${a.check}`
 const note='확정된 사실과 승인된 표현을 보존하고, 없는 숫자나 권리 관계는 만들지 말고 [확인 필요]로 표시해줘. 법적 판단이 필요한 내용은 담당자에게 확인할 질문으로 남겨줘.'
 if(kind==='sample')return `${lead}
지면과 화면 배치를 설계해줘. ${a.layout}
제목, 핵심 조건, 세부 설명의 순서를 정하고 넓은 지면과 좁은 모바일 화면에서 줄바꿈과 강조가 어떻게 달라지는지 각각 텍스트 시안으로 보여줘. 잘리거나 접히는 경우도 점검해줘. ${note}`
 if(kind==='fix')return `${lead}
원문 검토를 도와줘. 원문이 없으면 내게 요청해줘.
${a.reason}
오해할 수 있는 표현, 누락된 정보, 대체 문장, 수정 이유를 표로 제시하고 승인 원문을 그대로 둬야 하는 부분은 별도로 표시해줘. ${note}`
 return `${lead}
쉽게 읽히는 한국어로 한눈에 읽는 버전과 상세 버전을 작성해줘. 축약하면서 빠뜨리면 안 되는 조건을 함께 표시해줘.
${a.layout}
${note}`
}
const wordingLibrary=wordingRows.map(([name,en,use,desc,layout,reason,before,example,template,check,peer,related,tags],i)=>{
 const no=i+1,num='LC'+String(no).padStart(3,'0')
 const lines=s=>s.replaceAll('~','\n')
 const a={id:'LC'+no,no,num,name,en,use,site:use,desc,layout,reason,before:lines(before),example:lines(example),template:lines(template),check,peer:'LC'+peer,related,source:wordingSources[i],org:wordingOrgs[i],group:wordingGroups[Math.floor(i/6)],src:'legalcopy/'+num+'.webp',applied:'legalcopy/'+num+'.svg'}
 a.tags=[tags,'안내 문구 카피라이팅 copywriting',layout,reason,before,example,template,check,a.org].join(' ')
 a.prompt=wordingPrompt(a);a.sample=wordingPrompt(a,'sample');a.fix=wordingPrompt(a,'fix')
 a.mix=`${name}의 역할을 고려해줘. ${layout} ${check} 확정되지 않은 사실은 [확인 필요]로 표시해줘.`
 return a
})
atlas.items.push(...wordingLibrary)
let wordingGallery='surface',wordingPair
const wordingIntro=()=>`<div><strong>${group||'리걸카피와 안내 문구 24편'}</strong><p>리걸카피는 고지의 목적, 파인프린트는 세부 조건의 표현 형식, 보일러플레이트는 문안의 반복 사용을 가리킵니다.</p></div>${button('guide','legalcopy','두 용어 비교','두 용어 비교 '+icon('arrow'))}`
const wordingPicker=()=>`<select id="wordingGallery" aria-label="안내 문구 도판 보기">${Object.entries(wordingModes).map(([k,v])=>`<option value="${k}" ${wordingGallery===k?'selected':''}>${v}</option>`).join('')}</select>`
function wordingFrame(a,mode='surface',zoomable=false){
 return `<span class="txPhotos ${mode}">${(mode==='both'?['surface','use']:[mode]).map(v=>{
  const pic=v==='surface',label=pic?a.use:'수정 전후'
  const img=`<img src="${pic?a.src:a.applied}" alt="${esc(pic?a.use+' · '+a.example:'수정 전 '+a.before+' / 개선 예 '+a.example)}" loading="${zoomable?'eager':'lazy'}" width="720" height="720">`
  return zoomable?`<button data-action="zoom" data-id="${a.id}" aria-label="${label} 확대">${img}<span>${label} ${icon('zoom')}</span></button>`:img
 }).join('')}</span>`
}
const wordingStudio=(()=>{
 let mode='both',kind='design',subject='',spec='',drafts={}
 const source=a=>`<a class="pmLink" href="${esc(a.source)}" target="_blank" rel="noopener noreferrer">${esc(a.org)} · 참고 자료 ↗</a>`
 const views=()=>colorSwitch('lcView',Object.entries(wordingModes),mode,'이미지 보기')
 const field=ph=>`<label class="txField">적용 대상<input id="lcSubject" maxlength="100" placeholder="${ph}" value="${esc(subject)}" autocomplete="off"></label><label class="txField">확정된 조건 또는 검토할 원문<textarea id="lcSpec" rows="4" maxlength="2000" placeholder="매체와 독자, 반드시 포함할 내용이나 고치고 싶은 문장을 입력하세요.">${esc(spec)}</textarea></label>`
 const file=(path,label)=>`<a download="${path.split('/').pop()}" href="${globalThis.wordingDownloads?.[path]||path}">${label} ↓</a>`
 const sample=a=>`<p class="lcText"><strong class="lcCon">수정 전</strong>${esc(a.before)}</p><p class="lcText"><strong class="lcPro">개선 예문</strong>${esc(a.example)}</p>`
 function detailView(a,heading){
  if(guideTab!=='legalcopy'||!wordingPair?.includes(a)){mode='both';subject='';spec=''}
  kind='design';drafts={}
  show(`<div class="drawingSheet info">
  <div class="tag">리걸카피와 안내 문구　/　${a.group}</div>
  <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
  <div class="drawingControls">${views()}<button data-action="lcCompare">두 용어 비교 ↗</button></div>
  <div class="txStudy"><div>
  <div id="lcBoard">${wordingFrame(a,mode,true)}</div>
  <small>${wordingNote}</small>
  <div class="brandFiles">${file(a.src,'시안 WebP')}${file(a.applied,'수정 전후 SVG')}<button data-action="lcNotes">검수 메모 복사</button></div>
  <section class="txPalette"><h4>문구 틀</h4><p class="lcText">${esc(a.template)}</p><div class="brandFiles"><button data-action="lcTemplate">${icon('copy')} 문구 틀 복사</button></div></section>
  <section class="txPalette"><h4>배치와 가독성</h4><p>${a.layout}</p></section>
  </div><div class="mtNotes"><section><h4>뜻과 쓰임</h4><p>${a.desc}</p></section>
  <section><h4>${a.use}</h4>${sample(a)}
  <div class="brandFiles"><button data-action="lcExample">${icon('copy')} 예문 복사</button></div>
  <p>${a.reason}</p></section>
  <section><h4>게시 전 확인</h4><p>${a.check}</p>
  ${source(a)}<button class="lcLink" data-action="lcRelated" data-id="${a.related}">${get(a.related).name} 함께 보기 ↗</button></section></div></div>
  <div class="typeInfo brandInfo"><div class="txOptions"><h4>제작 방향</h4>
  ${colorSwitch('lcKind',Object.entries(wordingKinds),kind,'프롬프트 종류')}
  ${field(a.use)}<small id="lcTip"></small><button data-action="lcReset" id="lcReset" hidden>편집 내용 대신 현재 설정 적용</button></div>
  <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="12"></textarea>
  <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail LC')
  $('#prompt').oninput=()=>{drafts[kind]=$('#prompt').value;$('#lcReset').hidden=false}
  refresh()
 }
 function refresh(){
  $('#prompt').value=drafts[kind]??wordingPrompt(current,kind,subject,spec)
  $('#lcReset').hidden=drafts[kind]===undefined
  $('#lcTip').textContent=kind==='design'?'입력한 조건으로 문구를 요청합니다. 직접 편집한 문장은 유지됩니다.':kind==='sample'?'지면과 모바일 화면에 맞는 배치를 요청합니다.':'개인정보와 내부 기밀을 지운 원문을 입력하세요.'
 }
 function guide(start){
  const a=get(start)||wordingPair?.[0]||wordingLibrary.find(x=>x.group===group)||wordingLibrary[0]
  const b=start?get(a.peer):wordingPair?.[1]||get(a.peer)
  if(!start&&!wordingPair){mode=wordingGallery;subject='';spec=''}
  const pick=(v,i)=>`<select id="lc${i}" aria-label="비교 용어 ${i}">${wordingLibrary.map(t=>`<option value="${t.id}" ${v===t?'selected':''}>${t.name}</option>`).join('')}</select>`
  return `<h3>두 용어 비교</h3><p>‘첫 주문에만 적용’은 혜택의 조건을 밝히는 리걸카피입니다. 세부 조건란에 작게 넣으면 파인프린트, 여러 광고에 동일한 승인 문안으로 쓰면 보일러플레이트이기도 합니다. 중요한 제한은 혜택 가까이에 잘 보이게 두세요.</p>
  <div class="txLab">${views()}<div class="ptPick">${pick(a,1)}${pick(b,2)}</div><div id="lcPair"></div>
  <small>${wordingNote}</small>${field('비워 두면 왼쪽 예시를 사용합니다')}<div class="brandFiles"><button data-action="lcCopy">비교 프롬프트 복사</button><span id="lcStatus" aria-live="polite"></span></div></div>`
 }
 function compare(){
  wordingPair=[$('#lc1').value,$('#lc2').value].map(get)
  $('#lcPair').innerHTML=wordingPair.map(a=>`<div><button data-action="detail" data-id="${a.id}">${wordingFrame(a,mode)}<b>${a.name} ↗</b></button><p>${a.desc}</p>${sample(a)}<p>${a.layout}</p>${source(a)}</div>`).join('')
  const same=wordingPair[0]===wordingPair[1]
  $('#lcStatus').textContent=same?'서로 다른 두 용어를 선택해 주세요.':''
  $('[data-action=lcCopy]').disabled=same
 }
 function change(el){
  if(el.id==='lc1'||el.id==='lc2'){compare();return}
  subject=$('#lcSubject').value.trim();spec=$('#lcSpec').value.trim()
  if($('#prompt'))refresh()
 }
 function handle(key,id,b){
  if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
  if(key==='lcView'){
   mode=id
   if($('#lcPair'))compare()
   else $('#lcBoard').innerHTML=wordingFrame(current,mode,true)
  }
  if(key==='lcKind'){kind=id;refresh()}
  if(key==='lcReset'){delete drafts[kind];refresh()}
  if(key==='lcExample')copy(current.example,'개선 예문을 복사했어요.')
  if(key==='lcTemplate')copy(current.template,'문구 틀을 복사했어요.')
  if(key==='lcNotes')copy([current.name+' · '+(subject||current.use),spec,current.desc,current.layout,current.check,current.source].filter(Boolean).join('\n'),'검수 메모를 복사했어요.')
  if(key==='lcRelated')detail(get(id),[current,get(id)])
  if(key==='lcCompare')openGuide('legalcopy',current.id)
  if(key==='lcCopy')copy(`‘${subject||wordingPair[0].use}’에 두 용어를 어떻게 적용할지 검토해줘.
${spec||'확정된 조건이 없다면 먼저 질문해줘.'}
${wordingPair.map((a,i)=>`${i+1}. ${a.name} (${a.en}) — ${a.desc} ${a.layout}`).join('\n')}
목적, 노출 위치, 한 문장 예시와 검수 항목을 비교하고 한 문구에 두 역할이 겹치는지 설명해줘. 관련 없는 용어는 그 이유를 알려줘. 사실과 수치를 임의로 만들지 말고 법적 판단이 필요한 내용은 질문으로 남겨줘.`)
 }
 return {detail:detailView,guide,compare,handle,change}
})()
