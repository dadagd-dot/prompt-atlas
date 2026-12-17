'use strict'
const stickerGroups=['인사와 대답','표정과 감정','동작과 리듬','기호와 소품']
const stickerViews={finish:'완성',face:'표정',pose:'동작',plain:'문구 없이',shape:'형태',silhouette:'실루엣'}
const stickerLabels={shape:'캐릭터 형태',face:'표정',pose:'동작',feeling:'감정 표현',color:'컬러 배색',process:'제작 과정'}
const stickerLibrary=stickerRows.map(([name,en,hero,phrase,mood,move,fx,color,face,pose,feeling,process],i)=>{
 const no=i+1,id='O'+no,group=stickerGroups[i>>3],base=characterArt.designs[hero-1]
 const [who,shape]=stickerArt.rigs[hero],inks=base.hex.split(' ').map(c=>'#'+c),paper=inks.pop()
 const subject=who+' · '+phrase
 const a={id,no,name,en,subject,group,hero:+hero,who,inks,paper,phrase,mood,move,fx}
 const svg=stickerArt.plate(a,8,'finish',true)
 const colors=[...new Set(svg.match(/#[0-9A-F]{6}/g))].filter(c=>c!=='#FFFFFF')
 const notes={shape,face,pose,feeling,color,process}
 const steps=[shape,face,pose,process]
 const analysis=[name+' · '+en,subject+' / 2초 · 10fps',...Object.entries(notes).map(([k,v])=>stickerLabels[k]+' — '+v),'주요 색　'+colors.join(' · ')].join('\n')
 const prompt=`메신저 대화에 쓸 ‘${phrase}’ 이모티콘을 ${name}(${en}) 기법으로 디자인해줘. 캐릭터 이름은 ${who}. ${feeling}
${shape} ${face}
${pose}
${color} 주요 색은 ${colors.join(' · ')}.
480 × 480 투명 배경, 10fps, 2초 반복으로 만들어줘. 0프레임에서 시작해 8프레임의 대표 포즈가 한 장으로도 읽히게 하고 19프레임에서 처음으로 자연스럽게 이어줘. ${process}
제작 순서와 주요 포즈의 타이밍을 설명하고, 한글 문구를 정확히 쓴 완성본과 문구 없는 버전을 함께 보여줘. 작은 화면에서 눈과 손의 경계가 뭉개지지 않도록 해줘.`
 const fix=`‘${phrase}’ 시안을 작은 대화창에서 검토해줘. ${feeling} 글자를 가린 48px 이미지에서도 감정이 읽히는지 보고, ${name}의 핵심인 표정과 동작을 가장 잘 보여줄 수정안을 제안해줘. ${process} 0~19프레임 중 바꿀 시점과 손·눈·효과의 위치를 구체적으로 적어줘.`
 const mix=`${name}으로 ‘${phrase}’의 감정을 표현해줘. ${face} ${pose}`
 return {...a,colors,notes,steps,analysis,prompt,fix,mix,site:subject,desc:feeling,tags:[base.title,subject,'이모티콘 이모지 스티커 움직이는 메신저 대화 emoji sticker emoticon',...colors].join(' ')}
})
atlas.items.push(...stickerLibrary)
let stickerGallery='finish',stickerPair,stickerPlayer
const stickerIntro=()=>`<div><strong>한마디를 전하는 2초</strong><p>캐릭터 8종으로 만든 이모티콘 32편입니다. 도판을 열고 문구를 가려 표정과 몸짓만으로 감정이 전해지는지 확인해 보세요.</p></div>${button('guide','emoticon','이모티콘 비교','두 동작 비교 '+icon('arrow'))}`
const stickerPicker=()=>`<select id="stickerGallery" aria-label="이모티콘 도판 보기">${Object.entries(stickerViews).map(([k,v])=>`<option value="${k}" ${k===stickerGallery?'selected':''}>${v}</option>`).join('')}</select>`
const stickerFile=a=>'assets/stickers/'+code(a.id)+'.webp'
const stickerControls=()=>`<div class="stControls">
 <input id="stSeek" type="range" min="0" max="19" value="8" aria-label="이모티콘 프레임">
 <div><button data-action="stPlay" id="stPlay">▶ 재생</button>
 <button data-action="stStep" data-id="-1" aria-label="이전 프레임">−1f</button><button data-action="stStep" data-id="1" aria-label="다음 프레임">+1f</button>
 <select id="stRate" aria-label="재생 속도"><option value=".5">0.5×</option><option value="1" selected>1×</option></select>
 <output id="stTime" aria-live="off"></output></div></div>`
function setupSticker(list,view,initial=8){
 stickerPlayer?.stop()
 const range=$('#stSeek'),time=$('#stTime'),play=$('#stPlay'),rate=$('#stRate')
 const screens=[...panel.querySelectorAll('.stScreen')]
 let frame=initial,timer
 function draw(){
  range.value=frame;range.setAttribute('aria-valuetext',frame+'프레임')
  time.textContent=`${(frame/10).toFixed(1)}s · ${String(frame).padStart(2,'0')}f`
  screens.forEach((screen,i)=>screen.innerHTML=stickerArt.plate(list[i],frame,view))
  panel.querySelectorAll('[data-action=stJump]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.id)===frame))
 }
 function stop(){
  clearTimeout(timer);timer=null;play.textContent='▶ 재생'
 }
 function tick(){
  if(!range.isConnected||!panel.open||document.hidden){stop();return}
  frame=(frame+1)%20;draw();timer=setTimeout(tick,100/Number(rate.value))
 }
 function seek(f){stop();frame=(20+f)%20;draw()}
 stickerPlayer={stop,seek,get frame(){return frame},get view(){return view},setView(m){view=m;draw()},
  toggle(){if(timer){stop();return}play.textContent='Ⅱ 정지';tick()}}
 draw()
}
function stickerDetail(a,heading){
 const stages=[['shape','형태 잡기'],['face','표정 정하기'],['pose','동작 설계'],['finish','마무리']]
 const thumb=stickerArt.plate(a,8,'finish',true)
 show(`<div class="drawingSheet info"><div class="tag">이모티콘 디자인　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls"><span>${a.subject}　·　2초 / 10 fps</span><button data-action="stCompare">두 동작 비교 ↗</button></div>
 <div class="mtStudy stStudy"><div>${colorSwitch('stView',Object.entries(stickerViews),stickerGallery,'이모티콘 보기')}
 <button class="stScreen" data-action="stZoom" aria-label="현재 프레임 확대"></button>
 ${stickerControls()}
 <div class="stFrames">${[0,4,8,12,16].map(f=>`<button data-action="stJump" data-id="${f}" aria-label="${f} 프레임으로 이동">${stickerArt.plate(a,f)}${f}f</button>`).join('')}</div>
 <div class="brandFiles"><a href="${stickerFile(a)}" download>움직이는 WebP ↓</a><button data-action="stSave" data-id="png">현재 PNG ↓</button><button data-action="stSave" data-id="svg">현재 SVG ↓</button><button data-action="stAnalysis">분석 복사</button></div>
 <small>WebP는 문구가 있는 2초 완성본입니다. PNG와 SVG는 선택한 도판의 현재 프레임을 투명 배경으로 저장합니다.</small>
 </div><div class="mtNotes">${Object.entries(a.notes).map(([k,v])=>`<section><h4>${stickerLabels[k]}</h4><p>${v}</p>${k==='color'?infoSwatches(a):''}</section>`).join('')}
 <div class="stProof"><span>${thumb}</span><span>${thumb}</span><small>48px 크기<br>대표 포즈 · 8f</small></div>
 <details class="stSource"><summary>${characterArt.designs[a.hero-1].title} 원형 보기</summary>${characterArt.plate(get('Y'+a.hero))}</details></div></div>
 <div class="chSequence"><h4>단계별 제작 과정</h4><div>${stages.map(([k,label],i)=>`<button data-action="stInspect" data-id="${k}">${stickerArt.plate(a,8,k)}<b>0${i+1}　${label} ↗</b><span>${a.steps[i]}</span></button>`).join('')}</div></div>
 <div class="typeInfo brandInfo"><div>${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="10">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div>`,heading,'detail O')
 setupSticker([a],stickerGallery)
}
function stickerGuide(start){
 const a=get(start)||stickerPair?.[0]||stickerLibrary[0],b=(!start&&stickerPair?.[1])||stickerLibrary[a.no%stickerLibrary.length]
 const pick=(x,i)=>`<select id="stPick${i}" aria-label="이모티콘 ${i}">${stickerLibrary.map(v=>`<option value="${v.id}" ${v===x?'selected':''}>${code(v.id)}　${v.phrase} · ${v.name}</option>`).join('')}</select>`
 return `<h3>이모티콘 비교</h3><p>두 동작을 같은 프레임에서 재생합니다. ‘문구 없이’로 바꿔 몸짓만으로 의미가 구별되는지 확인하세요.</p>
 <div class="edLab mtLab stLab"><div>${pick(a,1)}${pick(b,2)}</div>${colorSwitch('stView',Object.entries(stickerViews),stickerGallery,'두 도판 보기')}
 <div id="stPair"></div>${stickerControls()}${colorSwitch('stMode',Object.entries(stickerLabels),'pose','분석 항목')}<div id="stNotes"></div>
 <div class="brandFiles"><button data-action="stCopy">비교 프롬프트 복사</button></div></div>`
}
const stickerActive=k=>$('.stLab [data-action="'+k+'"][aria-pressed=true]').dataset.id
function stickerCompare(){
 stickerPair=[$('#stPick1').value,$('#stPick2').value].map(get)
 $('#stPair').innerHTML=stickerPair.map(a=>`<button data-action="detail" data-id="${a.id}"><span class="stScreen"></span>${a.name} ↗</button>`).join('')
 setupSticker(stickerPair,stickerActive('stView'),+$('#stSeek').value)
 stickerNotes()
}
function stickerNotes(){
 const m=stickerActive('stMode')
 $('#stNotes').innerHTML=stickerPair.map(a=>`<div class="mtNotes"><section><h4>${a.subject}</h4><p>${a.notes[m]}</p>${m==='color'?infoSwatches(a):''}</section></div>`).join('')
}
async function stickerSave(a,format){
 stickerPlayer.stop()
 const {view,frame}=stickerPlayer,svg=stickerArt.plate(a,frame,view,true)
 let blob=new Blob([svg],{type:'image/svg+xml;charset=utf-8'})
 if(format==='png'){
  const img=new Image()
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
  await img.decode()
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=480
  canvas.getContext('2d').drawImage(img,0,0,480,480)
  blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
 }
 const file=document.createElement('a')
 file.href=URL.createObjectURL(blob);file.download=`${code(a.id)}-${stickerViews[view]}-${frame}f.${format}`
 document.body.append(file);file.click();file.remove()
 setTimeout(()=>URL.revokeObjectURL(file.href),15000)
}
function stickerAction(key,id,b){
 if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
 if(key==='stView')stickerPlayer.setView(id)
 if(key==='stPlay')stickerPlayer.toggle()
 if(key==='stStep')stickerPlayer.seek(stickerPlayer.frame+Number(id))
 if(key==='stJump')stickerPlayer.seek(+id)
 if(key==='stCompare')openGuide('emoticon',current.id)
 if(key==='stMode')stickerNotes()
 if(key==='stAnalysis')copy(current.analysis)
 if(key==='stSave')stickerSave(current,id).catch(()=>notify('저장에 실패했습니다. 다른 파일 형식을 선택해 주세요.'))
 if(key==='stZoom'||key==='stInspect'){
  stickerPlayer.stop()
  const m=id||stickerPlayer.view,f=id?8:stickerPlayer.frame
  zoom.innerHTML=button('shrink','','확대 닫기',icon('close'),'icon')+`<figure class="edLarge chLarge">${stickerArt.plate(current,f,m)}<figcaption>${current.subject} · ${stickerViews[m]} · ${f}f</figcaption></figure>`
  zoom.showModal()
 }
 if(key==='stCopy')copy(`두 이모티콘의 ${stickerLabels[stickerActive('stMode')]} 차이를 비교해줘. ${stickerViews[stickerPlayer.view]} 보기의 ${stickerPlayer.frame}프레임을 중심으로 각 감정이 읽히는 단서를 설명하고, 대화에 맞춰 강도를 조절하는 수정안을 제안해줘.\n`+stickerPair.map(a=>a.analysis).join('\n\n'))
}
