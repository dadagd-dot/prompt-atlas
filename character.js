'use strict'
const characterGroups=['기본 도형과 형태','비율과 과장','실루엣과 포즈','표정과 배색']
const characterLabels={shape:'형태',ratio:'비율',silhouette:'실루엣',emotion:'표정',flat:'컬러 배색',steps:'제작 과정'}
const characterKeywords=[
 '곰 배달원 동물 bear', '여우 번개 fox', '라디오 로봇 robot', '물방울 요정 water', '꽃 요정 flower', '펭귄 새 penguin', '별 유성 star', '구름 무지개 rainbow',
 '우주 비행사 astronaut', '홍학 플라밍고 flamingo', '토끼 복서 rabbit', '고릴라 gorilla', '찻잔 마법사 cup', '닥스훈트 개 강아지 dog', '게 갑각류 crab', '스톱워치 시계 달리기 clock',
 '주전자 사물 의인화 teapot', '사슴 deer', '연 리본 kite', '마법사 후드 망토 wizard', '안테나 로봇 robot', '고래 서핑 whale', '선인장 식물 cactus', '버섯 mushroom',
 '올빼미 부엉이 owl', '귀상어 상어 hammerhead shark', '바다코끼리 walrus', '탈 가면 mask', '고양이 cat', '판다 팬더 panda', '나방 나비 곤충 moth', '달팽이 딸기 과일 snail'
]
const characterLibrary=characterRows.map(([name,en,shape,ratio,silhouette,emotion,flat,finish,box],i)=>{
 const no=i+1,id='Y'+no,design=characterArt.designs[i],subject=design.title,group=characterGroups[i>>3]
 const hex=design.hex.split(' ').map(c=>'#'+c),paper=hex.pop()
 const artwork=characterArt.plate({design,subject,paper})
 const colors=[...new Set(hex.filter(c=>artwork.includes(c)))]
 const [,top,w,h]=box,aspect=(w/h).toFixed(2),eye=Math.round(100*(design.face[1]-top)/h)
 const metrics=`외곽 ${w} × ${h} · 가로/세로 ${aspect} · 위에서 눈까지 ${eye}%`
 const process=[shape+' '+ratio,silhouette,flat,finish]
 const notes={shape,ratio,silhouette,emotion,flat,steps:finish}
 const analysis=[name+' · '+en,subject+' · '+group,metrics,...Object.entries(notes).map(([k,v])=>characterLabels[k]+' — '+v),'캐릭터 색　'+colors.join(' · '),'배경　'+paper].join('\n')
 const prompt=`‘${subject}’를 주제로 ${name}(${en}) 기법이 드러나는 오리지널 캐릭터 시트를 그려줘. 평면 벡터 스타일로 외곽선의 굵기와 면의 경계를 일관되게 유지해줘.
${metrics}를 기준으로 시작해줘. 수치는 320 × 256 작업판에서 외곽선 두께를 제외한 참고값이야.
${process.map((v,j)=>(j+1)+'. '+characterArt.views[characterArt.steps[j]]+' — '+v).join('\n')}
캐릭터 팔레트　${colors.join(' · ')}　배경　${paper}
같은 자세와 비율로 완성된 전신 그림, 형태 구성선, 검은 실루엣, 기본 색면을 나란히 보여줘. 얼굴은 기본·기쁨·놀람·걱정을 같은 크기로 따로 확대해줘. ${emotion}
마지막에 작은 아이콘으로 줄여도 남아야 할 특징 두 가지와 제작 순서를 설명해줘.`
 const fix=`첨부한 ${subject} 시안을 ‘${name}’ 중심으로 검토해줘. ${metrics}와 비교하고, ${silhouette} 이 기준으로 단색 축소본에서 사라지는 특징을 짚어줘. ${emotion} 네 표정의 일관성과 색면 간 대비를 확인한 뒤 수정 전후의 위치·크기·색을 표로 제안해줘.`
 const mix=`캐릭터에 ${name} 기법을 적용해줘. ${[shape,ratio,silhouette,i<28?emotion:flat][i>>3]}`
 return {id,no,name,en,design,subject,colors,paper,group,box,aspect,eye,metrics,notes,process,analysis,prompt,fix,mix,desc:shape,site:subject,tags:[subject,characterKeywords[i],'캐릭터 마스코트 캐릭터 시트 mascot character design',...colors,paper].join(' ')}
})
atlas.items.push(...characterLibrary)
let characterGallery='finish',characterPair
const characterIntro=()=>`<div><strong>한 캐릭터가 만들어지는 과정</strong><p>직접 그린 캐릭터 32종입니다. 도판을 열어 형태와 비율을 살펴보고 네 가지 표정을 바꿔 보세요.</p></div>${button('guide','character','캐릭터 비교','두 캐릭터 비교 '+icon('arrow'))}`
const characterPicker=()=>`<select id="characterGallery" aria-label="캐릭터 도판 보기">${Object.entries(characterArt.views).map(([k,v])=>`<option value="${k}" ${k===characterGallery?'selected':''}>${v}</option>`).join('')}</select>`
function characterDetail(a,heading){
 const m=characterGallery
 show(`<div class="drawingSheet info"><div class="tag">캐릭터 디자인　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls"><span>${a.subject}</span><button data-action="chCompare">두 캐릭터 비교 ↗</button></div>
 <div class="mtStudy chStudy"><div>
 ${colorSwitch('chView',Object.entries(characterArt.views),m,'도판 선택')}
 <button id="chVisual" data-action="chZoom" aria-label="도판 확대"></button>
 <div id="chFaces">${colorSwitch('chFace',characterArt.emotions.map((v,i)=>[String(i),v]),'0','전신 표정 선택')}</div>
 <small id="chHint"></small>
 <div class="brandFiles"><button data-action="chSave">현재 도판 SVG ↓</button><button data-action="chSave" data-id="cut">투명 배경 SVG ↓</button><button data-action="chAnalysis">분석 복사</button></div>
 </div><div class="mtNotes">${Object.entries(a.notes).map(([k,v])=>`<section><h4>${characterLabels[k]}</h4><p>${v}</p>${k==='ratio'?`<small>${a.metrics}</small>`:k==='flat'?infoSwatches(a)+`<button class="chPaper" data-action="chip" data-id="${a.paper}">배경 ${a.paper} · 복사</button>`:''}</section>`).join('')}</div></div>
 <div class="chSequence"><h4>단계별 제작 과정</h4><div>${characterArt.steps.map((k,j)=>`<button data-action="chStep" data-id="${k}">${characterArt.plate(a,k)}<b>0${j+1}　${characterArt.views[k]} ↗</b><span>${a.process[j]}</span></button>`).join('')}</div></div>
 <div class="typeInfo brandInfo"><div>${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="11">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div>`,heading,'detail Y')
 characterUpdate(m,0)
}
function characterUpdate(m,emotion){
 const pic=$('#chVisual')
 pic.dataset.view=m
 pic.dataset.face=emotion
 pic.innerHTML=characterArt.plate(current,m,emotion)
 $('#chFaces').hidden=m!=='finish'
 $('#chHint').textContent=({
  finish:'표정을 선택해 전신에서 달라지는 인상을 비교하세요. 도판을 누르면 확대됩니다.',
  shape:'얇은 파란 선은 채색 전에 겹쳐 놓은 도형의 경계입니다.',
  ratio:'320 × 256 작업판에서 선 두께를 뺀 벡터 경계입니다. 빨간 선은 위에서부터 잰 기본 눈높이입니다.',
  silhouette:'얼굴과 장식을 생략한 단색 외곽입니다. 면 사이에 남은 여백을 살펴보세요.',
  emotion:'얼굴의 위치를 고정한 채 눈썹과 눈, 입의 변화를 비교하세요.',
  flat:'큰 색면을 나눈 단계입니다. 아래 색상 코드를 누르면 복사됩니다.',
  steps:'형태를 잡고 단색으로 검토한 뒤 색면을 나누고 세부를 마무리합니다.'
 })[m]
}
function characterGuide(start){
 const a=get(start)||characterPair?.[0]||characterLibrary[0],b=(!start&&characterPair?.[1])||characterLibrary[a.no%characterLibrary.length]
 const pick=(x,j)=>`<select id="chPick${j}" aria-label="캐릭터 ${j}">${characterLibrary.map(v=>`<option value="${v.id}" ${x===v?'selected':''}>${code(v.id)}　${v.name} · ${v.subject}</option>`).join('')}</select>`
 return `<h3>캐릭터 비교</h3><p>도판을 바꾸면 두 캐릭터의 같은 제작 단계를 볼 수 있습니다.</p>
 <div class="edLab mtLab chLab"><div>${pick(a,1)}${pick(b,2)}</div>
 ${colorSwitch('chMode',Object.entries(characterArt.views),characterGallery,'비교할 도판')}
 <div id="chPlates"></div>
 <div class="brandFiles"><button data-action="chCopy">비교 프롬프트 복사</button></div></div>`
}
const characterActive=()=>$('.chLab [data-action="chMode"][aria-pressed=true]').dataset.id
function characterCompare(){
 characterPair=[$('#chPick1').value,$('#chPick2').value].map(get)
 const m=characterActive()
 $('#chPlates').innerHTML=characterPair.map(a=>`<div class="mtNotes"><button data-action="detail" data-id="${a.id}">${characterArt.plate(a,m)}${a.subject} ↗</button><section><h4>${a.name}</h4>
 ${m==='steps'?a.process.map((line,i)=>`<p>${i+1}. ${line}</p>`).join(''):`<p>${a.notes[m]||a.notes.shape+' '+a.notes.emotion}</p>`}
 ${m==='ratio'?`<p>${a.metrics}</p>`:''}${m==='flat'||m==='finish'?infoSwatches(a):''}</section></div>`).join('')
}
function characterAction(key,id,b){
 const pic=$('#chVisual'),face=Number(pic?.dataset.face||0)
 if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
 if(key==='chView')characterUpdate(id,face)
 if(key==='chFace')characterUpdate('finish',Number(id))
 if(key==='chZoom'||key==='chStep'){
  const m=id||pic.dataset.view
  zoom.innerHTML=button('shrink','','확대 닫기',icon('close'),'icon')+`<figure class="edLarge chLarge">${characterArt.plate(current,m,id?0:face)}<figcaption>${current.subject} · ${characterArt.views[m]}</figcaption></figure>`
  zoom.showModal()
 }
 if(key==='chSave'){
  const cut=id==='cut',m=cut?'finish':pic.dataset.view
  const svg=characterArt.plate(current,m,face,cut)
  const file=document.createElement('a')
  file.href=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}))
  file.download=`${code(current.id)}-${current.subject}-${characterArt.views[m]}${m==='finish'?'-'+characterArt.emotions[face]:''}${cut?'-투명':''}.svg`
  document.body.append(file);file.click();file.remove()
  setTimeout(()=>URL.revokeObjectURL(file.href),15000)
 }
 if(key==='chAnalysis')copy(current.analysis)
 if(key==='chCompare')openGuide('character',current.id)
 if(key==='chMode')characterCompare()
 if(key==='chCopy')copy(`두 캐릭터의 ${characterArt.views[characterActive()]} 도판을 비교해줘. 공통점과 차이가 작은 화면에서 인지와 감정 전달에 미치는 영향을 설명하고, 동일한 역할의 새 캐릭터에 두 기법을 각각 적용한 시안을 제안해줘.\n`+characterPair.map(a=>a.analysis).join('\n\n'))
}
