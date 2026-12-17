'use strict'
const logoGroups=['글자와 레터링','심벌과 엠블럼','형태와 지각','조합과 확장']
const logoRefs=[
 ['Adobe · 패스파인더로 면 결합하기','https://helpx.adobe.com/illustrator/desktop/manage-objects/reshape-transform-objects/pathfinder-panel-overview.html'],
 ['Adobe · 커닝과 트래킹','https://helpx.adobe.com/indesign/using/kerning-tracking.html']
]
atlas.guide.refs.B=logoRefs
// Stable code, method, English, brand, field, principle, three drawing operations, brief, revision, keywords.
const logoRows=`
1|기하학 워드마크|Geometric Wordmark|nono|생활용품|브랜드 이름을 소수의 기본 형태로 다시 그린다. 반복은 리듬을 만들고 한 곳의 예외는 이름을 기억하는 단서가 된다.|반원의 다리를 아래로 연 n과 닫힌 원 o를 같은 굵기로 그린다.|두 글자를 한 쌍으로 복제하고 위와 아래의 높이를 비교한다.|네 글자를 가까이 붙이되 바탕색이 끊기지 않을 틈을 남긴다.|소문자 n과 o를 둥근 획으로 두 번 반복하고 마지막 o 안에만 밝은 점을 넣어줘.|n의 어깨와 o 윗면의 높이를 통일해줘. 마지막 o의 점이 바깥 획에 붙지 않게 줄여줘.|로고타입 영문 산세리프 원
2|한글 네모틀|Hangul Lettering|모모|어린이 문구|한글 음절을 자모의 결합 구조에서 출발해 설계한다. 같은 모듈을 반복해도 받침이나 모음의 위치가 먼저 읽혀야 한다.|ㅁ은 가로로 긴 네모, ㅗ는 짧은 세로획과 긴 가로획으로 나눈다.|중심선 위에 두 자모를 쌓고 사이에 가는 틈을 남긴다.|모를 한 번 복제하고 두 음절의 가로획 사이를 띄운다.|굵은 ㅁ과 ㅗ로 모모를 그려줘. 두 ㅁ의 가운데에 주황색 점을 하나씩 넣어 눈처럼 보이게 해줘.|점보다 자모가 먼저 읽히도록 점을 작게 줄이고 ㅁ 아래와 ㅗ 사이의 틈을 넓혀줘.|한글 로고 자모 조합형 국문
3|모노그램|Monogram|HABIT BOOKS|독립 출판|두 이니셜에 공통으로 쓰이는 획을 찾아 하나의 부호로 묶는다. 겹친 자리가 두꺼워지면 한 글자가 다른 글자를 덮는 것처럼 보인다.|H의 오른쪽과 B의 왼쪽에 같은 길이의 기둥을 만든다.|B를 왼쪽으로 옮겨 두 기둥을 정확히 포갠다.|H의 가로획과 B의 두 곡선이 한 높이에서 만나게 한다.|대문자 H와 B가 세로획 하나를 공유하도록 합치고 아래에 전체 이름을 자간 넓은 대문자로 넣어줘.|공유 기둥을 한 획 두께로 줄이고 B의 아래쪽 속공간을 위쪽보다 살짝 키워줘.|이니셜 합자 HB 레터마크
4|단일 문자 심벌|Letterform Mark|ALTO|등산 장비|이름의 첫 글자에 업종을 떠올리게 하는 실루엣을 더한다. A의 빗변이 동시에 산의 경사로 읽힌다.|A의 두 사선과 가로획을 가는 선으로 잡는다.|가로획을 덜어 내고 두 빗변을 두껍게 연결한다.|열린 아래쪽에 작은 봉우리를 넣고 양옆 틈을 맞춘다.|A의 윤곽을 산봉우리로 그리고 가운데 아래에 독립된 주황 삼각형을 넣어줘. 오른쪽에는 ALTO를 가로로 놓아줘.|작은 봉우리와 바깥 산 사이에 좁고 일정한 틈을 남겨 단색에서도 분리해줘.|레터폼 알파벳 이니셜 산 A
5|합자 레터링|Ligature|form & thread|섬유 공방|이웃한 글자가 한 획을 함께 쓰도록 새 글자꼴을 만든다. 이 예시는 f와 t의 가로획을 실 한 가닥처럼 잇는다.|위로 휘는 f와 아래로 휘는 t를 따로 그린다.|두 가로획의 높이를 맞추고 한 줄로 연장한다.|접점의 두께와 위아래 곡선의 여백을 맞춘다.|소문자 f와 t의 가로획을 길게 공유한 심벌 아래에 전체 이름을 세리프로 조판해줘.|두 기둥 사이 가로획의 이음매를 없애고 f와 t의 끝이 서로 닿지 않게 해줘.|리거처 연결자 ft
6|스텐실 로고|Stencil Wordmark|ODO|산업 디자인|글자 내부와 외부를 잇는 틈을 만들어 판을 잘라도 안쪽 조각이 떨어지지 않게 한다. 절개 방향 자체를 반복 무늬로 쓴다.|O와 D에서 막힌 안쪽 면을 확인한다.|O 위아래를 같은 축에서 잘라 두 개의 반원으로 나눈다.|D의 위아래에도 틈을 만들어 세 글자의 절개 방향을 맞춘다.|굵은 ODO의 위아래에 수직 절개를 넣고 아래에 INDUSTRIAL WORKS를 작은 글자로 배치해줘.|O와 D가 옆으로 붙지 않게 자간을 늘려줘. 내부의 절개 폭은 그대로 유지해줘.|스텐실 커팅 절개 브리지
7|광학 커닝|Optical Kerning|VÉRA|향수|글자 사이에 남는 공간의 모양을 기준으로 간격을 조절한다. V와 É 사이의 삼각형 여백은 같은 수치의 직선 간격보다 넓게 보일 수 있다.|네 글자를 넉넉히 띄워 각 글자의 윤곽을 확인한다.|세 경계선을 기준으로 V 아래와 R 다리 옆의 빈 곳을 비교한다.|V와 É, R과 A 사이를 각각 좁히고 작은 크기로 다시 본다.|대문자 세리프 VÉRA의 사선 사이를 좁히고 아래에 PARFUMERIE를 넓은 자간으로 놓아줘.|É의 악센트를 유지해줘. V와 É 사이만 조금 더 좁히되 세리프 끝을 겹치지 마.|세리프 자간 트래킹 명조
8|서명형 레터링|Signature Lettering|lulu|디저트 숍|손의 움직임이 드러나는 곡선을 이름의 골격으로 삼는다. 이어 쓰는 부분이 짧아도 글자의 리듬이 유지되는지 살핀다.|긴 고리가 있는 l과 낮은 u를 가는 선으로 이어 본다.|같은 lu를 한 번 더 놓고 두 묶음이 만나는 부분을 표시한다.|고리 높이를 유지하면서 선을 굵게 하고 끝부분을 둥글린다.|lulu를 두 개의 긴 고리로 이어 쓰고 글줄을 오른쪽 위로 10도 올려줘. 끝에는 노란 점 하나를 찍어줘.|두 l의 고리 안이 막히지 않게 폭을 넓히고 가운데 연결선을 매끈하게 다듬어줘.|필기체 캘리그래피 스크립트 손글씨
9|픽토리얼 마크|Pictorial Mark|Tern & Co.|해안 여행사|구체적인 대상을 몇 개의 도형으로 줄인다. 갈매기의 긴 몸과 부리처럼 대상을 구별하게 하는 특징을 먼저 고른다.|작은 머리 원과 몸통 반원의 크기를 정한다.|머리와 몸을 합치고 눈이 될 원은 비운다.|몸 위에 접은 날개, 얼굴 오른쪽에 작은 삼각형 부리를 둔다.|오른쪽을 보는 새를 둥근 머리와 짧은 날개로 만들고 부리 한 곳에만 주황을 써줘. 아래에 이름을 넣어줘.|날개와 몸 사이를 벌리고 눈을 배경이 통하는 구멍으로 남겨줘.|새 동물 심볼 구상 픽토그램
10|실루엣 단순화|Silhouette|Slow Whale|어린이 수영 교실|안쪽 묘사를 줄이고 바깥 윤곽 하나로 대상의 자세를 보여준다. 꼬리의 갈라진 모양과 분수가 고래의 단서다.|둥근 등과 배의 흐름을 선 두 개로 잡는다.|머리를 넓히고 꼬리 끝을 두 갈래로 나눠 면을 채운다.|머리 위에 짧은 물줄기 두 개를 넣고 눈은 작게 비운다.|왼쪽을 보는 고래의 넓은 몸과 오른쪽 위로 올라간 꼬리를 한 면으로 연결해줘. 분수와 이름만 더해줘.|지느러미와 비늘 묘사를 덜어내고 꼬리의 홈이 작은 크기에서도 보이게 해줘.|동물 고래 실루엣 축약
11|추상 마크|Abstract Mark|SWELL|사운드 스튜디오|소리나 움직임처럼 고정된 형태가 없는 대상을 곡선의 리듬으로 옮긴다. 물결 세 겹이 같은 위상으로 움직인다.|하나의 선에 오르막과 내리막을 만든다.|곡선을 넓혀 가운데는 두껍고 양끝은 뾰족한 면을 만든다.|같은 물결을 일정한 높이만큼 내려 세 겹으로 쌓는다.|굵은 물결 세 줄을 쌓고 아래 한 줄만 민트색으로 바꿔줘. SWELL은 간격을 넓힌 대문자로 넣어줘.|세 물결의 굴곡을 같게 맞추고 끝이 바깥쪽에서 닿지 않도록 간격을 조절해줘.|추상 심볼 파도 웨이브 사운드
12|모노라인|Monoline|초록결|식물 편집숍|모든 선에 같은 굵기와 끝처리를 적용한다. 굵기 변화 대신 곡률과 선이 갈라지는 위치로 생동감을 준다.|왼쪽 아래에서 오른쪽 위로 향하는 잎맥을 잡는다.|잎끝을 지나 바깥 윤곽을 따라 줄기로 되돌아온다.|두 짧은 잎맥을 추가하고 모든 선의 굵기와 끝을 통일한다.|녹색 한 줄로 줄기와 잎을 그리고 짧은 잎맥 두 개만 추가해줘. 아래에 초록결을 한글 명조로 넣어줘.|잎맥이 외곽선에 닿지 않게 줄여줘. 줄기 끝과 갈라진 선은 같은 반지름으로 둥글려줘.|선형 라인 아트 식물 잎
13|마스코트|Mascot|mewday|반려동물 용품|반복해서 그릴 수 있는 외곽과 몇 개의 표정 요소로 캐릭터를 만든다. 눈과 입의 거리로 표정을 제어한다.|원 위에 귀가 될 두 삼각형을 세운다.|귀와 볼을 하나의 윤곽으로 연결하고 중앙축을 확인한다.|길쭉한 눈 두 개와 작은 입을 얼굴 아래쪽에 모은다.|고양이 얼굴을 굵은 갈색 선으로 그리고 볼에 짧은 붉은 획을 넣어줘. 아래에 소문자 mewday를 붙여줘.|수염과 털 묘사는 빼고 눈과 입 사이를 조금 좁혀 편안한 표정으로 만들어줘.|캐릭터 동물 고양이
14|원형 엠블럼|Circular Emblem|DAWN ROAST|커피 로스터리|그림과 글자를 닫힌 테두리 안에 넣어 하나의 표장으로 만든다. 바깥 글자 띠의 폭이 작은 크기의 가독성을 결정한다.|반원에 손잡이와 받침을 붙여 커피 잔을 만든다.|잔 위에 김을 두 줄 넣고 안쪽 원으로 감싼다.|바깥 원을 하나 더 그려 이름이 들어갈 띠를 확보한다.|중앙에 김이 나는 잔을 놓고 위쪽 호에 DAWN ROAST, 아래쪽 호에 COFFEE CLUB을 바른 방향으로 둘러줘.|아래쪽 문자의 위가 원 중심을 향하게 하고 양쪽 구분점과 첫 글자 사이를 띄워줘.|커피 엠블렘 배지 배찌 원형 타이포
15|방패 문장|Crest|PINE RIDGE|숲길 탐방 클럽|단단한 테두리 안에 장소를 상징하는 도형을 넣는다. 아래로 좁아지는 윤곽에 맞춰 내부 무게를 배분한다.|가운데 축을 잡고 아래쪽이 뾰족한 방패를 그린다.|두 단으로 꺾인 소나무 가지와 짧은 기둥을 만든다.|방패 안에 나무를 넣고 양쪽 가지와 테두리의 틈을 맞춘다.|소나무를 방패 안에 넣고 아래에 PINE RIDGE를 세리프 대문자로 새겨줘. 한 가지 잉크만 써줘.|나무 밑동과 방패 끝 사이를 더 멀리 두고 좌우 가지가 닿지 않게 해줘.|문장형 크레스트 헤럴드 아웃도어
16|낙관형 로고|Seal Mark|산숲|전통 차실|이름을 작은 틀에 맞춰 응축한다. 붉은 획과 그 사이의 바탕이 함께 무늬를 이룬다.|산과 숲을 따로 놓고 두 글자의 획 밀도를 비교한다.|두 음절의 높이를 맞추고 가운데 틈을 좁힌다.|붉은 직사각 테두리를 두르고 첫 획과 마지막 획 주위를 비운다.|산숲을 가로형 붉은 인장에 담고 아래에 차 실을 작은 글자로 띄워 적어줘. 한글 획의 맺음을 유지해줘.|숲의 받침이 뭉치지 않도록 아래 공간을 늘리고 테두리 두께를 조금 줄여줘.|도장 한글 전통 인장 낙관
17|네거티브 스페이스|Negative Space|Keyfold|보관 서비스|그리지 않은 부분이 두 번째 형태가 되도록 설계한다. 채운 면에서는 문이, 비운 면에서는 열쇠 구멍이 읽힌다.|반원 지붕이 달린 아치의 외곽을 그린다.|가운데에 원과 사다리꼴을 이어 열쇠 구멍을 잡는다.|안쪽 윤곽을 바깥 면에서 빼서 배경이 통하게 한다.|아치 한가운데 열쇠 구멍 모양을 투명하게 뚫어줘. 아래에는 Keyfold를 굵은 세리프로 배치해줘.|열쇠 구멍에 흰색을 덧칠하지 말고 실제로 면을 빼줘. 아래쪽 얇은 벽은 남겨줘.|음각 여백 그림과 바탕 숨은 공간
18|이중 의미|Double Meaning|RIDGE PRESS|산악 출판사|두 사물에서 닮은 구조를 골라 한 부호로 읽히게 한다. 책의 펼침 각도가 산이 있는 지평선과 이어진다.|산의 두 봉우리와 펼친 책 아래의 V자 선을 그린다.|책등을 기준으로 양쪽에 기울어진 두 페이지를 놓는다.|페이지 위에 산을 올리고 책과 산 사이에 가는 틈을 남긴다.|짙은 초록색 펼친 책 위에 주홍색 산 두 봉우리를 넣어줘. 책등과 계곡의 중심을 맞춰줘.|하단의 두 페이지를 붙이지 말고 책등의 세로 틈이 작은 크기에서도 보이게 해줘.|시각적 은유 그림 결합 책 산 중의적
19|폐쇄성|Closure|SOLIN|태양광 연구소|끊어진 윤곽을 눈이 이어서 읽는 성질을 이용한다. 빈 구간을 늘리면 원은 약해지고 개별 조각이 두드러진다.|원의 중심과 반지름을 먼저 정한다.|하나의 두꺼운 호를 그려 양끝을 같은 방향으로 자른다.|한 조각을 60도씩 회전해 여섯 곳에 같은 틈을 남긴다.|떨어진 주황색 원호 여섯 개로 해를 만들고 가운데에 작은 살구색 원을 넣어줘. 아래에는 SOLIN을 넓게 조판해줘.|여섯 원호가 한 원처럼 읽힐 정도로 틈을 줄이되 끝끼리 붙이지 마.|게슈탈트 단절 원호 시지각
20|공유 윤곽|Shared Contour|TWIN FIN|수산 마켓|하나의 선이 두 형태의 경계로 동시에 작용한다. 물고기 한 마리처럼 보이는 바깥틀을 안쪽 선이 두 층으로 나눈다.|등에서 꼬리까지 이어지는 곡선을 그린다.|등을 아래로 비춰 배를 만들고 오른쪽에 삼각 꼬리를 단다.|몸통 중앙에 수평선 하나를 놓고 위아래에 눈을 하나씩 넣는다.|두 물고기가 몸통 경계 한 선을 공유하게 그려줘. 오른쪽의 꼬리는 하나로 묶고 아래에 TWIN FIN을 넣어줘.|눈을 외곽과 중앙선 양쪽에서 띄워줘. 가운데에는 평행선 두 개를 쓰지 말고 한 줄만 남겨줘.|공통선 경계선 물고기 이중 이미지
21|등각 투영|Isometric Mark|Planeform|공간 설계 사무소|서로 다른 방향의 세 면이 평면에서 입체로 읽힌다. 그림자 없이 면 사이의 틈으로 모서리를 구분한다.|세 방향의 선을 한 꼭짓점에서 만나게 그린다.|위와 왼쪽을 마름모 형태의 면으로 바꾼다.|오른쪽 면을 더하고 세 이음매의 간격을 맞춘다.|등각으로 보이는 정육면체의 윗면과 왼쪽 면은 보라, 오른쪽 면은 주황으로 두고 가는 틈을 유지해줘.|세 면이 만나는 중심에 뾰족한 찌꺼기가 남지 않게 모서리를 정리해줘.|아이소메트릭 큐브 입체 기하학
22|회전 반복|Rotational Symmetry|Florée|플라워 스튜디오|한 모듈을 중심 주위로 회전해 반복한다. 모듈의 폭과 중심까지의 거리가 꽃잎 사이 여백을 결정한다.|끝이 뾰족한 꽃잎 한 장을 축 위에 놓는다.|90도씩 돌려 상하좌우 네 장을 만든다.|대각선 사이에도 같은 꽃잎을 넣어 여덟 장으로 늘린다.|꽃잎 한 장을 45도 간격으로 회전해 꽃을 만들고 가운데에 작은 주홍 점을 넣어줘. 아래에 Florée를 이탤릭으로 놓아줘.|꽃잎 뿌리 사이를 조금 벌려 가운데 점이 꽃잎과 붙지 않게 해줘.|꽃 로제트 방사형 회전 대칭
23|픽셀 모듈|Pixel Grid|bitbud|게임 소품점|정해진 격자의 일부만 채워 외곽을 만든다. 한 칸은 디테일의 최소 단위이며 비워 둔 칸도 형태를 만든다.|7×7 격자에서 정사각형 한 칸과 틈의 크기를 정한다.|더듬이와 머리를 채우고 눈 두 칸을 비운다.|양쪽 다리와 발을 붙여 좌우 무게를 맞춘다.|7×7칸의 짙은 사각 픽셀로 작은 로봇을 만들고 아래에 bitbud를 굵은 소문자로 넣어줘.|눈은 각각 빈칸 하나로 유지해줘. 모서리를 둥글리지 말고 픽셀 간격을 통일해줘.|8비트 그리드 도트 로봇 모듈러
24|반사 대칭|Mirror Symmetry|Papillon|패브릭 브랜드|중심축을 사이에 두고 한쪽 형태를 뒤집는다. 축 가까이에 남는 틈이 별도의 몸통처럼 보인다.|나비 날개가 뻗을 방향을 두 사선으로 잡는다.|큰 윗날개와 작은 아랫날개를 한 곡선으로 잇는다.|한쪽 날개를 좌우로 뒤집고 중앙에 좁은 틈을 남긴다.|나비 몸통은 따로 그리지 말고 분홍색 날개 두 면의 틈으로 보여줘. 아래에는 Papillon을 세리프로 넣어줘.|한쪽 날개를 기준으로 반대쪽을 정확히 반사하고 중앙의 빈 폭을 균일하게 해줘.|데칼코마니 거울 좌우대칭 나비
25|세로 조합|Stacked Lockup|해오름|바닷가 숙소|상징과 이름을 위아래로 쌓아 한 축으로 묶는다. 폭이 다른 줄 사이의 거리로 읽는 순서를 조절한다.|붉은 해의 중심을 세로축 위에 둔다.|아래로 갈수록 짧아지는 수평선 세 개로 물결을 만든다.|물결 아래에 해오름을 가운데 정렬해 한 묶음으로 만든다.|해와 물결 아래에 해오름을 놓고 맨 아래에 STAY를 작은 대문자로 넣어 세로 조합을 완성해줘.|해와 물결이 닿지 않게 띄워줘. STAY는 한글 이름보다 좁은 폭으로 줄여줘.|시그니처 세로형 락업 조합형 한글
26|가로 조합|Horizontal Lockup|Porter|도심 배송|왼쪽 심벌과 오른쪽 이름을 한 줄에 놓는다. 심벌의 실제 높이와 글자가 차지하는 검은 면적을 함께 보며 중심을 맞춘다.|전진 방향을 나타내는 수평선과 화살촉을 잡는다.|위아래로 돌아오는 선을 더해 열린 화살표를 만든다.|Porter를 오른쪽에 놓고 대문자 높이와 기호의 중심을 비교한다.|오른쪽으로 향하는 열린 화살표와 굵은 Porter를 옆으로 묶어줘. 짙은 초록 바탕에 밝은 연두 한 색으로 써줘.|화살촉이 P에 닿지 않게 틈을 벌려줘. 기호 크기만 조절해 글자보다 무거워 보이지 않게 해줘.|시그니처 락업 가로형 콤비네이션
27|글자 치환|Letter Substitution|POP|과일 음료|글자의 자리에 모양이 닮은 사물을 끼워 넣는다. 앞뒤 문자가 단어를 추측할 수 있을 만큼 온전하게 남아야 한다.|POP의 양쪽 P와 가운데 O의 폭을 비교한다.|O를 덜어내고 원래 자리에 원형 가이드를 둔다.|아래 반원은 과육, 위쪽 곡면은 잎으로 바꾼다.|양쪽 P는 짙은 초록 대문자로 보존하고 가운데 O만 반쪽 오렌지와 잎으로 치환해줘.|과일이 별도 아이콘처럼 떨어져 보여. 두 P 사이 간격과 과일의 높이를 원래 O에 가깝게 맞춰줘.|그림문자 상징 치환 과일
28|원호 레터링|Type on a Circle|COASTAL ART CLUB|해안 예술 모임|글자 자체가 눈에 보이지 않는 원을 그리게 한다. 바깥 테두리가 없어도 일정한 거리와 방향이 단어를 묶어 준다.|기준 원과 위아래 단어의 중심을 정한다.|COASTAL과 ART CLUB을 위아래 호에 놓고 좌우를 점으로 나눈다.|중앙 심벌은 가는 원과 열네 개의 짧은 빛살로 만든다.|테두리 없이 원을 따라 위에 COASTAL, 아래에 ART CLUB을 읽히는 방향으로 놓고 가운데에 빛살을 넣어줘.|아래 글자가 뒤집히지 않게 돌리고 첫 글자와 마지막 글자가 양쪽 구분점에서 같은 거리로 보이게 해줘.|곡선 타이포 원형 경로 문자
29|반응형 로고|Responsive Identity|ROOM 09|건축 사무소|크기와 매체에 따라 덜 중요한 글자부터 빼는 체계를 만든다. 세 버전에서 같은 문 모양이 남는지 확인한다.|간판용은 건축 심벌, ROOM 09, 업종 설명 세 층으로 만든다.|중간 크기에서는 아래의 업종 설명을 뺀다.|앱 아이콘 크기에서는 이름도 빼고 열린 문만 남긴다.|아치에 열린 문을 파낸 심벌을 만들고 ROOM 09와 ARCHITECTURE STUDIO를 아래에 넣어줘. 설명을 뺀 버전과 심벌만 남긴 버전도 보여줘.|세 버전의 문 각도와 외곽은 같게 두고, 작은 버전에 남은 읽기 어려운 설명은 삭제해줘.|축소형 심볼 아이콘 파비콘 반응형 시스템
30|속도선|Speed Lines|Sprinta|러닝 클럽|비스듬한 조각을 같은 방향으로 어긋나게 쌓는다. 반복 간격과 글자의 기울기가 움직임의 방향을 전달한다.|한쪽으로 기울어진 평행사변형을 만든다.|같은 조각을 왼쪽 아래로 밀어 두 번째 띠를 놓는다.|세 번째 조각을 같은 거리만큼 옮긴 뒤 전체 중심을 조절한다.|기울어진 세 띠가 오른쪽 위로 전진하게 구성해줘. 아래에는 Sprinta를 경사진 세리프체로 넣어줘.|각 띠의 두께를 하나로 맞추고 끝부분이 계단처럼 같은 폭으로 어긋나게 해줘.|동세 움직임 스포츠 슬래시 스피드
31|가변형 아이덴티티|Variable Identity|HUE LAB|창작 연구소|바뀌는 요소와 고정 요소를 먼저 나눈다. H의 뼈대와 이름을 유지하고 위칸의 표식만 교체해 계열을 구분한다.|두 기둥과 가로획으로 H의 고정 틀을 만든다.|윗칸에 원, 네모, 삼각형을 하나씩 넣어 세 버전을 비교한다.|대표형은 원으로 정하고 기둥 양쪽의 틈을 확인한다.|H의 가로획 위에 주홍색 원을 놓고 아래에 HUE LAB을 조판해줘. 원만 네모와 삼각형으로 교체한 두 응용형도 함께 보여줘.|H의 폭과 가로획 높이는 고정해줘. 바뀌는 도형만 크기를 조절해서 같은 무게로 보이게 해줘.|다이내믹 동적 패밀리 시스템 확장
32|리본 접기|Folded Ribbon|Pliage|종이 공방|한 줄이 앞뒤로 꺾이는 모습을 두 면으로 나눈다. 겹침 순서와 색의 차이로 종이가 접힌 방향을 보여준다.|띠가 올라갔다 내려오는 중심선을 정한다.|서로 다른 색의 비스듬한 두 면을 분리해 폭을 확인한다.|왼쪽 위에 오른쪽 띠를 포개 사선 이음매를 만든다.|자두색과 주홍색 종이 띠가 꼭대기에서 접히는 형상을 만들고 Pliage를 아래에 세리프로 조판해줘.|그림자 없이 두 색의 경계만으로 접힘을 보여줘. 바닥의 두 끝은 같은 높이에 맞춰줘.|폴딩 오리가미 입체 종이접기
`.trim().split('\n')
const brandLibrary=logoRows.map(line=>{
 const [id,name,en,brand,use,desc,first,second,third,brief,fix,terms]=line.split('|')
 const vector=brandVectors[id-1],group=logoGroups[Math.floor((id-1)/8)]
 const steps=[first,second,third]
 const mix=name+' 기법을 적용해줘. '+desc+' 작은 크기에서도 형태와 안쪽 여백이 구분되도록 평면 벡터로 정리해줘.'
 const colors=vector.palette.slice(0,vector.final.includes('@A')?3:2)
 const prompt=`${use} 브랜드 「${brand}」의 로고를 ${name} 기법으로 설계해줘. ${brief}\n바탕 ${colors[0]}, 기본색 ${colors[1]}${colors[2]?', 강조색 '+colors[2]:''}.\n기본형과 단색형을 각각 보여줘. 작은 크기에서 획이 뭉치지 않게 하고 브랜드 철자와 대소문자는 그대로 유지해줘.`
 return {id:'B'+id,name,en,brand,use,desc,steps,fix,group,prompt,mix,vector,colors,tags:[terms,brand,fix,...steps,'로고 디자인 브랜딩 아이덴티티 브랜드 logo brand identity 심볼 심벌'].join(' ')}
})
atlas.items.push(...brandLibrary)

const brandModes={final:'기본형',mono:'단색',reverse:'반전',applied:'적용 예시'}
let logoGalleryMono=false
function brandInk(content,ink,accent){
 return content.replaceAll('@I',ink).replaceAll('@A',accent).replaceAll('@G','#DE502F')
}
function brandSvg(a,mode='final',transparent=false){
 const v=a.vector
 const step=Number.isInteger(mode)
 const [paper,ink,accent]=v.palette
 const dark=mode==='reverse',flat=dark||mode==='mono'
 const bg=step?'#F6F5F1':dark?'#171717':flat?'#FFFFFF':paper
 const fill=step?'#262522':dark?'#FFFFFF':flat?'#151515':ink
 const mark=brandInk(step?v.steps[mode]:v.final,fill,step?'#DE502F':flat?fill:accent)
 const label=step?'제작 '+(mode+1)+'단계':brandModes[mode]
 let graphic=mark
 if(mode==='applied'){
  const stamp=brandInk(v.small,paper,paper)
  graphic=`<rect x="-360" y="-225" width="720" height="450" fill="#dfddd6"/>
  <g transform="translate(154 -33) rotate(12)">
  <rect x="-126" y="-133" width="282" height="327" fill="#0001"/>
  <rect x="-131" y="-141" width="282" height="327" fill="${ink}"/>
  <g transform="translate(31 -20) scale(.315)">${stamp}</g>
  <path fill="none" stroke="${paper}" stroke-width="2" d="M-90 117H111M-90 128H82M-90 139H99"/></g>
  <g transform="translate(-81 26) rotate(-10)">
  <rect x="-208" y="-112" width="440" height="260" fill="#0001"/>
  <rect x="-215" y="-122" width="440" height="260" fill="#0002"/>
  <rect x="-220" y="-130" width="440" height="260" fill="${paper}"/>
  <g transform="scale(.48)">${mark}</g></g>`
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" class="brandArt" role="img" aria-label="${esc(a.brand)} ${label}" width="720" height="450" viewBox="-360 -225 720 450">${transparent?'':`<rect x="-360" y="-225" width="720" height="450" fill="${bg}"/>`}${graphic}</svg>`
}
function brandIntro(){
 return `<div><strong>로고가 만들어지는 과정</strong><p>도판을 열어 가상 브랜드의 완성 로고와 세 단계의 제작 과정을 비교하세요.</p></div><div class="layoutTools"><button data-action="monoGallery" aria-pressed="${logoGalleryMono}">${logoGalleryMono?'컬러로 보기':'단색으로 보기'}</button>${button('guide','brand','로고 크기와 배경 비교','로고 실험 '+icon('arrow'))}</div>`
}
function brandPicture(a,mode){
 return `<button class="drawingZoom" data-action="brandZoom" data-id="${mode}" aria-label="${esc(a.brand)} ${brandModes[mode]} 크게 보기">${brandSvg(a,mode)}${icon('zoom')}</button>`
}
function brandDetail(a,heading){
 show(`<div class="drawingSheet info">
 <div class="tag">로고 디자인　/　${a.group}</div>
 <h3><span>${a.name} <em>${a.en}</em></span>${saveBtn(a)}</h3>
 <div class="brandCompare">
 <section><h4>${esc(a.brand)} <span>${a.use}</span></h4>
 <div id="brandPreview">${brandPicture(a,'final')}</div>
 ${colorSwitch('brandMode',Object.entries(brandModes),'final','로고 보기')}
 <div class="brandFiles"><button data-action="saveBrand" data-id="final">기본형 SVG ↓</button><button data-action="saveBrand" data-id="mono">단색 SVG ↓</button><button data-action="brandLab" data-id="${a.id}">축소 실험 ↗</button></div></section>
 <section class="process"><h4>제작 과정 <span>단계를 눌러 확대</span></h4>
 ${a.steps.map((s,i)=>`<button data-action="brandZoom" data-id="${i}">${brandSvg(a,i)}<span><b>0${i+1}</b>${s}</span></button>`).join('')}</section></div>
 <div class="typeInfo brandInfo"><div><h4>조형 원리</h4><p>${a.desc}</p>
 <div class="brandSwatches">${a.colors.map((c,i)=>button('chip',c,c+' 복사',`<i style="background:${c}"></i>${['바탕','기본','강조'][i]} <code>${c}</code>`)).join('')}</div>
 ${notes([['결과 수정 프롬프트',a.fix]],true)}</div>
 <div class="prompt"><label for="prompt">제작 프롬프트</label><textarea id="prompt" rows="6">${esc(a.prompt)}</textarea>
 <div class="actions">${button('edited',a.id,'편집한 프롬프트 복사',icon('copy')+'프롬프트 복사','solid')}${addBtn(a,true)}</div></div></div>
 <div class="links"><button data-action="mix">프롬프트 조합 열기 ↗</button><small>학습용 가상 브랜드 시안 · SVG에는 배경이 포함되지 않습니다.</small></div></div>`,heading,'detail B')
}
function brandLab(start){
 const selected=start||'B29'
 return `<h3>작아져도 읽히는 로고</h3><p>같은 폭에서 전체 로고와 핵심 형태를 비교하세요. 점과 획이 붙거나 글자가 사라지기 시작하면 보조 문구를 빼거나 틈을 넓혀 보세요.</p>
 <div class="logoLab">
 <select id="logoSelect" aria-label="로고 선택">${brandLibrary.map(a=>`<option value="${a.id}" ${a.id===selected?'selected':''}>${code(a.id)}　${esc(a.brand)} · ${a.name}</option>`).join('')}</select>
 <div class="logoCheck"></div>
 <label>표시 폭 <output></output><input type="range" min="16" max="180" value="96" step="2" aria-label="로고 표시 폭"></label>
 <div class="actions">${button('brandCopy','','축소 검토 문장 복사',icon('copy')+'검토 프롬프트 복사','solid')}${button('brandReset','','축소 실험 초기화','초기화')}</div>
 </div><h3>도판 활용법</h3>${notes([
 ['작게 쓰는 버전','핵심 형태는 심벌 또는 보조 문구를 덜어낸 버전입니다. 글자 전체가 상징인 경우 원형을 유지합니다. 표시 폭은 획 두께를 제외한 경로의 외곽을 기준으로 하며 실제 사용 가능한 최소 크기는 매체와 제작 방식에 따라 달라집니다.'],
 ['제작 과정과 로고 파일','도판은 가상 브랜드를 위해 새로 구성한 벡터 예시입니다. 완성본의 글자는 윤곽선으로 변환했으며 일부 심벌은 두께를 바꿀 수 있는 선으로 남겼습니다. 기본형과 단색형은 투명 SVG로 내려받을 수 있습니다.'],
 ['적용 전 확인','예시 이름과 도형은 상표 중복이나 등록 가능성을 검토하지 않았습니다. 상업 프로젝트에 적용할 때는 이름과 형상을 프로젝트에 맞춰 다시 설계하고 유사 상표를 확인하세요.']
 ])}<div class="links">${links(logoRefs)}</div>`
}
function renderBrandLab(){
 const a=get($('#logoSelect').value),w=Number($('.logoLab input').value)
 $('.logoLab output').value=w+'px'
 $('.logoCheck').innerHTML=[false,true].map(small=>{
  const svg=small?a.vector.small:a.vector.final
  return `<div><b>${small?'핵심 형태':'전체 로고'}</b>${['#141414','#fff'].map(c=>`<div style="background:${c==='#fff'?'#141414':'#fff'}"><svg width="${w}" height="${w*.625}" viewBox="-360 -225 720 450" role="img" aria-label="${esc(a.brand)} ${small?'핵심 형태':'전체 로고'}">${brandInk(svg,c,c)}</svg></div>`).join('')}</div>`
 }).join('')
 for(const svg of panel.querySelectorAll('.logoCheck svg')){
  const box=svg.getBBox()
  if(box.width)svg.setAttribute('viewBox',[box.x-1,box.y-1,box.width+2,box.height+2].join(' '))
  svg.setAttribute('height',Math.ceil(w*(box.height+2)/(box.width+2)))
 }
 return `「${a.brand}」 로고를 가로 ${w}px에서 흰 바탕과 검은 바탕에 각각 놓아줘. 전체형과 핵심 형태를 비교하고, ${a.name}의 특징을 남기면서 읽히지 않는 보조 글자나 닫히는 틈을 찾아 축소용 변형을 제안해줘.`
}
function brandAction(key,id,b){
 if(key==='monoGallery'){
  logoGalleryMono=!logoGalleryMono
  b.setAttribute('aria-pressed',logoGalleryMono)
  b.textContent=logoGalleryMono?'컬러로 보기':'단색으로 보기'
  document.querySelectorAll('.card.B .art').forEach(el=>el.innerHTML=brandSvg(get(el.dataset.id),logoGalleryMono?'mono':'final'))
 }else if(key==='brandMode'){
  b.closest('.colorSwitch').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
  $('#brandPreview').innerHTML=brandPicture(current,id)
 }else if(key==='brandZoom'){
  const step=/^[012]$/.test(id)
  zoom.innerHTML=button('shrink','','확대 닫기',icon('close'),'icon')+`<figure class="brandZoom">${brandSvg(current,step?+id:id)}${step?`<figcaption>0${+id+1}　${current.steps[+id]}</figcaption>`:''}</figure>`
  zoom.showModal()
 }else if(key==='saveBrand'){
  const file=document.createElement('a')
  file.href=URL.createObjectURL(new Blob([brandSvg(current,id,true)],{type:'image/svg+xml;charset=utf-8'}))
  file.download=`Prompt-Atlas-${code(current.id)}-${id}.svg`
  document.body.append(file);file.click();file.remove()
  setTimeout(()=>URL.revokeObjectURL(file.href),15000)
 }else if(key==='brandLab')openGuide('brand',id)
 else if(key==='brandCopy')copy(renderBrandLab())
 else if(key==='brandReset'){$('.logoLab input').value=96;renderBrandLab()}
}
