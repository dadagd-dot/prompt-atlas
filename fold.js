'use strict'
// Coordinates stay in the original sheet's frame. Layers are stored bottom first.
const foldGeometry=(()=>{
 const extent=tiles=>{
  const x=Math.min(...tiles.map(t=>t.x)), y=Math.min(...tiles.map(t=>t.y))
  return {x,y,w:Math.max(...tiles.map(t=>t.x+t.w))-x,h:Math.max(...tiles.map(t=>t.y+t.h))-y}
 }
 const face=t=>(t.fx===t.fy?'A':'B')+t.n
 function visible(tiles){
  const stops=(axis,len)=>[...new Set(tiles.flatMap(t=>[t[axis],t[axis]+t[len]]))].sort((a,b)=>a-b)
  const xs=stops('x','w'),ys=stops('y','h'),boxes=[]
  for(let j=0;j<ys.length-1;j++)for(let i=0;i<xs.length-1;i++){
   const x=xs[i],y=ys[j],w=xs[i+1]-x,h=ys[j+1]-y
   const t=tiles.findLast(v=>v.x<=x&&x<v.x+v.w&&v.y<=y&&y<v.y+v.h)
   if(!t)continue
   const prev=boxes.at(-1)
   if(prev&&prev.t===t&&prev.y===y&&prev.x+prev.w===x)prev.w+=w
   else boxes.push({x,y,w,h,t})
  }
  return boxes
 }
 function simulate(widths,heights,sequence){
  let tiles=[],y=0
  for(const h of heights){
   let x=0
   for(const w of widths){tiles.push({x,y,w,h,n:tiles.length+1,fx:false,fy:false});x+=w}
   y+=h
  }
  const original=tiles,steps=[],axes={x:{},y:{}}
  for(const [k,op] of sequence.split(' ').entries()){
   const dir=op[0].toUpperCase(),over=dir===op[0],pos=Number(op.slice(1)),horizontal='LR'.includes(dir)
   const axis=horizontal?'x':'y',len=horizontal?'w':'h',flip=horizontal?'fx':'fy',low='LT'.includes(dir)
   const moving=[],still=[]
   for(const t of tiles){
    const start=t[axis],end=start+t[len]
    if(start<pos&&end>pos)throw Error('Fold crosses a panel '+op)
    if(low?end<=pos:start>=pos){
     moving.push(t)
     if((low?end:start)===pos){
      const o=original[t.n-1],line=o[axis]+(low!==t[flip]?o[len]:0)
      if(line>0&&line<extent(original)[len])axes[axis][line]??=k+1
     }
    }else still.push(t)
   }
   if(!moving.length||!still.length)throw Error('Empty fold '+op)
   const inverted=moving.slice().reverse().map(t=>({...t,[axis]:2*pos-t[axis]-t[len],[flip]:!t[flip]}))
   const next=over?[...still,...inverted]:[...inverted,...still]
   const span=extent(moving)[len],edge={L:'왼쪽',R:'오른쪽',T:'위쪽',D:'아래쪽'}[dir],toward={L:'오른쪽',R:'왼쪽',T:'아래쪽',D:'위쪽'}[dir]
   const instruction=`${edge}에서 ${span}mm만큼 ${toward}으로 접어 ${over?'앞에 덮는다':'뒤로 넘긴다'}.`
   steps.push({before:tiles,after:next,pos,axis,low,over,span,instruction})
   tiles=next
  }
  const exposed=stack=>[...new Set(visible(stack).map(b=>face(b.t)))].join(' · ')
  return {original,axes,steps,front:exposed(tiles),back:exposed(tiles.slice().reverse().map(t=>({...t,fx:!t.fx}))),size:extent(original),closed:extent(tiles)}
 }
 return {simulate,extent,visible,face}
})()
const foldLabels=a=>a.labels.map((v,i)=>'A'+(i+1)+' '+v).join(' · ')
const foldSpecs=a=>`펼침 ${a.size.w} × ${a.size.h} mm → 접은 뒤 ${a.closed.w} × ${a.closed.h} mm
A면 기준 왼쪽부터 폭 ${a.widths.join(' / ')} mm, 위에서부터 높이 ${a.heights.join(' / ')} mm. B면은 종이를 좌우로 뒤집어 본다.
${a.steps.map((s,i)=>`${i+1}. ${s.instruction}`).join('\n')}
닫힌 정면 ${a.front} / 뒷면 ${a.back}. ${a.orientation}`
function foldPrompt(a,kind='design',subject=''){
 const use=subject||a.use
 const title=`‘${use}’에 ${a.name} (${a.en}) 방식을 적용`
 const ref=`접지 예시 — ${foldSpecs(a)}
실제 종이 두께와 접지기의 오차를 반영하기 전의 참고 치수야.`
 if(kind==='sample')return `${title}한 양면 전개도를 설계해줘.
${ref}
A면은 왼쪽 위부터 행마다 A1, A2 순으로 부르고, 같은 종이 칸 뒷면은 B1, B2로 대응시켜줘. B면은 좌우 칸 순서만 뒤집고 문자는 거울상으로 만들지 마. 각 칸의 위쪽과 표지, 뒤표지, 안으로 들어가는 날개, 접는 순서와 방향을 표시해줘.
참고할 정보 배열 — ${foldLabels(a)}
${a.check} 이 조건을 고려해 접지선과 재단선, 도련과 안전 여백을 구분하고 인쇄소 확인이 필요한 값은 임의로 확정하지 마.`
 if(kind==='fix')return `${title}한 첨부 원고를 인쇄 전에 점검해줘.
${ref}
${a.check}
면 배치와 글 방향, 접힘선에 걸친 로고와 QR, 여유 폭과 접는 순서를 확인해줘. 문제를 면 번호와 함께 표로 정리하고 양면 종이 모형으로 검증하는 순서를 알려줘. 원고에서 확인한 사실과 인쇄소에 물어볼 사양을 나눠줘. 자료가 없으면 필요한 파일부터 요청해줘.`
 return `${title}해 리플렛을 디자인해줘.
${ref}
${a.desc}
${use===a.use?'':'다음은 '+a.use+' 사례야. 새 대상에 맞게 메시지와 이미지를 바꿔줘. '}${a.make}
A면 정보 흐름 — ${foldLabels(a)}
배색 — ${a.colors.join(' ')}
닫힌 표지와 전부 펼친 모습, 중간에 보이는 면을 같은 그래픽으로 보여줘. 접는 선에서는 중요한 글자가 잘리지 않게 하고, 예시 치수를 실제 제작 값으로 확정하기 전 확인할 항목도 정리해줘.`
}
const foldLibrary=foldRows.map(([name,en,tags,use,word,title,width,height,seq,desc,make,check,labels,tones,org,peer],i)=>{
 const no=i+1,num='FD'+String(no).padStart(3,'0'),widths=width.split(' ').map(Number),heights=height.split(' ').map(Number)
 const a={id:'FD'+no,no,num,name,en,group:foldGroups[Math.floor(i/6)],use,word,title,widths,heights,desc,make,check,labels:labels.split(','),colors:tones.split(' ').map(t=>'#'+t),org,source:foldSources[i],peer:'FD'+peer,
 src:'folds/'+num+'.svg',applied:'folds/'+num+'-plan.svg',sheet:'folds/'+num+'-steps.svg',...foldGeometry.simulate(widths,heights,seq)}
 a.site=use+' · '+a.steps.length+'회'
 const turned=foldGeometry.visible(a.steps.at(-1).after).filter(b=>b.t.fy).map(b=>foldGeometry.face(b.t))
 a.orientation=turned.length?'닫힌 정면의 '+[...new Set(turned)].join(' · ')+'에 쓰는 제목은 전개도에서 180° 돌려 놓는다.':'닫힌 정면의 글자는 전개도 위쪽을 향하게 둔다.'
 a.structure=`가로 ${a.widths.join(' + ')} mm · 세로 ${a.heights.join(' + ')} mm`
 a.prompt=foldPrompt(a);a.sample=foldPrompt(a,'sample');a.fix=foldPrompt(a,'fix')
 a.mix=`${name} 방식을 참고해줘. ${a.desc} ${a.make}`
 a.tags=[tags,'접지 기법 종이 접기 리플렛 리플릿 전개도 brochure folding leaflet',word,title,org,check,a.colors.join(' ')].join(' ')
 return a
})
atlas.items.push(...foldLibrary)
const foldDraw=(()=>{
 const ink='#16252d',line='#45535d',accent='#c5441f',paper='#f6f6f2'
 const rect=(x,y,w,h,fill,stroke='none',extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" ${extra}/>`
 const label=(x,y,t,size=20,c=ink,anchor='middle',weight=650)=>`<text x="${x}" y="${y}" fill="${c}" font-weight="${weight}" font-size="${size}" text-anchor="${anchor}">${t}</text>`
 const svg=(w,h,title,inner)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w*2}" height="${h*2}" font-family="Arial, Apple SD Gothic Neo, Malgun Gothic, sans-serif"><title>${title}</title>${rect(0,0,w,h,paper)}${inner}</svg>`
 function plan(a){
  let html=label(36,48,a.name,26,ink,'start')+label(764,48,a.size.w+' × '+a.size.h+' mm',21,line,'end')
  const s=Math.min(680/a.size.w,208/a.size.h),W=s*a.size.w,H=s*a.size.h,ox=400-W/2
  for(const back of [false,true]){
   const oy=(back?430:115)+(208-H)/2
   html+=label(38,oy-19,back?'B   /   좌우로 뒤집은 면':'A   /   접기 시작하는 면',18,line,'start')
   for(const t of a.original){
    const w=t.w*s,h=t.h*s,x=ox+(back?W-t.x*s-w:t.x*s),y=oy+t.y*s
    const name=(back?'B':'A')+t.n,isCover=a.front.split(' · ').includes(name),isRear=a.back.split(' · ').includes(name)
    const fill=isCover?'#ffe0d0':isRear?'#cddfed':'white'
    html+=rect(x,y,w,h,fill,ink)
    const small=Math.min(w*.19,h*.23,19)
    html+=label(x+w/2,y+h*.5,name,Math.min(26,h*.31,w*.39),ink)
    const role=back?(isCover?'표지':isRear?'뒤표지':'뒷면'):a.labels[t.n-1]
    html+=label(x+w/2,y+h*.5+small*1.37,role,Math.min(small,(w-7)/role.length),isCover?accent:line)
    if(!t.y)html+=label(x+w/2,oy+H+24,t.w,17,line)
    if(t.x===0)html+=label(ox+W+9,y+h/2+6,t.h,16,line,'start')
   }
   const mark=(x,y,k)=>`<circle cx="${x}" cy="${y}" r="13" fill="${accent}"/>`+label(x,y+6,k,17,'white')
   for(const [at,k] of Object.entries(a.axes.x)){
    const x=ox+(back?W-at*s:at*s)
    html+=`<path d="M${x} ${oy}v${H}" stroke="#f8ede6" stroke-width="4"/><path d="M${x} ${oy}v${H}" stroke="${accent}" stroke-width="2" stroke-dasharray="7 4"/>`+mark(x,oy+1,k)
   }
   for(const [at,k] of Object.entries(a.axes.y)){
    const y=oy+at*s
    html+=`<path d="M${ox} ${y}h${W}" stroke="#f8ede6" stroke-width="4"/><path d="M${ox} ${y}h${W}" stroke="${accent}" stroke-width="2" stroke-dasharray="7 4"/>`+mark(ox,y,k)
   }
  }
  html+=rect(42,703,24,18,'#ffe0d0',line)+label(77,718,'닫힌 정면',18,ink,'start')+rect(215,703,24,18,'#cddfed',line)+label(250,718,'뒤표지',18,ink,'start')+label(383,718,'점선 번호 ＝ 접는 순서     /     단위 mm',18,accent,'start')
  html+=label(400,763,'같은 번호는 한 칸의 앞뒤입니다. 그림은 면 배치용이며 인쇄 원고가 아닙니다.',17,line)
  return svg(800,800,a.name+' 양면 전개도',html)
 }
 function stage(a,i){
  const step=a.steps[i],{axis,pos,low,over}=step
  const wide=axis==='x'
  function stack(tiles,x,showArrow){
   const b=foldGeometry.extent(tiles),s=Math.min(310/b.w,158/b.h)
   const ox=x-b.w*s/2,oy=125-b.h*s/2
   let html=''
   for(const v of foldGeometry.visible(tiles)){
    const {t}=v,id=foldGeometry.face(t),w=v.w*s,h=v.h*s
    const left=ox+(v.x-b.x)*s,top=oy+(v.y-b.y)*s
    const moves=showArrow&&(low?t[axis]<pos:t[axis]>=pos)
    html+=rect(left,top,w,h,moves?'#ffd7c0':t.fx!==t.fy?'#d1e1ec':'white',ink)
    const fs=Math.min(26,h*.46,w/(id.length*.72+.35))
    if(fs>7)html+=label(left+w/2,top+h/2+fs*.33,id,fs,moves?accent:ink)
   }
   if(showArrow){
    const xx=wide?ox+(pos-b.x)*s:ox,yy=wide?oy:oy+(pos-b.y)*s
    const turn=wide?(low?0:180):(low?90:-90)
    const length=wide?b.h*s:b.w*s
    const p=Math.min(52,s*step.span*.73)
    html+=`<path d="M${xx} ${yy}l${wide?0:length} ${wide?length:0}" stroke="${accent}" stroke-width="3" stroke-dasharray="5 4"/>
    <g transform="translate(${xx+(wide?0:length*(low?.8:.2))} ${yy+(wide?length*(low?.29:.71):0)}) rotate(${turn})"><path d="M${-p} 0Q0 -57 ${p} 0" fill="none" stroke="white" stroke-width="8"/><path d="M${-p} 0Q0 -57 ${p} 0" fill="none" stroke="${accent}" stroke-width="4" stroke-dasharray="${over?'none':'6 4'}"/><path d="M${p+3} 4l-17 -6 13 -11Z" fill="${accent}"/></g>`
   }
   return html
  }
  return label(186,28,over?'앞으로 덮기':'뒤로 넘기기',21,accent)+label(560,28,'접은 뒤',21)+stack(step.before,186,true)+label(373,134,'→',28)+stack(step.after,560,false)
 }
 function sheet(a){
  const h=120+280*a.steps.length
  let html=label(28,42,a.name+'  /  접는 순서',25,ink,'start')+label(28,78,'A면에서 시작합니다. 주황은 움직이는 부분이고 파랑은 B면입니다.',19,line,'start')
  a.steps.forEach((s,i)=>{html+=`<g transform="translate(0 ${106+i*280})">${label(30,14,(i+1)+'. '+s.instruction,21,ink,'start')}<g transform="translate(0 40)">${stage(a,i)}</g></g>`})
  return svg(746,h,a.name+' 순서도',html)
 }
 return {plan,stage,sheet,svg,label,rect}
})()
const foldModes={surface:'리플렛 시안',use:'양면 전개도',both:'함께 보기'}
const foldKinds={design:'디자인 시안',sample:'전개도 설계',fix:'원고 점검'}
let foldGallery='surface',foldPair
const foldIntro=()=>`<div><strong>${group||'접지 기법 24편'}</strong><p>${group?'전개도에서 안으로 들어가는 면과 접는 방향을 살펴보세요.':'시안과 양면 전개도를 나란히 보고 한 단계씩 접어 보세요. 치수는 설명용 예시입니다.'}</p></div>${button('guide','folding','두 기법 비교','두 기법 비교 '+icon('arrow'))}`
const foldPicker=()=>`<select id="foldGallery" aria-label="기법 도판 보기">${Object.entries(foldModes).map(([k,v])=>`<option value="${k}" ${foldGallery===k?'selected':''}>${v}</option>`).join('')}</select>`
function foldFrame(a,mode='surface',zoomable=false){
 const shots=mode==='both'?['surface','use']:[mode]
 return `<span class="txPhotos ${mode}">${shots.map(v=>{
  const src=v==='use'?a.applied:a.src,label=v==='use'?a.name+' 양면 전개도':a.use
  const img=`<img src="${src}" alt="${esc(v==='use'?label+' · '+a.structure:label)}" loading="${zoomable?'eager':'lazy'}" width="492" height="492">`
  return zoomable?`<button data-action="zoom" data-id="${a.id}" aria-label="${label} 확대">${img}<span>${label} ${icon('zoom')}</span></button>`:img
 }).join('')}</span>`
}
const foldStudio=(()=>{
 let mode='both',kind='design',subject='',drafts={}
 const source=a=>`<a class="pmLink" href="${esc(a.source)}" target="_blank" rel="noopener noreferrer">${esc(a.org)} ↗</a>`
 const views=()=>colorSwitch('fdView',Object.entries(foldModes),mode,'이미지 보기')
 const field=ph=>`<label class="txField">적용 대상<input id="fdSubject" maxlength="80" placeholder="${ph}" value="${esc(subject)}" autocomplete="off"></label>`
 const swatches=a=>`${infoSwatches(a)}<small>리플렛에 적용한 화면용 배색입니다.</small>`
 const dims=a=>`${a.size.w} × ${a.size.h} → ${a.closed.w} × ${a.closed.h} mm`
 const file=(a,path,title)=>`<a download="${path.split('/').pop()}" href="${globalThis.foldDownloads?.[path]||path}">${title} ↓</a>`
 function renderStep(i){
  const a=current
  $('#fdStep').innerHTML=`<div aria-live="polite"><b>${i+1} / ${a.steps.length}　${a.steps[i].instruction}</b></div><svg viewBox="0 0 746 225" role="img" aria-label="${a.steps[i].instruction} 접은 후 ${[...new Set(foldGeometry.visible(a.steps[i].after).map(b=>foldGeometry.face(b.t)))].join(' ')}">${foldDraw.stage(a,i)}</svg>`
  document.querySelectorAll('[data-action=fdStep]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 }
 function detailView(a,heading){
  if(guideTab!=='folding'||!foldPair?.includes(a)){mode='both';subject=''}
  kind='design';drafts={}
  show(`<div class="drawingSheet info">
  <div class="tag">접지 기법　/　${a.group}</div>
  <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
  <div class="drawingControls">${views()}<button data-action="fdCompare">두 기법 비교 ↗</button></div>
  <div class="txStudy"><div>
  <div id="fdBoard">${foldFrame(a,mode,true)}</div>
  <small>AI로 만든 사진·삽화를 사용한 리플렛 시안입니다. 전개도는 면 배치용이며 실제 인쇄 치수는 제작처와 확인하세요.</small>
  <div class="brandFiles">${file(a,a.src,'시안 SVG')}${file(a,a.applied,'전개도 SVG')}${file(a,a.sheet,'순서도 SVG')}<button data-action="fdColors">배색 복사</button></div>
  <section class="txPalette fdFolds"><h4>접는 순서</h4>
  <div class="fdButtons">${a.steps.map((s,i)=>`<button data-action="fdStep" data-id="${i}" aria-label="${i+1}단계 보기">${i+1}단계</button>`).join('')}</div>
  <div id="fdStep"></div><small>A면을 위로 놓고 시작하세요. 주황색은 이번에 움직일 부분, 파란색은 B면입니다. 각 단계는 바로 앞 결과에서 이어집니다.</small></section>
  <section class="txPalette"><h4>시안 배색</h4>${swatches(a)}</section></div>
  <div class="mtNotes"><section><h4>접지의 특징</h4><p>${a.desc}</p></section>
  <section><h4>${a.use}에 적용하기</h4><p>${a.make}</p><p class="fdLabels">${foldLabels(a)}</p></section>
  <section><h4>펼침과 완성 크기</h4><p>${dims(a)}<br>${a.structure}</p><p>닫힌 정면　${a.front}<br>뒤표지　${a.back}</p><small>B면은 좌우로 뒤집어 봅니다. A1과 B1은 같은 칸의 앞뒤입니다. 주황색 칸은 닫았을 때 일부라도 보이는 면입니다.</small></section>
  <section><h4>모형에서 확인할 것</h4><p>${a.orientation} ${a.check}</p></section>
  <section><h4>관련 사례와 제작 자료</h4>${source(a)}</section></div></div>
  <div class="typeInfo brandInfo"><div class="txOptions"><h4>제작 방향</h4>
  ${colorSwitch('fdKind',Object.entries(foldKinds),kind,'프롬프트 종류')}
  ${field(a.use)}<small id="fdTip"></small><button data-action="fdReset" id="fdReset" hidden>편집 내용 대신 현재 설정 적용</button></div>
  <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="11"></textarea>
  <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail FD')
  renderStep(0)
  $('#prompt').oninput=()=>{drafts[kind]=$('#prompt').value;$('#fdReset').hidden=false}
  refresh()
 }
 function refresh(){
  $('#prompt').value=drafts[kind]??foldPrompt(current,kind,subject)
  $('#fdReset').hidden=drafts[kind]===undefined
  $('#fdTip').textContent=kind==='design'?'대상을 바꾸면 프롬프트에 반영됩니다. 직접 편집한 문장은 유지됩니다.':kind==='sample'?'원하는 규격과 내용을 적어 양면 배치안을 요청하세요.':'원고와 인쇄소의 작업 지침을 함께 첨부하세요.'
 }
 function guide(start){
  const a=get(start)||foldPair?.[0]||foldLibrary.find(x=>x.group===group)||foldLibrary[0]
  const b=start?get(a.peer):foldPair?.[1]||get(a.peer)
  if(!start&&!foldPair){mode=foldGallery;subject=''}
  const pick=(v,i)=>`<select id="fd${i}" aria-label="비교 기법 ${i}">${foldLibrary.map(t=>`<option value="${t.id}" ${v===t?'selected':''}>${t.name}</option>`).join('')}</select>`
  return `<h3>두 기법 비교</h3><p>같은 대상에 서로 다른 기법을 적용하는 비교 프롬프트를 만들어 보세요. 도판을 누르면 해당 항목이 열립니다.</p>
  <div class="txLab">${views()}<div class="ptPick">${pick(a,1)}${pick(b,2)}</div><div id="fdPair"></div>
  ${field('예) 미술관 안내지')}<div class="brandFiles"><button data-action="fdCopy">비교 프롬프트 복사</button><span id="fdStatus" aria-live="polite"></span></div></div>`
 }
 function compare(){
  foldPair=[$('#fd1').value,$('#fd2').value].map(get)
  $('#fdPair').innerHTML=foldPair.map(a=>`<div><button data-action="detail" data-id="${a.id}">${foldFrame(a,mode)}<b>${a.name} ↗</b></button><p>${a.desc}</p><p><strong>접는 순서</strong><br>${a.steps.map((s,i)=>`${i+1}. ${s.instruction}`).join('<br>')}</p><p>${dims(a)}</p>${infoSwatches(a)}<p>검수 · ${a.check}</p>${source(a)}</div>`).join('')
  const same=foldPair[0]===foldPair[1]
  $('#fdStatus').textContent=same?'서로 다른 두 기법을 선택해 주세요.':''
  $('[data-action=fdCopy]').disabled=same
 }
 function change(el){
  if(el.id!=='fdSubject'){compare();return}
  subject=el.value.trim()
  if($('#prompt'))refresh()
 }
 function handle(key,id,b){
  if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
  if(key==='fdStep'){renderStep(Number(id));return}
  if(key==='fdView'){
   mode=id
   if($('#fdPair'))compare()
   else $('#fdBoard').innerHTML=foldFrame(current,mode,true)
  }
  if(key==='fdKind'){kind=id;refresh()}
  if(key==='fdReset'){delete drafts[kind];refresh()}
  if(key==='fdColors')copy(current.colors.join(' '),'배색을 복사했어요.')
  if(key==='fdCompare')openGuide('folding',current.id)
  if(key==='fdCopy')copy(`‘${subject||'미술관 안내지'}’에 두 기법을 각각 적용한 시안을 같은 크기로 나란히 만들어줘. 판형, 카메라 각도, 배경과 광원 위치는 고정해줘.
${foldPair.map((a,i)=>`${i+1}안 · ${a.name} (${a.en}) — ${foldSpecs(a)} ${a.check}`).join('\n')}
두 예시의 펼침 크기가 다르면 비율을 유지하며 비교용으로 맞춰줘. 표지를 열 때 먼저 보이는 정보, 펼쳐야 보이는 정보와 휴대성을 비교하고 종이 모형으로 확인할 항목을 정리해줘.`)
 }
 return {detail:detailView,guide,compare,handle,change}
})()
