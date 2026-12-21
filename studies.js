'use strict'
function makeStudy({id,route,title,rows,orgs,sources,groups,summary,note,tip,downloads}){
 const writing=id==='CW',initial=id==='IN',mc=id==='MC',cl=mc||id==='CL',ms=cl||id==='MS'
 const penPrompt=mc?modernPrompt:calligraphyPrompt,penSettings=mc?modernSettings:calligraphySettings
 const kinds=cl?{design:'연습지 제작',sample:'디자인 적용',fix:'필체 교정'}:writing?{design:'문구 작성',sample:'타이포와 배치',fix:'문장 다듬기'}:{design:'도안 제작',sample:'매체 적용',fix:'시안 검토'}
 const modes=ms?{surface:mc?'작품 도판':'필사본 도판',use:mc?'획·각도·필압':cl?'획과 펜 각도':'확대와 배색',both:'함께 보기'}:{surface:writing?'적용 예시':'창작 도안',use:writing?'수정 전후':'구조와 배색',both:'함께 보기'}
 const label=mc?'근현대 서체 비교':cl?'서체 비교':ms?'필사본 장식 비교':writing?'카피 비교와 편집':initial?'머리글자 비교':'세계 카드 비교'
 const task=mc?'같은 낱말을 두 방식으로 그려줘. 글자 구조와 연결선, 펜 각도와 글자 축, 힘을 주고 푸는 지점을 나란히 비교해줘. 제시된 수치는 연습용이야.':cl?'같은 낱말을 두 서체로 쓴 연습지를 만들어줘. 각 서체의 몸통 폭, 속공간, 꺾임, 이음선과 펜촉 각도를 비교하고 실제 자료와 연습을 위한 설정을 구분해줘.':ms?'두 필사본의 모티프와 위치, 읽는 순서, 배색을 비교해줘. 같은 본문을 두 방식으로 조판하고 함께 쓸 수 있는 요소와 그 이유도 알려줘.':writing?'각각의 목적, 문장의 길이와 어조, 활자 위계를 비교해줘. 같은 내용을 두 방식으로 쓰고 한 지면에서 어떻게 연결할지 보여줘.':initial?'같은 글자를 써서 두 시안을 나란히 설계해줘. 획, 속공간, 모티프, 본문과의 관계를 비교하고 두 용어를 동시에 적용할 수 있는지도 설명해줘.':'두 양식을 따로 그려서 패의 비율, 무늬와 숫자의 위치, 상징과 배색을 비교해줘. 지역과 판본에 따른 차이와 새로 해석한 부분을 밝혀줘.'
 function prompt(a,kind='design',subject='',spec=''){
  if(cl)return penPrompt(a,kind,subject,spec)
  if(ms)return manuscriptPrompt(a,kind,subject,spec)
  const lead=`‘${subject||(writing?a.use:a.example)}’에 적용할 ${a.name} (${a.en}) 작업을 도와줘.
${spec||'필요한 대상과 매체, 작업 조건을 먼저 질문해줘.'}
${a.desc}
${writing?'작성법':'모티프'} — ${a.reason}
${writing?'활자와 배치':'화면 구성'} — ${a.layout}
${writing?'문구 틀\n':'참고 배색 '}${a.template}
확인할 점 — ${a.check}`
  if(writing)return lead+'\n'+({
   design:'참고 예시는 “'+a.example+'”이야. 내 작업에 맞게 담백한 안, 구체적인 장면을 담은 안, 짧고 강한 안을 작성하고 추천 이유를 한 줄씩 알려줘.',
   sample:'지면과 화면 배치를 설계해줘. 제목과 본문, 행동 유도 요소 중 필요한 부분을 골라 활자 크기 비율, 행간, 정렬과 실제 줄바꿈을 인쇄물과 모바일용으로 각각 보여줘.',
   fix:'기존 원문이 없으면 요청해줘. 문구를 검토하고 모호하거나 반복되는 단어를 찾아 수정 전과 후, 수정 이유를 보여줘. 독자가 다음에 할 행동이 분명한지도 점검해줘.'
  })[kind]+'\n확인되지 않은 사실, 수치, 후기와 혜택을 만들지 말고 [확인 필요]로 표시해줘.'
  const brief=initial?'첫 글자와 본문 첫 문장을 확인해줘. 글자의 뼈대와 장식이 만나는 지점, 속공간이 남는 방향과 본문 기준선을 구체적으로 정해줘.':'어느 지역과 판본에서 가져온 특징인지 표시하고 패의 윤곽, 방향, 중심 도상, 식별 표지의 위치를 정해줘.'
  return lead+'\n'+brief+'\n'+({
   design:'“'+a.example+'”을 구성 참고로 삼아 독자적인 도안 한 점을 정면에서 보여줘. 스케치, 윤곽, 채색, 축소 검수 순서로 제작 방법을 설명해줘.',
   sample:initial?'책의 장 첫 페이지와 모바일 본문에 적용한 두 조판 시안을 보여줘. 글줄 수, 본문과의 간격, 장식을 줄일 부분을 표시해줘.':'인쇄할 패 세 장과 패키지 앞면을 설계해줘. 한 벌 전체에서 고정할 요소, 패마다 바꿀 요소를 나누고 손에 쥐었을 때의 가독성을 설명해줘.',
   fix:'내가 만든 시안을 요청하고, 이 양식의 특징과 일치하는 부분, 구분이 어려운 부분, 수정 방법을 표로 검토해줘. 실제 사용 크기에서의 식별성도 점검해줘.'
  })[kind]+'\n원본이나 상용 디자인을 복제하지 말고 자료에서 확인된 특징과 창작한 요소를 구분해줘.'
 }
 const library=rows.map((row,i)=>{
  const [name,en,use,desc,layout,reason]=row
  const [example,check,peer,related,tags,colors]=writing?[row[7],...row.slice(9)]:row.slice(6)
  const no=i+1,num=id+String(no).padStart(3,'0'),lines=s=>s.replaceAll('~','\n')
  const a={id:id+no,no,num,name,en,use,site:use,desc,layout,reason,check,peer:id+peer,related,source:sources[i],org:orgs[i],group:groups[Math.floor(i*groups.length/rows.length)],src:route+'/'+num+(ms?'.jpg':'.webp'),applied:route+'/'+num+'.svg',example:lines(example),before:writing?lines(row[6]):'',template:writing?lines(row[8]):colors.split(' ').map(c=>'#'+c).join(' ')}
  if(mc){
   const {fields,...info}=modernExamples[i]
   Object.assign(a,info,{site:example,template:colors})
  }else if(cl){
   const {spot,tag,project,license,rights,angle,height,word,drill}=calligraphyExamples[i]
   Object.assign(a,{spot,tag,project,license,rights,angle,height,word,drill,site:example,template:colors})
  }else if(ms){
   const {spot,tag,project,license,rights,roles}=manuscriptExamples[i]
   const colorPlan=a.template.split(' ').map((c,j)=>roles[j]+' '+c).join(', ')
   Object.assign(a,{spot,tag,project,license,rights,roles,colorPlan,site:example})
  }
  a.tags=[tags,mc?'근현대 서양 캘리그래피 캘리그라피 western calligraphy 필압 펜 각도 '+a.method+' '+a.word+' '+a.spot+' '+a.touch:cl?'중세 서양 서체 캘리그라피 캘리그래피 calligraphy 필사체 필사본 서예 펜 각도 '+a.word+' '+a.spot:ms?'중세 필사본 장식 사본 medieval manuscript '+a.spot+' '+a.project:writing?'copywriting 카피 문구':initial?'장식 문자 이니셜 필사본 illuminated initials':'세계 카드 playing cards',layout,reason,a.before,a.example,a.template,check,a.org].join(' ')
  a.prompt=prompt(a);a.sample=prompt(a,'sample');a.fix=prompt(a,'fix')
  a.mix=`${name} (${en})을 적용해줘. ${reason} ${layout} ${writing?'확인되지 않은 내용은 질문해줘.':cl?'연습 설정 '+a.template:'참고 배색 '+a.template} ${check}`
  return a
 })
 atlas.items.push(...library)
 let nibAngle
 let mode='both',kind='design',subject='',spec='',drafts={},gallery='surface',pair
 const intro=()=>`<div><strong>${group||title+' '+rows.length+'편'}</strong><p>${summary}</p></div>${button('guide',route,label,label+' '+icon('arrow'))}`
 const picker=()=>`<select id="studyGallery" aria-label="${title} 도판 보기">${Object.entries(modes).map(([k,v])=>`<option value="${k}" ${gallery===k?'selected':''}>${v}</option>`).join('')}</select>`
 function frame(a,view='surface',zoomable=false){
  return `<span class="txPhotos ${view}${ms?' folioPlate':''}">${(view==='both'?['surface','use']:[view]).map(v=>{
   const pic=v==='surface',caption=pic?(ms?a.example:a.use):modes.use
   const img=`<img src="${pic?a.src:a.applied}" alt="${esc(pic?a.name+' · '+a.example:writing?'수정 전 '+a.before+' / 개선 예 '+a.example:a.reason+' '+a.layout+' '+a.template)}" loading="${zoomable?'eager':'lazy'}" width="900" height="900">`
   return zoomable?`<button data-action="zoom" data-id="${a.id}" aria-label="${caption} 확대">${img}<span>${caption} ${icon('zoom')}</span></button>`:img
  }).join('')}</span>`
 }
 const source=a=>a.original?'<small>Prompt Atlas · 창작 시안</small>':ms?`<div class="msCredit"><a href="${esc(a.source)}" target="_blank" rel="noopener noreferrer">${a.org} · 공개 도판 ↗</a>　<a href="${a.rights}" target="_blank" rel="noopener noreferrer">${a.license} ↗</a></div>`:`<a class="pmLink" href="${esc(a.source)}" target="_blank" rel="noopener noreferrer">${esc(a.org)} · 참고 자료 ↗</a>`
 const views=()=>colorSwitch('studyView',Object.entries(modes),mode,'이미지 보기')
 const field=ph=>`<label class="txField">적용 대상<input id="studySubject" maxlength="100" placeholder="${ph}" value="${esc(subject)}" autocomplete="off"></label><label class="txField">${writing?'작성 조건 또는 원문':mc?'쓸 문구, 도구와 판형':cl?'쓸 문구, 펜촉 폭과 판형':ms?'본문과 판형, 원하는 장식':initial?'첫 글자와 본문, 판형':'패의 주제와 규격'}<textarea id="studySpec" rows="3" maxlength="2000" placeholder="${writing?'독자와 매체, 포함할 내용이나 고치고 싶은 문장':mc?'예) Dear June, 포인티드 펜, A5 세로':cl?'예) Lumen, 3mm 평펜, A4 가로':ms?'예) A5 세로, 한글 산문 12행, 하단 여백에 작은 새':initial?'예) B로 시작하는 동화의 첫 장, 세 줄 높이':'예) 항해를 주제로 한 기념 카드, 63 × 88 mm'}">${esc(spec)}</textarea></label>`
 const file=(path,label)=>`<a download="${path.split('/').pop()}" href="${ms?manuscriptFile(path,mc?globalThis.modernDownloads:cl?globalThis.calligraphyDownloads:globalThis.manuscriptDownloads):downloads?.[path]||path}">${label} ↓</a>`
 const palette=a=>cl?`<p class="studyText">${penSettings(a)}</p>`:`<div class="studyPalette">${a.template.split(' ').map((c,i)=>`<span><i style="background:${c}"></i>${ms?`<small>${a.roles[i]}</small>`:''}${c}</span>`).join('')}</div>`
 const sample=a=>writing?`<p class="studyText"><strong class="studyCon">수정 전</strong>${esc(a.before)}</p><p class="studyText"><strong class="studyPro">개선 예문</strong>${esc(a.example)}</p>`:`<p class="studyText"><strong>${esc(a.example)}</strong>${ms?`<b>${cl?'획의 특징':'장식 모티프'} · ${a.spot}</b>\n`:''}${a.reason}</p>`
 const template=cl?'연습 설정':writing?'문구 틀':'배색 코드'
 function detailView(a,heading){
  if(guideTab!==route||!pair?.includes(a)){mode='both';subject='';spec=''}
  nibAngle=mc?{angle:a.angle,axis:a.axis,pressure:a.pressure}:a.angle
  kind='design';drafts={}
  show(`<div class="drawingSheet info">
  <div class="tag">${title}　/　${a.group}</div>
  <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
  <div class="drawingControls">${views()}<button data-action="studyCompare">${label} ↗</button></div>
  <div class="txStudy"><div>
  <div id="studyBoard">${frame(a,mode,true)}</div>
  <small>${note}</small>
  <div class="brandFiles">${file(a.src,ms?'도판 JPG':'시안 WebP')}${file(a.applied,modes.use+' SVG')}<button data-action="studyNotes">분석 메모 복사</button></div>
  <section class="txPalette"><h4>${template}</h4>${mc?modernLab(a):cl?calligraphyLab(a):writing?`<p class="studyText">${esc(a.template)}</p>`:palette(a)}<div class="brandFiles"><button data-action="studyTemplate">${icon('copy')} ${template} 복사</button></div></section>
  <section class="txPalette"><h4>${writing?'타이포그래피와 배치':cl?'글자 구조':ms?'페이지 구성':'구조와 배치'}</h4><p>${a.layout}</p></section>
  </div><div class="mtNotes"><section><h4>뜻과 쓰임</h4><p>${a.desc}</p></section>
  <section><h4>${a.use}</h4>${sample(a)}
  ${writing?`<div class="brandFiles"><button data-action="studyExample">${icon('copy')} 예문 복사</button></div><h4>문구 작성법</h4><p>${a.reason}</p>`:''}</section>
  ${mc?`<section><h4>필압 조절</h4><p>${a.touch}</p></section>`:''}
  <section><h4>${writing?'게시 전 확인':'구별과 점검'}</h4><p>${a.check}</p>
  ${source(a)}<button class="studyLink" data-action="studyRelated" data-id="${a.related}">${get(a.related).name} 함께 보기 ↗</button></section></div></div>
  <div class="typeInfo brandInfo"><div class="txOptions"><h4>제작 방향</h4>
  ${colorSwitch('studyKind',Object.entries(kinds),kind,'프롬프트 종류')}
  ${field(ms?a.project:writing?a.use:a.example)}<small id="studyTip"></small><button data-action="studyReset" id="studyReset" hidden>편집 내용 대신 현재 설정 적용</button></div>
  <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="12"></textarea>
  <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail '+id)
  if(cl)mountCalligraphy(a,v=>{nibAngle=v;refresh()})
  $('#prompt').oninput=()=>{drafts[kind]=$('#prompt').value;$('#studyReset').hidden=false}
  refresh()
 }
 function refresh(){
  $('#prompt').value=drafts[kind]??(cl?penPrompt(current,kind,subject,spec,nibAngle):prompt(current,kind,subject,spec))
  $('#studyReset').hidden=drafts[kind]===undefined
  $('#studyTip').textContent='직접 편집한 프롬프트는 입력 조건을 바꾸어도 유지됩니다.'
 }


 const campaign=library.slice(0,6).map(a=>a.example)
 const lab=()=>`<details class="campaign"><summary>밤결 캠페인 · 여섯 문구 편집</summary>
 <p>가상 문구 브랜드의 광고입니다. 각 문구를 직접 고쳐서 한 화면에서 읽어 보세요.</p>
 <div>${[4,1,2,3,6,5].map(no=>`<label>${library[no-1].name}<textarea data-line="${no-1}" rows="${campaign[no-1].split('\n').length}" maxlength="300">${esc(campaign[no-1])}</textarea></label>`).join('')}</div>
 <div class="brandFiles"><button data-action="studyCampaign">여섯 문구 복사</button><button data-action="studyRestore">예문으로 복원</button></div></details>`
 function guide(start){
  const a=get(start)||pair?.[0]||library.find(x=>x.group===group)||library[0]
  const b=start?get(a.peer):pair?.[1]||get(a.peer)
  if(!start&&!pair){mode=gallery;subject='';spec=''}
  const pick=(v,i)=>`<select id="study${i}" aria-label="비교 용어 ${i}">${library.map(t=>`<option value="${t.id}" ${v===t?'selected':''}>${t.name}</option>`).join('')}</select>`
  return `<h3>${label}</h3><p>${tip}</p>${writing?lab():''}
  <div class="txLab studyLab">${views()}<div class="ptPick">${pick(a,1)}${pick(b,2)}</div><div id="studyPair"></div>
  <small>${note}</small>${field('비워 두면 왼쪽 예시를 사용합니다')}<div class="brandFiles"><button data-action="studyCopy">비교 프롬프트 복사</button><span id="studyStatus" aria-live="polite"></span></div></div>`
 }
 function compare(){
  pair=[$('#study1').value,$('#study2').value].map(get)
  $('#studyPair').innerHTML=pair.map(a=>`<div><button data-action="detail" data-id="${a.id}">${frame(a,mode)}<b>${a.name} ↗</b></button><em>${esc(a.en)}</em><p>${a.desc}</p>${sample(a)}<p>${a.layout}</p>${writing?'':palette(a)}<p>${a.check}</p>${source(a)}</div>`).join('')
  const same=pair[0]===pair[1]
  $('#studyStatus').textContent=same?'서로 다른 두 용어를 선택해 주세요.':''
  $('[data-action=studyCopy]').disabled=same
 }
 function change(el){
  if(el.hasAttribute('data-line')){campaign[el.dataset.line]=el.value;return}
  if(el.id==='study1'||el.id==='study2'){compare();return}
  subject=$('#studySubject').value.trim();spec=$('#studySpec').value.trim()
  if($('#prompt'))refresh()
 }
 function handle(key,value,b){
  if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
  if(key==='studyView'){
   mode=value
   if($('#studyPair'))compare()
   else $('#studyBoard').innerHTML=frame(current,mode,true)
  }
  if(key==='studyKind'){kind=value;refresh()}
  if(key==='studyReset'){delete drafts[kind];refresh()}
  if(key==='studyCampaign')copy([...document.querySelectorAll('.campaign [data-line]')].map(t=>library[t.dataset.line].name+'\n'+t.value).join('\n\n'))
  if(key==='studyRestore')document.querySelectorAll('.campaign [data-line]').forEach(t=>{const i=t.dataset.line;t.value=campaign[i]=library[i].example})
  if(key==='studyExample')copy(current.example,'개선 예문을 복사했어요.')
  if(key==='studyTemplate')copy(cl?penSettings(current,nibAngle):current.template,template+' 복사 완료')
  if(key==='studyNotes')copy([current.name+' · '+current.en,subject||(writing?current.use:current.example),spec,current.desc,current.example,current.reason,current.layout,cl?penSettings(current,nibAngle):current.colorPlan||current.template,current.check,current.source].filter(Boolean).join('\n'),'분석 메모를 복사했어요.')
  if(key==='studyRelated')detail(get(value),[current,get(value)])
  if(key==='studyCompare')openGuide(route,current.id)
  if(key==='studyCopy')copy(`‘${subject||(ms?pair[0].project:writing?pair[0].use:pair[0].example)}’에 두 방식을 적용해줘.
${spec||'필요한 조건을 먼저 질문해줘.'}
${pair.map((a,i)=>`${i+1}. ${a.name} (${a.en}) — ${a.desc} ${a.layout} ${mc?penSettings(a):a.colorPlan||a.template}${ms?' '+a.example+' '+a.reason+' '+a.source:''}`).join('\n')}
${task}`)
 }
 return {id,route,title,label,library,intro,picker,frame,detail:detailView,guide,compare,handle,change,get pair(){return pair},get gallery(){return gallery},set gallery(v){gallery=v}}
}
const atlasStudies={
 CL:makeStudy(calligraphyStudy),
 MC:makeStudy(modernStudy),
 MS:makeStudy(manuscriptStudy),
 IN:makeStudy({id:'IN',route:'initials',title:'장식 머리글자',rows:initialRows,groups:initialGroups,orgs:initialOrgs,sources:initialSources,downloads:globalThis.initialDownloads,
 summary:'같은 D에 새가 깃들고, 꽃이 피고, 배가 떠납니다. 동물의 몸으로 획을 그리면 글자의 구조도 달라집니다.',
 tip:'새를 지워도 D가 남으면 새는 글자 안에 사는 존재입니다. 용을 지울 때 둥근 획도 사라지면 동물형입니다. 덩굴에 앉은 새가 본문의 사건까지 보여 준다면 식물 장식과 생물, 서사라는 분류가 겹칠 수 있습니다.',
 note:'같은 D로 새로 그린 비교용 시안입니다. 한국어 이름은 이해를 돕는 풀이이며 배색은 제작에 참고할 수 있는 제안입니다.'}),
 DC:makeStudy({id:'DC',route:'worldcards',title:'세계의 카드 스타일',rows:deckRows,groups:deckGroups,orgs:deckOrgs,sources:deckSources,downloads:globalThis.deckDownloads,
 summary:'트럼프의 모서리에서 화투의 계절 식물, 간지파의 원형 구도까지, 그림과 기호로 패를 읽는 방식을 살펴봅니다.',
 tip:'먼저 패의 모양과 방향을 살핀 뒤, 무늬의 종류를 나타내는 수트와 값이 어디에 표시되는지 찾아보세요. 그림 자체를 읽는 로테리아나 시를 듣고 짝을 찾는 우타가루타도 있습니다.',
 note:'문화권별 특징을 새로 그린 창작 시안입니다. 패의 구성과 기호는 지역과 판본에 따라 다르며 색상 코드는 제작용 추천 배색입니다.'}),
 CW:makeStudy({id:'CW',route:'copywriting',title:'카피라이팅 기법',rows:writingRows,groups:writingGroups,orgs:writingOrgs,sources:writingSources,downloads:globalThis.writingDownloads,
 summary:'한 광고에서 눈길을 끄는 첫 줄부터 행동을 이끄는 버튼까지, 수정 전후의 문장과 활자 배치를 비교합니다.',
 tip:'밤결의 ‘서른 밤, 나만의 한 권.’은 이번 캠페인의 슬로건입니다. ‘하루를 엮는 문구’는 제품이 달라져도 브랜드명과 함께 쓰는 태그라인입니다. 실무에서는 두 이름을 혼용하기도 합니다.',
 note:'모든 제품과 캠페인은 가상 예시입니다. 실제 적용 전에 수치와 혜택, 이용 조건을 확인하세요.'})
}
const studyRoutes=Object.fromEntries(Object.values(atlasStudies).map(study=>[study.route,study]))
