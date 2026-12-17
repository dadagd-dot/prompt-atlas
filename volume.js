'use strict'
const volumeLabels={model:'모델링',surface:'재질',texture:'텍스처',light:'조명',camera:'카메라 구도',render:'렌더링'}
const volumeGroups=['형태와 모델링','재질과 텍스처','조명 설계','카메라와 구도']
const volumeViews={original:'완성 렌더',clay:'클레이',key:'주광 L1'}
const volumeRefs=[
 ['모디파이어','https://docs.blender.org/manual/en/latest/modeling/modifiers/introduction.html'],
 ['Principled BSDF','https://docs.blender.org/manual/en/latest/render/shader_nodes/shader/principled.html'],
 ['카메라','https://docs.blender.org/manual/en/latest/render/cameras.html']
]
const volumeSettings=r=>[r.ortho?'직교 스케일 '+r.ortho:r.lens+' mm',r.roll&&r.roll+'° 회전',r.aperture&&`f/${r.aperture} · 초점면까지 ${r.distance} m`].filter(Boolean).join(' · ')
const volumeLights=r=>r.lights.map(([pos,power,width,color,height,target],i)=>
 `L${i+1}　${power} W · ${height?width+' × '+height:'Ø '+width} m · #${color}　(${pos.join(', ')}) → (${target.join(', ')})`)
const volumeLibrary=volumeRows.map(([name,en,subject,model,surface,texture,light,camera,render,hex,rig],i)=>{
 const no=i+1,id='Z'+no,group=volumeGroups[i>>3],colors=hex.split(' ').map(c=>'#'+c)
 const notes={model,surface,texture,light,camera,render}
 const text=Object.entries(notes).map(([k,v])=>volumeLabels[k]+' — '+v).join('\n')
 const site=rig.ortho?'직교':rig.lens+' mm'
 const spec=`Blender 5.3 · Cycles · 1080 × 864 · 최대 ${rig.samples} 샘플 · 노이즈 제거 · AgX Medium High Contrast`
 const setup=[spec,'위치 → 목표점 (X, Y, Z) · 단위 m',`카메라　${volumeSettings(rig)}　(${rig.eye.join(', ')}) → (${rig.target.join(', ')})`,...volumeLights(rig)].join('\n')
 const analysis=[name+' · '+en,'Prompt Atlas 오리지널 3D 스터디 · '+subject,text,'참고 배색　'+colors.join(' '),setup].join('\n')
 const prompt=`‘${subject}’ 장면을 ${name}(${en}) 기법으로 만들어줘. 다음은 장면 설계와 참고 설정이야.
${text}
참고 배색　${colors.join(' · ')}
${setup}
먼저 형태와 빛을 읽는 순서를 짧게 설명해줘. 이어서 Blender에서 새 파일을 열고 실행할 수 있는 Python 스크립트를 작성해줘. 외부 에셋 없이 메시, 재질 노드, 광원, 카메라를 만들고 각 요소를 편집할 수 있게 이름을 붙여줘. 같은 구도에서 완성본, 회색 무광 재질로 통일한 클레이, 면광원 L1만 남긴 버전을 각각 렌더하고 설정을 원상 복구해줘. L1 버전에는 환경광과 자체 발광을 유지해줘.`
 const fix=`${subject} 시안을 ${name}의 관점에서 검토해줘. ${render} 완성본과 클레이, L1 렌더를 대조해 형태와 재질, 조명의 영향을 구분해줘. ${volumeSettings(rig)} 구도를 기준으로 가장 효과적인 수정 세 가지와 Blender에서 한 번에 한 변수만 바꿔 검증할 수 있는 값을 알려줘.`
 const mix=`3D 장면에 ${name} 기법을 적용해줘. ${[model,texture,light,camera][i>>3]} ${surface}`
 return {id,no,name,en,subject,colors,notes,rig,group,analysis,spec,prompt,fix,mix,desc:model,site,tags:[subject,...colors,'3D 그래픽 쓰리디 입체 Blender 블렌더 Cycles 렌더링'].join(' ')}
})
atlas.items.push(...volumeLibrary)
atlas.guide.refs.Z=volumeRefs
let volumeGallery='original',volumePair
const volumeIntro=()=>`<div><strong>같은 구도, 세 가지 렌더</strong><p>직접 만든 Blender 장면 32개입니다. 도판을 열어 재질과 빛의 차이를 비교하고 원본을 내려받으세요.</p></div>${button('guide','volume','3D 비교','두 기법 비교 '+icon('arrow'))}`
const volumePicker=()=>`<select id="volumeGallery" aria-label="갤러리 렌더 보기">${Object.entries(volumeViews).map(([k,v])=>`<option value="${k}" ${k===volumeGallery?'selected':''}>${v}</option>`).join('')}</select>`
const volumeSrc=(a,m)=>'assets/volume/'+a.rig.id+(m==='original'?'':'-'+m)+'.webp'
function volumePlate(a,m='original'){
 return `<img src="${volumeSrc(a,m)}" alt="${a.subject} · ${volumeViews[m]}" width="${m==='original'?1080:820}" height="${m==='original'?864:656}" loading="lazy">`
}
function volumeDiagram(r){
 // Use the top view unless the camera is looking straight down.
 const side=r.eye[0]===r.target[0]&&r.eye[1]===r.target[1]
 const axes=side?[1,2]:[0,1]
 const sources=[...r.lights,[r.eye,0,0,'',null,r.target]]
 const delta=v=>axes.map(j=>v[j]-r.target[j])
 const scale=Math.min(...sources.flatMap(([pos,,,,,target])=>[pos,target].flatMap(v=>delta(v).map((x,i)=>(i?89:184)/Math.max(Math.abs(x),.001)))))
 const point=v=>{const [x,y]=delta(v);return [220+x*scale,120-y*scale]}
 const marks=sources.map(([pos,,,,,target],i)=>{
  const [x,y]=point(pos),[u,v]=point(target),cam=i===r.lights.length
  const fill=cam?'#181817':'#F4501A'
  const offset=Math.hypot(x-220,y-120)<23?(x<220?-36:36):0
  return [`<path d="M${x} ${y} L${u} ${v}" fill="none" stroke="${fill}" stroke-width="1.5" ${cam?'':'stroke-dasharray="4 4"'}/>`,
   `<g transform="translate(${x},${y})">${offset?`<circle r="3" fill="${fill}"/><path d="M0 0h${offset}" stroke="${fill}"/>`:''}<g transform="translate(${offset},0)"><circle r="15" fill="${fill}"/><text text-anchor="middle" y="4" fill="white" font-size="12" font-weight="700">${cam?'CAM':'L'+(i+1)}</text></g></g>`]
 })
 return `<svg viewBox="0 0 440 240" role="img" aria-label="${side?'측면':'위'}에서 본 카메라와 광원의 위치"><rect width="440" height="240" fill="#f5f4ef"/><path d="M0 120H440 M220 0V240" stroke="#d4d2c9"/><text x="12" y="19" font-family="monospace" font-size="12">${side?'SIDE / YZ':'TOP / XY'}</text>${marks.map(m=>m[0]).join('')}<circle cx="220" cy="120" r="6" fill="#faf9f4" stroke="#111" stroke-width="2"/>${marks.map(m=>m[1]).join('')}</svg>`
}
function volumeFrame(a,m,other='clay',percent=50){
 const split=m==='split',base=split?'original':m
 const hints={original:'도판을 누르면 확대됩니다. 아래 배치도에서 촬영 설정을 확인하세요.',clay:'바닥과 피사체를 같은 무광 재질로 바꾸고 모든 조명을 켰습니다.',key:'면광원은 L1만 켰습니다. 환경광과 물체의 자체 발광은 유지했습니다.'}
 return `<div id="vlFrame" style="--split:${percent}%">${split?`${volumePlate(a)}${volumePlate(a,other)}<span class="vlDivider"></span><input type="range" min="0" max="100" id="vlSplit" value="${percent}" aria-label="${volumeViews[other]}와 완성 렌더의 경계">`:`<button data-action="vlZoom" data-id="${base}" aria-label="${volumeViews[base]} 확대">${volumePlate(a,base)}</button>`}</div>
 ${split?`<div class="vlBar">${colorSwitch('vlSplitMode',Object.entries(volumeViews).slice(1),other,'왼쪽 렌더')}<span>완성 렌더 →</span></div>`:''}
 <small>${split?'경계를 좌우로 드래그하세요. '+hints[other]:hints[m]}</small>
 <div class="brandFiles"><a href="assets/volume/${a.rig.id}.blend" download>Blender 원본 ↓</a><a href="${volumeSrc(a,base)}" download>${volumeViews[base]} WebP ↓</a><button data-action="vlAnalysis">분석과 설정 복사</button></div>`
}
function volumeDetail(a,heading){
 const r=a.rig
 show(`<div class="drawingSheet info"><div class="tag">3D 그래픽　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls"><span>${a.subject}</span><button data-action="vlCompare">두 기법 비교 ↗</button></div>
 <div class="mtStudy vlStudy"><div>${colorSwitch('vlView',Object.entries({...volumeViews,split:'분할 비교'}),volumeGallery,'렌더 보기')}
 <div id="vlCanvas">${volumeFrame(a,volumeGallery)}</div>
 <details class="vlRig"><summary>조명·카메라 배치도　/　${volumeSettings(r)}</summary>${volumeDiagram(r)}
 <p>중앙 원은 카메라가 바라보는 지점입니다. 실선은 촬영 방향, 점선은 면광원이 향하는 방향입니다.</p>
 <p>위치 → 목표점 (X, Y, Z) · 단위 m</p>
 <code>CAM　(${r.eye.join(', ')}) → (${r.target.join(', ')})</code>
 ${volumeLights(r).map((line,i)=>`<code><i style="background:#${r.lights[i][3]}"></i>${line}</code>`).join('')}</details>
 <small>${a.spec}<br>클레이와 L1은 820 × 656, 최대 12·14 샘플로 렌더했습니다.</small>
 </div><div class="mtNotes">${Object.entries(a.notes).map(([k,v])=>`<section><h4>${volumeLabels[k]}</h4><p>${v}</p></section>`).join('')}<section><h4>참고 배색</h4>${infoSwatches(a)}</section></div></div>
 <div class="mtSource"><h4>Blender 매뉴얼　${links(volumeRefs)}</h4></div>
 <div class="typeInfo brandInfo"><div>${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="12">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div>`,heading,'detail Z')
}
function volumeGuide(start){
 const a=get(start)||volumePair?.[0]||volumeLibrary[0],b=(!start&&volumePair?.[1])||volumeLibrary[a.no%volumeLibrary.length]
 const pick=(x,j)=>`<select id="vlPick${j}" aria-label="3D 기법 ${j}">${volumeLibrary.map(v=>`<option value="${v.id}" ${x===v?'selected':''}>${code(v.id)}　${v.name}</option>`).join('')}</select>`
 return `<h3>3D 그래픽 비교</h3><p>두 장면의 렌더와 분석 항목을 바꿔 보세요. 클레이는 재질을 통일하고, 주광 L1은 다른 면광원을 끈 결과입니다.</p>
 <div class="edLab mtLab vlLab"><div>${pick(a,1)}${pick(b,2)}</div>
 ${colorSwitch('vlPair',Object.entries(volumeViews),volumeGallery,'비교할 렌더')}
 <div id="vlPlates"></div>
 ${colorSwitch('vlMode',Object.entries(volumeLabels),'model','비교 기준')}
 <div id="vlNotes"></div><div class="brandFiles"><button data-action="vlCopy">비교 프롬프트 복사</button></div></div>`
}
const volumeActive=k=>$('.vlLab [data-action="'+k+'"][aria-pressed=true]').dataset.id
function volumeCompare(){
 volumePair=[$('#vlPick1').value,$('#vlPick2').value].map(get)
 const m=volumeActive('vlPair'),k=volumeActive('vlMode')
 $('#vlPlates').innerHTML=volumePair.map(a=>`<button data-action="detail" data-id="${a.id}">${volumePlate(a,m)}${a.name} ↗</button>`).join('')
 $('#vlNotes').innerHTML=volumePair.map(a=>`<div class="mtNotes"><section><h4>${a.subject}</h4><p>${a.notes[k]}</p><p>${volumeSettings(a.rig)} · ${a.rig.samples} 샘플</p>${infoSwatches(a)}</section></div>`).join('')
}
function volumeAction(key,id,b){
 if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
 if(key==='vlAnalysis')copy(current.analysis)
 if(key==='vlCompare')openGuide('volume',current.id)
 if(key==='vlView')$('#vlCanvas').innerHTML=volumeFrame(current,id)
 if(key==='vlSplitMode'){
  $('#vlCanvas').innerHTML=volumeFrame(current,'split',id,$('#vlSplit').value)
  $('#vlCanvas [aria-pressed=true]').focus({preventScroll:true})
 }
 if(key==='vlZoom')infoZoom({...current,src:volumeSrc(current,id),credit:'Prompt Atlas · '+volumeViews[id],w:id==='original'?1080:820,h:id==='original'?864:656,modes:{original:'3D 그래픽'}},'original')
 if(key==='vlMode'||key==='vlPair')volumeCompare()
 if(key==='vlCopy')copy(`두 3D 장면을 ${volumeLabels[volumeActive('vlMode')]} 중심으로 비교해줘. ${volumeViews[volumeActive('vlPair')]}에서 확인할 수 있는 차이와 원인을 구분하고, 같은 피사체에 두 기법을 각각 적용하는 Blender 설정을 표로 정리해줘.\n`+volumePair.map(a=>a.analysis).join('\n\n'))
}
