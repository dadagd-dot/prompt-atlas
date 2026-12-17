'use strict'
let posterGallery='original'
function posterPicker(){
 return `<select id="posterGallery" aria-label="포스터 보기 방식">${Object.entries(posterModes).map(([k,t])=>`<option value="${k}" ${k===posterGallery?'selected':''}>${t}</option>`).join('')}</select>`
}
function posterIntro(){
 return `<div><strong>포스터를 읽는 세 가지 시선</strong><p>미국 의회도서관 소장 포스터 32점의 구도·글자·배색을 분석하고, 같은 원리를 적용한 새 포스터와 비교하세요.</p></div>${button('guide','poster','포스터 배색 실험','포스터 실험 '+icon('arrow'))}`
}
function posterMode(){
 return cat==='R'&&posterGallery!=='study'?posterGallery:'original'
}
function posterFigure(a,m){
 return `<button class="drawingZoom posterStage" data-action="posterZoom" data-id="${m}" aria-label="${posterModes[m]} 확대">${posterArt.plate(a,m)}${icon('zoom')}</button>`
}
function posterLegend(m,a=current){
 if(m==='type'&&a.boxes.length===4)return '① 지명 하나로 완성한 제목'
 return {original:'레이아웃·글자 위계·배색을 눌러 원작 위에서 확인하세요.',type:'① 먼저 읽는 제목　② 이어 읽는 문구',layout:'연두색 선은 구획과 시선의 흐름을 나타냅니다.',color:'번호가 같은 색상 표본과 채집 위치를 비교하세요.'}[m]
}
function posterNotes(a,m){
 return `<div class="posterNotes">${[['layout','레이아웃',a.layout],['type','타이포그래피',a.typography],['color','컬러 배색',a.color]].map(([id,t,s])=>`<section data-layer="${id}" class="${m===id?'isOn':''}"><h4>${t}</h4><p>${s}</p></section>`).join('')}</div>`
}
function posterDetail(a,heading){
 const mode=posterMode(),[set,slug]=posterSets[a.key[0]]
 show(`<div class="drawingSheet info">
 <div class="tag">포스터 디자인　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls">${colorSwitch('posterMode',Object.entries(posterModes).slice(0,4),mode,'원작 분석')}<button data-action="posterSave">응용 시안 SVG ↓</button></div>
 <div class="posterPair">
 <figure><figcaption>소장 작품 · 미리보기</figcaption><div id="posterOriginal">${posterFigure(a,mode)}</div></figure>
 <figure><figcaption>응용 시안　/　${a.event}</figcaption>${posterFigure(a,'study')}</figure>
 <div class="posterSide"><div id="posterLegend" aria-live="polite">${posterLegend(mode)}</div>
 ${posterNotes(a,mode)}
 <div class="posterPalette">${a.colors.map((v,i)=>button('chip',v,v+' 복사',`<i style="background:${v}"></i><code>${i+1} ${v}</code>`)).join('')}</div>
 <small>스캔 표본의 근사 색상 · 누르면 HEX 복사</small></div></div>
 <div class="posterCredit"><div><b>${esc(a.work)}</b><br>Library of Congress · ${set}</div><div>${links([['소장 기록',a.url],['공개 컬렉션','https://www.loc.gov/free-to-use/'+slug+'/']])}</div></div>
 <div class="typeInfo brandInfo"><div><h4>응용 설계　/　${a.title}</h4><p>${a.design}</p>
 <div class="brandFiles"><button data-action="posterLab">배색 실험 ↗</button><button data-action="posterAnalysis">작품 분석 복사</button></div>
 ${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="8">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div>`,heading,'detail R')
}
function posterGuide(start){
 const options=posterLibrary.map(a=>`<option value="${a.id}" ${a.id===start?'selected':''}>${a.title} · ${a.name}</option>`).join('')
 return `<h3>포스터 배색 실험</h3><p>같은 레이아웃과 글자에 다른 포스터의 네 가지 색을 적용해 보세요. 왼쪽은 기본 응용 시안이고 오른쪽은 색을 바꾼 결과입니다.</p>
 <div class="posterLab"><div><label>구성과 글자<select id="posterBase">${options}</select></label><label>가져올 배색<select id="posterSource">${options}</select></label></div>
 <div id="posterProof"></div><div class="brandFiles"><button data-action="posterReverse">첫 두 색 맞바꾸기</button><button data-action="posterReset">기본 배색</button><button data-action="posterCopy">배색 프롬프트 복사</button><button data-action="posterSave" data-id="proof">새 시안 SVG ↓</button></div></div>
 <h3>포스터를 관찰하는 순서</h3>${notes([['한눈에 읽기','멀리서 그림과 제목 중 어느 쪽을 먼저 알아보는지 확인합니다. 레이아웃 선은 작품을 읽기 위해 덧그린 분석이며 제작자의 실제 작업선과 다를 수 있습니다.'],['글자 위계 비교','①은 주된 제목, ②는 이어서 읽는 글자 영역입니다. 한 줄의 필기체처럼 글자가 한 덩어리인 작품은 제목만 표시합니다.'],['배색 추출','공개 이미지의 네 지점에서 각 3 × 3 픽셀의 평균 RGB를 읽었습니다. 종이와 촬영 조건에 따라 실제 인쇄색은 다릅니다. 색을 바꾼 뒤 작은 행사 정보가 배경에 묻히는지 확인하세요.']])}
 <h3>소장처와 자료</h3><p>Library of Congress, Prints & Photographs Division · Free to Use and Reuse. 도감에는 공개 미리보기를 수록했습니다. 원본 세부 정보는 각 소장 기록을 참고하세요. 응용 포스터의 행사는 가상이며 글꼴은 기기에 따라 달라질 수 있습니다.</p><div class="links">${links(atlas.guide.refs.R)}</div>`
}
function posterProof(){
 const base=get($('#posterBase').value),other=get($('#posterSource').value),colors=other.colors.slice()
 if($('#posterProof').dataset.reverse==='yes')[colors[0],colors[1]]=[colors[1],colors[0]]
 const variant=posterArt.study({...base,colors})
 $('#posterProof').innerHTML=posterArt.study(base)+variant
 return {base,variant,prompt:`${base.event}의 “${base.title}” 포스터에 ${base.name} 원칙을 적용해줘. ${base.design} 화면과 문구는 고정하고 바탕색 ${colors[0]}, 글자색 ${colors[1]}, 보조색 ${colors[2]}와 ${colors[3]}로 배색해줘. 작은 글자의 대비를 점검해줘.`}
}
function posterAction(key,id,b){
 if(key==='posterMode'){
  b.closest('.colorSwitch').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
  $('#posterOriginal').innerHTML=posterFigure(current,id)
  $('#posterLegend').textContent=posterLegend(id)
  panel.querySelectorAll('[data-layer]').forEach(s=>s.classList.toggle('isOn',s.dataset.layer===id))
 }else if(key==='posterZoom'){
  zoom.innerHTML=button('shrink','','확대 닫기',icon('close'),'icon')+`<figure class="posterLarge">${posterArt.plate(current,id)}<figcaption>${id==='study'?current.title:esc(current.work)}　/　${posterModes[id]}</figcaption></figure>`
  zoom.showModal()
 }else if(key==='posterSave'){
  const {base,variant}=id==='proof'?posterProof():{base:current,variant:posterArt.study(current)}
  const file=document.createElement('a')
  file.href=URL.createObjectURL(new Blob([variant],{type:'image/svg+xml;charset=utf-8'}))
  file.download=`Prompt-Atlas-${code(base.id)}-${base.title}${id==='proof'?'-palette':''}.svg`
  document.body.append(file);file.click();file.remove()
  setTimeout(()=>URL.revokeObjectURL(file.href),15000)
 }else if(key==='posterLab')openGuide('poster',current.id)
 else if(key==='posterAnalysis')copy([current.work,current.layout,current.typography,current.color,current.colors.join(' · '),'Library of Congress · '+current.url].join('\n'),'분석과 출처를 복사했어요.')
 else if(key==='posterCopy')copy(posterProof().prompt)
 else if(key==='posterReverse'){
  const proof=$('#posterProof')
  proof.dataset.reverse=proof.dataset.reverse==='yes'?'no':'yes';posterProof()
 }else if(key==='posterReset'){
  $('#posterSource').value=$('#posterBase').value
  $('#posterProof').dataset.reverse='no';posterProof()
 }
}
