'use strict'
const gameLabels={hero:'캐릭터',bg:'배경',shot:'화면 구성',ux:'UI/UX',play:'인터랙션',motion:'애니메이션',color:'컬러 배색',make:'제작 과정'}
const gameModes={art:'게임 화면',clean:'상태창 끄기',grid:'구도선',bg:'배경'}
const gameGroups=['이동과 레벨 설계','탐색과 퍼즐','턴제 전투','메뉴와 자원 관리']
const gameLibrary=gameRows.map(([name,en,subject,control,sequence,goal,desc,ux,shot,make],index)=>{
 const no=index+1,id='GM'+no,kind=index>>3,group=gameGroups[kind],tone=index%8
 const colors=gameArt.palette(no)
 const buttons=control?control.split('|'):['오른쪽','아래','위','왼쪽']
 const a={no,id,name,en,subject,site:subject,group,kind,colors,buttons,goal,desc,route:Array.from(sequence,Number)}
 a.maxHP=gameCore.start(a).enemy
 const trace=gameCore.trace(a)
 const solution=a.route.map((k,i)=>gameCore.buttons(a,trace[i])[k-1]).join(' → ')
 const heroBase=[
  '주황색 탐사 로봇 비트의 발끝을 발판 윗면에 맞춘다. 머리 위 안테나와 양발로 높이와 착지점을 읽는다.',
  '비트를 한 칸보다 작게 그려 주변 통로가 보이게 한다. 머리의 밝은 테두리로 돌기둥과 구분한다.',
  '작은 비트와 큰 경비 드론을 마주 세운다. 두 눈과 하나의 렌즈로 아군과 상대를 구분한다.',
  '단말기 왼쪽에 비트를 고정해 조작 주체를 표시한다. 오른쪽 선택지가 바뀌어도 캐릭터 위치를 유지한다.'
 ][kind]
 const hero=heroBase+' '+[
  '점프할 때 안테나가 상단 표시를 가리지 않도록 한다.','몸의 크기는 유지해 이동 거리 차이만 읽힌다.','몸통보다 작은 열쇠를 들어갈 문과 같은 높이 축에 놓는다.','복귀해도 같은 실루엣을 유지해 시선을 놓치지 않게 한다.',
  '화살표 바로 위에 서야 발사할 수 있다.','발판과 겹쳤을 때도 머리는 스위치보다 높게 남는다.','크리스털의 마름모와 둥근 머리를 대비시킨다.','어두운 안개와 겹치지 않게 비트가 선 칸은 항상 공개한다.',
  '장애물보다 작은 몸으로 통과 가능한 공간을 가늠한다.','비트를 공개 범위의 중심으로 삼는다.','출구의 원형 고리 안에 로봇이 들어오게 한다.','작은 몸으로 큰 상자를 옮겨 힘을 과장한다.',
  '비트가 떠난 뒤에도 밝은 판이 남는다.','발을 구르지 않고 몸 전체를 밀어 관성을 보여 준다.','발밑의 칸을 기준으로 남은 거리를 센다.','작동시킨 번호가 다음 이동 후 드러나게 한다.',
  '비트와 드론 위에 각자의 내구도를 붙인다.','보호막은 드론의 날개보다 바깥에 그린다.','몸 바깥의 코일이 모은 힘을 대신 보여 준다.','드론 위 내구도 다섯 칸으로 두 공격의 위력 차이를 보인다.',
  '드론의 머리 위에만 속성 기호를 둔다.','비트의 전면에 방어막이 생긴다.','기술 순서를 두 캐릭터 사이에 표시한다.','일반 드론보다 큰 외형과 색 변화로 단계를 구분한다.',
  '재료 아이콘을 로봇의 머리보다 작게 그린다.','짐은 몸에 겹치지 않고 개별 카드에 표시한다.','동전을 상단에 두어 상점 품목과 분리한다.','단말기 아래 문장으로 무전 상대의 말을 전한다.',
  '임무가 끝나면 비트의 눈을 웃는 모양으로 바꾼다.','로봇에서 먼 쪽으로 고급 기술을 놓는다.','로봇을 도형 버튼과 분리해 기억할 정보의 범위를 좁힌다.','열과 전력이 바뀌어도 로봇의 크기와 위치는 고정한다.'
 ][index]
 const bg=gameArt.places[tone]+'의 '+['해와 중계탑','층층이 겹친 산과 침엽수','고리가 있는 행성과 송신탑','산등성이와 나무 실루엣','옅은 구름과 먼 송신탑','빙벽과 뾰족한 나무','석양과 낮은 능선','별무리와 푸른 행성'][tone]+'을 배경에 둔다. '+[
  '이동 가능한 발판에만 밝은 윗선을 긋는다.','돌출된 벽과 낮은 타일에 서로 다른 두께의 측면을 그린다.',
  '전투 무대를 수평선보다 아래에 그려 사격과 배경을 분리한다.','불투명한 단말기 뒤로 풍경을 남겨 메뉴에서도 장소를 기억하게 한다.'
 ][kind]
 const motion=[
  '걷기는 작게 들썩이고 점프는 높은 포물선을 그린다. 두 동작의 착지 위치를 먼저 비교한다.',
  '충전 상태는 상단 문구로, 세 칸 도약은 긴 수평 이동으로 구별한다.',
  '열쇠가 사라지는 때에 문도 지워 원인과 결과를 연결한다.',
  '추락하면 짧은 이동으로 저장 지점에 복귀한다. 깃발 색은 유지한다.',
  '발사 시 세 칸을 한 번에 뛰어넘고 발판에 내려선다.',
  '발판 전환은 바로 반영하고 비트가 움직일 때만 이동 궤적을 그린다.',
  '조각이 사라지는 순간에 수집 숫자도 올려 획득을 확인시킨다.',
  '가림막은 즉시 열고 이동은 부드럽게 이어 남은 시야를 확인하게 한다.',
  '가까운 타일 중심 사이를 짧게 보간한다. 벽과 부딪히면 제자리에 둔다.',
  '새로 밝혀진 칸을 바로 표시하고 탐사 로봇이 그쪽으로 움직이게 한다.',
  '두 고리 사이의 이동을 한 동작으로 압축해 일반 이동보다 빠르게 보이게 한다.',
  '상자를 먼저 새 위치로 옮기고 비트가 빈자리에 짧게 따라붙는다.',
  '문이 사라지면 번개 표식을 점등 상태로 바꿔 길이 열린 사실을 알린다.',
  '빙판은 한 칸과 같은 시간에 여러 칸을 움직여 미끄러지는 속도를 만든다.',
  '이동하는 순간에만 횟수를 차감해 벽에 막힌 입력과 구별한다.',
  '활성화한 번호는 체크 표시로 바꾸고 상단 신호 개수를 갱신한다.',
  '공격 직전 경고를 띄우고 방어가 성공하면 로봇 앞에 빛의 호를 남긴다.',
  '보호막이 사라진 뒤 유효한 사격에만 섬광이 생기게 한다.',
  '코일을 한 개씩 밝힌 다음 방출할 때 두 칸을 함께 비운다.',
  '유효한 공격에만 빛이 뻗는다. 대기 턴에는 메시지로 재사용 조건을 알려 준다.',
  '정답을 맞히면 섬광과 함께 다음 속성의 해와 달을 교체한다.',
  '반사막과 돌아가는 빛을 동시에 그려 반격 성공을 알린다.',
  '단계별 체크가 쌓이고 마지막 동작에만 큰 섬광이 생긴다.',
  '체력이 절반에 이르면 외피가 주황으로 바뀌고 경고 삼각형이 나타난다.',
  '선택한 재료 카드가 짧게 들린다. 조립이 끝나면 결과 카드에 체크를 표시한다.',
  '실은 물건의 카드를 들어 올리고 체크와 총량을 함께 바꾼다.',
  '구매한 카드의 아이콘을 체크로 바꾸고 동전 수를 즉시 갱신한다.',
  '다음 대사로 넘어가도 선택한 카드만 가볍게 움직여 입력 위치를 기억하게 한다.',
  '완료된 항목에 체크를 남기고 다음 행동은 상태 문장으로 알린다.',
  '기술 습득과 동시에 다음 카드가 밝아져 잠금 해제 방향을 보여 준다.',
  '입력한 도형 카드만 들썩여 누른 순서를 확인하게 한다.',
  '발전과 냉각 카드를 따로 움직이면서 바뀐 두 수치를 한 줄에 표시한다.'
 ][index]
 const color=['청록과 아이보리','주황과 자주','보라와 연분홍','연두와 짙은 녹색','분홍과 자주','하늘색과 남색','황토와 갈색','남색과 달빛 하늘색'][tone]+'으로 원근을 나눈다. '+['민트 선으로 발판을, 주황으로 캐릭터를 강조한다.','밝은 바닥과 어두운 장애물을 명도로 구분한다.','민트는 비트의 내구도, 주황은 드론의 내구도와 위험 신호에 쓴다.','남색 바탕에서 선택 완료를 민트와 체크로 함께 표시한다.'][kind]
 const play=desc+' '+goal
 const notes={hero,bg,shot,ux,play,motion,color,make}
 const spec='입력　'+buttons.join(' · ')+'\n예시 경로　'+solution
 const analysis=[name+' · '+en,'신호섬 / '+subject,spec,...Object.entries(notes).map(([k,v])=>gameLabels[k]+' — '+v),colors.join(' ')].join('\n')
 const prompt=`‘${subject}’라는 제목으로 ${name}(${en}) 기법이 드러나는 16:9 웹 미니게임을 만들어줘. 한 번의 입력으로 한 행동을 확정하고 터치와 키보드를 모두 지원해줘.
목표는 다음과 같아. ${goal}
${hero} ${bg} ${shot}
${desc} ${ux}
${spec}
${motion} 동작 줄이기 설정에서는 결과를 바로 보여줘.
${color} 색상은 ${colors.join(' ')}.
${make} 처음 상태와 행동 직후, 성공 화면을 제시해줘. 실패 이유를 설명하고 한 수 되돌리기와 재시작을 지원해줘.`
 const fix=`‘${subject}’의 ${name} 적용을 테스트해줘. ${goal} ${ux} ${spec}
예시 경로와 다른 입력을 하나씩 넣어 보고 첫 오해가 생기는 화면, 조작의 결과, 수정할 시각 단서를 표로 정리해줘. 작은 화면에서 조작과 되돌리기가 쉬운지도 점검해줘.`
 return {...a,solution,notes,analysis,prompt,fix,mix:desc+' '+shot+' '+ux,tags:'신호섬 비트 게임 디자인 game design 미니게임 '+analysis}
})
atlas.items.push(...gameLibrary)
let gameGallery='art',gamePair
const gameIntro=()=>`<div><strong>신호섬</strong><p>탐사 로봇 비트와 함께하는 32개의 미니게임입니다. 한 수씩 직접 플레이하며 화면과 조작의 관계를 살펴보세요.</p></div>${button('guide','game','게임 비교','두 게임 비교 '+icon('arrow'))}`
const gamePicker=()=>`<select id="gameGallery" aria-label="게임 도판 보기">${Object.entries(gameModes).map(([k,v])=>`<option value="${k}" ${k===gameGallery?'selected':''}>${v}</option>`).join('')}</select>`
const gamePoster=(a,m='art')=>gameArt.frame(a,gameCore.start(a),m)
const gameMode=k=>panel.querySelector(`[data-action="${k}"][aria-pressed=true]`).dataset.id
const gameNumber=n=>'GM'+String(n).padStart(3,'0')
function gameStage(a){
 const path=gameCore.trace(a)
 return `<div class="gmStudio">${colorSwitch('gmView',Object.entries(gameModes),gameGallery,'게임 도판 보기')}
 <div class="gmStage"><div id="gmPicture"></div><div id="gmHit"></div></div>
 <p class="gmGoal"><b>목표</b> ${a.goal}</p>
 <div id="gmPad">${a.buttons.map((name,i)=>`<button data-action="gmPlay" data-id="${i+1}"><kbd>${i+1}</kbd><span>${name}</span></button>`).join('')}</div>
 <p id="gmMsg" role="status"></p>
 <div class="gmTools"><button data-action="gmUndo">↶ 한 수 되돌리기</button><button data-action="gmReset">처음부터</button><button data-action="gmSave">현재 SVG ↓</button></div>
 <small>버튼 또는 숫자키 1–${a.buttons.length}로 조작합니다.${a.kind===1?' 방향키와 인접한 칸을 눌러도 이동합니다.':a.kind===3?' 그림 속 카드도 누를 수 있습니다.':''}${a.no===8?' 등불이 꺼지면 비추기를 다시 누르세요.':''}</small>
 <details class="gmRoute"><summary>단계별 풀이 · ${a.route.length}수</summary>
 <p>단계를 누르면 해당 시점까지의 예시 경로를 불러옵니다.</p>
 <div>${path.map((s,j)=>`<button data-action="gmCue" data-id="${j}">${j===0?'출발':j+'　'+gameCore.buttons(a,path[j-1])[a.route[j-1]-1]}</button>`).join('')}</div></details></div>`
}
const gamePlayer=(()=>{
 let item,history,mode
 const state=()=>history.at(-1)
 function paint(prev){
  const s=state(),stop=s.win||s.lost
  const animated=prev&&!matchMedia('(prefers-reduced-motion: reduce)').matches
  $('#gmPicture').innerHTML=gameArt.frame(item,s,mode,animated?prev:null)
  $('#gmMsg').textContent=(s.turn?'턴 '+s.turn+' · ':'')+(history.length===1?'첫 행동을 선택하세요.':s.msg)
  $('#gmMsg').dataset.state=s.win?'win':s.lost?'lost':'play'
  const names=gameCore.buttons(item,s)
  panel.querySelectorAll('#gmPad button').forEach((b,i)=>{
   b.disabled=stop
   b.querySelector('span').textContent=(item.kind===1?['→ ','↓ ','↑ ','← '][i]:'')+names[i]
  })
  panel.querySelector('[data-action=gmUndo]').disabled=history.length===1
  const hit=(i,x,y,w,h)=>`<button aria-label="${names[i]}" data-action="gmPlay" data-id="${i+1}" tabindex="-1" style="left:${x/6.4}%;top:${y/3.6}%;width:${w/6.4}%;height:${h/3.6}%"></button>`
  let targets=''
  if(!stop&&mode!=='bg'){
   if(item.kind===3)targets=names.map((_,i)=>hit(i,178+i*136,132,120,132)).join('')
   if(item.kind===1)targets=[1,5,-5,-1].map((d,i)=>{
    const j=s.pos+d
    return j>=0&&j<15&&Math.abs(j%5-s.pos%5)<=1?hit(i,78+j%5*98,102+Math.floor(j/5)*78,92,70):''
   }).join('')
  }
  $('#gmHit').innerHTML=targets
  panel.querySelectorAll('[data-action=gmCue]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.id===history.length-1&&history.every((it,i)=>i===0||it.input===item.route[i-1])))
 }
 function view(m){
  mode=m
  panel.querySelectorAll('[data-action=gmView]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===mode))
  paint()
 }
 function play(k){
  const prev=state()
  if(prev.lost||prev.win||!gameCore.buttons(item,prev)[k-1])return
  history.push(gameCore.step(item,prev,k))
  if(mode==='bg')view('art')
  else paint(prev)
 }
 function cue(i){history=gameCore.trace(item).slice(0,i+1);view('art')}
 function save(){
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([gameArt.frame(item,state(),mode)],{type:'image/svg+xml;charset=utf-8'}))
  link.download=`${gameNumber(item.no)}-${item.subject}-${state().turn}T-${mode}.svg`
  document.body.append(link);link.click();link.remove()
  setTimeout(()=>URL.revokeObjectURL(link.href),15000)
 }
 function keyboard(e){
  if(!panel.querySelector('#gmPad')||e.metaKey||e.altKey||e.ctrlKey||e.target.matches('input,textarea,select,[contenteditable]'))return false
  let k=item.kind===1?['ArrowRight','ArrowDown','ArrowUp','ArrowLeft'].indexOf(e.key)+1:0
  if(/^[1-4]$/.test(e.key))k=Number(e.key)
  if(!k)return false
  e.preventDefault()
  if(!e.repeat)play(k)
  return true
 }
 return {play,view,cue,keyboard,save,state,mount:a=>{item=a;history=[gameCore.start(a)];view(gameGallery)},undo:()=>{if(history.length>1)history.pop();paint()}}
})()
function gameNote(a,k){
 return `<section><h4>${gameLabels[k]}</h4><p>${a.notes[k]}</p>${k==='color'?infoSwatches(a):''}</section>`
}
function gameDetail(a,heading){
 const flow=gameCore.trace(a)
 const stages=[['grid',0,'화면 설계',a.notes.shot],['clean',0,'배경과 캐릭터',a.notes.hero],['art',1,'첫 입력',a.notes.ux],['art',a.route.length,'완료와 검수',a.notes.make]]
 show(`<div class="drawingSheet info">
 <div class="tag">게임 디자인　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls"><span>신호섬　·　${a.subject}</span><button data-action="gmCompare">두 게임 비교 ↗</button></div>
 <div class="mtStudy"><div>${gameStage(a)}<div class="brandFiles"><button data-action="gmAnalysis">분석 복사</button></div></div>
 <div class="mtNotes">${Object.keys(gameLabels).map(k=>gameNote(a,k)).join('')}</div></div>
 <div class="chSequence"><h4>제작 과정　/　단계를 누르면 예시 화면으로 이동합니다.</h4><div>${stages.map(([mode,j,label,v],i)=>`<button data-action="gmStage" data-id="${j}" data-mode="${mode}">${gameArt.frame(a,flow[j],mode)}<b>0${i+1}　${label} ↗</b><span>${v}</span></button>`).join('')}</div></div>
 <div class="typeInfo brandInfo"><div>${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="12">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail GM')
 gamePlayer.mount(a)
}
function gameGuide(start){
 const a=get(start)||gamePair?.[0]||gameLibrary[0],b=(!start&&gamePair?.[1])||gameLibrary[a.no%32]
 const select=(x,i)=>`<select id="gmPick${i}" aria-label="게임 ${i}">${gameLibrary.map(v=>`<option value="${v.id}" ${x===v?'selected':''}>${gameNumber(v.no)}　${v.name}</option>`).join('')}</select>`
 return `<h3>게임 비교</h3><p>예시 경로의 같은 단계를 비교하세요. 각 그림을 누르면 직접 플레이할 수 있습니다.</p>
 <div class="edLab mtLab gmLab"><div>${select(a,1)}${select(b,2)}</div>
 ${colorSwitch('gmPair',[['start','시작'],['first','첫 입력'],['finish','성공'],['grid','구도선']],'start','진행 단계')}
 <div id="gmPair"></div>${colorSwitch('gmMode',Object.entries(gameLabels),'play','분석 기준')}
 <div id="gmNotes"></div><div class="brandFiles"><button data-action="gmCopy">비교 프롬프트 복사</button></div></div>`
}
function gameCompare(){
 gamePair=[$('#gmPick1').value,$('#gmPick2').value].map(get)
 const mode=gameMode('gmPair')
 $('#gmPair').innerHTML=gamePair.map(a=>{
  const flow=gameCore.trace(a)
  const s=flow.at(mode==='finish'?-1:mode==='first'?1:0)
  return `<button data-action="detail" data-id="${a.id}">${gameArt.frame(a,s,mode==='grid'?'grid':'art')}${a.subject} ↗　${mode==='first'?a.buttons[a.route[0]-1]:''}</button>`
 }).join('')
 $('#gmNotes').innerHTML=gamePair.map(a=>`<div class="mtNotes">${gameNote(a,gameMode('gmMode'))}</div>`).join('')
}
function gameAction(key,id,b){
 if(key==='gmView')gamePlayer.view(id)
 if(key==='gmPlay')gamePlayer.play(+id)
 if(key==='gmUndo')gamePlayer.undo()
 if(key==='gmReset')gamePlayer.cue(0)
 if(key==='gmCue')gamePlayer.cue(+id)
 if(key==='gmSave')gamePlayer.save()
 if(key==='gmStage'){
  gamePlayer.cue(+id)
  gamePlayer.view(b.dataset.mode)
  panel.querySelector('.gmStudio').scrollIntoView({block:'center'})
 }
 if(key==='gmCompare')openGuide('game',current.id)
 if(key==='gmPair'||key==='gmMode'){
  b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
  gameCompare()
 }
 if(key==='gmAnalysis')copy(current.analysis)
 if(key==='gmCopy')copy(`다음 두 게임의 ${gameLabels[gameMode('gmMode')]} 차이를 분석해줘. 시작 상태와 첫 입력, 성공 상태에서 플레이어에게 보이는 신호를 비교해줘. 두 기법을 한 레벨에 적용한 규칙과 실패 시 복구 절차를 제안해줘.\n`+gamePair.map(a=>a.analysis).join('\n\n'))
}
