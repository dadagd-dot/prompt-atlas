'use strict'
const polyModes={art:'완성',wire:'와이어',clay:'클레이',hero:'캐릭터',bg:'배경',flat:'밑색',value:'명암'}
const polyLabels={mesh:'폴리곤 구조',model:'모델링',hero:'캐릭터',bg:'배경',shade:'명암 표현',color:'컬러 배색',make:'제작 과정'}
const polyGroups=['형태와 폴리곤','캐릭터 설계','지형과 배경','빛과 색채']
const polyLibrary=polyRows.map(([name,en,subject,animal,habitat,pal,mesh,model,hero,bg,shade,color,check],i)=>{
 const no=i+1,id='LP'+no,group=polyGroups[i>>3],colors=pal.split(' ').map(v=>'#'+v)
 const notes={mesh,model,hero,bg,shade,color,make:`${model} ${check}`}
 const analysis=[name+' · '+en,'각진 숲 / '+subject,...Object.entries(notes).map(([k,v])=>polyLabels[k]+' — '+v),colors.join(' ')].join('\n')
 const prompt=`‘${subject}’를 주제로 ${name}(${en}) 기법을 보여 주는 5:4 로우폴리 디오라마를 제작해줘. 직교 카메라를 정면에서 오른쪽 20°, 위로 17°에 두고 섬 전체와 실루엣이 보이도록 해줘.
${mesh} ${model} ${hero}
${bg} ${shade} ${color}
기본 팔레트는 ${colors.join(' ')}. 삼각형마다 면 법선을 사용하고 텍스처 없이 형태와 색으로 묘사해줘.
와이어프레임, 단색 클레이, 밑색, 완성 렌더 순으로 같은 시점에서 보여줘. 마지막 검수 기준은 다음과 같아. ${check}`
 const fix=`‘${subject}’의 ${name} 표현을 검토해줘. ${mesh} ${hero} ${bg} ${shade} ${check} 정면과 측면을 비교해 실루엣에 기여하는 면과 줄여도 되는 면을 구분하고, 수정 순서와 확인 방법을 알려줘.`
 return {id,no,name,en,subject,site:subject,group,colors,animal,habitat,check,notes,analysis,prompt,fix,desc:mesh,mix:`${name} 기법의 로우폴리 조형으로 표현해줘. ${mesh} ${shade}`,tags:'로우폴리 로우 폴리 low poly 3D 메시 폴리곤 GLB '+analysis}
})
atlas.items.push(...polyLibrary)
if(typeof customElements!=='undefined')polyArt.install()
let polyGallery='art',polyPair
const polyIntro=()=>`<div><strong>각진 숲</strong><p>작은 섬 32곳을 3D로 만들었습니다. 모델을 돌리고 단면의 변 수를 바꿔 실루엣과 삼각형 수를 비교해 보세요.</p></div>${button('guide','lowpoly','로우폴리 비교','두 작품 비교 '+icon('arrow'))}`
const polyPicker=()=>`<select id="polyGallery" aria-label="로우폴리 도판 보기">${Object.entries(polyModes).map(([k,v])=>`<option value="${k}" ${k===polyGallery?'selected':''}>${v}</option>`).join('')}</select>`
const polyMode=k=>panel.querySelector(`[data-action="${k}"][aria-pressed=true]`).dataset.id
const polyView=()=>colorSwitch('polyView',Object.entries(polyModes),polyGallery,'도판 보기')
function polyStudio(a){
 return `<div class="polyStudio">${polyView()}
 <canvas width="1200" height="960" id="polyBoard" aria-label="${a.subject} 3D 모델"></canvas>
 <label class="polyRotate">회전 <input id="polyAngle" type="range" min="-180" max="180" value="20" step="1"><output for="polyAngle" id="polyDegrees">20°</output></label>
 <div class="mtLine polyTools">
 <label>주요 단면 <select id="polyCount"><option value="5">5각</option><option value="8" selected>8각</option><option value="12">12각</option></select></label>
 <label>광원 <select id="polyLight"><option value="left">왼쪽</option><option value="right">오른쪽</option></select></label>
 <button data-action="polyShadow" aria-pressed="true">그림자</button>
 <button data-action="polyWire" aria-pressed="false">선 겹치기</button>
 <button data-action="polyReset">초기화</button></div>
 <div id="polyReadout" aria-live="polite"></div>
 <small>그림을 좌우로 드래그하거나 회전 막대를 움직이세요. 주요 단면은 캐릭터의 큰 덩어리에 적용됩니다. 삼각형 수는 가려진 면까지 포함합니다. GLB에는 전체 모델과 기본 재질이 들어갑니다.</small>
 <div class="mtOptions"><button data-action="polySave" data-id="glb">3D 모델 GLB ↓</button><button data-action="polySave" data-id="png">현재 도판 PNG ↓</button></div></div>`
}
const polyPlayer=(()=>{
 let item
 const toggle=k=>panel.querySelector('[data-action=poly'+k+']')
 const on=k=>toggle(k).getAttribute('aria-pressed')==='true'
 const settings=()=>({angle:+$('#polyAngle').value,n:+$('#polyCount').value,right:$('#polyLight').value==='right',shadows:on('Shadow'),wire:on('Wire')})
 function redraw(){
  const opts=settings(),mode=polyMode('polyView')
  const {F,cut}=polyArt.model(item,opts.n)
  $('#polyDegrees').value=opts.angle+'°'
  $('#polyReadout').innerHTML=`<span>전체 삼각형<b>${F.length}</b></span><span>캐릭터<b>${cut}</b></span><span>배경<b>${F.length-cut}</b></span>`
  polyArt.draw($('#polyBoard'),item,mode,opts)
 }
 function light(){
  if(['flat','wire'].includes(polyMode('polyView')))panel.querySelector('[data-action=polyView][data-id=art]').click()
  else redraw()
 }
 function reset(){
  $('#polyCount').value=8;$('#polyLight').value='left';$('#polyAngle').value=20
  toggle('Shadow').setAttribute('aria-pressed','true');toggle('Wire').setAttribute('aria-pressed','false')
  panel.querySelector('[data-action=polyView][data-id=art]').click()
 }
 function mount(a){
  item=a
  $('#polyCount').onchange=redraw
  $('#polyLight').onchange=light
  const c=$('#polyBoard'),input=$('#polyAngle')
  input.oninput=redraw
  let x,start
  c.onpointerdown=e=>{x=e.clientX;start=+input.value;c.setPointerCapture(e.pointerId)}
  c.onpointermove=e=>{
   if(!c.hasPointerCapture(e.pointerId))return
   input.value=((start-Math.round((e.clientX-x)*300/c.clientWidth)+540)%360+360)%360-180
   redraw()
  }
  redraw()
 }
 async function save(kind){
  const opts=settings(),mode=polyMode('polyView')
  const link=document.createElement('a')
  link.download='LP'+String(item.no).padStart(3,'0')+'-'+opts.n+(kind==='glb'?'.glb':'-'+mode+'.png')
  let blob
  if(kind==='glb')blob=new Blob([polyGLB(item,opts.n)],{type:'model/gltf-binary'})
  else{
   const canvas=document.createElement('canvas')
   canvas.width=1600;canvas.height=1280
   polyArt.draw(canvas,item,mode,opts)
   blob=await new Promise(resolve=>canvas.toBlob(resolve))
  }
  link.href=URL.createObjectURL(blob);link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 }
 return {mount,redraw,light,save,reset}
})()

function polyNote(a,k){
 return `<section><h4>${polyLabels[k]}</h4><p>${a.notes[k]}</p>${k==='color'?infoSwatches(a):''}</section>`
}
function polyDetail(a,heading){
 const steps=[['wire','삼각형 연결',a.notes.mesh],['clay','형태 검수',a.notes.model],['flat','밑색 구분',a.notes.color],['art','빛과 검수',a.check]]
 show(`<div class="drawingSheet info">
 <div class="tag">로우폴리 디자인　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls"><span>각진 숲　·　${a.subject}</span><button data-action="polyCompare">두 작품 비교 ↗</button></div>
 <div class="mtStudy"><div>${polyStudio(a)}<div class="brandFiles"><button data-action="polyAnalysis">작품 분석 복사</button></div></div>
 <div class="mtNotes">${Object.keys(polyLabels).map(k=>polyNote(a,k)).join('')}</div></div>
 <div class="chSequence"><h4>제작 과정　/　구조에서 빛으로</h4><div>${steps.map(([mode,label,v],i)=>`<button data-action="polyStage" data-id="${mode}">${polyArt.frame(a,mode)}<b>0${i+1}　${label} ↗</b><span>${v}</span></button>`).join('')}</div></div>
 <div class="typeInfo brandInfo"><div>${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="12">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail LP')
 polyPlayer.mount(a)
}
function polyGuide(start){
 const a=get(start)||polyPair?.[0]||polyLibrary[0],b=(!start&&polyPair?.[1])||polyLibrary[a.no===1?24:a.no%32]
 const select=(x,i)=>`<select id="polyPick${i}" aria-label="작품 ${i}">${polyLibrary.map(v=>`<option value="${v.id}" ${x===v?'selected':''}>${code(v.id)}　${v.name}</option>`).join('')}</select>`
 return `<h3>로우폴리 비교</h3><p>두 장면의 도판과 분석 기준을 함께 바꿔 보세요. 그림을 누르면 3D 모델과 제작 과정이 열립니다.</p>
 <div class="edLab mtLab polyLab"><div>${select(a,1)}${select(b,2)}</div>${polyView()}
 <div id="polyPair"></div>${colorSwitch('polyMode',Object.entries(polyLabels),'mesh','분석 기준')}
 <div id="polyNotes"></div><div class="brandFiles"><button data-action="polyCopy">비교 프롬프트 복사</button></div></div>`
}
function polyCompare(){
 polyPair=[$('#polyPick1').value,$('#polyPick2').value].map(get)
 $('#polyPair').innerHTML=polyPair.map(a=>`<button data-action="detail" data-id="${a.id}">${polyArt.frame(a,polyMode('polyView'))}${a.subject} ↗</button>`).join('')
 polyCompareNotes()
}
function polyCompareNotes(){
 $('#polyNotes').innerHTML=polyPair.map(a=>`<div class="mtNotes">${polyNote(a,polyMode('polyMode'))}</div>`).join('')
}
function polyAction(key,id,b){
 if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
 if(key==='polyView')$('#polyPair')?polyCompare():polyPlayer.redraw()
 if(key==='polyShadow'){
  b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')
  polyPlayer.light()
 }
 if(key==='polyReset')polyPlayer.reset()
 if(key==='polyWire'){
  b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')
  if(polyMode('polyView')==='wire')panel.querySelector('[data-action=polyView][data-id=art]').click()
  else polyPlayer.redraw()
 }
 if(key==='polySave')polyPlayer.save(id)
 if(key==='polyStage'){
  polyPlayer.reset()
  panel.querySelector(`[data-action=polyView][data-id="${id}"]`).click()
  panel.querySelector('.polyStudio').scrollIntoView({block:'start'})
 }
 if(key==='polyCompare')openGuide('lowpoly',current.id)
 if(key==='polyAnalysis')copy(current.analysis)
 if(key==='polyMode')polyCompareNotes()
 if(key==='polyCopy')copy(`두 로우폴리 장면에서 ${polyLabels[polyMode('polyMode')]}의 차이를 분석해줘. ${polyModes[polyMode('polyView')]} 보기에서 확인할 수 있는 근거를 짚고, 첫 장면에 두 번째 기법을 적용할 때 바뀔 위치와 작업 순서를 제안해줘.\n`+polyPair.map(a=>a.analysis).join('\n\n'))
}
