'use strict'
const calligraphyStudy={
 id:'CL',route:'calligraphy',title:'서양 필사체와 캘리그래피',
 groups:['블랙레터 계열','초기 서책체','흘림체와 혼합체'],
 rows:calligraphyExamples.map(x=>x.fields),orgs:calligraphyExamples.map(x=>x.org),sources:calligraphyExamples.map(x=>x.source),
 summary:'중세 서체를 중심으로 후기 고대의 뿌리부터 근세 프락투어까지 살펴봅니다. 서체를 열고 넓은 펜촉을 돌려 직접 써 보세요.',
 tip:'블랙레터는 여러 서체를 아우르는 이름입니다. 텍스투라와 로툰다를 고르고 o의 폭과 꺾임을 비교해 보세요. 프락투어는 근세에 발달한 계열입니다. 펜 각도와 글자 높이는 현대 연습을 위해 제안한 시작값입니다.',
 note:'붉은 사각형은 확대한 부분입니다. 펜 각도와 높이는 현대 연습용 제안입니다. 영인본만으로 당시 필사자의 펜 각도와 쓰는 순서를 확정할 수 없습니다.'
}
function calligraphyPrompt(a,kind,subject,spec,angle=a.angle){
 const task={
 design:'연습지를 설계해줘. 기준선과 몸통선을 표시하고 첫 획, 방향 전환, 펜을 떼는 위치를 번호와 화살표로 설명해줘. 연습 단어를 한 자씩 쓴 행과 낱말로 묶은 행을 함께 보여줘.',
 sample:'내 문구를 손으로 쓴 제목 시안과 본문에 넣은 편집 시안으로 보여줘. 한글이 섞이면 라틴 글자의 획 대비와 여백을 한글에 어떻게 옮길지 설명해줘. 축소했을 때 읽히는지도 확인해줘.',
 fix:'내가 쓴 샘플이 없으면 사진을 요청해줘. 글자 높이, 획 대비, 속공간, 글자 간격을 차례로 검토하고 한 번에 한 요소씩 바꾸는 교정 연습을 제안해줘.'
 }
 return `${subject||a.project}에 ${a.name} (${a.en})의 특징을 적용해줘.
${spec||'쓸 문구와 도구, 출력 크기가 정해지지 않았다면 먼저 물어봐 줘.'}
참고 필사본 — ${a.example} · ${a.use}
구조 — ${a.layout}
획의 특징 — ${a.reason}
연습 설정 — 넓적한 펜촉의 날과 수평 기준선이 이루는 각도 ${angle}°, 몸통 높이는 펜촉 폭의 ${a.height}배.
연습 단어 — ${a.word}
${a.drill}
${task[kind]}
점검 — ${a.check}
역사적 특징과 연습용 해석을 구분해줘. 위 수치를 실제 필사자의 측정값으로 소개하지 마.
참고 도판 ${a.source}`
}
const calligraphySettings=(a,angle=a.angle)=>`펜촉 ${angle}° · 몸통 ${a.height}펜폭 · ${a.word}
${a.drill}`
function calligraphyLab(a){
 return `<section class="txPalette penLab">
 <h4>넓은 펜촉으로 써 보기</h4>
 <p>${a.drill}</p>
 <div class="penControls"><label for="nibAngle">펜촉 각도 <output id="nibValue" for="nibAngle">${a.angle}°</output></label>
 <input type="range" min="0" max="90" step="1" id="nibAngle" value="${a.angle}"><button type="button" id="nibDefault">${a.angle}°로 복원</button></div>
 <canvas id="penDemo" width="1040" height="212" role="img" aria-label="펜날의 각도와 그에 따른 세로획, 가로획, 곡선의 굵기"></canvas>
 <small>종이 위에서 펜날이 가로선과 이루는 각도입니다. 펜을 세우는 높이나 글자의 기울기와 구분하세요.</small>
 <div class="penCaption"><b>${a.word}</b><span>몸통 ${a.height}펜폭</span></div>
 <canvas id="penPad" width="1040" height="432" aria-label="마우스나 터치로 쓰는 연습지"></canvas>
 <small>두 실선 사이에 써 보세요. 1펜폭은 펜촉 날의 길이입니다. 각도를 바꾸면 방금 쓴 획에도 적용됩니다.</small>
 <div class="brandFiles"><button id="penUndo" type="button">한 획 취소</button><button id="penClear" type="button">비우기</button><button id="penSave" type="button">연습지 PNG ↓</button></div></section>`
}
function mountCalligraphy(a,onAngle){
 const slider=$('#nibAngle'),pad=$('#penPad'),demo=$('#penDemo')
 const strokes=[]
 let pointer=null,angle=a.angle
 const context=canvas=>{
  const g=canvas.getContext('2d')
  g.setTransform(2,0,0,2,0,0)
  g.fillStyle='#f6f2e9';g.fillRect(0,0,520,canvas.height/2)
  return g
 }
 function line(g,x1,y1,x2,y2,col,width=1){
  g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2)
  g.lineWidth=width;g.strokeStyle=col;g.stroke()
 }
 // Sweep a flat nib along the path. The nib edge stays at a fixed angle.
 function flatNib(g,pts,size=24){
  const rad=angle*Math.PI/180,dx=Math.cos(rad)*size/2,dy=-Math.sin(rad)*size/2
  g.fillStyle='#221e19';g.strokeStyle='#221e19';g.lineWidth=1.25
  g.beginPath()
  pts.forEach(([x,y],i)=>{
   const [u,v]=pts[i?i-1:0]
   g.moveTo(u-dx,v-dy);g.lineTo(u+dx,v+dy);g.lineTo(x+dx,y+dy);g.lineTo(x-dx,y-dy);g.closePath()
  })
  g.fill();g.stroke()
 }
 const modern=a.cat==='MC'?modernPen(a,line,flatNib):null
 const ink=modern?.ink||flatNib
 function preview(){
  const g=context(demo),r=angle*Math.PI/180
  if(modern)return modern.preview(g)
  line(g,20,78,132,78,'#8f8473')
  line(g,52-18*Math.cos(r),78+18*Math.sin(r),52+69*Math.cos(r),78-69*Math.sin(r),'#b43b1d',7)
  line(g,145,17,145,89,'#c3bbab')
  ink(g,[[207,25],[207,81]])
  ink(g,[[275,53],[355,53]])
  ink(g,Array.from({length:100},(_,i)=>[439+30*Math.cos(i*Math.PI/49.5),53+31*Math.sin(i*Math.PI/49.5)]))
  $('#nibValue').textContent=angle+'°'
  slider.setAttribute('aria-valuetext',angle+'도')
 }
 function redraw(){
  const g=context(pad),top=108-a.height*12
  if(modern)modern.guides(g)
  else{
   g.setLineDash([5,5])
   for(const y of [top-36,252-top])line(g,14,y,506,y,'#cbbda8')
   g.setLineDash([])
   for(const y of [top,216-top])line(g,14,y,506,y,'#ad846e')
   for(let j=0;j<a.height;j++){g.fillStyle=j%2?'#c2b59d':'#786d5a';g.fillRect(14,top+j*24,6,24)}
  }
  for(const s of strokes)ink(g,s)
  $('#penUndo').disabled=$('#penClear').disabled=!strokes.length
 }
 function update(reset){
  const settings=modern?.sync(reset)
  angle=+slider.value
  preview();redraw();onAngle(settings||angle)
 }
 for(const input of modern?.controls||[slider])input.oninput=()=>update(false)
 $('#nibDefault').onclick=()=>{slider.value=a.angle;update(true)}
 const point=e=>{const r=pad.getBoundingClientRect();return [(e.clientX-r.left)*520/r.width,(e.clientY-r.top)*216/r.height]}
 pad.onpointerdown=e=>{
  if(pointer!==null||e.button!==0)return
  pointer=e.pointerId;pad.setPointerCapture(pointer);strokes.push([point(e)]);redraw()
 }
 pad.onpointermove=e=>{
  if(e.pointerId!==pointer)return
  const s=strokes.at(-1);s.push(point(e));ink(pad.getContext('2d'),s.slice(-2))
 }
 pad.onlostpointercapture=pad.onpointercancel=pad.onpointerup=e=>{if(e.pointerId===pointer){pointer=null;redraw()}}
 $('#penUndo').onclick=()=>{pointer=null;strokes.pop();redraw()}
 $('#penClear').onclick=()=>{pointer=null;strokes.length=0;redraw()}
 $('#penSave').onclick=()=>{
  const link=document.createElement('a')
  link.download=a.num+'-'+angle+'deg.png';link.href=pad.toDataURL('image/png');link.click()
 }
 preview();redraw()
}
