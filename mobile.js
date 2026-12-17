'use strict'
let mobileGallery='original',mobilePair
const mobileLegend={
 original:'각 화면을 누르면 크게 볼 수 있습니다.',
 flow:'주황색 테두리는 조작하거나 살펴볼 영역입니다.',
 grid:'가로선은 화면의 주요 영역을 나눈 분석선입니다.',
 type:'주황 실선은 주요 글자, 파랑 점선은 보조 글자입니다.',
 color:'화면 속 번호에 해당하는 색상 코드를 눌러 복사하세요.'
}
function mobilePicker(){
 return `<select id="mobileGallery" aria-label="앱 화면 분석 방식">${Object.entries(mobileModes).map(([k,v])=>`<option value="${k}" ${k===mobileGallery?'selected':''}>${v}</option>`).join('')}</select>`
}
function mobileIntro(){
 return `<div><strong>화면에서 행동으로</strong><p>안드로이드 앱 11개의 화면에서 찾은 UI/UX 기법 32가지. 사용자 흐름을 따라가며 버튼 위치와 화면 변화를 비교하세요.</p></div>${button('guide','mobile','모바일 앱 비교','두 사례 비교 '+icon('arrow'))}`
}
function mobileColors(a){
 return a.screens.map(s=>`<div class="mobColor"><h4>${s.label}</h4><div class="webSwatches">${mobilePalette(s).map((hex,j)=>button('chip',hex,s.label+' '+hex+' 복사',`<i style="background:${hex}"><b>${j+1}</b></i><code>${hex}</code>`)).join('')}</div></div>`).join('')
}
function mobileDetail(a,heading){
 const m=cat==='M'?mobileGallery:'original'
 show(`<div class="drawingSheet info">
 <div class="tag">모바일 앱 UI/UX　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls">${colorSwitch('mobMode',Object.entries(mobileModes),m,'앱 분석 방식')}<button data-action="mobSave">흐름도 SVG ↓</button></div>
 <div class="mobStudy"><div>
 <div id="mobVisual" data-mode="${m}" data-step="1">${mobileArt.plate(a,m,true)}</div>
 <small id="mobLegend" aria-live="polite">${mobileLegend[m]}</small></div>
 <div class="mobSide"><div class="mobLink">${links([[a.site,a.url]])}</div>
 <h4>사용자 흐름　<small>${a.related?'관련 화면 비교':'화면 순서 재구성'}</small></h4>
 <div class="mobSteps" role="group" aria-label="사용자 흐름 단계">${a.flow.map((v,i)=>`<button data-action="mobStep" data-id="${i}" aria-pressed="${m==='flow'&&i===1}"><b>0${i+1}</b> ${v}</button>`).join('')}</div>
 <p id="mobHint" aria-live="polite">${m==='flow'?a.action:a.outcome}</p>
 ${mobileColors(a)}</div></div>
 <div class="posterCredit"><span>F-Droid 공개 화면 · 해석한 조작 흐름과 화면 표본색</span><div>${links(a.screens.map(s=>[s.label,s.source]))}</div></div>
 <div class="edNotes webNotes">${mobileNotes(a).map(([t,s])=>`<section><h4>${t}</h4><p>${s}</p></section>`).join('')}</div>
 <div class="typeInfo brandInfo"><div><h4>응용 과제　/　${a.use}</h4><p>${a.task}</p>
 <div class="brandFiles"><button data-action="mobCompare">다른 사례와 비교 ↗</button><button data-action="mobAnalysis">분석과 출처 복사</button></div>
 ${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="10">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail M')
}
function mobileGuide(start){
 const a=get(start)||mobilePair?.[0]||mobileLibrary[0]
 const b=(!start&&mobilePair?.[1])||mobileLibrary[a.no%mobileLibrary.length]
 const picker=(x,i)=>`<select id="mobPick${i}" aria-label="앱 사례 ${i}">${mobileLibrary.map(y=>`<option value="${y.id}" ${x===y?'selected':''}>${code(y.id)}　${y.site} · ${y.name}</option>`).join('')}</select>`
 return `<h3>모바일 앱 UI/UX 비교</h3><p>두 사례의 화면과 사용자 흐름을 같은 기준으로 살펴보세요. 기법 이름을 누르면 상세 분석이 열립니다.</p>
 <div class="edLab mobLab"><div>${picker(a,1)}${picker(b,2)}</div>
 ${colorSwitch('mobCompareMode',Object.entries(mobileModes),'original','비교 방식')}
 <div id="mobResult" data-mode="original"></div>
 <div class="brandFiles"><button data-action="mobCopy">비교 프롬프트 복사</button></div></div>
 <h3>앱 화면을 읽는 기준</h3>${notes([['사용자 흐름','F-Droid에 공개된 안드로이드 앱 화면을 바탕으로 도감에서 목적과 조작 순서를 재구성했습니다. 실제 기기에서 연속 촬영한 기록과 다릅니다. 관련 화면 비교는 서로 다른 항목과 상황, 테마 등으로 같은 원리를 설명합니다.'],['조작 위치와 글자','사용자 흐름의 단계를 누르면 시작 화면, 관찰할 부분, 결과 또는 관련 예시가 강조됩니다. 구성선과 글상자는 이미지에서 읽은 근사 영역이며 실제 터치 범위나 서체 크기를 측정한 값은 아닙니다.'],['배색과 출처','화면마다 네 지점의 색을 채집했습니다. 이미지 압축과 테마에 따라 공식 색상값과 다를 수 있습니다. 상세 화면의 앱 이름은 배포 정보로, 화면 이름은 해당 원본으로 연결됩니다.']])}<div class="links">${links(atlas.guide.refs.M)}</div>`
}
function mobileCompare(){
 const out=$('#mobResult'),m=out.dataset.mode
 mobilePair=[$('#mobPick1').value,$('#mobPick2').value].map(get)
 const note=a=>({original:a.layout,grid:a.layout,flow:a.action,type:a.type,color:a.color+' '+mobileStats(a).join(' / ')})[m]
 out.innerHTML=mobilePair.map(a=>`<section>${mobileArt.plate(a,m)}<p><button data-action="detail" data-id="${a.id}"><strong>${a.name} ↗</strong></button><br>${a.site}</p><p>${a.flow.join(' → ')}</p><p>${note(a)}</p></section>`).join('')
 return `두 모바일 앱의 ${mobileModes[m]}를 비교해줘. 같은 작업을 두 가지 방식으로 설계하고 필요한 조작 수, 오류 예방, 복귀 방법을 설명해줘.\n${mobilePair.map(a=>[a.site+' · '+a.name,a.flow.join(' → '),note(a),...mobileStats(a),a.url].join('\n')).join('\n\n')}`
}
function mobileDisplay(m,step){
 const v=$('#mobVisual')
 v.dataset.mode=m
 v.dataset.step=step
 v.innerHTML=mobileArt.plate(current,m,true,step)
 panel.querySelectorAll('[data-action="mobMode"]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.id===m))
 panel.querySelectorAll('[data-action="mobStep"]').forEach(el=>el.setAttribute('aria-pressed',m==='flow'&&+el.dataset.id===step))
 $('#mobLegend').textContent=m==='flow'?[current.screens[0].label+' · 시작 화면',mobileLegend.flow,current.screens[1].label+(current.related?' · 관련 예시':' · 다음 화면')][step]:mobileLegend[m]
 $('#mobHint').textContent=m==='flow'?[current.layout,current.action,current.outcome][step]:current.outcome
}
function mobileAction(key,id,b){
 if(key==='mobMode')mobileDisplay(id,1)
 else if(key==='mobStep')mobileDisplay('flow',+id)
 else if(key==='mobCompareMode'){
  b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
  $('#mobResult').dataset.mode=id
  mobileCompare()
 }else if(key==='mobZoom'){
  const v=$('#mobVisual'),m=v.dataset.mode
  zoom.innerHTML=button('shrink','','확대 닫기',icon('close'),'icon')+`<figure class="mobLarge">${mobileArt.screen(current,+id,m,false,+v.dataset.step)}<figcaption>${current.site}　/　${current.screens[id].label}</figcaption></figure>`
  zoom.showModal()
 }else if(key==='mobSave'){
  const file=document.createElement('a')
  file.href=URL.createObjectURL(new Blob([mobileArt.diagram(current)],{type:'image/svg+xml;charset=utf-8'}))
  file.download='Prompt-Atlas-'+code(current.id)+'-'+current.name.replaceAll('/','-')+'.svg'
  document.body.append(file);file.click();file.remove()
  setTimeout(()=>URL.revokeObjectURL(file.href),15000)
 }else if(key==='mobCompare')openGuide('mobile',current.id)
 else if(key==='mobCopy')copy(mobileCompare())
 else if(key==='mobAnalysis')copy([current.name+' · '+current.site,'재구성한 흐름 — '+current.flow.join(' → '),'결과 점검 — '+current.outcome,...mobileNotes(current).map(r=>r.join(' — ')),...mobileStats(current),current.url].join('\n'),'분석과 출처를 복사했어요.')
}
