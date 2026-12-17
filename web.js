'use strict'
let webGallery='original',webPair
const webLegend={
 original:'두 화면을 각각 눌러 확대할 수 있습니다.',
 grid:'연두색 선은 주요 경계와 정렬축을 관찰해 그은 분석선입니다.',
 type:'주황 실선과 파랑 점선은 아래 표의 두 글자 요소가 차지하는 영역입니다.',
 color:'화면 속 번호와 아래 같은 번호의 색을 비교하세요. 색상 코드를 누르면 복사됩니다.'
}
function webPicker(){
 return `<select id="webGallery" aria-label="웹 화면 분석 방식">${Object.entries(webModes).map(([k,v])=>`<option value="${k}" ${k===webGallery?'selected':''}>${v}</option>`).join('')}</select>`
}
function webIntro(){
 return `<div><strong>같은 페이지, 두 화면</strong><p>실제 웹페이지 32개를 PC와 모바일 너비로 비교하세요. 그리드와 글자 위계, 색상 표본을 화면 위에 표시할 수 있습니다.</p></div>${button('guide','web','웹 디자인 비교','두 사례 비교 '+icon('arrow'))}`
}
function webReadout(a){
 return `<div class="webReadout">${a.screens.map((s,i)=>`<section>
 <h4>${webSizes[i]} <small>${s.w} × ${s.h}</small></h4>
 ${s.types.map(([size,weight,font],j)=>`<div class="webType"><span>${a.roles[j]}</span><span>${esc(font)}</span><code>${size}px / ${weight}</code></div>`).join('')}
 <div class="webSwatches">${webPalette(s).map((hex,j)=>button('chip',hex,webSizes[i]+' '+hex+' 복사',`<i style="background:${hex}"><b>${j+1}</b></i><code>${hex}</code>`)).join('')}</div>
 </section>`).join('')}</div>`
}
function webDetail(a,heading){
 const m=cat==='W'?webGallery:'original'
 show(`<div class="drawingSheet info">
 <div class="tag">웹 디자인　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls">${colorSwitch('webMode',Object.entries(webModes),m,'웹 분석 방식')}<button data-action="webSave">그리드 SVG ↓</button></div>
 <div id="webVisual" data-mode="${m}">${webArt.plate(a,m,true)}</div>
 <div class="webSource"><div>${links([[a.site,a.url]])}</div><span id="webLegend" aria-live="polite">${webLegend[m]}</span></div>
 ${webReadout(a)}
 <small class="webCaveat">2026.12.17 Chrome 화면 기준 · CSS의 첫 지정 서체와 크기 / 굵기 · 캡처에서 채집한 근사 색상</small>
 <div class="edNotes webNotes">${webNotes(a).map(([t,s])=>`<section><h4>${t}</h4><p>${s}</p></section>`).join('')}</div>
 <div class="typeInfo brandInfo"><div><h4>응용 과제　/　${a.use}</h4><p>${a.task}</p>
 <div class="brandFiles"><button data-action="webCompare">다른 사례와 비교 ↗</button><button data-action="webAnalysis">분석과 출처 복사</button></div>
 ${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="10">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail W')
}
function webGuide(start){
 const a=get(start)||webPair?.[0]||webLibrary[0]
 const b=(!start&&webPair?.[1])||webLibrary[a.no%webLibrary.length]
 const picker=(x,i)=>`<select id="webPick${i}" aria-label="웹 사례 ${i}">${webLibrary.map(y=>`<option value="${y.id}" ${x===y?'selected':''}>${code(y.id)}　${y.site} · ${y.name}</option>`).join('')}</select>`
 return `<h3>웹 디자인 비교</h3><p>두 사이트에서 같은 요소가 작은 화면에 어떻게 남는지 비교해 보세요. 기법 이름을 누르면 각 사례의 상세 분석이 열립니다.</p>
 <div class="edLab webLab"><div>${picker(a,1)}${picker(b,2)}</div>
 ${colorSwitch('webCompareMode',Object.entries(webModes),'original','비교 방식')}
 <div id="webResult" data-mode="original"></div>
 <div class="brandFiles"><button data-action="webCopy">비교 프롬프트 복사</button></div></div>
 <h3>화면을 읽는 기준</h3>${notes([['두 가지 너비','2026년 12월 17일 Chrome에서 같은 페이지의 첫 화면을 1440 × 900과 390 × 844 CSS 픽셀로 렌더링했습니다. 모바일은 좁은 브라우저 화면이며 전용 앱이나 실제 기기와 차이가 있을 수 있습니다. 언어, 시점, 영상과 슬라이드에 따라 내용이 달라집니다.'],['그리드와 글자','분석선은 눈에 보이는 정렬축을 기준으로 표시했습니다. 두 너비 사이의 정확한 전환점은 추정하지 않았습니다. 글상자는 브라우저가 계산한 요소의 경계이며 글꼴은 CSS에서 첫 번째로 지정한 서체입니다. 한글 등 일부 글리프에는 대체 서체가 쓰일 수 있습니다.'],['컬러와 출처','위치 표시는 색상을 읽은 픽셀입니다. 사진과 압축의 영향으로 공식 브랜드 색과 다를 수 있습니다. 비교용 화면은 각 사이트에서 가져왔으며 원문은 상세 화면의 사이트 이름을 눌러 확인하세요.']])}`
}
function webCompare(){
 const out=$('#webResult'),m=out.dataset.mode
 webPair=[$('#webPick1').value,$('#webPick2').value].map(get)
 const note=a=>m==='original'?a.desc:m==='color'?a.color+' '+a.screens.map((s,i)=>webSizes[i]+' '+webPalette(s).join(' ')).join(' / '):a[m]
 out.innerHTML=webPair.map(a=>`<section>${webArt.plate(a,m)}<p><button data-action="detail" data-id="${a.id}"><strong>${a.name} ↗</strong></button><br>${a.site}</p><p>${note(a)}</p></section>`).join('')
 return `${webModes[m]}를 기준으로 두 웹사이트의 PC와 모바일 전환 방식을 비교해줘. 같은 한글 콘텐츠에 각각 적용한 시안을 만들고 탐색과 가독성 차이를 설명해줘.\n${webPair.map(a=>[a.site+' · '+a.name,note(a),...webStats(a),a.url].join('\n')).join('\n\n')}`
}
function webAction(key,id,b){
 if(key==='webPixels'){
  const full=$('.webLarge').classList.toggle('webActual')
  b.textContent=full?'화면에 맞춤':'원본 크기'
  b.setAttribute('aria-pressed',String(full))
 }else if(key==='webMode'||key==='webCompareMode'){
  b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
  if(key==='webCompareMode'){
   $('#webResult').dataset.mode=id
   webCompare()
  }else{
   $('#webVisual').dataset.mode=id
   $('#webVisual').innerHTML=webArt.plate(current,id,true)
   $('#webLegend').textContent=webLegend[id]
  }
 }else if(key==='webZoom'){
  const m=$('#webVisual').dataset.mode
  zoom.innerHTML=button('shrink','','확대 닫기',icon('close'),'icon')+`<button class="webPixels" data-action="webPixels" aria-pressed="false">원본 크기</button><figure class="webLarge" style="--actual:${current.screens[id].w}px"><div class="webPan" tabindex="0" role="region" aria-label="화면 확대 영역">${webArt.screen(current,+id,m)}</div><figcaption>${current.site}　/　${webSizes[id]} · ${webModes[m]}</figcaption></figure>`
  zoom.showModal()
 }else if(key==='webSave'){
  const file=document.createElement('a')
  file.href=URL.createObjectURL(new Blob([webArt.diagram(current)],{type:'image/svg+xml;charset=utf-8'}))
  file.download='Prompt-Atlas-'+code(current.id)+'-'+current.name+'.svg'
  document.body.append(file);file.click();file.remove()
  setTimeout(()=>URL.revokeObjectURL(file.href),15000)
 }else if(key==='webCompare')openGuide('web',current.id)
 else if(key==='webCopy')copy(webCompare())
 else if(key==='webAnalysis')copy([current.name+' · '+current.site,...webNotes(current).map(r=>r.join(' — ')),...webStats(current),'Chrome · 2026.12.17 · '+current.url].join('\n'),'분석과 출처를 복사했어요.')
}
