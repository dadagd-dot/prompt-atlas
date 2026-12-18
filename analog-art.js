'use strict'
const analogArt=(()=>{
 function svg(a,mode='art'){
  const n=a.no,[ink,red,paper,green]=a.colors
  const nil='none',black='#151410',gold='#CEAB66',white='#FFF5D7'
  let seed=191*n
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  const rep=(k,fn)=>Array.from({length:k},(_,i)=>fn(i)).join('')
  const g=(x,y,body,rot=0,s=1,opacity=1)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" opacity="${opacity}">${body}</g>`
  const rect=(x,y,w,h,f,stroke=nil,l=1,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${stroke}" stroke-width="${l}" rx="${r}"/>`
  const el=(x,y,u,v,c,b=nil,l=1)=>`<ellipse cx="${x}" cy="${y}" rx="${u}" ry="${v}" fill="${c}" stroke="${b}" stroke-width="${l}"/>`
  const p=(d,c=nil,b=nil,l=1)=>`<path d="${d}" fill="${c}" stroke="${b}" stroke-width="${l}"/>`
  const tx=(x,y,str,h=20,c=ink,font='Georgia,serif',weight=500)=>`<text x="${x}" y="${y}" font-family="${font}" fill="${c}" text-anchor="middle" font-size="${h}" font-weight="${weight}">${str}</text>`
  const mono=(x,y,t,h=16,c=ink)=>tx(x,y,t,h,c,'Courier New,monospace',700)
  const rule=(x,y,w,k=1,c=ink)=>rect(x,y,w,k,c)
  const shade=(s,o=.4)=>g(0,0,s,0,1,o)
  const sheet=(x,y,w,h,c=paper)=>shade(rect(x+5,y+8,w,h,black),.2)+rect(x,y,w,h,c)
  const scribble=(x,y,w,h,count,c=ink)=>rep(count,i=>g(x,y+h*i,rep(Math.floor(w/14*(.55+rand()*.45)),j=>p(`M${14*j} 0q6 ${-rand()*h} 8 -2t9 -1`,nil,c,1.5))))
  const leaf=(c,vein)=>p('M0 0Q-27 -27 3 -83 Q29 -34 0 0',c)+p('M0 0L3 -78',nil,vein,1.4)+rep(7,i=>p(`M${i%3} ${-10-i*8}l${i%2?10:-10} -11`,nil,vein,.9))
  const stem=(c=green,v=paper,flower=false)=>p('M0 10 Q-32 -151 18 -317',nil,c,4)+rep(15,i=>g(-10+Math.pow((i-5)/10,2)*27,-29-i*18,leaf(c,v),i%2?64-i:-(66-i*1.7),1.35-i*.044))+(flower?g(20,-320,rep(8,i=>g(0,0,el(0,-28,18,33,red),i*45))+el(0,0,19,19,ink)):g(17,-303,leaf(c,v),21))
  const insect=(c=ink,fill=red)=>[1,-1].map(s=>`<g transform="scale(${s} 1)">`+
   p('M0 -12C53 -89 141 -123 108 -36Q94 -1 60 6C100 51 22 102 6 26Z',fill,c,4)+
   p('M4 0 Q35 -19 103 -68M3 1L70 -3M4 4Q47 10 56 55M3 1L24 62M2 -14Q3 -53 30 -66',nil,c,3)+
   el(77,-38,16,13,c)+el(77,-38,7,6,paper)+el(41,29,10,9,c)+rep(7,i=>el(33+i*10,-43-i*6,3,3,paper))+el(0,0,7,49,c)+'</g>').join('')
  const shell=(c=ink)=>p('M0 80Q-150 9 -102 -51 Q-49 -129 49 -93Q162 -55 80 25L23 81Z',paper,c,3)+rep(43,i=>{
   const t=i*.054-1.12,x=Math.round(122*Math.sin(t)),y=Math.round(38-136*Math.cos(t))
   return p(`M${i-16} 78Q${x*.65} 8 ${x} ${y}`,nil,c,i%4===0?3:1.15)
  })+rep(11,i=>p(`M${-10-i*5} ${70-i*5}q${15+i*4} ${-5-i*2} ${32+i*9} 0`,nil,c,1.1))
  const key=(c=red)=>el(0,-90,51,62,nil,c,18)+el(0,-90,34,46,nil,c,3)+rect(-12,-37,24,197,c)+rect(-27,-18,54,14,c)+rect(-28,2,56,7,c)+p('M8 96H66V119H52V131H66V157H8Z',c)+rule(-4,-40,3,185,white)
  const landscape=(w,h,c=ink,bg=paper,shift=0)=>rect(0,0,w,h,bg)+el(.68*w,h*.274,h*.117,h*.117,n===12?red:paper)+
   rep(3,i=>shade(p(`M0 ${h}V${h*(.38+.13*i)}l${w*.205} ${-.13*h} ${w*.18} ${h*.22} ${w*.14} ${-h*.17} ${w*.29} ${h*.22} ${w*.185} ${-h*.096}V${h}Z`,c),.34+i*.22))+
   g(w*.24+shift,h*.839,rep(6,i=>p(`M0 ${-h*.55+i*h*.061}l${w*(.051+.013*i)} ${h*.23}h${-w*(.102+.026*i)}Z`,c))+rect(-4,-8,8,h*.154,c))
  const ticket=sheet(-214,-91,428,182,paper)+rect(-203,-80,406,160,nil,ink,3)+rep(14,i=>rect(105,i*12-80,2,6,ink))+mono(-49,-51,'SOUTH LINE   /   ONE WAY')+tx(-46,4,'PORT  07',55,ink,'Georgia',900)+rule(-185,17,270,2)+mono(-52,53,'18 JUN    •    PIER  4',17)+g(165,4,mono(0,0,'Nº  03561',20,red),90)
  const stamp=g(0,0,el(0,0,55,55,nil,red,4)+el(0,0,47,47,nil,red,1.5)+rule(-62,-15,124,2,red)+rule(-62,15,124,2,red)+mono(0,7,'ARCHIVE',21,red)+mono(0,-22,'★',16,red)+mono(0,37,'Nº 8',13,red),-20,1,.78)
  const vase=(c=green,b=nil)=>p('M-54 -92H54L38 -38Q122 -10 75 83L44 111H-44L-75 83Q-122 -10 -38 -38Z',c,b,3)+el(0,-92,54,10,ink,b,2)
  const field=(c=green)=>rect(0,0,800,640,c)
  const board=(c=paper)=>sheet(125,40,550,560,c)+rect(140,55,520,530,nil,ink,2)
  const label=(t)=>mono(400,554,t,18)
  let ground=field(),main='',marks=''
  switch(n){
   case 1:
    main=g(386,273,sheet(-141,-175,282,350,'#E7DCC3')+mono(0,-131,'QUAY  •  STORE',21)+rep(8,i=>rule(-114,-105+25*i,218,1))+mono(40,125,'TOTAL    06.20'),12)+
     g(501,310,sheet(-88,-134,176,268,red)+el(0,-105,12,12,ink,white,4)+tx(0,12,'42',83,paper)+mono(0,71,'LUGGAGE',19,paper),22)+
     g(341,342,ticket,-13,1.15)
    marks=g(446,402,stamp)+g(302,173,scribble(0,0,145,19,2),12)
    break
   case 2:
    ground=field(ink)
    main=rect(68,53,664,534,'#815338',gold,5)+rect(85,74,630,492,'#34251B',gold,2)+rect(320,74,14,492,red)+rect(538,74,14,492,red)+rule(85,309,630,12,red)+rule(552,222,163,11,red)+rule(552,390,163,11,red)+
     g(203,198,insect(gold,green),-13,.86)+g(427,200,shell(ink),0,.78)+g(636,147,key(gold),44,.34)+g(201,472,stem(green,gold,true),-10,.36)+g(204,465,vase(red),0,.61)+
     g(432,446,el(0,0,84,84,nil,gold,5)+rep(5,i=>g(0,0,el(0,0,34,82,nil,red,3),i*36))+el(0,0,13,13,gold))+g(620,356,stem(paper,ink),14,.28)+g(638,485,insect(paper,red),0,.53)+el(635,304,54,54,nil,gold,3)
    marks=[205,436,634].map(x=>rect(x-31,547,62,18,paper)+mono(x,561,'Nº '+Math.round(x/100),12)).join('')
    break
   case 3:
    main=board()+g(341,537,stem(),13,1.19)+rect(456,445,183,98,nil,ink,2)+mono(548,473,'HERB.  /  07')+scribble(472,503,150,20,2)
    marks=rect(316,461,67,17,'#D1BA8D')+rect(357,279,72,16,'#D1BA8D')+g(215,132,stamp,0,.65)
    break
   case 4:
    main=sheet(56,95,688,454)+rect(390,95,20,454,'#CEB992')+g(102,166,sheet(-9,-9,264,225,white)+landscape(246,192,ink,green),-6)+scribble(106,448,228,29,3)+g(561,234,ticket,11,.56)+g(523,492,stem(),17,.54)+scribble(586,377,133,24,6)
    marks=g(312,386,stamp,14,.77)+g(101,141,rect(0,0,81,24,green),-23)
    break
   case 5: case 25:
    ground=field(paper)
    main=g(376,299,shade(g(6,6,key(ink)),.43)+key(),39,1.59)
    if(n===5)marks=p('M450 155Q701 90 558 356',nil,ink,3)+g(549,388,sheet(-74,-45,148,90,white)+mono(0,8,'04 / 129',21),13)
    else marks=g(376,299,rep(420,()=>{const t=rand()*6.28;return rand()>.53?el(49*Math.cos(t),-90+61*Math.sin(t),rand()*6,rand()*5,green):el(rand()*18-11,rand()*169-21,rand()*4,rand()*6,green)}),39,1.59,.72)
    break
   case 6:
    main=rect(125,53,550,535,ink)+rect(144,72,512,498,green,red,6)+g(357,286,sheet(-147,-126,294,252,paper)+scribble(-114,-61,209,33,4),-8)+g(464,359,shade(el(10,17,125,125,nil,ink,18)) +el(0,0,125,125,nil,gold,18))+g(324,262,insect(),24,1.15)+g(250,444,sheet(-47,-46,94,92,red)+tx(0,22,'8',67,paper),-9)
    marks=rep(4,i=>el(i%2?649:150,i<2?75:565,7,7,gold))
    break
   case 7:
    ground=field(ink)+rect(0,466,800,174,'#574334')
    main=g(330,346,p('M-95 -136Q-109 -43 0 0Q-109 43 -95 136H95Q109 43 0 0Q109 -43 95 -136Z',nil,paper,5)+p('M-76 -94H76L0 0ZM0 59L82 124H-82Z',gold)+rule(-124,-161,248,24,red)+rule(-124,136,248,24,red)+rect(-111,-140,10,280,red)+rect(101,-140,10,280,red)+rule(0,0,2,83,paper))+g(559,500,stem(green,ink,true),-17,.75)
    marks=el(530,145,83,83,nil,paper,2)+p('M472 114Q484 85 527 81',nil,white,7)
    break
   case 8:
    ground=field(green)+rep(13,i=>rule(0,i*51,800,2,ink))
    main=g(396,311,sheet(-205,-121,410,242)+p('M-204 -120L0 55L203 -120',nil,ink,2)+el(0,50,31,31,red),-13)+g(459,402,ticket,10,.72)
    marks=rep(2,i=>g(400,310,shade(rect(-502,-3,1004,22,black))+rect(-502,-8,1004,17,red),i?31:-31))
    break
   case 9:
    main=board()+tx(400,135,'ONE NIGHT ONLY',40)+rule(170,162,460,5)+tx(400,280,'OPERA',118,red,'Georgia',900)+rule(170,303,460,9)+mono(400,366,'THURSDAY     /     8 PM',28)+tx(400,463,'Grand Hall',70)+rule(170,494,460,3)+label('SEATS   50 C.    •    DOORS   7 PM')
    break
   case 10:case 11:
    main=board()+rect(153,68,494,504,nil,ink,6)+tx(400,144,n===10?'FLORA':'EX LIBRIS',55,ink,'Georgia',700)+(n===10?g(368,478,stem(green,paper,true),11,.76):g(400,322,insect(ink,green),0,1.7))+tx(400,531,n===10?'Seeds  &amp;  Bulbs':'M.  SILVA',33)
    marks=rep(4,i=>el(i%2?619:181,i<2?98:544,10,10,red))
    break
   case 12:case 14:
    ground=field(paper)
    main=g(69,83,landscape(662,439,ink,n===12?green:paper))
    marks=g(76,95,rep(n===12?99:210,i=>{
     const x=rand()*544,y=rand()*126+235
     return p(`M${x} ${y}l${rand()*44+9} ${-rand()*25}`,nil,n===12?paper:ink,n===12?3:1.1)
    }))+mono(400,570,n===12?'NORTH RIDGE   /   I':'PLATE  XIV     •     VALLEY STUDIES')
    break
   case 13:
    ground=field(paper)
    main=g(399,336,shell(),-18,2.02)+label('FIG. III    —    PECTEN')
    break
   case 15:
    main=board()+g(338,508,stem(green,paper,true),19,1.14)+tx(281,145,'ÉTÉ',73,ink,'Georgia',900)
    marks=g(341,507,stem(red,paper,true),18,1.14,.13)
    break
   case 16:
    main=rep(110,i=>p(`M-75 ${i*11-290}C170 ${i*11+80} 195 ${i*11-533} 384 ${i*11-187}S669 ${i*11+27} 879 ${i*11-237}`,nil,[red,paper,green,ink,paper][i%5],i%5?7:16))
    break
   case 17:case 18:
    ground=field(paper)+rect(85,52,630,536,ink)
    if(n===17){
     main=g(308,536,stem(paper,ink),18,1.24)+g(513,511,stem(green,ink),-14,.63)
     marks=rep(54,i=>rect(81+rand()*8,52+10*i,7+rand()*11,11,ink))
    }else main=g(369,317,key(paper),-32,1.44)+shade(el(521,264,134,134,white),.42)+el(521,264,94,94,nil,paper,7)
    break
   case 19:
    ground=field(ink)
    main=rect(105,49,590,542,'#553126',red,8,36)+rect(132,74,536,490,red,paper,3,48)+g(157,115,landscape(486,410,ink,green))+rect(158,115,484,410,nil,gold,23,66)
    marks=shade(p('M167 170L268 123H377L235 510H167Z',white),.21)
    break
   case 20:case 22:
    ground=field(n===20?red:paper)
    main=n===20?rect(142,41,516,558,ink)+g(159,67,landscape(482,501,ink,green)):g(81,89,landscape(638,420,ink,green))+label('THE PASS   /   N°  22')
    marks=n===20?rep(115,i=>el(i%2?148+rand()*24:647-rand()*21,53+rand()*524,rand()*6,rand()*4,red)):shade(p('M83 90H715L710 176L82 340Z',white),.095)
    break
   case 21:
    ground=field(green)
    main=sheet(32,114,736,412)+g(61,147,landscape(332,319,ink,green,-11))+g(407,147,landscape(332,319,ink,green,11))+mono(400,501,'THE TWIN PEAKS     •     VIEW 21',18)
    break
   case 23:
    ground=field(paper)
    main=g(110,129,rect(0,0,499,303,green),-6)+el(501,277,201,201,red)+g(212,279,landscape(410,234,ink,green),8)+g(209,464,stem(ink,paper),20,.91)+g(559,448,sheet(-73,-84,146,168,white)+tx(0,54,'7',164,ink,'Georgia',900),-7)
    marks=g(306,509,scribble(0,0,156,19,4),-2)
    break
   case 24:
    main=g(61,83,landscape(678,474,ink,green))+g(414,236,sheet(-228,-86,456,172,paper)+p('M-203 6Q-31 -137 201 0Q-37 130 -203 6Z',white,ink,8)+el(0,-6,62,62,green,ink,5)+rep(43,i=>g(0,-6,rect(0,28,2,32,ink),i*8.37))+el(0,-6,33,33,ink)+el(18,-24,11,11,paper),-8)
    marks=g(575,448,rect(0,0,103,26,red),-13)
    break
   case 26:
    main=board()+tx(400,143,'Nocturne',45)+rep(4,j=>g(183,205+j*93,rep(5,i=>rule(0,10*i,438,1.5))+rep(14,i=>g(19+i*30,Math.floor(rand()*7)*5+5,el(0,0,7,5,ink)+rect(5,-26,2,27,ink),-8))))
    marks=[[193,125],[571,460],[163,494],[612,204],[347,536]].map(([x,y])=>g(x,y,rep(53,i=>el((rand()-.5)*86,(rand()-.5)*117,rand()*5+1,rand()*5,red)),0,1,.34)).join('')
    break
   case 27:case 29:
    ground=field(n===27?ink:paper)
    main=g(381,390,stem(green,paper,true),8,.78)+g(397,409,vase(n===27?paper:green),0,1.39)
    if(n===27)marks=shade(rep(14,i=>g(rand()*670,rand()*600,rep(4,j=>g(0,0,p('M0 0l32 13 9 25 25 -1 17 19 31 4 12 23M43 38l-13 14 -3 21 -17 22',nil,black,1.7),rand()*360)))),.62)
    else marks=g(358,386,vase(nil,ink),-9,1.78,.27)
    break
   case 28:
    ground=field(paper)
    main=g(133,104,scribble(0,0,540,31,15),-3)
    marks=g(277,580,scribble(0,0,476,33,13,red),-83,1,.33)+g(103,90,tx(0,54,'A',82,red))
    break
   case 30:case 31:
    ground=field(paper)
    main=shade(rep(106,i=>rule(44,56+i*5,712,1.7,green))+rep(12,i=>rect(49+i*63,56,4,530,green)),n===30?.43:.86)
    if(n===30)marks=g(400,316,el(0,0,168,174,nil,green,6)+p('M-96 -70L-66 0H66L96 -70L42 -33L0 -112L-41 -33Z',nil,green,7)+tx(0,94,'S M',72,green))
    else marks=g(174,189,scribble(0,0,461,43,6),-5,1,.46)
    break
   case 32:
    ground=field(paper)
    main=g(331,543,stem(ink,paper),17,1.24,.74)
    marks=g(404,335,rep(240,i=>{const len=75+rand()*366;return rule(-len*.5,i*2-244,len,rand()*2.3,i%4?paper:ink)}),-31,1,.59)
  }
  const grain=`<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".63" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="800" height="640" filter="url(#grain)" opacity=".24" style="mix-blend-mode:multiply"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1280" viewBox="0 0 800 640" role="img" aria-label="${a.name} · ${a.subject}"><g style="${mode==='mono'?'filter:grayscale(1)':''}">${ground}${main}${marks}${mode==='plain'?'':grain}</g></svg>`
 }
 const photo=a=>'analog-photos/AG'+String(a.no).padStart(3,'0')+'.webp'
 function frame(a,mode='photo'){
  if(mode==='photo')return `<img loading="lazy" class="analogPlate" alt="${a.name} · ${a.subject} 사진풍 예시" src="${photo(a)}">`
  return `<img loading="lazy" class="analogPlate" alt="${a.name} · ${a.subject}" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg(a,mode))}">`
 }
 return {frame,svg,photo}
})()
