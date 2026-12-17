'use strict'
let pictoGallery='pair'
const pictoPicker=()=>`<select id="pictoGallery" aria-label="아이콘 보기 방식">${Object.entries(pictoModes).map(([k,v])=>`<option value="${k}" ${k===pictoGallery?'selected':''}>${v}</option>`).join('')}</select>`
const pictoIntro=()=>`<div><strong>한 칸의 차이</strong><p>아이콘 32개의 그리드와 완성형을 나란히 보세요. 선의 두께와 면 사이의 틈을 재고, 크기를 줄여 읽히는지 확인해 보세요.</p></div>${button('guide','icons','아이콘 실험','아이콘 실험 '+icon('arrow'))}`
const pictoSteps={base:'기준 도형 배치',grid:'경로와 형태 정리',final:'색과 농도 적용'}
const pictoHint=(a,m)=>({pair:'왼쪽은 구성선과 경로, 오른쪽은 완성 아이콘입니다.',base:a.grid,grid:a.shape,measure:'주황색 두 점 사이의 거리 · '+a.metric,final:a.color})[m]
function pictoDetail(a,heading){
 const m=cat==='N'?pictoGallery:'pair',l=pictoLicenses[a.k]
 show(`<div class="drawingSheet info">
 <div class="tag">아이콘 디자인　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls">${colorSwitch('pictoMode',Object.entries(pictoModes),m,'아이콘 분석 방식')}<button data-action="pictoSave">아이콘 SVG ↓</button></div>
 <div class="mobStudy"><div>
 <button class="drawingZoom" id="pictoVisual" data-action="pictoZoom" data-id="${m}" aria-label="아이콘 도판 확대">${pictoArt.plate(a,m)}${icon('zoom')}</button>
 <p id="pictoHint" aria-live="polite">${pictoHint(a,m)}</p>
 <div class="pictoSizes">${[16,24,32,48].map(s=>`<span>${pictoArt.iconSVG(a,s)}<code>${s}px</code></span>`).join('')}</div>
 </div>
 <div class="pictoSide"><h4>${a.subject}　/　${a.site}</h4>
 <p>${a.n} × ${a.n}　·　1칸 = ${a.unit}u<br>${a.weight}</p>
 <button class="pictoMetric" data-action="pictoMode" data-id="measure">${a.metric} ↗</button>
 <h4>제작 과정 <small>도감에서 재구성</small></h4>
 <div class="mobSteps" role="group" aria-label="제작 단계">${Object.entries(pictoSteps).map(([k,t],j)=>`<button data-action="pictoMode" data-id="${k}" aria-pressed="${k===m}"><b>0${j+1}</b>${t}</button>`).join('')}</div>
 <h4>${a.palette}</h4><div class="webSwatches">${a.colors.map(hex=>button('chip',hex,hex+' 복사',`<i style="background:${hex}"></i><code>${hex}</code>`)).join('')}</div></div></div>
 <div class="posterCredit"><span>u는 SVG 좌표 단위입니다. 파란 구성선은 형태 분석을 위해 그렸습니다.</span><div>${links([[l.site+' 원본 SVG',a.url],['라이선스',l.license]])}</div></div>
 <div class="edNotes webNotes">${a.notes.map(([t,s])=>`<section><h4>${t}</h4><p>${s}</p></section>`).join('')}</div>
 <div class="typeInfo brandInfo"><div><h4>응용 과제</h4><p>${a.task}</p>
 <div class="brandFiles"><button data-action="pictoLab">크기와 색 실험 ↗</button><button data-action="pictoAnalysis">분석과 출처 복사</button></div>
 ${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="10">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div>`,heading,'detail N')
}
function pictoGuide(start){
 return `<h3>아이콘 실험</h3><p>왼쪽은 기본 배색, 오른쪽은 조정한 결과입니다. 흰 바탕을 제외한 아이콘만 투명 SVG로 저장할 수 있습니다.</p>
 <div class="pictoLab">
 <select id="pictoPick" aria-label="아이콘 선택">${pictoLibrary.map(a=>`<option value="${a.id}" ${a.id===start?'selected':''}>${code(a.id)}　${a.subject} · ${a.name}</option>`).join('')}</select>
 <div id="pictoProof"></div>
 <label>표시 크기 <input type="range" min="16" max="128" step="1" value="48" id="pictoSize"><output for="pictoSize"></output></label>
 <label>획 두께 <input type="range" min="1" max="3" step=".25" value="2" id="pictoStroke"><output for="pictoStroke"></output></label>
 <div id="pictoInks"></div><p id="pictoValues"></p>
 <div class="brandFiles"><button data-action="pictoReset">초기화</button><button data-action="pictoExport">수정한 SVG ↓</button><button data-action="pictoCopy">설정 프롬프트 복사</button><button data-action="pictoRead">상세 분석 ↗</button></div>
 </div>
 <h3>수치를 읽는 법</h3>${notes([['획과 면','Lucide는 경로의 획 두께를 조절할 수 있습니다. 나머지 세 라이브러리는 채운 면으로 구성되어 있어 특정 부분의 폭이나 간격을 측정합니다. 치수는 원본 좌표를 기준으로 반올림한 값입니다.'],['좌표와 픽셀','SVG 안에서 1u는 좌표 한 단위입니다. 예를 들어 24 × 24의 2u 획은 48px로 표시할 때 4px가 됩니다.'],['색과 출처','Lucide와 Bootstrap Icons, Phosphor에는 도감에서 색을 입혔습니다. Phosphor의 두 번째 색은 흰색 위에 기본색을 20%로 합성했을 때의 값입니다. Fluent UI Emoji는 Flat 원본의 배색을 사용합니다. 저장한 SVG에 원본 출처와 라이선스를 포함합니다.']])}<div class="links">${links(atlas.guide.refs.N)}</div>`
}
function pictoPreview(reset=false){
 const a=get($('#pictoPick').value),slider=$('#pictoStroke'),size=+$('#pictoSize').value
 if(reset){
  slider.value=2
  slider.disabled=!!a.k
  $('#pictoInks').innerHTML=(a.k===3?a.colors:a.colors.slice(0,1)).map((c,i)=>`<label><input type="color" aria-label="색상 ${i+1}" value="${c}"><code></code></label>`).join('')
 }
 const colors=[...panel.querySelectorAll('#pictoInks input')].map(el=>el.nextElementSibling.textContent=el.value.toUpperCase())
 const stroke=+slider.value,options={colors,stroke}
 $('#pictoSize').nextElementSibling.value=size+'px'
 slider.nextElementSibling.value=a.k?'면 구성':stroke+'u'
 $('#pictoProof').innerHTML=[{},options].map((o,i)=>`<div>${pictoArt.iconSVG(a,size,o)}<small>${i?'조정':'기본'} · ${size}px</small></div>`).join('')
 const info=a.k?`${a.label} ${a.value}u · ${pictoRound(a.value*size/a.n)}px`:`획 ${stroke}u · ${pictoRound(stroke*size/a.n)}px`
 $('#pictoValues').textContent=info+(a.k===2?'　/　20% 합성색 '+pictoTint(colors[0],.2):'')
 return {a,size,options,prompt:`${a.site}의 ${a.subject} 아이콘을 ${size}px 정사각형 SVG로 조정해줘. viewBox는 0 0 ${a.n} ${a.n}, 배경은 투명하게 유지해줘. ${info}. ${a.k?'원본의 면 경로를 유지해줘.':'획 끝과 모서리는 둥글게 처리해줘.'} ${a.k===3?'레이어 순서대로 적용할 색은':'기본색은'} ${colors.join(', ')}. ${a.k===2?'보조 면의 불투명도는 20%로 유지해줘.':''} 원본 출처와 라이선스를 포함해줘.\n${a.url}`}
}
function pictoAction(key,id){
 if(key==='pictoZoom'){
  const plate=pictoArt.plate(current,id)
  zoom.innerHTML=button('shrink','','확대 닫기',icon('close'),'icon')+'<div class="pictoLarge">'+(id==='pair'?plate:plate.replace('0 0 640 400','120 0 400 400'))+'</div>'
  zoom.showModal()
 }else if(key==='pictoMode'){
  $('#pictoVisual').dataset.id=id
  $('#pictoVisual').innerHTML=pictoArt.plate(current,id)+icon('zoom')
  $('#pictoHint').textContent=pictoHint(current,id)
  panel.querySelectorAll('[data-action=pictoMode][aria-pressed]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.id===id))
 }else if(key==='pictoAnalysis')copy([current.name+' · '+current.site+' '+current.subject,...current.notes.map(r=>r.join(' — ')),current.palette+' '+current.colors.join(' '),current.url].join('\n'))
 else if(key==='pictoLab')openGuide('icons',current.id)
 else if(key==='pictoRead')detail(get($('#pictoPick').value),pictoLibrary)
 else if(key==='pictoReset'){$('#pictoSize').value=48;pictoPreview(true)}
 else if(key==='pictoCopy')copy(pictoPreview().prompt)
 else{
  const {a,size,options}=key==='pictoSave'?{a:current,size:current.n}:pictoPreview()
  const file=document.createElement('a')
  file.href=URL.createObjectURL(new Blob([pictoArt.iconSVG(a,size,options,true)],{type:'image/svg+xml;charset=utf-8'}))
  file.download=`Prompt-Atlas-${code(a.id)}-${a.subject}-${size}.svg`
  document.body.append(file);file.click();file.remove()
  setTimeout(()=>URL.revokeObjectURL(file.href),15000)
 }
}
