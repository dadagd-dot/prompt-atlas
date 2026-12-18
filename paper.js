'use strict'
const paperModes={surface:'표면 확대',use:'적용 예시',both:'함께 보기'}
const paperKinds={design:'디자인 시안',sample:'제작 의뢰서',fix:'인쇄 전 점검'}
function paperPrompt(a,kind='design',subject='',weight=a.gsm){
 const use=subject||a.use
 const spec=`${a.name} (${a.en}) ${weight} g/㎡ · 참고 제품 ${a.org}`
 const info=`표면 — ${a.surface}
인쇄 — ${a.print}
후가공 — ${a.finish}`
 if(kind==='sample')return `‘${use}’ 인쇄소용 제작 의뢰서 초안을 만들어줘.
후보 용지 — ${spec}
${info}
위 예시를 실제 용도에 맞게 조정하고 이 평량이 적합한 이유와 한계를 설명해줘. 판형과 전개 크기, 수량, 인쇄 면수와 색 수, 원지 색상과 결 방향, 가공 순서와 납기 중 미정 사항은 비워 둬. 선택 평량과 색상의 공급 여부, 실측 두께, 기기 호환성, 대체지와 실물 교정 비용을 확인할 질문으로 정리해줘.`
 if(kind==='fix')return `‘${use}’의 첨부 원고를 ${spec} 기준으로 점검해줘.
${info}
검수할 때 참고할 예시 — ${a.check}
종이 바탕색, 비침, 작은 글자, 잉크 묻어남, 접지와 가공 영역을 원고에 맞게 검토해줘. 파일에서 확인한 문제와 실제 종이에 시험해야 할 사항을 분리하고 각각 확인 위치와 수정안을 적어줘. 원고나 인쇄소 기준이 없으면 먼저 요청해줘.`
 return `‘${use}’의 인쇄물 디자인 시안을 실제 제품 사진처럼 만들어줘.
용지 — ${spec}
${a.surface}
${use===a.use?'':'다음은 '+a.use+'에 쓴 원리야. 새 대상에 맞게 형태와 그래픽을 바꿔 적용해줘. '}${a.make}
완성품의 사선 구도와 종이 표면을 확대한 사진을 같은 조명에서 나란히 보여줘. 용지 자체의 색과 잉크가 얹힌 면을 구별하고 평량만으로 두께를 단정하지 마. 과장된 결이나 가짜 상표는 빼줘.
화면 배색 참고 — ${a.colors.join(' ')}
이 시안의 인쇄와 후가공을 위한 주의점을 사진 아래에 따로 정리해줘. ${a.print} ${a.finish}`
}
const paperLibrary=paperRows.map(([name,en,tags,use,desc,surface,weights,selected,print,finish,check,make,org,peer],i)=>{
 const no=i+1,num='PS'+String(no).padStart(3,'0'),gsm=Number(selected)
 const a={id:'PS'+no,no,num,name,en,group:paperGroups[Math.floor(i/6)],use,site:use+' · '+gsm+' g/㎡ 예시',desc,surface,weights:weights.split(' ').map(Number),gsm,print,finish,check,make,org,source:paperSources[i],example:paperExamples[no],peer:'PS'+peer,
 src:'papers/'+num+'.webp',applied:'papers/'+num+'-use.webp',colors:paperTones[i].split(' ').map(x=>'#'+x)}
 a.prompt=paperPrompt(a)
 a.sample=paperPrompt(a,'sample')
 a.fix=paperPrompt(a,'fix')
 a.mix=`${name} (${en}) ${gsm} g/㎡를 후보로 검토해줘. ${surface} ${print} ${finish}`
 a.tags=[tags,'paper stock printing 인쇄 용지 종이 지류 평량',org,check,a.colors.join(' ')].join(' ')
 return a
})
atlas.items.push(...paperLibrary)
const paperWeightToken=t=>/^(\d+(?:\.\d+)?)(?:gsm|gm²|gm2|g㎡|g|그램|그람)?$/.exec(t)?.[1]
function paperQueryWeight(a){
 const w=query.value.trim().split(/\s+/).map(t=>Number(paperWeightToken(clean(t)))).find(n=>a.weights.includes(n))
 return w??a.gsm
}
let paperGallery='use',paperPair
const paperIntro=()=>`<div><strong>${group||'인쇄용 종이 36종'}</strong><p>평량은 1㎡당 종이 무게입니다. 240g처럼 평량으로 검색하거나 두 종이의 표면과 가공 조건을 비교해 보세요.</p></div>${button('guide','papers','두 종이 비교','두 종이 비교 '+icon('arrow'))}`
const paperPicker=()=>`<select id="paperGallery" aria-label="종이 도판 보기">${Object.entries(paperModes).map(([k,v])=>`<option value="${k}" ${paperGallery===k?'selected':''}>${v}</option>`).join('')}</select>`
function paperFrame(a,mode='use',zoomable=false){
 const shots=mode==='both'?['surface','use']:[mode]
 return `<span class="txPhotos ${mode}">${shots.map(v=>{
  const src=v==='use'?a.applied:a.src,label=v==='use'?a.use:a.name+' 표면'
  const img=`<img src="${src}" alt="${esc(label+' · '+(v==='use'?a.make:a.surface))}" loading="${zoomable?'eager':'lazy'}" width="492" height="492">`
  return zoomable?`<button data-action="zoom" data-id="${a.id}" aria-label="${label} 확대">${img}<span>${label} ${icon('zoom')}</span></button>`:img
 }).join('')}</span>`
}
const paperStudio=(()=>{
 let mode='both',kind='design',subject='',drafts={}
 const link=(url,label)=>`<a class="pmLink" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`
 const source=a=>link(a.source,a.org)+(a.example?'<br>'+link(a.example[1],a.example[0]):'')
 const views=()=>colorSwitch('psView',Object.entries(paperModes),mode,'이미지 보기')
 const field=ph=>`<label class="txField">적용 대상<input id="psSubject" maxlength="80" placeholder="${ph}" value="${esc(subject)}" autocomplete="off"></label>`
 const options=a=>a.weights.map(w=>`<option ${w===paperQueryWeight(a)?'selected':''} value="${w}">${w} g/㎡</option>`).join('')
 const weights=a=>a.weights.join(' · ')+' g/㎡'
 function detailView(a,heading){
  if(guideTab!=='papers'||!paperPair?.includes(a)){mode='both';subject=''}
  kind='design';drafts={}
  show(`<div class="drawingSheet info">
  <div class="tag">인쇄용 종이　/　${a.group}</div>
  <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
  <div class="drawingControls">${views()}<button data-action="psCompare">두 종이 비교 ↗</button></div>
  <div class="txStudy"><div>
  <div id="psBoard">${paperFrame(a,mode,true)}</div>
  <small>표면과 적용 예시는 AI로 만든 학습용 시안입니다. 실제 색과 촉감은 종이 견본에서 확인하세요.</small>
  <div class="brandFiles"><a download="${a.num}-surface.webp" href="${globalThis.paperDownloads?.[a.src]||a.src}">표면 WebP ↓</a><a download="${a.num}-use.webp" href="${globalThis.paperDownloads?.[a.applied]||a.applied}">적용 예시 WebP ↓</a><button data-action="psColors">배색 복사</button></div>
  <section class="txPalette bdBuild"><h4>표면 질감</h4><p>${a.surface}</p></section>
  <section class="txPalette"><h4>적용 시안 배색</h4>${infoSwatches(a)}<small>시안에서 추출한 화면용 HEX입니다.</small></section></div>
  <div class="mtNotes"><section><h4>종이의 특징</h4><p>${a.desc}</p></section>
  <section><h4>${a.use}에 적용하기</h4><p>${a.make}</p></section>
  <section><h4>평량 예시</h4><p>${weights(a)}</p>${source(a)}<small>제품군에서 확인한 예시입니다. 색상별 재고와 두께는 인쇄소에 확인하세요.</small></section>
  <section><h4>인쇄와 후가공</h4><p><b>인쇄</b>　${a.print}</p><p><b>후가공</b>　${a.finish}</p><p><b>실물 검수</b>　${a.check}</p></section></div></div>
  <div class="typeInfo brandInfo"><div class="txOptions"><h4>제작 방향</h4>
  ${colorSwitch('psKind',Object.entries(paperKinds),kind,'프롬프트 종류')}
  ${field(a.use)}
  <label class="txField">적용 평량<select id="psWeight">${options(a)}</select></label>
  <small id="psTip"></small><button data-action="psReset" id="psReset" hidden>편집 내용 대신 현재 설정 적용</button>
  <section class="txPalette"><h4>종이 무게 계산</h4>
  <div class="psCalc"><select id="psArea" aria-label="용지 한 장 크기"><option value="62370">A4 · 210 × 297 mm</option><option value="31080">A5 · 148 × 210 mm</option><option value="15540">A6 · 105 × 148 mm</option><option value="124740">A3 · 297 × 420 mm</option><option value="4500">명함 · 90 × 50 mm</option></select>
  <label><input id="psCount" type="number" value="1" min="1" max="1000000" step="1" aria-label="종이 장수"> 장</label></div>
  <output id="psMass" aria-live="polite"></output><small>선택한 평량과 크기로 계산한 종이 무게입니다. 잉크·추가 코팅·제본재는 제외합니다.</small></section></div>
  <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="14"></textarea>
  <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail PS')
  $('#prompt').oninput=()=>{drafts[kind]=$('#prompt').value;$('#psReset').hidden=false}
  refresh()
 }
 function mass(){
  const count=$('#psCount').valueAsNumber
  const grams=Number($('#psWeight').value)*Number($('#psArea').value)*count/1e6
  $('#psMass').textContent=!Number.isInteger(count)||count<1||count>1e6?'1~1,000,000 사이의 장수를 입력하세요.':'약 '+grams.toLocaleString('ko-KR',{maximumFractionDigits:2})+' g'
 }
 function refresh(){
  mass()
  $('#prompt').value=drafts[kind]??paperPrompt(current,kind,subject,$('#psWeight').value)
  $('#psReset').hidden=drafts[kind]===undefined
  $('#psTip').textContent='대상과 평량은 프롬프트에 반영됩니다. 직접 편집한 문장은 유지됩니다.'
 }
 function guide(start){
  const a=get(start)||paperPair?.[0]||paperLibrary.find(x=>x.group===group)||paperLibrary[0]
  const b=start?get(a.peer):paperPair?.[1]||get(a.peer)
  if(!start&&!paperPair){mode='surface';subject=''}
  const pick=(v,i)=>`<select id="ps${i}" aria-label="비교할 종이 ${i}">${paperLibrary.map(t=>`<option value="${t.id}" ${v===t?'selected':''}>${t.name}</option>`).join('')}</select>`
  return `<h3>두 종이 비교</h3><p>같은 인쇄물에 적용할 때 달라지는 표면과 제작 조건을 살펴보세요. 이미지는 AI로 만든 예시입니다.</p>
  <div class="txLab">${views()}<div class="ptPick">${pick(a,1)}${pick(b,2)}</div><div id="psPair"></div>
  ${field('예) 전시 초대장')}<div class="brandFiles"><button data-action="psCopy">비교 프롬프트 복사</button><span id="psStatus" aria-live="polite"></span></div></div>`
 }
 function compare(){
  paperPair=[$('#ps1').value,$('#ps2').value].map(get)
  $('#psPair').innerHTML=paperPair.map(a=>`<div><button data-action="detail" data-id="${a.id}">${paperFrame(a,mode)}<b>${a.name} ↗</b></button><p>${a.surface}</p><p><strong>평량 예시</strong><br>${weights(a)}</p><p><strong>인쇄</strong>　${a.print}</p><p><strong>후가공</strong>　${a.finish}</p>${source(a)}</div>`).join('')
  const same=paperPair[0]===paperPair[1]
  $('#psStatus').textContent=same?'서로 다른 두 종이를 선택해 주세요.':''
  $('[data-action=psCopy]').disabled=same
 }
 function change(el){
  if(el.id==='ps1'||el.id==='ps2'){compare();return}
  if(el.id==='psArea'||el.id==='psCount'){mass();return}
  if(el.id==='psSubject')subject=el.value.trim()
  if($('#prompt'))refresh()
 }
 function handle(key,id,b){
  if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
  if(key==='psView'){
   mode=id
   if($('#psPair'))compare()
   else $('#psBoard').innerHTML=paperFrame(current,mode,true)
  }
  if(key==='psKind'){kind=id;refresh()}
  if(key==='psReset'){delete drafts[kind];refresh()}
  if(key==='psColors')copy(current.colors.join(' '),'배색을 복사했어요.')
  if(key==='psCompare')openGuide('papers',current.id)
  if(key==='psCopy')copy(`‘${subject||'전시 초대장'}’에 같은 원고를 인쇄한 시안을 같은 조명과 크기로 나란히 보여줘.
${paperPair.map((a,i)=>`${i+1}안 · ${a.name} (${a.en}) — ${a.surface} 참고 평량 ${weights(a)}. ${a.print} ${a.finish}`).join('\n')}
바탕색과 잉크의 대비, 반사광, 촉감, 비침과 접힘을 비교하고 위 용도에 맞는 평량을 각 목록에서 골라 이유를 설명해줘. 두께와 재고 등 실물이나 인쇄사 확인이 필요한 내용은 별도로 적어줘.`)
 }
 return {detail:detailView,guide,compare,handle,change}
})()
