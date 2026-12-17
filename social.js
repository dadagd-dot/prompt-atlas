'use strict'
const socialModes={original:'원본',grid:'레이아웃',type:'타이포그래피',color:'배색'}
const socialFormats=['인스타그램 피드','카드뉴스','인스타그램 스토리']
const socialShort=['피드','카드뉴스','스토리']
const socialSeries=[
 ['옥수수의 표정','비 오는 창가','마른 땅의 대화'],
 ['지구의 무게','뉴스 속 인구','설명과 비유'],
 ['거실 속 TV','시험 대상','항목별 결과'],
 ['제품 확대','사용 장면','모델 비교'],
 ['쇼핑 광고','사칭 수법','연도별 통계'],
 ['발표자','학급 회의','학생의 질문'],
 ['시즌 경고','해외 배송','기간과 품목'],
 ['쓰러진 벌','시원한 방','친구의 반문'],
 ['땀 흘리는 지구','불 꺼진 거리','촛불의 의미'],
 ['여행자의 표정','투어의 범위','피해 사례'],
 ['옷을 든 아이','화면 속 쇼핑','옷장 앞 대화']
]
// Feed, carousel and story reference numbers. The ninth set compares different campaigns.
const socialSets=[[1,12,23],[2,13,24],[3,14,25],[4,15,26],[5,16,27],[6,17,28],[7,18,29],[8,19,30],[9,20,24],[10,21,31],[11,22,32]]
const socialQuestions=[
 '판화와 옥수수 그림을 기준으로 제목과 일정이 양옆에 놓이는지, 위아래로 쌓이는지 살펴보세요.',
 '얼굴과 지구를 감싸는 윤곽을 따라가 보세요. 중심에 시선을 모으는 방식이 다릅니다.',
 '작은 분류명과 굵은 제목, 아래쪽 설명이 어떻게 분리되는지 살펴보세요.',
 '선글라스는 사용 장면을, 그라인더는 확대창을 이용해 제품의 특징을 보여 줍니다.',
 '폐막 안내와 쇼핑 광고에서 글자 뒤의 아이콘이 주제를 어떻게 암시하는지 비교해 보세요.',
 '구호를 도형 안에 담는 방법과 발표자의 말을 다음 장으로 넘기는 방법을 비교해 보세요.',
 '남은 기간과 중요한 날짜를 굵기로 알릴 때와 색으로 알릴 때의 차이를 확인하세요.',
 '접시 둘레의 소품과 벌 옆의 작은 고리가 시선을 어느 쪽으로 이끄는지 보세요.',
 '마주 보는 얼굴과 땀 흘리는 지구, 웃는 인물의 표정이 어떤 이야기를 예고하나요?',
 '별 모양과 느낌표가 각각 강조하는 문구의 길이와 위치를 살펴보세요.',
 '눈 모양의 창과 휴대폰 화면이 사진이나 삽화에서 어떤 부분만 남기는지 비교하세요.'
]
const socialLibrary=socialRows.map(([site,url,author,license,rights,frames,w,h,samples,name,en,subject,original,grid,type,color,use,feed,cards,story,labels,axes],i)=>{
 const no=i+1,id='U'+no,format=i<11?0:i<22?1:2,group=socialFormats[format]
 const {src,source}=frames[0],colors=samples.map(p=>p[2]),credit=author+(rights===url?'':' · '+license)
 const set=socialSets.find(t=>t[format]===no)
 const question=socialQuestions[set[0]-1]
 const korean=[feed,cards.split('>').join(' → '),story]
 const copyLines=korean.map((v,j)=>socialShort[j]+'　'+v).join('\n')
 const notes={original,grid,type,color}
 const details=Object.entries(notes).map(([k,v])=>(k==='original'?'구성 의도':socialModes[k])+' — '+v).join('\n')
 const analysis=[group+' · '+name+' · '+en,subject+' · '+credit,details,question,'표본색 — '+colors.join(' '),'한글 응용 — '+use,copyLines,url,...frames.map(f=>f.source),rights].join('\n')
 const mix=`‘${name}’ 기법으로 SNS 콘텐츠를 구성해줘. ${grid} ${type}`
 const prompt=`‘${use}’ 주제에 ‘${name}’ 기법을 적용한 한국어 SNS 캠페인을 설계해줘. ${group} 시안부터 보여줘.
참고 사례 — ${subject} (${credit})
${details}
참고 배색 — ${colors.join(' · ')}
다음 문구를 출발점으로 삼아 매체별로 전개해줘.
${copyLines}
피드 1080×1080 한 장, 카드뉴스 1080×1080 세 장, 스토리 1080×1920 한 장으로 만들어줘. 각 화면의 실제 한글 문안과 줄바꿈, 이미지 구도, 정렬축과 여백, 제목과 본문의 크기·굵기, 배경과 강조색의 HEX를 제시해줘. 카드뉴스는 한 장에 한 가지 정보만 담고, 스토리는 상하단 인터페이스와 겹치지 않게 행동 문구를 배치해줘. 세 형식에서 유지한 요소와 바꾼 요소를 설명해줘. 제공하지 않은 일정이나 수치는 빈칸으로 남기고 새 사진과 도형으로 구성해줘.`
 const fix=`‘${name}’ 기법으로 제작한 ${use} 시안을 검토해줘. ${original} 이 원리가 내 주제에 맞게 구현됐는지 확인하고, 피드 축소판의 첫인상과 카드뉴스의 앞뒤 연결, 스토리에서 가려지는 글자를 점검해줘. ${type} 이 위계를 참고해 한글 행갈이와 대비를 수정 전후로 보여줘.`
 return {id,no,name,en,site,url,source,author,license,rights,credit,subject,group,format,set,src,w,h,samples,colors,frames,
  sequence:socialSeries[i-11],modes:socialModes,axes:axes.split('/').map(infoNumbers),labels:infoNumbers(labels),notes,desc:original,
  use,question,korean,copyLines,analysis,prompt,mix,fix,tags:[site,subject,credit,...colors,'소셜 미디어 social media SNS 인스타그램 Instagram', ['feed','carousel 캐러셀 카드 뉴스','stories story'][format]].join(' ')}
})
atlas.items.push(...socialLibrary)
atlas.guide.refs.U=[['위키미디어 공용','https://commons.wikimedia.org/'],['National Eye Institute',socialLibrary[1].url],['환경교육포털',socialLibrary[11].url],['한국소비자원',socialLibrary[13].url]]
let socialGallery='original',socialPair
const socialPicker=()=>`<select id="socialGallery" aria-label="SNS 분석 방식">${Object.entries(socialModes).map(([k,v])=>`<option value="${k}" ${socialGallery===k?'selected':''}>${v}</option>`).join('')}</select>`
const socialIntro=()=>`<div><strong>정사각형에서 세로 화면으로</strong><p>피드 11편, 카드뉴스 11편, 스토리 10편. 같은 캠페인의 두 화면을 나란히 놓고 제목과 이미지가 어떻게 이동하는지 살펴보세요.</p></div>${button('guide','social','SNS 콘텐츠 비교','두 사례 비교 '+icon('arrow'))}`
function socialFrames(a){
 return a.sequence?`<div class="slideStrip" role="group" aria-label="카드뉴스 첫 세 장">${a.frames.map((f,i)=>`<button data-action="soFrame" data-id="${i}" aria-pressed="${!i}"><img src="${f.src}" alt=""><small>0${i+1}${i?'':' · 분석'}</small>${a.sequence[i]}</button>`).join('')}</div>`:''
}
function socialReading(a,m){
 return `<strong>${m==='original'?'구성 의도':socialModes[m]}</strong><p>${a.notes[m]}</p>`
}
function socialRelated(a){
 const paired=a.set[0]!==9
 return `<div class="soRelated"><h4>세 형식으로 보기</h4><small>${paired?'피드와 스토리는 같은 캠페인입니다. 카드뉴스는 별도 사례입니다.':'세 형식 모두 다른 캠페인의 사례입니다.'}</small>
 <div class="slideStrip">${a.set.map((n,j)=>{
  const x=socialLibrary[n-1]
  return `<button data-action="soOpen" data-id="${x.id}" aria-pressed="${x===a}"><img src="${x.src}" alt="${x.subject}"><small>${socialShort[j]}${a===x?' · 현재':''}</small>${x.name}</button>`
 }).join('')}</div><p>${a.question}</p></div>`
}
function socialDetail(a,heading){
 const m=cat==='U'?socialGallery:'original'
 show(`<div class="drawingSheet info">
 <div class="tag">SNS 콘텐츠　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls">${colorSwitch('soMode',Object.entries(socialModes),m,'SNS 분석 방식')}<button data-action="soCompare">두 사례 비교 ↗</button></div>
 <div class="igStudy">
 <div><button id="soDisplay" data-action="soZoom" data-id="${a.id}" data-mode="${m}" aria-label="${a.subject} 확대">${infoPlate(a,m,true)}${icon('zoom')}</button>
 <small id="igHint" aria-live="polite">${infoHints[m]}</small>${socialFrames(a)}</div>
 <div class="igSide"><h4>${a.subject}<small>${a.site}　/　${a.format===2?'9∶16':'1∶1'}${a.sequence?' · 표지 분석 및 첫 세 장':''}</small></h4>
 <div id="igReading" aria-live="polite">${socialReading(a,m)}</div>
 <button class="igChips" data-action="soMode" data-id="color">${a.sequence?'표지':'이미지'} 표본색 ↗</button>${infoSwatches(a)}
 ${socialRelated(a)}</div></div>
 <div class="posterCredit"><span>${esc(a.credit)}</span><div>${links([['출처',a.url],...a.frames.map((f,i)=>[a.sequence?i+1+'장 원본':'원본',f.source]),...(a.rights===a.url?[]:[[a.license,a.rights]])])}</div></div>
 <div class="edNotes webNotes">${Object.entries(a.notes).slice(1).map(([k,v])=>`<section><h4><button data-action="soJump" data-id="${k}">${socialModes[k]} ↗</button></h4><p>${v}</p></section>`).join('')}</div>
 <div class="slKorean"><h4>한글 응용 예시　/　${a.use}</h4>
 <ol>${a.korean.map((t,i)=>`<li class="${i===a.format?'slMain':''}"><small>${socialShort[i]}</small>${t}</li>`).join('')}</ol>
 ${button('soKorean',a.id,'한글 문구 복사',icon('copy')+'세 형식 문구 복사')}</div>
 <div class="typeInfo brandInfo"><div><h4>제작할 때</h4><p>${['작은 피드 썸네일에서도 주제와 핵심 이미지가 먼저 보이는지 확인하세요.','세 장을 나란히 놓고 공통 요소는 고정한 채 장마다 새 정보가 하나씩 드러나는지 확인하세요.','스토리 미리보기에서 계정명과 답장 영역이 문장이나 버튼을 가리지 않는지 확인하세요.'][a.format]} 구성선은 도감의 해석이며 색상은 웹용 이미지의 표본입니다.</p>
 <div class="brandFiles"><button data-action="soAnalysis">분석과 출처 복사</button><button data-action="soCompare">다른 사례와 비교 ↗</button></div>
 ${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="10">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div>`,heading,'detail U')
}
function socialGuide(start){
 const a=get(start)||socialPair?.[0]||socialLibrary[0]
 const b=(!start&&socialPair?.[1])||socialLibrary[a.set[a.format===0?2:0]-1]
 const pick=(x,j)=>`<select id="soPick${j}" aria-label="SNS 사례 ${j}">${socialFormats.map((g,i)=>`<optgroup label="${g}">${socialLibrary.filter(y=>y.format===i).map(y=>`<option value="${y.id}" ${x===y?'selected':''}>${code(y.id)}　${y.name}</option>`).join('')}</optgroup>`).join('')}</select>`
 return `<h3>SNS 콘텐츠 비교</h3><p>도판을 눌러 확대하거나 기법 이름으로 상세 해설과 제작 프롬프트를 열 수 있습니다.</p>
 <div class="edLab igLab soLab"><div>${pick(a,1)}${pick(b,2)}</div>
 ${colorSwitch('soPairMode',Object.entries(socialModes),'original','비교 방식')}
 <div id="igResult" data-mode="original"></div>
 <div class="brandFiles"><button data-action="soCopy">비교 프롬프트 복사</button></div></div>
 <h3>사례를 읽는 기준</h3>${notes([['형식과 원본','피드와 스토리는 인스타그램용으로 배포된 캠페인 이미지입니다. 카드뉴스는 한국소비자원과 환경교육포털에서 공개한 시리즈의 첫 세 장입니다. 한글 응용 문구는 도감에서 새로 작성했습니다.'],['분석 기준','점선은 정렬축, 주황 실선은 주요 문구, 파랑 점선은 보조 문구를 나타냅니다. 번호는 표본색 위치입니다. 카드뉴스의 분석 기준은 첫 장입니다.'],['출처와 이용 조건','원본은 비율을 유지해 웹용으로 변환했습니다. 각 작품의 출처와 이용 조건은 상세 화면에서 확인하세요. 로고와 사진에는 별도 권리가 있을 수 있습니다.']])}<div class="links">${links(atlas.guide.refs.U)}</div>`
}
function socialCompare(){
 const out=$('#igResult'),m=out.dataset.mode
 socialPair=[$('#soPick1').value,$('#soPick2').value].map(get)
 out.innerHTML=socialPair.map(a=>`<section><button class="igCompareFig" data-action="soZoom" data-id="${a.id}" data-mode="${m}" aria-label="${a.subject} 확대">${infoPlate(a,m,true)}</button>
 <h4><button data-action="detail" data-id="${a.id}">${a.name} ↗</button></h4>
 <small>${a.group} · ${a.subject}<br>${a.credit}</small><p>${a.notes[m]}</p>${m==='color'?infoSwatches(a):''}</section>`).join('')
 return `두 SNS 사례의 ${m==='original'?'구성 의도':socialModes[m]}를 비교해줘. 유지할 요소와 매체별로 바꿀 요소를 구분하고 같은 주제를 피드, 카드뉴스 세 장, 스토리로 전개해줘.\n${socialPair.map(a=>a.analysis).join('\n\n')}`
}
function socialAction(key,id,b){
 if(key==='soMode'||key==='soJump'||key==='soFrame'){
  const a=current,v=$('#soDisplay'),n=key==='soFrame'?+id:0
  const m=key==='soFrame'?'original':id
  v.dataset.mode=m
  v.dataset.index=n
  v.innerHTML=infoPlate({...a,...a.frames[n]},m,true)+icon('zoom')
  $('#igHint').textContent=n?`${n+1}장 · ${a.sequence[n]}　/　분석 보기를 누르면 표지로 돌아갑니다.`:infoHints[m]
  $('#igReading').innerHTML=n?`<strong>${a.sequence.join(' → ')}</strong><p>${a.notes.original}</p>`:socialReading(a,m)
  panel.querySelectorAll('.colorSwitch [data-action=soMode]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.id===m))
  panel.querySelectorAll('[data-action=soFrame]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.id===n))
  if(key==='soJump'||v.getBoundingClientRect().bottom<125)v.scrollIntoView({block:'center'})
 }else if(key==='soZoom'){
  const a=get(id),n=Number(b.dataset.index||0)
  infoZoom({...a,...a.frames[n],subject:a.subject+(a.sequence?' · '+a.sequence[n]:'')},b.dataset.mode)
 }else if(key==='soOpen'){
  if(current.id!==id)detail(get(id),socialLibrary)
 }else if(key==='soCompare')openGuide('social',current.id)
 else if(key==='soKorean')copy(current.copyLines,'한글 문구를 복사했어요.')
 else if(key==='soAnalysis')copy(current.analysis,'분석과 출처를 복사했어요.')
 else if(key==='soPairMode'){
  b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
  $('#igResult').dataset.mode=id
  socialCompare()
 }else if(key==='soCopy')copy(socialCompare())
}
