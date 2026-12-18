'use strict'
const textureModes={surface:'표면',use:'적용 예시',both:'함께 보기'}
const textureKinds={design:'제품 시안',sample:'표면 이미지',fix:'결과 수정'}
const textureLabels=['paper 지류','fabric textile 직물 천 원단 섬유 패브릭','leather 피혁','metal 금속 재질','wood timber 목재 원목','stone 석재 석질']
function texturePrompt(a,kind='design',subject=''){
 const surface=`${a.name} (${a.en}).\n${a.desc}`
 const base=a.colors.slice(0,3).join(' '),accents=a.colors.slice(3).join(' ')
 if(kind==='sample')return `${a.name} 표면을 가까이서 촬영한 정사각형 텍스처 이미지를 만들어줘.
${a.desc}
카메라는 평면에 수직으로 두고 화면 끝까지 같은 재질로 채워줘. ${a.flatLight}
어두운 부분에서 밝은 부분까지 ${base}를 참고해줘. 표면 전체에 초점을 맞추고 물체의 외곽, 글자, 손, 배경은 제외해줘. 규칙적으로 반복되는 복제 자국이 없는지 확인해줘.`
 if(kind==='fix')return `첨부한 작업에서 ${a.name}의 질감이 설득력 있게 보이는지 점검해줘.
${a.desc}
표면의 결 방향과 입자 크기, 반사광의 폭을 따로 보고 어색한 부분을 위치별로 알려줘. ${a.light} 이 기준을 적용하고 원래 구도와 색은 유지하는 수정 프롬프트를 작성해줘.`
 const use=subject||a.use
 const plan=use===a.use?a.make:'형태의 굴곡과 이음새에 맞춰 결 방향을 조절하고 실제 물체의 크기에 비례해 표면 입자와 요철을 표현해줘.'
 return `‘${use}’ 디자인을 위한 사실적인 클로즈업 시안을 만들어줘. 주재료는 ${surface}
${plan}
${a.light}
재질의 어두운 톤, 중간 톤, 밝은 톤은 ${base}를 기준으로 잡고 주변과 작은 디테일에는 ${accents}를 절제해 사용해줘.
재질이 보이는 가까운 부분과 전체 형태를 함께 알아볼 수 있게 구성해줘. 상표와 글자는 제외하고 원본 디자인으로 제작해줘.`
}
const textureLibrary=textureRows.map(([name,en,tags,use,desc,light,make,org,look,accent,peer],i)=>{
 const no=i+1,num='TX'+String(no).padStart(3,'0'),group=textureGroups[Math.floor(i/6)]
 const a={id:'TX'+no,no,num,name,en,group,use,site:use,desc,light,make,org,look,source:textureSources[i],peer:'TX'+peer,
  src:'textures/'+num+'.webp',applied:'textures/'+num+'-use.webp',colors:(textureTones[i]+' '+accent).split(' ').map(x=>'#'+x)}
 a.flatLight=[
  '부드러운 옆빛을 낮게 비춰 섬유가 드러나게 하고 종이의 가장 밝은 부분까지 결을 유지해줘.',
  '실의 방향을 가로지르는 넓은 측광을 두고 실 사이의 작은 그늘과 가장 밝은 섬유를 함께 살려줘.',
  '사선에서 들어오는 긴 광원을 써서 기모나 가죽 표면의 돌기, 마감에 따른 광택을 구분해줘.',
  '큰 흰 반사판과 어두운 면을 양쪽에 놓고 가공 방향에 따라 반사가 모이거나 흩어지는 모습을 보여줘.',
  '나뭇결과 입자를 비스듬히 가로지르는 부드러운 빛을 두고 작은 홈과 넓은 색 띠를 구분해줘.',
  '넓은 옆빛을 써서 돌의 무늬와 실제로 패인 부분의 음영이 구분되게 해줘.'
 ][Math.floor(i/6)]
 a.prompt=texturePrompt(a)
 a.sample=texturePrompt(a,'sample')
 a.fix=texturePrompt(a,'fix')
 a.mix=`${name}(${en})의 재질감을 살려줘. ${desc} ${light}`
 a.tags=[tags,textureLabels[Math.floor(i/6)],'texture material 텍스쳐 텍스처 질감 재료 소재 재질 표면',org,look,a.colors.join(' ')].join(' ')
 return a
})
atlas.items.push(...textureLibrary)
let textureGallery='surface',texturePair
const textureIntro=()=>`<div><strong>${group||'텍스처와 질감 36편'}</strong><p>${group?'표면을 확대하고 실제 디자인 사례와 비교해 보세요.':'여섯 소재를 결, 빛, 색으로 살펴봅니다. 함께 보기를 고르면 표면과 적용 예시가 나란히 보입니다.'}</p></div>${button('guide','textures','두 질감 비교','두 질감 비교 '+icon('arrow'))}`
const texturePicker=()=>`<select id="textureGallery" aria-label="질감 도판 보기">${Object.entries(textureModes).map(([k,v])=>`<option value="${k}" ${textureGallery===k?'selected':''}>${v}</option>`).join('')}</select>`
function textureFrame(a,mode='surface',zoomable=false){
 const shots=mode==='both'?['surface','use']:[mode]
 return `<span class="txPhotos ${mode}">${shots.map(v=>{
  const src=v==='use'?a.applied:a.src,label=v==='use'?a.use:a.name+' 표면'
  const img=`<img src="${src}" alt="${label}" loading="${zoomable?'eager':'lazy'}" width="492" height="492">`
  return zoomable?`<button data-action="zoom" data-id="${a.id}" aria-label="${label} 확대">${img}<span>${label} ${icon('zoom')}</span></button>`:img
 }).join('')}</span>`
}
const textureStudio=(()=>{
 let mode='both',kind='design',subject='',drafts={}
 const source=a=>`<a class="pmLink" href="${esc(a.source)}" target="_blank" rel="noopener noreferrer">${esc(a.org)} ↗</a>`
 const views=()=>colorSwitch('txView',Object.entries(textureModes),mode,'이미지 보기')
 const field=ph=>`<label class="txField">적용 대상<input id="txSubject" maxlength="80" placeholder="${ph}" value="${esc(subject)}" autocomplete="off"></label>`
 const swatches=a=>`${infoSwatches(a)}<small>앞 세 색은 표면 이미지의 암부·중간·명부에서 추출했고 뒤 두 색은 추천 배색입니다.</small>`
 function detailView(a,heading){
  if(guideTab!=='textures'||!texturePair?.includes(a)){mode='both';subject=''}
  kind='design';drafts={}
  show(`<div class="drawingSheet info">
  <div class="tag">텍스처와 질감　/　${a.group}</div>
  <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
  <div class="drawingControls">${views()}<button data-action="txCompare">두 질감 비교 ↗</button></div>
  <div class="txStudy"><div>
  <div id="txBoard">${textureFrame(a,mode,true)}</div>
  <small>표면과 적용 예시는 AI로 제작한 학습용 이미지입니다. 사진을 누르면 확대됩니다.</small>
  <div class="brandFiles"><a download="${a.num}-surface.webp" href="${globalThis.textureDownloads?.[a.src]||a.src}">표면 WebP ↓</a><a download="${a.num}-use.webp" href="${globalThis.textureDownloads?.[a.applied]||a.applied}">적용 예시 WebP ↓</a><button data-action="txColors">배색 복사</button></div>
  <section class="txPalette"><h4>시안 배색</h4>${swatches(a)}</section></div>
  <div class="mtNotes"><section><h4>표면의 특징</h4><p>${a.desc}</p></section>
  <section><h4>빛과 촬영</h4><p>${a.light}</p></section>
  <section><h4>${a.use}에 적용하기</h4><p>${a.make}</p></section>
  <section><h4>실제 디자인 사례</h4>${source(a)}<p>${a.look}</p></section></div></div>
  <div class="typeInfo brandInfo"><div class="txOptions"><h4>제작 방향</h4>
  ${colorSwitch('txKind',Object.entries(textureKinds),kind,'프롬프트 종류')}
  ${field(a.use)}<small id="txTip"></small><button data-action="txReset" id="txReset" hidden>편집 내용 대신 현재 설정 적용</button></div>
  <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="11"></textarea>
  <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail TX')
  $('#prompt').oninput=()=>{drafts[kind]=$('#prompt').value;$('#txReset').hidden=false}
  refresh()
 }
 function refresh(){
  $('#prompt').value=drafts[kind]??texturePrompt(current,kind,subject)
  $('#txReset').hidden=drafts[kind]===undefined
  $('.txField').hidden=kind!=='design'
  $('#txTip').textContent=kind==='design'?'다른 물건에 이 질감을 입혀 보세요. 대상은 프롬프트에만 반영되며 직접 편집한 문장은 유지됩니다.':kind==='sample'?'물체와 배경 없이 표면 자체를 만드는 프롬프트입니다.':'검토할 시안과 함께 사용하세요.'
 }
 function guide(start){
  const a=get(start)||texturePair?.[0]||textureLibrary.find(x=>x.group===group)||textureLibrary[0]
  const b=start?get(a.peer):texturePair?.[1]||get(a.peer)
  if(!start&&!texturePair){mode=textureGallery;subject=''}
  const pick=(v,i)=>`<select id="tx${i}" aria-label="비교 소재 ${i}">${textureLibrary.map(t=>`<option value="${t.id}" ${v===t?'selected':''}>${t.name}</option>`).join('')}</select>`
  return `<h3>두 질감 비교</h3><p>같은 대상에 서로 다른 소재를 적용하는 비교 프롬프트를 만들어 보세요. 도판을 누르면 해당 항목이 열립니다.</p>
  <div class="txLab">${views()}<div class="ptPick">${pick(a,1)}${pick(b,2)}</div><div id="txPair"></div>
  ${field('예) 테이블 조명')}<div class="brandFiles"><button data-action="txCopy">비교 프롬프트 복사</button><span id="txStatus" aria-live="polite"></span></div></div>`
 }
 function compare(){
  texturePair=[$('#tx1').value,$('#tx2').value].map(get)
  $('#txPair').innerHTML=texturePair.map(a=>`<div><button data-action="detail" data-id="${a.id}">${textureFrame(a,mode)}<b>${a.name} ↗</b></button><p>${a.desc}</p>${infoSwatches(a)}<p>${a.light}</p>${source(a)}</div>`).join('')
  const same=texturePair[0]===texturePair[1]
  $('#txStatus').textContent=same?'서로 다른 두 소재를 선택해 주세요.':''
  $('[data-action=txCopy]').disabled=same
 }
 function change(el){
  if(el.id!=='txSubject'){compare();return}
  subject=el.value.trim()
  if($('#prompt'))refresh()
 }
 function handle(key,id,b){
  if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
  if(key==='txView'){
   mode=id
   if($('#txPair'))compare()
   else $('#txBoard').innerHTML=textureFrame(current,mode,true)
  }
  if(key==='txKind'){kind=id;refresh()}
  if(key==='txReset'){delete drafts[kind];refresh()}
  if(key==='txColors')copy(current.colors.join(' '),'배색을 복사했어요.')
  if(key==='txCompare')openGuide('textures',current.id)
  if(key==='txCopy')copy(`‘${subject||'테이블 조명'}’에 두 소재를 각각 적용한 시안을 같은 크기로 나란히 만들어줘. 제품 형태, 카메라 각도, 배경과 광원 위치는 고정해줘.
${texturePair.map((a,i)=>`${i+1}안 · ${a.name} (${a.en}) — ${a.desc} 재질의 명암 참고색은 ${a.colors.slice(0,3).join(' ')}.`).join('\n')}
같은 위치의 표면을 확대해 함께 보여주고 결의 방향, 요철의 크기, 빛이 반사되는 폭이 어떻게 달라지는지 설명해줘.`)
 }
 return {detail:detailView,guide,compare,handle,change}
})()
