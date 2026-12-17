'use strict'
const packGroups=['용기와 구조','그래픽과 정보','소재와 후가공','개봉과 사용']
const packTypes={straight:'같은 방향 맞뚜껑 상자',reverse:'엇갈린 맞뚜껑 상자',sleeve:'종이 슬리브',window:'창문형 상자',prism:'삼각기둥 상자',lid:'덮개와 받침',tube:'원통 라벨',pouch:'평파우치',hang:'걸이형 상자',drawer:'슬리브와 서랍'}
const packRefs=[
 ['Dieline Studio · 접이식 상자 구조','https://die-lines.com/guides/folding-cartons'],
 ['Packhelp · 표면 가공','https://packhelp.com/blog/add-ons/'],
 ['Packhelp · 도무송 공정','https://packhelp.com/blog/die-cutting-process/'],
 ['ePac · 파우치 규격 예시','https://epacflexibles.com/en-gb/epacs-standard-pouch-sizes/']
]
atlas.guide.refs.K=packRefs
const packCases=[
 ["PetraPrint · 단상자 구조와 규격","https://petraprint.com/products/straight-tuck-end"],
 ["Pro Packaging Line · 엇갈린 덮개","https://propackagingline.com/product/reverse-tuck-end-boxes/"],
 ["PackMojo · 슬리브 적용 사례","https://packmojo.com/custom-packaging/packaging-sleeves/"],
 ["Mayday · 파스타 모양 창","https://thedieline.com/maydays-pasta-shaped-die-cut-windows-html/"],
 ["Toblerone · 삼각 초콜릿 포장","https://www.mondelezinternational.com/our-brands/toblerone/"],
 ["GLY Packaging · 덮개와 받침","https://gly-packaging.com/lid-and-base-gift-boxes/"],
 ["Avery · 둘레 라벨 규격","https://www.avery.com/products/labels/22847"],
 ["Ruihong · 사방 실링 티백 포장","https://ruihongpackaging.cn/4-side-seal-bags/"],
 ["OH BELLY · 탄산음료 캔","https://thedieline.com/oh-belly-packagingdesign/"],
 ["Fresh & Easy · 어린이 시리얼","https://thedieline.com/the-dieline-awards-2011-third-place-fresh-easy-kids-cereal.html/"],
 ["Marou · 초콜릿 포장지","https://thedieline.com/marou-for-la-grande-picerie-de-paris/"],
 ["Café Ouro · 면을 가로지르는 식물 그림","https://thedieline.com/caf-ouro/"],
 ["Cedro · 스킨케어 패키지","https://thedieline.com/cedro-skincare-delivers-minimalism-with-a-quiet-pop-of-color/"],
 ["TEORA · 식물과 풍경을 그린 차 포장","https://thedieline.com/teora-packages-dreamscapes-in-a-teacup/"],
 ["Sonos · 음파를 연상시키는 동심원","https://thedieline.com/best-in-show-sonos-sound-sustainability-wins-big-at-dieline-awards-2023/"],
 ["Aromatologic · 향을 구분하는 숫자","https://thedieline.com/2nd-place-health-cosmetics-fragrance-fashion-aromatologic/"],
 ["ZARA MEN VHS · 형압과 광택","https://thedieline.com/zara-men-vhs/"],
 ["Break the Mold · 로즈 골드 박","https://thedieline.com/the-dieline-awards-2017-break-the-mold-limited-edition-chocolates/"],
 ["T2 Tea · 부분 유광과 박","https://thedieline.com/t2-tea/"],
 ["Românico Bordados · 크라프트 질감과 1도 인쇄","https://thedieline.com/romnico-bordados/"],
 ["Ous Empordà · 두 가지 잉크를 쓴 달걀 포장","https://thedieline.com/ous-empord/"],
 ["DIELINE · 반투명 슬리브를 씌운 커피 상자","https://thedieline.com/finding-tranquility-at-the-bottom-of-your-morning-cup-of-coffee/"],
 ["Labelnexor · 차 포장용 종이 라벨","https://www.labelnexor.com/industries/tea-packaging-labels/"],
 ["Zara Hair · 무광 용기의 색면","https://thedieline.com/zara-hairs-bold-packaging-system/"],
 ["Do-It · 매대 걸이 탭","https://www.do-it.com/products/hang-tabs"],
 ["ePac · 지퍼 파우치","https://epacflexibles.com/en-gb/products/resealable-pouches/"],
 ["Packhelp · 절취 띠가 있는 배송 상자","https://packhelp.com/p/plain-delivery-box/plain/"],
 ["QinPrinting · 서랍형 패키지","https://www.qinprinting.com/custom-rigid-drawer-boxes/"],
 ["ePac · 절취 홈 가공 옵션","https://epacflexibles.com/custom-branded-packaging/"],
 ["WILL PERFORM · 제품별 뚜껑 색상","https://thedieline.com/serena-williams-announces-modern-take-on-recovery-will-perform/"],
 ["BEAMS · 커피 상자 안쪽 인쇄","https://packmojo.com/showcase/mailer-boxes/beams/"],
 ["Smurfit Kappa · 음료 묶음 포장","https://www.smurfitkappa.com/uk/products-and-services/packaging/multipack-carriers"]
]

// ID, brand specimen, construction, nominal W/D/H in mm, board/ink/accent/studio, product, technique and process
const packRows=`
1|7|straight|64 42 110|F0DFC6 471E27 B83B34 D5BBA8|EAU DE PARFUM|50 mL|스트레이트 턱 엔드|Straight Tuck End|향수 단상자|상하 덮개가 같은 패널에 붙는 구조다. 앞면을 한 판으로 보여 주고 덮개가 끼워지는 위치를 뒤로 모을 수 있다.|병의 어깨와 캡을 포함해 높이를 재고 앞면 위아래에 덮개를 잡는다.|접착 날개는 비우고 앞면에 세리프 로고와 붉은 원을 넣는다.|옆면을 붙이고 양끝 작은 날개를 먼저 접어 두 혀를 뒤쪽으로 끼운다.|위아래 덮개가 모두 앞면과 연결되도록 수정하고 향수 이름은 중앙에 남겨줘.|단상자 맞뚜껑 STE
2|23|reverse|92 38 110|DBF84E 171D19 799D1C BCC9BE|POCKET ARCADE|01 / MINI|리버스 턱 엔드|Reverse Tuck End|게임 소품 상자|윗덮개와 아랫덮개가 서로 반대쪽 패널에 달린다. 평면에서 두 덮개가 어긋나는 위치를 보면 조립 방향을 읽을 수 있다.|앞면 위와 뒷면 아래에 덮개를 배치하고 두 옆면에 먼지날개를 둔다.|연두색 전면의 픽셀 심벌과 옆면의 작은 표식을 각 면 중앙에 놓는다.|접착부를 붙인 뒤 바닥은 앞으로, 윗면은 뒤로 끼워 방향을 비교한다.|아랫덮개만 뒷면으로 옮겨줘. 바닥 인쇄 방향은 접은 모형으로 확인해줘.|엇갈림 RTE 단상자
3|6|sleeve|152 42 87|232728 E7FA69 E7FA69 C5C5BA|TOOL SET|Nº 04|오픈 슬리브|Open Sleeve|공구 세트 띠지|위아래를 열어 둔 종이 관으로 기존 케이스를 감싼다. 꺼내는 방향과 마찰이 사용감을 결정한다.|케이스 둘레를 따라 앞·옆·뒤·옆 네 면과 접착부를 잰다.|짙은 바탕의 넓은 앞면에 스텐실 글자를 놓고 양끝은 비운다.|한쪽 이음부만 붙여 케이스에 씌운 뒤 걸리지 않고 빠지는지 본다.|위아래를 막는 날개를 없애고 이음선은 뒤 모서리로 옮겨줘.|밴드 띠지 슬리브
4|27|window|84 42 132|FFEEAD 234329 EE5627 F3C79D|CITRUS SLICES|80 g|다이컷 윈도|Die-Cut Window|말린 과일 상자|앞판 일부를 따내 내부 제품을 보여 준다. 창의 크기와 주변에 남는 종이 폭을 함께 설계한다.|내용물이 놓이는 높이에 원형 창을 그려 접는 선과의 거리를 확인한다.|과일 모양 로고는 창 위로 올리고 투명 내포장이 보일 부분은 비운다.|창을 먼저 따낸 모형에 밀봉된 제품을 넣고 판이 꺾이거나 창을 가리는지 본다.|원형 창을 아래로 내리고 로고와 창 사이에 바탕색 띠를 남겨줘.|창문형 타공 도무송 칼선
5|4|prism|66 66 170|293B73 F4EED6 FF643E BEC6DA|TRAIL KIT|ALPINE 03|삼각기둥 패키지|Triangular Prism|트레킹 소품 상자|같은 폭의 긴 면 세 개로 삼각 단면을 만든다. 선반에서 좁은 앞면과 비스듬한 옆면을 동시에 보여 줄 수 있다.|정삼각형의 한 변을 기준으로 같은 폭의 몸통 세 면을 잇는다.|긴 면 위쪽에 산 심벌, 아래에는 반복되는 봉우리를 넣어 단면과 연결한다.|세 면을 세우고 양끝 삼각 덮개 옆의 날개를 안쪽에 붙여 모서리를 맞춘다.|양끝을 정삼각형으로 맞추고 긴 접착 날개는 한쪽에만 남겨줘.|프리즘 삼각 상자
6|9|lid|152 36 108|F4EED8 184D41 EB5B38 C1D4C9|COASTAL NOTES|12 CARDS|상하 분리형|Two-Piece Box|여행 엽서 세트|뚜껑과 받침을 별개로 만든다. 뚜껑이 덮이는 깊이와 두 부품의 끼움 여유를 각각 조절한다.|엽서가 놓일 바닥을 기준으로 받침을 그리고 덮개는 조금 크게 잡는다.|덮개에 새 심벌을 넣고 받침의 노출 부분은 짙은 초록으로 분리한다.|각 부품의 네 모서리를 따로 붙인 뒤 뚜껑이 기울지 않고 열리는지 본다.|받침을 전부 가리지 말고 짙은 초록 띠가 열리는 쪽에서 보이게 해줘.|싸바리 덮개 뚜껑 트레이
7|14|tube|88 0 128|552A1C F8DBB3 EA873E D9C3A5|SINGLE ORIGIN|200 g|원통 랩어라운드|Wraparound Label|원두 틴케이스|원통 둘레를 긴 직사각 라벨로 펼친다. 정면에서 곡면 가장자리는 좁아 보여 로고를 중앙에 모은다.|지름에 원주율을 곱한 길이에 뒷면 겹침 폭을 더한다.|원형 엠블럼은 맞은편 중앙에, 원두 정보는 이음부 양옆에 배치한다.|기성 틴에 종이 견본을 감아 양끝의 높이와 뚜껑 간섭을 본다.|로고를 이음부 반대편으로 옮기고 겹침 폭에는 중요한 문자를 넣지 마.|원통형 캔 원주 라벨
8|8|pouch|106 0 152|204A9D FDF4C2 F8B849 AABCD6|LEMON DROP|40 g|사방 실링|Four-Side Seal|캔디 평파우치|앞뒷장 둘레를 맞붙여 납작한 봉투를 만든다. 인쇄 면적과 실제 내용물을 담을 공간의 차이를 살핀다.|앞뒤를 같은 크기로 자르고 네 변에 실링 구역을 표시한다.|필기체를 중앙에 두고 레몬색 점은 가장자리에서 안으로 들인다.|샘플 두 장의 세 변을 맞붙이고 내용물 모형을 넣은 뒤 남은 변의 여유를 확인한다.|네 변의 실링 폭을 통일하고 작은 글자를 실링 안쪽으로 옮겨줘.|사방접착 사셰 파우치
9|1|straight|74 52 118|FA542B 271C1A FFEFD6 EACDC4|DAILY WASH|120 mL|대형 워드마크|Oversized Wordmark|세제 리필 상자|이름을 가장 큰 그래픽으로 삼는다. 글자 양끝의 여백을 줄여도 접힘으로 끊기지 않는 폭을 찾는다.|정면에서 읽어야 하는 이름의 좌우 한계를 먼저 표시한다.|nono를 전면 가까이 키우고 사용 정보는 작은 한 줄로 하단에 분리한다.|옆면을 접은 뒤 매대 거리에서 첫 글자와 마지막 점이 온전히 보이는지 본다.|이름의 폭만 줄여 마지막 o가 접는 선을 넘지 않게 해줘.|타이포그래피 로고 중심
10|10|pouch|126 0 168|AAE7EA 143564 2682C5 D0DFE9|BATH SALTS|160 g|캐릭터 중심|Character-Led Pack|입욕제 파우치|제품의 기능을 친근한 동작으로 표현한다. 봉투가 부풀어도 고래 얼굴과 꼬리가 한눈에 들어오도록 중심을 잡는다.|충전 후 볼록해질 면과 평평하게 남을 부분을 나눈다.|고래와 물줄기를 중앙에 놓고 파란 물결을 아랫단으로 내린다.|완충재를 채운 봉투를 정면에서 보고 눈이 주름에 가리지 않는지 살핀다.|물결은 낮추고 고래의 눈과 분수 주변을 더 비워줘.|마스코트 캐릭터
11|2|reverse|98 40 124|FBE2A1 163E31 EF5829 D8DBC2|COLOR PENCILS|12 COLORS|반복 패턴|Repeat Pattern|색연필 상자|로고에서 원과 사각형을 추출해 반복 무늬를 만든다. 큰 이름과 작은 모듈의 밀도를 구분한다.|ㅁ과 그 안의 점을 하나의 반복 단위로 정한다.|앞면 아래에 두 줄로 반복하고 이름 뒤에는 무늬를 넣지 않는다.|모서리를 접어 잘린 무늬가 글자처럼 읽히지 않는지 확인한다.|패턴 크기를 줄이고 모모 주변에는 반복 한 칸만큼 여백을 남겨줘.|모노그램 패턴 리피트
12|11|sleeve|136 35 94|1638BC F6F8FF 69ECDA ADBED9|SOUND CARDS|VOL 02|면을 잇는 그래픽|Continuous Wrap|사운드 카드 슬리브|여러 패널을 가로지르는 하나의 물결로 둘레를 연결한다. 이음부에서 높이가 튀면 연결이 깨진다.|앞면과 옆면의 시작·끝 높이를 같은 수평선으로 잡는다.|패널마다 물결 한 주기를 넣고 출발점과 도착점 높이를 맞춘다.|종이를 접어 네 모서리에서 물결이 끊겨 보이지 않는지 본다.|앞면과 옆면의 물결이 같은 높이로 이어지도록 끝점만 맞춰줘.|연속 무늬 심리스 랩
13|3|lid|128 25 172|EEE9DC 162D3B C39655 D8D6CB|READING SET|EDITION 01|여백 중심 패키지|Quiet Front|독서 도구 세트|큰 단색 면에서 작은 모노그램이 먼저 보이도록 정보량을 줄인다. 필요한 설명은 다른 면으로 이동한다.|뚜껑 정중앙과 가장자리 여백을 정한다.|HB 모노그램은 작게 놓고 제품명과 판 번호만 위아래로 벌린다.|모형을 축소해 빈 면과 작은 글자의 비율을 확인한다.|테두리와 보조 장식을 없애고 중앙의 모노그램 크기를 유지해줘.|미니멀 네거티브 스페이스
14|22|straight|82 45 151|F4CBE0 8D1840 E94327 EBD6D4|PETAL TEA|18 BAGS|보태니컬 일러스트|Botanical Illustration|꽃차 상자|원료의 생김새를 반복할 수 있는 꽃과 잎의 도형으로 단순화한다. 향을 설명하는 그림과 이름의 영역을 분리한다.|꽃잎과 줄기를 크기가 다른 세 묶음으로 그린다.|바닥에서 꽃이 올라오는 모습으로 배치하고 위쪽에는 이름을 놓는다.|접은 뒤 꽃잎이 글자를 가리거나 줄기가 모서리에서 잘리지 않는지 본다.|꽃은 하단에 모으고 브랜드 이름 위쪽에는 작은 잎도 넣지 마.|식물화 꽃 그림
15|19|tube|76 0 104|241F49 FFBC63 F3774D C6BFCF|SUN BALM|75 g|동심원 구성|Concentric Focus|밤 용기 라벨|반복되는 원을 제품의 둥근 단면과 연결한다. 원호 간격이 촘촘해질수록 실제 크기에서 선의 분리 여부를 확인해야 한다.|가로 라벨 중앙에 엠블럼이 들어갈 빈 영역을 정한다.|서로 다른 반지름의 가는 원을 둘러 중심과 바깥쪽을 나눈다.|원통에 감은 상태에서 양옆이 눌려 보이는 폭을 확인한다.|작은 원의 간격을 넓히고 큰 원은 곡면 밖으로 자연스럽게 이어줘.|원형 방사 패턴
16|31|straight|95 46 136|192023 EEEBDD F36543 AEB8B4|PIGMENT|SERIES A|넘버링 시스템|Number-Led Series|안료 시리즈|품번을 장식이자 탐색 단서로 쓴다. 자릿수가 늘어날 때 로고나 제품 설명의 위치가 밀리지 않게 한다.|품번을 위한 아래쪽 기준선과 고정 폭을 잡는다.|작은 H 로고와 큰 03을 수직으로 나누고 주홍색을 번호에 집중한다.|01과 12도 같은 자리에 대입해 폭이 달라도 읽히는지 본다.|두 자리 숫자는 같은 기준선에 고정하고 로고와 겹치지 않게 해줘.|숫자 시리즈 넘버
17|5|sleeve|120 28 142|DDD1BF 56453B C3AD91 C1B7AF|LINEN|NATURAL|무잉크 형압|Blind Emboss|리넨 띠지|잉크 대신 종이 단차에 생기는 빛과 그림자로 심벌을 드러낸다. 가는 획과 좁은 틈의 표현은 종이와 금형에 따라 달라진다.|ft 합자를 한 면으로 정리하고 접는 선과 거리를 둔다.|합자 외곽을 별도 형압판으로 분리하고 제품명만 작은 활자로 남긴다.|옆에서 빛을 비춰 높낮이가 보이는지, 뒷면 자국이 거슬리지 않는지 확인한다.|합자의 인쇄색은 지우고 단차의 밝은 모서리와 반대쪽 그늘만 약하게 표현해줘.|엠보싱 압인 무색
18|28|lid|158 38 122|153754 E8BF76 E8BF76 B7C3CA|ART EDITION|SET OF 6|박 인쇄|Foil Stamping|아트 카드 선물 상자|빛을 반사하는 박을 일부 영역에만 사용한다. 색상값과 실제 박의 광택은 서로 다르므로 재료 견본으로 확인한다.|원형 레터링에서 박을 입힐 부분을 정한다.|심벌과 문자를 별도 단색 판으로 만들고 뚜껑 중앙에 정렬한다.|시험지 각도를 바꿔 획 사이가 메워지거나 반사가 글자를 가리는지 본다.|금속 반사는 원형 표장 안에만 남기고 주변 종이는 무광으로 유지해줘.|금박 은박 포일 핫스탬핑
19|17|straight|71 44 128|26313D E8E9DB 586475 ADB6BD|KEY CASE|Nº 7|부분 유광|Spot UV|키 케이스 상자|무광 바탕 일부에만 코팅을 올려 빛에 따라 무늬가 드러나게 한다. 제품명을 읽는 데 필요한 대비는 기본 인쇄로 확보한다.|빛을 받았을 때만 보일 사선 무늬를 고른다.|사선만 별도 코팅판으로 만들고 밝은 로고와 분리한다.|정면과 비스듬한 각도에서 각각 읽어 보고 광택이 번진 부분을 조정한다.|이름과 접는 선을 피해 사선에만 유광을 남겨줘.|스폿 UV 바니시 부분 코팅
20|15|reverse|102 54 136|BD8C55 233829 513F22 D7C6A9|TRAIL COFFEE|10 DRIPS|크라프트 단색|One Ink on Kraft|드립백 외포장|종이 바탕의 색과 결을 배색의 일부로 쓴다. 흰 종이 위에서 보던 색을 그대로 기대하기보다 실제 바탕 위의 농도를 본다.|갈색 종이 견본에서 짙은 녹색 잉크가 보이는 정도를 정한다.|방패와 산림 실루엣을 한 색으로 묶고 나머지는 바탕으로 비운다.|작게 인쇄해 나뭇가지와 방패 사이의 틈이 남는지 확인한다.|흰색 바탕 인쇄는 빼고 종이색과 녹색 한 가지로만 구성해줘.|크라프트지 크래프트지 1도 인쇄
21|24|sleeve|155 25 92|FADEDC 512053 DC526C E6C5C7|SILK SCARF|Nº 2|두 판 중첩|Two-Ink Overprint|스카프 슬리브|두 색이 포개지는 곳을 세 번째 농도로 활용한다. 화면 속 혼합은 가정한 결과이므로 실제 잉크와 종이로 교정한다.|나비 양쪽에 들어갈 큰 원 두 개의 위치를 잡는다.|보라와 분홍을 서로 다른 판으로 나누고 아래쪽 원의 일부를 겹친다.|두 판을 따로 보고 합쳐 보면서 작은 위치 오차가 눈에 띄는지 살핀다.|새 잉크색은 더하지 말고 두 원이 겹치는 부분만 짙어 보이게 해줘.|리소 오버프린트 중첩 인쇄 2도
22|25|sleeve|105 40 142|F9EFE2 293143 E76842 D6C6AC|STAY KIT|MORNING|반투명 띠지|Translucent Sleeve|숙소 어메니티|안쪽 상자의 무늬가 바깥 띠 너머로 비치도록 두 층을 이용한다. 비치는 색을 고려해 전면 글자의 대비를 정한다.|속상자에 들어갈 해의 지름과 띠의 위치를 맞춘다.|반투명 외피에는 로고와 글자만 올리고 큰 원은 속상자에 둔다.|띠를 실제로 씌워 빛이 통과한 상태에서 문자가 묻히는 위치를 찾는다.|외피의 큰 원 인쇄를 없애고 안쪽의 주황 원이 은은하게 비치도록 해줘.|트레이싱지 유산지 반투명 슬리브
23|16|tube|72 0 145|E6D6B7 9D281B 314938 CCC4AB|ROASTED TEA|85 g|종이 라벨|Paper Wrap Label|잎차 원통|기성 용기와 인쇄물을 분리해 라벨만으로 제품의 인상을 바꾼다. 뚜껑과 바닥 테두리는 감싸지 않는다.|라벨이 붙는 직선 구간의 높이와 둘레를 잰다.|붉은 낙관을 정면에 놓고 위아래에 짙은 녹색 선을 넣는다.|뒤에서 종이 끝이 겹치는 부분과 띠의 평행을 확인한다.|이음선은 뒤로 돌리고 상단 금속 테두리와 라벨 사이의 틈을 맞춰줘.|지관 종이띠 한지
24|18|lid|170 28 118|E8E6D8 243A32 BD4928 D2D2C6|FIELD NOTES|VOL 08|무광 표지와 색면|Matte Color Blocking|필드 노트 세트|무광 종이의 평평한 인상을 넓은 색면으로 살린다. 종이 접힘을 따라 짙은 인쇄 면에 갈라짐이 생기는지 확인한다.|덮개 아래에 큰 산 능선이 들어갈 공간을 정한다.|짙은 녹색과 벽돌색 면의 경계를 계단처럼 나누고 활자는 위쪽에 모은다.|종이 모형 모서리를 접어 진한 면의 갈라짐과 흰 선을 확인한다.|반짝이는 질감은 줄이고 색면 경계를 또렷하게 유지해줘.|매트 색면 무광지
25|13|hang|89 32 128|FFC177 41221F F25531 DCBFA7|CAT TOY|SOFT 01|행잉 탭|Hanging Tab|반려동물 장난감|상단에 구멍이 있는 별도 접착 탭을 붙여 매대의 고리에 건다. 구멍 주변 폭과 무게중심을 모형에서 확인한다.|뒷면 중앙에 붙일 탭을 따로 그리고 구멍 위치를 잡는다.|고양이 얼굴은 몸통에 두고 윗탭에는 인쇄를 최소화한다.|탭을 뒤에 붙인 샘플을 걸어 기울기와 뚜껑 열림을 확인한다.|탭을 상자 폭 가운데로 옮기고 구멍 둘레의 종이 폭을 확보해줘.|걸이 타공 헤더택 진열
26|12|pouch|130 0 190|DAEFAE 164935 70A54E C2D3B0|HERB MIX|120 g|재밀봉 지퍼|Resealable Zipper|허브 보관 파우치|절취 후에도 다시 닫히는 지퍼를 상단에 배치한다. 처음 개봉하는 곳과 반복해서 누를 곳이 구분되어야 한다.|상단 실링과 지퍼 부착 구역을 나눠 표시한다.|지퍼 아래에서 잎 심벌이 시작되도록 전면 그래픽을 내린다.|양쪽 지퍼를 맞물려 보고 개봉 후 손가락이 들어갈 여백을 확인한다.|지퍼 위치는 유지하고 로고를 조금 내려 상단 조작 공간을 비워줘.|지퍼백 리클로저 재사용
27|30|reverse|78 48 133|F34823 FFF5DD 54261B E2C6B8|RUN KIT|RACE DAY|절취 띠|Tear Strip|러닝 키트 상자|두 줄의 미세 절취선을 따라 띠를 떼어 상자를 열게 한다. 시작점과 떼어 내는 방향을 함께 표시한다.|상단 아래에 수평 절취선 두 줄과 잡아당길 시작점을 잡는다.|띠 위에 방향 표시를 넣고 주요 글자와의 거리를 확보한다.|조립한 모형에서 띠를 당겨 모서리와 접착 이음부에서 끊기는지 본다.|절취선 사이에 문구가 걸리지 않도록 제품명만 아래로 옮겨줘.|미싱선 퍼포레이션 개봉
28|32|drawer|124 36 96|F8CEAB 53243F E34225 E4B79D|PAPER SET|24 SHEETS|서랍과 손가락 홈|Drawer with Thumb Notch|색지 샘플 키트|안쪽 트레이를 밀어 꺼내는 구조다. 슬리브 입구에서 종이를 반원으로 따내면 안쪽이 보이고 손가락이 걸린다.|받침의 외경을 확인하고 겉 슬리브 입구 중앙에 반원 홈을 둔다.|접힌 리본 심벌은 홈에서 멀리 두고 받침은 대비색으로 만든다.|받침을 끼워 손가락이 닿는 깊이와 여닫을 때의 마찰을 확인한다.|위쪽 홈을 중앙에 맞추고 앞면 제품명은 홈 아래로 내려줘.|슬라이드 서랍형 트레이
29|20|pouch|115 0 166|C4DDF5 103D7A EE5529 ACBFD0|SEA SNACK|25 g|이지 오픈 노치|Tear Notch|해조 스낵 파우치|가장자리의 작은 V자 홈으로 절취 시작점을 만든다. 홈은 봉합 영역 안에 머물고 내용물이 있는 공간과 떨어져야 한다.|양옆 실링 폭 안에 같은 높이의 홈을 둔다.|상단 근처에 방향 표시를 넣고 물고기 그림은 그 아래에 놓는다.|빈 포장 샘플에서 홈을 잡고 뜯어 실제로 갈라지는 경로를 관찰한다.|홈의 깊이를 줄여 봉합 영역 안에만 남기고 표시 화살표를 같은 높이로 맞춰줘.|절취 홈 브이컷 사셰
30|29|straight|77 55 126|DCD7F6 26226B 5956D8 C2BDDA|ROOM SCENT|NO. 09|제품군 색 구분|Range Color Coding|공간 향 시리즈|같은 틀과 이름을 유지한 채 색과 번호를 함께 바꿔 제품을 구분한다. 색만 보지 않아도 종류를 찾을 수 있게 한다.|세 향에서 공통으로 쓸 로고, 숫자, 띠 위치를 고정한다.|라일락 09, 살구 10, 민트 11의 바탕과 번호를 짝지어 배치한다.|세 상자를 나란히 놓고 색을 가려도 번호로 구분되는지 본다.|세 제품의 로고 크기와 하단선은 같게 두고 바탕과 번호만 바꿔줘.|SKU 라인업 배색 시리즈
31|21|lid|142 34 132|EEE9E1 342A95 FC673F CAC7C0|MATERIAL KIT|06 SAMPLES|내부 인쇄|Inside Print|건축 소재 키트|뚜껑을 여는 순간 드러나는 받침 안쪽을 두 번째 정보면으로 쓴다. 인쇄할 면과 접는 방향을 구별한다.|덮개 겉면과 받침 안면을 다른 부품에 표시한다.|겉에는 작은 입체 도형, 받침 안에는 큰 주황색 기하 무늬를 둔다.|뚜껑을 열어 안쪽 무늬의 방향과 내용물을 뺀 뒤 보이는 영역을 확인한다.|받침 안쪽에만 주황 무늬를 넣고 바깥에는 덮개의 작은 심벌을 유지해줘.|언박싱 안쪽 인쇄 양면
32|26|sleeve|166 46 105|18392F DEF299 F6C96A BACABD|TRAVEL PAIR|SET OF 2|묶음 포장|Bundle Sleeve|여행용품 두 개 세트|같은 규격의 두 상자를 넓은 띠 한 장으로 묶는다. 낱개로 분리했을 때와 묶었을 때 모두 읽히는 면을 정한다.|두 속상자를 나란히 둔 상태에서 바깥 둘레와 띠 높이를 정한다.|가운데 이음이 띠로 덮이게 하고 겉에는 수량과 통합 이름을 적는다.|두 상자를 넣어 들어 올렸을 때 한쪽이 미끄러지거나 틀어지는지 살핀다.|위아래로 두 상자의 경계가 보이도록 띠 폭을 줄이고 SET OF 2를 남겨줘.|번들 세트 띠지
`.trim().split('\n')
const packLibrary=packRows.map(line=>{
 const [id,brandNo,kind,size,palette,product,amount,name,en,use,desc,plan,design,check,fix,tags]=line.split('|')
 const logo=brandLibrary[+brandNo-1],no=+id,[w,d,h]=size.split(' ').map(Number),colors=palette.split(' ').map(c=>'#'+c)
 const spec=kind==='tube'?`지름 ${w} · 라벨 높이 ${h}`:kind==='pouch'?`폭 ${w} · 높이 ${h}`:kind==='prism'?`한 변 ${w} · 높이 ${h}`:`폭 ${w} · 깊이 ${d} · 높이 ${h}`
 const mix=`${name} 기법을 써줘. ${desc} 조립 후의 모습과 전개도에서 앞면의 위치와 방향이 일치하도록 보여줘.`
 const prompt=`「${logo.brand}」의 ${use} 디자인을 제안해줘. ${packTypes[kind]} 구조에 ${name} 기법을 적용해줘. 예시 치수는 ${spec}mm야.\n${plan} ${design}\n제품 표기는 ${product}, ${amount}로 넣어줘. 기본 배색은 ${colors.slice(0,3).join(', ')}야. 완성 시안과 펼친 도면을 나란히 보여주고 재단선과 접는 선, 접합 구역은 도면에만 구분해줘.\n검토할 때는 다음을 확인해줘. ${check}`
 return {id:'K'+id,no,example:packCases[no-1],group:packGroups[Math.floor((no-1)/8)],kind,w,d,h,colors,product,amount,name,en,use,desc,spec,steps:[plan,design,check],fix,mix,prompt,logo,tags:tags+' '+packCases[no-1][0]+' '+logo.brand+' '+fix+' 패키지 포장 전개도 칼선 dieline packaging package'}
})
atlas.items.push(...packLibrary)
