'use strict'
const identityGroups=['로고 운용','색상 체계','타이포그래피','그래픽 확장']
const identitySources=[
 'https://www.mastercard.com/brandcenter/us/en/brand-requirements/mastercard.html',
 'https://creative.starbucks.com/logos/',
 'https://brandguide.asu.edu/elements-guidelines/logos/seal',
 'https://brand.berkeley.edu/visual-identity/signature-system/',
 'https://developer.spotify.com/personal/documentation/design',
 'https://www.brand.ucla.edu/identity/department-logos',
 'https://www.ibm.com/design/language/ibm-logos/8-bar/',
 'https://design.duolingo.com/illustration/duo',
 'https://www.tiffany.com/world-of-tiffany/heritage/blue-box-story.html',
 'https://design-system.service.gov.uk/get-started/focus-states/',
 'https://www.pentagram.com/work/snap-kitchen',
 'https://developer.apple.com/design/human-interface-guidelines/dark-mode',
 'https://design.google/library/google-ai-era-visual-identity',
 'https://www.ibm.com/design/language/color/',
 'https://www.muji.com/ph/about/',
 'https://content.tfl.gov.uk/standard-tube-map.pdf#page=1',
 'https://www.pentagram.com/work/the-new-republic/story',
 'https://www.ibm.com/design/language/typography/typeface/',
 'https://www.hyundaimotorgroup.com/ko/tv/CONT0000000000105099',
 'https://design-system.service.gov.uk/styles/type-scale/',
 'https://www.coca-colacompany.com/about-us/history/coke-lore-trademark-chronology',
 'https://hara.ndc.co.jp/works/tsutaya/',
 'https://www.pentagram.com/work/vroom',
 'https://www.pentagram.com/work/mastercard/story',
 'https://www.pentagram.com/work/nordoff-and-robbins',
 'https://www.pentagram.com/work/saks-fifth-avenue-look',
 'https://creative.starbucks.com/illustration/',
 'https://www.pentagram.com/work/moma/story',
 'https://www.pentagram.com/work/design-doha-biennial',
 'https://www.pentagram.com/work/the-old-vic',
 'https://www.pentagram.com/work/museum-fuer-film-und-fernsehen-2376',
 'https://www.pentagram.com/work/pienso',
 'https://www.pentagram.com/work/penn-station-west-end-concourse',
 'https://www.pentagram.com/work/brooklyn-museum-of-art',
 'https://www.pentagram.com/work/deus-x-matt-willey'
]
// Packaging ID, technique, title lines, type style, principle, three applications, observed reference
const identityRows=`
30|반응형 로고 체계|Responsive Identity|Room to|breathe.|공간의 향|serif|표시 면적에 따라 전체 이름과 축약 심벌을 교체한다. 두 버전에서 아치의 비례와 여백을 공통으로 유지한다.|아치와 ROOM 09를 함께 배치해 이름을 학습시킨다.|정사각 앱 아이콘에서는 아치만 남기고 이름은 옆에 적는다.|가로 간판은 먼 거리에서 읽도록 전체 이름을 복원한다.|Mastercard|심벌 단독 사용 조건과 이름을 함께 표기하는 조건을 비교한다.
6|심벌 독립 사용|Standalone Symbol|Go by|the sea.|바다로 가는 길|serif|그림만으로 떠올릴 수 있는 실루엣을 정하고 브랜드 이름이 필요한 접점을 구분한다.|새의 부리와 등선이 이름과 분리되어도 인식되는지 본다.|작은 아이콘은 새의 몸통과 부리만으로 방향을 전달한다.|입구에는 새와 이름을 함께 보여 처음 찾는 손님을 안내한다.|Starbucks|사이렌을 워드마크와 분리해 사용하는 기본 원칙을 읽는다.
7|공식 인장과 약식 표식|Seal Hierarchy|First|light.|새벽의 커피|serif|신뢰를 전하는 원형 인장과 자주 보는 작은 표식의 사용처를 나눈다. 인장 안의 글자를 무리하게 줄이지 않는다.|넓은 여백 안에서 원형 상호와 컵을 한 덩어리로 보인다.|축약형에는 컵과 증기만 남겨 원주 글자가 뭉치지 않게 한다.|주문대에서는 정식 인장과 매장 안내를 분리한다.|Arizona State University|공식 인장을 쓸 수 있는 상황과 승인 범위를 살펴본다.
32|가로형 시그니처|Horizontal Signature|Pack|light.|가벼운 여행|bold|심벌과 이름을 한 줄로 묶는 좌우 간격과 중심 높이를 정한다. 폭이 좁아지면 묶음을 분리한다.|가로형 로고를 상단의 짧은 식별자로 쓰고 제목과 간격을 둔다.|좁은 첫 칸에는 심벌만 넣고 브랜드 이름은 다음 칸에 둔다.|긴 사인에서는 이름과 심벌을 한 덩어리로 유지한다.|UC Berkeley|가로 조합과 세로 조합이 어떤 공간에 맞는지 살핀다.
19|보호 공간|Clear Space|Keep it|close.|가까이 두는 것|sans|표식의 한 부분을 여백 단위로 정하고 글자와 이미지가 들어오지 않는 영역을 만든다.|열쇠 구멍 주변은 어두운 여백으로 비워 윤곽을 유지한다.|아이콘 테두리와 내부 표식 사이에 완충 공간을 남긴다.|로고와 방향 안내 사이를 넓게 비워 서로 붙어 보이지 않게 한다.|Spotify|로고와 아이콘의 보호 공간 도해에서 기준으로 삼는 형태를 확인한다.
20|하위 브랜드 조합|Sub-brand Lockup|Ridge|café.|산길 커피점|serif|대표 문장 옆에 지점이나 부문 이름을 붙이는 조합 규칙을 만든다. 지점별로 모기업의 표식을 다시 그리지 않는다.|공통 방패와 지점 이름 RIDGE CAFÉ의 위계를 나눈다.|앱 아이콘은 공통 문장으로 통일하고 첫 화면에서 지점을 밝힌다.|매장명과 대표 문장 사이를 선으로 구분해 계열 관계를 보인다.|UCLA|학교 로고와 학과 이름이 결합되는 방식을 확인한다.
17|단색과 반전형|Positive & Negative|Soft|forms.|부드러운 형태|serif|밝은 면의 짙은 로고와 짙은 면의 밝은 로고를 쌍으로 설계한다. 배경이 달라져도 합자의 가는 틈이 남아야 한다.|밝은 종이 위에 단색 합자를 정갈하게 놓는다.|작은 썸네일에서는 바탕을 뒤집어 실루엣을 뚜렷하게 만든다.|짙은 사인 바탕에는 로고를 밝은 한 색으로 통일한다.|IBM 8-Bar|검은 줄 버전과 흰 줄 버전의 획 두께를 비교한다.
25|마스코트 운용|Mascot System|Play|all day!|오늘도 놀자|bold|캐릭터를 로고와 콘텐츠에 함께 쓸 때 고정할 얼굴 비례와 바꿀 수 있는 장식의 범위를 나눈다.|고양이 얼굴에 놀이를 연상시키는 주변 도형을 더한다.|작은 공간에서는 주변 장식을 걷고 귀와 눈을 남긴다.|가게 간판에서는 얼굴에 이름을 붙여 상호로 읽히게 한다.|Duolingo|Duo의 여러 감정과 동작에서 유지하는 얼굴과 날개의 특징을 비교한다.
9|시그니처 컬러|Signature Color|Less|waste.|다시 채우기|bold|특정 색이 이름보다 먼저 인식되도록 큰 바탕과 작은 포인트를 번갈아 사용한다.|주홍을 페이지 끝까지 채워 멀리서 보이는 색 면적을 확보한다.|아이콘 안에 주홍을 남겨 다른 앱과 구분한다.|어두운 사인에서는 같은 주홍을 밝은 글자와 대비해 쓴다.|Tiffany & Co.|블루 박스의 색과 포장 경험이 브랜드의 기억으로 이어지는 맥락을 살핀다.
3|기능색과 대비|Functional Contrast|Built|to last.|오래 쓰는 도구|mono|주의를 끄는 색에 행동이나 방향이라는 의미를 부여한다. 색이 없어도 기호와 글자로 같은 내용을 전달한다.|작업 지시처럼 제목과 표시선을 형광색으로 찍는다.|선택 영역은 밝은 바탕에 짙은 글자와 화살표로 표시한다.|사인의 진행 방향과 이름을 같은 고대비 조합으로 통일한다.|GOV.UK|노랑과 검정을 함께 쓰는 포커스 표시와 굵은 밑줄의 역할을 살핀다.
16|제품군 색상 코드|Range Coding|Colour|No. 03|안료 색인|mono|공통 브랜드색 옆에 품목별 색띠와 번호를 둔다. 색을 구분하기 어려울 때 번호가 보조 단서가 된다.|03이라는 번호와 주황 표본을 한 시야에 놓는다.|작은 미리보기에도 품번과 표본을 함께 남긴다.|안내판에서는 공통 로고를 유지하고 번호로 제품군을 나눈다.|Snap Kitchen|단백질 종류에 따른 메뉴 색상과 매장 안내 그래픽의 대응을 확인한다.
15|라이트·다크 팔레트|Light & Dark Themes|After|hours.|해가 진 뒤|serif|표면색과 글자색을 역할로 지정해 배경 밝기가 바뀔 때도 상징과 정보 위계를 유지한다.|어두운 남색 면에 금빛 제목으로 빛의 인상을 만든다.|화면의 밝은 카드에는 어두운 글자를 사용해 대비를 바꾼다.|밝은 간판에서도 해의 중심과 둘레가 분리되는지 살핀다.|Apple|다크 모드에서 콘텐츠와 인터페이스의 색을 조정하는 원칙을 읽는다.
21|그라디언트 시그니처|Gradient Identity|In full|flight.|나비의 비행|serif|고정된 시작색과 끝색, 진행 방향을 반복한다. 색이 복잡하게 섞인 부분에서 본문을 분리한다.|겹친 날개에 밝은 분홍에서 짙은 자두색으로 흐르는 변화를 준다.|작은 아이콘에는 복잡한 색 변화 대신 날개 윤곽을 남긴다.|사인에서는 색 흐름을 장식 영역으로 제한하고 상호는 단색으로 둔다.|Google Design|서비스 아이콘의 색상 변화와 공통 그라디언트 띠를 대조한다.
10|톤 단계와 깊이|Tonal Palette|Slow|down.|천천히 쉬기|bold|한 색 계열의 밝기 단계를 구분해 바탕, 그래픽, 글자에 서로 다른 깊이를 준다.|밝은 물빛과 중간 파랑, 짙은 남색을 겹쳐 수면을 표현한다.|작은 아이콘은 가장 밝고 어두운 두 단계로 단순화한다.|주요 글자에는 장식용 중간색보다 대비가 큰 색을 쓴다.|IBM Color|색상군과 명도 단계가 팔레트 안에서 어떻게 조직되는지 본다.
26|소재색을 살린 배색|Material-led Palette|Leaf by|leaf.|잎을 모아|serif|인쇄하지 않은 바탕의 색을 팔레트에 포함한다. 화면에서의 모사색과 실제 재료 견본을 구분한다.|연두 종이를 가정해 잎맥과 글자 사이에 바탕이 드러나게 둔다.|디지털 표면에서는 종이의 밝은 톤을 단색으로 옮긴다.|사인은 재료색과 글자색을 뒤집어 윤곽을 살린다.|MUJI|가공을 줄인 종이가 포장과 라벨에 적용되는 과정을 본다.
29|색을 이용한 길 찾기|Wayfinding Color|Pier|No. 02|두 번째 부두|bold|구역의 식별색과 번호, 진행 방향을 반복해 경로를 기억하게 한다. 색에만 의존하지 않는다.|물결과 경로가 구분되도록 주황 선 옆에 목적지 번호를 표기한다.|좁은 화면에 번호와 이동 기호를 우선 배치한다.|큰 방향 화살표와 부두 번호를 같은 줄에서 읽도록 한다.|Transport for London|런던 노선도의 색 선과 노선명 범례를 번갈아 살펴본다.
1|세리프와 획 대비|Contrast Serif|Peau|de soir.|저녁의 향|serif|굵은 세로획과 가는 연결획의 차이를 제목의 목소리로 삼는다. 작은 설명은 획 차이가 덜한 산세리프로 분리한다.|향수 이름은 크게, 용량과 보조 문구는 짧고 단순하게 둔다.|가는 세리프가 뭉개지지 않게 제목 줄 수를 제한한다.|거리를 두고 보아도 글자 사이의 흰 공간이 살아 있는지 확인한다.|The New Republic|제호의 벌어지는 세리프와 강한 획 대비가 표지에 주는 인상을 본다.
2|고정폭 정보 체계|Monospaced Data|Level|up_01|한 단계 위로|mono|모든 글자의 폭이 같은 서체로 코드와 수치를 배열해 내용이 달라져도 기준선을 유지한다.|픽셀 그림과 글자가 비슷한 격자 리듬을 갖도록 한다.|레벨과 번호가 바뀌어도 자릿수를 유지한다.|구역 코드는 이름과 다른 크기로 보여 경계를 만든다.|IBM Plex|Plex Mono와 다른 계열에서 숫자와 기호가 차지하는 폭을 비교한다.
11|한영 병기와 시각 보정|Bilingual Type Pairing|Draw|together.|함께 그려요|bold|한글 네모틀과 라틴 소문자의 실제 검은 면적을 보고 크기와 기준선을 따로 조절한다.|한글 제목과 영문 구절이 서로의 행간을 침범하지 않게 맞춘다.|첫 화면에서 두 문자 체계가 같은 위계로 읽히는지 살핀다.|한글 상호 옆에 영문 안내를 두고 가운데 높이를 맞춘다.|Hyundai Sans UI|기존 브랜드 서체의 형태가 차량 화면용 서체에 이어지는 방식을 본다.
13|편집 위계와 크기 단계|Type Scale|One more|chapter.|다음 장으로|serif|표제, 소제목, 기록 정보에 반복할 크기와 행간의 조합을 정한다. 판형이 작아지면 위계의 수를 줄인다.|제목 두 줄과 작은 발행 정보를 분리해 독서 순서를 만든다.|가장 큰 제목과 한 줄의 안내만 남겨 폭을 확보한다.|가까이서 읽을 상세 정보는 덜어내고 구역과 이름을 남긴다.|GOV.UK Type Scale|글자 크기와 줄 높이가 함께 바뀌는 단계를 비교한다.
8|필기체와 정보체의 분업|Script & Support Type|Sweet|escape!|달콤한 휴식|italic|필기체는 브랜드의 이름과 감정을 맡기고 맛이나 수량 같은 정보는 구조가 단순한 서체로 구분한다.|서명의 긴 끝획과 제목의 기울기가 같은 쪽으로 흐르게 한다.|작은 크기에는 장식이 적은 아이콘과 평이한 본문을 둔다.|상호의 곡선과 안내 문자의 직선을 분리한다.|Coca-Cola|스펜서체에서 출발한 서명이 상표로 다듬어진 과정을 본다.
23|문자형 표식과 세로 조판|Vertical Wordmark|Forest|tea.|숲의 차|serif|문자를 하나의 정사각 표식으로 묶고 세로로 읽는 짧은 제목과 가로로 읽는 정보를 구분한다.|낙관의 네모와 세로 제목을 다른 축에 두어 읽는 순서를 만든다.|앱에서는 낙관을 남기고 긴 설명을 가로쓰기한다.|가로 사인에서도 낙관의 비례를 고정한다.|蔦屋書店 · 하라 디자인 연구소|한자 로고가 입자 그래픽과 사인으로 확장되는 방식을 관찰한다.
27|기울기와 운동감|Directional Italics|Run the|city.|도시를 달리다|italic|글자의 기울기와 선의 진행 방향을 하나로 맞춰 정지된 화면에서도 속도를 느끼게 한다.|짧은 동사를 굵게 기울이고 속도선을 같은 방향으로 보낸다.|행동 문구는 짧게 줄이되 기록 숫자는 기울이지 않는다.|방향 기호와 로고의 기울기가 충돌하지 않는지 확인한다.|Vroom|전용 이탤릭 서체로 전진감을 전달하는 방식을 본다.
18|심벌과 글자의 형태 통일|Shape Echo|Art by|the sea.|바다의 예술|sans|심벌에서 반복되는 원과 곡선을 글자의 속공간이나 배치 축에도 적용해 하나의 인상을 만든다.|원호 레터링의 중심과 방사형 그래픽의 중심을 맞춘다.|원을 줄였을 때에도 중심의 빛 모양을 남긴다.|가로 문자 옆에서는 원형 상징을 독립된 단위로 둔다.|Mastercard · Pentagram|겹친 두 원과 원형 뼈대를 가진 워드마크의 관계를 비교한다.
12|소리를 옮긴 그래픽|Sonic Motif|Sound|in waves.|소리의 물결|bold|소리의 높낮이나 간격을 선의 진폭과 반복으로 번역한다. 소리가 없는 매체에서도 하나의 리듬을 남긴다.|큰 물결을 잘라 화면을 가로지르는 박자를 만든다.|아이콘에는 세 줄만 남겨 파형의 특징을 전달한다.|띠 형태의 사인 끝까지 파동이 이어지게 한다.|Nordoff and Robbins|음파에서 출발한 도형이 두 글자를 연결하는 부분을 본다.
14|심벌 반복 패턴|Supergraphic Pattern|Petal|season.|꽃잎의 계절|serif|로고에서 작은 모듈을 뽑아 간격과 회전 규칙을 정한다. 큰 무늬와 작은 표식의 역할을 나눈다.|꽃잎을 반복하되 제목 뒤에는 복잡한 패턴을 피한다.|작은 칸에서는 꽃 한 송이만으로 식별한다.|무늬는 간판 끝에 모아 상호와 섞이지 않게 한다.|Saks Fifth Avenue LOOK|기하학적인 문자가 쇼핑백과 카탈로그에서 텍스처로 바뀌는 지점을 본다.
4|일러스트레이션 문법|Illustration Language|Slice of|sun.|한 조각의 햇살|bold|재료의 특징을 같은 곡률과 색 수로 단순화한다. 새 재료를 그려도 같은 브랜드로 보이게 한다.|과일 단면과 잎을 로고에 쓰인 원과 반원에서 전개한다.|작은 아이콘에는 가장 특징적인 잎과 반원만 남긴다.|사인에는 과일의 주홍색을 되풀이해 인상을 이어간다.|Starbucks Illustration|브랜드의 공통 정서와 제품별 그림의 차이를 대조한다.
5|확대와 크롭|Graphic Cropping|Above|the line.|능선 위로|bold|상징의 일부를 대담하게 화면 밖으로 확장한다. 전체 로고를 별도로 남겨 잘린 그래픽과 식별 표식을 구분한다.|삼각 능선의 양끝을 잘라 높이와 거리감을 강조한다.|아이콘에서는 바깥 윤곽 전체가 보이도록 여백을 복원한다.|안내를 가리지 않는 끝부분에만 큰 대각선을 둔다.|MoMA|작품을 과감히 자른 부분과 완전한 로고의 대비를 살핀다.
22|다국어 공간 안내|Multilingual Signage|Stay|awhile.|잠시 머물다|serif|두 언어의 순서와 방향 기호 위치를 통일한다. 가로폭이 짧으면 언어마다 한 줄을 배정한다.|해 모양 아래 한글과 영문을 독립된 줄로 배치한다.|두 언어에서 모두 숙소 이름과 첫 안내가 보이게 한다.|방향 화살표는 공유하고 언어는 서로 다른 줄에 정렬한다.|Design Doha Biennial|아랍어와 영어가 동등하게 등장하는 이중 언어 구조를 본다.
24|고정 그리드와 가변 콘텐츠|Editorial Grid|Field|notes.|현장 기록|mono|로고와 일련번호의 기준선은 고정하고 중앙 이미지와 제목만 교체한다. 다른 호를 펼쳐도 같은 시리즈임을 알 수 있다.|세로 열과 가로 기준선이 교차하는 지점에 제목과 도형을 맞춘다.|행 수를 줄이면서 번호와 제목의 선후 관계는 유지한다.|좁은 표지판에서는 세로 열을 가로 칸으로 전환한다.|The Old Vic|공연별 그림과 색상이 달라질 때 유지되는 포스터 그리드를 찾는다.
28|연결 그래픽|Connecting Device|Paper|in motion.|종이가 흐르다|serif|로고에서 출발한 하나의 띠를 여러 접점에 이어 붙인다. 방향을 바꿀 때 앞뒷면 색을 구분한다.|종이가 꺾이는 지점을 그래픽의 초점으로 삼는다.|작은 아이콘에는 첫 접힘만 남겨 단순화한다.|긴 공간에서는 접힌 띠를 따라 시선이 이동하게 한다.|Museum für Film und Fernsehen|로고의 지그재그 띠가 전시 공간의 여러 층을 연결하는 장면을 본다.
31|모듈형 그래픽 도구|Modular Toolkit|Build|in parts.|조각을 모아|bold|공통 각도와 단위를 가진 블록을 정의하고 필요에 따라 조립한다. 조합이 달라져도 모서리와 면의 색은 통일한다.|세 면의 색이 다른 블록을 같은 방향으로 반복한다.|기본 모듈 하나를 아이콘으로 쓴다.|표지판 끝에는 여러 블록을 이어 공간의 깊이를 보여준다.|Pienso|제품 기능을 조합 가능한 기하학 블록으로 표현하는 방법을 본다.
12|슈퍼그래픽|Supergraphics|Hall|02|두 번째 홀|bold|건물의 벽, 기둥, 바닥을 하나의 화면처럼 쓰는 대형 그래픽이다. 색면과 글자가 모서리를 넘으며 공간의 크기와 방향을 느끼게 한다. 이 예에서는 큰 02가 목적지를, 기둥을 감싸는 물결이 이동 방향을 알려 준다.|홀 번호와 파동을 크게 인쇄하고 행사 이름은 모서리에 작게 둔다.|홀 번호를 먼저 읽게 하고 하단의 파동으로 현장과 연결한다.|벽과 기둥을 펼쳐 각 면의 시작과 끝을 표시한다. 기둥 모서리에서 파동의 높이를 맞추고 숫자는 한 면 안에 둔다.|Pentagram · Penn Station West End Concourse|뉴욕 펜역의 긴 벽을 따라 이어지는 방향 안내와 기둥의 선로 번호를 비교한다. 벽 전체에서 읽히는 정보와 가까이서 읽는 정보의 크기가 다르다.
26|호딩 그래픽|Hoarding Graphics|Grow|with us.|곧 문을 열어요|serif|공사장이나 새 매장을 둘러싼 임시 가림막에 입점 소식, 안내, 브랜드 이야기를 담는 그래픽이다. 보행자가 어느 지점에서 보기 시작해도 내용을 파악할 수 있게 긴 면을 짧은 단위로 나눈다.|두 장의 큰 잎으로 개점 소식을 강조하고 나머지 면을 비운다.|공지 제목 아래에 반복되는 잎의 일부를 남겨 공사 현장과 연결한다.|판마다 글자를 완결하고 이음새에 걸쳐도 되는 잎과 분리한다. 출입문에는 글자를 두지 않고 양 끝에 매장 이름을 반복한다.|Pentagram · Brooklyn Museum of Art|브루클린 미술관 정면 공사 중 설치한 가림막이다. 건물 앞을 지날 때 한눈에 보이는 구간과 걸으면서 차례로 보게 되는 구간을 나눠 살핀다.
32|비어컬 리버리|Vehicle Livery|On the|move.|오늘도 배송 중|italic|차량 외부의 도색, 띠, 로고, 식별 번호를 통일하는 시각 체계다. 래핑은 이를 구현하는 방법 중 하나다. 옆을 지나갈 때는 큰 이름을, 뒤에서 볼 때는 짧은 표식과 차량 번호를 읽도록 구성한다.|차체의 사선 띠를 포스터 끝까지 연장해 진행 방향을 표현한다.|배송 상태 문구 아래에 차체의 색띠를 짧게 반복한다.|측면과 후면을 분리해 그린다. 뒷문 중앙 이음선 양쪽에 심벌과 차량 번호를 따로 놓고 측면 이름은 바퀴와 손잡이 위에 둔다.|Pentagram · Deus × Matt Willey|랠리에서 영감을 얻은 미니 쿠퍼의 레터링과 차체 그래픽이 의류까지 확장되는 사례다. 차체에 맞춰 달라진 비율과 작게 옮겨도 남는 식별 요소를 비교한다.
`.trim().split('\n')
const identityTypes={
 bold:['굵은 산세리프','Arial, sans-serif',900,'normal','-0.05em'],
 sans:['산세리프','Arial, sans-serif',500,'normal','-0.03em'],
 serif:['세리프','Georgia, "Times New Roman", serif',400,'normal','-0.045em'],
 mono:['고정폭','"Courier New", monospace',700,'normal','-0.055em'],
 italic:['이탤릭 산세리프','Arial, sans-serif',900,'italic','-0.05em']
}
const identityModes={board:'전체 비교',poster:'포스터',mobile:'모바일',sign:'공간 사인',pack:'패키지'}
const fieldGroup='공간과 이동 그래픽'
const fieldModes={board:'현장 적용',sign:'전개도',poster:'포스터',mobile:'모바일',pack:'패키지'}
const identityLabels=a=>a.field?fieldModes:identityModes
const fieldStudies={
 Supergraphics:{
  surface:'공연장 입구',tags:'수퍼그래픽 건축 그래픽 환경 그래픽 대형 벽면 그래픽 웨이파인딩 벽화 공간 브랜딩 environmental graphics wayfinding',
  process:'입구까지의 보행 동선을 표시하고 정면과 사선에서 보이는 면을 나눠줘. 벽과 기둥의 실측 전개도에 색띠와 안내 번호를 배치한 뒤 두 시점에서 보이는 모습을 보여줘.',
  check:'기둥 뒤에서 02의 일부가 사라지는지 확인해줘. 숫자를 한 면 안으로 옮기고 맞닿는 색띠의 끝점과 높이를 대조해줘.'
 },
 'Hoarding Graphics':{
  surface:'식물 편집숍 공사 가림막',tags:'호딩그래픽 가림막 그래픽 가설울타리 공사장 펜스 휀스 가림벽 가벽 시공 가림판 공사 펜스 construction hoarding site fence',
  process:'가림막 전체 길이와 판 폭, 출입문, 유지할 안내판 위치를 먼저 확인해줘. 양방향으로 걸으며 읽는 순서를 설계하고 전체 거리 풍경과 패널 번호를 매긴 분할도를 보여줘.',
  check:'한 패널을 교체하거나 문을 열어도 매장 이름과 개점 안내가 남는지 점검해줘. 판 사이에 걸린 글자는 안쪽으로 옮기고 확인되지 않은 개점일은 비워둬.'
 },
 'Vehicle Livery':{
  surface:'도심 배송 밴',tags:'비히클 리버리 비이클 리버리 비클 리버리 비어클 리버리 비히클 래핑 비에클 리버리 차량 리버리 차량 그래픽 차량 래핑 차량 랩핑 차체 광고 차량 도색 플릿 브랜딩 fleet branding vehicle wrap car wrapping',
  process:'차종과 연식에 맞는 도면을 요청하고 좌우 측면과 후면에 이름과 식별 번호를 배치해줘. 반대편에서도 글자는 바르게 읽히고 띠는 진행 방향을 따르게 해줘. 주행 중 측면과 정차 중 후면의 시안을 제시해줘.',
  check:'문을 열고 닫을 때 이름이 잘리거나 뜻이 바뀌는지 점검해줘. 창문, 등화류, 센서, 번호판, 휠 아치, 손잡이와 주요 글자가 겹치면 위치를 수정해줘.'
 }
}
const identityLibrary=identityRows.map((row,i)=>{
 const [key,name,en,line1,line2,ko,type,desc,poster,mobile,sign,source,observe]=row.split('|')
 const pack=packLibrary.find(p=>p.no===+key),{logo}=pack,brand=logo.brand
 const colors=pack.colors.slice(0,3)
 if(key==='3')colors[2]='#FAFAEE'
 if(key==='18')colors[2]='#F7EFDF'
 const field=fieldStudies[en]
 const example=[source,identitySources[i]],use=field?.surface||logo.use,group=field?fieldGroup:identityGroups[Math.floor(i/8)]
 const applications=field?{sign,poster,mobile,pack:pack.steps[1]}:{poster,mobile,sign,pack:pack.steps[1]}
 const typography=identityTypes[type][0],title=line1+' '+line2
 const mix=`${name} 원칙으로 통일해줘. ${desc} 매체마다 유지할 요소와 변경할 요소를 나눠 보여줘.`
 const prompt=field?`${brand}의 ${use}에 적용할 ${name} (${en}) 시안을 설계해줘. ${desc}
${field.process}
${logo.name}의 비례를 유지하고 바탕 ${colors[0]}, 기본 ${colors[1]}, 강조 ${colors[2]}로 구성해줘. 제목은 ${typography}로 조판해줘. ${sign}
${field.check} 실측하지 않은 값은 임의로 정하지 말고 개념도에 확인할 부분을 표시해줘.`:`${use} 브랜드 「${brand}」의 비주얼 아이덴티티를 설계해줘. ${mix}
${logo.name}를 바탕으로 기본형과 축약형을 제시하고, 바탕 ${colors[0]}, 기본 ${colors[1]}, 강조 ${colors[2]}로 배색해줘. 제목에는 ${typography}, 안내 문구에는 산세리프를 사용해줘. 대표 문구는 “${title}”와 “${ko}”야.
${Object.entries(applications).map(([m,s])=>identityModes[m]+' — '+s).join('\n')}
한 장의 비교 보드에 네 매체를 배치하고 작은 아이콘의 식별성, 글자 대비, 로고 변형 여부를 점검해줘.`
 const fix=field?`${brand}의 ${name} 시안을 검토해줘. ${field.check} 변경 전후를 같은 시점에서 비교해줘.`:`${brand} 시안의 로고 비례와 기본 팔레트를 유지해줘. 모바일과 공간 사인은 다음 기준으로 각각 수정하고 바뀐 부분을 비교해줘. ${mobile} ${sign}`
 return {id:'V'+(i+1),no:i+1,name,en,field,group,desc,pack,logo,brand,colors,example,observe,applications,type,line1,line2,ko,typography,mix,prompt,fix,use,tags:[field?.tags,brand,source,observe,ko,typography,'브랜딩 브랜드 아이덴티티 비주얼 시스템 BI VI CI branding visual brand identity design system',...colors].join(' ')}
})
atlas.items.push(...identityLibrary)
