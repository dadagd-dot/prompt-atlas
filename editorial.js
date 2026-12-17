'use strict'
let editorialGallery='original'
const editorialNotes=a=>[['표지',a.cover],['내지 레이아웃',a.layout],['그리드',a.grid],['타이포그래피',a.type]]
const editorialPages=a=>'PDF '+a.pages[1].num+'–'+a.pages[2].num
function editorialPicker(){
 return `<select id="edGallery" aria-label="편집 도판 보기">${Object.entries(editorialModes).map(([k,v])=>`<option value="${k}" ${k===editorialGallery?'selected':''}>${v}</option>`).join('')}</select>`
}
function editorialIntro(){
 return `<div><strong>표지에서 펼침면까지</strong><p>책과 매거진 19권에서 찾은 편집 기법 32가지. 표지와 내지 위에 그리드와 글자 위계를 겹쳐 보세요.</p></div>${button('guide','editorial','편집 사례 비교','두 사례 비교 '+icon('arrow'))}`
}
function editorialLegend(m){
 return {original:'표지와 내지 두 면을 함께 봅니다. 한 면을 누르면 커집니다.',grid:'연두색 선은 그림과 글상자의 가장자리를 연장한 분석선입니다.',type:'<b style="color:#c73116">주황 · 제목</b>　<b style="color:#1551b6">파랑 · 본문</b>　<b style="color:#00724a">녹색 점선 · 보조 글</b>',wire:'주황 면 · 제목　검은 줄 · 본문　녹색 줄 · 보조 글　회색 면 · 도판'}[m]
}
function editorialDetail(a,heading){
 const m=cat==='E'?editorialGallery:'original'
 show(`<div class="drawingSheet info">
 <div class="tag">편집 디자인　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls">${colorSwitch('edMode',Object.entries(editorialModes),m,'지면 보기')}<button data-action="edSave">구조도 SVG ↓</button></div>
 <div id="edVisual" data-mode="${m}">${editorialArt.plate(a,m,true)}</div>
 <div id="edLegend" aria-live="polite">${editorialLegend(m)}</div>
 <div class="posterCredit"><div><b>${esc(a.work)}</b><br>${esc(a.credit)}　/　${editorialPages(a)}</div><div>${links([['표지 원문',a.url+'#page=1'],['내지 원문',a.spread]])}</div></div>
 <div class="edNotes">${editorialNotes(a).map(([t,s])=>`<section><h4>${t}</h4><p>${s}</p></section>`).join('')}</div>
 <small>분석선과 구조도는 지면에서 추정한 주요 영역입니다. 쪽수는 표지부터 센 PDF 기준입니다.</small>
 <div class="typeInfo brandInfo"><div><h4>응용 과제　/　${a.use}</h4><p>${a.practice}</p>
 <div class="brandFiles"><button data-action="edCompare">다른 사례와 비교 ↗</button><button data-action="edAnalysis">분석과 출처 복사</button></div>
 ${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="9">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail E')
}
let editorialPair
function editorialGuide(start){
 const a=get(start)||editorialPair?.[0]||editorialLibrary[0]
 const other=(!start&&editorialPair?.[1])||editorialLibrary.find(x=>x.work===a.work&&x!==a)||editorialLibrary[a.no%editorialLibrary.length]
 const picker=(x,i)=>`<select id="edPick${i}" aria-label="사례 ${i}">${editorialLibrary.map(y=>`<option value="${y.id}" ${x===y?'selected':''}>${code(y.id)}　${y.name}</option>`).join('')}</select>`
 return `<h3>두 지면 비교</h3><p>서로 다른 편집 기법을 같은 기준으로 비교하세요. 한 책의 다른 펼침면이 있으면 먼저 짝지어 보여줍니다.</p>
 <div class="edLab"><div>${picker(a,1)}${picker(other,2)}</div>
 ${colorSwitch('edCompareMode',Object.entries(editorialModes),'original','비교 방식')}
 <div id="edResult" data-mode="original"></div>
 <div class="brandFiles"><button data-action="edCopy">비교 프롬프트 복사</button></div></div>
 <h3>분석선 읽기</h3>${notes([['판면과 여백','먼저 그림과 글이 모여 있는 영역을 확인하세요. 그리드 보기에서 양쪽에 반복되는 시작점과 끝선을 찾고, 구조도에서 의도적으로 비워 둔 면적을 비교하세요.'],['글자 위계','표지의 제호와 특집명, 내지의 제목과 본문, 도판 설명 순으로 살펴보세요. 글자의 크기와 색, 주변의 빈 공간이 읽는 순서에 어떤 영향을 주는지 확인하세요.'],['자료 범위','미국 의회도서관과 NASA의 공개 PDF에서 표지와 내지를 축소해 실었습니다. 구획은 관찰을 바탕으로 추정했습니다. 원본 조판 수치와 실제 글줄 수는 다를 수 있습니다. 원문 및 이미지별 크레디트는 각 원문 링크에서 확인하세요.']])}
 <div class="links">${links(atlas.guide.refs.E)}</div>`
}
function editorialCompare(){
 const out=$('#edResult'),m=out.dataset.mode,items=[$('#edPick1').value,$('#edPick2').value].map(get)
 editorialPair=items
 const note=a=>({original:a.cover+' '+a.layout,grid:a.grid,type:a.type,wire:a.layout+' '+a.grid})[m]
 out.innerHTML=`<small>${editorialLegend(m).split(' 한 면을')[0]}</small>`+items.map(a=>`<div>${editorialArt.plate(a,m)}<p><button data-action="detail" data-id="${a.id}"><strong>${a.name} ↗</strong></button><br>${esc(a.work)} · ${editorialPages(a)}</p><p>${note(a)}</p></div>`).join('')
 return `다음 두 사례의 ${m==='original'?'표지와 내지':editorialModes[m]}를 비교하고, 같은 원고에 적용할 수 있는 편집 방향 두 가지를 제안해줘. 각 안에서 글이 읽히는 순서, 도판 크기, 여백의 차이를 설명해줘.\n${items.map(a=>a.name+' · '+a.work+' — '+note(a)+'\n'+a.spread).join('\n')}`
}
function editorialAction(key,id,b){
 if(key==='edMode'||key==='edCompareMode'){
  b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
  if(key==='edCompareMode'){
   $('#edResult').dataset.mode=id
   editorialCompare()
  }else{
   $('#edVisual').dataset.mode=id
   $('#edVisual').innerHTML=editorialArt.plate(current,id,true)
   $('#edLegend').innerHTML=editorialLegend(id)
  }
 }else if(key==='edZoom'){
  const m=$('#edVisual').dataset.mode
  zoom.innerHTML=button('shrink','','확대 닫기',icon('close'),'icon')+`<figure class="edLarge">${editorialArt.page(current,+id,m)}<figcaption>${editorialArt.labels[id]}　/　PDF ${current.pages[id].num}　/　${editorialModes[m]}</figcaption></figure>`
  zoom.showModal()
 }else if(key==='edSave'){
  const file=document.createElement('a')
  file.href=URL.createObjectURL(new Blob([editorialArt.diagram(current)],{type:'image/svg+xml;charset=utf-8'}))
  file.download='Prompt-Atlas-'+code(current.id)+'-'+current.name+'.svg'
  document.body.append(file);file.click();file.remove()
  setTimeout(()=>URL.revokeObjectURL(file.href),15000)
 }else if(key==='edCompare')openGuide('editorial',current.id)
 else if(key==='edCopy')copy(editorialCompare())
 else if(key==='edAnalysis')copy([current.name+' · '+current.work,current.credit+' · '+editorialPages(current),...editorialNotes(current).map(r=>r.join(' — ')),current.spread].join('\n'),'분석과 출처를 복사했어요.')
}
