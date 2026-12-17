'use strict'
const slideModes={original:'원본',flow:'슬라이드 구성',viz:'정보 전달',grid:'레이아웃',type:'타이포그래피',color:'배색'}
const slideGroups=['도입과 전환','스토리와 개념','데이터와 근거','시연과 마무리']
// Three reading anchors followed by a focus rectangle, as percentages of the slide.
const slideGuides=[
 [13,13,37,33,78,60,2,5,64,52],[21,9,64,42,18,82,20,14,79,85],
 [21,40,61,31,62,64,50,25,44,46],[13,12,49,44,68,72,34,30,64,52],
 [8,40,41,40,77,40,2,30,91,20],[31,50,49,50,72,50,15,36,70,25],
 [16,11,24,38,61,51,3,29,91,28],[10,17,26,39,70,54,3,13,40,42],
 [31,30,43,51,63,73,17,32,75,48],[23,50,68,32,74,64,54,20,37,54],
 [26,50,50,50,79,50,3,38,94,25],[16,26,50,52,76,81,21,37,57,24],
 [50,10,20,46,53,46,38,18,30,80],[12,66,50,36,85,66,7,21,88,49],
 [32,10,25,47,68,62,46,25,51,66],[14,20,24,71,72,55,46,6,49,86],
 [28,6,29,48,66,48,6,35,88,24],[33,12,60,39,82,58,33,24,53,66],
 [17,34,51,52,89,67,14,28,81,52],[19,42,35,49,79,61,32,38,6,27],
 [46,75,48,39,80,70,28,28,45,58],[21,36,33,72,85,46,69,17,30,73],
 [32,16,48,50,73,69,2,12,96,79],[11,16,23,53,35,49,23,18,22,58],
 [22,53,39,31,65,46,34,9,59,78],[50,8,47,49,85,56,22,14,54,84],
 [19,35,52,40,79,73,8,18,85,78],[25,24,25,79,73,25,2,18,95,76],
 [82,15,72,52,26,48,51,32,47,43],[25,25,50,25,75,69,1,12,98,25],
 [33,32,54,42,72,74,10,22,80,26],[49,11,50,35,80,66,6,17,90,76]
]
const slideFile=(key,n)=>`assets/presentations/${key}${n}.webp`
const slideLibrary=slideRows.map(([ref,name,en,sequence,flow,viz,grid,type,color,use,labels,axes,samples,fonts,sizes,korean],i)=>{
 const k=ref[0],page=+ref.slice(1),no=i+1
 const [site,author,license,url,pdf,title]=slideSources[k],source=pdf+'#page='+page
 const tool='IG'.includes(k)?'PowerPoint':'Google',credit=`${author} · ${license}`
 const rights=license==='NASA NTRS'?url:'https://creativecommons.org/licenses/'+(license.includes('SA')?'by-sa':'by')+'/4.0/'
 const start=Math.max(1,page-1),slides=sequence.split('>').map((label,j)=>({label,page:start+j,src:slideFile(k,start+j)}))
 const group=slideGroups[Math.floor(i/8)],colors=samples.map(p=>p[2]),metrics=[fonts.join(' · '),sizes.join(' / ')+' pt'].filter(Boolean).join('　')
 const notes={original:sequence.split('>').join(' → '),flow,viz,grid,type,color}
 const details=Object.entries(notes).map(([m,v])=>(m==='original'?'발표 흐름':slideModes[m])+' — '+v).join('\n')
 const analysis=[name+' · '+en,title+' · p.'+page,credit,details,'한글 제목 예시 — '+korean.join(' → '),'PDF 텍스트 표본 — '+metrics,'색상 표본 — '+colors.join(' '),url,source,rights].join('\n')
 const mix=`‘${name}’ 기법으로 발표 자료를 구성해줘. ${flow} ${viz}`
 const prompt=`${use} 주제로 16:9 한국어 프레젠테이션 세 장을 설계해줘. ‘${name}’ 기법을 ${page-start+1}번째 장에 적용해줘.
참고 사례 — ${site} ${page}쪽. 다음 사례의 구성 원리를 새 주제와 청중에 맞게 바꿔줘.
${details}
한글 제목 예시 — ${korean.join(" → ")}
참고할 색상 — ${colors.join(' · ')}
각 장의 제목과 청중이 기억할 한 문장, 본문, 필요한 이미지나 도표, 정렬 기준과 여백, 글자 크기와 굵기, HEX별 역할을 정리해줘. 앞뒤 장에서 고정할 요소와 바꿀 요소를 구분하고 발표자의 연결 멘트도 작성해줘. 확인되지 않은 숫자와 출처는 입력할 자리로 남겨줘.`
 const fix=`‘${name}’ 기법으로 만든 ${use} 시안을 슬라이드 쇼 크기에서 검토해줘. ${viz} 이 의도가 보이는지 세 장을 나란히 확인하고 시선이 분산되는 요소, 한글 줄바꿈과 대비를 교정해줘. 화면에서 덜어낸 설명은 발표자 노트로 옮기고 수치와 출처를 보존해줘.`
 return {id:'S'+no,no,korean,group,name,en,slides,page,site,subject:site+' '+page+'쪽',author,title,source,url,license,rights,tool,credit,metrics,notes,analysis,use,prompt,fix,mix,
  colors,samples,w:1280,h:720,src:slideFile(k,page),modes:slideModes,flow:slides,points:slideGuides[i].slice(0,6),focus:slideGuides[i].slice(6),axes:axes.split('/').map(infoNumbers),labels:infoNumbers(labels),
  desc:flow+' '+viz,tags:[title,credit,tool,metrics,site,...colors,'발표 자료 PPT 프레젠테이션 디자인 슬라이드 presentation slide deck',tool==='PowerPoint'?'파워포인트':'구글'].join(' ')}
})
atlas.items.push(...slideLibrary)
atlas.guide.refs.S=Object.values(slideSources).map(([,,,url,,title])=>[title,url])
let slideGallery='original',slidePair
const slidePicker=()=>`<select id="slideGallery" aria-label="발표 자료 분석 방식">${Object.entries(slideModes).map(([k,v])=>`<option value="${k}" ${slideGallery===k?'selected':''}>${v}</option>`).join('')}</select>`
const slideIntro=()=>`<div><strong>한 장에서 다음 장으로</strong><p>발표 자료 6편에서 고른 디자인 기법 32가지. 연속된 세 장을 넘겨 보며 메시지와 화면의 변화를 살펴보세요.</p></div>${button('guide','presentations','프레젠테이션 비교','두 사례 비교 '+icon('arrow'))}`
const slideHints={original:'슬라이드를 누르면 크게 볼 수 있습니다.',flow:'번호는 한 장 안에서 제안하는 읽기 순서입니다.',viz:'메시지를 전달하는 핵심 영역을 밝게 표시했습니다.',grid:'점선은 주요 정렬축과 여백을 나타냅니다.',type:'주황 실선과 파랑 점선은 주 요소와 보조 요소입니다.',color:'번호는 HEX 값을 채집한 위치입니다.'}
function slideStrip(a){
 return `<div class="slideStrip" role="group" aria-label="발표 순서">${a.slides.map((s,i)=>`<button data-action="slFrame" data-id="${i}" aria-pressed="${s.page===a.page}"><img src="${s.src}" alt=""><small>${s.page===a.page?'분석 · ':''}p.${s.page}</small>${s.label}</button>`).join('')}</div>`
}
function slideReading(a,m){
 return `<strong>${m==='original'?'세 장의 흐름':slideModes[m]}</strong><p>${m==='flow'?'화면 위의 세 지점을 번호 순서대로 살펴보세요.':a.notes[m]}</p>`
}
function slideDetail(a,heading){
 const m=cat==='S'?slideGallery:'original'
 show(`<div class="drawingSheet info">
 <div class="tag">프레젠테이션　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls">${colorSwitch('slMode',Object.entries(slideModes),m,'발표 자료 분석 방식')}<button data-action="slCompare">두 사례 비교 ↗</button></div>
 <div class="igStudy">
 <div><button id="slDisplay" data-action="slZoom" data-id="${a.id}" data-mode="${m}" aria-label="슬라이드 확대">${infoPlate(a,m,true)}${icon('zoom')}</button>
 <small id="slHint" aria-live="polite">${slideHints[m]}</small>${slideStrip(a)}</div>
 <div class="igSide"><h4>${a.site}　<small>p.${a.page} / PDF 제작 정보 · ${a.tool}</small></h4>
 <div id="igReading" aria-live="polite">${slideReading(a,m)}</div>
 <button class="igChips" data-action="slMode" data-id="type">PDF 글자 표본 ↗</button>
 <p class="slMetric">${a.metrics}</p>
 <button class="igChips" data-action="slMode" data-id="color">슬라이드 표본색 ↗</button>${infoSwatches(a)}
 <p class="igCaution"><b>슬라이드 구성</b>　${a.notes.flow}</p></div></div>
 <div class="posterCredit"><span>${esc(a.credit)}</span><div>${links([['발표 자료',a.url],['PDF '+a.page+'쪽',a.source],...(a.rights===a.url?[]:[[a.license,a.rights]])])}</div></div>
 <div class="slKorean"><h4>한글 제목 예시　/　${a.use}</h4>
 <ol>${a.korean.map((t,i)=>`<li class="${a.slides[i].page===a.page?'slMain':''}"><small>0${i+1}</small>${t}</li>`).join('')}</ol>
 ${button('slKorean',a.id,'한글 제목 예시 복사',icon('copy')+'제목 3개 복사')}</div>
 <div class="edNotes webNotes">${Object.entries(a.notes).slice(2).map(([k,v])=>`<section><h4><button data-action="slJump" data-id="${k}">${slideModes[k]} ↗</button></h4><p>${v}</p></section>`).join('')}</div>
 <div class="typeInfo brandInfo"><div><h4>제작할 때</h4><p>표본은 공개 PDF에 남아 있는 글꼴과 크기입니다. 실제 PPT 편집값과 다를 수 있습니다. 구성선과 읽기 순서는 도감에서 재구성했습니다.</p>
 <div class="brandFiles"><button data-action="slAnalysis">분석과 출처 복사</button><button data-action="slCompare">다른 사례와 비교 ↗</button></div>
 ${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="10">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div>`,heading,'detail S')
}
function slideGuide(start){
 const a=get(start)||slidePair?.[0]||slideLibrary[0]
 const b=(!start&&slidePair?.[1])||slideLibrary[a.no%slideLibrary.length]
 const pick=(x,j)=>`<select id="slPick${j}" aria-label="발표 사례 ${j}">${slideLibrary.map(y=>`<option value="${y.id}" ${x===y?'selected':''}>${code(y.id)}　${y.name}</option>`).join('')}</select>`
 return `<h3>프레젠테이션 비교</h3><p>도판을 누르면 크게 볼 수 있습니다. 기법 이름을 누르면 앞뒤 맥락과 제작 프롬프트가 열립니다.</p>
 <div class="edLab igLab slLab"><div>${pick(a,1)}${pick(b,2)}</div>
 ${colorSwitch('slPairMode',Object.entries(slideModes),'original','비교 방식')}
 <div id="igResult" data-mode="original"></div>
 <div class="brandFiles"><button data-action="slCopy">비교 프롬프트 복사</button></div></div>
 <h3>발표 자료를 읽는 기준</h3>${notes([['슬라이드 구성','연속된 세 장의 축소판은 발표 원본의 순서입니다. 큰 화면의 번호와 구성선은 도감에서 분석한 읽기 순서와 정렬축입니다. 애니메이션과 구두 설명은 포함되지 않습니다.'],['표본 읽기','검색창에 PowerPoint를 입력하면 해당 도구로 만든 발표 자료만 볼 수 있습니다. PDF 제작 정보에서 확인한 PowerPoint와 Google 자료를 구분했습니다. 글자 표본은 PDF 텍스트의 일부 글꼴과 크기입니다. 글꼴 이름이 식별되지 않으면 크기만 표시합니다. 화면 비율과 PDF 변환 방식에 따라 편집기 값과 차이가 납니다. HEX는 화면의 네 지점에서 채집했습니다.'],['원본과 이용 조건','발표 자료를 웹용 이미지로 변환했으며 원본의 페이지 순서를 유지했습니다. 각 슬라이드의 사진과 로고 등에는 별도 이용 조건이 있을 수 있습니다. 아래 링크와 개별 자료의 크레디트를 확인하세요.']])}<div class="links">${links(atlas.guide.refs.S)}</div>`
}
function slideCompare(){
 const out=$('#igResult'),m=out.dataset.mode
 slidePair=[$('#slPick1').value,$('#slPick2').value].map(get)
 out.innerHTML=slidePair.map(a=>`<section><button class="igCompareFig" data-action="slZoom" data-id="${a.id}" data-mode="${m}" aria-label="${a.subject} 확대">${infoPlate(a,m,true)}</button>
 <h4><button data-action="detail" data-id="${a.id}">${a.name} ↗</button></h4>
 <small>${a.subject} · ${a.credit}</small><p>${a.notes[m]}</p>${m==='color'?infoSwatches(a):m==='type'?`<small>${a.metrics}</small>`:''}</section>`).join('')
 return `두 발표 자료의 ${m==='original'?'슬라이드 흐름':slideModes[m]}를 비교해줘. 같은 주제로 각각 세 장씩 기획하고 핵심 메시지를 드러내는 순서와 청중에게 맞는 방식, 장 사이의 연결 멘트를 제시해줘.\n${slidePair.map(a=>a.analysis).join('\n\n')}`
}
function slideFrame(a,n){
 const s=a.slides[n]
 return {...a,src:s.src,subject:a.site+' '+s.page+'쪽'}
}
function slideAction(key,id,b){
 if(key==='slMode'||key==='slJump'||key==='slFrame'){
  const a=current,v=$('#slDisplay')
  const n=key==='slFrame'?+id:a.slides.findIndex(s=>s.page===a.page)
  const s=a.slides[n],primary=s.page===a.page
  if(key!=='slFrame')v.dataset.mode=id
  const m=primary?v.dataset.mode:'original'
  v.dataset.index=n
  v.innerHTML=infoPlate(slideFrame(a,n),m,true)+icon('zoom')
  $('#slHint').textContent=primary?slideHints[m]:`p.${s.page} · ${s.label}　/　분석 보기를 누르면 ${a.page}쪽으로 돌아갑니다.`
  $('#igReading').innerHTML=primary?slideReading(a,m):`<strong>발표 흐름 · p.${s.page}</strong><p>${a.notes.original}</p><p>${a.notes.viz}</p>`
  panel.querySelectorAll('.colorSwitch [data-action=slMode]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.id===m))
  panel.querySelectorAll('[data-action=slFrame]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.id===n))
  if(key==='slJump'||v.getBoundingClientRect().bottom<125)v.scrollIntoView({block:'center'})
 }else if(key==='slZoom'){
  const a=get(id),n=b.dataset.index
  const frame=n===undefined?a:slideFrame(a,+n)
  infoZoom(frame,a.src===frame.src?b.dataset.mode:'original')
 }else if(key==='slCompare')openGuide('presentations',current.id)
 else if(key==='slKorean')copy(current.korean.join('\n'),'한글 제목을 복사했어요.')
 else if(key==='slAnalysis')copy(current.analysis,'분석과 출처를 복사했어요.')
 else if(key==='slPairMode'){
  b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
  $('#igResult').dataset.mode=id
  slideCompare()
 }else if(key==='slCopy')copy(slideCompare())
}
