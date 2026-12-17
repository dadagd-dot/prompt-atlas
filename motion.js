'use strict'
const motionLabels={move:'움직임',timing:'타이밍',transition:'화면 전환',type:'타이포그래피',color:'컬러 배색'}
const motionGroups=['움직임과 속도','화면 전환','키네틱 타이포그래피','브랜드와 정보 표현']
const motionLibrary=motionRows.map(([name,en,subject,hex,still,steps,move,timing,transition,type,color,ref],i)=>{
 const no=i+1,id='F'+no,group=motionGroups[i>>3],colors=hex.split(' ').map(v=>'#'+v)
 const cues=steps.split('/').map(s=>({f:parseInt(s,10),label:s.slice(s.indexOf(' ')+1)}))
 const notes={move,timing,transition,type,color},reference=motionRefs[+ref]
 const study=({1:1,5:0,29:13})[no],more=study===undefined?[]:[motionRefs[study]]
 const text=Object.entries(notes).map(([k,v])=>motionLabels[k]+' — '+v).join('\n')
 const sequence=cues.map(x=>x.f+'f '+x.label).join(' → ')
 const analysis=[name+' · '+en,'Prompt Atlas 오리지널 시연 · '+subject,'30 fps · 4초 · 프레임 0–119',sequence,text,colors.join(' '),'연관 참고 자료 — '+reference[0],reference[1],...more.flatMap(s=>s.slice(0,2))].join('\n')
 const mix=`‘${name}’ 기법으로 움직임을 설계해줘. ${move} ${timing}`
 const prompt=`‘${subject}’를 주제로 ${name}(${en}) 기법을 활용한 4초 모션그래픽을 제작해줘. 1920×1080, 30fps, 0~119프레임, 무음 기준이야.
참고할 장면 순서 — ${sequence}
${text}
배색 — ${colors.join(' · ')}
위 원리를 새 문구와 독창적인 도형에 적용해줘. 먼저 구간별 키프레임 표에 시간, 위치, 크기, 회전, 불투명도와 보간 방식을 적고 한글의 줄바꿈과 판독 시간도 설명해줘. 그다음 외부 파일 없이 브라우저에서 재생할 수 있는 HTML과 Canvas 코드를 작성해줘. 재생·일시정지와 프레임 탐색을 지원하고 마지막에서 처음으로 이어지는 방식을 보여줘.`
 const fix=`‘${name}’을 적용한 ${subject} 시안을 30fps 기준으로 검토해줘. ${sequence} 구간별로 목표 동작과 실제 결과의 차이를 짚어줘. ${timing} 이 박자를 기준으로 급격한 속도 변화, 글자가 가려지는 순간, 전환 경계와 반복 연결을 확인하고 수정할 프레임 번호와 값을 제안해줘.`
 return {id,no,name,en,subject,colors,cues,group,notes,reference,more,sequence,analysis,prompt,fix,mix,poster:+still,desc:move,site:'04 s',tags:[subject,reference[0],...colors,'모션그래픽 모션 그래픽 motion graphics animation 애니메이션 타이밍 키프레임 이징'].join(' ')}
})
atlas.items.push(...motionLibrary)
atlas.guide.refs.F=motionRefs.filter(Boolean).map(row=>row.slice(0,2))
let motionGallery='poster',motionPair
const motionIntro=()=>`<div><strong>4초를 프레임 단위로</strong><p>직접 제작한 모션그래픽 32편입니다. 도판을 열어 재생하고 주요 구간을 느리게 반복해 보세요.</p></div>${button('guide','motion','모션그래픽 비교','두 기법 동시 재생 '+icon('arrow'))}`
const motionPicker=()=>`<select id="motionGallery" aria-label="갤러리 표시 시점">${[['poster','대표 장면'],[0,'0초 · 0f'],[30,'1초 · 30f'],[60,'2초 · 60f'],[90,'3초 · 90f']].map(([k,v])=>`<option value="${k}" ${motionGallery===String(k)?'selected':''}>${v}</option>`).join('')}</select>`
const motionCanvas=(a,width=960)=>`<canvas width="${width}" height="${width*9/16}" data-scene="${a.id}" role="img" aria-label="${esc(a.subject+' · '+a.notes.move)}"></canvas>`
function motionPlate(a,m='poster'){
 return `<span class="mtPoster" data-frame="${m==='poster'?a.poster:m}">${motionCanvas(a,640)}<span aria-hidden="true">▶</span></span>`
}
const motionReduced=matchMedia('(prefers-reduced-motion: reduce)')
function motionStills(root){
 for(const el of root.querySelectorAll('.mtPoster canvas')){
  const a=get(el.dataset.scene),wrap=el.parentElement,f=+wrap.dataset.frame
  drawMotion(el,a,f)
  const art=wrap.closest('.art')
  if(!art)continue
  let token=0
  const stop=()=>{cancelAnimationFrame(token);token=0;drawMotion(el,a,f)}
  art.addEventListener('pointerenter',e=>{
   if(motionReduced.matches||e.pointerType==='touch'||(cat==='F'&&motionGallery!=='poster')||token)return
   const start=performance.now()
   let prev=-1
   function run(now){
    if(!el.isConnected||panel.open||now-start>4000){stop();return}
    const frame=Math.floor(Math.max(0,now-start)*.03)%120
    if(frame!==prev)drawMotion(el,a,frame)
    prev=frame;token=requestAnimationFrame(run)
   }
   token=requestAnimationFrame(run)
  })
  art.addEventListener('pointerleave',stop)
 }
}
function motionControls(){
 return `<div class="mtControls">
 <div class="mtLine"><button data-action="mtPlay" class="mtPlay" aria-label="재생">▶ 재생</button>
 <button data-action="mtStep" data-id="-1" aria-label="이전 프레임">−1f</button>
 <button data-action="mtStep" data-id="1" aria-label="다음 프레임">+1f</button>
 <output id="mtTime">0.00 s</output>
 <select aria-label="재생 속도" id="mtRate"><option value="0.25">0.25×</option><option value="0.5">0.5×</option><option value="1" selected>1×</option><option value="2">2×</option></select></div>
 <input type="range" min="0" max="119" step="1" value="0" aria-label="프레임 탐색" id="mtSeek">
 </div>`
}
function motionTimeline(a){
 return `<div class="mtTimeline" data-sequence="${a.id}"><div class="mtTicks">${a.cues.map((q,j)=>`<button data-action="mtCue" data-id="${q.f}" aria-label="${q.f}프레임 ${q.label}" style="flex:${(a.cues[j+1]?.f??120)-q.f}" title="${q.label}"></button>`).join('')}</div>
 <div class="mtCues">${a.cues.map(q=>`<button data-action="mtCue" data-id="${q.f}"><b>${q.f}f</b> ${q.label}</button>`).join('')}</div></div>`
}
let motionPlayer
function setupMotion(list,auto=true,initial=0){
 motionPlayer?.stop()
 const slider=$('#mtSeek'),rate=$('#mtRate'),play=$('.mtPlay'),timer=$('#mtTime'),repeat=$('#mtRepeat')
 const canvases=Array.from(panel.querySelectorAll('.mtScreen canvas')),tracks=Array.from(panel.querySelectorAll('.mtTimeline'))
 let pos=initial,frame=-1,tick,playing=false,last=0,section=false
 const segment=(a,f)=>a.cues.filter(cue=>cue.f<=f).length-1
 function draw(){
  const next=Math.floor(pos)
  if(next===frame)return
  frame=next
  list.forEach((a,i)=>{
   drawMotion(canvases[i],a,frame)
   const n=segment(a,frame)
   tracks[i].querySelectorAll('.mtTicks,.mtCues').forEach(row=>Array.from(row.children).forEach((b,j)=>b.setAttribute('aria-pressed',n===j)))
  })
  slider.value=frame
  slider.setAttribute('aria-valuetext',frame+'프레임')
  timer.textContent=(frame/30).toFixed(2)+'s · '+String(frame).padStart(3,'0')+'f'
 }
 function run(now){
  if(!playing||!slider.isConnected||!panel.open||document.hidden){stop();return}
  const a=list[0],n=segment(a,Math.floor(pos))
  const start=section?a.cues[n].f:0,end=section?(a.cues[n+1]?.f??120):120
  pos=start+((pos-start+Math.max(0,now-last)*.03*Number(rate.value))%(end-start))
  last=now;draw();tick=requestAnimationFrame(run)
 }
 function stop(){
  cancelAnimationFrame(tick);playing=false;play.textContent='▶ 재생';play.setAttribute('aria-label','재생')
 }
 function start(){
  if(playing)return
  playing=true;last=performance.now();play.textContent='Ⅱ 일시정지';play.setAttribute('aria-label','일시정지');tick=requestAnimationFrame(run)
 }
 function seek(f){stop();pos=(f+120)%120;draw()}
 slider.oninput=()=>seek(+slider.value)
 motionPlayer={stop,toggle:()=>playing?stop():start(),step:n=>seek(frame+n),seek,
  repeat:()=>{section=!section;repeat.setAttribute('aria-pressed',section);if(section)start()},
  save:()=>{
   const img=document.createElement('canvas');img.width=1920;img.height=1080
   drawMotion(img,list[0],frame);stop()
   const link=document.createElement('a');link.href=img.toDataURL();link.download=code(list[0].id)+'-'+frame+'f.png';link.click()
  }}
 draw()
 if(auto&&!motionReduced.matches)start()
}
function motionDetail(a,heading){
 const m=cat==='F'&&!onlySaved?motionGallery:'poster'
 show(`<div class="drawingSheet info"><div class="tag">모션그래픽　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls"><span>${a.subject}</span><button data-action="mtCompare">두 기법 동시 재생 ↗</button></div>
 <div class="mtStudy"><div>
 <button class="mtScreen" data-action="mtPlay" aria-label="재생 또는 일시정지">${motionCanvas(a,1280)}</button>
 ${motionControls()}${motionTimeline(a)}
 <div class="mtOptions"><button id="mtRepeat" data-action="mtRepeat" aria-pressed="false">구간 반복</button><button data-action="mtStill">현재 장면 PNG ↓</button><a href="assets/motion/${code(a.id)}.mp4" ${location.protocol==='file:'?'target="_blank" rel="noopener"':'download="'+code(a.id)+'-'+a.name+'.mp4"'}>${location.protocol==='file:'?'MP4 열기 ↗':'MP4 저장 ↓'}</a></div>
 <small>4초 · 30fps · 무음　/　시점을 누르면 해당 프레임에서 멈춥니다.</small>
 </div><div class="mtNotes">${Object.entries(a.notes).map(([k,v])=>`<section><h4>${motionLabels[k]}</h4><p>${v}</p></section>`).join('')}${infoSwatches(a)}</div></div>
 <div class="mtSource"><h4>함께 볼 자료　${links([a.reference,...a.more])}</h4><p>${a.reference[2]} 위 시연과 프레임 수치는 Prompt Atlas에서 만든 예시입니다.</p></div>
 <div class="typeInfo brandInfo"><div><h4>주요 프레임</h4><p>${a.sequence}</p><div class="brandFiles"><button data-action="mtAnalysis">분석과 출처 복사</button><button data-action="mtCompare">다른 기법과 비교 ↗</button></div>
 ${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="10">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div>`,heading,'detail F')
 setupMotion([a],m==='poster',m==='poster'?(motionReduced.matches?a.poster:0):+m)
}
function motionGuide(start){
 const a=get(start)||motionPair?.[0]||motionLibrary[0],b=(!start&&motionPair?.[1])||motionLibrary[a.no%32]
 const pick=(x,j)=>`<select id="mtPick${j}" aria-label="모션그래픽 ${j}">${motionLibrary.map(v=>`<option value="${v.id}" ${x===v?'selected':''}>${code(v.id)}　${v.name}</option>`).join('')}</select>`
 return `<h3>모션그래픽 비교</h3><p>두 장면이 같은 시간에 재생됩니다. 재생 막대를 움직여 같은 프레임에서 동작과 전환을 비교하세요.</p>
 <div class="edLab mtLab"><div>${pick(a,1)}${pick(b,2)}</div>
 <div id="mtScreens"></div>${motionControls()}<div id="mtTracks"></div>
 ${colorSwitch('mtMode',Object.entries(motionLabels),'timing','비교 기준')}
 <div id="mtNotes"></div><div class="brandFiles"><button data-action="mtCopy">비교 프롬프트 복사</button></div></div>`
}
function motionCompare(){
 motionPair=[$('#mtPick1').value,$('#mtPick2').value].map(get)
 $('#mtScreens').innerHTML=motionPair.map(a=>`<div><button class="mtScreen" data-action="mtPlay" aria-label="${a.name} 재생 또는 정지">${motionCanvas(a)}</button><button data-action="detail" data-id="${a.id}">${a.name} ↗</button></div>`).join('')
 $('#mtTracks').innerHTML=motionPair.map(motionTimeline).join('')
 motionCompareNotes(panel.querySelector('.mtLab .colorSwitch [aria-pressed=true]').dataset.id)
 setupMotion(motionPair)
}
function motionCompareNotes(m){
 $('#mtNotes').innerHTML=motionPair.map(a=>`<section><h4>${a.name}</h4><p>${a.notes[m]}</p>${m==='color'?infoSwatches(a):''}</section>`).join('')
}
function motionAction(key,id,b){
 if(key==='mtPlay')motionPlayer.toggle()
 if(key==='mtStep')motionPlayer.step(+id)
 if(key==='mtCue')motionPlayer.seek(+id)
 if(key==='mtRepeat')motionPlayer.repeat()
 if(key==='mtStill')motionPlayer.save()
 if(key==='mtAnalysis')copy(current.analysis)
 if(key==='mtCompare')openGuide('motion',current.id)
 if(key==='mtMode'){
  b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
  motionCompareNotes(id)
 }
 if(key==='mtCopy')copy('두 기법의 '+motionLabels[panel.querySelector('.mtLab .colorSwitch [aria-pressed=true]').dataset.id]+' 차이를 비교해줘. 같은 문구로 두 가지 4초 모션 시안을 작성하고 30fps 기준 주요 프레임을 표시해줘.\n'+motionPair.map(a=>a.analysis).join('\n\n'))
}
