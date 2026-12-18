'use strict'
const animLabels={move:'캐릭터 움직임',key:'키프레임',time:'타이밍',shot:'화면 연출',bg:'배경',mood:'감정 표현',color:'컬러 배색',finish:'제작 과정'}
const animModes={art:'완성',onion:'잔상 ±5F',rig:'동작선',bg:'배경'}
const animGroups=['동작의 원리','이동과 무게','감정 연기','카메라와 배경']
const animLibrary=animRows.map(([name,en,subject,loc,tone,timeline,move,time,shot,mood,finish],index)=>{
 const no=index+1,id='AN'+no,group=animGroups[index>>3]
 const keys=timeline.split('|').map(pair=>[parseInt(pair),pair.slice(pair.indexOf(' ')+1)])
 const key=keys.map(([f,label])=>f+'F '+label).join(' → ')
 const bg=animArt.names[loc]+'. '+(no===31?'36F에서 해안 방파제로 전환한다.':no===32?'낮은 해와 별을 번갈아 드러낸다.':{
  bay:'수평선과 난간을 나누어 인물의 높이를 가늠한다.',station:'창틀의 반복으로 바닥과 배경 사이 거리를 보여 준다.',
  city:'급수탑과 창문의 크기 차로 인물 뒤에 깊이를 만든다.',hill:'먼 산은 낮은 대비로 두고 언덕의 곡선으로 길을 연결한다.',pine:'산과 나무의 명도 차로 거리를 구분한다.'
 }[loc])
 const colors=[...new Set([0,36,71].flatMap(f=>animArt.paint(no,tone,f)).concat(no===30?[animArt.ink]:[animArt.ink,animArt.fur,animArt.coat,animArt.red,animArt.gold]))]
 const color=(no===31?'남색 거리에서 하늘색 바다로 넘어가며 새 공간을 드러낸다.':no===32?'하늘을 하늘색에서 주황, 남색으로 바꾸고 붉은 목도리는 유지한다.':no===30?'살구색 하늘과 밝은 태양을 배경으로 짙은 남색 외곽을 읽힌다.':[
 '하늘색과 청록으로 거리감을 두고 목도리의 주홍을 시선의 출발점으로 삼는다.',
 '따뜻한 황색과 주황에 푸른 외투를 대비시켜 몸의 방향을 강조한다.',
 '분홍 하늘과 자줏빛 원경 사이에서 밝은 털과 노란 손이 또렷이 보인다.',
 '연두에서 짙은 청록으로 명도를 낮추고 주홍색 천의 움직임을 강조한다.',
 '주황빛 하늘과 적갈색 배경 위에서 푸른 몸통이 움직임의 중심이 된다.',
 '남색 배경에 크림색 얼굴과 노란 장갑을 띄워 작은 연기를 읽힌다.'
 ][tone])
 const notes={move,key,time,shot,bg,mood,color,finish}
 const chips=colors.join(' ')
 const analysis=[name+' · '+en,'루의 배달일지 / '+subject,'24fps · 0–71F · 3초',...Object.entries(notes).map(([k,v])=>animLabels[k]+' — '+v),chips].join('\n')
 const prompt=`‘${subject}’라는 제목으로 ${name}(${en}) 기법을 보여 주는 무음 2D 캐릭터 애니메이션을 만들어줘. 1280×720, 24fps, 3초로 맞춰줘. 흰 여우 우편배달부 루는 파란 외투와 빨간 목도리, 노란 장갑을 착용해. 또렷한 펜선과 평면 채색을 사용해줘.
${move} ${mood}
총 72프레임 중 다음 키를 먼저 잡아줘. ${key}
${time}
${shot} ${bg}
${color} 주요 색상은 ${chips}.
${finish} 키포즈 5장과 타이밍표를 먼저 제시하고, 중간 동작과 배경을 더해 완성 영상으로 보여줘.`
 const fix=`‘${subject}’의 ${name} 연출을 프레임 단위로 검토해줘. 기준은 24fps, 0–71F, ${key}. ${time} ${mood} ${finish} 예상과 다르게 읽히는 포즈를 찾고 원래 프레임과 수정할 프레임, 동작의 차이와 이유를 표로 정리해줘.`
 const cover=[31,38,41,38,15,21,28,10,3,5,14,5,13,35,27,32,20,23,37,40,57,30,14,36,34,36,49,15,23,27,47,55][index]
 return {id,no,group,name,en,subject,site:subject,loc,tone,keys,cover,notes,colors,analysis,prompt,fix,desc:move,mix:`${move} ${key}. ${time} ${shot}`,tags:'애니메이션 animation 키프레임 타이밍 잔상 캐릭터 루의 배달일지 '+analysis}
})
atlas.items.push(...animLibrary)
let animGallery='art',animPair
const animIntro=()=>`<div><strong>루의 배달일지</strong><p>여우 우편배달부 루의 3초 애니메이션 32편입니다. 영상을 열고 키프레임을 눌러 동작의 변화를 살펴보세요.</p></div>${button('guide','animation','애니메이션 비교','두 동작 비교 '+icon('arrow'))}`
const animPicker=()=>`<select id="animGallery" aria-label="애니메이션 대표 장면 보기">${Object.entries(animModes).map(([k,v])=>`<option value="${k}" ${k===animGallery?'selected':''}>${v}</option>`).join('')}</select>`
function animPoster(a,mode='art'){
 return `<span class="mtPoster">${animArt.frame(a,a.cover,mode)}<span aria-hidden="true">▶</span></span>`
}
const animFile=a=>'assets/animation/'+code(a.id)+'.mp4'
const animSwitch=()=>colorSwitch('anView',Object.entries(animModes),animGallery,'애니메이션 보기')
const animMode=k=>panel.querySelector(`[data-action="${k}"][aria-pressed=true]`).dataset.id
const animControls=()=>`<div class="mtControls">
 <div class="mtLine"><button data-action="anPlay" class="mtPlay">재생</button>
 ${button('anStep','-1','이전 프레임','−1F')}${button('anStep','1','다음 프레임','+1F')}
 <select id="anSpeed" aria-label="재생 속도">${[.25,.5,1,1.5,2].map(v=>`<option value="${v}" ${v===1?'selected':''}>${v}×</option>`).join('')}</select>
 <button data-action="anLoop" aria-pressed="false">반복</button><output id="anTime"></output></div>
 <input id="anSeek" type="range" min="0" max="71" value="0" aria-label="프레임 이동">
 </div>`
function animTrack(a){
 return `<div class="anTrack">${a.keys.map(([f,label])=>`<button data-action="anKey" data-id="${f}" title="${f}F ${label}" aria-label="${f}F ${label}" style="left:${f/71*100}%"></button>`).join('')}</div>`
}
function animCues(a){
 return `<div class="anKeys">${a.keys.map(([f,label])=>`<button data-action="anKey" data-id="${f}">${animArt.frame(a,f)}<b>${f}F</b> ${label}</button>`).join('')}</div>`
}
// A single clock drives both examples. Quantize at 24 fps even on high refresh screens.
const animPlayer=(()=>{
 let seek,clips,frame=0,token,playing=false,start=0,origin=0,mode
 function draw(f,force=false){
  if(!force&&frame===f)return
  frame=f
  seek.value=f
  $('#anTime').textContent=String(f).padStart(2,'0')+'F / '+(f/24).toFixed(2)+'s'
  panel.querySelectorAll('.anScreen').forEach((el,i)=>{el.innerHTML=animArt.frame(clips[i],f,mode)})
  panel.querySelectorAll('[data-action="anKey"]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.id)===f))
  panel.querySelectorAll('.anTrack').forEach(el=>el.style.setProperty('--pos',(f/71*100)+'%'))
 }
 function stop(){
  cancelAnimationFrame(token)
  playing=false
  const b=panel.querySelector('[data-action="anPlay"]')
  if(b)b.textContent='▶ 재생'
 }
 function tick(now){
  if(!panel.open||!seek.isConnected){stop();return}
  const f=origin+Math.floor(Math.max(0,now-start)*.024*Number($('#anSpeed').value))
  if(f>=72&&panel.querySelector('[data-action="anLoop"]').getAttribute('aria-pressed')!=='true'){
   draw(71);stop();return
  }
  draw(f%72)
  token=requestAnimationFrame(tick)
 }
 function play(){
  if(playing){stop();return}
  if(frame===71)draw(0)
  playing=true
  panel.querySelector('[data-action="anPlay"]').textContent='Ⅱ 정지'
  origin=frame;start=performance.now()
  token=requestAnimationFrame(tick)
 }
 function mount(list){
  stop()
  clips=list;seek=$('#anSeek');mode=animMode('anView')
  draw(0,true)
  seek.oninput=()=>jump(+seek.value)
  $('#anSpeed').onchange=()=>{origin=frame;start=performance.now()}
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)play()
 }
 function jump(f){stop();draw(Math.min(71,Math.max(0,f)))}
 return {mount,play,jump,step:d=>jump(frame+d),view:()=>{mode=animMode('anView');draw(frame,true)},get frame(){return frame}}
})()
function animNote(a,k){
 return `<section><h4>${animLabels[k]}</h4><p>${a.notes[k]}</p>${k==='color'?infoSwatches(a):''}</section>`
}
function animDetail(a,heading){
 const stages=[['rig','키포즈',a.notes.move],['onion','중간 동작',a.notes.time],['bg','배경과 구도',a.notes.shot],['art','합성과 검수',a.notes.finish]]
 show(`<div class="drawingSheet info">
 <div class="tag">애니메이션 디자인　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls"><span>루의 배달일지　·　${a.subject}</span><button data-action="anCompare">두 동작 비교 ↗</button></div>
 <div class="mtStudy"><div class="anStudio">${animSwitch()}
 <button class="anScreen" data-action="anPlayScreen" aria-label="재생 또는 정지"></button>
 ${animControls()}${animTrack(a)}
 <small>24fps　/　0–71F　/　3초 · 무음　　키프레임을 누르면 해당 포즈에서 멈춥니다.</small>
 ${animCues(a)}
 <div class="mtOptions"><a href="${animFile(a)}" ${location.protocol==='file:'?'target="_blank" rel="noopener">MP4 열기 ↗':`download="${code(a.id)}-${a.subject}.mp4">완성 MP4 ↓`}</a><button data-action="anStill">현재 SVG ↓</button><button data-action="anAnalysis">분석 복사</button></div>
 </div><div class="mtNotes">${Object.keys(animLabels).map(k=>animNote(a,k)).join('')}</div></div>
 <div class="chSequence"><h4>제작 과정　/　${a.cover}F</h4><div>${stages.map(([mode,label,text],i)=>`<button data-action="anStage" data-id="${mode}">${animArt.frame(a,a.cover,mode)}<b>0${i+1}　${label} ↗</b><span>${text}</span></button>`).join('')}</div></div>
 <div class="typeInfo brandInfo"><div>${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="12">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail AN')
 animPlayer.mount([a])
}
function animGuide(start){
 const a=get(start)||animPair?.[0]||animLibrary[8],b=(!start&&animPair?.[1])||animLibrary[a.no%32]
 const select=(x,i)=>`<select id="anPick${i}" aria-label="애니메이션 ${i}">${animLibrary.map(v=>`<option value="${v.id}" ${x===v?'selected':''}>${code(v.id)}　${v.name}</option>`).join('')}</select>`
 return `<h3>애니메이션 비교</h3><p>같은 프레임에서 두 동작의 차이를 확인하세요. 영상 아래 기법 이름을 누르면 전체 분석이 열립니다.</p>
 <div class="edLab mtLab anLab"><div>${select(a,1)}${select(b,2)}</div>${animSwitch()}
 <div id="anPair"></div>${animControls()}<div id="anTracks"></div>
 ${colorSwitch('anMode',Object.entries(animLabels),'time','분석 항목')}<div id="anNotes"></div>
 <div class="brandFiles"><button data-action="anCopy">비교 프롬프트 복사</button></div></div>`
}
function animCompare(){
 animPair=[$('#anPick1').value,$('#anPick2').value].map(get)
 $('#anPair').innerHTML=animPair.map(a=>`<div><button class="anScreen" data-action="anPlayScreen" aria-label="두 편 재생 또는 정지"></button><button data-action="detail" data-id="${a.id}">${a.name} ↗</button></div>`).join('')
 $('#anTracks').innerHTML=animPair.map(a=>animTrack(a)).join('')
 animCompareNotes()
 animPlayer.mount(animPair)
}
function animCompareNotes(){
 $('#anNotes').innerHTML=animPair.map(a=>`<div class="mtNotes">${animNote(a,animMode('anMode'))}</div>`).join('')
}
function animAction(key,id,b){
 if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
 if(key==='anView')animPlayer.view()
 if(key==='anPlay'||key==='anPlayScreen')animPlayer.play()
 if(key==='anLoop')b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')
 if(key==='anKey')animPlayer.jump(+id)
 if(key==='anStep')animPlayer.step(+id)
 if(key==='anMode')animCompareNotes()
 if(key==='anCompare')openGuide('animation',current.id)
 if(key==='anAnalysis')copy(current.analysis)
 if(key==='anCopy')copy(`두 애니메이션의 ${animLabels[animMode('anMode')]} 차이를 분석해줘. ${animPlayer.frame}F의 포즈와 앞뒤 타이밍을 비교하고 같은 캐릭터에 두 기법을 적용한 3초 콘티를 각각 제안해줘.\n`+animPair.map(a=>a.analysis).join('\n\n'))
 if(key==='anStage'){
  panel.querySelector(`[data-action="anView"][data-id="${id}"]`).click()
  animPlayer.jump(current.cover)
  panel.querySelector('.anStudio').scrollIntoView({block:'center'})
 }
 if(key==='anStill'){
  const f=animPlayer.frame,m=animMode('anView')
  animPlayer.jump(f)
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([animArt.frame(current,f,m)],{type:'image/svg+xml;charset=utf-8'}))
  link.download=`${code(current.id)}-${current.subject}-${f}F-${m}.svg`
  document.body.append(link);link.click();link.remove()
  setTimeout(()=>URL.revokeObjectURL(link.href),15000)
 }
}
