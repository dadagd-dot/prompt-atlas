'use strict'
// The original diagram renderers remain responsible for analysis, editing and exports.
const photoAtlas=(()=>{
 const prompts={
  "V33": "전시장 02홀 입구를 보행자 눈높이에서 촬영한 듯한 가로 3:2 건축 사진을 만들어줘. 코발트색 벽 한 면에 흰 숫자 02와 HALL을 크게 넣고, 민트색 파동 세 줄을 돌출된 기둥의 모서리에 맞춰 이어줘. 오른쪽 입구를 향한 흰 화살표와 SWELL 표식을 분리해 배치해줘. 바닥의 약한 반사, 천장의 조명과 지나가는 한 사람의 움직임으로 공간의 크기를 보여줘.",
  "V34": "낮에 가로수 그늘이 드리운 보도에서 초록결 매장의 공사 가림막을 정면으로 찍은 듯한 가로 3:2 사진을 만들어줘. 연두와 짙은 녹색의 수직 패널을 교차하고 양 끝에 잎 심벌과 초록결을 반복해줘. 가운데 출입문에는 큰 잎만 놓고 좌우 판에 “Grow with us.”와 “곧 문을 열어요”를 따로 새겨줘. 문틈, 경첩, 위쪽 비계와 보행자를 자연스럽게 담아줘.",
  "V35": "골이 진 회색 창고 벽 앞에 오른쪽을 향해 정차한 짙은 녹색 배송 밴을 수평으로 촬영한 가로 3:2 광고 사진을 만들어줘. 차체 전체와 타이어 접지면을 담고 후방에 노란 면과 연두 사선을 둘러줘. 옆문에는 화살표 심벌과 Porter를 크게, 그 아래 CITY DELIVERY / 07을 작게 넣어줘. 차체의 이음매와 손잡이를 피하고 래핑 필름의 반사와 곡면을 살려줘."
}
 const locations={
  V33:[
   [20,14,'홀 번호','먼저 보이는 02는 한쪽 벽 안에 넣어 모서리에서 숫자가 잘리지 않게 했다.'],
   [61,34,'기둥의 이음','세 줄의 파동이 기둥의 앞면과 옆면을 지난다. 벽을 펼쳐 선의 높이와 간격을 대조한다.'],
   [83,71,'입구 방향','파동이 직선으로 바뀐 뒤 화살표가 실제 출입구 쪽을 가리킨다.']
  ],
  V34:[
   [10,34,'상호 반복','어느 쪽에서 걸어와도 상호를 발견할 수 있게 가림막 양쪽 끝에 같은 표식을 두었다.'],
   [56,64,'출입문','자주 움직이는 문에는 독립된 잎 그림만 둔다. 문을 열어도 핵심 문구가 잘리지 않는다.'],
   [74,61,'개점 안내','짧은 한글 문구를 짙은 녹색 판 한 장에 모았다. 지나가는 사람의 눈높이에서 글줄을 확인한다.']
  ],
  V35:[
   [18,43,'후방 색띠','노란 면과 밝은 사선을 차량 뒤쪽에 모아 멀리서도 색의 방향을 읽게 했다.'],
   [50,32,'측면 로고','가장 넓은 적재함 패널에 심벌과 이름을 배치한다. 문을 열었을 때와 닫았을 때를 따로 점검한다.'],
   [55,63,'차량 번호','가까이에서 읽는 배송 문구와 식별 번호는 로고 아래에 작게 놓고 바퀴와 손잡이를 피한다.']
  ]
 }
 const src=a=>'photos/'+code(a.id)+'.jpg'
 const fieldImg=a=>`<img class="locationImage" loading="lazy" width="1536" height="1024" src="${src(a)}" alt="${esc(a.name+' · '+a.brand+' '+a.use+' 실사풍 창작 시안')}">`
 function fieldPreview(a){
  const pins=locations[a.id]
  return `<div class="spImage spPlain" id="locationBoard"><button data-action="zoom" data-id="${a.id}" aria-label="${a.name} 실사 시안 확대">${fieldImg(a)}${icon('zoom')}</button>${pins.map(([x,y,t],i)=>`<button class="spPin" style="left:${x}%;top:${y}%" data-action="locationPin" data-id="${i}" aria-pressed="false" aria-label="${t}">${i+1}</button>`).join('')}</div>
  <div class="locationCredit"><small>${a.brand} · AI로 만든 실사풍 시안</small><button data-action="locationPin" data-id="off" hidden>번호 숨기기</button></div>
  <div class="spActions">${pins.map(([,,t],i)=>`<button data-action="locationPin" data-id="${i}" aria-pressed="false"><b>0${i+1}</b>${t}</button>`).join('')}</div>
  <div class="idDesc"><h4>${a.name}　<span>${a.use}</span></h4><p id="locationRead" aria-live="polite">${a.desc}</p></div>`
 }
 function point(i){
  const off=i==='off'
  $('#locationBoard').classList.toggle('spPlain',off)
  $('#idPreview .locationCredit button').hidden=off
  for(const el of panel.querySelectorAll('[data-action=locationPin]:not([data-id=off])'))el.setAttribute('aria-pressed',el.dataset.id===i)
  $('#locationRead').textContent=off?current.desc:locations[current.id][+i][3]
 }
 // Media that already have a photographic surface, an archival scan or a location photograph.
 const existing=new Set('L AG TX PF PS BD IM IK CP MS CL SP'.split(' '))
 function kind(a){
  const k=a.cat,n=parseInt(a.id.replace(/^\D+/,''),10)
  if(locations[a.id])return 'location'
  if(existing.has(k)||(k==='MC'&&n<=8)||(k==='G'&&n>=145&&n<=168))return ''
  if(k==='K')return 'product'
  if(k==='PM'||k==='PT')return 'cloth'
  if(k==='W'||k==='DG')return 'laptop'
  if(['F','AN','GM','S','PX','EX'].includes(k))return 'display'
  if(k==='M')return 'phones'
  if(k==='E')return 'book'
  if(['U','LP','IS','X','Y','O','N','Z'].includes(k))return 'tablet'
  if(['R','H','Q'].includes(k))return 'poster'
  if(['PD','FD','FM'].includes(k))return 'proof'
  if(['V','B','DC','LC','CW','T','C','P','D'].includes(k))return 'card'
  return 'print'
 }
 const labels={location:'현장 시안',product:'제품 진열',cloth:'원단 견본',laptop:'노트북 화면',display:'벽면 디스플레이',phones:'휴대폰 화면',book:'책과 펼침면',tablet:'태블릿 화면',poster:'벽면 전시',proof:'인쇄 작업대',card:'인쇄 견본',print:'작품 인쇄물'}
 let enabled=true
 function standard(a){
  if(cat!==a.cat)return true
  const modes={V:identityGallery==='board',K:!netGallery,B:!logoGalleryMono,D:!galleryGrid,
   PM:motifGallery==='art',PT:patternGallery==='art',FD:foldGallery==='surface',FM:formatGallery==='surface',PD:prepressGallery==='surface',LC:wordingGallery==='surface',
   JP:japaneseGallery==='art',KR:koreanGallery==='art',VR:retroGallery==='art',DG:digitalGallery==='art',LP:polyGallery==='art',IS:isoGallery==='art',PX:pixelGallery==='art',
   GM:gameGallery==='art',AN:animGallery==='art',X:toonGallery==='art',O:stickerGallery==='finish',Y:characterGallery==='finish',Z:volumeGallery==='original',F:motionGallery==='poster',
   Q:campaignGallery==='original',U:socialGallery==='original',S:slideGallery==='original',J:infoGallery==='original',N:pictoGallery==='pair',M:mobileGallery==='original',
   W:webGallery==='original',E:editorialGallery==='original',R:posterGallery==='original'}
  return modes[cat]??(!atlasStudies[cat]||atlasStudies[cat].gallery==='surface')
 }
 const backdrops={product:[7,8],cloth:[4],laptop:[5],display:[6],phones:[2,0,1],book:[1,0,4],tablet:[2,0,1],poster:[3],proof:[9,0],card:[0,1,4,2],print:[4,0,1,3]}
 function scene(a,t){
  if(t==='location')return fieldImg(a)
  const n=parseInt(a.id.replace(/^\D+/,''),10)
  const bg=backdrops[t],index=bg[(n-1)%bg.length]
  const image=(url,alt=a.name)=>`<img src="${esc(url)}" alt="${esc(alt)}" loading="lazy">`
  let art,ratio
  if(t==='phones')art=a.screens.map(s=>`<span class="onPhone" style="aspect-ratio:${s.w}/${s.h}">${image(s.src,s.label)}</span>`).join('')
  else if(t==='book')art=a.pages.map(p=>`<span class="onPage" style="aspect-ratio:${p.ratio}">${image(p.img)}</span>`).join('')
  else if(t==='product')art=packArt.studio(a,-1,true)
  else if(a.cat==='W')art=image(a.screens[0].src,a.site)
  else if(a.cat==='R'||['J','Q','S','U'].includes(a.cat)){art=image(a.img||a.src);ratio=a.w/a.h}
  else if(a.cat==='N')art=pictoArt.plate(a,'final')
  else if(a.cat==='F')art=motionPlate(a)
  else{
   art=media(a)
   ratio={B:1.6,V:1.6,D:1.6,T:720/460,P:360/220,KR:1.25,JP:1.25,VR:1.25,LP:1.25,IS:1.25,Z:1.25,X:4/3,O:1.25,Y:1.25}[a.cat]
  }
  const spread=t==='book'?a.pages.reduce((w,p)=>w+p.ratio,0):0
  const angle=[-3,2,-1.5,3.5,-2,1][n%6]
  const width=ratio?Math.min(79,ratio*55):74
  const height=ratio?width*1.5/ratio:82
  return `<span class="scenePhoto scene-${t}" style="--scene:url('photos/scene${index}.webp');--turn:${angle}deg;--spread-width:${spread};--pw:${width}%;--ph:${height}%"><span class="sceneObject">${art}</span></span>`
 }
 function card(a){
  const t=kind(a)
  return enabled&&t&&standard(a)?scene(a,t):originalCardArt(a)
 }
 // Fit the photographed sheet to each original without cropping its edges.
 document.addEventListener('load',event=>{
  const img=event.target
  if(!img.matches?.('.sceneObject>img'))return
  const frame=img.closest('.scenePhoto')
  if(frame.matches('.scene-display,.scene-laptop'))return
  const r=img.naturalWidth/img.naturalHeight
  if(!Number.isFinite(r)||!r)return
  const width=frame.matches('.scene-tablet')?Math.min(74,r*52):Math.min(79,r*55)
  frame.style.setProperty('--pw',width+'%')
  frame.style.setProperty('--ph',width*1.5/r+'%')
 },true)
 function feature(a){
  const hero=$('#feature'),type=kind(a)
  hero.querySelector('.featureArt')?.remove()
  if(type&&type!=='location'&&enabled){
   hero.style.setProperty('--art','none')
   hero.insertAdjacentHTML('afterbegin',`<div class="featureArt" aria-hidden="true">${scene(a,type)}</div>`)
  }else hero.style.setProperty('--art','url("'+(type==='location'?src(a):a.src)+'")')
 }
 function filters(){
  if(!results.some(a=>kind(a)&&standard(a)))return
  const filters=$('#filters')
  filters.insertAdjacentHTML('afterbegin',`<label class="photoMode">예시<select id="photoMode" aria-label="예시 표현 방식"><option value="photo" ${enabled?'selected':''}>실사 적용</option><option value="original" ${enabled?'':'selected'}>원본 도판</option></select></label>`)
  $('#photoMode').onchange=e=>{enabled=e.target.value==='photo';feature(get(slides[slide]));render(false);$('#photoMode')?.focus()}
 }
 function block(a){
  const t=kind(a)
  if(!t||t==='location'||a.cat==='EX')return
  const before=panel.querySelector('.detailBody>.visual')
  const title=panel.querySelector('.drawingSheet>h3,.typeSheet>h3')
  if(!before&&!title)return
  const html=`<details class="sceneDetail" ${enabled&&standard(a)?'open':''}><summary>실사 적용　<small>${labels[t]} · AI 배경 목업</small></summary>
  <button class="sceneEnlarge" data-action="sceneZoom" aria-label="${esc(a.name)} 실사 목업 확대">${scene(a,t)}${icon('zoom')}</button></details>`
  if(before)before.insertAdjacentHTML('afterbegin',html)
  else title.insertAdjacentHTML('afterend',html)
 }
 function enlarge(){
  zoom.innerHTML=button('shrink','','확대 닫기',icon('close'),'icon')+`<figure class="sceneZoom">${scene(current,kind(current))}<figcaption>${esc(current.name)} · AI 배경에 원본을 적용한 목업</figcaption></figure>`
  zoom.showModal()
  motionStills(zoom)
 }
 return {prompts,kind,card,feature,filters,fieldPreview,point,src,block,enlarge,get enabled(){return enabled}}
})()
