'use strict'
let identityGallery='board'
function identityPicker(){
 return `<select id="idGallery" aria-label="비교할 매체">${Object.entries(group===fieldGroup?fieldModes:{...identityModes,sign:'공간 사인·전개도'}).map(([k,t])=>`<option value="${k}" ${k===identityGallery?'selected':''}>${t}</option>`).join('')}</select>`
}
function identityIntro(){
 if(group===fieldGroup)return `<div><strong>공간과 이동 그래픽</strong><p>건물의 표면을 쓰는 방식, 임시 가림막의 역할, 이동하는 차체의 식별 체계를 비교하세요. 전개도는 실측 전의 개념도입니다.</p></div>${button('guide','identity','브랜드 아이덴티티 실험','브랜드 실험 '+icon('arrow'))}`
 return `<div><strong>하나의 브랜드, 네 가지 매체</strong><p>직접 만든 가상 브랜드 시안에서 로고·배색·서체를 비교하고, 실제 브랜드와 디자인 스튜디오의 사례를 살펴보세요.</p></div>${button('guide','identity','브랜드 아이덴티티 실험','브랜드 실험 '+icon('arrow'))}`
}
function identitySample(a){
 const [bg,ink,accent]=a.colors
 const [,font,weight,style,spacing]=identityTypes[a.type]
 return `<section class="idSample"><h4>로고 <span>기본형과 축약형</span></h4>
 <svg viewBox="0 0 310 106" role="img" aria-label="${esc(a.brand)} 로고 두 가지 크기"><rect width="202" height="106" fill="${bg}"/><rect x="205" width="105" height="106" fill="${ink}"/>${identityArt.logo(a,101,53,141,ink,accent)}${identityArt.logo(a,258,53,86,bg,bg,true)}</svg>
 <h4>컬러 <span>HEX 복사</span></h4><div class="idColors">${a.colors.map((v,i)=>button('chip',v,v+' 복사',`<i style="background:${v}"></i>${['바탕','기본','강조'][i]}<code>${v}</code>`)).join('')}</div>
 <h4>타이포그래피 <span>${a.typography} · 안내용 산세리프</span></h4>
 <div class="idType" style="font-family:${esc(font)};font-weight:${weight};font-style:${style};letter-spacing:${spacing}">${esc(a.line1+' '+a.line2)}</div>
 <div class="idSub">${esc(a.ko)}　/　${esc(a.brand)}　01</div><small>${esc(font.split(',')[0].replaceAll('"',''))} · Arial 계열　/　기기 서체로 표시</small></section>`
}
function identityPreview(a,m){
 if(a.field&&m==='photo')return photoAtlas.fieldPreview(a)
 const text=m==='board'?a.desc:a.applications[m]
 return `<button class="drawingZoom idCanvas" data-action="idZoom" data-id="${m}" aria-label="${identityLabels(a)[m]} 확대">${identityArt.render(a,m)}${icon('zoom')}</button>
 <div class="idDesc"><h4>${esc(a.brand)}　<span>${m==='board'?a.use:m==='pack'?a.pack.use:identityLabels(a)[m]}</span></h4><p>${text}</p></div>`
}
function identityDetail(a,heading){
 const initial=a.field&&photoAtlas.enabled&&(cat!=='V'||identityGallery==='board')?'photo':cat==='V'?identityGallery:'board'
 const modes=a.field?{photo:'실사 시안',...fieldModes,board:'벡터 시안'}:identityModes
 show(`<div class="drawingSheet info">
 <div class="tag">브랜드 아이덴티티　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls">${colorSwitch('idMode',Object.entries(modes),initial,'적용 매체')}<button data-action="idSave">${initial==='photo'?'실사 시안 JPG':'현재 시안 SVG'} ↓</button></div>
 <div class="idPair"><div id="idPreview">${identityPreview(a,initial)}</div>${identitySample(a)}</div>
 <div class="idReference"><div><h4>실제 사례　${links([a.example])}</h4><p>${a.observe}</p></div><small>위 도판은 학습용 가상 브랜드입니다.<br>실제 사례는 외부 자료에서 볼 수 있습니다.</small></div>
 ${a.field?`<section>${notes([['현장 설계 프롬프트',a.field.process],['실사 시안 제작 프롬프트',photoAtlas.prompts[a.id]]],true)}</section>`:''}
 <h4>매체별 적용 원칙</h4>
 <div class="idMedia">${Object.entries(a.applications).map(([m,s])=>`<div><button data-action="idZoom" data-id="${m}" aria-label="${identityLabels(a)[m]} 확대">${identityArt.render(a,m)}</button><b>${identityLabels(a)[m]}</b><p>${s}</p><button data-action="idCopy" data-id="${m}">${icon('copy')} ${identityLabels(a)[m]} 프롬프트</button></div>`).join('')}</div>
 <div class="typeInfo brandInfo"><div><h4>${esc(a.brand)} 제작 과정</h4>
 <div class="brandFiles"><button data-action="idRelated" data-id="${a.logo.id}">로고 · ${a.logo.name} ↗</button><button data-action="idRelated" data-id="${a.pack.id}">패키지 · ${a.pack.name} ↗</button><button data-action="idLab">브랜드 실험 ↗</button></div>
 ${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">통합 제작 프롬프트</label><textarea id="prompt" rows="8">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div>`,heading,'detail V')
}
function identityGuide(start){
 return `<h3>브랜드 실험</h3><p>브랜드의 로고와 레이아웃을 고정한 채 제목 서체와 배색을 바꿔 보세요. 포스터, 모바일과 사인에 같은 변경이 적용됩니다. 공간과 이동 그래픽은 현장 시안으로 확인하세요.</p>
 <div class="idLab"><div class="idFields"><label>브랜드<select id="idPick">${identityLibrary.map(a=>`<option value="${a.id}" ${a.id===start?'selected':''}>${esc(a.brand)} · ${a.name}</option>`).join('')}</select></label>
 <label>제목 서체<select id="idFont">${Object.entries(identityTypes).map(([k,[t]])=>`<option value="${k}">${t}</option>`).join('')}</select></label>
 ${['바탕','기본','강조'].map(t=>`<label>${t}<input type="color" aria-label="${t} 색상"><output></output></label>`).join('')}</div>
 <div id="idProof"></div><div class="brandFiles"><button data-action="idReset">원본으로 복원</button><button data-action="idLabCopy">변경 프롬프트 복사</button><button data-action="idSave" data-id="proof">보드 SVG ↓</button></div></div>
 <h3>비교하는 방법</h3>${notes([['작은 화면','이름 없이 축약 심벌만 보아도 다른 브랜드와 구분되는지 확인하세요.'],['색과 글자','바탕과 기본색의 밝기가 비슷하면 글자가 흐려집니다. 두 색 중 하나의 밝기를 바꾸고 가는 획을 다시 확인하세요.'],['매체 간 차이','브랜드의 로고, 배색, 제목 서체 중 어떤 단서가 가장 먼저 보이는지 적어 보세요. 실제 브랜드의 사례는 각 기법의 상세 화면에 연결했습니다.']])}`
}
function identityProof(reset=false){
 const base=get($('#idPick').value),inputs=panel.querySelectorAll('.idFields input')
 if(reset){
  $('#idFont').value=base.type
  inputs.forEach((el,i)=>el.value=base.colors[i])
 }
 const colors=Array.from(inputs,el=>el.nextElementSibling.value=el.value.toUpperCase())
 const a={...base,type:$('#idFont').value,colors}
 const svg=identityArt.render(a)
 $('#idProof').innerHTML=svg
 return {svg,a,prompt:`${a.brand}의 ${a.name} 원칙과 기존 로고, 배치 기준을 유지하고 ${a.field?a.use:'포스터와 모바일 화면, 공간 사인'}의 바탕색을 ${colors[0]}, 기본색을 ${colors[1]}, 강조색을 ${colors[2]}로 바꿔줘. 제목은 ${identityTypes[a.type][0]}로 조판해줘. “${a.line1} ${a.line2}”를 사용하고 매체별로 로고 식별성과 글자 대비를 점검해줘.`}
}
function identityAction(key,id,b){
 if(key==='idMode'){
  b.closest('.colorSwitch').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
  $('#idPreview').innerHTML=identityPreview(current,id)
  panel.querySelector('[data-action=idSave]').textContent=id==='photo'?'실사 시안 JPG ↓':'현재 시안 SVG ↓'
 }else if(key==='idZoom'){
  zoom.innerHTML=button('shrink','','확대 닫기',icon('close'),'icon')+`<figure class="brandZoom packZoom">${identityArt.render(current,id)}<figcaption>${esc(current.brand)}　/　${identityLabels(current)[id]}　${current.applications[id]||''}</figcaption></figure>`
  zoom.showModal()
 }else if(key==='idSave'){
  const lab=id==='proof',mode=lab?'proof':$('#idPreview button').dataset.id
  if(!lab&&$('#locationBoard')){
   const file=document.createElement('a')
   file.href=globalThis.locationDownloads?.[current.id]||photoAtlas.src(current)
   file.download='Prompt-Atlas-'+code(current.id)+'.jpg'
   file.click()
   return
  }
  const {a,svg}=lab?identityProof():{a:current,svg:identityArt.render(current,mode)}
  const file=document.createElement('a')
  file.href=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}))
  file.download=`Prompt-Atlas-${code(a.id)}-${mode}.svg`
  document.body.append(file);file.click();file.remove()
  setTimeout(()=>URL.revokeObjectURL(file.href),15000)
 }else if(key==='idCopy')copy(identitySingle(current,id))
 else if(key==='idRelated')detail(get(id),id[0]==='B'?brandLibrary:packLibrary)
 else if(key==='idLab')openGuide('identity',current.id)
 else if(key==='idLabCopy')copy(identityProof().prompt)
 else if(key==='idReset')identityProof(true)
}
function identitySingle(a,m){
 if(a.field&&m==='sign')return a.prompt+'\n현장 적용을 위한 전개도를 중심으로 보여줘. 분할선과 설치 위치를 표기해줘.'
 if(m==='pack')return a.pack.prompt+'\n브랜드 전반의 '+a.name+' 원칙도 반영해줘. '+a.desc
 return `${a.brand}의 ${identityLabels(a)[m]} 디자인을 만들어줘. ${a.desc} ${a.logo.name}의 특징을 보존하고 바탕 ${a.colors[0]}, 기본 ${a.colors[1]}, 강조 ${a.colors[2]}로 배색해줘. 제목은 “${a.line1} ${a.line2}”를 ${a.typography}로, 안내 문구 “${a.ko}”는 산세리프로 넣어줘. ${a.applications[m]}`
}
