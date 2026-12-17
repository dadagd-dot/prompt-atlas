'use strict'
let netGallery=false,packFace=-1,packPlain=false
const packCaution='학습용 가상 브랜드 시안입니다. 치수와 후가공은 예시이며 실제 인쇄 전에는 제작사 칼선에 맞춰 두께, 접힘 여유, 도련과 접합 폭을 조정하세요.'
const packStages=['구조 설계','그래픽 배치','조립 검토']
function packIntro(){
 return `<div><strong>펼친 면에서 입체로</strong><p>가상 브랜드 시안과 전개도를 비교하고, 기법별 제작 과정과 실제 사례를 확인하세요.</p></div><div class="layoutTools"><button data-action="netGallery" aria-pressed="${netGallery}">${netGallery?'완성 시안 보기':'전개도 보기'}</button>${button('guide','pack','단상자 치수 조절','패키지 실험 '+icon('arrow'))}</div>`
}
function packLegend(a){
 return `<div class="packLegend"><span>재단</span>${['tube','pouch'].includes(a.kind)?'':'<span class="fold">접기</span>'}<span class="bond">${a.kind==='pouch'?'열접합':'접착'}</span>${[26,27,29].includes(a.no)?'<span class="extra">'+(a.no===26?'지퍼':a.no===29?'절취 방향':'절취선')+'</span>':''}</div>`
}
function packDiagram(a,id){
 if(id==='studio'||id==='stage2')return packArt.studio(a,id==='studio'?packFace:-1)
 return packArt.net(a,id==='net'?packPlain:id==='stage0',id==='net'?packFace:-1)
}
function packDetail(a,heading){
 packFace=-1;packPlain=false
 const faces=[[-1,'전체'],...packArt.pickNames(a).map((n,i)=>[i,n])]
 const note={tube:'둘레 라벨과 윗면 스티커',pouch:'앞뒷장과 가장자리 실링',sleeve:'종이 띠지만 표시',hang:'본체와 별도 걸이 탭',drawer:'겉 슬리브와 안쪽 받침',lid:a.no===31?'덮개 겉면과 받침 안면':'덮개와 받침'}[a.kind]||packTypes[a.kind]
 show(`<div class="drawingSheet info">
 <div class="tag">패키지 디자인　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls">${colorSwitch('packFace',faces,-1,'전개도에서 강조할 면')}${colorSwitch('packPlain',[['art','인쇄 도안'],['plain','구조선만']],'art','전개도 표시')}</div>
 <div class="drawingPreview packPair">${[['studio',esc(a.logo.brand)+'　/　'+a.use],['net','전개도　/　'+note]].map(([id,label])=>`<figure><figcaption>${label}</figcaption><button class="drawingZoom packCanvas" data-action="packZoom" data-id="${id}" aria-label="${label} 확대">${packDiagram(a,id)}${icon('zoom')}</button></figure>`).join('')}</div>
 <div class="packSpecs"><span>${a.spec} mm</span>${packLegend(a)}</div>
 <div class="brandFiles"><button data-action="savePack" data-id="art">전개도 SVG ↓</button><button data-action="savePack" data-id="plain">구조선 SVG ↓</button><button data-action="packLogo">${esc(a.logo.brand)} 로고 제작 과정 ↗</button></div>
 <div class="packCopy"><h4>${packTypes[a.kind]}</h4><p>${a.desc}</p>${links([["실제 사례　/　"+a.example[0],a.example[1]]])}</div>
 <h4>제작 과정</h4>
 <section class="packSteps">${a.steps.map((s,i)=>`<button data-action="packZoom" data-id="stage${i}">${packDiagram(a,'stage'+i)}<span><b>0${i+1}　${packStages[i]}</b>${s}</span></button>`).join('')}</section>
 <div class="typeInfo brandInfo"><div><h4>패키지 배색</h4>
 <div class="brandSwatches">${a.colors.slice(0,3).map((c,i)=>button('chip',c,c+' 복사',`<i style="background:${c}"></i>${['바탕','기본','강조'][i]} <code>${c}</code>`)).join('')}</div>
 ${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="7">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div>
 <div class="links"><button data-action="mix">프롬프트 조합 열기 ↗</button><small>${packCaution}</small></div></div>`,heading,'detail K')
}
function packGuide(){
 return `<h3>패키지 실험</h3><p>맞뚜껑 단상자의 폭, 깊이와 높이를 바꿔 보세요. 두 덮개가 붙는 위치와 펼쳤을 때 필요한 종이의 크기를 비교할 수 있습니다.</p>
 <div class="packLab logoLab"><div><select aria-label="단상자 구조"><option value="straight">스트레이트 턱 엔드</option><option value="reverse">리버스 턱 엔드</option></select>
 ${[['폭',50,140,64],['깊이',25,85,42],['높이',75,210,110]].map(([label,min,max,v])=>`<label>${label}<output></output><input type="range" min="${min}" max="${max}" value="${v}" aria-label="${label}"></label>`).join('')}
 <div class="brandFiles"><button data-action="packCopy">검토 프롬프트 복사</button><button data-action="savePack" data-id="lab">구조선 SVG ↓</button></div></div>
 <div><div id="packLabPreview"></div><small id="packLabSize"></small>${packLegend(packLibrary[0])}</div></div>
 <h3>도면 읽는 법</h3>${notes([['한 면씩 대응시키기','상세 화면에서 앞면이나 옆면을 누르면 조립 시안이 바뀌고 전개도에 선택한 면이 표시됩니다. 원통은 둘레를 네 구간으로 나눠 표시합니다.'],['인쇄와 가공 구분하기','전개도 SVG는 인쇄 그래픽과 구조선을 그룹별로 구분합니다. 접착부와 열접합부는 주황색으로 표시했습니다. 바코드와 표면 효과는 위치와 표현을 보여주는 예시입니다.'],['샘플 만들기',packCaution]])}<div class="links">${links(packRefs)}</div>`
}
function renderPackLab(){
 const [w,d,h]=Array.from(panel.querySelectorAll('.packLab input'),el=>{
  el.previousElementSibling.value=el.value+' mm'
  return +el.value
 })
 const kind=$('.packLab select').value,a={...packLibrary[kind==='straight'?0:1],w,d,h}
 const {cw,ch}=packArt.buildNet(a)
 $('#packLabPreview').innerHTML=packArt.net(a,true)
 $('#packLabSize').textContent=`전개 외곽　${cw} × ${ch} mm　/　도련 제외`
 return {a,prompt:`${packTypes[kind]}를 폭 ${w} mm, 깊이 ${d} mm, 높이 ${h} mm로 설계하려고 해. 덮개와 날개가 접히는 순서를 설명하고 종이 두께와 내용물에 따라 보정할 치수, 접착 위치, 인쇄 전 샘플에서 검토할 부분을 정리해줘.`}
}
function packAction(key,id,b){
 if(key==='netGallery'){
  netGallery=!netGallery
  b.setAttribute('aria-pressed',netGallery)
  b.textContent=netGallery?'완성 시안 보기':'전개도 보기'
  document.querySelectorAll('.card.K .art').forEach(el=>el.innerHTML=netGallery?packArt.net(get(el.dataset.id)):packArt.studio(get(el.dataset.id)))
 }else if(key==='packFace'||key==='packPlain'){
  if(key==='packFace')packFace=+id
  else packPlain=id==='plain'
  b.closest('.colorSwitch').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
  panel.querySelectorAll('.packCanvas').forEach(el=>el.innerHTML=packDiagram(current,el.dataset.id)+icon('zoom'))
 }else if(key==='packZoom'){
  const step=id.startsWith('stage')?+id.slice(-1):-1
  zoom.innerHTML=button('shrink','','확대 닫기',icon('close'),'icon')+`<figure class="brandZoom packZoom">${packDiagram(current,id)}${step>=0?`<figcaption>0${step+1}　${current.steps[step]}</figcaption>`:''}</figure>`
  zoom.showModal()
 }else if(key==='savePack'){
  const a=id==='lab'?renderPackLab().a:current,file=document.createElement('a')
  file.href=URL.createObjectURL(new Blob([packArt.net(a,id!=='art',-1,true)],{type:'image/svg+xml;charset=utf-8'}))
  file.download=`Prompt-Atlas-${id==='lab'?[a.kind,a.w,a.d,a.h].join('-'):code(a.id)}-${id==='art'?'dieline':'structure'}.svg`
  document.body.append(file);file.click();file.remove()
  setTimeout(()=>URL.revokeObjectURL(file.href),15000)
 }else if(key==='packCopy')copy(renderPackLab().prompt)
 else if(key==='packLogo')detail(current.logo,brandLibrary)
}
