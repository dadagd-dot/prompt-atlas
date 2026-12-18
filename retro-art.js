'use strict'
const retroArt=(()=>{
 function svg(a,mode='art',heading=a.subject){
  const [b,s,x,y,f]=a.colors,n=a.no,W='#fff',K='#050510',none='none'
  const safe=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  const rep=(k,fn)=>Array.from({length:k},(_,i)=>fn(i)).join('')
  let seed=187*n+123
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  const {cos,sin,sqrt,PI,round}=Math
  const rect=(X,Y,w,h,c,r=0,l=none,d=1)=>`<rect x="${X}" y="${Y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${l}" stroke-width="${d}"/>`
  const el=(X,Y,u,v,c,l=none,d=1)=>`<ellipse cx="${X}" cy="${Y}" rx="${u}" ry="${v}" fill="${c}" stroke="${l}" stroke-width="${d}"/>`
  const dot=(X,Y,r,c,l,d)=>el(X,Y,r,r,c,l,d)
  const p=(path,c=none,l=none,d=1)=>`<path d="${path}" fill="${c}" stroke="${l}" stroke-width="${d}"/>`
  const line=(X,Y,U,V,c,d=1)=>p(`M${X} ${Y}L${U} ${V}`,none,c,d)
  const group=(X,Y,body,rot=0,m=1,alpha=1)=>`<g transform="translate(${X} ${Y}) rotate(${rot}) scale(${m})" opacity="${alpha}">${body}</g>`
  const fade=(alpha,body)=>`<g opacity="${alpha}">${body}</g>`
  const sans='Arial,Helvetica,sans-serif',serif='Georgia,serif',mono='Courier New,monospace'
  function txt(X,Y,t,h,c=f,font=sans,weight=700,attrs=''){
   return `<text x="${X}" y="${Y}" text-anchor="middle" fill="${c}" font-size="${h}" font-family="${font}" font-weight="${weight}" ${attrs}>${safe(t)}</text>`
  }
  const cap=(X,Y,t,h=17,c=f)=>txt(X,Y,t,h,c,mono,700,'letter-spacing="2"')
  const title=(X,Y,width,h,c=f,font=sans,attrs='',weight=900)=>mode==='plain'?'':txt(X,Y,heading,h,c,font,weight,`textLength="${width}" lengthAdjust="spacingAndGlyphs" ${attrs}`)
  const page=c=>rect(0,0,800,640,c)
  let defs='',art=page(b)
  function grad(id,colors,dir='down'){
   const kind=dir==='rad'?'radialGradient':'linearGradient'
   const attr=dir==='down'?'x2="0" y2="1"':dir==='rad'?'cx=".34" cy=".24" r=".8"':dir==='diag'?'x2="1" y2="1"':'x2="1" y2="0"'
   defs+=`<${kind} id="${id}" ${attr}>${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</${kind}>`
   return 'url(#'+id+')'
  }
  function clip(id,shape,body){
   defs+=`<clipPath id="${id}">${shape}</clipPath>`
   return `<g clip-path="url(#${id})">${body}</g>`
  }
  function blur(id,r,body){
   defs+=`<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${r}"/></filter>`
   return `<g filter="url(#${id})">${body}</g>`
  }
  const star=(X,Y,r,c=W)=>group(X,Y,p('M0 -1Q.04 -.06 .79 0Q.04 .05 0 1Q-.04 .05 -.79 0Q-.04 -.06 0 -1Z',c),0,r)
  const italic='font-style="italic"',heavy='Arial Black,Impact,Arial,sans-serif',book='Georgia,AppleMyungjo,serif'
  const edge=(c,d)=>`stroke="${c}" stroke-width="${d}" paint-order="stroke"`
  const rays=(X,Y,r,h,k,c,l=none,d=1)=>group(X,Y,p('M'+Array.from({length:k*2},(_,i)=>[cos(i*PI/k),sin(i*PI/k)].map(q=>round(q*(i%2?h:r))).join(' ')).join('L')+'Z',c,l,d))
  const chain=(d,c,w)=>`<g stroke-linejoin="round" stroke-linecap="round">${p(d,none,c,w)}</g>`
  const jump=c=>dot(47,-113,32,c)+chain('M-35 16L22 -57M-83 -54H19L72 0L140 -64M-142 127L-31 15L67 76L0 143',c,38)
  const pix=(X,Y,scale,rows,c)=>group(X,Y,rows.map((row,i)=>[...row].map((z,j)=>z==='1'?rect(j,i,1,1,c):'').join('')).join(''),0,scale)
  const arrow=c=>pix(0,0,1,['100000000','110000000','111000000','111100000','111110000','111111000','111111100','111111110','111110000','110110000','100011000','000011000','000001100'],c)
  const night=(k,c)=>rep(k,()=>dot(rand()*800,rand()*640,rand()*2+.4,c))
  const C=[s,x,y,f],R=rect,D=dot,L=line,G=group,T=title,A=cap
  switch(n){
   case 1:
    art+=rep(15,i=>G(44+i%5*184,31+Math.floor(i/5)*240,
     L(0,195,25,46,f,3)+p('M22 130Q-80 118 -51 48Q-6 62 22 130',C[(i+1)%3])+p('M16 131Q114 109 89 62Q47 68 16 131',C[i%3])+p('M-48 4Q24 44 93 -8Q29 204 -48 4',C[(i+2)%3])+rep(6,j=>L(23,100,12*j-10,18,f,1)+D(12*j-10,18,4,f)),rand()*26-13,.86))
    art+=G(392,330,R(-217,-103,434,210,b)+T(0,40,350,148,f,serif,italic)+A(0,83,'FABRICS   /   51'),-7);break
   case 2:
    art+=rep(17,i=>D(623,-88,38+i*28,none,i===9?s:f,5+i*.57))+D(623,-88,28,s)+T(287,517,496,114)+L(40,540,760,540,f,3)+A(121,583,'zürich / 53')+A(628,583,'kammermusik   20.00');break
   case 3:
    art+=p('M180 640Q205 422 384 386L351 315Q228 61 484 -18H699Q756 46 696 158L750 249L697 255L693 346Q671 378 595 349L568 473L748 640',s)+p('M520 24L714 76L687 162L740 238L670 231L687 318L611 303L508 237L551 307L458 235Z',x)+p('M346 206Q330 104 397 82L498 35L529 118L490 207L430 145L409 247ZM552 147L680 126L664 157L579 170ZM567 243L694 271L682 281Z',b)+el(448,199,29,48,s)
    art+=chain('M694 276L726 281L669 450L647 559',f,10)+D(76,73,31,y)+A(168,80,'LP  157')+T(400,526,737,168,f,heavy)+A(400,593,'THE  LATE  QUARTET     /     VOL. 2',21,f);break
   case 4:
    art+=night(70,s)+R(360,280,80,390,s)+G(400,299,p('M-354 0L-61 -192L355 0L74 202Z',f,x,14)+T(0,39,446,145,y,serif,italic)+A(0,102,'M O T E L',26,b),-9)+rays(240,109,102,18,8,y)+D(240,109,16,x)+R(256,517,288,72,b,33,x,4)+A(400,564,'VACANCY',33,x);break
   case 5:
    art+=rep(36,i=>G(390,451,R(-23,-132-rand()*205,54,302,C[i%4])+R(-13,-180,9,139,b),i*5-90,1,.86))+L(20,117,615,59,f,3)+G(597,59,p('M0 0L-26 -21H-12L14 -7H102L30 -37H55L135 -6Q184 -6 174 4H136L59 40H32L97 6H12Z',f),-6)+R(0,451,800,190,b)+T(400,580,692,154,f,heavy)+A(400,618,'NONSTOP   /   COAST TO COAST');break
   case 6:
    art+=T(400,388,670,248,f,serif,edge(f,9))+A(132,70,'STANDARD   01')+L(47,499,753,499,f,2)+A(182,552,'CORPORATE SIGNATURE')+rep(4,i=>R(573+i*46,525,43,40,C[i]));break
   case 7:
    art+=rep(16,i=>G(393,218,R(-256,-214,512,428,none,0,i%2?f:s,16),i*11,1.55*Math.pow(.86,i)))+G(389,215,jump(f),128,.63)+G(390,515,R(-430,-77,860,196,b)+T(0,63,540,171,f,heavy,italic),-4)+A(394,620,'A   MOTION   PICTURE',17,s);break
   case 8:
    art+=R(21,21,758,598,none,0,f,4)+R(32,32,736,576,none,0,f)+A(400,77,'국 산 　·　 진 공 관  6 구',23)+T(400,197,645,128,f,book,edge(f,3))+L(50,230,750,230,f,3)+R(151,268,498,227,f,29)+R(168,285,462,185,b,17)+rep(29,i=>L(184,299+i*5.6,450,299+i*5.6,f,3.3))+R(467,299,147,64,f)+rep(20,i=>L(474+i*7,311,474+i*7,328+i%3*9,b,2))+rep(2,i=>D(500+i*79,416,29,f)+D(500+i*79,416,22,s))+L(50,531,750,531,f,3)+txt(400,583,'아침을 여는 맑은 소리　　·　　제 59 호',28,f,book);break
   case 9:
    defs+='<pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">'+D(12,12,7,s)+'</pattern>'
    art+=page('url(#dots)')+G(410,319,rays(13,25,375,210,14,x,f,8)+rays(-18,-16,355,210,14,y,f,8)+T(1,63,413,223,s,heavy,italic)+T(-11,51,413,223,f,heavy,italic),-14);break
   case 10:
    art+=rep(70,i=>G(i*12-12,-10,p('M0 0Q'+(i*2)+' 145 0 261T0 540',none,f,5.8)))+R(0,495,800,145,b)+T(400,603,686,102,f,sans,'letter-spacing="12"',500);break
   case 11:
    art+=rep(3,i=>G(i*328+74,218,D(0,0,209,C[i])+rep(6,j=>G(0,0,el(0,82,49,87,i===1?b:f),j*60))+D(0,0,47,i===1?f:b),i*13))+R(0,431,800,209,f)+T(400,602,480,214,b,heavy);break
   case 12:
    art+=rep(3,i=>G(394,250,rep(18,j=>G(0,0,p('M0 0C220 -150 -9 -256 39 -56Q112 -159 0 0',C[(i+j)%4],f,2),j*20))+D(0,0,34,f),i*14,[1.5,1,.52][i]))+G(391,528,T(0,40,587,181,f,serif,edge(b,13)+' '+italic),-6);break
   case 13:
    art+=rep(2,k=>clip('half'+k,R(400*k,0,400,640,b),rep(17,j=>D(210+k*380,297,129+j*19,none,s,9))))+T(400,395,546,272,f,heavy,edge(b,22))+T(400,395,546,272,s,heavy,edge(s,10))+T(400,395,546,272,b,heavy)+R(288,558,224,51,b)+A(400,593,'MÉXICO',24);break
   case 14:
    art+=rep(17,i=>L(48,80+i*21,752,80+i*21,x))+rep(33,i=>L(64+i*21,66,64+i*21,433,x))+rep(4,i=>pix(66+168*i,143,21,[['1111111','1111111','0001100','0001100','0001100','0001100','0001100','0001100','0001100'],['1100011','1100011','1100011','1111111','0111110','0000110','0000110','1111110','1111100'],['1111110','1100011','1100011','1111110','1100000','1100000','1100000','1100000','1100000'],['1111111','1100000','1100000','1111110','1100000','1100000','1111111','0000000','0000000']][i],f))+L(44,455,756,455,s,6)+T(223,578,344,115,f,mono)+A(644,566,'SYSTEM  /  67');break
   case 15:
    art+=D(400,226,174,s)+clip('run',D(400,226,175,b),rep(3,i=>G(385,263,rect(-270,12+i*32,553,15,b),-46)))+T(400,508,404,101)+txt(400,588,'1 9 6 4',64,x);break
   case 16:
    art+=D(469,325,143,x)+R(0,324,800,320,s)+rep(10,i=>p('M469 324L'+(i*165-438)+' 640h75Z',f))+rep(2,i=>G(180+i*470,548,L(0,0,0,-284,y,8)+rep(7,j=>G(0,-97-j*28,el(0,-34,15,44,y,f,2),j%2?48:-48)),i?14:-22))+T(400,145,652,132,f,book,edge(f,5));break
   case 17:
    art+=A(399,62,'A  JOURNAL  OF  TYPOGRAPHY     /     VOL. III')+L(40,93,760,93,f,5)+txt(400,204,'Aa  Bb  Cc  Dd  Ee  Ff  Gg',70,s,serif,400)+T(396,423,693,209,f,serif,'letter-spacing="-12"')+L(40,480,760,480,f,5)+txt(400,573,'Ligatures    •    Numbers    •    Signs',38,f,serif,400,italic);break
   case 18:
    art+=night(110,y)+rep(18,i=>G(403,233,p('M0 0L-90 -530L8 -530Z',C[i%3]),20*i,1,.22))+clip('globe',D(400,226,187,f),rep(16,j=>rep(16,i=>R(212+i*24,34+j*24,22,22,C[Math.floor(rand()*4)],2))))+D(400,226,188,none,f,3)+star(252,112,104)+star(512,318,74)+star(587,175,43)+T(400,552,636,158,b,sans,edge(x,8))+T(400,552,636,158,b,sans,edge(f,2))+A(400,606,'ONE  NIGHT  ONLY    22:00');break
   case 19:
    art+=rep(3,i=>R(342+i*39,0,39,640,C[i]))+R(120,96,560,344,f,36)+R(132,110,536,225,b,26)+rep(3,i=>R(342+i*39,108,39,229,C[i]))+D(277,227,127,f)+D(277,227,106,none,b,5)+D(277,227,64,none,y,7)+D(242,192,21,b)+D(527,260,36,s)+R(502,138,133,58,f,8)+R(177,381,446,14,b,7)+R(196,474,408,114,b)+T(400,561,360,97,f,heavy);break
   case 20:
    art+=rep(8,i=>L(0,i*80,800,i*80,x)+L(i*80,0,i*80,640,x))+G(316,296,jump(f),0,1.55)+R(593,0,207,640,y)+G(692,166,p('M-69 -15H5V-57L69 0L5 57V15H-69Z',s))+txt(691,531,'04',121,f,sans,500)+R(0,566,594,74,b)+T(296,616,324,49);break
   case 21:
    art+=night(95,x)+G(387,321,el(0,0,393,106,none,s,7)+D(247,-82,18,f),-26)+T(400,389,674,187,f,sans,edge(f,7)+' '+italic)+A(399,580,'ORBITAL RESEARCH    75—01',18,y);break
   case 22:
    art+=txt(260,292,'I',305,f,serif)+p('M510 296C479 259 356 205 376 114Q406 18 510 105Q619 14 642 120Q665 197 510 296',s)+T(403,548,500,300,f,serif,edge(f,5));break
   case 23:
    art+=G(395,360,R(-385,-159,770,310,x)+p('M-371 0Q-106 -202 -5 -104Q71 -188 373 -17Q68 245 -371 0',f)+p('M-308 -5Q28 -57 291 -12Q-53 73 -308 -5',b)+rep(11,i=>R(-212+i*38,-25,32,31,x,6)),13)
    art+=G(400,124,p('M-382 -90L-83 -78L23 -98L375 -74L360 104L226 87L64 102L-219 75L-378 103Z',x)+R(-371,-80,737,162,s)+(mode==='plain'?'':Array.from(heading).map((c,i,arr)=>G((i+.5-arr.length/2)*682/arr.length,0,R(-345/arr.length,-77,685/arr.length,150,i%2?f:x)+txt(0,51,c,144,i%2?x:f,i%3?sans:serif,900,`textLength="${484/arr.length}" lengthAdjust="spacingAndGlyphs"`),i%2?-7:5)).join('')),-4)+G(345,567,R(-289,-32,578,64,f)+A(0,10,'45 RPM   OUT NOW!',32,x),5);break
   case 24:
    art+=T(292,184,464,159,f,book,'letter-spacing="-6"')+txt(683,152,'四月',43,x,book)+L(48,225,752,225,f,2)+rep(4,i=>p('M0 540V'+(343+i*51)+rep(15,j=>'L'+j*59+' '+round(332+i*51+35*cos(j*.77+i*2)+rand()*21))+'V540Z',[y,s,b,f][i]))+txt(225,595,'산길을 걷는 사람들',28,f,book,400)+txt(581,595,'숲에서 온 편지',28,f,book,400);break
   case 25:
    art+=D(525,188,168,x,f,6)+G(420,342,R(-259,-92,518,220,s,0,f,6)+rep(6,j=>rep(11,i=>G(-238+i*46,-78+j*35,p('M0 4q6 -12 15 0t15 0',none,f,5),j*35))),-12)+p('M66 512L227 104L409 518Z',y,f,6)+G(410,419,R(-314,-73,628,157,b,0,f,7)+T(0,52,542,128,f,heavy),7)+rep(8,i=>D(73+i*41,590,11,f));break
   case 26:
    art+=G(402,256,R(-214,-203,428,406,x,0,y,12),19)+G(324,313,R(-450,-82,963,123,s),-23)+G(436,228,jump(f),19,1.5)+G(371,494,T(0,44,562,177,y,heavy,edge(f,4)),9)+A(694,36,'L.A.  /  1984')+A(117,600,'SUMMER  84');break
   case 27:
    art+=G(392,273,R(-307,-188,614,371,s)+p('M-274 0Q0 -269 274 0Q0 214 -274 0',f)+D(-10,-10,109,b)+D(-10,-10,67,y)+D(23,-50,17,x)+rep(19,i=>L(-309,-186+i*20,308,-186+i*20,b,3)),12)+G(560,56,arrow(x),0,22)+T(397,524,733,187,f,heavy)+rep(4,i=>L(i*200,0,i*200,640,f)+A(i*200+100,598,'0'+i+' / 86'));break
   case 28:
    art+=night(155,f)+blur('glow',28,el(407,387,318,68,y))+rep(17,i=>L(409,373,-470+i*113,650,i%3?y:s,5))+G(395,262,rep(15,i=>T(-29+2*i,105-3*i,668,226,i===14?f:y,heavy,italic+' '+edge(b,3)))+T(0,59,668,226,grad('fire',[f,x,s]),heavy,italic+' '+edge(f,4)),-11)+star(641,137,73)+A(400,579,'S U M M E R   1 9 8 5',24);break
   case 29:
    art+=rep(12,i=>G(394,408,el(0,-142,58,187,grad('leaf'+i,[y,b])),i*28,.55+rand()*.9,.53))+rep(7,i=>G(385+cos(i*2.094)*i*39,279+sin(i*2.094)*i*30,rep(18,j=>G(0,0,el(0,43-j*1.8,41-j*1.8,69-j*3,grad('rose'+i+'a'+j,[i%3?x:f,s,b])),j*98))+D(0,0,7,f),i*37,1.1-i*.049))+rep(9,i=>R(738,35+i*14,28,14,C[i%4]))+T(151,594,205,28,f,serif,'letter-spacing="8"',400);break
   case 30:
    art+=R(62,99,676,54,s)+T(398,439,677,334,f,heavy,edge(f,6))+R(62,481,676,54,s)+A(402,587,'LIVE AT THE PARK   /   8PM',18);break
   case 31:
    art+=rep(62,i=>L(0,i*11,800,i*11,y,2))+R(102,77,618,512,f)+R(88,63,618,512,s,0,f,6)+rep(7,i=>L(94,76+i*8,699,76+i*8,f,3))+R(234,68,310,66,s)+T(390,117,245,55,f,mono)+L(88,136,704,136,f,6)+pix(209,217,22,['111110000000','100011111111','100000000001','100000000001','100000000001','100000000001','100000000001','111111111111'],f)+G(415,309,arrow(f),0,16)+A(341,461,'DOCUMENTS',23);break
   case 32:
    art+=rep(3,i=>G(400,239,p('M-16 -26C-118 31 -179 -143 -11 -204C-51 -103 21 -195 123 -130C5 -146 96 -72 -16 -26Z',C[i]),i*120))+T(400,530,349,99)+A(400,590,'SEOUL   ·   1988');break
   case 33:
    art+=G(398,325,rays(0,0,391,139,5,s)+rays(13,6,339,107,5,b),-22)+G(398,275,R(-348,-96,621,108,x)+T(0,90,757,253,f,heavy),-10)+rep(290,i=>R(rand()*800,rand()*640,rand()*55,rand()*5,[b,b,y,f][i%4]))+A(132,582,'no. 01   //   92',20);break
   case 34:
    art+=night(69,f)+rep(8,j=>rep(20,i=>G(400,399,p(`M${(i-10)*(34+j*11)} ${j*j*4}h${34+j*11}l${(i-9)*11} ${(2*j+1)*4}h-${45+j*11}Z`,(i+j)%2?x:s))))+D(400,310,155,grad('orb',[f,y,b,x,s],'rad'))+rep(3,i=>G(400,310,el(0,0,271,49,none,i%2?s:y,5),i*30-30))+T(400,115,703,129,s,heavy,italic)+R(0,570,800,70,b)+A(400,613,'WAREHOUSE  3   •   12.09   23:00',23);break
   case 35:
    art+=txt(332,183,'MAKE',204,s,heavy,900,'textLength="606" lengthAdjust="spacingAndGlyphs"')+T(334,426,607,292,f,heavy)+txt(332,588,'MOVE',186,f,serif,900,'textLength="605" lengthAdjust="spacingAndGlyphs"')+G(726,319,R(-291,-60,582,120,s)+txt(0,30,'THEATER • 95',82,x,heavy,900,'textLength="564" lengthAdjust="spacingAndGlyphs"'),90);break
   case 36:
    art+=G(415,387,R(-626,-134,1220,379,s)+rep(4,i=>R(-626,-133+i*123,1233,6,f))+txt(-215,177,'3',140,f,sans,700,italic),-24)+G(417,304,p('M-318 -82Q-254 -173 -209 -124L-122 -70L70 -160Q93 -45 268 0Q361 26 318 87H-312Z',f,y,9)+R(-328,52,664,53,x,20,y,7)+rep(4,i=>L(-72+i*48,-58,-146+i*48,29,y,25))+D(245,19,16,s),19)+T(191,88,325,86,f,heavy,italic);break
   case 37:
    art+=D(564,417,290,x)+rep(16,i=>G(586,438,chain('M-34 12L-201 12L-266 -53H-381',i%3?y:s,9)+D(-381,-53,12,y),i*22.5))+D(586,438,96,b)+D(586,438,60,y)+R(28,256,213,350,s)+rep(5,i=>A(132,303+i*64,['01   FUTURE','02   MEDIA ','03   ROBOTS','04   STUDIO','05   CABLE '][i],19,f))
    if(mode!=='plain')art+=Array.from(heading).map((c,i,arr)=>G(28+(i+.5)*744/arr.length,129,R(-373/arr.length,-104,746/arr.length,208,i%2?f:y)+txt(0,75,c,202,i%2?y:f,serif,900,`textLength="${656/arr.length}" lengthAdjust="spacingAndGlyphs"`))).join('')
    break
   case 38:
    art+=txt(216,389,'a',556,s,sans,800)+p('M245 165L417 132L299 233Z',s)+p('M204 475L328 263L381 463Z',b)+R(435,42,317,345,y)+txt(596,309,'R',300,f,serif,900,italic)+p('M657 293L752 220L752 308Z',x)+T(396,571,661,175,f,sans,italic)+A(610,419,'01 / TEST PROOF',16);break
   case 39:
    defs+='<pattern id="tile" width="117" height="97" patternUnits="userSpaceOnUse">'+star(71,58,5)+D(10,13,1.6,f)+D(20,83,1,y)+'</pattern>'
    art+=page('url(#tile)')+T(404,303,528,113,y,serif,italic)+T(400,297,528,113,f,serif,italic)+rep(3,i=>G([143,610,380][i],[398,116,443][i],D(0,0,55,grad('world'+i,[f,C[i],b],'rad'))+G(0,0,el(0,0,91,17,none,C[i],4),-19)+txt(0,98,['Gallery','Links','Info'][i],32,C[i],serif,700,'text-decoration="underline"')))+R(274,568,252,54,K)+A(400,605,'0 0 1 4 8 9',25,x);break
   case 40:
    art+=D(445,359,179,x)+rep(3,i=>G(0,330+i*80,p('M-20 0Q171 -102 392 0T826 -8V330H-20Z',[y,s,f][i])+rep(20,j=>G(j*41,19-51*sin(j*PI/10),R(-10,0,20,13,b,2),-21*cos(j*PI/10)))))+T(400,141,594,118,f,book)+A(400,607,'COASTAL FILM FESTIVAL    09. 1996',21,b);break
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1280" viewBox="0 0 800 640" role="img" aria-label="${safe(a.name+' · '+heading)}"><defs>${defs}</defs><g style="${mode==='mono'?'filter:grayscale(1)':''}">${art}</g></svg>`
 }
 function frame(a,mode='art',heading=a.subject){
  return `<img loading="lazy" class="retroPlate" alt="${a.name} · ${a.subject}" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg(a,mode,heading))}">`
 }
 return {frame,svg}
})()
