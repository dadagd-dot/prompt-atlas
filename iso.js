'use strict'
const isoModes={art:'완성',grid:'격자',plan:'평면도',wire:'구조선',people:'캐릭터',bg:'배경',value:'명암'}
const isoLabels={grid:'그리드 구조',space:'공간 구성',hero:'캐릭터',bg:'배경',shade:'명암 표현',color:'컬러 배색',make:'제작 과정'}
const isoGroups=['축과 입체 구조','실내와 가구','도시와 풍경','빛과 색채']
const isoCoords=o=>`(${o.x}, ${o.y}, ${o.z})`
const isoSize=o=>`${o.w} × ${o.d} × ${o.h}`
const isoLibrary=isoRows.map(([name,en,subject,tone,base,space,hero,shade,make,props,people],i)=>{
 const no=i+1,id='IS'+no,group=isoGroups[i>>3],colors=isoArt.palettes[tone]
 const objects=props.split(';').map(s=>{
  const [type,...v]=s.split(' ')
  const [x,y,w,d,h,c,z=0]=v.map(Number)
  return {type,x,y,w,d,h,c,z}
 })
 const humans=people.split(';').map((p,i)=>{
  const [x,y,z=0]=p.split(' ').map(Number)
  return {type:'person',x:+(x-.25).toFixed(2),y:+(y-.25).toFixed(2),z,w:.5,d:.5,h:1.75,c:[1,2,3][i],i}
 })
 objects.push(...humans)
 objects.forEach((o,j)=>o.label=(j+1)+'. '+isoArt.names[o.type])
 const focus=objects[0]
 const grid=`10×10칸 바닥에서 X축은 오른쪽 아래, Y축은 왼쪽 아래로 수평선과 30°를 이룬다. Z축은 수직이다. ${isoArt.names[focus.type]}의 기준점은 ${isoCoords(focus)}, 폭·깊이·높이는 ${isoSize(focus)}칸이다.`
 const bg=isoArt.baseNames[base]+' 위에 '+({
  grass:'작은 풀잎을 흩어 놓고 녹지와 구조물의 경계를 구분한다.',yard:'정사각형 줄눈을 반복해 구조물 사이 거리의 기준을 만든다.',room:'두 벽과 창을 두고 바닥에는 마루 방향을 나타내는 평행선을 깐다.',
  court:'옅은 바닥 줄눈을 넣어 큰 물체 사이에 남은 여백을 읽힌다.',sea:'짧은 반사선을 흩어 데크가 끝나는 위치를 표시한다.',canal:'한 축을 따라 물길을 놓고 수면에 짧은 반사선을 남긴다.',
  road:'차선과 횡단보도를 교차시키고 가장자리에는 보행 공간을 남긴다.',rail:'연속된 레일과 짧은 침목을 놓고 승강장에 안전선을 긋는다.',snow:'최소한의 색만 사용해 나무와 지붕의 윤곽을 살린다.'
 })[base]
 const color=[
  '주홍 지붕과 우편함이 멀리서도 한 쌍으로 보이도록 색을 맞춘다. 문은 청록으로 칠해 접근 지점을 구분한다.',
  '수평으로 이어진 두 컨테이너는 파랑으로 묶고, 높은 적재물은 주황과 노랑으로 나눠 층수를 드러낸다.',
  '큰 탱크의 파랑을 바닥의 회청색과 연결한다. 작은 탱크는 코랄로 바꿔 면적 차이에도 시선이 닿게 한다.',
  '연한 잔디와 진한 녹색 전망대 사이에 크림색 계단을 넣어 오르는 길이 한 덩어리로 보이게 한다.',
  '모래색 광장에 주홍 아치를 세우고 벤치의 보라색을 어둡게 잡아 시선이 입구로 돌아오게 한다.',
  '두 건물의 벽은 같은 크림색으로 유지하고 지붕만 코랄과 보라로 나눠 동을 식별한다.',
  '연두색 나무를 반복하고 길의 끝에 주황 벤치를 놓아 보행 방향에 시선이 머물게 한다.',
  '가장 높은 동은 밝게 두고 중간 높이는 파랑, 가장 낮은 동은 주황으로 칠해 작은 면적을 보완한다.',
  '푸른 창과 의자를 연결하고 서가에는 코랄을 써서 책을 찾는 위치와 작업 위치를 구분한다.',
  '보라색 책장 틀을 반복해 책등의 여러 색을 묶는다. 벤치에는 따뜻한 주홍을 넓게 쓴다.',
  '카운터 앞판의 주홍이 주문 위치를 표시한다. 청록색 스툴은 밝은 탁자 주변에서 좌석 수를 드러낸다.',
  '잎과 창을 녹색 계열로 연결하고 작업대만 빨갛게 칠해 식물 사이의 작업 영역을 표시한다.',
  '보라색 단 위에 코랄 침대를 놓고 아래층 소파에는 노랑을 써서 두 생활 영역을 구분한다.',
  '밝은 좌대 위에 주황 조각을 올린다. 청록 벤치는 채도와 높이를 낮춰 작품을 먼저 보게 한다.',
  '파란 소파와 노란 러그를 겹쳐 휴식 구역의 윤곽을 강조하고 작업 의자는 주황으로 구분한다.',
  '긴 노란 상판과 주황 스툴을 따뜻한 한 묶음으로 만들고 푸른 서가로 배경의 깊이를 더한다.',
  '상점의 주홍 차양과 차량의 청록색이 차도 양쪽을 나눈다. 횡단보도는 밝은 중성색으로 남긴다.',
  '파란 역사와 코랄 열차로 고정된 장소와 이동 수단을 구별하고 황색 선으로 승강장 끝을 표시한다.',
  '청록 수면 위로 노란 부두를 길게 내밀고 배의 주홍 지붕을 부두 끝 옆에 둔다.',
  '황록색 잔디와 푸른 연못을 이웃시키고 노란 벤치로 쉬는 자리를 표시한다.',
  '수관의 녹색 사이에 주황색 삼각형을 크게 두어 나뭇가지 사이에서도 입구를 찾기 쉽게 한다.',
  '청록 물길 위로 주홍 다리를 걸쳐 두 축의 교차를 강조한다. 난간은 어둡게 눌러 상판과 구분한다.',
  '가판마다 흰 줄을 공통으로 남기고 짝이 되는 줄을 노랑, 코랄, 보라로 나눠 점포를 구분한다.',
  '등대의 주황 띠와 배의 지붕을 연결한다. 푸른 관리동은 바다와 가까운 색으로 낮춰 등대를 강조한다.',
  '주홍 블록 세 개의 기본색을 통일한다. 청록 조각 하나를 앞에 두어 색상 차이와 명도 차이를 대조한다.',
  '짙은 남색 스피커는 밝은 마루에, 크림색 소파는 푸른 러그에 놓아 접촉부의 그림자가 다르게 읽히게 한다.',
  '기둥과 바닥을 따뜻한 저채도 계열로 맞춰 그림자의 길이에 집중하게 한다. 주황 벤치로 앞쪽 경계를 잡는다.',
  '푸른 회색 지붕과 탁한 녹색 나무를 눈밭에 놓는다. 나무 상자와 외투에만 옅은 갈색을 남긴다.',
  '청록 수면을 넓게 잡고 차양과 파라솔에는 주홍과 노랑을 집중시켜 따뜻한 영역의 위치를 강조한다.',
  '남색 거리 위에서 창의 연노랑을 반복한다. 서점은 분홍색 차양으로 주변 건물보다 먼저 읽히게 한다.',
  '옅은 바닥과 녹색 식물 사이에서 주홍 조형물의 채도를 높인다. 벤치에는 차가운 녹색을 반복한다.',
  '빨강, 파랑, 노랑을 각 건물의 식별색으로 정하고 공용 통로는 모두 아이보리로 이어 준다.'
 ][i]
 const notes={grid,space,hero,bg,shade,color,make}
 const spec=objects.map(o=>`${o.label}　${isoCoords(o)}　${isoSize(o)}`).join('\n')
 const analysis=[name+' · '+en,'모서리 도시 / '+subject,...Object.entries(notes).map(([k,v])=>isoLabels[k]+' — '+v),colors.join(' '),'기준점 (X, Y, Z) 및 폭 × 깊이 × 높이 · 단위는 칸',spec].join('\n')
 const prompt=`‘${subject}’라는 제목으로 ${name}(${en}) 기법이 드러나는 5:4 아이소메트릭 일러스트를 만들어줘. 소실점 없는 평행 투영을 쓰고 세 축의 단위 길이는 동일하게 유지해줘.
${grid} ${space}
바닥의 가장 먼 꼭짓점을 (0, 0, 0)으로 두고 아래 기준점과 폭 × 깊이 × 높이(칸)를 따라 배치해줘.
${spec}
${hero} ${bg} ${shade}
${color} 기본 팔레트는 ${colors.join(' ')}. 면별로 밝기를 조절해줘.
${make} 평면 배치, 입체 골조, 인물 없는 배경, 인물을 포함한 1600×1280 완성본을 순서대로 보여줘.`
 const fix=`아이소메트릭 장면 ‘${subject}’에서 ${name} 기법을 검토해줘. ${grid} ${space} ${hero} ${shade} ${make} 평면도와 입체도를 대조해 소실점이 생긴 선, 발이 떠 있는 인물, 통로를 막는 요소를 찾고 기준 좌표와 수정안을 표로 정리해줘.\n${spec}`
 return {id,no,name,en,subject,site:subject,group,base,colors,objects,humans,notes,analysis,prompt,fix,desc:space,mix:`10×10 아이소메트릭 그리드에 세 축을 같은 축척으로 그려줘. ${space} ${shade}`,tags:'아이소메트릭 등각투상 등각 투영 isometric 30도 공간 설계 모서리 도시 '+analysis}
})
atlas.items.push(...isoLibrary)

let isoGallery='art',isoPair
const isoIntro=()=>`<div><strong>모서리 도시</strong><p>같은 10×10칸에 설계한 공간 32곳입니다. 평면도와 입체도를 오가며 물체의 위치를 확인하고 빛의 방향을 바꿔 보세요.</p></div>${button('guide','isometric','아이소메트릭 비교','두 공간 비교 '+icon('arrow'))}`
const isoPicker=()=>`<select id="isoGallery" aria-label="아이소메트릭 도판 보기">${Object.entries(isoModes).map(([k,v])=>`<option value="${k}" ${k===isoGallery?'selected':''}>${v}</option>`).join('')}</select>`
const isoMode=k=>panel.querySelector(`[data-action="${k}"][aria-pressed=true]`).dataset.id
const isoView=()=>colorSwitch('isoView',Object.entries(isoModes),isoGallery,'도판 보기')
function isoStudio(a){
 return `<div class="isoStudio">${isoView()}
 <div id="isoBoard"></div>
 <div class="mtLine isoTools">
 <label>격자 간격 <select id="isoStep"><option value=".5">0.5칸</option><option value="1" selected>1칸</option><option value="2">2칸</option></select></label>
 <label>광원 <select id="isoLight"><option value="left">왼쪽</option><option value="right">오른쪽</option></select></label>
 <button data-action="isoShadow" aria-pressed="true">그림자</button></div>
 <div class="mtLine"><label>배치 확인 <select id="isoPick"><option value="-1">전체 보기</option>${a.objects.map((o,j)=>`<option value="${j}">${o.label}</option>`).join('')}</select></label></div>
 <div id="isoReadout" aria-live="polite"></div>
 <small>먼 꼭짓점이 원점입니다. 좌표는 각 물체를 감싸는 기준 상자의 시작점이며, 치수는 칸 단위입니다. 지붕과 소품은 상자 밖으로 나올 수 있습니다. 그림자는 방향을 보여 주는 예시입니다.</small>
 <div class="mtOptions"><button data-action="isoSave" data-id="svg">현재 도판 SVG ↓</button><button data-action="isoSave" data-id="png">PNG 1600 × 1280 ↓</button></div></div>`
}
const isoPlayer=(()=>{
 let item,xml
 function redraw(){
  const mode=isoMode('isoView'),selected=+$('#isoPick').value,o=item.objects[selected]
  const shadows=panel.querySelector('[data-action=isoShadow]').getAttribute('aria-pressed')==='true'
  xml=isoArt.frame(item,mode,{right:$('#isoLight').value==='right',step:+$('#isoStep').value,shadows,selected})
  $('#isoBoard').innerHTML=xml
  $('#isoReadout').innerHTML=o?`<span>기준점 (X, Y, Z)<b>${isoCoords(o)}</b></span><span>폭 × 깊이 × 높이<b>${isoSize(o)}</b></span>`:`<span>바닥<b>10 × 10칸</b></span><span>사물 · 인물<b>${item.objects.length-item.humans.length}개 · ${item.humans.length}명</b></span>`
 }
 function ensure(modes){
  if(modes.includes(isoMode('isoView')))redraw()
  else panel.querySelector(`[data-action=isoView][data-id="${modes[0]}"]`).click()
 }
 function light(){ensure(['art','grid','value','bg'])}
 function mount(a){
  item=a
  $('#isoStep').onchange=()=>ensure(['grid','plan','wire','people'])
  $('#isoLight').onchange=light
  $('#isoPick').onchange=redraw
  redraw()
 }
 async function save(kind){
  const link=document.createElement('a')
  link.download='IS'+String(item.no).padStart(3,'0')+'-'+isoMode('isoView')+'.'+kind
  let blob=new Blob([xml],{type:'image/svg+xml;charset=utf-8'})
  if(kind==='png'){
   const img=new Image(),c=document.createElement('canvas')
   img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml)
   await img.decode()
   c.width=1600;c.height=1280
   c.getContext('2d').drawImage(img,0,0)
   blob=await new Promise(resolve=>c.toBlob(resolve))
  }
  link.href=URL.createObjectURL(blob)
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 }
 return {mount,redraw,light,save}
})()
function isoNote(a,k){
 return `<section><h4>${isoLabels[k]}</h4><p>${a.notes[k]}</p>${k==='color'?infoSwatches(a):''}</section>`
}
function isoDetail(a,heading){
 const steps=[['plan','바닥 배치',a.notes.space],['wire','높이와 비례',a.notes.grid],['bg','배경과 빛',a.notes.shade],['art','인물 배치',a.notes.hero]]
 show(`<div class="drawingSheet info">
 <div class="tag">아이소메트릭 디자인　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls"><span>모서리 도시　·　${a.subject}</span><button data-action="isoCompare">두 공간 비교 ↗</button></div>
 <div class="mtStudy"><div>${isoStudio(a)}<div class="brandFiles"><button data-action="isoAnalysis">좌표와 분석 복사</button></div></div>
 <div class="mtNotes">${Object.keys(isoLabels).map(k=>isoNote(a,k)).join('')}</div></div>
 <div class="chSequence"><h4>제작 과정　/　평면에서 입체로</h4><div>${steps.map(([mode,label,v],i)=>`<button data-action="isoStage" data-id="${mode}">${isoArt.frame(a,mode)}<b>0${i+1}　${label} ↗</b><span>${v}</span></button>`).join('')}</div></div>
 <div class="typeInfo brandInfo"><div>${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="12">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail IS')
 isoPlayer.mount(a)
}
function isoGuide(start){
 const a=get(start)||isoPair?.[0]||isoLibrary[0],b=(!start&&isoPair?.[1])||isoLibrary[a.no===1?27:a.no%32]
 const select=(x,i)=>`<select id="isoPick${i}" aria-label="공간 ${i}">${isoLibrary.map(v=>`<option value="${v.id}" ${x===v?'selected':''}>${code(v.id)}　${v.name}</option>`).join('')}</select>`
 return `<h3>아이소메트릭 비교</h3><p>두 장면의 도판과 분석 기준을 함께 바꿔 보세요. 그림을 누르면 물체별 좌표와 제작 과정이 열립니다.</p>
 <div class="edLab mtLab isoLab"><div>${select(a,1)}${select(b,2)}</div>${isoView()}
 <div id="isoPair"></div>${colorSwitch('isoMode',Object.entries(isoLabels),'space','분석 기준')}
 <div id="isoNotes"></div><div class="brandFiles"><button data-action="isoCopy">비교 프롬프트 복사</button></div></div>`
}
function isoCompare(){
 isoPair=[$('#isoPick1').value,$('#isoPick2').value].map(get)
 $('#isoPair').innerHTML=isoPair.map(a=>`<button data-action="detail" data-id="${a.id}">${isoArt.frame(a,isoMode('isoView'))}${a.subject} ↗</button>`).join('')
 isoCompareNotes()
}
function isoCompareNotes(){
 $('#isoNotes').innerHTML=isoPair.map(a=>`<div class="mtNotes">${isoNote(a,isoMode('isoMode'))}</div>`).join('')
}
function isoAction(key,id,b){
 if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
 if(key==='isoView')$('#isoPair')?isoCompare():isoPlayer.redraw()
 if(key==='isoShadow'){
  b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')
  isoPlayer.light()
 }
 if(key==='isoSave')isoPlayer.save(id)
 if(key==='isoStage'){
  $('#isoPick').value='-1'
  panel.querySelector(`[data-action=isoView][data-id="${id}"]`).click()
  panel.querySelector('.isoStudio').scrollIntoView({block:'start'})
 }
 if(key==='isoCompare')openGuide('isometric',current.id)
 if(key==='isoAnalysis')copy(current.analysis)
 if(key==='isoMode')isoCompareNotes()
 if(key==='isoCopy')copy(`두 아이소메트릭 장면에서 ${isoLabels[isoMode('isoMode')]}의 차이를 분석해줘. ${isoModes[isoMode('isoView')]} 보기에서 확인할 수 있는 근거를 짚고, 첫 장면의 공간에 두 번째 기법을 적용할 때 바뀔 위치와 작업 순서를 제안해줘.\n`+isoPair.map(a=>a.analysis).join('\n\n'))
}
