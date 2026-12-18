'use strict'
const formatStocks=[['국전지',636,939],['사륙전지',788,1091],['소형 예시',320,450],['대형 예시',1100,1500]]
const formatDim=(w,h)=>w+' × '+h+' mm'
const formatSize=a=>formatDim(a.w,a.h)
function formatCut(a,stock=a.stock,bleed=3,edge=5,dir='auto'){
 const [name,W,H]=formatStocks[stock],bw=a.w+bleed*2,bh=a.h+bleed*2
 function grid(x,y,rotated){
  const cols=Math.floor((W-2*edge)/x),rows=Math.floor((H-2*edge)/y)
  return {x,y,cols,rows,n:cols*rows,rotated,left:W-2*edge-cols*x,top:H-2*edge-rows*y}
 }
 const straight=grid(bw,bh,false),turned=grid(bh,bw,true)
 const best=dir==='auto'?(turned.n>straight.n?turned:straight):dir==='turn'?turned:straight
 const orientation=best.rotated?'90° 회전':'세로'
 const work=formatDim(bw,bh),sheet=name+' '+formatDim(W,H)
 const gridText=best.n?orientation+' · '+best.cols+'열 × '+best.rows+'행 = '+best.n+'장':'이 조건에서는 한 장도 들어가지 않습니다.'
 const spec=`${sheet}에서 사방 ${edge}mm를 비우고 한 변마다 도련 ${bleed}mm를 적용한다. 작업 크기는 ${work}. ${gridText}`
 const how=best.n?`① 원지의 사방 여백을 제외하고 ${best.x} × ${best.y} mm 작업 칸을 왼쪽 위부터 배치한다. ② 세로선을 따라 폭 ${best.x}mm의 띠 ${best.cols}개로 나눈다. ③ 각 띠를 ${best.y}mm 간격으로 ${best.rows}장씩 자른다. ${bleed?'④ 각 장 사방의 도련 '+bleed+'mm를 잘라낸다.':'도련이 없으므로 가장자리까지 인쇄할 때는 조건을 다시 확인한다.'}`:'원지 크기와 배치 방향을 바꿔 보세요. 필요한 도련이나 기계 여백은 인쇄소 확인 없이 줄이지 마세요.'
 return {...best,stock,bleed,edge,W,H,work,sheet,gridText,spec,how,straight:straight.n,turned:turned.n}
}
function formatPrompt(a,kind='design',subject='',c=formatCut(a)){
 const lead=`‘${subject||a.use}’의 완성 판형은 ${a.name} (${formatSize(a)}, 가로 × 세로)야.`
 const spec=`설명용 조건 — ${c.spec}
한 방향의 낱장 격자만 계산했어. 작업 칸에는 도련이 포함되고 추가 간격은 없어. 종이결, 물림, 색상표, 인쇄 가능 범위, 제본용 터잡기와 여분은 제작처와 별도로 확인해줘.`
 if(kind==='sample')return `${lead} 종이 재단 계획을 그려줘.
${spec}
원지와 유효 영역, 도련선과 최종 재단선을 구분해줘. 세로와 90° 회전 배치를 각각 계산해 열과 행, 남는 폭과 높이를 mm로 보여줘. ${c.n?'선택한 배치에서 띠를 자른 뒤 각 장을 다듬는 순서를 번호로 표시해줘.':'이 조건으로 들어가지 않는 이유와 더 큰 원지 대안을 알려줘.'}
${a.check} 책이라면 내지 한 쪽의 크기와 펼침, 표지 전체 크기를 구분하고 실제 생산 수량을 단정하지 마.`
 if(kind==='fix')return `${lead} 첨부한 원고를 이 치수와 대조해 점검해줘.
${spec}
${a.check}
PDF의 TrimBox와 BleedBox, 배경 연장, 안전 여백, 글자와 이미지의 실제 출력 크기를 확인해줘. 제본물이라면 안쪽 여백과 책등을 따로 검토해줘. 확인된 문제와 제작처 문의 사항을 분리하고 원고가 없으면 필요한 자료를 요청해줘.`
 return `${lead} 이 비율을 지켜 인쇄 디자인 시안을 만들어줘.
${a.desc}
${subject&&subject!==a.use?a.use+'에서 사용한 다음 구성을 새 주제에 맞춰 바꿔줘. ':''}${a.make}
화면용 배색 ${a.colors.join(' ')}. 타이포그래피와 여백의 수치를 제안하고 완성 모습과 재단선이 있는 작업 화면을 구분해 보여줘.
${spec}
${a.check}`
}
const formatLibrary=formatRows.map(([name,size,peer,use,title,word,tones,art,desc,make,check,tags],i)=>{
 const [w,h]=size.split(' ').map(Number),no=i+1,num='FM'+String(no).padStart(3,'0'),group=formatGroups[Math.floor(i/8)]
 const stock=w>780||h>1075?3:w>620||h>923||[3,4,5,6].includes(no)||i>=16?1:0
 const [org,source]=formatSources[i>=8?'size':no===1?'kr':'print']
 const a={name,w,h,no,num,id:'FM'+no,peer:'FM'+peer,use,title,word,colors:tones.split(' ').map(x=>'#'+x),art:+art,desc,make,check,group,stock,org,source,
  en:formatDim(w,h),site:use,src:'formats/'+num+'.svg',applied:'formats/'+num+'-cut.svg',sheet:'formats/'+num+'-compare.svg'}
 a.cut=formatCut(a)
 a.tags=[tags,title,word,a.colors.join(' '),'재단 도련 작업사이즈 인쇄물 판형 규격 paper size print format trim',a.cut.sheet,w+'x'+h,h+'x'+w,group.includes('ISO')&&i<16?'ISO '+name:''].join(' ')
 a.prompt=formatPrompt(a);a.sample=formatPrompt(a,'sample');a.fix=formatPrompt(a,'fix')
 a.mix=`완성 크기를 ${name} ${a.en}로 계획해줘. ${make}`
 return a
})
atlas.items.push(...formatLibrary)
function formatMatch(a,terms){
 return terms.every(t=>{
  const s=t.replace(/[×*]/g,'x').replace(/mm/g,'')
  if(/^\d+$/.test(s))return [a.w,a.h,a.no].includes(Number(s))
  if(/^(?:iso|jis)?[ab]\d$/.test(s))return (a.name+' '+a.tags).toLowerCase().replace(/\s/g,'').includes(s)
  return a.search.includes(s)||a.search.includes(t)
 })
}
const formatDraw=(()=>{
 const ink='#132634',dim='#4a5862',blue='#134ec3',red='#b6370d'
 const rect=(x,y,w,h,fill,line='none',extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${line}" ${extra}/>`
 const txt=(x,y,t,size=22,color=ink,anchor='start',weight=650)=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${t}</text>`
 const svg=(title,body,h=800,bg='#f5f4ee')=>`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="${2*h}" viewBox="0 0 800 ${h}" role="img" aria-label="${title}" font-family="Arial, Apple SD Gothic Neo, Malgun Gothic, sans-serif"><title>${title}</title>${rect(0,0,800,h,bg)}${body}</svg>`
 function cut(a,c=a.cut){
  const {W,H,x,y,cols,rows,edge,bleed}=c
  const s=470/H,ox=45,oy=152
  let b=txt(40,56,a.name+'   /   낱장 재단',31)+txt(760,56,a.en,25,ink,'end')+txt(40,108,c.sheet,24,dim)
  b+=rect(ox,oy,W*s,H*s,'#dddcd5',ink)+rect(ox+edge*s,oy+edge*s,(W-2*edge)*s,(H-2*edge)*s,'#eeede6',dim,'stroke-dasharray="4 3"')
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   const l=ox+(edge+i*x)*s,t=oy+(edge+j*y)*s,r=bleed*s
   b+=rect(l,t,x*s,y*s,'#f8b48e',red,'stroke-width=".65"')+rect(l+r,t+r,x*s-2*r,y*s-2*r,i+j===0?'#2352b1':'#dce7ff',blue,'stroke-width=".8"')
  }
  const notes=[['완성 한 장',a.en],['도련 포함 · 사방 '+bleed+' mm',c.work],['원지 여백 · 사방 '+edge+' mm',formatDim(W-2*edge,H-2*edge)],['배치 방향별 수량','세로 '+c.straight+'장   /   회전 '+c.turned+'장'],['여백 제외 후 남는 폭 × 높이',c.n?formatDim(c.left,c.top):'배치 불가']]
  notes.forEach(([k,v],i)=>{b+=txt(435,177+i*95,k,21,dim)+txt(435,214+i*95,v,26)})
  b+=txt(40,685,c.n?c.gridText:'배치 불가 · 원지와 방향을 바꿔 보세요',30,blue)
  b+=txt(40,734,'파랑은 완성 면, 살구색은 도련, 회색은 여백과 자투리입니다.',20,ink)+txt(40,770,'낱장 단일 방향의 예시입니다. 실제 생산량은 인쇄소와 확인하세요.',19,dim)
  return svg(a.name+' 재단 배치',b)
 }
 function delta(a,b){
  const sign=n=>n>0?'+'+n:n<0?'−'+(-n):'0'
  return `${b.name} 기준　폭 ${sign(a.w-b.w)} mm　높이 ${sign(a.h-b.h)} mm　면적 ${sign(+((a.w*a.h/(b.w*b.h)-1)*100).toFixed(1))}%`
 }
 function compare(a,b){
  const s=425/Math.max(a.h,b.h),x=64,y=568
  const layer=(v,fill,color,line)=>rect(x,y-v.h*s,v.w*s,v.h*s,fill,color,'fill-opacity=".27" stroke-width="4" '+line)
  let t=txt(40,60,'판형 크기 비교',32)+txt(760,58,'같은 축척  /  왼쪽 아래 맞춤',22,dim,'end')
  t+=layer(b,'#feb488',red,'')+layer(a,'#69a5ff',blue,'stroke-dasharray="10 5"')
  for(const [i,v,c] of [[0,a,blue],[1,b,red]]){
   const yy=208+172*i
   t+=txt(440,yy,v.name,32,c)+txt(440,yy+43,v.en,28)+txt(440,yy+80,i?'주황 실선':'파랑 점선',21,c)
  }
  t+=txt(44,663,delta(a,b),24,ink)+txt(44,723,'두 판형의 비율만 비교합니다. 화면 크기는 실물과 다릅니다.',21,dim)
  return svg(a.name+' · '+b.name+' 크기 비교',t)
 }
 return {rect,txt,svg,cut,compare,delta}
})()
const formatModes={surface:'디자인 시안',use:'재단 배치도',both:'함께 보기'}
const formatKinds={design:'디자인 시안',sample:'재단 설계',fix:'원고 점검'}
let formatGallery='surface',formatPair
const formatIntro=()=>`<div><strong>${group||'인쇄물 판형과 규격 32편'}</strong><p>${group?'완성 치수와 재단 배치를 살펴보세요.':'가로 × 세로 mm 기준입니다. B판은 ISO와 JIS를 구분하고 국내 판형은 대표 치수를 실었습니다.'}</p></div>${button('guide','formats','두 판형 비교','두 판형 비교 '+icon('arrow'))}`
const formatPicker=()=>`<select id="formatGallery" aria-label="판형 도판 보기">${Object.entries(formatModes).map(([k,v])=>`<option value="${k}" ${formatGallery===k?'selected':''}>${v}</option>`).join('')}</select>`
function formatFrame(a,mode='surface',zoomable=false,custom=''){
 const shots=mode==='both'?['surface','use']:[mode]
 return `<span class="txPhotos ${mode}">${shots.map(v=>{
  const src=v==='use'?(custom||a.applied):a.src,label=v==='use'?a.name+' 재단 배치도':a.use
  const img=`<img src="${src}" alt="${esc(v==='use'?label+' · '+a.en:label)}" loading="${zoomable?'eager':'lazy'}" width="492" height="492">`
  return zoomable?`<button data-action="zoom" data-id="${a.id}" aria-label="${label} 확대">${img}<span>${label} ${icon('zoom')}</span></button>`:img
 }).join('')}</span>`
}
const formatStudio=(()=>{
 let mode='both',kind='design',subject='',drafts={}
 const source=a=>`<a class="pmLink" href="${esc(a.source)}" target="_blank" rel="noopener noreferrer">${esc(a.org)} ↗</a>`
 const views=()=>colorSwitch('fmView',Object.entries(formatModes),mode,'이미지 보기')
 const field=ph=>`<label class="txField">적용 대상<input id="fmSubject" maxlength="80" placeholder="${ph}" value="${esc(subject)}" autocomplete="off"></label>`
 const swatches=a=>`${infoSwatches(a)}<small>디자인 시안에 적용한 화면용 배색입니다.</small>`
 const data=xml=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml)
 const link=([label,url])=>`<a class="pmLink" href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
 const file=(name,path,label)=>`<a download="${name}.svg" href="${globalThis.formatDownloads?.[path]||path}">${label} SVG ↓</a>`
 const settings=a=>`<div class="fmInputs">
 <label>원지 크기<select id="fmStock">${formatStocks.map(([name,w,h],i)=>`<option value="${i}" ${i===a.stock?'selected':''}>${name} ${w} × ${h}</option>`).join('')}</select></label>
 <label>배치 방향<select id="fmDir"><option value="auto">더 많이 들어가는 방향</option><option value="straight">세로</option><option value="turn">90° 회전</option></select></label>
 ${[['fmBleed','도련 · 사방',[0,1,2,3,4,5],3],['fmEdge','원지 여백 · 사방',[0,3,5,8,10,12,15,20],5]].map(([id,title,opts,value])=>`<label>${title}<select id="${id}">${opts.map(n=>`<option value="${n}" ${n===value?'selected':''}>${n} mm</option>`).join('')}</select></label>`).join('')}</div>`
 let cut,custom
 function redraw(){
  const a=current
  cut=formatCut(a,+$('#fmStock').value,+$('#fmBleed').value,+$('#fmEdge').value,$('#fmDir').value)
  custom=cut.stock===a.stock&&cut.bleed===3&&cut.edge===5&&$('#fmDir').value==='auto'?'':data(formatDraw.cut(a,cut))
  $('#fmBoard').innerHTML=formatFrame(a,mode,true,custom)
  $('#fmFiles').innerHTML=file(a.num,a.src,'시안')+file(a.num+'-cut',custom||a.applied,'재단도')+file(a.num+'-compare',a.sheet,'크기 비교')+'<button data-action="fmColors">배색 복사</button>'
  $('#fmSummary').innerHTML=`<strong>${cut.gridText}</strong><p>작업 크기 ${cut.work}<br>세로 ${cut.straight}장 · 회전 ${cut.turned}장</p><p>${cut.how}</p>`
  refresh()
 }
 function detailView(a,heading){
  if(guideTab!=='formats'||!formatPair?.includes(a)){mode='both';subject=''}
  kind='design';drafts={}
  show(`<div class="drawingSheet info">
  <div class="tag">인쇄물 판형과 규격　/　${a.group}</div>
  <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
  <div class="drawingControls">${views()}<button data-action="fmCompare">두 판형 비교 ↗</button></div>
  <div class="txStudy"><div>
  <div id="fmBoard">${formatFrame(a,mode,true)}</div>
  <small>일부 시안은 AI 이미지에 그래픽과 글자를 더한 예시입니다. 도판을 눌러 확대하세요.</small>
  <div id="fmFiles" class="brandFiles"></div>
  <section class="txPalette"><h4>낱장 재단 계산기</h4>${settings(a)}
  <div id="fmSummary" aria-live="polite"></div><small>원지 한 장에 같은 방향으로 놓은 예시입니다. 낱장마다 도련을 포함하고 추가 간격은 두지 않았습니다. 물림과 인쇄 가능 범위, 종이결, 제본용 터잡기와 손실분은 제작처에 확인하세요.</small></section>
  <section class="txPalette"><h4>시안 배색</h4>${swatches(a)}</section></div>
  <div class="mtNotes"><section><h4>판형의 특징</h4><p>${a.desc}</p></section>
  <section><h4>${a.use}에 적용하기</h4><p>${a.make}</p></section>
  <section><h4>크기 비교</h4><button class="fmScale" data-id="${a.id}" data-action="zoom" aria-label="비교 도판 확대"><img src="${a.sheet}" alt="${formatDraw.delta(a,get(a.peer))}"></button>
  <p>${formatDraw.delta(a,get(a.peer))}</p><button class="fmMore" data-action="fmCompare">다른 판형과 비교 ↗</button></section>
  <section><h4>제작 전 확인할 것</h4><p>${a.check}</p></section>
  <section><h4>규격과 제작 참고 자료</h4>${source(a)}${link(a.no===1?formatSources.print:formatSources.kr)}${link(formatSources.trim)}</section></div></div>
  <div class="typeInfo brandInfo"><div class="txOptions"><h4>제작 방향</h4>
  ${colorSwitch('fmKind',Object.entries(formatKinds),kind,'프롬프트 종류')}
  ${field(a.use)}<small id="fmTip"></small><button data-action="fmReset" id="fmReset" hidden>편집 내용 대신 현재 설정 적용</button></div>
  <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="11"></textarea>
  <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail FM')
  redraw()
  $('#prompt').oninput=()=>{drafts[kind]=$('#prompt').value;$('#fmReset').hidden=false}
  refresh()
 }
 function refresh(){
  $('#prompt').value=drafts[kind]??formatPrompt(current,kind,subject,cut)
  $('#fmReset').hidden=drafts[kind]===undefined
  $('#fmTip').textContent=kind==='design'?'대상이나 재단 조건을 바꾸면 프롬프트에 반영됩니다. 직접 편집한 문장은 유지됩니다.':kind==='sample'?'선택한 원지와 도련을 기준으로 재단 순서를 요청합니다.':'원고와 인쇄소의 작업 지침을 함께 첨부하세요.'
 }
 function guide(start){
  const a=get(start)||formatPair?.[0]||formatLibrary.find(x=>x.group===group)||formatLibrary[0]
  const b=start?get(a.peer):formatPair?.[1]||get(a.peer)
  if(!start&&!formatPair){mode=formatGallery;subject=''}
  const pick=(v,i)=>`<select id="fm${i}" aria-label="비교 판형 ${i}">${formatLibrary.map(t=>`<option value="${t.id}" ${v===t?'selected':''}>${t.name} · ${t.en}</option>`).join('')}</select>`
  return `<h3>두 판형 비교</h3><p>같은 대상에 서로 다른 판형을 적용하는 비교 프롬프트를 만들어 보세요. 도판을 누르면 해당 항목이 열립니다.</p>
  <div class="txLab">${views()}<div class="ptPick">${pick(a,1)}${pick(b,2)}</div><div id="fmDelta" aria-live="polite"></div><div id="fmPair"></div>
  ${field('예) 현대미술 도록')}<div class="brandFiles"><button data-action="fmCopy">비교 프롬프트 복사</button><span id="fmStatus" aria-live="polite"></span></div></div>`
 }
 function compare(){
  formatPair=[$('#fm1').value,$('#fm2').value].map(get)
  const [a,b]=formatPair
  const chart=formatDraw.compare(a,b)
  $('#fmDelta').innerHTML=`<div class="fmScale">${chart}</div><b>${formatDraw.delta(a,b)}</b> ${file(a.num+'-'+b.num,data(chart),'비교도') }`
  $('#fmPair').innerHTML=formatPair.map(a=>`<div><button data-action="detail" data-id="${a.id}">${formatFrame(a,mode)}<b>${a.name} · ${a.en} ↗</b></button><p>${a.desc}</p><p>${a.cut.sheet}<br>${a.cut.gridText}</p>${infoSwatches(a)}<p>검수 · ${a.check}</p>${source(a)}</div>`).join('')
  const same=formatPair[0]===formatPair[1]
  $('#fmStatus').textContent=same?'서로 다른 두 판형을 선택해 주세요.':''
  $('[data-action=fmCopy]').disabled=same
 }
 function change(el){
  if(el.closest('.fmInputs')){redraw();return}
  if(el.id!=='fmSubject'){compare();return}
  subject=el.value.trim()
  if($('#prompt'))refresh()
 }
 function handle(key,id,b){
  if(b.closest('.colorSwitch'))b.closest('.colorSwitch').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
  if(key==='fmView'){
   mode=id
   if($('#fmPair'))compare()
   else $('#fmBoard').innerHTML=formatFrame(current,mode,true,custom)
  }
  if(key==='fmKind'){kind=id;refresh()}
  if(key==='fmReset'){delete drafts[kind];refresh()}
  if(key==='fmColors')copy(current.colors.join(' '),'배색을 복사했어요.')
  if(key==='fmCompare')openGuide('formats',current.id)
  if(key==='fmCopy')copy(`‘${subject||'현대미술 도록'}’을 두 판형에 맞춰 각각 디자인해줘. 같은 내용과 이미지를 사용해 두 결과를 같은 축척으로 놓아줘.
${formatPair.map((a,i)=>`${i+1}안 · ${a.name} ${a.en} — ${a.cut.spec} ${a.check}`).join('\n')}
${formatDraw.delta(...formatPair)}
가독성과 휴대성, 여백과 행 길이를 비교하고 판형별 추천 용도를 설명해줘. 낱장 배치는 참고용이니 필요하면 같은 원지와 도련으로 다시 계산해줘. 제본물은 실제 터잡기에 필요한 사양을 별도로 정리해줘.`)
 }
 return {detail:detailView,guide,compare,handle,change}
})()
