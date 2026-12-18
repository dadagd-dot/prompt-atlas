'use strict'
const pixelLabels={hero:'캐릭터',bg:'배경',grid:'픽셀 그리드',shade:'명암 표현',color:'컬러 배색',motion:'애니메이션',finish:'제작 과정'}
const pixelModes={art:'완성',hero:'캐릭터',bg:'배경',value:'명암',sil:'실루엣',flat:'밑색'}
const pixelGroups=['형태와 선','명암과 질감','배경과 공간','프레임 애니메이션']
const pixelCast={
 cat:'밤고양이 루미 · 두 귀와 왼쪽으로 휜 꼬리가 머리와 몸의 방향을 알려 준다.',
 rabbit:'설토끼 미루 · 길이가 긴 귀와 짧은 양발의 대비로 세로 비율을 강조한다.',
 fox:'사막여우 노을 · 뺨의 밝은 쐐기와 두꺼운 꼬리 끝을 같은 색으로 연결한다.',
 cap:'버섯지기 포리 · 반점이 있는 넓은 갓과 그 아래 작은 얼굴로 무게 중심을 높인다.',
 pilot:'탐사원 이오 · 둥근 헬멧과 짙은 바이저 안에서 두 점의 눈을 구분한다.',
 mage:'마법사 온 · 기울어진 모자 끝과 왼쪽으로 나부끼는 목도리로 방향성을 준다.',
 bird:'펭귄 두리 · 흰 얼굴, 짧은 부리, 털모자 방울을 중심축에 맞춘다.',
 drake:'어린 용 모아 · 작은 뿔과 어깨에서 뻗은 양 날개를 몸통과 다른 색으로 그린다.'
}
const pixelPlaces={
 sea:'해안 등대 · 수평선에 세로로 긴 등대를 세우고 수면 위 광택을 짧은 가로 줄로 흩어 놓는다.',
 ridge:'겹산 능선 · 서로 다른 높이의 산과 가까운 침엽수가 층을 이룬다.',
 city:'옥상 풍경 · 창문을 작은 사각형으로 반복하고 전선의 완만한 곡선으로 하늘을 나눈다.',
 forest:'빛이 드는 숲 · 밝은 줄기 뒤로 작은 점광원을 흩뿌리고 양옆의 짙은 잎으로 화면을 감싼다.',
 shrine:'산길의 문 · 두 기둥과 긴 가로보 사이에 인물을 놓고 뒤편 나무는 단순하게 처리한다.',
 sky:'떠 있는 섬 · 다른 크기의 흙 덩어리와 납작한 구름으로 높이와 거리를 표현한다.',
 snow:'설원 마을 · 밝은 눈, 어두운 침엽수, 작은 집의 따뜻한 창문으로 깊이를 만든다.',
 ruin:'돌기둥 유적 · 수직 기둥과 끊긴 보를 반복하고 화면 중앙은 인물에게 내준다.'
}
const pixelMotion={
 11:'하늘의 체크 패턴은 고정하고 수면의 반짝임과 목도리만 움직여 질감 차이를 보여 준다.',
 14:'바이저의 밝은 선을 00F에서 04F까지 오른쪽으로 네 칸 옮겼다가 돌아온다.',
 15:'네 개의 후광을 위아래로 움직인다. 빛이 서로 합쳐지지 않도록 간격을 둔다.',
 19:'00–03F에는 청록 계열, 04–07F에는 보라 계열을 적용한다. 같은 건물의 픽셀을 찍어 두 색을 대조한다.',
 20:'반영을 행마다 다른 위상으로 흔들고 등대는 고정한다. 수면의 짧은 반사선도 별도로 이동한다.',
 23:'00–04F에 세 층의 이동량을 4칸, 8칸, 12칸으로 벌리고 남은 프레임에서 되돌린다.',
 24:'낙하량이 다른 두 무리의 눈송이를 반복한다. 입자의 좌우 위치도 최대 네 칸씩 이동한다.',
 25:'00–01F는 대기, 02–04F는 가라앉기, 05–07F는 복귀다. 03F와 04F에서 낮은 자세를 유지한다.',
 26:'00F에서 발을 벌리고 02F에서 몸이 내려간다. 04F에는 두 발을 모으고 06F에 몸을 들어 다음 보폭을 준비한다.',
 27:'01F에서 웅크리고 02F에서 이륙한다. 04F에 발이 여덟 칸 올라가며 07F에서 착지 충격을 흡수한다.',
 28:'02F에 날개 끝이 가장 높다. 몸통은 한 프레임 뒤인 03F에서 가장 높고 06F에는 날개 끝이 내려온다.',
 29:'00–02F는 눈을 뜬다. 03F에 반쯤 감고 04F에 한 줄만 남긴다. 05F를 거쳐 06F에 다시 뜬다.',
 30:'목도리 시작점과 끝점의 높이 변화를 따로 계산한다. 02F와 06F에서 천 끝의 방향을 비교한다.',
 31:'입자가 프레임별로 두 칸씩 바깥으로 퍼진다. 수명의 앞 절반은 십자로, 뒤 절반은 점으로 그린다.',
 32:'네 색의 순서를 한 단계씩 밀어 네 프레임마다 같은 띠가 돌아온다. 여덟 프레임 중 두 번 순환한다.'
}
const pixelLibrary=pixelRows.map(([name,en,subject,who,place,tone,desc,grid,shade,finish],index)=>{
 const no=index+1,group=pixelGroups[index>>3]
 const a={id:'PX'+no,no,name,en,subject,site:subject,who,place,tone,desc,group}
 const hero=pixelCast[who],bg=pixelPlaces[place]
 const motion=pixelMotion[no]||({
  cat:'꼬리 끝을 작은 원호로 흔들고 06F에는 눈을 한 줄로 좁힌다.',
  rabbit:'귀 끝을 조금씩 기울이고 06F에 눈을 감는다. 양발은 같은 위치를 유지한다.',
  fox:'두꺼운 꼬리 끝이 천천히 오르내린다. 발바닥은 고정하고 눈을 한 번 깜박인다.',
  cap:'02–04F에 갓과 얼굴이 한 칸 내려온다. 06F에는 눈을 감고 발 위치는 유지한다.',
  drake:'어깨를 중심으로 날개가 오르내린다. 날개와 몸통의 최고점이 한 프레임 차이로 이어진다.',
  mage:'호흡으로 모자 높이를 한 칸 바꾸고 목도리 끝을 좌우 바람에 맞춰 흔든다.',
  pilot:'헬멧이 한 칸 움직일 때 목도리 끝은 더 크게 출렁인다. 06F에 눈을 깜박인다.'
 })[who]
 const used=new Set()
 for(let f=0;f<8;f++){
  const frame=pixelRender.frame(a,f)
  new Set(frame.data).forEach(i=>used.add(frame.colors[i]))
 }
 const colors=[...new Set([...pixelArt.rgb(a,0),...pixelArt.rgb(a,7)])].filter(hex=>used.has(hex))
 const scheme=['청록과 푸른 그림자에 주황을 포인트로 쓴다.','짙은 보라부터 주황빛 살구색까지 순서대로 연결한다.','분홍빛 하늘과 자주색 그림자에 크림색 밝은 면을 더한다.','짙은 청록에서 연두로 밝아지는 녹색 단계를 만든다.','자주색과 보라색 계열을 중심으로 명도를 조절한다.','남색에서 연한 하늘색까지 이어지는 차가운 명도 단계를 쓴다.','갈색과 황금색을 중심으로 따뜻한 색 면을 배치한다.','남청색 바탕에 청록빛 하이라이트를 둔다.'][tone]
 const color=no===19?'청록과 보라 두 팔레트를 쓴다. 한 프레임은 최대 16색이며 아래 색표는 두 구간의 합집합이다.':scheme+' 전체 루프에 사용한 색은 '+colors.length+'개다.'
 const spots=pixelSpots[index].map(([f,x,y,title])=>{
  const img=pixelRender.frame(a,f)
  return {f,x,y,title,hex:img.colors[img.data[y*96+x]]}
 })
 const sample=spots.map(({f,x,y,title,hex})=>title+' '+f+'F ('+x+', '+y+') '+hex).join(' · ')
 const notes={hero,bg,grid,shade,color,motion,finish}
 const spec='96×64 px · 8프레임 · 8fps · 1초 반복'
 const analysis=[name+' · '+en,'별섬 여행기 / '+subject,desc,spec,...Object.entries(notes).map(([k,v])=>pixelLabels[k]+' — '+v),colors.join(' ')].join('\n')
 const prompt=`‘${subject}’라는 제목의 96×64픽셀 도트 애니메이션을 ${name}(${en}) 기법으로 만들어줘. ${desc}
${hero} ${bg}
한 칸씩 정수 좌표에 놓고 흐림 필터와 자동 안티앨리어싱은 끄고 작업해줘. ${grid} ${shade}
${color} 다음 HEX 색상 안에서 작업해줘. ${colors.join(' ')}
00–07F의 8장으로 8fps, 1초 반복을 만들어줘. ${motion}
${finish} 완성 PNG, 1초 반복 GIF, 배경을 뺀 투명 캐릭터 스프라이트 시트(가로 8칸, 768×64px)를 보여줘.`
 const fix=`96×64px 픽셀 아트 ‘${subject}’의 ${name} 표현을 검토해줘. ${grid} ${shade} ${finish} 원본과 8배 확대 화면에서 읽히는 차이, 07F에서 00F로 이어질 때 튀는 점, 색을 줄일 수 있는 영역을 찾고 해당 프레임과 픽셀 좌표, 수정할 HEX 코드를 제안해줘.`
 return {...a,spots,sample,colors,analysis,notes,prompt,fix,mix:desc+' '+grid+' '+shade,tags:'픽셀 아트 도트 pixel art sprite 스프라이트 별섬 여행기 '+analysis}
})
atlas.items.push(...pixelLibrary)
let pixelGallery='art',pixelPair
const pixelIntro=()=>`<div><strong>별섬 여행기</strong><p>96×64픽셀로 그린 8프레임 애니메이션 32편입니다. 격자를 켜고 한 칸을 눌러 좌표와 색을 살펴보세요.</p></div>${button('guide','pixel','픽셀 아트 비교','두 작품 비교 '+icon('arrow'))}`
const pixelPicker=()=>`<select id="pixelGallery" aria-label="픽셀 아트 도판 보기">${Object.entries(pixelModes).map(([k,v])=>`<option value="${k}" ${k===pixelGallery?'selected':''}>${v}</option>`).join('')}</select>`
const pixelMode=k=>panel.querySelector(`[data-action="${k}"][aria-pressed=true]`).dataset.id
const pixelView=()=>colorSwitch('pxView',Object.entries(pixelModes),pixelGallery,'레이어 보기')
const pixelClock=()=>`<div class="mtLine pxClock">
 <button data-action="pxPlay" class="mtPlay">▶ 재생</button><button data-action="pxStep" data-id="-1" aria-label="이전 프레임">−1F</button>
 <button data-action="pxStep" data-id="1" aria-label="다음 프레임">+1F</button>
 <select id="pxFps" aria-label="초당 프레임">${[4,8,12,16].map(n=>`<option ${n===8?'selected':''} value="${n}">${n}fps</option>`).join('')}</select>
 <output id="pxTime"></output></div>
 <input id="pxSeek" type="range" min="0" max="7" value="0" aria-label="프레임 이동">`
const pixelCanvas=a=>`<canvas width="96" height="64" class="pxCanvas" role="img" aria-label="${a.subject}"></canvas>`
function pixelStudio(a){
 return `<div class="pxStudio">${pixelView()}
 <div class="pxTools">
 <label>확대 <select id="pxZoom">${[[0,'화면 맞춤'],[1,'1× 원본'],[4,'4×'],[8,'8×'],[12,'12×'],[16,'16×']].map(([z,t])=>`<option value="${z}">${t}</option>`).join('')}</select></label>
 <label>격자 <select id="pxGrid"><option value="0">끄기</option><option value="1">1픽셀</option><option value="8">8픽셀</option></select></label>
 </div>
 <div id="pxViewport" tabindex="0" aria-label="픽셀 확대 화면"><div id="pxBoard">${pixelCanvas(a)}<i id="pxMark" hidden></i></div></div>
 <div class="pxInspect"><button data-action="pxHex" id="pxHex" disabled>그림에서 픽셀 선택</button><span>96 × 64 px</span></div>
 ${pixelClock()}
 <div class="pxStrip">${Array.from({length:8},(_,i)=>`<button data-action="pxCue" data-id="${i}" aria-label="${i}프레임으로 이동">${pixelRender.poster(a,'art',i)}0${i}F</button>`).join('')}</div>
 <div class="pxSpots"><b>관찰 지점</b>${a.spots.map(({f,title,hex},i)=>`<button data-action="pxSpot" data-id="${i}" style="--sample:${hex}">${title} · 0${f}F</button>`).join('')}</div>
 <div class="mtOptions"><button data-action="pxSave" data-id="png">현재 PNG ↓</button><button data-action="pxSave" data-id="gif">반복 GIF ↓</button><button data-action="pxSave" data-id="sheet">시트 PNG ↓</button></div>
 <small>확대 화면을 드래그해 이동하세요. 픽셀을 누르면 재생이 멈추고 좌측 상단 (0, 0) 기준 좌표와 색이 표시됩니다. 색 코드를 누르면 복사됩니다.</small>
 <small>선택한 보기를 격자 없이 원본 크기로 저장합니다. 캐릭터 보기는 투명 배경입니다. 시트는 00–07F를 가로로 이은 768×64px입니다.</small>
 </div>`
}
const pixelPlayer=(()=>{
 let items,mode,slider,frame=0,running=false,timer,selection,pan
 function inspect(){
  const mark=$('#pxMark')
  if(!mark||!selection)return
  const [x,y]=selection,p=pixelRender.frame(items[0],frame,mode)
  const hex=p.colors[p.data[y*96+x]]
  const b=$('#pxHex')
  mark.hidden=false
  mark.style.left=(100*x/96)+'%'
  mark.style.top=(100*y/64)+'%'
  b.textContent=`(${x}, ${y})　${hex||'투명'}`
  b.dataset.hex=hex||''
  b.disabled=!hex
  b.style.setProperty('--sample',hex||'transparent')
 }
 function showFrame(f){
  frame=(f+8)%8;slider.value=frame
  const fps=+$('#pxFps').value
  $('#pxTime').textContent=`0${frame}F / ${(8/fps).toFixed(2)}초`
  panel.querySelectorAll('.pxCanvas').forEach((el,i)=>pixelRender.paint(el,pixelRender.frame(items[i],frame,mode)))
  panel.querySelectorAll('[data-action=pxCue]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.id===frame))
  inspect()
 }
 function stop(){
  clearInterval(timer);running=false
  const button=panel.querySelector('[data-action=pxPlay]')
  if(button)button.textContent='▶ 재생'
 }
 function toggle(){
  if(running){stop();return}
  running=true
  panel.querySelector('[data-action=pxPlay]').textContent='Ⅱ 정지'
  timer=setInterval(()=>{
   if(!panel.open||!slider.isConnected){stop();return}
   showFrame(frame+1)
  },1000/Number($('#pxFps').value))
 }
 function jump(f){stop();showFrame(f)}
 function zoom(){
  const box=$('#pxViewport'),board=$('#pxBoard')
  const scale=+$('#pxZoom').value,grid=+$('#pxGrid').value
  const x=selection?(selection[0]+.5)/96:.5,y=selection?(selection[1]+.5)/64:.5
  board.style.width=scale?96*scale+'px':'100%'
  board.dataset.grid=grid
  board.style.touchAction=board.offsetWidth>box.clientWidth?"none":"pan-y"
  box.scrollLeft=board.offsetWidth*x-box.clientWidth/2
  box.scrollTop=board.offsetHeight*y-box.clientHeight/2
 }
 function bindBoard(){
  const box=$('#pxViewport'),board=$('#pxBoard')
  $('#pxZoom').onchange=zoom
  $('#pxGrid').onchange=()=>{
   if($('#pxGrid').value==='1'&&+$('#pxZoom').value<8)$('#pxZoom').value='8'
   zoom()
  }
  board.onpointerdown=e=>{
   if(e.button!==0||!e.isPrimary)return
   board.setPointerCapture(e.pointerId)
   pan={x:e.clientX,y:e.clientY,left:box.scrollLeft,top:box.scrollTop,drag:false}
  }
  board.onpointermove=e=>{
   if(!pan||!e.isPrimary)return
   const dx=pan.x-e.clientX,dy=pan.y-e.clientY
   if(Math.abs(dx)+Math.abs(dy)>4)pan.drag=true
   if(pan.drag){box.scrollLeft=pan.left+dx;box.scrollTop=pan.top+dy}
  }
  board.onpointercancel=()=>{pan=null}
  board.onpointerup=e=>{
   if(!pan||!e.isPrimary)return
   if(!pan.drag){
    const r=board.getBoundingClientRect()
    selection=[Math.min(95,Math.max(0,Math.floor((e.clientX-r.left)*96/r.width))),Math.min(63,Math.max(0,Math.floor((e.clientY-r.top)*64/r.height)))]
    stop();inspect()
   }
   pan=null
  }
 }
 function mount(list){
  stop();items=list;mode=pixelMode('pxView');selection=pan=null;slider=$('#pxSeek')
  slider.oninput=()=>jump(+slider.value)
  $('#pxFps').onchange=()=>{showFrame(frame);if(running){stop();toggle()}}
  if($('#pxBoard')){bindBoard();zoom();if(mode!=='art')view()}
  showFrame(0)
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)toggle()
 }
 function view(){
  mode=pixelMode('pxView')
  panel.querySelectorAll('[data-action=pxCue]').forEach(b=>b.querySelector('img').outerHTML=pixelRender.poster(items[0],mode,+b.dataset.id))
  showFrame(frame)
 }
 function spot(i){
  const {f,x,y}=items[0].spots[i]
  selection=[x,y]
  if(mode!=='art')panel.querySelector('[data-action=pxView][data-id=art]').click()
  jump(f)
  $('#pxGrid').value='1'
  $('#pxZoom').value='12'
  zoom()
  const r=$('#pxViewport').getBoundingClientRect()
  if(r.top<panel.getBoundingClientRect().top+62||r.bottom>panel.getBoundingClientRect().bottom)$('#pxViewport').scrollIntoView({block:'center'})
 }
 return {mount,toggle,jump,view,spot,step:d=>jump(frame+d),save:kind=>pixelRender.save(items[0],frame,mode,kind,+$('#pxFps').value),get frame(){return frame}}
})()
function pixelNote(a,k){
 return `<section><h4>${pixelLabels[k]}</h4><p>${a.notes[k]}</p>${k==='color'?infoSwatches(a):''}</section>`
}
function pixelDetail(a,heading){
 const steps=[['sil','외곽과 비례',a.notes.hero],['flat','밑색과 덩어리',a.notes.grid],['hero','명암과 디테일',a.notes.shade],['art','배경 합성 및 검수',a.notes.finish]]
 show(`<div class="drawingSheet info">
 <div class="tag">픽셀 아트 디자인　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls"><span>별섬 여행기　·　${a.subject}</span><button data-action="pxCompare">두 작품 비교 ↗</button></div>
 <div class="mtStudy"><div>${pixelStudio(a)}<div class="brandFiles"><button data-action="pxAnalysis">분석 복사</button></div></div>
 <div class="mtNotes"><section><h4>관찰 포인트</h4><p>${a.desc}</p></section>${Object.keys(pixelLabels).map(k=>pixelNote(a,k)).join('')}</div></div>
 <div class="chSequence"><h4>제작 과정　/　00F</h4><div>${steps.map(([mode,label,v],i)=>`<button data-action="pxStage" data-id="${mode}">${pixelRender.poster(a,mode)}<b>0${i+1}　${label} ↗</b><span>${v}</span></button>`).join('')}</div></div>
 <div class="typeInfo brandInfo"><div>${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="12">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail PX')
 pixelPlayer.mount([a])
}
function pixelGuide(start){
 const a=get(start)||pixelPair?.[0]||pixelLibrary[1],b=(!start&&pixelPair?.[1])||pixelLibrary[a.no===2?11:a.no%32]
 const select=(x,i)=>`<select id="pxPick${i}" aria-label="픽셀 아트 ${i}">${pixelLibrary.map(v=>`<option value="${v.id}" ${x===v?'selected':''}>${code(v.id)}　${v.name}</option>`).join('')}</select>`
 return `<h3>픽셀 아트 비교</h3><p>같은 프레임에서 두 작품의 픽셀 표현을 비교하세요. 그림을 누르면 확대 도판과 제작 과정이 열립니다.</p>
 <div class="edLab mtLab pxLab"><div>${select(a,1)}${select(b,2)}</div>${pixelView()}
 <div id="pxPair"></div>${pixelClock()}
 ${colorSwitch('pxMode',Object.entries(pixelLabels),'shade','분석 기준')}
 <div id="pxNotes"></div><div class="brandFiles"><button data-action="pxCopy">비교 프롬프트 복사</button></div></div>`
}
function pixelCompare(){
 pixelPair=[$('#pxPick1').value,$('#pxPick2').value].map(get)
 $('#pxPair').innerHTML=pixelPair.map(a=>`<button data-action="detail" data-id="${a.id}">${pixelCanvas(a)}${a.subject} ↗</button>`).join('')
 pixelCompareNotes()
 pixelPlayer.mount(pixelPair)
}
function pixelCompareNotes(){
 $('#pxNotes').innerHTML=pixelPair.map(a=>`<div class="mtNotes">${pixelNote(a,pixelMode('pxMode'))}</div>`).join('')
}
function pixelAction(key,id,b){
 if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
 if(key==='pxView')pixelPlayer.view()
 if(key==='pxPlay')pixelPlayer.toggle()
 if(key==='pxStep')pixelPlayer.step(+id)
 if(key==='pxCue')pixelPlayer.jump(+id)
 if(key==='pxSpot')pixelPlayer.spot(+id)
 if(key==='pxSave')pixelPlayer.save(id)
 if(key==='pxHex'&&b.dataset.hex)copy(b.dataset.hex,'픽셀 색상을 복사했어요.')
 if(key==='pxStage'){
  panel.querySelector(`[data-action=pxView][data-id="${id}"]`).click()
  pixelPlayer.jump(0)
  panel.querySelector('.pxStudio').scrollIntoView({block:'start'})
 }
 if(key==='pxCompare')openGuide('pixel',current.id)
 if(key==='pxAnalysis')copy(current.analysis)
 if(key==='pxMode')pixelCompareNotes()
 if(key==='pxCopy')copy(`두 픽셀 아트의 ${pixelLabels[pixelMode('pxMode')]} 차이를 분석해줘. 0${pixelPlayer.frame}F의 ${pixelModes[pixelMode('pxView')]} 보기에서 드러나는 픽셀 단서를 짚고, 같은 캐릭터에 각 기법을 적용할 때의 작업 순서를 제안해줘.\n`+pixelPair.map(a=>a.analysis).join('\n\n'))
}
