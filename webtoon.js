'use strict'
const toonGroups=['컷 연결과 호흡','시점과 화면 연출','대사와 감정','배경과 색채']
const toonLabels={person:'캐릭터 표현',cut:'컷 구성',direct:'화면 연출',bg:'배경',bubble:'말풍선',mood:'감정 표현',color:'컬러 배색',finish:'제작 과정'}
const toonSets={
 bay:'등대의 세로축과 수평선을 기준으로 인물의 위치를 읽힌다.',
 roof:'낮은 난간과 늘어진 전깃줄 사이에 얼굴이 놓일 공간을 만든다.',
 rail:'양쪽 레일을 한 점으로 좁히고 빨간 신호등을 전경에 세운다.',
 room:'분류함을 반복한 벽과 왼쪽 창의 빛으로 편지의 실내 동선을 잡는다.',
 train:'창틀로 바다를 잘라 열차 안과 밖의 깊이를 나눈다.',
 alley:'양쪽 벽면을 안으로 좁히고 바닥에 길의 방향을 남긴다.',
 field:'앞쪽 풀잎과 뒤쪽 언덕의 크기를 달리해 들판에 깊이를 준다.',
 sky:'구름을 양옆으로 벌리고 종이가 지나갈 길을 비운다.',
 dock:'난간의 반복선 너머로 등대와 바다를 보이게 한다.',
 void:'공간 묘사를 멈추고 눈과 표정만 남긴다.'
}
const toonPeoples={
 a:'하루의 짧은 머리와 나란한 머리핀을 유지한다.',b:'윤의 뻗친 앞머리와 셔츠 깃을 인식 단서로 남긴다.',
 c:'소금의 삼각 귀와 둥근 눈으로 반응을 짧게 전달한다.',h:'뒤돌아선 하루의 머리핀과 빨간 목도리로 시선을 대신한다.',
 i:'하루의 눈꺼풀과 동공을 화면 끝까지 확대한다.',v:'멀리 선 하루는 목도리와 어깨선만으로 알아보게 한다.',
 w:'나란히 선 하루와 윤은 머리 높이와 옷 색으로 구분한다.',g:'하루와 윤을 서로 마주 보게 놓는다.'
}
const toonLibrary=toonRows.map(([name,en,subject,look,key,gap,...data],index)=>{
 const no=index+1,id='X'+no,group=toonGroups[index>>3],gaps=gap.split(' ').map(Number)
 const {scenery,frames,acting,looks,types,effects}=toonArt
 const cuts=data.slice(0,3).map(s=>toonArt.token(s,look))
 const [cut,direct,mood,finish,bubble,color]=data.slice(3)
 const palettes=cuts.map(c=>looks[c.look].split(' ').map(h=>'#'+h))
 const colors=[...new Set(palettes.flat())]
 const script=cuts.map(c=>[scenery[c.bg],frames[c.id],c.big?'클로즈업':'',toonPeoples[c.id]?acting[c.mood]:'',c.fx==='still'?'':effects[c.fx],types[c.bubble]+(c.words?' ‘'+c.words.replaceAll('/',' ')+'’':'')].filter(Boolean).join(' · '))
 const cast=[...new Set(cuts.map(c=>c.id).filter(id=>toonPeoples[id]))]
 const faces=cuts.flatMap((c,j)=>'abc'.includes(c.id)?[`${j+1}컷 ${frames[c.id]}의 ${acting[c.mood]}`]:[])
 const person=cast.slice(0,2).map(k=>toonPeoples[k]).join(' ')+(faces.length?' '+faces.join(' → '):'')
 const sets=[...new Set(cuts.map(c=>c.bg))]
 const bg=sets.map(k=>scenery[k]).join(' → ')+'　'+toonSets[sets.includes('void')?'void':sets[0]]
 const notes={person,cut,direct,bg,bubble,mood,color,finish}
 const layout=`폭 400px 기준 · 컷 높이 ${cuts.map(c=>c.h).join(' / ')} · 컷 사이 여백 ${gaps.join(' / ')}`
 const seq=script.map((s,i)=>`${i+1}컷　${s}`).join('\n')
 const paletteText=palettes.map((set,i)=>`${i+1}컷　${set.join(' ')}`).join('\n')
 const analysis=[name+' · '+en,'항구 우편국 03 / '+subject,layout,seq,...Object.entries(notes).map(([k,v])=>toonLabels[k]+' — '+v),paletteText].join('\n')
 const prompt=`‘${subject}’라는 제목으로 ${name}(${en}) 기법이 드러나는 한국어 세로 스크롤 웹툰 3컷을 그려줘. 바닷가 마을의 우편국을 배경으로 선명한 펜선과 단순한 셀 채색을 사용해줘.
${person}
${layout}. 출력 폭은 800px로 두고 위의 높이와 여백을 2배로 적용해줘.
${seq}
${cut} ${direct} ${bg}
${bubble} ${mood} 대사와 효과음은 지정한 한글 그대로 쓰고, 무언 컷에는 텍스트를 넣지 마.
${color}
${paletteText}
콘티, 선화, 배경, 채색, 말풍선 순서로 작업해줘. ${finish} 완성된 세로 원고와 대사 없는 버전을 함께 보여줘.`
 const fix=`웹툰 ‘${subject}’을 모바일에서 읽는다고 가정하고 ${name}의 효과를 검토해줘. ${mood} ${layout}. ${seq}\n시선이 멈추는 지점과 말풍선 순서, 캐릭터의 연속성, 배경과 얼굴의 명도 차를 확인해줘. ${finish} 컷별 수정안과 권장 높이·여백을 표로 정리해줘.`
 const mix=`웹툰에 ${name} 기법을 적용해줘. ${cut} ${direct} ${mood}`
 return {id,no,name,en,subject,key:+key,cuts,group,gaps,script,layout,notes,palettes,colors,analysis,prompt,fix,mix,desc:cut,site:subject,tags:[subject,'웹툰 만화 웹코믹 콘티 세로 스크롤 webtoon comics 항구 우편국 03',...colors].join(' ')}
})
atlas.items.push(...toonLibrary)
let toonGallery='art',toonPair
const toonIntro=()=>`<div><strong>항구 우편국 03</strong><p>하루, 윤, 고양이 소금의 이야기를 담은 3컷 웹툰 32편입니다. 도판을 열어 컷 사이 여백을 바꾸며 읽어 보세요.</p></div>${button('guide','webtoon','웹툰 비교','두 작품 비교 '+icon('arrow'))}`
const toonPicker=()=>`<select id="toonGallery" aria-label="웹툰 대표 컷 보기">${Object.entries(toonArt.modes).map(([k,v])=>`<option value="${k}" ${k===toonGallery?'selected':''}>${v}</option>`).join('')}</select>`
const toonMode=k=>panel.querySelector(`[data-action="${k}"][aria-pressed=true]`).dataset.id
const toonGaps=()=>Array.from(panel.querySelectorAll('[data-gap]'),el=>+el.value)
function toonColors(a){
 return a.palettes.map((colors,i)=>`<div class="wtPalette"><b>${i+1}컷</b>${infoSwatches({colors})}</div>`).join('')
}
function toonSpacing(){
 const gaps=toonGaps()
 const editor=$('#prompt')
 // Preserve any text the reader has edited around the layout spec.
 const prev=editor.dataset.layout||current.layout
 const next=current.layout.replace(current.gaps.join(' / '),gaps.join(' / '))
 if(prev!==next&&editor.value.includes(prev))editor.value=editor.value.replace(prev,next)
 editor.dataset.layout=next
 gaps.forEach((v,i)=>{
  $('#wtGap'+i).textContent=v+' px'
  $('#wtPanel'+i).style.marginBottom=(v/4)+'%'
 })
 $('#wtLength').textContent=`800 × ${2*(current.cuts.reduce((sum,c)=>sum+c.h,0)+gaps[0]+gaps[1])} px`
}
function toonRead(a){
 const mode=toonMode('wtView')
 $('#wtRead').innerHTML=a.cuts.map((c,i)=>`<button id="wtPanel${i}" data-action="wtZoom" data-id="${i}" aria-label="${i+1}컷 확대 · ${a.script[i]}">${toonArt.plate(a,i,mode)}</button>`).join('')
 toonSpacing()
}
function toonDetail(a,heading){
 const stages=[['board','구도와 대사 위치',a.notes.cut],['ink','선화',a.notes.person],['clean','배경과 채색',a.notes.color],['art','레터링과 검수',a.notes.finish]]
 show(`<div class="drawingSheet info"><div class="tag">웹툰 디자인　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls"><span>항구 우편국 03　·　${a.subject}</span><button data-action="wtCompare">두 작품 비교 ↗</button></div>
 <div class="wtTools">${colorSwitch('wtView',Object.entries(toonArt.modes),toonGallery,'웹툰 도판 보기')}
 <div class="wtSliders">${a.gaps.map((v,i)=>`<label>${i+1}–${i+2}컷<input type="range" data-gap="${i}" aria-label="${i+1}컷과 ${i+2}컷 사이 간격" min="0" max="260" value="${v}"><output id="wtGap${i}"></output></label>`).join('')}<button data-action="wtReset">원래 간격</button></div></div>
 <div class="wtStudy"><div><div id="wtRead"></div>
 <div class="brandFiles"><button data-action="wtSave" data-id="png">세로 PNG ↓</button><button data-action="wtSave" data-id="svg">세로 SVG ↓</button><button data-action="wtAnalysis">분석 복사</button></div>
 <small>폭 400px 기준 여백을 제작 프롬프트에 반영합니다. 현재 도판의 저장 크기 <span id="wtLength"></span></small></div>
 <div class="mtNotes"><section><h4>컷별 콘티</h4>${a.script.map((s,i)=>`<button class="wtScene" data-action="wtZoom" data-id="${i}"><b>0${i+1}</b><span>${s} ↗</span></button>`).join('')}</section>
 ${Object.entries(a.notes).map(([k,v])=>`<section><h4>${toonLabels[k]}</h4><p>${v}</p>${k==='cut'?`<small>${a.layout} · 원본 기준</small>`:k==='color'?toonColors(a):''}</section>`).join('')}</div></div>
 <div class="chSequence"><h4>대표 컷 제작 과정　/　${a.key+1}컷</h4><div>${stages.map(([k,label,v],j)=>`<button data-action="wtZoom" data-mode="${k}" data-id="${a.key}">${toonArt.plate(a,a.key,k)}<b>0${j+1}　${label} ↗</b><span>${v}</span></button>`).join('')}</div></div>
 <div class="typeInfo brandInfo"><div>${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="12">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div>`,heading,'detail X')
 toonRead(a)
}
function toonGuide(start){
 const a=get(start)||toonPair?.[0]||toonLibrary[0],b=(!start&&toonPair?.[1])||toonLibrary[a.no%toonLibrary.length]
 const pick=(x,i)=>`<select id="wtPick${i}" aria-label="웹툰 ${i}">${toonLibrary.map(v=>`<option value="${v.id}" ${x===v?'selected':''}>${code(v.id)}　${v.name} · ${v.subject}</option>`).join('')}</select>`
 return `<h3>웹툰 비교</h3><p>같은 폭에서 두 원고의 길이와 컷 사이 간격을 비교해 보세요. 그림을 누르면 전체 분석이 열립니다.</p>
 <div class="edLab mtLab wtLab"><div>${pick(a,1)}${pick(b,2)}</div>${colorSwitch('wtPair',Object.entries(toonArt.modes),toonGallery,'웹툰 보기')}
 ${colorSwitch('wtMode',Object.entries(toonLabels),'cut','분석 기준')}<div id="wtPair"></div>
 <div class="brandFiles"><button data-action="wtCopy">비교 프롬프트 복사</button></div></div>`
}
function toonCompare(){
 toonPair=[$('#wtPick1').value,$('#wtPick2').value].map(get)
 const mode=toonMode('wtPair'),key=toonMode('wtMode')
 $('#wtPair').innerHTML=toonPair.map(a=>`<div class="mtNotes"><section><h4>${a.subject} ↗</h4><p>${a.notes[key]}</p>${key==='color'?toonColors(a):''}</section><button data-action="detail" data-id="${a.id}">${toonArt.strip(a,mode)}</button></div>`).join('')
}
async function toonSave(a,format){
 const mode=toonMode('wtView')
 const svg=toonArt.strip(a,mode,toonGaps())
 let blob=new Blob([svg],{type:'image/svg+xml;charset=utf-8'})
 if(format==='png'){
  const img=new Image()
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
  await img.decode()
  const canvas=document.createElement('canvas')
  canvas.width=img.naturalWidth;canvas.height=img.naturalHeight
  canvas.getContext('2d').drawImage(img,0,0)
  blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
 }
 const file=document.createElement('a')
 file.href=URL.createObjectURL(blob);file.download=`${code(a.id)}-${a.subject}-${toonArt.modes[mode]}.${format}`
 document.body.append(file);file.click();file.remove()
 setTimeout(()=>URL.revokeObjectURL(file.href),15000)
}
function toonAction(key,id,b){
 if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
 if(key==='wtView')toonRead(current)
 if(key==='wtReset'){
  panel.querySelectorAll('[data-gap]').forEach((el,i)=>el.value=current.gaps[i])
  toonSpacing()
 }
 if(key==='wtCompare')openGuide('webtoon',current.id)
 if(key==='wtMode'||key==='wtPair')toonCompare()
 if(key==='wtAnalysis')copy(current.analysis+'\n현재 조정한 여백　'+toonGaps().join(' / '))
 if(key==='wtSave')toonSave(current,id).catch(()=>notify('저장에 실패했습니다. 다른 파일 형식을 선택해 주세요.'))
 if(key==='wtZoom'){
  const mode=b.dataset.mode||toonMode('wtView')
  zoom.innerHTML=button('shrink','','확대 닫기',icon('close'),'icon')+`<figure class="edLarge wtLarge" style="--ratio:${400/current.cuts[id].h}">${toonArt.plate(current,+id,mode)}<figcaption>${current.subject} · ${+id+1}컷 · ${toonArt.modes[mode]}</figcaption></figure>`
  zoom.showModal()
 }
 if(key==='wtCopy')copy(`두 웹툰의 ${toonLabels[toonMode('wtMode')]} 차이를 분석해줘. ${toonArt.modes[toonMode('wtPair')]} 도판에서 확인할 단서를 컷별로 짚고, 한 장면에 두 기법을 각각 적용한 3컷 콘티를 제안해줘.\n`+toonPair.map(a=>a.analysis).join('\n\n'))
}
