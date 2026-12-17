'use strict'
// Coordinates are shared by the artwork, the overlay and the downloadable guides.
function layoutTracks(x,y,w,h,n,gap,vertical=true){
 const pitch=((vertical?w:h)+gap)/n
 return Array.from({length:n},(_,i)=>vertical?[x+i*pitch,y,pitch-gap,h]:[x,y+i*pitch,w,pitch-gap])
}
function layoutGuides(frames,paths,overlay=false){
 const stroke=overlay?2.4:1.9
 const lines=frames.map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')
 return `<g fill="none">${overlay?`<g stroke="white" stroke-width="5" opacity=".75">${lines}${paths}</g>`:''}
 <g stroke="#1252ee" fill="#2863f5" fill-opacity="${overlay ? .08 : .095}" stroke-width="${stroke}">${lines}</g>
 <g stroke="#ec3631" stroke-width="${stroke+.6}">${paths}</g></g>`
}
function layoutDrawing(num){
 let paper='#f6f4ee',ink='#191919',art='',paths=''
 const frames=[]
 const grid=(n=2,g=24,m=48,y=m,h=600-2*m)=>frames.push(...layoutTracks(m,y,960-2*m,h,n,g))
 const frame=(...coords)=>frames.push(coords)
 const path=d=>{paths+=`<path d="${d}"/>`}
 const row=(...ys)=>ys.forEach(y=>path('M0 '+y+'H960'))
 const col=(...xs)=>xs.forEach(x=>path('M'+x+' 0V600'))
 const rect=(x,y,w,h,c=ink,r=0)=>{art+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`}
 const dot=(x,y,r,c=ink)=>{art+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`}
 const line=(x,y,w,c=ink,h=2)=>rect(x,y,w,h,c)
 const t=(x,y,size,str,font='b',align='start',c=ink,track=null)=>{
  const face={b:'Arial, sans-serif',m:'Arial, sans-serif',s:'Georgia, serif',i:'Georgia, serif',n:'Courier New, monospace'}[font]
  art+=`<text style="white-space:pre" x="${x}" y="${y}" text-anchor="${align}" font-size="${size}" font-family="${face}" font-weight="${font==='b'?700:400}" font-style="${font==='i'?'italic':'normal'}" letter-spacing="${track??(font==='b'?-size*.054:font==='n'?0:-size*.023)}" fill="${c}">${str}</text>`
 }
 const textLines=(x,y,size,leading,lines,font='m',align='start',c=ink)=>lines.forEach((str,i)=>t(x,y+i*leading,size,str,font,align,c))
 const center=(y,size,label,font='b',c)=>t(480,y,size,label,font,'middle',c)
 const end=(x,y,size,label,font='b',c)=>t(x,y,size,label,font,'end',c)
 const title=(a,b)=>{t(48,76,30,a);end(912,76,19,b,'n');line(48,94,864)}
 const image=(id,x,y,w,h)=>{
  const [base,cell]=String(id).split('.')
  const src=/^\d+$/.test(base)?'sheet'+base+'.jpg':base.startsWith('G')?base+'.jpg':base+'.webp'
  const r=cell===undefined?1:Number(base)<4?3:2,k=cell===undefined?1:2,i=Number(cell)||0
  const aspect=base.startsWith('G')?504/248:base==='10'?1672/941:1.5
  const cropW=Math.min(1,w/h/aspect)*.974,cropH=Math.min(1,aspect*h/w)*.974
  const focus=num===4?(base==='G162' ? .55 : .63):.5
  const dx=i%k+focus-cropW/2,dy=Math.floor(i/k)+(1-cropH)/2
  art+=`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${dx} ${dy} ${cropW} ${cropH}" preserveAspectRatio="none" overflow="hidden"><image href="assets/${src}" width="${k}" height="${r}" preserveAspectRatio="none"/></svg>`
 }
 const accent='#fa461d',blue='#123edd',white='#ffffff'
 switch(num){
 case 1:
  paper='#ece6d8';ink='#341d17'
  grid();row(76,356,552)
  image('7.1',492,48,420,504)
  t(48,76,23,'ÉDITIONS    /    PARIS','n');line(48,98,420)
  t(45,277,134,'Ambre','s');t(49,356,81,'No. 08','i')
  textLines(48,484,21,29,['오래 머무는 나무의 온기','EAU DE PARFUM   /   50 ML'],'m')
  line(48,550,420)
  break
 case 2:
  paper='#f6f3e9';ink='#15352f'
  grid(1,0,192,44,512);row(122,152,368,420,454,488)
  t(192,68,17,'FIELD NOTES     /     ESSAY 03','n')
  t(188,122,56,'The last stop','s')
  image('4.0',192,152,576,216)
  textLines(192,420,21,34,['방파제가 끝나는 곳에 작은 정류장이 있다.','버스 한 대가 지나갈 때마다 유리창 너머로','바다가 한 번씩 접혔다가 다시 펼쳐진다.'])
  line(192,526,576);end(768,554,17,'17','n')
  break
 case 3:
  paper='#fff7e8';title('Caffè Forma','BREWING    /    01–03')
  grid(3);row(120,406,464)
  ;['Classic','Facets','Contour'].forEach((v,i)=>{
   const x=48+i*296
   image('product.'+i,x,120,272,286)
   t(x,464,45,v,'s');line(x,484,272);t(x,523,19,['평면과 색','각진 형태','외곽과 구조'][i]);end(x+272,523,18,'0'+(i+1),'n')
  })
  break
 case 4:
  paper='#1b1d1b';ink='#f9f4e8'
  grid(4,16);row(168,472,520)
  t(46,124,106,'After Hours');end(912,124,25,'PHOTO INDEX  /  04','n')
  ;['G148','G149','G154','G162'].forEach((v,i)=>{
   const x=48+220*i
   image(v,x,168,204,304);t(x,520,23,['Golden','Blue','Neon','Silver'][i],'m')
   end(x+204,520,17,'0'+(i+1),'n');line(x,550,204)
  })
  break
 case 5:
  paper='#f4f6f2';grid(12,12);row(100,132,480,552)
  t(48,78,36,'Still Life®');end(912,78,19,'Collection         About         Bag (0)','m');line(48,100,864)
  image('8.0',48,132,499,348)
  t(559,160,18,'OBJECT  /  023','n');t(559,251,72,'Clay Jar','s')
  textLines(559,310,20,31,['흙빛을 닮은 작은 수납함','무광 세라믹  ·  Ø 95 mm'])
  rect(559,417,353,63);t(579,457,21,'제품 보기','b','start',paper);end(892,457,28,'→','m',paper)
  line(48,516,864);t(48,552,17,'MATERIAL STUDIES','n');end(912,552,17,'01   /   06','n')
  break
 case 6:
  paper='#f2efdf'
  grid(4,16);frames.push(...layoutTracks(48,48,864,504,3,12,false))
  row(208,220,380,392)
  rect(48,48,424,160,'#e83919');t(62,166,105,'Frame','b','start',white)
  image('0.0',488,48,424,160);image('0.2',48,220,204,332)
  image('0.5',268,220,204,160);image('4.1',488,220,424,332)
  rect(268,392,204,160);textLines(283,439,24,31,['해안의 기록','Film log','01 — 04'],'m','start',white)
  break
 case 7:
  paper='#f1eee3';ink='#272318'
  frame(48,48,192,504);frame(264,48,648,504);row(118,146,472)
  t(48,96,48,'Fig. 7','i');t(264,104,68,'Anatomy of light','s');line(48,118,864)
  image('10',264,146,648,326)
  t(48,169,19,'STUDIO  /  01','n');textLines(48,248,19,30,['커다란 면광원을','제품 왼쪽에 둔다.','오른쪽 반사판은','그림자를 옅게','풀어 주는 역할을','한다.'])
  t(264,521,20,'정물 사진을 만드는 빛의 위치');end(912,521,19,'42','n')
  break
 case 8:
  paper='#f6cc50';ink='#181d22'
  grid();for(let y=72;y<=552;y+=32)row(y)
  t(48,72,20,'TYPE BULLETIN   /   VOL. 8','n')
  t(43,200,130,'Rhythm');line(48,231,864)
  t(48,296,38,'읽기의 간격');t(492,296,38,'Reading in time','i')
  textLines(48,360,22,32,['문장에는 고유한 속도가 있다.','한 줄에서 다음 줄로 옮겨 갈 때','시선은 일정한 거리를 기억한다.','글자의 크기가 달라지는 곳에서도','같은 박자를 놓치지 않도록 한다.'])
  textLines(492,360,23,32,['A sentence carries its own tempo.','From one line to the next, the eye','learns the distance it must travel.','A change of scale can keep time','with the smallest line of text.'],'s')
  t(48,552,18,'08','n');end(912,552,18,'SEOUL TYPE CLUB','n')
  break
 case 9:
  paper='#2e1838';ink='#ffdf8b'
  col(480);row(100,300,500);frame(120,48,720,504)
  center(91,25,'N O C T U R N E     /     I','s')
  for(let i=0;i<14;i++)dot(480,280,151-i*9,i%2?paper:ink)
  dot(480,280,50,'#f34f3b')
  center(500,77,'Chamber Music','i');center(546,19,'STRING QUARTET    •    19:30','n')
  break
 case 10:
  image('4.1',0,0,960,400);ink=white
  col(320,640);row(200,400)
  rect(0,400,960,200,'#172731')
  t(48,540,132,'Low Tide','s');end(912,476,20,'A COASTAL FILM','n');end(912,538,26,'바다의 끝')
  break
 case 11:
  paper='#192a23';ink='#e6f0b7'
  col(593.3);row(371);frame(0,0,593.3,600);frame(593.3,0,366.7,371)
  image('9.3',0,0,593.3,600)
  t(621,60,19,'TABLEWARE    /    03','n')
  textLines(621,238,80,77,['Forest','Green'],'s')
  line(593.3,371,366.7);textLines(621,441,21,32,['짙은 숲을 닮은 유약','도자기 머그   300 ml'])
  t(621,551,22,'Everyday Objects','i')
  break
 case 12:
  paper=blue;ink='#ffffdf'
  paths+='<g transform="rotate(-18 480 300)"><path d="M-100 196H1060M-100 362H1060M-100 446H1060"/></g>'
  col(48,912);dot(725,265,209,'#ff4526')
  art+='<g transform="rotate(-18 480 300)">'
  t(72,196,30,'SEOUL    /    LIVE SET','n')
  t(60,362,183,'Velocity')
  line(71,393,803,ink,6);t(74,446,30,'22:00     →     04:00','n');end(874,446,28,'HALL 02')
  art+='</g>'
  break
 case 13:
  paper='#f3ead6';ink='#35201e'
  ;[93,178,257].forEach(r=>{paths+=`<circle cx="480" cy="300" r="${r}"/>`})
  for(let i=0;i<12;i++){
   paths+=`<path transform="rotate(${i*30} 480 300)" d="M480 300V42"/>`
   art+=`<g transform="rotate(${i*30} 480 300)">`
   rect(457,43,46,158,i%3?ink:accent,23);art+='</g>'
  }
  dot(480,300,93,accent);center(317,52,'Loop','s',white)
  t(48,74,22,'12 TRACKS','n');end(912,548,22,'SIDE A','n')
  break
 case 14:
  paper='#fa572e';ink='#201814';grid(4,16);row(144,264,384,504)
  ;['One','Step','At a','Time'].forEach((s,i)=>{
   const x=48+i*220,y=144+120*i
   t(x,y,92,s);line(x,y+20,204);t(x,y+48,18,'0'+(i+1),'n')
  })
  end(912,74,22,'DANCE WEEK    /    SEOUL','n')
  break
 case 15:
  paper='#171717';ink='#f6f3eb'
  frame(48,48,204,396);frame(268,48,644,396);frame(48,460,864,92);row(444,460)
  image('G154',268,48,644,396);dot(103,103,55,'#fe5039')
  textLines(48,300,27,35,['LIGHT','STUDIES','VOL. 05'])
  t(48,440,20,'PORTFOLIO','n');line(48,460,864)
  t(44,545,82,'Electric Night');end(912,545,22,'01   /   12','n')
  break
 case 16:
  paper='#f8f6f0';ink='#32251f'
  grid(6,12);row(48,356,552)
  t(48,96,56,'Still.','s');t(48,135,18,'THE OBJECT SERIES','n')
  image('5.0',632,356,280,196)
  end(610,524,20,'Eau calme','i');end(610,551,16,'30 ml','n')
  break
 case 17:
  image('G150',0,0,960,600);ink=white
  frame(48,48,864,504);row(174,518);col(48,912)
  rect(0,0,960,600,'#0002')
  t(41,174,152,'Flash');end(912,79,20,'ISSUE 17','n')
  t(48,518,38,'City after dark','i');line(48,536,864)
  break
 case 18:
  paper='#efc6be';ink='#741c1c'
  frame(336,48,576,504);frame(48,234,428,160);row(394);col(336,476)
  image('G161',336,48,576,504)
  t(48,89,26,'SLOW PRESS','n')
  rect(48,234,428,160,'#fff8ea');t(64,348,92,'Interval','s')
  t(48,528,22,'도시의 여백');t(48,552,16,'PHOTO BOOK   02','n')
  break
 case 19:
  paper='#194638';ink='#f1e8c2'
  frame(48,48,864,504);frame(104,104,752,392);col(480)
  rect(48,48,864,504,ink);rect(51,51,858,498,paper)
  image('prints.0',104,104,752,392)
  center(86,22,'THE PRINT ROOM','n');center(533,25,'A swallow in flight     /     Linocut','i')
  break
 case 20:
  paper='#ebe7dd';ink='#112f59'
  frame(42,48,380,504);frame(538,48,380,504);col(480);row(276,508)
  rect(480,0,480,600,'#faf7ed');rect(477,0,6,600,'#0001')
  t(42,76,19,'HORIZON    02','n')
  textLines(40,194,88,82,['Beyond','the bay'],'s')
  textLines(42,382,21,32,['배 한 척이 물 위를 미끄러진다.','해안에서 한 걸음 멀어질수록','수평선은 더욱 선명해진다.'])
  image('watercolour.2',538,48,380,460)
  t(42,552,18,'24','n');t(538,552,18,'푸른 오후  /  수채','m');end(918,552,18,'25','n')
  break
 case 21:
  paper='#f3f3e9';ink=blue;grid(2,48);row(116,260,376,492)
  t(48,116,72,'파란 시간');t(504,116,78,'Blue Hour','s')
  ;[['전시 소개','빛이 사라진 뒤 남은 색을 기록한다.','About','A study of color after sunset.'],['관람 시간','화요일부터 일요일까지, 오후 두 시부터 여덟 시','Hours','Tuesday to Sunday, 14:00–20:00'],['장소','서울 한강 전시실 2층','Venue','Hangang Gallery, Seoul   /   2F']].forEach(([a,b,c,d],i)=>{
   const y=260+116*i
   line(48,y-56,864);t(48,y,28,a);t(504,y,33,c,'s');t(48,y+39,18,b,'m');t(504,y+39,21,d,'m')
  })
  break
 case 22:
  paper='#dbea9d';ink='#19261b'
  ;[[48,136],[208,400],[632,136],[792,120]].forEach(([x,w])=>frame(x,48,w,504))
  t(48,129,103,'Edition Index');line(48,160,864,ink,5)
  ;[['NO.','TITLE','YEAR','KRW'],['01','Quiet Objects','2023','8,000'],['02','Soft Geometry','2024','12,000'],['03','Form and Field','2025','9,500'],['04','Winter Light','2026','18,000']].forEach(([a,b,c,d],i)=>{
   const y=214+78*i
   row(y);t(48,y,23,a,'n');t(208,y,i?34:23,b,i?'b':'n');t(632,y,23,c,'n');end(912,y,23,d,'n');line(48,y+24,864)
  })
  break
 case 23:
  paper='#1d1c1a';ink='#ff6637'
  frame(48,48,236,504);frame(308,48,604,504);col(284);row(154,286,418)
  t(48,81,28,'LISTEN  /  03');end(912,81,22,'NIGHT PROGRAM','n')
  ;['Open Studio','Artist Talk','Live Session'].forEach((s,i)=>{
   const y=154+i*132
   line(48,y,864);dot(284,y,9);t(48,y+75,40,['17:30','19:00','21:30'][i],'n');t(308,y+75,66,s);t(308,y+107,19,['작업실 공개','작가와의 대화','라이브 공연'][i],'m','start',white)
  })
  break
 case 24:
  paper='#f3eee4';grid(4,16);row(154,422,462)
  t(43,110,83,'One afternoon','s');end(912,110,20,'STORYBOARD','n')
  ;['0.0','0.1','0.3','0.4'].forEach((id,i)=>{
   const x=48+220*i
   image(id,x,154,204,268);t(x,462,17,'0'+(i+1)+'   /   '+['WIDE','FULL','MEDIUM','CLOSE'][i],'n')
  })
  line(48,503,864);t(48,546,21,'해안에서 인물까지, 네 번의 거리 변화')
  break
 case 25:
  paper='#f1f2ed';grid(3);row(140,394,448,540)
  title('Object Store','SHOP ALL   /   03')
  ;['9.0','9.1','9.3'].forEach((id,i)=>{
   const x=48+296*i
   rect(x,140,272,400,white);image(id,x,140,272,254)
   t(x+16,448,29,['Glass','Steel','Stoneware'][i]);t(x+16,499,18,['₩12,000','₩24,000','₩18,000'][i],'m');end(x+254,500,25,'+')
  })
  break
 case 26:
  paper='#24241e';ink='#fbf7ec'
  title('Studio Archive','MATERIALS  /  06');grid(3,12)
  ;[292,150,228].forEach((h,i)=>{
   const x=48+292*i
   image(['5.1','9.2','8.2'][i],x,120,284,h);image(['7.2','9.3','5.3'][i],x,132+h,284,420-h)
   path(`M${x} ${120+h}h284M${x} ${132+h}h284`)
  })
  break
 case 27:
  paper='#eeeae2';grid(4,16);row(292,308)
  rect(48,48,424,504,'#1641bf',20)
  textLines(74,146,86,82,['Open','Water'],'s','start',white)
  t(74,502,26,'SUMMER   /   07','n','start',white)
  image('watercolour.3',488,48,424,244)
  rect(488,308,204,244,'#fbc134',20);t(507,419,94,'12');t(507,515,21,'작품 수')
  rect(708,308,204,244,white,20);t(726,417,72,'7.6');t(726,515,21,'전시 시작')
  break
 case 28:
  paper='#fcf7ee';grid(4,16);row(96,402,428,552)
  t(48,77,32,'Journal');end(912,77,20,'Travel     Culture     Art','m')
  image('4.0',48,96,864,306);rect(48,96,864,306,'#0003')
  t(66,370,84,'Westbound','s','start',white)
  ;['0.0','4.1'].forEach((id,i)=>{
   const x=48+i*440
   image(id,x,428,204,124);t(x+220,459,16,'0'+(i+1)+'   /   READ','n');t(x+220,520,24,['해변의 작은 집','해 질 무렵'][i])
  })
  break
 case 29:
  paper='#eff1e9';ink='#242a23';grid();row(48,288,312,552)
  image('8.0',48,48,420,240);image('9.2',492,312,420,240)
  t(492,99,20,'MATERIAL    01','n');t(492,195,76,'Earth','s');t(492,244,21,'점토가 불을 만나 단단해지는 시간','m')
  t(48,363,20,'MATERIAL    02','n');t(48,459,76,'Fibre','s');t(48,508,21,'실을 따라 쌓이는 부드러운 표면','m')
  break
 case 30:
  paper='#f3f1e9';ink='#163c32'
  frame(48,48,192,504);frame(264,48,648,504);col(240);row(122,494)
  rect(0,0,240,600,ink);t(45,90,47,'Herbier','s','start',white)
  textLines(48,211,21,49,['01   Fruit','02   Leaf','03   Flower'],'m','start',white)
  line(48,225,139,'#eed563');t(48,552,18,'ARCHIVE','n','start',white)
  t(264,90,45,'Citrus Study');end(912,90,21,'01 / 03','n')
  image('oils.1',264,122,648,372);t(264,544,21,'귤과 잎의 색채 연구');end(912,544,22,'Oil on canvas','i')
  break
 case 31:
  paper='#c3c5bf'
  ;[[28,604,3],[660,272,1]].forEach(([x,w,n])=>{
   rect(x,46,w,508,white,12);frame(x,46,w,508)
   frames.push(...layoutTracks(x+20,66,w-40,468,n,12))
   t(x+20,111,35,'Coffee Lab');line(x+20,136,w-40)
   ;['Red','Gold','Mint'].forEach((s,i)=>{
    const l=x+20+(n>1?192*i:0),y=162+(n>1?0:126*i)
    image('product.'+i,l,y,n>1?180:108,n>1?224:104)
    t(l+(n>1?0:120),y+(n>1?268:42),n>1?27:22,s)
    t(l+(n>1?0:120),y+(n>1?306:72),16,'NO. 0'+(i+1),'n')
   })
  })
  break
 case 32:
  paper='#e7e5f8';ink='#1a2253'
  grid(6,12);frame(194,48,572,504);row(181,424);col(194,766)
  t(194,80,20,'EXHIBITION    /    32','n');t(192,151,72,'A wider view','s')
  image('watercolour.1',48,181,864,243)
  textLines(194,482,21,34,['같은 해안도 프레임이 넓어지면 다르게 읽힌다.','그림은 양옆으로 멀어지고, 문장은 다시 안으로 모인다.'])
  break
 }
 return {art,paper,frames,paths}
}
function layoutSvg(a,mode='design'){
 const {art,paper,frames,paths}=a.drawing
 const bare=mode==='grid',over=mode==='overlay',plan=mode==='plan'
 const guides=layoutGuides(frames,paths,over)
 const label=bare?'구조':plan?'구조 분석':over?'그리드 겹침':'완성 시안'
 return `<svg xmlns="http://www.w3.org/2000/svg" class="layoutArt" role="img" aria-label="${a.name} ${a.use} ${label}" width="960" height="600" viewBox="0 0 960 600"><rect width="960" height="600" fill="${bare?'none':plan?'#fff':paper}"/>
 ${bare?'':`<g opacity="${plan ? .16 : 1}">${art}</g>`}${mode==='design'?'':guides}</svg>`
}
