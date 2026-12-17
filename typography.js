// Shared studies retain their original IDs and use the same bookmark and mixer.
const typeRefs=[
 ['W3C · 한국어 텍스트 레이아웃과 타이포그래피','https://www.w3.org/TR/klreq/'],
 ['Adobe · 커닝과 트래킹','https://helpx.adobe.com/indesign/using/kerning-tracking.html'],
 ['Adobe · 행간','https://helpx.adobe.com/indesign/using/leading.html'],
 ['Adobe · 경로에 문자 입력','https://helpx.adobe.com/illustrator/using/creating-type-path.html']
]
atlas.guide.refs.T=typeRefs
function directions(row,lang='pair'){
 const parts=[]
 if(lang!=='latin')parts.push('한글 문구 「'+row.ko+'」\n'+row.k)
 if(lang!=='ko')parts.push('영문 문구 「'+row.latin+'」\n'+row.e)
 return row.name+' 기법으로 '+(lang==='pair'?'한영 병기':'타이포그래피')+' 시안을 만들어줘.\n'+parts.join('\n')+
  (lang==='pair'?'\n한글을 위에, 영문을 아래에 놓고 두 영역의 시각적 무게를 맞춰줘.':'')+
  (row.ko.includes(' / ')?'\n슬래시는 정보 구분용이니 인쇄하지 마.':'')+'\n문구의 철자와 띄어쓰기, 대소문자를 유지하고 다른 문구는 추가하지 마.'
}
const typeMap=new Map()
for(const row of typeRows){
 const original=atlas.items.find(a=>a.id===row.id)
 if(original){row.name=original.name;row.en=original.en}
 const item={...row,cat:'T',src:'assets/type-'+row.id+'.svg',baseSrc:'assets/type-'+row.id+'-base.svg',
  desc:row.principle,prompt:directions(row),tags:'한글 영문 한영 타이포 조판 레터링 typography '+row.ko+' '+row.latin+' '+row.k+' '+row.e}
 typeMap.set(row.id,item)
 if(original)original.tags=(original.tags||'')+' '+item.tags+' '+row.group
 else atlas.items.push(item)
}
const typeLibrary=Array.from(typeMap.values())
const typeOrder=new Map(typeLibrary.map((a,i)=>[a.id,i]))
function typeMode(){return panel.open?panel.classList.contains('T'):cat==='T'}
function inView(id){
 return typeMode()&&typeMap.has(id)?typeMap.get(id):get(id)
}
const typeTools=[
 ['ko','한글','글자의 모양'],['latin','영문','Forms of Type']
]
function typeGuide(){
 return `<h3>한글과 영문을 직접 조판해 보기</h3>
 <p>두 문구의 자간과 굵기, 크기를 각각 바꿔 보세요. 글자의 크기가 같아도 한글의 받침과 영문 소문자가 차지하는 면적은 다릅니다. 아래 미리보기는 기기의 기본 서체로 표시됩니다.</p>
 <div class="typeLab">
 ${typeTools.map(([lang,label,word])=>`<section data-script="${lang}"><label>${label}<input type="text" value="${word}" maxlength="60" aria-label="${label} 예시 문구"></label><div class="proof" lang="${lang==='ko'?'ko':'en'}"></div>
 <div class="sliders">${[['크기',16,80,lang==='ko'?42:50,1,'px'],['굵기',100,900,700,100,''],['자간',-10,40,0,1,'/100 em']].map(([name,min,max,value,step,unit])=>`<label>${name} <output></output><input type="range" min="${min}" max="${max}" value="${value}" step="${step}" aria-label="${label} ${name}" data-unit="${unit}"></label>`).join('')}</div></section>`).join('')}
 <div class="actions"><button class="solid" data-action="copyLab">${icon('copy')}내 설정 복사</button><button data-action="resetLab">처음 값으로</button></div>
 </div><h3>비교할 때 보는 세 가지</h3>${notes([
 ['글자 사이와 단어 사이','먼저 글줄 전체의 간격을 조절하고 한두 쌍만 유난히 멀어 보이면 커닝을 다듬으세요. 한글 자모를 떨어뜨리지 말고 조합된 음절을 기준으로 봅니다.'],
 ['나란히 놓았을 때의 높이','한글 네모틀과 영문 대문자 높이, 소문자의 몸통 높이를 따로 봅니다. 같은 크기로 출발한 뒤 작아 보이는 쪽만 조금 키우고 기준선을 조정하세요.'],
 ['화면과 최종 출력의 차이','도판은 조판 차이를 보여주는 벡터 예시입니다. 실제 제작은 편집 가능한 문자로 옮겨 맞춤법과 줄바꿈을 대조하고 최종 크기로 출력해 보세요.']
 ])}<h3>도판에 사용한 서체</h3><p>Pretendard, 나눔명조, DM Serif Text로 제작했습니다. 기본과 적용은 비교를 위한 두 시안입니다.</p>
 <div class="links">${links(typeRefs)}</div>`
}
function renderLab(){
 const req=[]
 panel.querySelectorAll('[data-script]').forEach((section,i)=>{
  const text=section.querySelector('input').value
  const [size,weight,spacing]=Array.from(section.querySelectorAll('input[type=range]'),el=>{
   el.previousElementSibling.value=el.dataset.unit==='/100 em'?(Number(el.value)/100).toFixed(2)+'em':el.value+el.dataset.unit
   return Number(el.value)
  })
  const proof=section.querySelector('.proof')
  proof.textContent=text
  Object.assign(proof.style,{fontSize:size+'px',fontWeight:weight,letterSpacing:(spacing/100)+'em'})
  if(text.trim())req.push(typeTools[i][1]+' 「'+text+'」 — '+size+'px, 굵기 '+weight+', 자간 '+(spacing/100).toFixed(2)+'em')
 })
 return req.length?'다음 문구를 순서대로 조판해줘.\n'+req.join('\n')+'\n입력한 문구의 철자, 대소문자와 띄어쓰기를 유지하고, 실제 적용한 서체에서 획이 붙거나 잘리는 곳을 확인해줘.':''
}
let typeDrafts={}
function typeDetail(a,heading){
 typeDrafts={pair:a.prompt,ko:directions(a,'ko'),latin:directions(a,'latin')}
 const original=get(a.id)
 const originalLink=atlas.files?.[original.cat]
 const src=original.cat==='T'?'':`<details class="originalType"><summary>기존 ${cats[original.cat]} 도판과 설명</summary>
 ${original.before?`<div class="pair">${[original.before,original.src].map((src,i)=>`<figure>${picture({...original,src},original.labels[i])}<figcaption>${original.labels[i]}</figcaption></figure>`).join('')}</div>`:picture(original)}
 <p>${esc(original.desc)}</p>${original.how?notes([[original.use||'적용 방법',original.how]]):''}
 ${notes([['기존 제작 프롬프트',original.prompt],...(original.short?[['원문 지시문',original.short]]:[])],true)}
 ${originalLink?`<a target="_blank" rel="noopener" href="${originalLink}#${original.anchor}">원본 도감에서 보기 ↗</a>`:''}</details>`
 const examples=[['A　기본 조판',a.baseSrc],['B　기법 적용',a.src]]
 const controls=[['pair','한영 병기'],['ko','한글'],['latin','영문']]
 const body=`<div class="typeSheet info">
 <div class="tag">타이포그래피　/　${a.group}</div>
 <h3><span>${a.name} <em>${esc(a.en)}</em></span>${saveBtn(a)}</h3>
 <div class="pair typePair">${examples.map(([t,src])=>`<figure><figcaption>${t}</figcaption>${picture({...a,src},t+' · '+a.ko+' / '+a.latin)}</figure>`).join('')}</div>
 <div class="typeInfo">
 <div><p>${esc(a.desc)}</p><dl>${[['한글',a.ko,a.readKo],['영문',a.latin,a.readEn]].map(([label,text,dir])=>`<dt>${label}　${esc(text)}</dt><dd>${esc(dir)}</dd>`).join('')}</dl></div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label>
 <div class="languages" role="group" aria-label="조판할 문자">${controls.map(([id,t])=>`<button data-action="script" data-id="${id}" aria-pressed="${id==='pair'}">${t}</button>`).join('')}</div>
 <textarea id="prompt" data-script-id="pair" rows="6">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div>
 ${notes([['결과 수정 프롬프트',a.fix]],true)}
 ${src}
 <div class="links"><button data-action="guide" data-id="type">직접 조판해 보기 ↗</button><button data-action="mix">프롬프트 조합 열기 ↗</button></div>
 </div>`
 show(body,heading,'detail T')
}
function chooseScript(id,b){
 const el=$('#prompt')
 typeDrafts[el.dataset.scriptId]=el.value
 el.dataset.scriptId=id
 el.value=typeDrafts[id]
 panel.querySelectorAll('.languages button').forEach(x=>x.setAttribute('aria-pressed',x===b))
}
