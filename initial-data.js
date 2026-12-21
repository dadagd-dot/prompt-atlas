'use strict'
const initialGroups=['생명과 이야기','선과 식물 장식','재료와 본문 배치']
const initialSources=[
 "https://www.getty.edu/art/collection/object/107S7N",
 "https://manuscript.ku.dk/illustrations/initials/",
 "https://www.archaeological.org/wp-content/uploads/2024/10/Illuminated-Manuscripts.pdf#page=4",
 "https://manuscript.ku.dk/illustrations/initials/",
 "https://www.nottingham.ac.uk/manuscriptsandspecialcollections/researchguidance/medievalbooks/decorationandillumination.aspx",
 "https://searcharchives.bl.uk/catalog/040-002086961",
 "https://www.textmanuscripts.com/tm-assets/tm-descriptions/tm0407-description.pdf#page=4",
 "https://www.bibliotheca-laureshamensis-digital.de/en/kloster/buchmalerei/initialornamentik.html",
 "https://www.getty.edu/art/collection/object/107S5C",
 "https://www.nottingham.ac.uk/manuscriptsandspecialcollections/researchguidance/medievalbooks/decorationandillumination.aspx",
 "https://helpx.adobe.com/indesign/desktop/format-and-style-text/character-formatting/apply-drop-caps-text-positioning.html",
 "https://www.w3.org/TR/css-inline/"
]
const initialOrgs=['Getty · Inhabited Initial Q','코펜하겐 대학교','미국 고고학회','코펜하겐 대학교','노팅엄 대학교','영국도서관 · 필사본 목록','Text Manuscripts','Bibliotheca Laureshamensis','Getty · Decorated Initial D','노팅엄 대학교','Adobe InDesign','W3C · CSS Inline Layout']
// 용어 | 영문 | 초점 | 정의 | 배치 | 모티프 | 사례 | 구별 | 비교 | 관련 | 검색 | 배색
const initialRows=`
생물이 깃든 머리글자|Inhabited Initial|글자 안에 사는 존재|머리글자의 안쪽이나 주변 덩굴 사이에 사람, 동물, 상상 속 생물이 자리한다. 이 예에서는 특정 사건을 묘사하지 않고 장식 세계에 생명을 더한다.|D의 굵은 세로획과 둥근 획은 온전히 둔다. 속공간을 가로지르는 가는 가지 위에 작은 새를 앉힌다.|꼬리와 잎이 서로 닿게 해 새가 장식 안에 깃들어 보이게 한다. 눈 주변은 비워 얼굴을 살린다.|박물지의 첫 글자 · 가지 위의 새|새를 지워도 D가 완성된다. 새의 몸이 획 자체를 만들면 동물형에 가깝고, 본문의 특정 사건을 보여 준다면 서사형과 겹친다.|4|IN3|인해비티드 이니셜 인물 동물 환상 생물 그로테스크 장식문자|214D78 B03E2E D8AD4B
식물 장식 머리글자|Foliate / Foliated Initial|잎과 꽃의 흐름|잎·꽃·줄기·덩굴을 글자의 획에 얹거나 획에서 뻗어 나오게 한다. 모티프가 식물인지에 초점을 맞춘 이름이다.|D의 바깥 곡선을 따라 줄기를 돌리고 획이 만나는 위아래에서 잎이 갈라지게 한다. 속공간은 일부 남겨 둔다.|큰 잎과 작은 잎을 번갈아 놓고 줄기 끝에 꽃을 단다. 잎맥은 본획보다 가늘게 그린다.|식물 도감의 장 제목 · 꽃이 핀 D|식물 속에 새를 넣으면 생물이 깃든 머리글자와 겹칠 수 있다. 단순한 장식 곡선에 잎의 구조가 있는지 살핀다.|1|IN7|foliate initial foliated initial 식물형 엽상 잎 덩굴 꽃 장식 이니셜|225441 AC372F E6B857
이야기를 담은 머리글자|Historiated Initial|본문과 연결된 장면|본문의 사건이나 주제를 알아볼 수 있는 인물과 장면을 머리글자 안에 담는다. 등장인물의 수보다 본문과의 관계가 중요하다.|D의 속공간을 작은 삽화의 액자처럼 쓴다. 주인공을 왼쪽 아래에, 목적지를 오른쪽 위에 두어 시선이 이어지게 한다.|‘새벽에 뱃사공은 등대를 향해 출발했다’라는 창작 문장을 배·인물·등대로 압축한다.|항해 이야기의 첫 장 · 새벽 출항|그림만 보고 무엇이 벌어지는지 본문의 한 문장으로 짚을 수 있는가? 이름 모를 인물을 넣었다는 사실만으로 판정하지 않는다.|1|IN4|히스토리에이티드 역사화 서사형 장면 이니셜 삽화 필사본|234D76 A33124 D7AE5B
동물형 머리글자|Zoomorphic Initial|몸이 획이 되는 구조|동물이나 상상 속 생물의 몸을 휘고 늘여 글자 전체 또는 일부의 획을 이룬다. 이 도감에서는 생물이 글자 구조를 맡는 경우에 초점을 둔다.|D의 세로획만 남긴다. 용의 머리에서 등과 배를 지나 꼬리까지 한 호를 그려 오른쪽 획을 대신한다.|용의 주둥이는 위쪽 획에 물리고 꼬리는 아래쪽 획에 닿게 한다. 비늘은 곡률을 따라 돌아간다.|환상 동물지의 첫 글자 · 용으로 만든 D|용을 빼면 D의 오른쪽 획도 사라져야 한다. 기존 글자 위에 용을 따로 붙이면 생물이 깃든 장식에 가깝다.|1|IN8|주모픽 줌모픽 동물 문자 동물형 이니셜 용 뱀 동물 알파벳|166656 A93A2C D8AC49
펜 장식 머리글자|Pen-flourished Initial|본획과 가는 선의 대비|단단한 머리글자 주위에 가는 펜 선을 거듭 그려 내부나 여백을 채운다. 붉은 글씨에 푸른 장식처럼 두 색을 대비한 예가 많다.|본획과 바깥 장식 사이에 좁은 여백을 남기고 가는 선을 한쪽 여백으로 흘려보낸다.|작은 나선, 평행선과 점을 일정한 호흡으로 반복한다. 펜선의 굵기를 본획과 분명하게 나눈다.|시집의 여는 글자 · 푸른 펜선|축소했을 때 가는 선이 얼룩으로 뭉치거나 이웃한 본문과 닿지 않는지 확인한다.|6|IN10|펜워크 필리그리 플러리시 filigree penwork flourished initials|AE3026 254F95 F2E0B8
맞물림 머리글자|Puzzle Initial|두 색의 맞물림|굵은 본획을 서로 맞물리는 두 색 영역으로 나눈다. 퍼즐 조각 같은 접경선이 글자의 안쪽을 움직이게 한다.|같은 D의 획 폭 안에서 비스듬한 요철로 경계를 만든다. 두 색을 합쳤을 때 바깥 윤곽은 온전히 이어져야 한다.|빨강과 파랑 사이에 종이색의 좁은 홈을 남긴다. 맞물림의 크기를 일정하게 한다.|표제면 · 두 색을 맞춘 D|두 색이 단지 위아래로 나뉘는지, 서로의 빈 곳에 들어가는지 살핀다. 끈이 위아래로 통과하는 엮임형과 구별한다.|8|IN5|퍼즐 이니셜 두 색 이색 분할 문자 littera duplex|AC3529 204D8A F6EAD0
흰 덩굴 머리글자|White-vine Initial|바탕을 남긴 덩굴|르네상스 인문주의 필사본에서 볼 수 있는 흰 덩굴 장식이다. 밝은 띠가 얽히고 그 틈을 여러 색으로 채우는 효과가 특징이다.|글자 바깥과 안쪽의 색면 사이로 밝은 줄기를 이어 그린다. 금색 본획과 흰 줄기가 겹치는 곳은 선으로 나눈다.|파랑·초록·붉은색 작은 구획 사이에 밝은 덩굴과 점무늬를 남긴다.|고전 선집의 첫 글자 · 흰 덩굴|흰 선이 단순한 외곽 테두리에 머물지 않고 갈라지고 다시 얽히는지 본다.|2|IN8|bianchi girari white vine 백색 덩굴 르네상스|224B87 226453 F6EBD0
끈 엮임 머리글자|Interlace Initial|위아래로 엮이는 띠|두 가닥 이상의 띠가 번갈아 서로를 타고 넘으며 글자 안팎을 채운다. 중세 섬 지역 필사본의 매듭 장식에서 볼 수 있다.|D의 줄기를 따라 꼬인 띠를 배치하고 획 끝의 고리로 연결한다. 한 번 위로 지난 띠는 다음에 아래로 보낸다.|교차점에서 밑에 있는 띠의 윤곽을 끊고 위쪽 띠의 양옆에 밝은 틈을 남긴다.|장정용 문자 · 땋은 D|한 가닥을 따라가며 위와 아래가 바뀌는지 확인한다. 끝을 감추면 불가능한 연결이 생기기 쉽다.|6|IN4|인터레이스 매듭 엮음 켈트 knotwork insular|23495D B6492C E1BA5B
금빛 바탕 머리글자|Gold-ground Initial|재료와 반사|금박이나 금빛으로 표현한 바탕에 유색 글자를 올린다. 재료와 빛의 효과에 따른 구분으로 다른 도상 유형과 겹칠 수 있다.|글자 뒤에 작은 금빛 사각을 놓고 안쪽을 진한 청색으로 잡는다. 본획과 바탕 사이에 가는 어두운 선을 넣는다.|바탕에 작은 점과 원을 눌러 만든 듯한 무늬를 두어 면과 선의 반사를 구분한다.|기념본 표제 · 금빛 바탕의 청색 D|화면의 노랑과 실제 금박 반사는 다르다. 후가공 시 별도 박판과 작은 홈의 재현 한계를 확인한다.|10|IN7|금박 금지 채색 사본 조명 필사본 gilt gilded illuminated|C8A04C 143B73 973D31
롬바르드체 머리글자|Lombardic Initial|글자 자체의 형태|중세 필사본에서 절과 단락의 시작을 알리던 둥글고 굵은 대문자형이다. 단색으로도 쓰이고 펜선 장식과 결합하기도 한다.|세로획 중간을 잘록하게, 획 끝을 넓게 벌린다. 곡선의 두께를 달리해 바깥과 안쪽 윤곽에 긴장을 만든다.|붉은 단색의 볼록한 곡선과 뾰족한 끝을 강조한다. 주변 장식을 줄여 글자꼴을 드러낸다.|단락 구분용 붉은 D|글자의 골격과 나중에 붙인 펜 장식을 구별한다. 이 시안은 서체의 현대적 해석이다.|5|IN11|롬바르딕 롬바르드 대문자 lombard versal|A1372D 382A24 EEDCBA
드롭 캡|Drop cap|본문 안으로 내려가는 글자|첫 글자를 키워 아래 여러 행의 높이에 걸치게 한다. 도상의 종류가 아니라 문단 안의 위치를 설명하는 말이다.|D의 윗선을 첫 행의 대문자 높이에, 아래 끝을 셋째 행 기준선에 맞춘다. 네 번째 행은 원래 왼쪽 축으로 돌아온다.|영문 첫 단어 Dawn의 D만 확대하고 나머지 awn은 본문의 첫 줄에 이어 쓴다.|소설 첫 문단 · 세 줄 드롭 캡|D가 두 번 입력되지 않았는지, 장식이 다른 행을 침범하지 않는지 본다. 한글에서는 첫 음절 블록을 단위로 시험한다.|12|IN3|드롭캡 문단 첫 글자 장식 내림 대문자 인디자인 initial letter|9B3926 28352E F7EACB
레이즈드 캡|Raised cap|첫 행 위로 솟는 글자|큰 글자의 밑선을 본문 첫 행의 기준선에 맞추고 나머지 높이를 위쪽 여백으로 올리는 배치다.|D의 아래 끝과 awn의 밑선을 맞춘다. 두 번째 줄부터는 문단 전체 폭을 쓴다. 위 제목과 충돌하지 않게 빈 곳을 둔다.|같은 문단의 드롭 캡과 비교해 본문이 들어가는 방향과 첫 행의 기준선을 살핀다.|서문 첫 문단 · 올린 D|문단 위에 글자가 들어갈 여유가 있는가? 작은 화면에서 앞 단락이나 제목을 가리지 않는가?|11|IN10|레이즈드 이니셜 돌출 대문자 올림 raised initial stick-up|214D70 28352E F7EACB
`.trim().split('\n').map(row=>row.split('|'))
