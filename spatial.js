'use strict'
const spatialStudio=(()=>{
 const kinds={design:'실사 시안',sample:'동선 설계',fix:'시안 검토'}
 const views={surface:'공간 시안',points:'관찰 지점'}
 const palette=a=>a.colors.map((c,i)=>a.roles[i]+' '+c).join(' · ')
 const walk=a=>a.steps.map(([, ,title,body],i)=>`${i+1}. ${title} — ${body}`).join('\n')
 const reference=a=>`${a.project} · ${a.org}\n${a.observe}\n${a.source}`
 function create(a,kind='design',subject='',spec=''){
  const task={
   design:`시선 높이에서 촬영한 듯한 가로 3:2 건축 사진 한 장을 만들어줘. ${a.brief} 재료에 맞는 반사와 그림자, 실제 설치 두께와 인체 비례를 살려줘. 도면 기호나 해설은 사진 바깥에 두고 표시 문구를 그대로 검수해줘.`,
   sample:`초행 방문자가 목적지에 도착할 때까지 걸어가는 과정을 설계해줘. 아래 동선을 참고해 각 지점의 관찰 방향, 먼저 볼 정보, 표지 형태와 설치 면, 다음 지점으로 이어지는 단서를 표로 정리해줘. 되돌아갈 때와 다른 높이에서 보이는 모습도 점검해줘. 실측값이나 평면도가 없으면 가정을 분명히 밝히고 개념도로 제시해줘.`,
   fix:`내 현장 사진이나 도면이 없으면 먼저 요청해줘. 각 지점에서 판단이 늦어지는 이유를 짚고, 수정 전후를 같은 시점으로 비교해줘. 글자 크기와 자간, 조명 반사, 가림, 색을 구별하기 어려울 때 남는 단서를 각각 확인해줘.`
  }
  return `${subject||a.site}에 ${a.name} (${a.en})을 적용해줘.
${spec||'실제 문구와 공간 조건이 정해져 있으면 먼저 확인해줘.'}
${subject||spec?'아래 예시는 구성 참고용이야. 내 공간과 지정 문구에 맞춰 예시의 명칭, 번호와 방향을 바꿔줘.\n':''}${task[kind]}
정보 위계 — ${a.hierarchy}
동선
${walk(a)}
타이포그래피 — ${a.type}
배색 제안 — ${palette(a)}
점검 — ${a.check}
참고 사례 — ${a.project} ${a.source}
참고 프로젝트와 별개의 창작안으로 제시해줘.`
 }
 const library=spatialExamples.map((data,i)=>{
  const no=i+1,num='SP'+String(no).padStart(3,'0')
  const a={...data,no,num,id:'SP'+no,src:'spatial/'+num+'.jpg',use:data.site}
  a.tags=[a.tags,a.site,a.project,a.org,a.hierarchy,a.type,a.brief,walk(a),palette(a),'공간 디자인 사인 디자인 공간 디자인 용어 정보 위계 동선 타이포그래피 컬러 배색'].join(' ')
  a.mix=`${a.name} 원칙을 적용해줘. ${a.hierarchy} ${a.type} ${a.check}`
  a.prompt=create(a);a.sample=create(a,'sample');a.fix=create(a,'fix')
  return a
 })
 atlas.items.push(...library)
 let gallery='surface',pair,kind,subject='',spec='',drafts
 const intro=()=>`<div><strong>공간 그래픽과 길 찾기</strong><p>실사풍 AI 시안에서 이동 순서에 따라 정보를 읽어 보세요. 실제 프로젝트는 각 항목의 출처에서 확인할 수 있습니다.</p></div>${button('guide','spatial','공간 디자인 비교','공간 디자인 비교 '+icon('arrow'))}`
 const picker=()=>`<select id="studyGallery" aria-label="공간 도판 보기">${Object.entries(views).map(([id,t])=>`<option value="${id}" ${gallery===id?'selected':''}>${t}</option>`).join('')}</select>`
 const markers=(a,interactive)=>a.steps.map(([x,y,t],i)=>{
  const attrs=`class="spPin" style="left:${x}%;top:${y}%"`
  return interactive?`<button ${attrs} data-action="spStep" data-id="${i}" aria-pressed="${!i}" aria-label="${i+1}. ${t}">${i+1}</button>`:`<i ${attrs} aria-hidden="true">${i+1}</i>`
 }).join('')
 const photo=a=>`<img src="${a.src}" loading="lazy" alt="${a.site} · ${a.brief}" width="1536" height="1024">`
 const frame=(a,view)=>`<span class="spImage">${photo(a)}${view==='points'?markers(a,false):''}</span>`
 const swatches=a=>`<div class="spColors">${a.colors.map((c,i)=>button('chip',c,a.roles[i]+' '+c+' 복사',`<i style="background:${c}"></i><span>${a.roles[i]}</span><code>${c}</code>`)).join('')}</div>`
 const source=a=>`<section class="spSource"><h4>실제 사례</h4><a href="${a.source}" target="_blank" rel="noopener noreferrer">${a.project} ↗</a><small>${a.org}</small><p>${a.observe}</p></section>`
 const fields=ph=>`<label class="txField">적용 공간<input id="studySubject" placeholder="${ph}" value="${esc(subject)}" maxlength="100"></label>
 <label class="txField">표시 문구와 공간 조건<textarea id="studySpec" rows="3" maxlength="1600" placeholder="예) 자료실 02, 왼쪽 복도, 한영 병기">${esc(spec)}</textarea></label>`
 function detailView(a,heading){
  kind='design';drafts={}
  if(guideTab!=='spatial'||!pair?.includes(a)){subject='';spec=''}
  show(`<div class="drawingSheet info spSheet">
  <div class="tag">공간 디자인　/　${a.group}</div>
  <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
  <div class="drawingControls">${colorSwitch('studyView',Object.entries(views),'points','시안 보기')}${button('studyCompare',a.id,'공간 디자인 비교','두 기법 비교 ↗')}</div>
  <div class="txStudy"><div>
   <div class="spImage" id="spPhoto"><button data-action="zoom" data-id="${a.id}" aria-label="${a.site} 시안 확대">${photo(a)}${icon('zoom')}</button>${markers(a,true)}</div>
   <small>${a.site} · AI로 만든 가상 공간</small>
   <div class="brandFiles"><a download="${a.num}.jpg" href="${globalThis.spatialDownloads?.[a.num]||a.src}">시안 JPG ↓</a>${button('studyNotes',a.id,'분석 메모 복사',icon('copy')+'분석 메모 복사')}</div>
   <section class="spFlow"><h4>동선 따라 보기</h4>
   <div class="spActions">${a.steps.map(([,,title],i)=>`<button data-action="spStep" data-id="${i}" aria-pressed="${!i}"><b>0${i+1}</b>${title}</button>`).join('')}</div>
   <p id="spRead" aria-live="polite">${a.steps[0][3]}</p></section>
   <section><h4>컬러 배색</h4>${swatches(a)}<small>시안을 바탕으로 제안한 색입니다. 색을 누르면 HEX 코드가 복사됩니다.</small></section>
  </div><div class="spNotes">
   <section><h4>뜻과 쓰임</h4><p>${a.desc}</p></section>
   <section><h4>정보 위계</h4><p>${a.hierarchy}</p></section>
   <section><h4>타이포그래피</h4><p>${a.type}</p></section>
   <section><h4>현장에서 점검할 것</h4><p>${a.check}</p></section>${source(a)}
  </div></div>
  <div class="typeInfo brandInfo"><div class="txOptions"><h4>제작 방향</h4>
  ${colorSwitch('studyKind',Object.entries(kinds),kind,'프롬프트 종류')}${fields(a.site)}
  <small>직접 편집한 문장은 설정을 변경해도 유지됩니다.</small><button data-action="studyReset" id="studyReset" hidden>현재 조건으로 다시 쓰기</button></div>
  <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="12"></textarea>
  <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail SP')
  $('#prompt').oninput=()=>{drafts[kind]=$('#prompt').value;$('#studyReset').hidden=false}
  refresh()
 }
 function refresh(){
  $('#prompt').value=drafts[kind]??create(current,kind,subject,spec)
  $('#studyReset').hidden=drafts[kind]===undefined
 }
 function guide(start){
  if(!start){subject='';spec=''}
  const a=get(start)||pair?.[0]||library[0],b=(!start&&pair?.[1])||get('SP'+a.peer)
  const pick=(v,i)=>`<select id="study${i}" aria-label="비교할 공간 ${i}">${library.map(t=>`<option value="${t.id}" ${t===v?'selected':''}>${t.name}</option>`).join('')}</select>`
  return `<h3>공간 디자인 비교</h3><p>사이니지는 어떤 표지를 둘지, 웨이파인딩은 언제 어디서 다음 방향을 알려 줄지 다룹니다. 환경 그래픽 디자인은 이 안내와 장소의 정체성을 건축 안에서 함께 설계합니다.</p>
  <div class="txLab studyLab spCompare"><div class="ptPick">${pick(a,1)}${pick(b,2)}</div><div id="studyPair"></div>
  ${fields('두 기법을 적용할 장소')}<div class="brandFiles"><button data-action="studyCopy">비교 프롬프트 복사</button><span id="studyStatus" aria-live="polite"></span></div></div>`
 }
 function compare(){
  pair=[$('#study1').value,$('#study2').value].map(get)
  $('#studyPair').innerHTML=pair.map(a=>`<div><button data-action="detail" data-id="${a.id}">${frame(a,'surface')}<b>${a.name} ↗</b></button><small>${a.site} · AI 창작 시안</small>
  <p>${a.desc}</p><h4>정보 위계</h4><p>${a.hierarchy}</p><h4>동선</h4><p>${a.steps.map(t=>t[2]).join(' → ')}</p>
  <h4>타이포그래피</h4><p>${a.type}</p>${swatches(a)}${source(a)}</div>`).join('')
  const same=pair[0]===pair[1]
  $('[data-action=studyCopy]').disabled=same
  $('#studyStatus').textContent=same?'서로 다른 두 기법을 선택하세요.':''
 }
 function change(el){
  if(el.id==='study1'||el.id==='study2')return compare()
  subject=$('#studySubject').value.trim();spec=$('#studySpec').value.trim()
  if($('#prompt'))refresh()
 }
 const memo=a=>[a.name+' · '+a.en,a.desc,a.site+' · AI 창작 시안',a.hierarchy,walk(a),a.type,palette(a),a.check,reference(a)].join('\n')
 function handle(key,value,b){
  if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
  if(key==='studyView')$('#spPhoto').classList.toggle('spPlain',value==='surface')
  if(key==='spStep'){
   $('#spPhoto').classList.remove('spPlain')
   panel.querySelectorAll('[data-action=studyView]').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.id==='points'))
   panel.querySelectorAll('[data-action=spStep]').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.id===value))
   $('#spRead').textContent=current.steps[Number(value)][3]
  }
  if(key==='studyKind'){kind=value;refresh()}
  if(key==='studyReset'){delete drafts[kind];refresh()}
  if(key==='studyNotes')copy(memo(current),'분석 메모를 복사했어요.')
  if(key==='studyCompare')openGuide('spatial',current.id)
  if(key==='studyCopy')copy(`${subject||'하나의 공공 공간'}에서 두 방식의 역할과 함께 쓸 수 있는 지점을 비교해줘.
${spec}
${pair.map(memo).join('\n\n')}
진입부터 도착까지 공통 동선을 설정하고 단계별 정보 위계, 타이포그래피, 색의 역할과 현장 검토 항목을 나란히 보여줘.`)
 }
 return {id:'SP',route:'spatial',title:'공간 디자인',label:'공간 디자인 비교',library,frame,intro,picker,guide,compare,change,handle,detail:detailView,get pair(){return pair},get gallery(){return gallery},set gallery(v){gallery=v}}
})()
atlasStudies.SP=studyRoutes.spatial=spatialStudio
