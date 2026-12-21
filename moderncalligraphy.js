'use strict'
const modernStudy={
 id:'MC',route:'moderncalligraphy',title:'근현대 서양 캘리그래피',
 groups:['대표 서체와 필기법','증서와 장식선','현대 레터링'],
 rows:modernExamples.map(x=>x.fields),orgs:modernExamples.map(x=>x.org),sources:modernExamples.map(x=>x.source),
 summary:'르네상스 이탤릭부터 오늘의 브러시 레터링까지. 작품을 확대하고 펜 각도와 필압을 바꿔 직접 써 보세요.',
 tip:'카퍼플레이트와 스펜서리안에서 내림획을 굵게 만드는 위치를 비교해 보세요. 55°와 52°는 기준선에서 잰 글자 축입니다. 현대 레터링 네 편은 같은 단어 hello를 사용했습니다.',
 note:'01–08은 역사 자료, 09–12는 Prompt Atlas의 창작 시안입니다. n은 스캔 이미지 번호입니다. 각도와 필압은 현대 연습용 제안이며 원작에서 측정한 값이 아닙니다.'
}
const modernAngle=a=>a.tool==='broad'?'펜날 각도':'펜대 각도'
const modernAxis=a=>a.tool==='oval'?'타원 축':'글자 축'
const modernGuide=a=>(a.tool==='broad'?'종이 위에서 펜날과 가로선 사이의 각도':'옆에서 본 펜대와 종이 사이의 각도')+'와 수평 기준선에서 오른쪽 위로 잰 '+modernAxis(a)+'을 구분하세요.'
const modernSettings=(a,v=a)=>`${a.method} · ${modernAngle(a)} ${v.angle}° · ${modernAxis(a)} ${v.axis}° · 필압 ${v.pressure}/5 · ${a.word}
${modernGuide(a)}
${a.touch}
${a.drill}`
function modernPrompt(a,kind,subject,spec,v=a){
 const task={
 design:'가이드 선이 있는 연습지를 만들어줘. 기본 획, 연결 연습, 완성 예시 순서로 배열하고 시작점과 진행 방향, 힘을 주거나 빼는 위치를 화살표와 번호로 표시해줘.',
 sample:'실제 문구를 매체에 적용한 시안 두 가지를 제안해줘. 손글씨의 크기와 배치, 여백, 보조 활자, 잉크와 바탕색을 정하고 작은 크기에서도 선이 뭉치지 않는지 점검해줘.',
 fix:'내가 쓴 결과가 없으면 사진을 요청해줘. 가이드 선에서 벗어난 지점과 선의 굵기가 바뀌는 지점을 찾아 원인을 추정하고 한 번에 한 동작만 교정하는 반복 연습을 제시해줘.'
 }
 return `${subject||a.project}에 ${a.name} (${a.en}) 기법을 적용해줘.
${spec||'문구, 도구, 사용 크기가 정해지지 않았다면 먼저 질문해줘.'}
${a.original?'창작 시안':'참고 작품'} — ${a.example} · ${a.use}
확대 관찰 — ${a.spot}
기본형 구조 — ${a.layout}
기본형 획의 특징 — ${a.reason}
연습 설정 — ${modernSettings(a,v)}
${task[kind]}
점검 — ${a.check}
각도와 5단계 상대 필압은 연습 기준이야. 기본형과 연습 설정이 다르면 연습 설정을 우선하고 원작에서 관찰한 특징과 구분해줘.
참고 도판 ${a.source}`
}
function modernLab(a){
 const control=(id,label,value,min,max,unit)=>`<div class="penControls"><label for="${id}">${label} <output for="${id}">${value}${unit}</output></label><input type="range" id="${id}" min="${min}" max="${max}" value="${value}"></div>`
 const fixed=['mono','faux','broad'].includes(a.tool)
 return `<div class="penLab modernPen">
 <p>${a.drill}</p>
 ${control('nibAngle',modernAngle(a),a.angle,0,90,'°')}
 ${control('penAxis',modernAxis(a),a.axis,20,90,'°')}
 ${control('penPressure','필압',a.pressure,1,5,'/5')}
 <div class="penCaption"><span>${a.method}</span><button type="button" id="nibDefault">추천값 복원</button></div>
 <canvas id="penDemo" width="1040" height="212" role="img" aria-label="펜 각도, 기울기 기준선과 획의 굵기 예시"></canvas>
 <small>${modernGuide(a)} 필압은 1이 가장 가볍고 5가 가장 강합니다.</small>
 <div class="penCaption"><b>${a.word}</b><span>직접 써 보기</span></div>
 <canvas id="penPad" width="1040" height="432" aria-label="마우스나 터치로 쓰는 연습지"></canvas>
 <small>${fixed?(a.tool==='broad'?'펜날 각도와 진행 방향으로 굵기가 바뀝니다.':'선폭은 일정합니다. '+(a.tool==='faux'?'내림획 옆에 선을 하나 더 긋고 사이를 채워 보세요.':''))+' 필압은 연습 메모에 기록합니다.':'필압 센서 없이도 연습할 수 있도록 아래로 긋는 획에 설정한 압력을 적용합니다. 가는 선은 위로 그어 보세요.'}</small>
 <div class="brandFiles"><button id="penUndo" type="button">한 획 취소</button><button id="penClear" type="button">비우기</button><button id="penSave" type="button">연습지 PNG ↓</button></div></div>`
}
function modernPen(a,line,flatNib){
 const controls=[$('#nibAngle'),$('#penAxis'),$('#penPressure')]
 let v
 function sync(reset=false){
  const keys=['angle','axis','pressure']
  v={}
  controls.forEach((input,i)=>{
   const key=keys[i],unit=i===2?'/5':'°'
   if(reset)input.value=a[key]
   v[key]=+input.value
   input.parentNode.querySelector('output').textContent=input.value+unit
   input.setAttribute('aria-valuetext',i===2?input.value+'단계':input.value+'도')
  })
  return v
 }
 function ink(g,pts){
  if(a.tool==='broad')return flatNib(g,pts,18)
  const force=['mono','faux'].includes(a.tool)?0:v.pressure*(a.tool==='brush'?3.6:2.6)
  const base=a.tool==='mono'?3:1.8
  g.lineCap='round'
  for(let i=0;i<pts.length;i++){
   const [x,y]=pts[i],[u,w]=pts[Math.max(i-1,0)]
   const d=Math.hypot(x-u,y-w)
   line(g,u,w,x,y,'#211d18',base+(d?Math.max(0,(y-w)/d)*force:0))
  }
  g.lineCap='butt'
 }
 function preview(g){
  const r=v.angle*Math.PI/180,t=65/Math.tan(v.axis*Math.PI/180)
  const label=(x,s)=>{g.fillStyle='#725e4f';g.font='14px sans-serif';g.fillText(s,x,97)}
  line(g,18,73,127,73,'#94816d')
  line(g,35,73,35+66*Math.cos(r),73-66*Math.sin(r),'#b43b1d',6)
  label(18,modernAngle(a)+' '+v.angle+'°')
  line(g,141,73,345,73,'#94816d')
  line(g,156,73,156+t,8,'#b43b1d',2)
  label(141,modernAxis(a)+' '+v.axis+'°')
  ink(g,[[343,74],[343,16]])
  ink(g,[[381,16],[381,74]])
  ink(g,Array.from({length:101},(_,i)=>[452+26*Math.cos(i*Math.PI/50),45-29*Math.sin(i*Math.PI/50)]))
  label(322,'↑ 올림　↓ 내림　　곡선')
 }
 function guides(g){
  const dx=87/Math.tan(v.axis*Math.PI/180)
  g.save();g.beginPath();g.rect(12,30,496,174);g.clip()
  for(let x=-240;x<800;x+=58)line(g,x-dx,204,x+dx,30,'#e5daca')
  for(const y of [68,158])line(g,12,y,508,y,'#ad846e')
  g.restore()
  g.fillStyle='#725e4f';g.font='14px sans-serif'
  g.fillText(a.num+'   /   '+a.word+'     '+modernAngle(a)+' '+v.angle+'°     '+modernAxis(a)+' '+v.axis+'°     필압 '+v.pressure+'/5',14,20,490)
 }
 sync()
 return {sync,controls,ink,preview,guides}
}
