'use strict'
const $ = s => document.querySelector(s)
const icons = {
 book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
 bookmark:'<path d="M5 4a1.5 1.5 0 0 1 1.5-1.5h11A1.5 1.5 0 0 1 19 4v17l-7-4.6L5 21Z"/>',
 layers:'<path d="m12 2 10 5-10 5L2 7ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1"/>',
 left:'<path d="M21 12H3m8-8-8 8 8 8"/>',right:'<path d="M3 12h18m-8-8 8 8-8 8"/>',
 arrow:'<path d="M5 19 19 5M5 5h14v14"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 grid:'<path fill="currentColor" stroke="none" d="M2 2h8.6v8.6H2zm11.4 0H22v8.6h-8.6zM2 13.4h8.6V22H2zm11.4 0H22V22h-8.6z"/>',
 list:'<path stroke-width="2.3" d="M2 5h20M2 12h20M2 19h20"/>',
 plus:'<path d="M12 4v16M4 12h16"/>',close:'<path d="M5 5l14 14M5 19 19 5"/>',check:'<path d="m3 12 6 6L21 6"/>',
 zoom:'<path d="M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6"/>'
}
const icon = k=>'<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[k]+'</svg>'
document.querySelectorAll('[data-icon]').forEach(n=>n.outerHTML=icon(n.dataset.icon))
const esc = s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const {items,guide}=atlas
const cats={A:'전체',L:'촬영·조명',IM:'인쇄 방식',IK:'인쇄 잉크',CW:'카피라이팅 기법',DC:'세계의 카드 스타일',IN:'장식 머리글자',MS:'중세 필사본 장식',CL:'서양 필사체와 캘리그래피',MC:'근현대 서양 캘리그래피',SP:'공간 디자인',EX:'영상 해설 스타일',LC:'리걸카피와 안내 문구',CP:'인쇄 색상 관리와 교정',PF:'인쇄·후가공',BD:'제본 기법',PS:'인쇄용 종이',FD:'접지 기법',FM:'인쇄물 판형과 규격',PD:'인쇄용 데이터 제작',TX:'텍스처와 질감',C:'컬러 배색',PM:'패턴 종류',PT:'패턴 배열',JP:'일본적 감성',KR:'한국적 감성',VR:'빈티지·레트로 감성',DG:'디지털 감성',AG:'아날로그 감성',LP:'로우폴리 디자인',IS:'아이소메트릭 디자인',PX:'픽셀 아트 디자인',GM:'게임 디자인',AN:'애니메이션 디자인',X:'웹툰 디자인',O:'이모티콘 디자인',Y:'캐릭터 디자인',Z:'3D 그래픽',F:'모션그래픽',Q:'광고 디자인',U:'SNS 콘텐츠',S:'프레젠테이션',J:'인포그래픽',N:'아이콘 디자인',M:'모바일 앱 UI/UX',W:'웹 디자인',E:'편집 디자인',R:'포스터 디자인',V:'브랜드 아이덴티티',K:'패키지 디자인',B:'로고 디자인',D:'레이아웃·그리드',T:'타이포그래피',I:'일러스트·회화',H:'디자인 사조',G:'그래픽 효과',P:'디자인 원리'}
const inCategory=(a,k)=>k==='A'||(k==='I'?artIDs.has(a.id):k==='T'?typeMap.has(a.id):a.cat===k)
const index = new Map(items.map(a=>[a.id,a]))
const get = id=>index.get(id)
const code = id=>id.replace(/\d+$/,n=>n.padStart(3,'0'))
const clean = s=>s.normalize('NFC').toLowerCase().replace(/[\s·_\-/]/g,'')
for(const a of items){
 a.cat=a.id.replace(/\d+$/,'')
 a.search=clean([a.id,code(a.id),a.name,a.en,cats[a.cat],a.group,a.period,typeMap.has(a.id)?'타이포그래피 typography':'',artIDs.has(a.id)?'일러스트 회화 illustration painting':'',a.tags,a.mix,a.desc,a.prompt,a.use,a.short,a.how,a.base,a.bands].join(' '))
}
function read(key,fallback) {
 try{return JSON.parse(localStorage.getItem('pa.'+key))??fallback}catch{return fallback}
}
function write(key,value){
 try{localStorage.setItem('pa.'+key,JSON.stringify(value))}catch{notify('현재 화면에서만 변경 사항이 유지됩니다.')}
}
const saved=new Set(read('saved',[]).filter(get)), mix=new Set(read('mix',[]).filter(get))
let view=read('view','grid'), cat='A', group='', onlySaved=false, limit=32, results=[]
const panel=$('#panel'), zoom=$('#zoom'), query=$('#q')
const selection='H6 L45 V1 K1 C1 G13 I6 B9 D1 L14 T1 G141 I9 L66 H9 G181 I4 I16 T12 C24 D6 B3 V27 K4 G47 H1 G156 P12 L43 H12 G169 L23 G73 H14 L1 P8 G154 G33 H4 L40 G52 G194 H13 P16 L36 G110 L27 H15'.split(' ')
const indexedArt=[...artOrder,...items.filter(a=>!artOrder.includes(a))]
const order=Array.from(new Set([...selection.map(get),...items]))
let slide=0
const slides=['G154','V33','H6','V34','G148','V35','G13','H15']
let timer
function notify(message){
 clearTimeout(timer)
 const toast=$('#toast')
 ;(panel.open?panel:document.body).append(toast)
 toast.textContent=message
 toast.classList.add('show')
 timer=setTimeout(()=>toast.classList.remove('show'),1900)
}
async function copy(text,message='프롬프트를 복사했어요.'){
 if(!text.trim())return notify('복사할 문장을 입력해주세요.')
 try{await navigator.clipboard.writeText(text)}
 catch{
  const box=document.createElement('textarea')
  box.style.cssText='position:fixed;top:0;opacity:0'
  ;(panel.open?panel:document.body).append(box)
  box.value=text;box.select()
  let ok=false
  try{ok=document.execCommand('copy')}catch{}
  box.remove()
  if(!ok){
   $('#manual textarea').value=text;$('#manual').showModal();$('#manual textarea').select()
   return
  }
 }
 notify(message)
}
function button(action,id,label,content,cl=''){
 return `<button class="${cl}" data-action="${action}" data-id="${id}" title="${esc(label)}" aria-label="${esc(label)}">${content}</button>`
}
function saveBtn(a){return button('save',a.id,a.name+' 저장',icon('bookmark'),'save icon')}
function copyBtn(a){return button('copy',a.id,a.name+' 프롬프트 복사',icon('copy'),'copy icon')}
function addBtn(a,full=false){return button('add',a.id,a.name+' 조합에 담기',icon('plus'),'add '+(full?'full':'icon'))}
function sync(){
 $('#savedCount').textContent=saved.size
 $('#mixCount').hidden=!mix.size;$('#mixCount').textContent=mix.size
 $('#saved').setAttribute('aria-pressed',onlySaved)
 for(const b of document.querySelectorAll('.save,.add')){
  const save=b.classList.contains('save'),id=b.dataset.id,on=(save?saved:mix).has(id)
  b.setAttribute('aria-pressed',on)
  b.title=get(id).name+' '+(save?(on?'저장 취소':'저장'):(on?'조합에서 빼기':'조합에 담기'))
  b.setAttribute('aria-label',b.title)
  if(!save)b.innerHTML=icon(on?'check':'plus')+(b.classList.contains('full')?(on?'조합에 담김':'조합에 담기'):'')
 }
}
function feature(){
 const a=get(slides[slide])
 photoAtlas.feature(a)
 $('#feature').dataset.slide=slide
 $('#num').textContent='0'+(slide+1)
 $('.track span').style.width=(slide+1)*100/slides.length+'%'
 $('#spot').innerHTML=`<div class="eyebrow"><i></i>FEATURED PROMPT</div>
  <h2><button data-action="detail" data-id="${a.id}">${a.id==='H15'?'Seoul 1988':esc(a.en)}</button></h2>
  <p>${a.name}<span></span>${cats[a.cat]}</p>
  <div class="actions">${button('copy',a.id,'추천 프롬프트 복사',icon('copy')+'프롬프트 복사','white')}${button('detail',a.id,'추천 자세히 보기','자세히 보기'+icon('arrow'),'outline')}</div>`
}
function media(a,alt=a.name,load='lazy'){
 if(a.cat==='EX')return explainerStudio.frame(a)
 if(a.cat==='PT')return patternArt.frame(a)
 if(a.cat==='PM')return motifArt.frame(a)
 if(a.cat==='JP')return japaneseArt.frame(a)
 if(a.cat==='KR')return koreanArt.frame(a)
 if(a.cat==='VR')return retroArt.frame(a)
 if(a.cat==='DG')return digitalArt.frame(a)
 if(a.cat==='AG')return analogArt.frame(a)
 if(a.cat==='LP')return polyArt.frame(a)
 if(a.cat==='IS')return isoArt.frame(a)
 if(a.cat==='PX')return pixelRender.poster(a)
 if(a.cat==='GM')return gamePoster(a)
 if(a.cat==='AN')return animPoster(a)
 if(a.cat==='X')return toonArt.plate(a,a.key,'art',true)
 if(a.cat==='O')return stickerArt.plate(a)
 if(a.cat==='Y')return characterArt.plate(a)
 if(a.cat==='Z')return volumePlate(a)
 if(a.cat==='F')return motionPlate(a)
 if(a.cat==='Q')return infoPlate(a)
 if(a.cat==='U')return infoPlate(a)
 if(a.cat==='S')return infoPlate(a)
 if(a.cat==='J')return infoPlate(a)
 if(a.cat==='N')return pictoArt.plate(a)
 if(a.cat==='M')return mobileArt.plate(a)
 if(a.cat==='W')return webArt.plate(a)
 if(a.cat==='E')return editorialArt.plate(a)
 if(a.cat==='R')return posterArt.plate(a,'original')
 if(a.cat==='V')return identityArt.render(a)
 if(a.cat==='K')return packArt.studio(a)
 if(a.vector)return brandSvg(a)
 if(a.drawing)return layoutSvg(a)
 const img=`<img src="${a.src}" loading="${load}" alt="${esc(alt)}">`
 if(!a.rows)return img
 return `<span class="crop ${a.id==='L3'?'medium':''}" style="--rows:${a.rows};--x:${a.pos.startsWith('100')?50:0}%;--y:${parseFloat(a.pos.split(' ')[1])*(a.rows-1)/a.rows}%">${img}</span>`
}
function cardArt(a){return photoAtlas.card(a)}
function originalCardArt(a){
 if(a.cat==='PT'&&cat==='PT')return patternArt.frame(a,patternGallery)
 if(a.cat==='PS')return paperFrame(a,cat==='PS'?paperGallery:'use')
 if(a.cat==='IM')return methodFrame(a,cat==='IM'?methodGallery:'surface')
 if(a.cat==='IK')return inkFrame(a,cat==='IK'?inkGallery:'surface')
 if(atlasStudies[a.cat])return atlasStudies[a.cat].frame(a,cat===a.cat?atlasStudies[a.cat].gallery:'surface')
 if(a.cat==='LC')return wordingFrame(a,cat==='LC'?wordingGallery:'surface')
 if(a.cat==='CP')return proofFrame(a,cat==='CP'?proofGallery:'surface')
 if(a.cat==='PD')return prepressFrame(a,cat==='PD'?prepressGallery:'surface')
 if(a.cat==='FM')return formatFrame(a,cat==='FM'?formatGallery:'surface')
 if(a.cat==='FD')return foldFrame(a,cat==='FD'?foldGallery:'surface')
 if(a.cat==='BD')return bindFrame(a,cat==='BD'?bindGallery:'surface')
 if(a.cat==='PF')return pressFrame(a,cat==='PF'?pressGallery:'surface')
 if(a.cat==='TX')return textureFrame(a,cat==='TX'?textureGallery:'surface')
 if(a.cat==='PM'&&cat==='PM')return motifArt.frame(a,motifGallery)
 if(a.cat==='JP'&&cat==='JP')return japaneseArt.frame(a,japaneseGallery)
 if(a.cat==='KR'&&cat==='KR')return koreanArt.frame(a,koreanGallery)
 if(a.cat==='VR'&&cat==='VR')return retroArt.frame(a,retroGallery)
 if(a.cat==='DG'&&cat==='DG')return digitalArt.frame(a,digitalGallery)
 if(a.cat==='AG'&&cat==='AG')return analogArt.frame(a,analogGallery)
 if(a.cat==='LP'&&cat==='LP')return polyArt.frame(a,polyGallery)
 if(a.cat==='IS'&&cat==='IS')return isoArt.frame(a,isoGallery)
 if(a.cat==='PX'&&cat==='PX')return pixelRender.poster(a,pixelGallery)
 if(a.cat==='GM'&&cat==='GM')return gamePoster(a,gameGallery)
 if(a.cat==='AN'&&cat==='AN')return animPoster(a,animGallery)
 if(a.cat==='X'&&cat==='X')return toonArt.plate(a,a.key,toonGallery,true)
 if(a.cat==='O'&&cat==='O')return stickerArt.plate(a,8,stickerGallery)
 if(a.cat==='Y'&&cat==='Y')return characterArt.plate(a,characterGallery)
 if(a.cat==='Z'&&cat==='Z')return volumePlate(a,volumeGallery)
 if(a.cat==='F'&&cat==='F')return motionPlate(a,motionGallery)
 if(a.cat==='Q'&&cat==='Q')return infoPlate(a,campaignGallery)
 if(a.cat==='U'&&cat==='U')return infoPlate(a,socialGallery)
 if(a.cat==='S'&&cat==='S')return infoPlate(a,slideGallery)
 if(a.cat==='J'&&cat==='J')return infoPlate(a,infoGallery)
 if(a.cat==='N'&&cat==='N')return pictoArt.plate(a,pictoGallery)
 if(a.cat==='M'&&cat==='M')return mobileArt.plate(a,mobileGallery)
 if(a.cat==='W'&&cat==='W')return webArt.plate(a,webGallery)
 if(a.cat==='E'&&cat==='E')return editorialArt.plate(a,editorialGallery)
 if(a.cat==='R'&&cat==='R')return posterArt.plate(a,posterGallery)
 if(a.cat==='V'&&cat==='V')return identityArt.render(a,identityGallery)
 if(a.cat==='K'&&cat==='K'&&netGallery)return packArt.net(a)
 if(a.vector&&logoGalleryMono&&cat==='B')return brandSvg(a,'mono')
 if(a.drawing&&galleryGrid&&cat==='D')return layoutSvg(a,'overlay')
 return media(a)
}
function card(a){
 return `<article class="card ${a.cat}">
 <button class="art" data-action="detail" data-id="${a.id}" aria-label="${a.name} 자세히 보기">${cardArt(a)}</button>
 ${a.cat==='C'?colorStrip(a):''}
 <div class="meta"><div class="tag">${cats[a.cat]}<span>${code(a.id)}</span></div>
 <h2><button data-action="detail" data-id="${a.id}">${a.name}</button></h2><small>${esc(a.en)}${a.cat==='N'?' · '+esc(a.subject):a.cat==='EX'?' · '+esc(a.org):['CW','DC','IN','MS','CL','MC','SP','LC','CP','IK','IM','PD','FM','FD','PS','BD','PF','TX','PM','PT','JP','KR','VR','DG','AG','LP','IS','PX','GM','AN','X','O','Y','Z','F','Q','U','S','J','M','W'].includes(a.cat)?' · '+esc(a.cat==='PS'?a.use+' · '+paperQueryWeight(a)+' g/㎡ 예시':a.site):''}</small></div>
 <div class="quick">${copyBtn(a)}${saveBtn(a)}${addBtn(a)}</div>
 <p>${esc(a.desc)}</p></article>`
}
const socialTerms={피드:0,인스타그램피드:0,feed:0,카드뉴스:1,캐러셀:1,carousel:1,스토리:2,인스타그램스토리:2,story:2,stories:2}
const campaignTerms={인쇄:0,인쇄광고:0,print:0,배너:1,디지털배너:1,banner:1,옥외:2,옥외광고:2,outdoor:2,ooh:2}
function matches(a,terms){
 if(a.cat==='PD')return terms.every(t=>/^\d+$/.test(t)?Number(t)===a.no||a.search.includes(t):a.search.includes(t))
 if(a.cat==='FM')return formatMatch(a,terms)
 if(a.cat==='PS')return terms.every(t=>{
  if(/^[0-9a-f]{6}$/.test(t)&&a.colors.includes('#'+t.toUpperCase()))return true
  if(/^(?:gsm|gm²|gm2|g㎡|g|그램|그람)$/.test(t)&&terms.some(k=>paperWeightToken(k)))return true
  const grams=paperWeightToken(t)
  return grams?a.weights.includes(Number(grams))||(/^\d+$/.test(t)&&Number(t)===a.no):a.search.includes(t)
 })
 if(a.cat==='Q'&&terms.some(t=>Object.hasOwn(campaignTerms,t)&&campaignTerms[t]!==a.format))return false
 if(a.cat==='U'&&terms.some(t=>Object.hasOwn(socialTerms,t)&&socialTerms[t]!==a.format))return false
 return terms.every(t=>/^\d+$/.test(t)?(a.cat==='JP'&&t.length===4&&a.org.includes(t))||(a.cat==='H'&&((t.length===4&&a.search.includes(t))||(t.length===6&&a.colors?.includes('#'+t))))||(a.cat==='KR'&&t.length===4&&a.org.includes(t))||(a.cat==='VR'&&/^19[5-9]\d$/.test(t)&&(a.group.startsWith(t)||a.org.includes(t)))||Number(a.id.slice(a.cat.length))===Number(t)||(['C','R','V','W','M','N','J','S','U','Q','F','Z','Y','O','X','AN','GM','PX','IS','LP','AG','DG','VR','KR','JP','PT','PM','TX','PF','BD','PS','FD'].includes(a.cat)&&t.length===6&&a.colors.includes('#'+t)):a.search.includes(t))
}
const directoryGroups=[
 ['기초와 패턴','P H C T IN MS CL MC D PM PT'],
 ['이미지와 공간','L TX I G Z IS LP'],
 ['브랜드와 인쇄','B V SP K E R Q CW LC IM IK CP PF BD PS FD FM PD'],
 ['디지털과 정보','W M N J S U EX'],
 ['캐릭터와 모션','Y O X AN GM PX F'],
 ['시대와 감성','AG DG VR KR JP DC']
]
const compactIndex=matchMedia('(max-width: 1099px)')
const directory=$('#directory'),catalogToggle=$('#catalogToggle')
function indexOpen(open){
 directory.hidden=!open
 catalogToggle.setAttribute('aria-expanded',open)
}
function renderDirectory(pool){
 const counts=Object.fromEntries(Object.keys(cats).map(k=>[k,k==='A'?pool.length:pool.filter(a=>inCategory(a,k)).length]))
 const entry=k=>`<button data-action="cat" data-id="${k}" aria-pressed="${cat===k}" aria-label="${cats[k]} ${counts[k]}편"><span>${cats[k]}</span><sup>${counts[k]}</sup></button>`
 $('#allCategories').innerHTML=entry('A')
 directory.innerHTML=directoryGroups.map(([heading,keys],i)=>`<div><h2><i>0${i+1}</i>${heading}</h2>${keys.split(' ').map(entry).join('')}</div>`).join('')
 $('#currentCategory').textContent=cat==='A'?(onlySaved?'저장함':''):cats[cat]
 $('#feature').hidden=onlySaved||cat!=='A'||!!query.value
}
function directoryAbove(){
 return !directory.hidden&&directory.getBoundingClientRect().bottom<=$('.catalogHead').getBoundingClientRect().bottom+1
}
catalogToggle.addEventListener('click',()=>{
 const open=directory.hidden||directoryAbove()
 indexOpen(open)
 if(open||$('#library').getBoundingClientRect().top<0)$('#library').scrollIntoView({block:'start'})
})
new IntersectionObserver(()=>{
 catalogToggle.setAttribute('aria-expanded',!directory.hidden&&!directoryAbove())
},{rootMargin:'-150px 0px 0px 0px'}).observe(directory)


function render(reset=true){
 if(reset)limit=['JP','KR','VR','H','TX','PF','BD','PS','V'].includes(cat)?40:32
 const terms=query.value.trim().split(/\s+/).map(clean)
 const pool=(onlySaved?[...saved].reverse().map(get):cat==='A'?order:cat==='I'?indexedArt:items).filter(a=>matches(a,terms))
 renderDirectory(pool)
 results=pool.filter(a=>inCategory(a,cat))
 if(cat==='H'&&!onlySaved)results.sort((a,b)=>movementOrder.indexOf(a.id)-movementOrder.indexOf(b.id))
 if(cat==='T'){
  results=results.map(a=>typeMap.get(a.id))
  if(!onlySaved)results.sort((a,b)=>typeOrder.get(a.id)-typeOrder.get(b.id))
 }
 if(group)results=results.filter(a=>cat==='H'?a.period===group:a.group===group)
 const groups=cat==='H'?movementSets:Array.from(new Set((cat==='I'?artLibrary:cat==='T'?typeLibrary:items.filter(a=>a.cat===cat)).map(a=>a.group)))
 $('#filters').innerHTML=(onlySaved?button('saved','','저장함 닫기','저장함 '+icon('close'),'pill'):'')+(groups.length?`<select id="group" aria-label="세부 분류"><option value="">세부 분류 전체</option>${groups.map(g=>`<option ${g===group?'selected':''}>${g}</option>`).join('')}</select>`:'')+(cat==='PT'?patternPicker():cat==='IM'?methodPicker():cat==='IK'?inkPicker():atlasStudies[cat]?atlasStudies[cat].picker():cat==='LC'?wordingPicker():cat==='CP'?proofPicker():cat==='PD'?prepressPicker():cat==='FM'?formatPicker():cat==='FD'?foldPicker():cat==='PS'?paperPicker():cat==='BD'?bindPicker():cat==='PF'?pressPicker():cat==='TX'?texturePicker():cat==='PM'?motifPicker():cat==='JP'?japanesePicker():cat==='KR'?koreanPicker():cat==='VR'?retroPicker():cat==='DG'?digitalPicker():cat==='AG'?analogPicker():cat==='LP'?polyPicker():cat==='IS'?isoPicker():cat==='PX'?pixelPicker():cat==='GM'?gamePicker():cat==='AN'?animPicker():cat==='X'?toonPicker():cat==='O'?stickerPicker():cat==='Y'?characterPicker():cat==='Z'?volumePicker():cat==='F'?motionPicker():cat==='Q'?campaignPicker():cat==='U'?socialPicker():cat==='S'?slidePicker():cat==='J'?infoPicker():cat==='N'?pictoPicker():cat==='M'?mobilePicker():cat==='W'?webPicker():cat==='E'?editorialPicker():cat==='R'?posterPicker():cat==='V'?identityPicker():'')+(query.value||cat!=='A'||onlySaved?`<span>${results.length}개</span><button data-action="reset">전체 보기</button>`:'')
 const intro=$('#artIntro')
 intro.hidden=!['I','T','C','D','B','K','V','R','E','W','M','N','J','S','U','Q','F','Z','Y','O','X','AN','GM','PX','IS','LP','AG','DG','VR','KR','JP','PT','PM','TX','PF','BD','PS','FD','FM','PD','IM','IK','CP','LC','CW','DC','IN','MS','CL','MC','SP','EX','H'].includes(cat)||onlySaved||!!query.value
 if(!intro.hidden&&cat==='PT'){intro.innerHTML=patternIntro()}else if(!intro.hidden&&cat==='IM'){intro.innerHTML=methodIntro()}else if(!intro.hidden&&cat==='IK'){intro.innerHTML=inkIntro()}else if(!intro.hidden&&atlasStudies[cat]){intro.innerHTML=atlasStudies[cat].intro()}else if(!intro.hidden&&cat==='LC'){intro.innerHTML=wordingIntro()}else if(!intro.hidden&&cat==='CP'){intro.innerHTML=proofIntro()}else if(!intro.hidden&&cat==='PD'){intro.innerHTML=prepressIntro()}else if(!intro.hidden&&cat==='FM'){intro.innerHTML=formatIntro()}else if(!intro.hidden&&cat==='FD'){intro.innerHTML=foldIntro()}else if(!intro.hidden&&cat==='PS'){intro.innerHTML=paperIntro()}else if(!intro.hidden&&cat==='BD'){intro.innerHTML=bindIntro()}else if(!intro.hidden&&cat==='PF'){intro.innerHTML=pressIntro()}else if(!intro.hidden&&cat==='TX'){intro.innerHTML=textureIntro()}else if(!intro.hidden&&cat==='PM'){intro.innerHTML=motifIntro()}else if(!intro.hidden&&cat==='H'){intro.innerHTML=movementIntro()}else if(!intro.hidden&&cat==='JP'){
  intro.innerHTML=japaneseIntro()
 }else if(!intro.hidden&&cat==='KR'){
  intro.innerHTML=koreanIntro()
 }else if(!intro.hidden&&cat==='VR'){
  intro.innerHTML=retroIntro()
 }else if(!intro.hidden&&cat==='DG'){
  intro.innerHTML=digitalIntro()
 }else if(!intro.hidden&&cat==='AG'){
  intro.innerHTML=analogIntro()
 }else if(!intro.hidden&&cat==='LP'){
  intro.innerHTML=polyIntro()
 }else if(!intro.hidden&&cat==='IS'){
  intro.innerHTML=isoIntro()
 }else if(!intro.hidden&&cat==='PX'){
  intro.innerHTML=pixelIntro()
 }else if(!intro.hidden&&cat==='GM'){
  intro.innerHTML=gameIntro()
 }else if(!intro.hidden&&cat==='AN'){
  intro.innerHTML=animIntro()
 }else if(!intro.hidden&&cat==='X'){
  intro.innerHTML=toonIntro()
 }else if(!intro.hidden&&cat==='O'){
  intro.innerHTML=stickerIntro()
 }else if(!intro.hidden&&cat==='Y'){
  intro.innerHTML=characterIntro()
 }else if(!intro.hidden&&cat==='Z'){
  intro.innerHTML=volumeIntro()
 }else if(!intro.hidden&&cat==='F'){
  intro.innerHTML=motionIntro()
 }else if(!intro.hidden&&cat==='Q'){
  intro.innerHTML=campaignIntro()
 }else if(!intro.hidden&&cat==='U'){
  intro.innerHTML=socialIntro()
 }else if(!intro.hidden&&cat==='S'){
  intro.innerHTML=slideIntro()
 }else if(!intro.hidden&&cat==='J'){
  intro.innerHTML=infoIntro()
 }else if(!intro.hidden&&cat==='N'){
  intro.innerHTML=pictoIntro()
 }else if(!intro.hidden&&cat==='M'){
  intro.innerHTML=mobileIntro()
 }else if(!intro.hidden&&cat==='W'){
  intro.innerHTML=webIntro()
 }else if(!intro.hidden&&cat==='E'){
  intro.innerHTML=editorialIntro()
 }else if(!intro.hidden&&cat==='R'){
  intro.innerHTML=posterIntro()
 }else if(!intro.hidden&&cat==='V'){
  intro.innerHTML=identityIntro()
 }else if(!intro.hidden&&cat==='K'){
  intro.innerHTML=packIntro()
 }else if(!intro.hidden&&cat==='B'){
  intro.innerHTML=brandIntro()
 }else if(!intro.hidden&&cat==='D'){
  intro.innerHTML=layoutGallery()
 }else if(!intro.hidden&&cat==='C'){
  intro.innerHTML='<div><strong>같은 색, 다른 인상</strong><p>색을 누르면 HEX 코드가 복사됩니다. 도판을 열어 포스터와 패키지에 적용한 모습을 비교하세요.</p></div>'+button('guide','color','두 가지 배색 비교하기','배색 실험 '+icon('arrow'))
 }else if(!intro.hidden&&cat==='T'){
  intro.innerHTML='<div><strong>한글과 영문, 나란히 보기</strong><p>도판을 열어 기본 조판과 적용 결과를 비교하고, 문구에 맞는 프롬프트를 선택하세요.</p></div>'+button('guide','type','내 문구로 조판 실험하기','조판 실험 '+icon('arrow'))
 }else if(!intro.hidden){
  const study=studies.find(s=>s.group===group)
  intro.innerHTML='<div><strong>'+(study?study.focus:group||'같은 소재, 다른 기법')+'</strong><p>'+(study?study.compare:group?'도판을 열고 관련 기법 네 가지를 비교해 보세요.':'새 도판 16점과 그래픽 효과 도감의 관련 항목 48개를 함께 살펴보세요.')+'</p></div>'+button('guide','art','일러스트·회화 비교 가이드','기법 비교 '+icon('arrow'))
 }
 if($('#patternGallery'))$('#patternGallery').onchange=e=>{patternGallery=e.target.value;render(false);$('#patternGallery').focus()}
 if($('#paperGallery'))$('#paperGallery').onchange=e=>{paperGallery=e.target.value;render(false);$('#paperGallery').focus()}
 if($('#methodGallery'))$('#methodGallery').onchange=e=>{methodGallery=e.target.value;render(false);$('#methodGallery').focus()}
 if($('#inkGallery'))$('#inkGallery').onchange=e=>{inkGallery=e.target.value;render(false);$('#inkGallery').focus()}
 photoAtlas.filters()
 if($('#studyGallery'))$('#studyGallery').onchange=e=>{atlasStudies[cat].gallery=e.target.value;render(false);$('#studyGallery').focus()}
 if($('#wordingGallery'))$('#wordingGallery').onchange=e=>{wordingGallery=e.target.value;render(false);$('#wordingGallery').focus()}
 if($('#proofGallery'))$('#proofGallery').onchange=e=>{proofGallery=e.target.value;render(false);$('#proofGallery').focus()}
 if($('#prepressGallery'))$('#prepressGallery').onchange=e=>{prepressGallery=e.target.value;render(false);$('#prepressGallery').focus()}
 if($('#formatGallery'))$('#formatGallery').onchange=e=>{formatGallery=e.target.value;render(false);$('#formatGallery').focus()}
 if($('#foldGallery'))$('#foldGallery').onchange=e=>{foldGallery=e.target.value;render(false);$('#foldGallery').focus()}
 if($('#bindGallery'))$('#bindGallery').onchange=e=>{bindGallery=e.target.value;render(false);$('#bindGallery').focus()}
 if($('#pressGallery'))$('#pressGallery').onchange=e=>{pressGallery=e.target.value;render(false);$('#pressGallery').focus()}
 if($('#textureGallery'))$('#textureGallery').onchange=e=>{textureGallery=e.target.value;render(false);$('#textureGallery').focus()}
 if($('#motifGallery'))$('#motifGallery').onchange=e=>{motifGallery=e.target.value;render(false);$('#motifGallery').focus()}
 if($('#japaneseGallery'))$('#japaneseGallery').onchange=e=>{japaneseGallery=e.target.value;render(false);$('#japaneseGallery').focus()}
 if($('#koreanGallery'))$('#koreanGallery').onchange=e=>{koreanGallery=e.target.value;render(false);$('#koreanGallery').focus()}
 if($('#retroGallery'))$('#retroGallery').onchange=e=>{retroGallery=e.target.value;render(false);$('#retroGallery').focus()}
 if($('#digitalGallery'))$('#digitalGallery').onchange=e=>{digitalGallery=e.target.value;render(false);$('#digitalGallery').focus()}
 if($('#analogGallery'))$('#analogGallery').onchange=e=>{analogGallery=e.target.value;render(false);$('#analogGallery').focus()}
 if($('#polyGallery'))$('#polyGallery').onchange=e=>{polyGallery=e.target.value;render(false);$('#polyGallery').focus()}
 if($('#isoGallery'))$('#isoGallery').onchange=e=>{isoGallery=e.target.value;render(false);$('#isoGallery').focus()}
 if($('#pixelGallery'))$('#pixelGallery').onchange=e=>{pixelGallery=e.target.value;render(false);$('#pixelGallery').focus()}
 if($('#gameGallery'))$('#gameGallery').onchange=e=>{gameGallery=e.target.value;render(false);$('#gameGallery').focus()}
 if($('#animGallery'))$('#animGallery').onchange=e=>{animGallery=e.target.value;render(false);$('#animGallery').focus()}
 if($('#toonGallery'))$('#toonGallery').onchange=e=>{toonGallery=e.target.value;render(false);$('#toonGallery').focus()}
 if($('#stickerGallery'))$('#stickerGallery').onchange=e=>{stickerGallery=e.target.value;render(false);$('#stickerGallery').focus()}
 if($('#characterGallery'))$('#characterGallery').onchange=e=>{characterGallery=e.target.value;render(false);$('#characterGallery').focus()}
 if($('#volumeGallery'))$('#volumeGallery').onchange=e=>{volumeGallery=e.target.value;render(false);$('#volumeGallery').focus()}
 if($('#motionGallery'))$('#motionGallery').onchange=e=>{motionGallery=e.target.value;render(false);$('#motionGallery').focus()}
 if($('#campaignGallery'))$('#campaignGallery').onchange=e=>{campaignGallery=e.target.value;render(false);$('#campaignGallery').focus()}
 if($('#socialGallery'))$('#socialGallery').onchange=e=>{socialGallery=e.target.value;render(false);$('#socialGallery').focus()}
 if($('#slideGallery'))$('#slideGallery').onchange=e=>{slideGallery=e.target.value;render(false);$('#slideGallery').focus()}
 if($('#infoGallery'))$('#infoGallery').onchange=e=>{infoGallery=e.target.value;render(false);$('#infoGallery').focus()}
 if($('#pictoGallery'))$('#pictoGallery').onchange=e=>{pictoGallery=e.target.value;render(false);$('#pictoGallery').focus()}
 if($('#mobileGallery'))$('#mobileGallery').onchange=e=>{mobileGallery=e.target.value;render(false);$('#mobileGallery').focus()}
 if($('#webGallery'))$('#webGallery').onchange=e=>{webGallery=e.target.value;render(false);$('#webGallery').focus()}
 if($('#edGallery'))$('#edGallery').onchange=e=>{editorialGallery=e.target.value;render(false);$('#edGallery').focus()}
 if($('#posterGallery'))$('#posterGallery').onchange=e=>{posterGallery=e.target.value;render(false);$('#posterGallery').focus()}
 if($('#idGallery'))$('#idGallery').onchange=e=>{identityGallery=e.target.value;render(false);$('#idGallery').focus()}
 if($('#group'))$('#group').onchange=e=>{group=e.target.value
  if(cat==='V'&&location.protocol.startsWith('http'))history.replaceState(null,'',location.pathname+location.search+(group===fieldGroup?'#fieldgraphics':'#identity'))
  render();$('#group').focus()}
 for(const v of ['grid','list'])$('[data-action="'+v+'"]').setAttribute('aria-pressed',view===v)
 $('#cards').className=view
 $('#cards').innerHTML=results.length?results.slice(0,limit).map(card).join(''):`<div class="empty"><h2>${onlySaved&&!saved.size?'아직 저장한 항목이 없습니다.':'일치하는 항목이 없습니다.'}</h2><p>${onlySaved&&!saved.size?'도판 아래의 책갈피를 눌러 여기에 모아보세요.':'검색어를 줄이거나 다른 분류를 선택해 보세요.'}</p><button data-action="reset" class="solid">전체 도감 보기</button></div>`
 motionStills($('#cards'))
 $('#more').innerHTML=limit<results.length?`<button data-action="more">더 보기 &nbsp; ${limit} / ${results.length} ${icon('plus')}</button>`:''
 sync()
}
function library(){
 const top=$('#library').getBoundingClientRect().top
 if(top>100||top<0)$('#library').scrollIntoView()
}
function resetFilters(){
 if(['#illustration','#typography','#color','#layout','#logo','#packaging','#identity','#fieldgraphics','#poster','#editorial','#web','#mobile','#icons','#infographics','#presentations','#social','#advertising','#motion','#3d','#character','#emoticon','#webtoon','#animation','#game','#pixel','#isometric','#lowpoly','#analog','#digital','#retro','#korean','#patterns','#motifs','#textures','#printing','#binding','#papers','#folding','#formats','#prepress','#methods','#inks','#proofs','#copywriting','#worldcards','#initials','#manuscripts','#calligraphy','#moderncalligraphy','#spatial','#explainers','#legalcopy','#japanese','#history'].includes(location.hash)&&location.protocol.startsWith('http'))history.replaceState(null,'',location.pathname+location.search)
 onlySaved=false;cat='A';group='';query.value='';indexOpen(true);render()
}
function show(body,title,cl=''){
 if($('#toast'))document.body.append($('#toast'))
 panel.className=cl
 panel.innerHTML=`<div class="top"><h2 id="heading">${title}</h2>${button('close','','닫기',icon('close'),'icon')}</div>${body}`
 if(cl.startsWith('detail')&&current)photoAtlas.block(current)
 motionStills(panel)
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
 panel.querySelector('.top button').focus({preventScroll:true})
 sync()
}
const links=list=>list.map(([t,u])=>`<a target="_blank" rel="noopener noreferrer" href="${esc(u)}">${esc(t)} ↗</a>`).join('')
function notes(rows,canCopy=false){
 return rows.map(([title,text])=>`<div class="note"><h4>${esc(title)}</h4><p>${esc(text)}</p>${canCopy?button('quote','','문장 복사',icon('copy')+'복사'):''}</div>`).join('')
}
function picture(a,alt=a.name){
 return `<button class="picture" data-action="zoom" data-id="${a.id}" aria-label="${esc(alt)} 크게 보기">${media(a,alt,'eager')}${icon('zoom')}</button>`
}
function artThumbnails(g,active){
 return '<div class="thumbs quartet">'+g.entries.map(item=>`<button data-action="${active?'related':'detail'}" data-id="${item.id}" ${item.id===active?'aria-current="true"':''}><span class="frame">${media(item,'')}</span>${item.name}</button>`).join('')+'</div>'
}
function artGuide(){
 return '<p>도판을 누르면 원리와 제작 프롬프트가 열립니다. 한 가지 기법만 바꾸고 싶다면 나머지 구도와 소재를 유지해 달라고 요청하세요.</p>'+artGroups.map((g,i)=>`<section class="artSet"><h3>${i<4?studies[i].group+' · ':''}${g.title}</h3>${artThumbnails(g)}<p>${g.text}</p></section>`).join('')
}
function historyInfo(a){
 return `<details><summary>사조의 배경과 조형 원리</summary>${notes(a.bands)}</details>
 <details><summary>대표 작품과 A·B 확대 분석</summary>${a.figure}
 <button data-action="plate" data-id="${a.id}">작품 전체 확대 ${icon('zoom')}</button>
 ${notes([[a.analysis[0],a.analysis[1]],['작품 읽기',a.analysis[2].replace(/^작품 읽기/,'')]])}
 <div class="links">${links(a.links)}</div></details>`
}
let detailList=[],current
function detail(a,sequence){
 current=a
 if(sequence)detailList=sequence
 const i=detailList.indexOf(a)
 const heading=`<span class="serial">${code(a.id)}</span>　${cats[a.cat]}${i>=0&&detailList.length>1?button('back','','이전 항목',icon('left'),'icon')+button('forward','','다음 항목',icon('right'),'icon'):''}`
 if(a.cat==='PT')return patternStudio.detail(a,heading)
 if(a.cat==='PS')return paperStudio.detail(a,heading)
 if(a.cat==='IM')return methodStudio.detail(a,heading)
 if(a.cat==='IK')return inkStudio.detail(a,heading)
 if(atlasStudies[a.cat])return atlasStudies[a.cat].detail(a,heading)
 if(a.cat==='LC')return wordingStudio.detail(a,heading)
 if(a.cat==='CP')return proofStudio.detail(a,heading)
 if(a.cat==='PD')return prepressStudio.detail(a,heading)
 if(a.cat==='FM')return formatStudio.detail(a,heading)
 if(a.cat==='FD')return foldStudio.detail(a,heading)
 if(a.cat==='BD')return bindStudio.detail(a,heading)
 if(a.cat==='PF')return pressStudio.detail(a,heading)
 if(a.cat==='TX')return textureStudio.detail(a,heading)
 if(a.cat==='PM')return motifStudio.detail(a,heading)
 if(a.cat==='JP')return japaneseDetail(a,heading)
 if(a.cat==='KR')return koreanDetail(a,heading)
 if(a.cat==='VR')return retroDetail(a,heading)
 if(a.cat==='DG')return digitalDetail(a,heading)
 if(a.cat==='AG')return analogDetail(a,heading)
 if(a.cat==='LP')return polyDetail(a,heading)
 if(a.cat==='IS')return isoDetail(a,heading)
 if(a.cat==='PX')return pixelDetail(a,heading)
 if(a.cat==='GM')return gameDetail(a,heading)
 if(a.cat==='AN')return animDetail(a,heading)
 if(a.cat==='X')return toonDetail(a,heading)
 if(a.cat==='O')return stickerDetail(a,heading)
 if(a.cat==='Y')return characterDetail(a,heading)
 if(a.cat==='Z')return volumeDetail(a,heading)
 if(a.cat==='F')return motionDetail(a,heading)
 if(a.cat==='Q')return campaignDetail(a,heading)
 if(a.cat==='U')return socialDetail(a,heading)
 if(a.cat==='S')return slideDetail(a,heading)
 if(a.cat==='J')return infoDetail(a,heading)
 if(a.cat==='N')return pictoDetail(a,heading)
 if(a.cat==='M')return mobileDetail(a,heading)
 if(a.cat==='W')return webDetail(a,heading)
 if(a.cat==='E')return editorialDetail(a,heading)
 if(a.cat==='R')return posterDetail(a,heading)
 if(a.cat==='V')return identityDetail(a,heading)
 if(a.cat==='K')return packDetail(a,heading)
 if(a.cat==='B')return brandDetail(a,heading)
 if(a.cat==='D')return layoutDetail(a,heading)
 if(a.cat==='C')return paletteDetail(a,heading)
 if(a.cat==='T')return typeDetail(a,heading)
 const related=artGroupByID.get(a.id)
 const pair=a.before?`<div class="pair">${[a.before,a.src].map((s,j)=>`<figure>${picture({...a,src:s},a.labels[j])}<figcaption>${a.labels[j]}</figcaption></figure>`).join('')}</div>`:picture(a)
 let extra=''
 if(a.base)extra=notes([[a.base[0]+' · '+a.base[1],a.base[2]]],true)
 if(a.short)extra=notes([['원문 지시문',code(a.id).slice(1)+' '+a.name+' ('+a.en+') — '+a.short]],true)
 const detailText=`<div class="detailBody"><div class="visual">${pair}
 ${a.cat==='H'?(a.anchor?'<small>응용 예시 · AI 생성 이미지</small>':'<small>조형 원리를 해석한 창작 도판</small>'):a.group==='광원 종류'?'<small>제품 촬영 스튜디오 · 공통 예시</small>':'' }
 ${related?`<div class="related"><h4>${related.title}</h4>${artThumbnails(related,a.id)}<small>AI 생성 비교 도판 · 그림을 눌러 기법 전환</small></div>`:''}
 ${a.diagram?`<figure class="plan"><img src="${a.diagram}" alt="${a.label}"><figcaption>${esc(a.legend||a.label)}</figcaption></figure>`:''}
 ${a.cat==='G'&&Number(a.id.slice(1))<=120&&a.group!=='빛깔의 전이'?`<details><summary>효과 적용 전 원화</summary><img src="${guide.original}" alt="석고상 원화"></details>`:''}
 </div><div class="info">
 <div class="tag">${cats[a.cat]}　/　${a.group}</div>
 <h3>${a.name}${saveBtn(a)}</h3><small>${esc(a.en)}</small>
 <p>${esc(a.desc)}</p>
 ${typeMap.has(a.id)?button('openType',a.id,'한글·영문 비교 보기','한글·영문 비교 보기 '+icon('arrow'),'typeLink'):''}
 <div class="prompt"><label for="prompt">제작 프롬프트</label>${a.mix?'<span class="added">응용 예문</span>':''}<textarea id="prompt" rows="5">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div>
 ${a.use||a.how?notes([[a.use||'적용 방법',a.how||'']]):''}${extra}
 ${a.cat==='H'?movementNotes(a):''}${a.bands?historyInfo(a):''}
 ${a.fix?notes([['결과 수정 프롬프트',a.fix]],true):''}
 ${related?notes([['기법 비교',related.text]]):''}
 ${a.tip&&!a.fix?'<div class="note"><h4>도판 읽기</h4><p>'+esc(a.tip)+'</p></div>':''}
 <div class="links">${a.ref?links([a.ref]):''}<button data-action="mix">프롬프트 조합 열기 ↗</button></div>
 </div></div>`
 show(detailText,heading,'detail '+a.cat)
}
const chapters={recipes:'실전 예문',copywriting:'카피 비교와 편집',worldcards:'세계 카드 비교',initials:'머리글자 비교',manuscripts:'필사본 장식 비교',calligraphy:'서체 비교',moderncalligraphy:'근현대 서체 비교',spatial:'공간 디자인 비교',explainers:'영상 해설 스타일 비교',legalcopy:'안내 문구 비교',proofs:'색상 관리·교정 비교',inks:'인쇄 잉크 비교',methods:'인쇄 방식 비교',prepress:'인쇄용 데이터 비교',formats:'인쇄물 판형 비교',folding:'접지 기법 비교',papers:'인쇄용 종이 비교',binding:'제본 기법 비교',printing:'인쇄·후가공 비교',textures:'텍스처와 질감 비교',motifs:'패턴 종류 비교',patterns:'패턴 배열 비교',japanese:'일본적 감성 비교',korean:'한국적 감성 비교',retro:'빈티지·레트로 감성 비교',digital:'디지털 감성 비교',analog:'아날로그 감성 비교',lowpoly:'로우폴리 비교',isometric:'아이소메트릭 비교',pixel:'픽셀 아트 비교',game:'게임 비교',animation:'애니메이션 비교',webtoon:'웹툰 비교',emoticon:'이모티콘 비교',character:'캐릭터 비교',volume:'3D 비교',motion:'모션 비교',advertising:'광고 비교',social:'SNS 비교',presentations:'발표 자료 비교',infographics:'인포그래픽 비교',icons:'아이콘 실험',mobile:'앱 비교',web:'웹 비교',editorial:'편집 비교',poster:'포스터 실험',identity:'브랜드 실험',pack:'패키지 실험',brand:'로고 실험',layout:'그리드 실험',color:'배색 실험',type:'조판 실험',art:'일러스트·회화',compare:'기법 비교',light:'촬영 노트',history:'사조 비교와 연구',principle:'원리 적용',docs:'도판과 출처'}
function examples(arr){
 return arr.map(([name,desc,ref,pic])=>`<section class="example">
 ${pic?'<div class="examplePic">'+media(pic,name)+'</div>':`<div class="thumbs">${ref.map(id=>`<button data-action="detail" data-id="${id}">${media(get(id))}${get(id).name}</button>`).join('')}</div>`}
 ${notes([[name,(pic?ref+'\n':'')+desc]],true)}</section>`).join('')
}
let guideTab,guideScroll=0
function openGuide(tab='recipes',start){
 guideTab=tab
 const nav=Object.entries(chapters).map(([k,v])=>button('guide',k,v,v,k===tab?'active':'')).join('')
 let content=''
 if(tab==='patterns')content=patternStudio.guide(start)
 if(tab==='papers')content=paperStudio.guide(start)
 if(tab==='methods')content=methodStudio.guide(start)
 if(tab==='inks')content=inkStudio.guide(start)
 if(studyRoutes[tab])content=studyRoutes[tab].guide(start)
 if(tab==='legalcopy')content=wordingStudio.guide(start)
 if(tab==='proofs')content=proofStudio.guide(start)
 if(tab==='prepress')content=prepressStudio.guide(start)
 if(tab==='formats')content=formatStudio.guide(start)
 if(tab==='folding')content=foldStudio.guide(start)
 if(tab==='binding')content=bindStudio.guide(start)
 if(tab==='printing')content=pressStudio.guide(start)
 if(tab==='textures')content=textureStudio.guide(start)
 if(tab==='motifs')content=motifStudio.guide(start)
 if(tab==='japanese')content=japaneseGuide(start)
 if(tab==='korean')content=koreanGuide(start)
 if(tab==='retro')content=retroGuide(start)
 if(tab==='digital')content=digitalGuide(start)
 if(tab==='analog')content=analogGuide(start)
 if(tab==='lowpoly')content=polyGuide(start)
 if(tab==='isometric')content=isoGuide(start)
 if(tab==='pixel')content=pixelGuide(start)
 if(tab==='game')content=gameGuide(start)
 if(tab==='animation')content=animGuide(start)
 if(tab==='webtoon')content=toonGuide(start)
 if(tab==='emoticon')content=stickerGuide(start)
 if(tab==='character')content=characterGuide(start)
 if(tab==='volume')content=volumeGuide(start)
 if(tab==='motion')content=motionGuide(start)
 if(tab==='advertising')content=campaignGuide(start)
 if(tab==='social')content=socialGuide(start)
 if(tab==='presentations')content=slideGuide(start)
 if(tab==='infographics')content=infoGuide(start)
 if(tab==='icons')content=pictoGuide(start)
 if(tab==='mobile')content=mobileGuide(start)
 if(tab==='web')content=webGuide(start)
 if(tab==='editorial')content=editorialGuide(start)
 if(tab==='poster')content=posterGuide(start)
 if(tab==='identity')content=identityGuide(start)
 if(tab==='pack')content=packGuide()
 if(tab==='brand')content=brandLab(start)
 if(tab==='layout')content=layoutGuide()
 if(tab==='color')content=paletteGuide(start)
 if(tab==='type')content=typeGuide()
 if(tab==='art')content=artGuide()
 if(tab==='recipes')content='<p>도판의 복사 아이콘을 누르면 제작 문장을 바로 복사할 수 있습니다. 책갈피는 저장함에, + 버튼은 프롬프트 조합에 담습니다. 저장한 내용은 이 브라우저에서만 유지됩니다.</p><p>장면과 피사체를 정하고 원하는 샷과 빛을 더하세요. 문장을 복사한 뒤 작업에 맞게 대상과 비율을 바꿔보세요.</p><h3>촬영과 조명</h3>'+examples(guide.light)+'<h3>그래픽 효과 조합</h3>'+examples(guide.briefs)+'<h3>결과를 보고 다시 요청하기</h3>'+notes(guide.edit,true)
 if(tab==='compare')content='<p>각 도판을 누르면 해당 기법의 설명과 프롬프트가 열립니다. 다른 도판과 나란히 보고 싶다면 조합에 담으세요.</p>'+examples(guide.compare)+'<h3>제작 메모</h3>'+notes(guide.notes)
 if(tab==='light')content=notes(guide.start,true)+'<h3>화면 비율</h3><div class="sizes">'+guide.ratios.map(([ratio,desc])=>'<figure><b style="aspect-ratio:'+ratio.replace(':','/')+'"></b>'+ratio+'<figcaption>'+desc+'</figcaption></figure>').join('')+'</div><h3>광원 크기와 거리</h3><p>같은 크기의 조명을 옮기고 제품 밝기를 다시 맞춘 예시입니다.</p><div class="pair">'+guide.distance.map(([src,title,desc])=>'<figure><img src="'+src+'" alt="'+title+'"><figcaption>'+title+' '+desc+'</figcaption></figure>').join('')+'</div><h3>촬영 팁과 지시문</h3>'+notes(guide.tips,true)
 if(tab==='history')content=movementGuide(start)+'<p>'+esc(guide.historyIntro)+'</p><h3>시대별 흐름 · 원본 PDF 쪽수 기준</h3>'+notes(guide.historyoverview)+'<h3>사조별 비교 연구</h3><p>'+esc(guide.historyCompareIntro)+'</p>'+notes(guide.historycompare)+'<h3>자료와 범위</h3>'+notes(guide.historymethod)
 if(tab==='principle')content=`<p>${esc(guide.principleIntro)}</p><h3>빛의 주름 · 포스터 두 가지로 비교하기</h3><div class="pair">${guide.case.map((src,i)=>`<img src="${src}" alt="포스터 ${i?'B':'A'}">`).join('')}</div>${guide.caseText.map(t=>'<p>'+esc(t)+'</p>').join('')}${notes([['제작 프롬프트','전시 포스터 두 안을 나란히 만들어줘. 푸른 바탕 위에 흰 타원을 조금씩 다르게 반복해 접힌 면을 표현해줘. A는 중앙축에 제목과 장소를 같은 비중으로, B는 영문 제목 FOLD를 크게 두고 한글 전시명 ‘빛의 주름’을 바로 아래 붙여줘.']],true)}`
 if(tab==='principle')content+='<h3>시안을 검토하는 순서</h3>'+notes(guide.review)
 if(tab==='docs'){
  content='<p>그래픽 효과 144판과 216판에 공통으로 수록된 144개 항목은 하나로 묶었습니다. 사조와 원리의 제작 프롬프트는 도판의 해설을 바탕으로 새로 작성했습니다. 레이아웃 시안은 도감의 사진과 일러스트를 재구성한 예시입니다.</p>'
  content+='<h3>도판과 참고 자료</h3><p>사조별 출처는 대표 작품 분석이나 ‘사례에서 볼 점’에서 확인하세요. 일러스트·회화 비교 도판, 원본 사조 16편의 응용 예시와 촬영 도판은 AI 생성 이미지입니다.</p>'
  for(const [k,v] of Object.entries(guide.refs))content+='<h4>'+cats[k]+'</h4><div class="links">'+links(v)+'</div>'
 }
 show(`<nav class="chapters">${nav}</nav><div class="reading">${content}</div>`,'활용 가이드','guide')
 if(tab==='layout')renderTracks()
 if(tab==='history')movementCompare()
 if(tab==='patterns')patternStudio.redraw()
 if(tab==='papers')paperStudio.compare()
 if(tab==='methods')methodStudio.compare()
 if(tab==='inks')inkStudio.compare()
 if(studyRoutes[tab])studyRoutes[tab].compare()
 if(tab==='legalcopy')wordingStudio.compare()
 if(tab==='proofs')proofStudio.compare()
 if(tab==='prepress')prepressStudio.compare()
 if(tab==='formats')formatStudio.compare()
 if(tab==='folding')foldStudio.compare()
 if(tab==='binding')bindStudio.compare()
 if(tab==='printing')pressStudio.compare()
 if(tab==='textures')textureStudio.compare()
 if(tab==='motifs')motifStudio.redraw()
 if(tab==='japanese')japaneseCompare()
 if(tab==='korean')koreanCompare()
 if(tab==='retro')retroCompare()
 if(tab==='digital')digitalCompare()
 if(tab==='analog')analogCompare()
 if(tab==='lowpoly')polyCompare()
 if(tab==='isometric')isoCompare()
 if(tab==='pixel')pixelCompare()
 if(tab==='game')gameCompare()
 if(tab==='animation')animCompare()
 if(tab==='webtoon')toonCompare()
 if(tab==='emoticon')stickerCompare()
 if(tab==='character')characterCompare()
 if(tab==='volume')volumeCompare()
 if(tab==='motion')motionCompare()
 if(tab==='advertising')campaignCompare()
 if(tab==='social')socialCompare()
 if(tab==='presentations')slideCompare()
 if(tab==='infographics')infoCompare()
 if(tab==='icons')pictoPreview(true)
 if(tab==='mobile')mobileCompare()
 if(tab==='web')webCompare()
 if(tab==='editorial')editorialCompare()
 if(tab==='poster'){$('#posterSource').selectedIndex=($('#posterBase').selectedIndex+9)%posterLibrary.length;posterProof()}
 if(tab==='identity')identityProof(true)
 if(tab==='pack')renderPackLab()
 if(tab==='brand')renderBrandLab()
 if(tab==='color')panel.querySelectorAll('.scheme').forEach(loadScheme)
 if(tab==='type')renderLab()
 installRail($('.chapters'))
 $('.chapters .active').scrollIntoView({block:'nearest',inline:'nearest'})
}
const edits=read('edits',{})
let subject=read('subject',''),ratio=read('ratio','')
function built(){
 const lines=[subject.trim(),ratio?'화면 비율은 '+ratio+'로 맞춰줘.':'']
 for(const id of mix){
  const a=get(id)
  const req=edits[id]??a.mix??a.prompt
  lines.push(req.startsWith(a.name)?req:'['+a.name+'] '+req)
 }
 return lines.filter(Boolean).join('\n\n')
}
function updatePreview(){
 $('#combined').value=built()
}
function mixer(){
 const chosen=[...mix].map(get)
 const rows=chosen.map(a=>`<section><div class="examplePic">${media(a)}</div><h4>${a.name}${button('drop',a.id,'조합에서 빼기',icon('close'),'icon')}</h4><textarea data-edit="${a.id}" aria-label="${a.name} 지시문" rows="5">${esc(edits[a.id]??a.mix??a.prompt)}</textarea></section>`).join('')
 const form=`<div class="reading">
 <p>도판을 나란히 비교하고 각 문장을 수정하세요. 사조, 배색, 로고, 레이아웃과 디자인 원리는 입력한 주제에 맞춰 쓸 수 있도록 조형 지시만 담았습니다.</p>
 <div class="subject"><input aria-label="작업 주제" id="subject" placeholder="예) 러닝화의 측면을 강조한 광고 포스터를 만들어줘." value="${esc(subject)}"><select id="ratio" aria-label="화면 비율">${['','1:1','4:5','3:2','2:3','16:9','9:16'].map(r=>`<option value="${r}" ${r===ratio?'selected':''}>${r||'화면 비율'}</option>`).join('')}</select></div>
 <div class="selected">${rows}</div>
 <label for="combined">최종 프롬프트</label>
 <textarea rows="7" id="combined">${esc(built())}</textarea>
 <div class="actions"><button data-action="finish" class="solid">${icon('copy')} 조합 복사</button><button data-action="close">더 담기 ${icon('plus')}</button></div></div>`
 show(mix.size?form:`<div class="empty"><h3>조합할 도판을 골라보세요.</h3><p>각 항목의 + 버튼을 누르면 이곳에서 도판과 문장을 함께 편집할 수 있습니다.</p><button data-action="close" class="solid">도감으로 돌아가기</button></div>`,'프롬프트 조합　'+mix.size,'mixer')
}
function toggle(set,id){
 if(set.has(id))set.delete(id)
 else set.add(id)
 write(set===saved?'saved':'mix',[...set])
 sync()
}
panel.addEventListener('input',e=>{
 const el=e.target
 if(el.id==='digitalTitle'||el.id==='retroTitle'||el.id==='koreanTitle'||el.id==='japaneseTitle')return
 if(el.matches('#ptMotif,#ptSize,#ptA,#ptB')){patternStudio.change(el);return}
 if(el.matches('#ps1,#ps2,#psSubject,#psWeight,#psArea,#psCount')){paperStudio.change(el);return}
 if(el.matches('#im1,#im2,#imSubject,#imSpec')){methodStudio.change(el);return}
 if(el.matches('#ik1,#ik2,#ikSubject,#ikSpec')){inkStudio.change(el);return}
 if(el.matches('#study1,#study2,#studySubject,#studySpec,.campaign [data-line]')){(panel.classList.contains('guide')?studyRoutes[guideTab]:atlasStudies[current.cat]).change(el);return}
 if(el.matches('#lc1,#lc2,#lcSubject,#lcSpec')){wordingStudio.change(el);return}
 if(el.matches('#cp1,#cp2,#cpSubject,#cpSpec')){proofStudio.change(el);return}
 if(el.matches('#pd1,#pd2,#pdSubject,#pdSpec,.pdInputs input')){prepressStudio.change(el);return}
 if(el.matches('#fm1,#fm2,#fmSubject,.fmInputs select')){formatStudio.change(el);return}
 if(el.matches('#fd1,#fd2,#fdSubject')){foldStudio.change(el);return}
 if(el.matches('#bd1,#bd2,#bdSubject')){bindStudio.change(el);return}
 if(el.matches('#pf1,#pf2,#pfSubject')){pressStudio.change(el);return}
 if(el.matches('#tx1,#tx2,#txSubject')){textureStudio.change(el);return}
 if(el.matches('#pmProduct,#pmScale,#pmColor,#pmA,#pmB')){motifStudio.change(el);return}
 if(el.matches('#movement1,#movement2')){movementCompare();return}
 if(el.matches('#japanesePick1,#japanesePick2')){japaneseCompare();return}
 if(el.matches('#koreanPick1,#koreanPick2')){koreanCompare();return}
 if(el.matches('#retroPick1,#retroPick2')){retroCompare();return}
 if(el.matches('#digitalPick1,#digitalPick2')){digitalCompare();return}
 if(el.matches('#analogPick1,#analogPick2')){analogCompare();return}
 if(el.matches('#polyPick1,#polyPick2')){polyCompare();return}
 if(el.matches('#isoPick1,#isoPick2')){isoCompare();return}
 if(el.matches('#pxPick1,#pxPick2')){pixelCompare();return}
 if(el.matches('#gmPick1,#gmPick2')){gameCompare();return}
 if(el.matches('#anPick1,#anPick2')){animCompare();return}
 if(el.matches('#wtPick1,#wtPick2')){toonCompare();return}
 if(el.matches('[data-gap]')){toonSpacing();return}
 if(el.matches('#stPick1,#stPick2')){stickerCompare();return}
 if(el.id==='stSeek'){stickerPlayer.seek(+el.value);return}
 if(el.matches('#chPick1,#chPick2')){characterCompare();return}
 if(el.matches('#vlPick1,#vlPick2')){volumeCompare();return}
 if(el.id==='vlSplit'){$('#vlFrame').style.setProperty('--split',el.value+'%');return}
 if(el.matches('#mtPick1,#mtPick2')){motionCompare();return}
 if(el.closest('.cpLab')){campaignCompare();return}
 if(el.closest('.soLab')){socialCompare();return}
 if(el.closest('.slLab')){slideCompare();return}
 if(el.closest('.igLab')){infoCompare();return}
 if(el.closest('.pictoLab')){pictoPreview(el.id==='pictoPick');return}
 if(el.closest('.mobLab')){mobileCompare();return}
 if(el.closest('.webLab')){webCompare();return}
 if(el.closest('.edLab')){editorialCompare();return}
 if(el.closest('.posterLab')){posterProof();return}
 if(el.closest('.idLab')){identityProof(el.id==='idPick');return}
 if(el.closest('.packLab')){renderPackLab();return}
 if(el.closest('.logoLab')){renderBrandLab();return}
 if(el.closest('#trackLab')){renderTracks();return}
 if(el.closest('#paletteLab')){schemeInput(el);return}
 if(el.closest('.typeLab')){renderLab();return}
 if(el.dataset.edit){
  edits[el.dataset.edit]=el.value;write('edits',edits)
 }else if(el.id==='subject'){subject=el.value;write('subject',subject)}
 else if(el.id==='ratio'){ratio=el.value;write('ratio',ratio)}
 else return
 updatePreview()
})
function navigate(step){
 const i=detailList.indexOf(current)
 detail(detailList[(i+step+detailList.length)%detailList.length])
}
function action(b){
 const key=b.dataset.action,id=b.dataset.id,a=inView(id)
 switch(key){
 case 'patternView':case 'patternSave':case 'patternColors':case 'patternCopy':case 'patternCompare':case 'patternRefresh':
  patternStudio.handle(key,id,b);break
 case 'psView':case 'psKind':case 'psColors':case 'psCompare':case 'psCopy':case 'psReset':
  paperStudio.handle(key,id,b);break
 case 'imView':case 'imKind':case 'imNotes':case 'imRelated':case 'imCompare':case 'imCopy':case 'imReset':
  methodStudio.handle(key,id,b);break
 case 'ikView':case 'ikKind':case 'ikNotes':case 'ikRelated':case 'ikCompare':case 'ikCopy':case 'ikReset':
  inkStudio.handle(key,id,b);break
 case 'exStep':case 'exPlay':case 'exZoom':case 'spStep':case 'studyView':case 'studyKind':case 'studyNotes':case 'studyTemplate':case 'studyExample':case 'studyRelated':case 'studyCompare':case 'studyCopy':case 'studyReset':case 'studyCampaign':case 'studyRestore':
  (panel.classList.contains('guide')?studyRoutes[guideTab]:atlasStudies[current.cat]).handle(key,id,b);break
 case 'lcView':case 'lcKind':case 'lcNotes':case 'lcTemplate':case 'lcExample':case 'lcRelated':case 'lcCompare':case 'lcCopy':case 'lcReset':
  wordingStudio.handle(key,id,b);break
 case 'cpView':case 'cpKind':case 'cpNotes':case 'cpRelated':case 'cpCompare':case 'cpCopy':case 'cpReset':
  proofStudio.handle(key,id,b);break
 case 'pdList':case 'pdView':case 'pdKind':case 'pdNotes':case 'pdCompare':case 'pdCopy':case 'pdReset':
  prepressStudio.handle(key,id,b);break
 case 'fmView':case 'fmKind':case 'fmColors':case 'fmCompare':case 'fmCopy':case 'fmReset':
  formatStudio.handle(key,id,b);break
 case 'fdStep':case 'fdView':case 'fdKind':case 'fdColors':case 'fdCompare':case 'fdCopy':case 'fdReset':
  foldStudio.handle(key,id,b);break
 case 'bdView':case 'bdKind':case 'bdColors':case 'bdCompare':case 'bdCopy':case 'bdReset':
  bindStudio.handle(key,id,b);break
 case 'pfView':case 'pfKind':case 'pfColors':case 'pfCompare':case 'pfCopy':case 'pfReset':
  pressStudio.handle(key,id,b);break
 case 'txView':case 'txKind':case 'txColors':case 'txCompare':case 'txCopy':case 'txReset':
  textureStudio.handle(key,id,b);break
 case 'motifView':case 'motifSave':case 'motifColors':case 'motifCopy':case 'motifCompare':case 'motifRefresh':case 'motifLayout':
  motifStudio.handle(key,id,b);break
 case 'japaneseView':case 'japaneseSave':case 'japaneseColors':case 'japaneseAnalysis':case 'japaneseCompare':case 'japaneseMode':case 'japaneseCopy':
  japaneseAction(key,id,b);break
 case 'koreanView':case 'koreanSave':case 'koreanColors':case 'koreanAnalysis':case 'koreanCompare':case 'koreanMode':case 'koreanCopy':
  koreanAction(key,id,b);break
 case 'retroView':case 'retroSave':case 'retroColors':case 'retroAnalysis':case 'retroCompare':case 'retroMode':case 'retroCopy':
  retroAction(key,id,b);break
 case 'digitalView':case 'digitalSave':case 'digitalColors':case 'digitalAnalysis':case 'digitalCompare':case 'digitalMode':case 'digitalCopy':
  digitalAction(key,id,b);break
 case 'analogView':case 'analogSave':case 'analogAnalysis':case 'analogCompare':case 'analogMode':case 'analogCopy':
  analogAction(key,id,b);break
 case 'polyView':case 'polyShadow':case 'polyWire':case 'polyReset':case 'polySave':case 'polyStage':case 'polyAnalysis':case 'polyCompare':case 'polyMode':case 'polyCopy':
  polyAction(key,id,b);break
 case 'isoView':case 'isoShadow':case 'isoSave':case 'isoStage':case 'isoAnalysis':case 'isoCompare':case 'isoMode':case 'isoCopy':
  isoAction(key,id,b);break
 case 'pxView':case 'pxPlay':case 'pxStep':case 'pxHex':case 'pxSpot':case 'pxSave':case 'pxCue':case 'pxStage':case 'pxAnalysis':case 'pxCompare':case 'pxMode':case 'pxCopy':
  pixelAction(key,id,b);break
 case 'gmView':case 'gmPlay':case 'gmUndo':case 'gmReset':case 'gmSave':case 'gmCue':case 'gmStage':case 'gmAnalysis':case 'gmCompare':case 'gmPair':case 'gmMode':case 'gmCopy':
  gameAction(key,id,b);break
 case 'anView':case 'anPlay':case 'anPlayScreen':case 'anLoop':case 'anStep':case 'anKey':case 'anAnalysis':case 'anCopy':case 'anMode':case 'anStage':case 'anStill':case 'anCompare':
  animAction(key,id,b);break
 case 'wtView':case 'wtSave':case 'wtZoom':case 'wtCompare':case 'wtAnalysis':case 'wtMode':case 'wtCopy':case 'wtPair':case 'wtReset':case 'wtColors':
  toonAction(key,id,b);break
 case 'stView':case 'stPlay':case 'stStep':case 'stJump':case 'stZoom':case 'stCompare':case 'stAnalysis':case 'stMode':case 'stCopy':case 'stSave':case 'stInspect':
  stickerAction(key,id,b);break
 case 'chView':case 'chFace':case 'chZoom':case 'chCompare':case 'chAnalysis':case 'chMode':case 'chCopy':case 'chSave':case 'chStep':
  characterAction(key,id,b);break
 case 'vlView':case 'vlSplitMode':case 'vlZoom':case 'vlCompare':case 'vlAnalysis':case 'vlPair':case 'vlMode':case 'vlCopy':
  volumeAction(key,id,b);break
 case 'mtPlay':case 'mtStep':case 'mtCue':case 'mtRepeat':case 'mtStill':case 'mtCompare':case 'mtAnalysis':case 'mtMode':case 'mtCopy':
  motionAction(key,id,b);break
 case 'cpTrio':case 'cpOpen':case 'cpKorean':case 'cpMode':case 'cpJump':case 'cpZoom':case 'cpCompare':case 'cpAnalysis':case 'cpPairMode':case 'cpCopy':
  campaignAction(key,id,b);break
 case 'soOpen':case 'soKorean':case 'soMode':case 'soFrame':case 'soJump':case 'soZoom':case 'soCompare':case 'soAnalysis':case 'soPairMode':case 'soCopy':
  socialAction(key,id,b);break
 case 'slKorean':case 'slMode':case 'slFrame':case 'slJump':case 'slZoom':case 'slCompare':case 'slAnalysis':case 'slPairMode':case 'slCopy':
  slideAction(key,id,b);break
 case 'igScale':case 'igMode':case 'igJump':case 'igZoom':case 'igCompare':case 'igAnalysis':case 'igPairMode':case 'igCopy':
  infoAction(key,id,b);break
 case 'pictoZoom':case 'pictoMode':case 'pictoSave':case 'pictoLab':case 'pictoRead':case 'pictoAnalysis':case 'pictoCopy':case 'pictoExport':case 'pictoReset':
  pictoAction(key,id);break
 case 'mobMode':case 'mobStep':case 'mobZoom':case 'mobSave':case 'mobCompare':case 'mobCompareMode':case 'mobAnalysis':case 'mobCopy':
  mobileAction(key,id,b);break
 case 'webPixels':case 'webMode':case 'webZoom':case 'webSave':case 'webCompare':case 'webCompareMode':case 'webAnalysis':case 'webCopy':
  webAction(key,id,b);break
 case 'edMode':case 'edZoom':case 'edSave':case 'edCompare':case 'edCompareMode':case 'edAnalysis':case 'edCopy':
  editorialAction(key,id,b);break
 case 'posterMode':case 'posterZoom':case 'posterSave':case 'posterLab':case 'posterAnalysis':case 'posterCopy':case 'posterReverse':case 'posterReset':
  posterAction(key,id,b);break
 case 'sceneZoom':photoAtlas.enlarge();break
 case 'locationPin':photoAtlas.point(id);break
 case 'idMode':case 'idSave':case 'idZoom':case 'idCopy':case 'idLab':case 'idLabCopy':case 'idReset':case 'idRelated':
  identityAction(key,id,b);break
 case 'netGallery':case 'packFace':case 'packPlain':case 'packZoom':case 'savePack':case 'packCopy':case 'packLogo':
  packAction(key,id,b);break
 case 'monoGallery':case 'brandMode':case 'brandZoom':case 'saveBrand':case 'brandLab':case 'brandCopy':case 'brandReset':
  brandAction(key,id,b);break
 case 'galleryGrid':case 'diagramZoom':case 'gridFile':case 'layoutMode':case 'copyTracks':case 'saveTracks':case 'resetTracks':
  layoutAction(key,id,b);break
 case 'chip':case 'paletteCopy':case 'cssCopy':case 'format':case 'paletteArt':
 case 'paletteLab':case 'labArt':case 'labCSS':case 'labReset':case 'copyScheme':
  paletteAction(key,id,b);break
 case 'copyLab':copy(renderLab());break
 case 'resetLab':openGuide('type');break
 case 'script':chooseScript(id,b);break
 case 'cat':
  if(!onlySaved&&location.protocol.startsWith('http'))history.replaceState(null,'',location.pathname+location.search+(id==='I'?'#illustration':id==='T'?'#typography':id==='C'?'#color':id==='D'?'#layout':id==='B'?'#logo':id==='K'?'#packaging':id==='V'?'#identity':id==='H'?'#history':id==='PT'?'#patterns':id==='IM'?'#methods':id==='IK'?'#inks':atlasStudies[id]?'#'+atlasStudies[id].route:id==='LC'?'#legalcopy':id==='CP'?'#proofs':id==='PD'?'#prepress':id==='FM'?'#formats':id==='FD'?'#folding':id==='PS'?'#papers':id==='BD'?'#binding':id==='PF'?'#printing':id==='TX'?'#textures':id==='PM'?'#motifs':id==='JP'?'#japanese':id==='KR'?'#korean':id==='VR'?'#retro':id==='DG'?'#digital':id==='AG'?'#analog':id==='LP'?'#lowpoly':id==='IS'?'#isometric':id==='PX'?'#pixel':id==='GM'?'#game':id==='AN'?'#animation':id==='X'?'#webtoon':id==='O'?'#emoticon':id==='Y'?'#character':id==='Z'?'#3d':id==='F'?'#motion':id==='Q'?'#advertising':id==='U'?'#social':id==='S'?'#presentations':id==='J'?'#infographics':id==='N'?'#icons':id==='M'?'#mobile':id==='W'?'#web':id==='E'?'#editorial':id==='R'?'#poster':''))
  cat=id;group='';render()
  if(compactIndex.matches)indexOpen(id==='A'&&!query.value&&!onlySaved)
  const selected=$('#cats [data-action=cat][aria-pressed=true]')
  ;(directory.hidden&&id!=='A'?catalogToggle:selected).focus({preventScroll:true})
  $('#library').scrollIntoView({block:'start'})
  break
 case 'reset':resetFilters();library();break
 case 'grid':case 'list':view=key;write('view',key);render(false);break
 case 'more':limit+=32;render(false);$('#cards article:nth-child('+(limit-31)+') button')?.focus({preventScroll:true});break
 case 'copy':copy(a.cat==='PS'?paperPrompt(a,'design','',paperQueryWeight(a)):a.prompt);break
 case 'quote':copy(b.closest('.note').querySelector('p').textContent);break
 case 'edited':copy($('#prompt').value);break
 case 'related':
  detail(a,detailList.includes(a)?detailList:artGroupByID.get(id).entries)
  break
 case 'openType':detail(typeMap.get(id),typeLibrary);break
 case 'detail':{
  const fromGuide=panel.open&&panel.classList.contains('guide')
  const list=b.closest('.txLab')?[...new Set(guideTab==='methods'?methodPair:guideTab==='inks'?inkPair:studyRoutes[guideTab]?studyRoutes[guideTab].pair:guideTab==='legalcopy'?wordingPair:guideTab==='proofs'?proofPair:guideTab==='prepress'?prepressPair:guideTab==='formats'?formatPair:guideTab==='folding'?foldPair:guideTab==='papers'?paperPair:guideTab==='binding'?bindPair:guideTab==='printing'?pressPair:texturePair)]:b.closest('.pmLab')?[...new Set(motifPair)]:b.closest('.ptLab')?[...new Set(patternPair)]:b.closest('.movementLab')?[...new Set(movementPair)]:b.closest('.japaneseLab')?[...new Set(japanesePair)]:b.closest('.koreanLab')?[...new Set(koreanPair)]:b.closest('.retroLab')?[...new Set(retroPair)]:b.closest('.digitalLab')?[...new Set(digitalPair)]:b.closest('.analogLab')?[...new Set(analogPair)]:b.closest('.polyLab')?[...new Set(polyPair)]:b.closest('.isoLab')?[...new Set(isoPair)]:b.closest('.pxLab')?[...new Set(pixelPair)]:b.closest('.gmLab')?[...new Set(gamePair)]:b.closest('.anLab')?[...new Set(animPair)]:b.closest('.wtLab')?[...new Set(toonPair)]:b.closest('.stLab')?[...new Set(stickerPair)]:b.closest('.chLab')?[...new Set(characterPair)]:b.closest('.vlLab')?[...new Set(volumePair)]:b.closest('.mtLab')?[...new Set(motionPair)]:b.closest('.cpLab')?[...new Set(campaignPair)]:b.closest('.soLab')?[...new Set(socialPair)]:b.closest('.slLab')?[...new Set(slidePair)]:b.closest('#igResult')?[...new Set(infoPair)]:b.closest('#mobResult')?[...new Set(mobilePair)]:b.closest('#webResult')?[...new Set(webPair)]:b.closest('#edResult')?[...new Set(editorialPair)]:fromGuide?Array.from(b.closest('.thumbs').children,n=>get(n.dataset.id)):b.closest('#feature')?slides.map(get):results
  if(fromGuide)guideScroll=panel.scrollTop
  else guideTab=null
  detail(a,list)
  break
 }
 case 'back':case 'forward':navigate(key==='back'?-1:1);break
 case 'prev':case 'next':slide=(slide+(key==='prev'?slides.length-1:1))%slides.length;feature();break
 case 'saved':onlySaved=!onlySaved;indexOpen(!onlySaved);cat='A';group='';query.value='';render();library();break
 case 'save':
  toggle(saved,id);if(onlySaved)render(false)
  notify(saved.has(id)?'저장함에 추가했어요.':'저장함에서 뺐어요.');break
 case 'add':case 'drop':
  if(!mix.has(id)&&a.cat==='PS')edits[id]=$('#prompt')?.value??paperPrompt(a,'design','',paperQueryWeight(a))
  else if(!mix.has(id)&&a.cat==='T')edits[id]=$('#prompt')?.value??a.prompt
  else if(!mix.has(id)&&$('#prompt')&&$('#prompt').value!==(a.cat==='C'?colorPrompt(a,$('#prompt').dataset.design==='pack'):a.prompt))edits[id]=$('#prompt').value
  else delete edits[id]
  write('edits',edits);toggle(mix,id)
  if(key==='drop')mixer()
  else notify(mix.has(id)?'조합에 담았어요.':'조합에서 뺐어요.')
  break
 case 'mix':mixer();break
 case 'finish':copy($('#combined').value);break
 case 'compareH':openGuide('history',id);break
 case 'compareHCopy':movementCopy();break
 case 'guide':openGuide(id||'recipes');break
 case 'close':
  if(panel.classList.contains('detail')&&guideTab){openGuide(guideTab);panel.scrollTop=guideScroll}
  else panel.close()
  break
 case 'zoom':case 'plate':{
  const src=key==='plate'?a.plate:b.querySelector('img').getAttribute('src')
  zoom.innerHTML=button('shrink','','확대 닫기',icon('close'),'icon')+(a.field&&a.cat==='V'?`<img src="${src}" alt="${esc(a.name)}">`:media({...a,src},a.name,'eager'))
  zoom.showModal();break
 }
 case 'shrink':zoom.close();break
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-action]')
 if(b)action(b)
 else if(e.target===zoom||e.target.closest('#zoom'))zoom.close()
 else if(e.target===panel){
  const r=panel.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()
 }
})
panel.addEventListener('close',()=>{if(panel.open)return;document.body.append($('#toast'));panel.replaceChildren()})
document.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||e.target.matches('input,textarea,select')||zoom.open||$('#manual').open)return
 if(panel.open&&panel.classList.contains('GM')&&gamePlayer.keyboard(e))return
 if(e.key==='/'&&!panel.open){e.preventDefault();query.focus();library()}
 if(panel.open&&panel.classList.contains('detail')&&['ArrowLeft','ArrowRight'].includes(e.key))navigate(e.key==='ArrowLeft'?-1:1)
})
query.addEventListener('input',()=>{
 if(location.hash==='#fieldgraphics'&&location.protocol.startsWith('http'))history.replaceState(null,'',location.pathname+location.search+'#identity')
 group='';if(compactIndex.matches)indexOpen(!query.value&&cat==='A');render();if($('#library').getBoundingClientRect().top<0)library()})
function openCollection(){
 const target={'#illustration':'I','#typography':'T','#color':'C','#layout':'D','#logo':'B','#packaging':'K','#identity':'V','#fieldgraphics':'V','#poster':'R','#editorial':'E','#web':'W','#mobile':'M','#icons':'N','#infographics':'J','#presentations':'S','#social':'U','#advertising':'Q','#motion':'F','#3d':'Z','#character':'Y','#emoticon':'O','#webtoon':'X','#animation':'AN','#game':'GM','#pixel':'PX','#isometric':'IS','#lowpoly':'LP','#analog':'AG','#digital':'DG','#retro':'VR','#korean':'KR','#patterns':'PT','#methods':'IM','#inks':'IK','#copywriting':'CW','#initials':'IN','#manuscripts':'MS','#calligraphy':'CL','#moderncalligraphy':'MC','#spatial':'SP','#explainers':'EX','#worldcards':'DC','#legalcopy':'LC','#proofs':'CP','#prepress':'PD','#formats':'FM','#folding':'FD','#papers':'PS','#binding':'BD','#printing':'PF','#textures':'TX','#motifs':'PM','#japanese':'JP','#history':'H'}[location.hash]
 if(!target)return
 cat=target;onlySaved=false;group=location.hash==='#fieldgraphics'?fieldGroup:'';query.value=''
 render()
 if(compactIndex.matches)indexOpen(false)
 library()
}
window.addEventListener('hashchange',openCollection)
feature()
render()
openCollection()
