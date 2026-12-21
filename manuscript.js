'use strict'
// Only the offline edition carries data URLs. Reuse the same facsimile in both files.
function manuscriptFile(path){
 const files=globalThis.manuscriptDownloads, file=files?.[path]
 if(!Array.isArray(file))return file||path
 const [head,tail,scan]=file
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(head+files[scan]+tail)
}
function manuscriptPrompt(a,kind,subject,spec){
 const lead=`${subject||a.project}에 ${a.name} (${a.en}) 기법을 적용해줘.
${spec||'본문이나 판형이 정해지지 않았다면 우선 필요한 조건을 질문해줘.'}
참고 작품 — ${a.example}, ${a.org}, ${a.use}
관찰 지점 — ${a.spot}. ${a.tag}.
장식 모티프 — ${a.reason}
페이지 구성 — ${a.layout}
추천 배색 — ${a.colorPlan}. 종이와 화면에서 색의 대비를 확인해줘.
점검 기준 — ${a.check}`
 const result={
  design:'새로운 도안 한 면을 정면에서 보여줘. 본문과 장식 사이의 빈 공간도 남겨 줘. 구획선, 장식 스케치, 채색, 세부 선묘 순으로 이 시안을 만드는 방법을 설명해줘.',
  sample:'같은 내용을 인쇄용 펼침면과 모바일 한 화면에 적용해줘. 본문 폭, 안팎 여백, 첫 글자 크기, 장식이 시작하고 멈추는 위치를 나란히 표기하고 축소할 때 덜어 낼 세부를 짚어줘.',
  fix:'검토할 내 시안이 없으면 먼저 요청해줘. 읽는 순서와 여백, 모티프의 의미, 본문 대비와 잘리는 부분을 살피고 위치별 수정 이유와 수정 방법을 우선순위에 따라 제안해줘.'
 }
 return lead+'\n'+result[kind]+'\n실제 사례에서 관찰한 것과 새로 디자인한 부분을 구분해줘. 없는 원문이나 역사적 의미를 지어내지 마.\n참고 도판 '+a.source
}
const manuscriptStudy={
 id:'MS',route:'manuscripts',title:'중세 필사본 장식',
 groups:['여백과 장면','글줄과 첫 구절','테두리와 세밀화'],
 rows:manuscriptExamples.map(x=>x.fields),sources:manuscriptExamples.map(x=>x.source),orgs:manuscriptExamples.map(x=>x.org),
 summary:'여백에 숨은 용부터 한 면을 채운 문자까지, 필사본에서 장식이 글을 읽는 순서를 어떻게 바꾸는지 살펴봅니다.',
 tip:'마지널리아는 여백이라는 위치, 드롤러리는 익살스러운 소재를 가리킵니다. 일루미네이션은 이런 그림과 글자 장식을 널리 아우릅니다. W.39의 첫 글자 위에 엎드린 용처럼 한 그림에 세 이름이 모두 어울릴 수 있습니다.',
 note:'시도서는 시간대별 기도문을 모은 책입니다. 면 번호의 r은 앞면, v는 뒷면입니다. 해설 도판의 붉은 사각형은 확대한 위치입니다. HEX 값은 화면용 추천색이며 안료 분석값과 다를 수 있습니다.'
}
