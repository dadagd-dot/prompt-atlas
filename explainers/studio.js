'use strict'
const explainerStudio=(()=>{
 const kinds={design:'시안 제작',sample:'스토리보드',fix:'시안 검토'}
 const transfer=[
  '시청자가 흔히 헷갈리는 대목을 한 문장으로 묻고, 근거가 되는 물체나 문서 하나를 오려 붙인 다음 핵심 낱말 하나만 강조해줘.',
  '주제와 관련된 장소와 이동 경로를 확인하고 기준 지형, 출발지, 목적지 순으로 화면을 구성해줘. 지리적 관계가 없다면 억지로 지도를 쓰지 말고 그 이유를 알려줘.',
  '서로 다른 관측 기록에서 공통 기준점을 찾고 한 좌표계에 겹쳐줘. 관측과 추론의 범위를 구분해줘.',
  '하나의 관측값을 하나의 점으로 두고 전체 표본, 선택 집단, 비율 순으로 보여줘. 뒤로 넘겨도 같은 점을 추적할 수 있어야 해.',
  '단위가 같은 두 값을 공통 축에 표시해줘. 기준값과 차이를 함께 적고 숫자와 막대 길이를 맞춰줘.',
  '한 사람의 일상에서 주제를 보여주는 순간을 골라 표정과 공간에 시선을 머물게 해줘. 인용문은 확인한 발언만 써줘.',
  '대상을 먼저 전체로 보여준 뒤 필요한 부분을 분리하거나 확대해 역할을 짚어줘. 검증한 구조와 설명용 단순화를 구분해줘.',
  '주제를 감각적으로 이해할 수 있는 한 가지 사물에 빗대어 크기나 거리로 표현해줘. 비유를 풀어 주는 문장을 마지막에 넣어줘.',
  '주요 대상을 검은 선으로 그리고 발화에 맞추어 주석을 한 개씩 더해줘. 마지막 화면에서 앞의 설명을 모두 확인할 수 있게 해줘.',
  '같은 개념을 입문자, 경험자, 전문가 수준의 질문으로 바꾸되 동일한 구도에서 질문의 깊이가 어떻게 달라지는지 보여줘.',
  '주제에 맞는 짧은 동사 세 개를 골라 각 단어의 뜻을 위치, 방향, 크기로 표현해줘.',
  '주제를 손으로 움직일 수 있는 실물 소품에 대응시켜줘. 카메라, 노출, 소품의 크기를 고정하고 이동 전후를 비교해줘.'
 ]
 const palette=a=>a.colors.map((c,i)=>a.roles[i]+' '+c).join(' · ')
 const walk=a=>a.steps.map((s,i)=>`${i*2}–${i*2+2}초  ${s}`).join('\n')
 const memo=a=>[a.name+' · '+a.en,a.desc,a.layout,a.type,a.motion,walk(a),palette(a),a.check,a.org+' · '+a.project,a.source].join('\n')
 function create(a,kind='design',subject='',spec=''){
  const task={
   design:'16:9 영상에 사용할 핵심 화면 한 장을 만들어줘. 제목과 필요한 그래픽만 넣고 출처와 자막이 들어갈 영역을 비워줘. 이미지에 직접 넣을 문구와 후편집용 문구를 구별해줘.',
   sample:'6초 분량의 세 컷 스토리보드를 만들어줘. 컷별 시작·종료 시간, 화면에 남길 대상과 새로 나타날 요소, 내레이션 한 줄, 자막과 전환 방법을 표로 작성해줘. 요청한 길이가 있다면 그에 맞춰 시간을 다시 나눠줘.',
   fix:'내 시안이나 타임코드를 먼저 확인해줘. 정보가 처음 읽히는 위치, 발화와 강조의 시차, 작은 화면의 가독성, 출처와 추정의 구분을 검토하고 장면별 수정 전후를 보여줘.'
  }
  return `‘${subject||a.site}’ 주제를 ${a.name} 방식으로 설명해줘.
${spec||'대상은 이 주제를 처음 접하는 시청자야.'}
${task[kind]}
${subject?'적용 원칙 — '+transfer[a.no-1]+'\n아래는 배구 예시야. 예시에 쓰인 소재와 숫자는 내 주제에 맞게 교체해줘.':''}
화면 구성 — ${a.layout}
타이포그래피 — ${a.type}
배색 제안 — ${palette(a)}
움직임 — ${a.motion}
예시 전개
${walk(a)}
검수 — ${a.check}
사례의 로고와 장면을 그대로 쓰지 말고 독립적인 시안을 만들어줘. 확인되지 않은 수치나 인용문은 만들지 말고, 가상 자료는 예시로 표시해줘.`
 }
 const library=explainerRows.map((row,i)=>{
  const [name,en,group,site,desc,layout,type,motion,beats,check,paletteText,roleText,org,project,source,observe,keywords,peer]=row
  const a={id:'EX'+(i+1),no:i+1,name,en,group,site,use:site,desc,layout,type,motion,steps:beats.split('|'),check,colors:paletteText.split(' ').map(x=>'#'+x),roles:roleText.split(' '),org,project,source,observe,peer}
  a.tags=[keywords,org,project,site,observe,'영상 디자인 스타일 영상 해설 스타일 비디오 에세이 설명 영상 유튜브 스타일 배구 예시 영상 편집 인포그래픽 모션그래픽 explainer video visual storytelling'].join(' ')
  a.mix=`${name}의 구성 방식을 적용해줘. ${transfer[i]}`
  a.prompt=create(a);a.sample=create(a,'sample');a.fix=create(a,'fix')
  return a
 })
 atlas.items.push(...library)
 let gallery='surface',pair,kind,subject='',spec='',drafts,stage=2,timer
 const intro=()=>`<div><strong>한 주제를 설명하는 12가지 방식</strong><p>배구를 소재로 만든 세 장면을 넘겨 보세요. 매체와 창작자 이름은 참고 사례이며, 도판과 배색은 도감에서 새로 구성했습니다.</p></div>${button('guide','explainers','영상 스타일 비교','두 스타일 비교 '+icon('arrow'))}`
 const picker=()=>`<select id="studyGallery" aria-label="해설 화면 선택">${Object.entries({surface:'대표 화면',first:'도입 · 0초',second:'전개 · 2초',last:'마무리 · 4초'}).map(([v,label])=>`<option value="${v}" ${v===gallery?'selected':''}>${label}</option>`).join('')}</select>`
 const frame=(a,mode)=>explainerFrame(a,mode==='first'?0:mode==='second'?1:2)
 const swatches=a=>`<div class="spColors">${a.colors.map((c,i)=>button('chip',c,a.roles[i]+' '+c+' 복사',`<i style="background:${c}"></i><span>${a.roles[i]}</span><code>${c}</code>`)).join('')}</div>`
 const source=a=>`<section class="spSource"><h4>참고 작품　${a.org}</h4><a href="${a.source}" target="_blank" rel="noopener noreferrer">${a.project} ↗</a><p>${a.observe}</p></section>`
 const fields=ph=>`<label class="txField">내 주제<input id="studySubject" placeholder="${ph}" value="${esc(subject)}" maxlength="140"></label>
 <label class="txField">시청자와 제작 조건<textarea id="studySpec" rows="3" maxlength="1600" placeholder="예) 배구 입문자, 세로형 15초, 선수 사진 없이 제작">${esc(spec)}</textarea></label>`
 const credit=a=>[1,2,6,7,8,9,10,12].includes(a.no)?'AI 배경을 활용한 창작 시안':'도감용 가상 예시'
 function detailView(a,heading){
  stop()
  kind='design';drafts={}
  if(guideTab!=='explainers'||!pair?.includes(a)){subject='';spec=''}
  stage=cat==='EX'&&gallery==='first'?0:cat==='EX'&&gallery==='second'?1:2
  show(`<div class="drawingSheet info spSheet">
  <div class="tag">영상 해설 스타일　/　${a.group}</div>
  <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
  <div class="drawingControls">${button('exPlay',a.id,'세 장면 순서대로 보기','▶ 6초 시퀀스 보기')}
  ${button('studyCompare',a.id,'영상 스타일 비교','두 스타일 비교 ↗')}</div>
  <div class="txStudy"><div>
   <button class="exPreview" data-action="exZoom" aria-label="현재 장면 확대"></button>
   <small>${a.site} · ${credit(a)} · 무음 스토리보드</small>
   <div class="spActions">${['도입','전개','마무리'].map((t,i)=>`<button data-action="exStep" data-id="${i}"><b>0${2*i}–0${2*i+2}s</b>${t}</button>`).join('')}</div>
   <p id="exRead" aria-live="polite"></p>
   <section><h4>전환과 타이밍</h4><p>${a.motion}</p></section>
   <section><h4>배색 제안</h4>${swatches(a)}<small>색을 누르면 HEX 코드가 복사됩니다.</small></section>
   <div class="brandFiles">${button('studyNotes',a.id,'분석 메모 복사',icon('copy')+'분석 메모 복사')}</div>
  </div><div class="spNotes">
   <section><h4>어떨 때 쓰나요?</h4><p>${a.desc}</p></section>
   <section><h4>구도와 정보 위계</h4><p>${a.layout}</p></section>
   <section><h4>글자와 색</h4><p>${a.type}</p></section>
   <section><h4>검수 포인트</h4><p>${a.check}</p></section>${source(a)}
  </div></div>
  <div class="typeInfo brandInfo"><div class="txOptions"><h4>제작 방향</h4>
  ${colorSwitch('studyKind',Object.entries(kinds),kind,'프롬프트 종류')}${fields(a.site)}
  <small>직접 편집한 문장은 조건을 바꿔도 유지됩니다.</small><button data-action="studyReset" id="studyReset" hidden>현재 조건으로 다시 쓰기</button></div>
  <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="12"></textarea>
  <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail EX')
  $('#prompt').oninput=()=>{drafts[kind]=$('#prompt').value;$('#studyReset').hidden=false}
  refresh()
  showStage(stage)
 }
 function showStage(n){
  stage=n
  $('.exPreview').innerHTML=explainerFrame(current,n)+icon('zoom')
  $('#exRead').textContent=current.steps[n]
  panel.querySelectorAll('[data-action=exStep]').forEach(btn=>btn.setAttribute('aria-pressed',+btn.dataset.id===n))
 }
 function stop(){
  clearInterval(timer);timer=null
  const play=$('[data-action=exPlay]')
  if(play){play.textContent='▶ 6초 시퀀스 보기';play.setAttribute('aria-label',play.textContent)}
 }
 function run(b){
  if(timer)return stop()
  showStage(0)
  b.textContent='■ 정지';b.setAttribute('aria-label','정지')
  timer=setInterval(()=>{
   if(!panel.open||!b.isConnected||stage===2)return stop()
   showStage(stage+1)
  },2000)
 }
 function refresh(){
  $('#prompt').value=drafts[kind]??create(current,kind,subject,spec)
  $('#studyReset').hidden=drafts[kind]===undefined
 }
 function guide(start){
  stop()
  if(!start){subject='';spec=''}
  const a=get(start)||pair?.[0]||library[0],b=(!start&&pair?.[1])||get('EX'+a.peer)
  const pick=(v,i)=>`<select id="study${i}" aria-label="비교할 스타일 ${i}">${library.map(t=>`<option value="${t.id}" ${t===v?'selected':''}>${t.name}</option>`).join('')}</select>`
  return `<h3>영상 해설 스타일 비교</h3><p>두 시안의 화면 구성과 정보가 나타나는 순서를 비교해 보세요. 아래에 주제를 넣으면 같은 내용으로 두 가지 연출을 요청할 수 있습니다.</p>
  <div class="txLab studyLab spCompare exCompare"><div class="ptPick">${pick(a,1)}${pick(b,2)}</div><div id="studyPair"></div>
  ${fields('예) 서브 성공률의 변화')}<div class="brandFiles"><button data-action="studyCopy">비교 프롬프트 복사</button><span id="studyStatus" aria-live="polite"></span></div></div>`
 }
 function compare(){
  pair=[$('#study1').value,$('#study2').value].map(get)
  $('#studyPair').innerHTML=pair.map(a=>`<div><button data-action="detail" data-id="${a.id}">${frame(a)}<b>${a.name} ↗</b></button><small>${credit(a)}</small>
  <p>${a.desc}</p><h4>화면 설계</h4><p>${a.layout}</p><h4>전개</h4><p>${a.steps.join(' → ')}</p>
  <h4>타이포그래피</h4><p>${a.type}</p>${swatches(a)}${source(a)}</div>`).join('')
  const same=pair[0]===pair[1]
  $('[data-action=studyCopy]').disabled=same
  $('#studyStatus').textContent=same?'서로 다른 두 스타일을 선택하세요.':''
 }
 function change(el){
  if(el.id==='study1'||el.id==='study2')return compare()
  subject=$('#studySubject').value.trim();spec=$('#studySpec').value.trim()
  if($('#prompt'))refresh()
 }
 function handle(key,value,b){
  if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
  if(key==='exPlay')run(b)
  if(key==='exStep'){stop();showStage(+value)}
  if(key==='exZoom'){
   stop()
   zoom.innerHTML=button('shrink','','확대 닫기',icon('close'),'icon')+`<figure class="exZoom">${explainerFrame(current,stage)}<figcaption>${current.name} · ${current.steps[stage]}</figcaption></figure>`
   zoom.showModal()
  }
  if(key==='studyKind'){kind=value;refresh()}
  if(key==='studyReset'){delete drafts[kind];refresh()}
  if(key==='studyNotes')copy(memo(current),'분석 메모를 복사했어요.')
  if(key==='studyCompare')openGuide('explainers',current.id)
  if(key==='studyCopy')copy(`‘${subject||'배구에서 서브가 중요한 이유'}’를 설명하는 두 영상의 스토리보드를 만들어줘. ${spec}
같은 자료와 시청자를 기준으로 구성하되, 다음 예시에서는 화면 연출 원칙만 참고해줘.
${pair.map(memo).join('\n\n')}
각 안의 도입, 전개, 마무리를 내레이션과 화면으로 나눠 적어줘. 두 방식의 장단점과 제작에 필요한 자료를 비교하고 하나를 추천해줘. 임의의 발언이나 수치는 만들지 마.`)
 }
 return {id:'EX',route:'explainers',title:'영상 해설 스타일',label:'영상 해설 스타일 비교',library,frame,intro,picker,guide,compare,change,handle,detail:detailView,get pair(){return pair},get gallery(){return gallery},set gallery(v){gallery=v}}
})()
atlasStudies.EX=studyRoutes.explainers=explainerStudio
