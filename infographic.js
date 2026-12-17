'use strict'
const infoModes={original:'원본',flow:'정보 구조',viz:'시각화',grid:'레이아웃',type:'타이포그래피',color:'배색'}
const infoRefs=[
 ['U.S. Census Bureau','https://www.census.gov/library/visualizations.html'],
 ['W. E. B. Du Bois · 1900 파리 만국박람회','https://github.com/ajstarks/dubois-data-portraits/tree/master/challenge'],
 ['Our World in Data','https://ourworldindata.org/'],['CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'],
 ['NOAA · National Ocean Service','https://oceanservice.noaa.gov/infographics/']
]
const infoNumbers=s=>s.split(' ').map(Number)
const infographicLibrary=infographicRows.map(([site,url,source,src,w,h,samples,name,en,subject,path,viz,grid,type,color,check,use,points,focus,axes,labels,question],i)=>{
 const no=i+1,id='J'+no,group=['비교와 분포','구성과 비율','시간과 공간','원리와 과정'][Math.floor(i/8)]
 const colors=samples.map(p=>p[2]),flow=path.split('>')
 const credit=site==='Our World in Data'?site+' · CC BY 4.0':site==='W. E. B. Du Bois'?site+' · 1900 파리 만국박람회':site
 const notes={original:question,flow:flow.join(' → '),viz,grid,type,color}
 const analysis=[name+' · '+subject,credit,...Object.entries(notes).map(([k,v])=>(k==='original'?'사례의 질문':infoModes[k])+' — '+v),'표본색 — '+colors.join(' '),'해석 주의 — '+check,url,source].join('\n')
 const mix=`‘${name}’ 기법으로 정보를 정리해줘. ${viz} ${grid}`
 const prompt=`${use} 주제로 한 장짜리 한국어 인포그래픽을 설계해줘. 독자가 답을 얻을 질문 한 개와 핵심 메시지 한 문장부터 제안해줘.
참고할 기법은 ‘${name}’이야. 아래 사례의 시각 원리를 새 주제에 맞게 응용해줘.
사례 — ${subject} (${credit})
${Object.entries(notes).map(([k,v])=>(k==='original'?'사례의 질문':infoModes[k])+' — '+v).join('\n')}
참고 배색 — ${colors.join(' · ')}
내가 제공한 자료에 없는 수치나 인과관계는 만들지 말고 필요한 항목은 빈칸으로 표시해줘. 비교 기준과 단위, 시점, 출처를 적고 색 외에 글자나 모양으로도 범주를 구분해줘.
읽는 순서, 도표의 선택 이유, 제목·본문·주석의 크기, 색의 역할을 설명하고 편집 가능한 SVG 시안과 대체 텍스트를 작성해줘.`
 const fix=`‘${name}’ 인포그래픽을 검토해줘. 원본 사례의 주의점은 다음과 같아. ${check} 이 원리를 내 자료에 적용해 오해할 만한 지점과 수정안을 짝지어 줘. 수치와 출처를 보존하고 모바일에서 읽기 어려운 범례와 주석을 다시 배치해줘.`
 return {id,no,site,url,source,src,w,h,samples,colors,name,en,subject,group,credit,flow,notes,analysis,check,use,mix,prompt,fix,
  points:infoNumbers(points),focus:infoNumbers(focus),axes:axes.split('/').map(infoNumbers),labels:infoNumbers(labels),desc:subject+' · '+viz,
  tags:[credit,source,subject,check,...colors,'인포그래픽 데이터 시각화 차트 다이어그램 infographic visualization 정보 디자인',site==='W. E. B. Du Bois'?'뒤보이스 듀보이스 역사 도판':''].join(' ')}
})
atlas.items.push(...infographicLibrary)
atlas.guide.refs.J=infoRefs

let infoGallery='original',infoPair
function infoPicker(){
 return `<select id="infoGallery" aria-label="인포그래픽 분석 방식">${Object.entries(infoModes).map(([k,v])=>`<option value="${k}" ${infoGallery===k?'selected':''}>${v}</option>`).join('')}</select>`
}
function infoIntro(){
 return `<div><strong>어디서 읽기 시작할까</strong><p>통계 그래픽부터 과학 도해까지 32개 사례를 모았습니다. 원본에 읽는 순서와 구성선을 겹쳐 보세요.</p></div>${button('guide','infographics','인포그래픽 비교','두 사례 비교 '+icon('arrow'))}`
}
function infoOverlay(a,m){
 const mark=(x,y,i)=>`<b style="left:${x}%;top:${y}%">${i+1}</b>`
 const box=([x,y,w,h],cl)=>`<i class="${cl}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></i>`
 if(m==='flow')return `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${a.points.join(' ')}" fill="none" stroke="white" stroke-width="4" vector-effect="non-scaling-stroke"/><polyline points="${a.points.join(' ')}" fill="none" stroke="#151515" stroke-dasharray="5 4" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`+a.flow.map((_,i)=>mark(a.points[2*i],a.points[2*i+1],i)).join('')
 if(m==='color')return a.samples.map(([x,y,c],i)=>mark(x,y,i)).join('')
 if(m==='type')return box(a.labels,'major')+box(a.labels.slice(4),'minor')
 if(m==='viz')return box(a.focus,'focus')
 if(m==='grid')return a.axes.map((arr,j)=>arr.map(v=>`<i class="${j?'h':'v'}" style="${j?'top':'left'}:${v}%"></i>`).join('')).join('')
 return ''
}
function infoPlate(a,m='original',large=false){
 return `<span class="igStage" style="--ratio:${a.w/a.h};--paper:${a.colors[0]}"><span class="igSheet"><img src="${a.src}" width="${a.w}" height="${a.h}" alt="${esc(a.subject+' · '+a.credit+' · '+(a.modes||infoModes)[m])}" loading="${large?'eager':'lazy'}"><span class="igOverlay" aria-hidden="true">${infoOverlay(a,m)}</span></span></span>`
}
function infoSwatches(a){
 return `<div class="webSwatches">${a.colors.map((hex,j)=>button('chip',hex,hex+' 복사',`<i style="background:${hex}"><b>${j+1}</b></i><code>${hex}</code>`)).join('')}</div>`
}
const infoHints={original:'도판을 누르면 확대됩니다.',flow:'번호는 도감에서 제안하는 읽기 순서입니다.',viz:'밝은 영역에서 정보가 어떻게 표현됐는지 살펴보세요.',grid:'점선은 주요 정렬축과 단 구분입니다.',type:'주황 실선은 제목, 파랑 점선은 보조 정보입니다.',color:'번호는 아래 HEX 코드를 채집한 위치입니다.'}
function infoReading(a,m){
 return `<strong>${m==='original'?'도판이 답하는 질문':infoModes[m]}</strong><p>${m==='flow'?'도판의 번호를 따라 세 지점을 확인하세요.':a.notes[m]}</p>`
}
function infoDetail(a,heading){
 const m=cat==='J'?infoGallery:'original'
 show(`<div class="drawingSheet info">
 <div class="tag">인포그래픽　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls">${colorSwitch('igMode',Object.entries(infoModes),m,'도판 분석 방식')}<button data-action="igCompare">두 사례 비교 ↗</button></div>
 <div class="igStudy">
 <div><button id="igDisplay" data-action="igZoom" data-id="${a.id}" data-mode="${m}" aria-label="${a.subject} 확대">${infoPlate(a,m,true)}${icon('zoom')}</button><small id="igHint">${infoHints[m]}</small></div>
 <div class="igSide"><h4>${a.subject}</h4><small>${a.credit}</small>
 <div id="igReading" aria-live="polite">${infoReading(a,m)}</div>
 <button class="igFlow" data-action="igMode" data-id="flow">${a.flow.map((v,i)=>`<span><b>0${i+1}</b> ${v}</span>`).join('')}</button>
 <button class="igChips" data-action="igMode" data-id="color">도판 표본색 ↗</button>${infoSwatches(a)}
 <p class="igCaution"><b>해석할 때</b>　${a.check}</p></div></div>
 <div class="posterCredit"><span>구성선과 읽기 순서는 도감의 해석입니다. 색상은 이미지 표본값입니다.</span><div>${links([['출처',a.url],['원본 이미지',a.source],...(a.site==='Our World in Data'?[infoRefs[3]]:[])])}</div></div>
 <div class="edNotes webNotes">${Object.entries(a.notes).slice(2).map(([k,v])=>`<section><h4><button data-action="igJump" data-id="${k}">${infoModes[k]} ↗</button></h4><p>${v}</p></section>`).join('')}</div>
 <div class="typeInfo brandInfo"><div><h4>응용 과제　/　${a.use}</h4>
 <div class="brandFiles"><button data-action="igAnalysis">분석과 출처 복사</button><button data-action="igCompare">다른 사례와 비교 ↗</button></div>
 ${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="10">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div>`,heading,'detail J')
}
function infoGuide(start){
 const a=get(start)||infoPair?.[0]||infographicLibrary[0]
 const b=(!start&&infoPair?.[1])||infographicLibrary[a.no%infographicLibrary.length]
 const pick=(x,j)=>`<select id="igPick${j}" aria-label="인포그래픽 사례 ${j}">${infographicLibrary.map(y=>`<option value="${y.id}" ${x===y?'selected':''}>${code(y.id)}　${y.name}</option>`).join('')}</select>`
 return `<h3>인포그래픽 비교</h3><p>두 도판을 같은 기준으로 읽어 보세요. 도판을 누르면 확대되고 기법 이름을 누르면 상세 분석이 열립니다.</p>
 <div class="edLab igLab"><div>${pick(a,1)}${pick(b,2)}</div>
 ${colorSwitch('igPairMode',Object.entries(infoModes),'original','비교 방식')}
 <div id="igResult" data-mode="original"></div>
 <div class="brandFiles"><button data-action="igCopy">비교 프롬프트 복사</button></div></div>
 <h3>도판을 읽는 기준</h3>${notes([['정보 구조','번호는 주제와 근거, 해석을 찾아가는 한 가지 순서입니다. 도표는 길이·면적·위치와 데이터의 관계를, 설명 그림은 시간과 원인·결과의 연결을 봅니다.'],['표현과 배색','구성선과 글자 영역은 도감에서 표시한 근사 범위입니다. 번호를 붙인 네 지점의 HEX는 압축된 이미지에서 채집해 실제 제작 색과 차이가 있습니다.'],['도판 출처','공개 도판을 웹용으로 변환했습니다. Our World in Data의 차트는 CC BY 4.0이며 원자료 제공자는 도판 하단에 표시됩니다. 뒤보이스의 1900년 도판은 당시의 용어와 분류를 담은 역사 자료입니다. 원본 이미지는 각 상세 화면에서 확인하세요.']])}<div class="links">${links(infoRefs)}</div>`
}
function infoCompare(){
 const out=$('#igResult'),m=out.dataset.mode
 infoPair=[$('#igPick1').value,$('#igPick2').value].map(get)
 out.innerHTML=infoPair.map(a=>`<section><button class="igCompareFig" data-action="igZoom" data-id="${a.id}" data-mode="${m}" aria-label="${a.subject} 확대">${infoPlate(a,m,true)}</button>
 <h4><button data-action="detail" data-id="${a.id}">${a.name} ↗</button></h4>
 <small>${a.subject} · ${a.credit}</small><p>${a.notes[m]||a.notes.viz}</p>${m==='color'?infoSwatches(a):''}</section>`).join('')
 return `두 인포그래픽의 ${m==='original'?'정보 전달 방식':infoModes[m]}를 비교해줘. 같은 자료를 두 기법으로 설계하면 각각 무엇을 쉽게 읽고 무엇을 오해할 수 있는지 설명해줘. 내 자료에 적절한 방식을 추천하고 한글 제목, 도표와 범례, 주석 순으로 시안을 구성해줘.\n${infoPair.map(a=>a.analysis).join('\n\n')}`
}
function infoAction(key,id,b){
 if(key==='igMode'||key==='igJump'){
  const v=$('#igDisplay')
  v.dataset.mode=id
  v.innerHTML=infoPlate(current,id,true)+icon('zoom')
  $('#igHint').textContent=infoHints[id]
  $('#igReading').innerHTML=infoReading(current,id)
  panel.querySelectorAll('.colorSwitch [data-action=igMode]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.id===id))
  if(key==='igJump'||v.getBoundingClientRect().bottom<125)v.scrollIntoView({block:'center'})
 }else if(key==='igZoom'){
  const a=get(id)
  infoZoom(a,b.dataset.mode)
 }else if(key==='igScale'){
  const view=$('.igScroll'),big=view.classList.toggle('double')
  b.setAttribute('aria-pressed',big)
  b.textContent=big?'전체 보기':'2배 확대'
  view.scrollLeft=(view.scrollWidth-view.clientWidth)/2
  view.scrollTop=(view.scrollHeight-view.clientHeight)/2
 }else if(key==='igCompare')openGuide('infographics',current.id)
 else if(key==='igAnalysis')copy(current.analysis,'분석과 출처를 복사했어요.')
 else if(key==='igPairMode'){
  b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
  $('#igResult').dataset.mode=id
  infoCompare()
 }else if(key==='igCopy')copy(infoCompare())
}

function infoZoom(a,m){
  zoom.innerHTML=button('shrink','','확대 닫기',icon('close'),'icon')+`<button class="igScale" data-action="igScale" aria-pressed="false">2배 확대</button><figure class="igBig"><div class="igScroll" tabindex="0">${infoPlate(a,m,true)}</div><figcaption>${a.subject} · ${a.credit}</figcaption></figure>`
  zoom.showModal()
}
