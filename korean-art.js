'use strict'
const koreanArt=(()=>{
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
  const M='AppleMyungjo,Batang,Noto Serif CJK KR,serif',H='Apple SD Gothic Neo,Malgun Gothic,Noto Sans CJK KR,sans-serif'
  const R=rect,D=dot,L=line,G=group,P=p,C=[s,x,y,f],E=(c,d)=>`stroke="${c}" stroke-width="${d}" paint-order="stroke"`
  const T=(u,v,w,h,c=f,font=H,atts='',weight=800)=>title(u,v,Math.min(w,h*Array.from(heading).length*1.18),h,c,font,atts,weight)
  const t=(u,v,z,h=22,c=f,font=H,wt=500)=>txt(u,v,z,h,c,font,wt)
  const col=(u,v,z,h,c=f,font=M,limit=390)=>{const row=Math.min(h*1.12,limit/Array.from(z).length);return Array.from(z).map((q,i)=>t(u,v+row*(i+.85),q,row*.86,c,font,600)).join('')}
  const V=(u,v,h,c=f,font=M,limit=390)=>mode==='plain'?'':col(u,v,heading,h,c,font,limit)
  const seal=(u,v,z,c=y)=>R(u-18,v-18,36,36,c,3)+t(u,v+9,z,23,W,M)
  const ring=(u,v,k,rad,c,r)=>rep(k,j=>G(u,v,D(0,rad,r,c),j*360/k))
  const flower=(u,v,r,c,cc,k=8)=>G(u,v,rep(k,j=>G(0,0,el(0,-.56,.24,.47,c),360*j/k))+D(0,0,.29,cc),0,r)
  const leaf=(u,v,ang,len,c)=>G(u,v,P('M0 0Q-38 -50 0 -100Q38 -50 0 0',c),ang,len/100)
  const mountain=(u,v,r,c)=>G(u,v,P('M-152 0Q-78 -17 -31 -98Q-7 -145 27 -101Q95 -10 151 0Z',c),0,r)
  const jar=(u,v,m,h)=>G(u,v,P('M-58 -186L-55 -164C-240 -117 -207 100 -79 157L-72 179H72L79 157C222 77 220 -120 56 -164L60 -186Z',h)+el(1,-186,59,6,none,'#74654B',1.5),0,m)
  const bird=(u,v,m,ang)=>G(u,v,P('M-96 31L-5 4Q52 -28 75 -23L122 -27L75 -16Q33 16 -12 19L-86 37',y,f,2)+P('M14 8Q-17 -60 -85 -92L-56 -16L-5 24M20 9Q26 50 -31 97L-57 91L-21 6',y,f,2)+D(64,-22,4,f)+P('M-50 -18L-85 -92L-68 -24L-55 -80L-49 -19',f),ang,m)
  const frame=(c=f)=>R(30,30,740,580,none,0,c,3)+R(39,39,722,562,none,0,c,1)
  const branch=(u,v,m,ang)=>G(u,v,P('M0 0Q-35 -214 85 -358M13 -223L-74 -294M2 -152L84 -229',none,f,6)+leaf(20,-249,39,90,y)+leaf(-22,-231,-44,91,y)+flower(69,-336,45,s,x,5)+flower(-59,-286,38,x,s,5)+flower(80,-223,46,s,b,5),ang,m)
  switch(n){
   case 1:
    art+=rep(6,i=>G(0,[0,83,166,402,485,568][i],L(0,0,800,0,y,3)+rep(42,j=>P(`M${j*21-20} 8l${i%2?36:-36} ${65+rand()*9}`,none,i%3===1?x:y,rand()*4+2))))+T(400,365,434,115,f,M);break
   case 2:
    art+=D(545,158,91,y)+rep(3,i=>G(0,295+i*130,R(0,0,800,183,C[i])+rep(5,j=>mountain(55+j*200+sin(i+j)*45,4,1+rand()*.82,C[i])+mountain(55+j*200+sin(i+j)*45,17,1,C[i+1]))))+rep(7,i=>G(75+i*114,572+sin(i)*34,R(-4,-92,8,98,f)+rep(3,j=>mountain(0,-52-j*32,.31-j*.04,f))))+R(58,45,103,332,b)+V(110,61,71,f,M,301);break
   case 3:
    art+=rep(3,i=>G(400+(i-1)*213,426,R(-13,-364,26,364,x)+rep(3,j=>G(0,-82-j*99,P('M-87 -79V-39L0 13L88 -39V-79',none,x,21)+rep(2,k=>G(k?86:-86,-80,D(0,0,17,x)+L(-13,5,-13,60,s,2)+D(-13,62,12,s)+P('M12 17Q53 16 21 63Q35 36 11 41Q-5 37 12 17',y)))))+D(0,-365,21,x),0,i===1?1:.79))+R(77,417,646,62,x)+rep(24,i=>D(101+i*26,447,8,s))+T(400,581,434,71,f,M);break
   case 4:
    art+=D(400,276,240,x)+D(400,276,230,s,y,5)+ring(400,276,52,210,y,8)+rep(12,i=>G(400,276,P('M0 -36Q-71 -96 0 -190Q71 -96 0 -36',b,f,3)+leaf(0,-61,0,97,x),i*30))+D(400,276,58,y,f,4)+ring(400,276,9,35,s,8)+D(400,276,13,x)+T(400,600,330,71);break
   case 5:
    art+=page(grad('jade',[s,b,x,b,s],'diag'))+ring(534,330,39,244,x,5)+D(534,330,254,none,s,3)+rep(6,i=>G(78+i*136,95+(i%4)*141,P('M-41 0H16C82 0 55 -60 24 -41Q8 -22 36 -24M41 17H-25Q-72 10 -52 40',none,x,6)))+bird(454,209,1.17,14)+bird(589,433,1.25,-28)+V(151,162,72,f,M,310);break
   case 6:
    art+=frame(s)+rep(2,i=>G(400,320,rep(8,j=>G(-303+j*87,-228+20*sin(j*2),P('M0 0Q41 -34 87 0',none,f,2)+flower(0,0,39,C[j%4],f,12)))+rep(4,j=>flower(-310,-134+j*91,31,C[j%4],s,12)),180*i))+T(400,353,455,90,f,M);break
   case 7:
    art+=D(509,252,192,none,y,2)+ring(509,252,78,181,f,2.4)+rep(43,i=>G(i*10,0,P('M-74 696Q520 523 188 319Q-11 159 305 -46',none,i%5?y:f,i%5?1.2:3),0,1,.73))+rep(9,i=>flower(396+i*42,567+34*sin(i),16,s,y,6))+R(52,84,127,340,b)+V(110,97,64,f,M,315);break
   case 8:
    art+=frame()+rep(10,i=>G(68+49*i,52,L(-21,0,-21,536,y,1)+col(0,5,['글을모아마음을담다','책장을넘기면만나는빛','한줄한줄세운글자의숲'][i%3],44,i%3?f:x,M,506)))+L(566,41,566,598,f,2)+V(664,84,93)+seal(675,536,'인');break
   case 9:
    art+=rep(3,i=>G(169+i*231,225,R(-105,-105,210,210,none,0,s,2)+L(0,-105,0,105,s)+L(-105,0,105,0,s)+[P('M-71 -66H66V68',none,f,24),P('M-65 -70V66H70',none,f,24),D(0,0,72,none,f,24)][i]))+T(400,494,569,98)+seal(702,542,'음',x);break
   case 10:
    art+=G(400,268,rep(130,i=>P(`M-455 ${i*2-119}Q-72 ${i*2-13} ${280+rand()*262} ${i*2-180}`,none,i%9?f:y,rand()*6)),-18)+T(543,569,372,78);break
   case 11:
    art+=blur('base',13,el(406,484,173,18,y))+jar(400,276,1.16,grad('jar',[s,s,x,y],'rad'))+T(400,593,219,71,f,M,'letter-spacing="12"',400);break
   case 12:
    art+=rep(2,i=>G(425+i*267,670,rep(5,j=>G(0,-j*147,R(-8,-143,16,141,x,7)+L(-13,0,13,0,y,5)+rep(4,k=>leaf(0,-3,k*34-55+(j%2)*32,78+rand()*94,C[(k+j)%4])))),i?-12:9))+V(160,152,97,f,M,236)+seal(153,425,'차',y);break
   case 13:
    art+=P('M184 381L283 207L342 241L411 87L457 103L481 49L564 76L607 143L659 99L798 312V464Z',x)+rep(85,i=>{let u=300+rand()*500;return L(u,121+Math.abs(u-527)*.68+rand()*97,u-100,411,f,rand()*8)})+P('M0 415Q386 321 800 419V640H0',b)+R(0,588,800,52,x)+rep(14,i=>mountain(i*72,565+rand()*96,rand()+.38,i%2?s:x))+V(104,69,70,f,M,269)+seal(103,382,'산');break
   case 14:
    art+=rep(12,i=>G(404,305,G(0,-202,el(0,-28,43,33,i%3?x:s,f,3)+D(0,0,21,y,f,3)+D(0,-10,16,f)+L(-31,-15,-43,24,f,8)+L(34,-16,48,19,f,8)),i*25-136))+rep(2,i=>G(400,294,P('M0 8L-56 53L-112 117M-51 47L-63 130M-53 17L9 -35L73 6',none,f,20)+el(-27,6,38,56,i?x:s,f,3)+D(-19,-61,29,y,f,3)+D(-21,-77,23,f),i?174:-6))+T(400,597,221,87,f,M);break
   case 15:
    art+=page(f)+rep(6,i=>G(34+i%3*250,35+Math.floor(i/3)*292,R(0,0,232,273,b)+(i===1?V(118,45,76,f,M,182):i===5?jar(115,154,.58,grad('bowl',[W,b,x],'rad')):rep(4,j=>G(20,220-j*47,R(0,0,187,41,C[(j+i)%3])+R(13,4,159,31,b)+L(28,14,164,14,y)+L(17,25,152,25,y),i%2?1:-2)))));break
   case 16:
    defs+='<pattern id="bloom" width="102" height="94" patternUnits="userSpaceOnUse">'+R(0,0,102,94,f)+leaf(32,57,-37,68,s)+flower(64,58,31,x,y,6)+'</pattern>'
    art+=T(400,320+Math.min(158,265/heading.length),694,Math.min(464,810/Math.max(1,heading.length)),'url(#bloom)',H,E(f,6))+seal(689,542,'꽃',x);break
   case 17:
    art+=rep(2,i=>G(400,320,rep(7,j=>R(-400,-320+j*18,800,18,[f,s,y,x,s,b,f][j]))+rep(7,j=>el(-404,0,222-j*15,298-j*25,[f,y,s,x,b,y,s][j]))+flower(-317,0,112,y,x,7)+flower(-317,0,75,b,s,7),180*i))+T(400,352,321,71,y);break
   case 18:
    art+=D(129,232,88,s,f,10)+D(483,242,84,s,f,10)+el(300,465,293,259,s,f,9)+rep(7,i=>G(300,451,P('M-30 -243L0 -182L30 -243Z',f),(i-3)*19))+rep(2,i=>G(174+i*239,408,D(0,0,83,b,f,9)+D(19,-24,38,f)+D(31,-39,10,b)))+P('M269 514Q302 493 339 514Q300 600 269 514',x)+P('M303 550Q262 633 186 560M303 550Q356 633 429 560',none,f,8)+G(654,192,el(0,0,58,33,y)+D(-42,-24,26,f)+D(-51,-28,5,b)+P('M-61 -23L-98 -16L-61 -12M38 8L117 -49L113 -24Z',f),-21)+G(242,110,T(0,0,356,95),-6);break
   case 19:
    art+=rep(2,i=>G(400,320,rep(3,j=>G(-243,-188+j*186,leaf(-20,38,-60,122,s)+leaf(8,49,57,118,s)+flower(0,0,92,y,f,10)+flower(0,0,58,f,x,12)+ring(0,0,16,34,b,2.7)+D(0,0,21,x),14*j)),180*i))+frame(x)+V(400,192,107);break
   case 20:
    art+=rep(5,i=>G([0,128,247,484,635][i],0,rep(6,j=>R(0,[-22,194,272,437,566,635][j]+i%2*36,[128,119,237,151,165][i],[216,78,165,129,69,86][j],[s,x,b,y,b][(j+i*3)%5],0,f,2))))+R(247,0,237,566,b,0,f,4)+V(365,114,68,f,H,352);break
   case 21:
    art+=frame()+T(400,182,413,129,f,M)+L(61,216,739,216,f,4)+t(400,254,'제 일 호　　  오늘의 마을 이야기　　 한 장',22,f,M)+L(61,277,739,277,f,2)+rep(12,i=>G(95+i*56,294,col(0,0,['오늘 아침에 열린','장터에는 사람이','모여 이야기를','나누었습니다','골목 끝 빵집에','따뜻한 빵이 갓','나와 아이들이','모여들었습니다','다음 장날에는','마을 사람들이','한자리에 모여','노래를 부릅니다'][11-i],35,f,M,280)+L(28,0,28,280,x)));break
   case 22:
    art+=frame()+T(327,228,417,189,f,M,E(f,3))+t(635,209,'제 1 호',32)+D(398,462,149,s)+rep(8,i=>L(50,455+i*19,750,455+i*19,b,5+i*2))+rep(3,i=>mountain(i*341,598,1.26,f));break
   case 23:
    art+=branch(79,673,1.23,12)+branch(254,688,.88,19)+V(612,69,80)+col(517,255,'한여름 지음',23,f,M,186);break
   case 24:
    art+=D(618,201,156,s)+L(0,254,800,169,f,3)+L(518,201,399,332,f,8)+rep(9,i=>R(i*103,317+rand()*77,97,277,i%2?y:x))+R(0,570,800,70,f)+G(360,472,R(-221,-145,442,252,f,31)+R(-212,-131,424,214,s,28)+rep(5,j=>R(-196+j*81,-103,67,83,b,7))+D(0,40,34,y,f,9)+L(-204,0,203,0,b,6),-4)+G(287,140,T(0,0,474,95),-8);break
   case 25:
    art+=D(400,253,183,s)+rep(2,i=>G(400,253,P('M-116 -16V-99H35V34',none,b,34)+D(-91,43,24,x),180*i))+T(400,564,341,87);break
   case 26:
    art+=T(400,156,577,124,f,H,E(f,2))+R(53,231,694,304,f,38)+R(71,251,658,266,s,22)+rep(51,i=>L(104+i*11.8,295,104+i*11.8,i%5?337:364,b,3))+rep(6,i=>t(104+i*118,407,55+i*21,28,b,mono))+R(434,234,9,294,x)+rep(2,i=>D(148+i*492,469,28,y,f,8))+t(400,594,'진공관 라디오   ·   맑고 고운 소리',25);break
   case 27:
    art+=P('M308 301L45 640H-55L293 301M327 301L809 640H693L311 301',y)+D(318,270,166,s)+D(318,270,86,x)+G(408,314,T(10,44,649,156,s,H,E(s,7))+T(0,33,649,156,f,H,E(b,5)),-13)+t(414,584,'막차가 떠나고 이야기는 시작된다',23);break
   case 28:
    art+=rep(2,j=>rep(10,i=>L(0,j*583+6*i,800,j*583+6*i,y,2)))+rep(18,i=>G(66+rand()*649,110+rand()*429,el(0,0,42,28,i%2?s:x,y,5)+P('M-18 2Q-4 -16 12 -1',none,f,5),rand()*160))+G(401,361,T(0,0,615,158,f,H,E(y,22)),-9)+t(396,536,'고소한 콩 한 줌',39,f);break
   case 29:
    art+=L(70,119,730,119,y,2)+rep(3,i=>t(127+151*i,252,['ㅎ','ㅏ','ㄴ'][i],152,[f,s,x][i]))+P('M496 190H566L546 168M565 190L546 211',none,f,5)+t(666,245,'한',156,f)+L(68,331,732,331,y,3)+T(400,517,650,132);break
   case 30:
    art+=P('M359 171Q101 57 132 270T669 90',none,x,17)+G(401,275,el(0,10,118,134,s)+el(6,42,80,86,b)+leaf(-51,-36,-67,205,s)+leaf(65,-28,63,196,s)+D(16,-88,96,s)+rep(2,i=>D(-19+71*i,-101,32,b)+D(-16+71*i,-101,20,f))+P('M-15 -64L62 -64L19 -24Z',y)+P('M-39 112L-44 163H-99M42 110L89 149L121 118',none,y,27),-14)+G(399,572,T(0,0,267,108),-5);break
   case 31:
    art+=rep(127,i=>D(rand()*800,rand()*640,rand()*2.4,f))+D(400,249,133,grad('ball',[f,s,y,b],'rad'))+rep(3,i=>G(400,249,el(0,0,276,65,none,C[i],6)+D(274,0,18,f),i*49-49))+T(400,570,550,80)+t(403,612,'과학과 사람   /   93',17);break
   case 32:
    art+=P('M150 282L812 36V408L150 282',f)+P('M74 470L102 302H159L186 470Z',x)+R(99,265,61,37,f)+P('M79 265L130 217L179 265Z',x)+T(566,292,395,63,b)+R(0,456,800,184,s)+rep(56,i=>L(rand()*390,462+i*3,406+rand()*439,462+i*3,i%4?y:f,1.9))+t(584,391,'여름밤   08. 24',18);break
   case 33:
    art+=P('M32 120Q400 228 768 120Q732 178 662 193Q401 232 138 193Q92 181 32 120',f)+rep(29,i=>D(94+22*i,174+28*sin(i*PI/28),10,s))+R(124,225,552,13,y)+T(400,393,494,104,f,M)+P('M310 504H483L452 477M483 504L452 532',none,x,11);break
   case 34:
    art+=R(53,66,694,506,none,22,f,4)+rep(4,i=>D(90+619*(i%2),104+428*Math.floor(i/2),11,y)+L(85+619*(i%2),104+428*Math.floor(i/2),95+619*(i%2),104+428*Math.floor(i/2),f,2))+G(400,327,T(6,45,534,246,y,M,E(y,7))+T(0,40,534,246,f,M,E(f,5)),-7)+R(184,444,432,68,s)+t(400,491,'제주  ·  호박엿',34);break
   case 35:
    art+=P('M-13 319Q187 197 333 318T809 351',none,y,85)+P('M0 485H239L509 215H805',none,s,19)+P('M162 -20V137L541 516H839',none,x,19)+[[121,485],[225,200],[366,358],[563,215],[611,516]].map(([u,v],i)=>D(u,v,i===2?31:17,b,f,i===2?8:5)+(i===2?D(u,v,19,none,f,4):'')+t(u,v+(i===2?71:-36),['들역','솔숲','마루','달빛','나루'][i],26)).join('')+T(576,111,329,71)+t(146,598,'가상 노선도',20);break
   case 36:
    art+=rep(8,i=>{let h=390-69*Math.floor(Math.abs(i-3.5));return R(145+66*i,287-h/2,44,h,grad('tone'+i,[y,C[Math.min(i,7-i)],b]))})+T(400,582,487,72);break
   case 37:
    art+=clip('window',P('M121 449V283A279 247 0 0 1 679 283V449Z',b),R(55,0,720,510,y)+D(487,171,54,b)+mountain(291,341,1.56,s)+mountain(567,337,1,x)+R(0,334,800,130,s)+rep(14,i=>L(479,334,i*88-240,457,x,9)))+T(302,565,361,71,f,M)+t(613,564,'입구 →',40);break
   case 38:
    art+=P('M217 345V190A183 107 0 0 1 583 190V345',none,f,24)+P('M117 287H683L617 559H183Z',s)+rep(6,i=>R(105,276+i*13,590,14,C[i%4]))+rep(15,i=>L(157+i*35,369,202+i*28,532,b,7))+T(401,241,268,94);break
   case 39:
    art+=rep(3,i=>G(i*237+163,271,blur('base'+i,7,el(0,118,97,14,f),)+jar(0,0,.62,grad('mini'+i,[W,C[i],f],'rad'))+t(0,185,'0'+(i+1),21)))+T(400,562,414,68,f,M);break
   case 40:
    art+=rep(2,i=>G(0,298*i,L(66,235,734,235,s,3)+T(400,223,652,115,f,i?H:M,'',i?800:500)+t(127,93,i?'02  고딕':'01  명조',24,s)));break
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1280" viewBox="0 0 800 640" role="img" aria-label="${safe(a.name+' · '+heading)}"><defs>${defs}</defs><g style="${mode==='mono'?'filter:grayscale(1)':''}">${art}</g></svg>`
 }
 function frame(a,mode='art',heading=a.subject){
  return `<img loading="lazy" class="koreanPlate" alt="${a.name} · ${a.subject}" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg(a,mode,heading))}">`
 }
 return {frame,svg}
})()
