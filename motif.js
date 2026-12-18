'use strict'
const motifModes={art:'무늬',product:'제품 적용',tile:'타일 한 장'}
const motifPalettes={'기본 배색':null,'먹과 미색':['F2ECD9','282826','7F756A','A49680','5C6257'],'인디고':['162B4D','E8E4D4','699AC0','4A7098','B2B9CF'],'포레스트':['15392F','D7DB8A','5BAA86','EDAF77','F6F2CE'],'테라코타':['FAE6D0','A13323','E59551','315855','C86750']}
function motifPrompt(a,colors=a.colors,scale=100,product=a.product){
 return `${a.name}(${a.en})의 특징을 살린 독자적인 반복 무늬와 ${motifProducts[product]} 적용 시안을 만들어줘.
핵심 모티프는 ${a.subject}. ${a.make}
바탕은 ${colors[0]}, 나머지 색은 ${colors.slice(1).join(' ')}을 사용해줘.${colors===a.colors?' '+a.tone:''}
원본 타일의 가로세로 비율은 ${[28,30].includes(a.no)?'20:23':'1:1'}. 경계를 넘어간 모양은 맞은편에서 정확히 이어지게 해줘. 제품 위에서 타일 한 폭은 제품 너비의 약 ${Math.round(70.8/[224,243,166,192][product]*scale)}%가 되게 해줘.
글자와 로고 없이 평면 타일, 반복을 확인할 수 있는 넓은 무늬, 제품 적용 예시를 각각 보여줘. ${a.no===2||a.no===31?'직조의 질감은 평면 그래픽으로 해석해줘.':''}`
}
const motifLibrary=motifRows.map(([group,name,en,tags,subject,desc,make,tone,org,look,palette,product,peer,layout],i)=>{
 const a={id:'PM'+(i+1),no:i+1,name,en,subject,desc,make,tone,org,look,source:motifSources[i],group:motifGroups[group],colors:palette.split(' ').map(c=>'#'+c),product:+product,peer:'PM'+peer,layout:'PT'+layout,site:motifProducts[product],use:motifProducts[product]}
 a.prompt=motifPrompt(a)
 a.tags=[tags,org,look,subject,tone,'무늬 모티프 패턴 종류 textile pattern design 텍스타일 문양'].join(' ')
 a.mix=`${name}(${en})의 특징을 담아줘. ${make} ${tone}`
 a.fix=`내 ${name} 시안에서 ‘${subject}’의 특징이 읽히는지 검토해줘. ${desc} 이 기준에 따라 멀리서 본 실루엣과 확대했을 때의 세부, 연결부에 생긴 빈틈을 살피고 구체적인 수정 순서를 알려줘.`
 return a
})
atlas.items.push(...motifLibrary)
let motifGallery='art',motifPair
const motifIntro=()=>`<div><strong>${group||'패턴 종류 32편'}</strong><p>무늬를 골라 모티프와 실제 사례를 살펴보세요. 제품 적용에서는 같은 무늬를 네 가지 소품에 입혀 볼 수 있습니다.</p></div>${button('guide','motifs','두 패턴 비교','두 패턴 비교 '+icon('arrow'))}`
const motifPicker=()=>`<select id="motifGallery" aria-label="패턴 종류 보기">${Object.entries(motifModes).map(([k,v])=>`<option value="${k}" ${motifGallery===k?'selected':''}>${v}</option>`).join('')}</select>`
const motifStudio=(()=>{
 let mode,product,scale,theme,custom
 function reset(a){mode=motifGallery;product=a.product;scale=100;theme='기본 배색'}
 const colors=a=>motifPalettes[theme]?.slice(0,a.colors.length).map(x=>'#'+x)||a.colors
 const image=a=>motifArt.frame(a,mode,colors(a),scale,product)
 const prompt=a=>motifPrompt(a,colors(a),scale,product)
 const options=(list,value)=>list.map(v=>`<option ${v===value?'selected':''}>${v}</option>`).join('')
 const controls=()=>`<div class="ptTools">${colorSwitch('motifView',Object.entries(motifModes),mode,'패턴 보기')}
 <div class="ptAdjust"><label>제품<select id="pmProduct">${options(motifProducts,motifProducts[product])}</select></label>
 <label>배색<select id="pmColor">${options(Object.keys(motifPalettes),theme)}</select></label>
 <label>크기<input type="range" id="pmScale" min="60" max="170" step="5" value="${scale}"><output for="pmScale">${scale}%</output></label></div></div>`
 const source=a=>`<a class="pmLink" href="${esc(a.source)}" target="_blank" rel="noopener noreferrer">${esc(a.org)} ↗</a>`
 function redraw(){
  const pair=$('#pmPair')
  $('.ptAdjust output').textContent=scale+'%'
  $('#pmScale').disabled=mode==='tile'
  panel.querySelectorAll('[data-action=motifView]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.id===mode))
  if(pair){
   motifPair=[$('#pmA').value,$('#pmB').value].map(get)
   pair.innerHTML=motifPair.map(a=>`<div><button data-action="detail" data-id="${a.id}">${image(a)}<b>${a.name} ↗</b></button>
   <p>${a.subject}</p>${infoSwatches({colors:colors(a)})}<p>${a.desc}</p>${source(a)}</div>`).join('')
   const same=motifPair[0]===motifPair[1]
   $('#pmStatus').textContent=same?'서로 다른 무늬를 선택하세요.':'같은 제품에 두 무늬를 적용해 보세요. 기본 배색을 다른 팔레트로 바꾸면 양쪽에 같은 색을 사용합니다.'
   $('[data-action=motifCopy]').disabled=same
  }else{
   $('#pmBoard').innerHTML=image(current)
   $('#pmHint').textContent=mode==='tile'?'안내선 없이 상하좌우로 반복되는 원본입니다. 타일 자체는 크기 설정과 무관합니다.':mode==='product'?motifProducts[product]+'에 적용한 창작 예시입니다.':'새로 그린 반복 무늬입니다. 실제 사례는 자료 링크에서 확인하세요.'
   $('#pmChips').innerHTML=infoSwatches({colors:colors(current)})
   $('#pmTone').textContent=theme==='기본 배색'?current.tone:theme+' 응용 배색 · 첫 번째 색을 바탕으로 씁니다.'
  }
 }
 function change(el){
  if(['pmProduct','pmColor','pmScale'].includes(el.id)){
   if(el.id==='pmProduct')mode='product'
   product=$('#pmProduct').selectedIndex;theme=$('#pmColor').value;scale=Number($('#pmScale').value)
   if($('#prompt')){
    if(!custom)$('#prompt').value=prompt(current)
    else $('#pmRefresh').hidden=false
   }
  }
  redraw()
 }
 function detailView(a,heading){
  if(guideTab!=='motifs'||!motifPair?.includes(a))reset(a)
  custom=false
  show(`<div class="drawingSheet info"><div class="tag">패턴 종류　/　${a.group}</div>
  <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
  <div class="drawingControls"><span>${a.subject}</span><button data-action="motifCompare">두 패턴 비교 ↗</button></div>
  <div class="mtStudy"><div>${controls()}<div id="pmBoard"></div><small id="pmHint"></small>
  <div class="brandFiles"><button data-action="motifSave" data-id="svg">타일 SVG ↓</button><button data-action="motifSave" data-id="png">타일 PNG ↓</button><button data-action="motifSave" data-id="product">제품 PNG ↓</button><button data-action="motifColors">배색 복사</button></div></div>
  <div class="mtNotes"><section><h4>특징과 모티프</h4><p>${a.desc}</p></section>
  <section><h4>실제 디자인 사례</h4>${source(a)}<p>${a.look}</p></section>
  <section><h4>만드는 순서</h4><p>${a.make}</p></section>
  <section><h4>시안 배색</h4><p id="pmTone"></p><div id="pmChips"></div></section>
  <section><button class="pmLink" data-action="motifLayout" data-id="${a.layout}">관련 배열　${get(a.layout).name} ↗</button></section></div></div>
  <div class="typeInfo brandInfo"><div>${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
  <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="11">${esc(prompt(a))}</textarea>
  <button id="pmRefresh" data-action="motifRefresh" hidden>현재 설정으로 편집 내용 덮어쓰기</button>
  <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div></div>`,heading,'detail PM')
  $('#prompt').oninput=()=>{custom=true}
  redraw()
 }
 function guide(start){
  const a=get(start)||motifPair?.[0]||motifLibrary.find(v=>v.group===group)||motifLibrary[0]
  const b=start?get(a.peer):motifPair?.[1]||get(a.peer)
  if(!start&&!motifPair)reset(a)
  const pick=(x,k)=>`<select id="pm${k}" aria-label="비교 패턴 ${k}">${motifLibrary.map(v=>`<option value="${v.id}" ${v===x?'selected':''}>${v.name}</option>`).join('')}</select>`
  return `<h3>패턴 종류 비교</h3><p id="pmStatus" aria-live="polite"></p><div class="pmLab">${controls()}<div class="ptPick">${pick(a,'A')}${pick(b,'B')}</div><div id="pmPair"></div><div class="brandFiles"><button data-action="motifCopy">비교 프롬프트 복사</button></div></div>`
 }
 async function save(kind){
  const isProduct=kind==='product'
  const xml=motifArt.svg(current,isProduct?'product':'tile',colors(current),scale,product)
  const link=document.createElement('a')
  link.download=code(current.id)+'-'+(isProduct?'product-'+(product+1)+'-'+scale:'tile')+(kind==='svg'?'.svg':'.png')
  let blob=new Blob([xml],{type:'image/svg+xml;charset=utf-8'})
  if(kind!=='svg'){
   const c=document.createElement('canvas'),img=new Image()
   img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml)
   await img.decode();c.width=img.naturalWidth;c.height=img.naturalHeight
   c.getContext('2d').drawImage(img,0,0)
   blob=await new Promise(resolve=>c.toBlob(resolve))
  }
  link.href=URL.createObjectURL(blob);link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 }
 function handle(key,id,b){
  if(key==='motifView'){mode=id;redraw()}
  if(key==='motifRefresh'){custom=false;$('#prompt').value=prompt(current);b.hidden=true}
  if(key==='motifSave')save(id).catch(()=>notify('이미지를 저장할 수 없습니다. 다시 시도해 주세요.'))
  if(key==='motifColors')copy(colors(current).join(' '),'배색을 복사했어요.')
  if(key==='motifLayout')detail(get(id),[current,get(id)])
  if(key==='motifCompare')openGuide('motifs',current.id)
  if(key==='motifCopy')copy('두 가지 무늬를 같은 제품과 구도에 적용해 나란히 보여줘. 모티프의 외곽선과 바탕의 여백이 어떻게 다른지 비교해줘.\n\n'+motifPair.map(prompt).join('\n\n'))
 }
 return {detail:detailView,guide,redraw,change,handle}
})()
