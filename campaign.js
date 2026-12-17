'use strict'
const campaignModes={original:'원본',grid:'레이아웃',flow:'카피라이팅',type:'타이포그래피',color:'배색'}
const campaignFormats=['인쇄 광고','디지털 배너','옥외 광고']
const campaignShort=['인쇄','배너','옥외']
// Print, banner, outdoor and a suggested comparison for each group.
const campaignSets=[
 [1,22,23,'인쇄·옥외는 예술 교육 캠페인입니다. 포장에 숨긴 메시지와 한 줄로 드러낸 메시지를 비교하고, 배너의 중앙 배지가 어느 쪽에 가까운지 보세요.'],
 [2,12,24,'벽 속의 문구, 비행기, 울타리 위 얼굴이 어디에서 시선을 붙잡는지 비교해 보세요.'],
 [3,14,25,'같은 상담 캠페인입니다. 인물의 표정을 남기면서 배너와 전광판에서 어떤 설명을 덜어냈나요?'],
 [4,15,26,'인쇄와 배너는 같은 물 캠페인입니다. 차트와 풍경을 어떻게 바꿨는지, 옥외의 연속 컷과 비교해 보세요.'],
 [5,16,27,'같은 스포츠 캠페인입니다. 선수의 팔과 시선이 매체의 긴 변을 따라 어디로 움직이는지 보세요.'],
 [6,13,28,'상자와 사진, 간판에서 첫 번째로 읽히는 글자가 배경과 얼마나 대비되는지 비교하세요.'],
 [7,18,29,'같은 게임 습관 캠페인입니다. 인쇄의 질문과 목록 중 배너에 남은 말과 옥외에서 결론이 된 말을 찾아보세요.'],
 [8,19,30,'라벨과 아이콘, 입체 모형이 설명 문구를 얼마나 대신할 수 있는지 살펴보세요.'],
 [9,20,31,'같은 대학생 캠페인입니다. 기울어진 세 줄이 가로 배너로 옮겨 갈 때 어떤 단어가 강조되는지 보세요.'],
 [10,21,32,'인쇄와 배너는 같은 재향군인 캠페인입니다. 꺾은선이나 간판의 모서리가 글자를 어디로 유도하는지 보세요.'],
 [11,17,23,'인쇄·옥외는 예술 교육 캠페인입니다. 단서에서 결론까지 가는 길이를 배너의 일인칭 문장과 비교하세요.']
]
const campaignLibrary=campaignRows.map(([site,url,author,source,rights,kind,src,w,h,samples,name,en,subject,original,grid,writing,type,color,steps,points,labels,axes,use,print,banner,outdoor],i)=>{
 const no=i+1,id='Q'+no,format=i<11?0:i<22?1:2,group=campaignFormats[format]
 const [p,b,o,question]=campaignSets.find(row=>row[format]===no)
 const set=[p,b,o],korean=[print,banner,outdoor],flow=steps.split('>')
 const credit=author,colors=samples.map(s=>s[2]),notes={original,grid,flow:writing,type,color}
 const details=Object.entries(notes).map(([k,v])=>(k==='original'?'구성 의도':campaignModes[k])+' — '+v).join('\n')
 const copyLines=korean.map((v,j)=>campaignShort[j]+'　'+v).join('\n')
 const spec=format===1?({13:'300×250',15:'1000×250',17:'300×250',19:'300×600'}[no]||w+'×'+h)+' px':kind
 const analysis=[group+' · '+name+' · '+en,subject+' · '+credit,spec,details,flow.join(' → '),'표본색 — '+colors.join(' '),question,'한글 응용 — '+use,copyLines,...new Set([url,source,rights])].join('\n')
 const mix=`‘${name}’ 기법을 적용해 광고를 설계해줘. ${grid} ${writing}`
 const prompt=`‘${use}’ 광고에 ‘${name}’ 기법을 적용해줘. ${group} 시안을 먼저 제안하고 나머지 두 매체로 확장해줘.
참고 사례 — ${subject} (${site})
${details}
읽는 순서 — ${flow.join(' → ')}
참고 표본색 — ${colors.join(' · ')}
한글 카피 출발안
${copyLines}
잠재 고객과 한 가지 핵심 약속을 먼저 정리해줘. 인쇄는 A4 세로 지면에 헤드라인·본문·서명을, 배너는 ${format===1?spec.split(' ')[0]:'300×250'} px에 짧은 제안과 행동 버튼을, 옥외는 3.5대 1 가로 광고판에 멀리서 읽히는 구호와 브랜드명을 배치해줘.
각 매체의 최종 문안과 줄바꿈, 이미지 구도와 여백, 글자 크기·굵기, 역할별 색상 코드를 제시해줘. 어디를 먼저 읽히게 할지와 매체별로 덜어낸 정보를 설명해줘. 사례 속 인물·로고·광고 문안은 새 소재로 바꾸고 근거가 없는 수치와 연락처는 빈칸으로 남겨줘.`
 const fix=`‘${name}’ 기법으로 만든 ${use} 광고를 검토해줘. ${writing} 이 설득 방식을 참고해 핵심 약속과 근거, 다음 행동이 이어지는지 살펴봐 줘. 인쇄는 본문과 출처, 배너는 작은 크기에서 버튼의 가독성, 옥외는 멀리서 남는 단어를 점검해줘. 필수 고지와 의미를 유지한 채 문장과 레이아웃 수정 전후를 보여줘.`
 return {id,no,name,en,site,url,source,rights,credit,kind,subject,group,format,set,src,w,h,samples,colors,spec,
  modes:campaignModes,axes:axes.split('/').map(infoNumbers),labels:infoNumbers(labels),flow,points:infoNumbers(points),notes,desc:original,
  use,question,korean,copyLines,analysis,prompt,mix,fix,tags:[site,subject,credit,spec,...colors,'광고 디자인 advertising campaign 카피라이팅 카피 문구 copywriting', ['print ad 매거진 지면','digital banner 디스플레이 웹배너 CTA '+w+'x'+h,'OOH outdoor billboard 빌보드 옥외광고 '+(site==='Library of Congress'?'간판 사인':'광고판')][format]].join(' ')}
})
atlas.items.push(...campaignLibrary)
atlas.guide.refs.Q=[['The Arts. Ask for More.','https://artsaskformore.artsusa.org/the_ads/'],['EPA',campaignLibrary[3].url],['CDC',campaignLibrary[12].url],['Pause Before You Play',campaignLibrary[2].rights],['SmokefreeVET',campaignLibrary[25].url],['Library of Congress',campaignLibrary[23].rights]]
let campaignGallery='original',campaignPair
const campaignPicker=()=>`<select id="campaignGallery" aria-label="광고 분석 방식">${Object.entries(campaignModes).map(([k,v])=>`<option value="${k}" ${campaignGallery===k?'selected':''}>${v}</option>`).join('')}</select>`
const campaignIntro=()=>`<div><strong>한 지면에서 한 문장으로</strong><p>인쇄 광고 11편, 디지털 배너 11편, 옥외 광고 10편. 카피라이팅을 선택하면 이미지와 문구가 이어지는 순서를 볼 수 있습니다.</p></div>${button('guide','advertising','광고 디자인 비교','두 사례 비교 '+icon('arrow'))}`
function campaignReading(a,m){
 return `<strong>${m==='original'?'구성 의도':campaignModes[m]}</strong><p>${a.notes[m]}</p>`
}
function campaignRelated(a){
 return `<div class="soRelated"><h4><button data-action="cpTrio">세 매체 나란히 보기 ↗</button></h4><small>${a.question}</small>
 <div class="slideStrip">${a.set.map((n,j)=>{
  const x=campaignLibrary[n-1]
  return `<button data-action="cpOpen" data-id="${x.id}" aria-pressed="${x===a}"><img src="${x.src}" alt="${x.subject}"><small>${campaignShort[j]}${a===x?' · 현재':''}</small>${x.name}</button>`
 }).join('')}</div></div>`
}
function campaignDetail(a,heading){
 const m=cat==='Q'?campaignGallery:'original'
 show(`<div class="drawingSheet info">
 <div class="tag">광고 디자인　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="drawingControls">${colorSwitch('cpMode',Object.entries(campaignModes),m,'광고 분석 방식')}<button data-action="cpCompare">두 사례 비교 ↗</button></div>
 <div class="igStudy ${a.w/a.h>1.85?'cpWide':''}" style="--wide:${a.w/a.h}">
 <div><button id="cpDisplay" data-action="cpZoom" data-id="${a.id}" data-mode="${m}" style="--frame:${Math.min(2.35,Math.max(.83,a.w/a.h))}" aria-label="${a.subject} 확대">${infoPlate(a,m,true)}${icon('zoom')}</button>
 <small id="igHint" aria-live="polite">${m==='flow'?'번호는 도감에서 제안하는 이미지와 카피의 읽기 순서입니다.':infoHints[m]}</small></div>
 <div class="igSide"><h4>${a.subject}<small>${a.site}　/　${a.spec}</small></h4>
 <div id="igReading" aria-live="polite">${campaignReading(a,m)}</div>
 <button class="igFlow" data-action="cpMode" data-id="flow" aria-label="카피 읽는 순서 표시">${a.flow.map((v,i)=>`<span><b>0${i+1}</b>${v}</span>`).join('')}</button>
 <button class="igChips" data-action="cpMode" data-id="color">이미지 표본색 ↗</button>${infoSwatches(a)}
 ${campaignRelated(a)}</div></div>
 <div class="posterCredit"><span>${esc(a.credit)}</span><div>${links([['출처',a.url],[a.source.endsWith('.zip')?'원본 ZIP':'원본',a.source],...(a.rights===a.url?[]:[['자료실',a.rights]])])}</div></div>
 <div class="edNotes webNotes">${Object.entries(a.notes).slice(1).map(([k,v])=>`<section><h4><button data-action="cpJump" data-id="${k}">${campaignModes[k]} ↗</button></h4><p>${v}</p></section>`).join('')}</div>
 <div class="slKorean"><h4>한글 카피 응용　/　${a.use}</h4>
 <ol>${a.korean.map((t,i)=>`<li class="${i===a.format?'slMain':''}"><small>${campaignShort[i]}</small>${t}</li>`).join('')}</ol>
 ${button('cpKorean',a.id,'한글 문구 복사',icon('copy')+'세 매체 카피 복사')}</div>
 <div class="typeInfo brandInfo"><div><h4>제작할 때</h4><p>${['인쇄 크기로 출력해 제목에서 본문까지 자연스럽게 이어지는지 확인하세요. 제작용 PDF의 재단선과 여백은 도판에서 제외했습니다.','집행 크기에서 글자를 읽고 버튼을 구별할 수 있는지 확인하세요.','멀리서 볼 때 남는 첫 단어를 확인하세요. 현장 사진의 색과 정렬선에는 주변 환경과 촬영 각도도 반영됩니다.'][a.format]} 구성선은 도감의 해석이며 색상은 웹용 이미지의 표본입니다.</p>
 <div class="brandFiles"><button data-action="cpAnalysis">분석과 출처 복사</button><button data-action="cpCompare">다른 사례와 비교 ↗</button></div>
 ${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="10">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div>`,heading,'detail Q')
}
function campaignGuide(start){
 const trio=start?.trio,mode=start?.mode||'original'
 const a=get(start)||campaignPair?.[0]||campaignLibrary[2]
 const b=(!start&&campaignPair?.[1])||campaignLibrary[a.set[a.format===0&&[4,10].includes(a.no)?1:a.format===0?2:0]-1]
 const pick=(x,j)=>`<select id="cpPick${j}" aria-label="광고 사례 ${j}">${campaignFormats.map((g,i)=>trio&&i!==j-1?'':`<optgroup label="${g}">${campaignLibrary.filter(y=>y.format===i).map(y=>`<option value="${y.id}" ${x===y?'selected':''}>${code(y.id)}　${y.name}</option>`).join('')}</optgroup>`).join('')}</select>`
 return `<h3>광고 디자인 비교</h3><p>${trio?'인쇄 광고, 디지털 배너, 옥외 광고 순입니다. ':''}도판을 눌러 확대하거나 기법 이름으로 상세 해설과 제작 프롬프트를 열 수 있습니다.</p>
 <div class="edLab igLab cpLab${trio?' cpTrio':''}"><div>${trio?trio.map((n,i)=>pick(campaignLibrary[n-1],i+1)).join(''):pick(a,1)+pick(b,2)}</div>
 ${colorSwitch('cpPairMode',Object.entries(campaignModes),mode,'비교 방식')}
 <div id="igResult" data-mode="${mode}"></div>
 <div class="brandFiles"><button data-action="cpCopy">비교 프롬프트 복사</button></div></div>
 <h3>사례를 읽는 기준</h3>${notes([['자료의 범위','인쇄 지면과 디지털 배너는 공개 캠페인의 제작 자료입니다. 옥외는 광고판 시안과 현장 사진을 함께 수록했습니다. 세 매체로 보기에는 같은 캠페인과 별도의 비교 사례가 있으며, 동일 캠페인은 따로 표시했습니다.'],['읽는 순서','카피라이팅의 번호는 시선 흐름에 대한 해석입니다. 레이아웃의 점선은 주요 정렬축, 주황 실선과 파랑 점선은 주 문구와 보조 문구를 나타냅니다. HEX 값은 도판에서 채집했습니다.'],['출처와 응용','광고의 수치와 연락처는 제작 당시 사례에 속합니다. 한글 문구는 도감에서 작성한 응용 예시입니다. 창작에 활용할 때는 각 원본의 이용 조건과 사진·로고 권리를 확인하세요.']])}<div class="links">${links(atlas.guide.refs.U)}</div>`
}
function campaignCompare(){
 const out=$('#igResult'),m=out.dataset.mode
 campaignPair=Array.from(panel.querySelectorAll('.cpLab select'),el=>get(el.value))
 out.innerHTML=campaignPair.map(a=>`<section><button class="igCompareFig" data-action="cpZoom" data-id="${a.id}" data-mode="${m}" style="--frame:${Math.min(2.35,Math.max(.83,a.w/a.h))}" aria-label="${a.subject} 확대">${infoPlate(a,m,true)}</button>
 <h4><button data-action="detail" data-id="${a.id}">${a.name} ↗</button></h4>
 <small>${a.group} · ${a.subject}<br>${a.credit}</small><p>${a.notes[m]}</p>${m==='color'?infoSwatches(a):''}</section>`).join('')
 return `${campaignPair.length===3?'세 매체별':'두'} 광고 사례의 ${m==='original'?'구성 의도':campaignModes[m]}를 비교해줘. 유지할 요소와 매체별로 바꿀 요소를 구분하고 같은 주제를 인쇄 광고, 디지털 배너, 옥외 광고로 전개해줘.\n${campaignPair.map(a=>a.analysis).join('\n\n')}`
}
function campaignAction(key,id,b){
 if(key==='cpMode'||key==='cpJump'){
  const a=current,v=$('#cpDisplay')
  v.dataset.mode=id
  v.innerHTML=infoPlate(a,id,true)+icon('zoom')
  $('#igHint').textContent=id==='flow'?'번호는 도감에서 제안하는 이미지와 카피의 읽기 순서입니다.':infoHints[id]
  $('#igReading').innerHTML=campaignReading(a,id)
  panel.querySelectorAll('.colorSwitch [data-action=cpMode]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.id===id))
  if(key==='cpJump'||v.getBoundingClientRect().bottom<125)v.scrollIntoView({block:'center'})
 }else if(key==='cpZoom'){
  infoZoom(get(id),b.dataset.mode)
 }else if(key==='cpTrio'){
  openGuide('advertising',{trio:current.set,mode:$('#cpDisplay').dataset.mode})
 }else if(key==='cpOpen'){
  if(current.id!==id)detail(get(id),campaignLibrary)
 }else if(key==='cpCompare')openGuide('advertising',current.id)
 else if(key==='cpKorean')copy(current.copyLines,'한글 문구를 복사했어요.')
 else if(key==='cpAnalysis')copy(current.analysis,'분석과 출처를 복사했어요.')
 else if(key==='cpPairMode'){
  b.closest('.colorSwitch').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
  $('#igResult').dataset.mode=id
  campaignCompare()
 }else if(key==='cpCopy')copy(campaignCompare())
}
