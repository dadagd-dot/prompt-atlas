'use strict'
const japaneseArt=(()=>{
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
  const M='Hiragino Mincho ProN,Yu Mincho,Noto Serif CJK JP,AppleMyungjo,serif',H='Hiragino Sans,Yu Gothic,Noto Sans CJK JP,Apple SD Gothic Neo,sans-serif'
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
  const bowl=(u,v,r,c)=>G(u,v,P('M-204 -67Q-199 53 -80 89L-68 103H69L86 88Q189 52 208 -66Z',c)+el(2,-66,206,27,b,c,9),0,r)
  const boat=(u,v,r,c)=>G(u,v,P('M-96 0Q-5 16 94 -8L56 23H-69Z',c)+P('M-41 -3L-18 -35H25L51 -4Z',y)+L(0,2,2,-99,c,4),0,r)
  const flank=(u,v,c)=>G(u,v,R(-30,-28,60,66,c)+P('M-42 -28L-17 -48H19L42 -28Z',x)+R(-12,4,24,34,f))
  const waves=(c)=>rep(22,i=>G(rand()*670-70,360+i*13,P('M0 0q55 -16 113 0t113 0',none,c,2)))
  const rbox=(u,v,w,h,c)=>G(u,v,R(-w/2,-h/2,w,h,c)+R(6-w/2,6-h/2,w-12,h-12,none,0,b,2))
  const fan=(u,v,r,c)=>G(u,v,P('M0 0L-105 -102Q0 -202 105 -102Z',c)+rep(9,i=>G(0,0,L(0,0,0,-148,b,2),-44+i*11)),0,r)
  const grid=(w,h,k,fn)=>rep(w*h,i=>G((i%w)*k,Math.floor(i/w)*k,fn(i)))
  switch(n){
   case 1:
    art+=P('M820 4Q645 158 330 142L475 118L569 62L512 122Q688 74 786 -46',f)+flower(449,129,37,s,y,5)+flower(613,95,29,y,s,5)+rep(16,i=>G(367+rand()*335,156+rand()*384,el(0,0,8,15,s),rand()*162))+rep(5,i=>el(424,486,36+i*76,7+i*21,none,x,2))+V(143,106,69,f,M,308);break
   case 2:
    art+=rep(5,i=>G(378+i*9,333-i*8,R(-251,-233,502,466,[f,s,x,y,b][i]),(4-i)*-6))+rep(66,i=>G(195+rand()*424,96+rand()*397,R(0,0,rand()*16,rand()*8,y),rand()*51))+V(413,197,92);break
   case 3:
    art+=rep(5,i=>G(300,480,el(0,0,310+i*10,68+i*17,none,s,1.8),-16))+col(669,64,'山をこえて',37)+col(536,192,'ひとすじの風',36,x)+col(396,128,'花のかげ',38)+V(198,219,65)+seal(141,507,'詩');break
   case 4:
    art+=rep(8,i=>mountain(81+i*98,265+rand()*66,1.1+rand()*.8,s))+P('M0 256Q633 215 291 352T800 361V620Q-31 588 180 447T0 323',x)+boat(629,468,.66,f)+boat(293,399,.48,f)+boat(131,277,.32,f)+rep(7,i=>R(i*131-40,266+(i%3)*54,155,26,y,13))+R(0,0,37,640,f)+R(763,0,37,640,f)+R(86,52,75,209,b)+V(124,72,43,f,M,170);break
   case 5:
    art+=D(311,165,111,y)+R(0,0,800,640,grad('shade',[b,s,b]),0,none,1).replace('<rect','<rect opacity=".51"')+G(489,332,P('M-148 -175Q-78 -294 95 -196Q199 -140 121 78Q16 280 -113 117Q-188 -37 -148 -175',grad('silk',[f,x,b],'diag'))+P('M-112 -36Q-77 -69 -24 -27L-70 -41ZM12 -30Q52 -79 105 -62L54 -54ZM-29 -19L-40 48L-2 37ZM-54 86Q-4 55 32 78Q7 102 -54 86',b),12)+V(130,208,68);break
   case 6:
    art+=rep(54,i=>L(0,12*i,800,12*i,s,2))+[[169,449,1],[554,248,.87],[698,371,.49]].map(([u,v,m])=>G(u,v,el(0,0,176,89,b)+rep(5,i=>el(0,0,165-i*14,83-i*11,none,s,3))+P('M-90 8L-45 -61L13 -71L73 7L13 38L-71 27',y)+P('M-90 8L-45 -61L-51 11L13 38L-71 27',f)+el(79,24,26,16,x),0,m)).join('')+V(109,74,34);break
   case 7:
    art+=blur('mist',16,mountain(211,293,2.1,s)+mountain(417,309,1.27,x)+mountain(409,509,1.07,s))+rep(77,i=>G(442+rand()*301,414+rand()*112,el(0,0,rand()*78,rand()*18,C[i%4]),rand()*165,1,.39))+flank(555,377,f)+P('M67 559L726 530L499 564Z',f)+V(682,62,78);break
   case 8:
    art+=blur('base',17,el(423,479,259,26,s))+P('M163 251Q244 221 372 241C483 254 591 195 681 241L662 367Q655 422 519 449L510 480L328 476L317 449Q208 430 189 384Z',grad('clay',[y,f,f,x],'diag'))+P('M169 252Q281 223 392 246Q560 209 677 241Q485 302 169 252',f,x,4)+rep(310,i=>D(237+rand()*392,292+rand()*96,rand()*1.8,y))+V(91,67,51,f,M,285);break
   case 9:
    art+=rep(90,i=>L(i*13-283,0,i*13,673,i%3?s:x,i%3?1.3:4))+P('M800 -85L277 640H800Z',y)+P('M800 -30L313 640H800Z',b)+rep(36,i=>L(820,i*22-35,351+i*15,665,s,1))+V(676,382,109,f,M,228);break
   case 10:
    art+=rep(6,i=>R(i*134,0,134,642,i%2?b:y,0,s,1))+[21,145,217,331,580,677,748].map((u,i)=>G(u,646,rep(5,j=>G(0,0,P('M0 0Q-25 -191 0 -354Q20 -230 0 0',s),j*9-19,.6+rand()*.48))+L(0,0,6,-354,s,6)+flower(5,-366,68,x,b,3)+leaf(6,-366,0,74,x),i%2?7:-4,.81+rand()*.44)).join('')+V(468,58,55);break
   case 11:
    art+=frame(s)+D(483,208,127,x)+rep(610,i=>G(483,208,D(rand()*128,0,rand()*2.8,b),rand()*360))+rep(17,i=>G(420+rand()*243,593,P('M0 0Q-45 -250 -215 -310',none,x,2)+leaf(-178,-284,-56,119,s),rand()*55,rand()*.65+.56))+V(155,134,57);break
   case 12:
    defs+='<pattern id="shibori" width="43" height="42" patternUnits="userSpaceOnUse">'+G(21,21,P('M-16 1L2 -15L16 2L-1 17Z',x,f,4)+D(1,1,6,b),6)+'</pattern>'
    art+=page('url(#shibori)')+rbox(400,320,158,370,f)+V(400,199,67,b);break
   case 13:
    art+=D(509,266,78,y)+mountain(539,393,.71,f)+R(0,389,800,255,s)+waves(x)+P('M-22 0H253Q147 163 367 478L-32 618Z',y,f,6)+rep(8,i=>L(-22,60+i*69,186+i*i*3,14+i*60,x,5))+L(306,0,383,601,f,16)+rbox(692,155,93,228,f)+V(691,77,58,b);break
   case 14:
    art+=page(grad('rain',[f,s,b,s]))+G(391,408,R(-490,-16,980,36,f)+rep(17,i=>R(-471+i*62,-76,6,69,f))+L(-481,-66,489,-66,f,7)+rep(3,i=>G(i*201-191,-14,R(-10,-75,20,75,f)+P('M-65 -76Q0 -154 65 -76Z',i===1?x:y,f,2))),-13)+rep(224,i=>G(rand()*1040-120,rand()*781,L(0,0,90,-251,f,1),0,1,.48))+R(622,42,102,202,x)+V(673,63,68,y);break
   case 15:
    art+=P('M-30 628Q344 449 488 111M222 472L637 335',none,f,12)+leaf(396,291,-30,155,s)+leaf(444,188,65,143,s)+flower(487,147,92,x,y,6)+G(492,339,el(0,-35,100,55,s)+D(-76,-79,45,s)+D(-90,-89,12,f)+P('M78 -48L203 -34L78 -13M-115 -82L-160 -92L-110 -62',f),14)+V(137,117,52);break
   case 16:
    art+=D(465,318,246,s)+D(465,318,208,none,f,5)+clip('bowl',D(465,318,246,s),P('M425 52L483 161L449 226L466 317L362 380L326 453L210 465M466 317L533 359L564 349L656 452L736 466',none,x,10))+V(106,178,57);break
   case 17:
    art+=R(0,301,800,340,s)+waves(b)+rep(2,i=>G(i*412,324,R(0,0,342,131,b)+rep(3,j=>flank(64+107*j,-28,y)),i?17:-17))+boat(199,429,.91,f)+boat(498,559,1.16,f)+boat(719,479,.7,f)+V(90,27,43)+D(654,126,67,x);break
   case 18:
    art+=R(0,0,800,353,s)+rep(8,i=>D(434-i*62,198-i*17,38+i*6,y))+P('M0 640L706 411H762L267 640Z',f)+R(33,296,400,121,f)+R(404,168,51,171,f)+R(468,304,226,110,f)+rep(5,i=>D(146+i*124,417,66-i*8,x,f,7)+D(146+i*124,417,11,b))+V(702,42,62);break
   case 19:
    art+=P('M107 -25H800V640H403Z',x)+P('M95 -31L438 665',none,y,32)+rep(8,i=>flower(338+i%3*219+Math.floor(i/3)*67,32+Math.floor(i/3)*230,104,i%2?s:b,y,5))+V(111,325,81)+t(136,560,'春のきもの',22);break
   case 20:
    art+=frame(f)+rep(2,i=>G(400,320,P('M-313 285C-60 214 -345 37 -193 -239Q-145 -304 -89 -244',none,s,11)+rep(4,j=>G(-229+27*cos(j*2),218-j*147,leaf(0,-23,55,106,s)+flower(0,0,66,x,y,6),j*47)),180*i))+V(400,169,85);break
   case 21:
    art+=page(grad('night',[b,s,y]))+G(511,380,R(-205,-141,410,321,b)+rep(5,i=>R(-244+i*118,-188,26,376,x))+P('M-369 -140Q-230 -154 -73 -277H99Q219 -189 359 -139Z',f,b,12)+R(-315,-133,649,24,x)+R(-316,29,658,13,x))+P('M0 510Q213 423 800 569V660H0Z',f)+rep(190,i=>D(rand()*800,rand()*522,rand()*5,f))+R(55,36,92,317,b)+V(101,64,58);break
   case 22:
    art+=T(400,151,424,71,f,M)+rep(3,i=>G(146+i*253,368,bowl(0,0,.53,C[i])+rep(3,j=>el(0,-20+j*9,102-j*4,13,none,b,2))+t(0,149,'0'+(i+1),23,f,mono)));break
   case 23:
    art+=rep(8,i=>D(rand()*272,rand()*580,13+rand()*35,i%2?s:y))+P('M215 508Q199 -89 563 64Q701 108 657 279L721 365L647 373Q636 488 497 482L460 640H146Z',y)+P('M193 515Q128 108 377 32Q624 -35 676 220L484 254L431 529Z',f)+P('M537 302L640 281L606 313Z',f)+P('M576 411L650 401L630 431Z',x)+V(313,149,67,y,M,321)+t(609,583,'パルファム',24);break
   case 24:
    art+=T(197,154,282,114,f,M)+t(654,125,'04 / APRIL',31,f,mono)+L(61,180,739,180,f,2)+leaf(477,420,67,353,s)+leaf(484,476,239,415,s)+flower(446,536,266,x,y,7)+flower(446,536,128,y,b,14);break
   case 25:
    art+=rep(2,i=>G(157+i*492,459,R(-16,0,36,114,f),i?-12:12))+R(75,231,650,247,s,16)+R(90,251,620,209,f,6)+rep(2,i=>G(101+i*417,258,R(0,0,181,196,y)+rep(29,j=>L(4+j*6,0,4+j*6,196,s,3))))+R(302,271,195,73,x)+rep(22,i=>L(311+i*8,282,311+i*8,302+i%3*9,b,2))+D(349,401,32,y)+D(449,401,32,y)+T(400,151,392,88,f,H);break
   case 26:
    art+=L(449,0,449,83,f,3)+el(449,322,208,249,grad('light',[f,y,x,s],'rad'))+rep(30,i=>{let v=PI*(i+1)/31;return el(449,322-249*cos(v),208*sin(v),9*sin(v),none,s,1.4)})+V(111,179,69);break
   case 27:
    art+=D(400,235,169,s)+clip('run',D(400,235,171,b),rep(2,i=>G(421,192,P('M-205 90Q-9 -229 206 57',none,b,26),-23-i*19)))+T(400,527,290,95)+t(400,586,'T O K Y O    1 9 6 4',27,x);break
   case 28:
    art+=page(x)+rep(2,i=>G(400,320,rep(9,j=>P('M-416 -350Q'+(-237+48*j)+' -126 -355 80L-309 360H-450Z',j%2?f:b)),i*180))+R(65,41,670,101,s)+D(400,307,214,x,f,12)+P('M166 312Q381 39 634 312Q396 562 166 312Z',y,f,11)+D(400,303,112,b)+D(400,303,72,f)+D(362,262,23,y)+G(391,137,T(0,0,572,107,f,M,E(y,6)),-7)+G(412,565,t(0,0,'地下舞台   19:00',44,y,H,900),5);break
   case 29:
    art+=rep(33,i=>G(396,306,el(0,0,164+i*11,124+i*10,none,i%6?f:s,i%4?5:11),23*sin(i*.19)))+T(401,365,222,118,f,H,E(f,4))+col(716,189,'小劇場展',29,y);break
   case 30:
    art+=clip('orb',D(447,301,257,s),rep(28,i=>P(`M160 ${i*30-89}Q446 ${420-i*7} 735 ${i*21}`,none,i%2?f:s,9)))+D(447,300,64,x)+T(111,555,102,82)+t(117,592,'R I N',19);break
   case 31:
    art+=G(412,305,P('M-109 0L-226 254H25L-19 -65Z',s)+D(-39,-89,77,f)+P('M-37 -5L197 -87V146Z',x)+fan(140,-41,1.42,y)+P('M-111 -8L-298 -63L-235 87Z',f))+T(679,546,125,112,f,M);break
   case 32:
    art+=rep(41,i=>P(`M${226+10*i} 45Q${500+3*i} 355 ${53+17*i} 621L${70+17*i} 621Q${505+3*i} 355 ${236+10*i} 45Z`,i===11?y:i%2?x:s))+V(109,145,69,f,H);break
   case 33:
    art+=rep(26,i=>G(402,302,G(0,216+rand()*132,i%3?flower(0,0,54,C[i%3],f,6):star(0,0,72,y)),i*360/26))+el(400,320,308,142,y,f,11)+T(400,371,452,127,s,H,E(f,19));break
   case 34:
    art+=grid(32,26,25,()=>R(0,0,25,25,none,0,'#B6C4AF',.7))+[['00100100','10000001','00111100','01111110','01111110','00111100','10000001','00100100'],['00011000','00111100','01111110','11111111','00001000','00001000','01001000','00110000'],['00000000','01100110','11111111','11111111','01111110','00111100','00011000','00000000']].map((q,i)=>G(50+i*250,150,grid(8,8,25,j=>q[j>>3][j%8]==='1'?R(0,0,25,25,[y,s,x][i]):''))).join('')+R(151,423,498,105,b)+T(400,499,447,65);break
   case 35:
    art+=rep(24,i=>G(i%5*207-15,Math.floor(i/5)*174,R(-84,-43,170,86,C[i%3],42,f,5)+rep(12,j=>R(-49+j*8,-31,3+j%3,62,f)),i*13-20))+R(222,206,356,222,y,0,f,8)+T(400,368,296,129);break
   case 36:
    art+=R(0,0,800,451,grad('sky',[s,b]))+R(0,451,800,189,x)+P('M0 488L800 457V482Z',y)+D(481,436,3.7,f)+R(478,440,6,14,f)+L(481,452,509,454,y,3)+T(690,569,110,39);break
   case 37:
    art+=R(78,97,644,322,s)+T(400,329,522,192,y)+t(396,517,'K   A   T   A   C   H   I',49,f,H,700);break
   case 38:
    art+=el(414,539,231,26,y)+rep(19,j=>G(418,486-j*11,P('M-133 18Q-146 -111 -224 -127Q-72 -220 188 -135L113 27Q20 75 -133 18Z',j%2?s:x,y,2),6*sin(j),1+.18*sin(j)))+V(101,72,60,f,H);break
   case 39:
    art+=rep(19,i=>G(50+39*i,338-156*sin(i*PI/18),rep(4,j=>(i+j)%2?R(-20,j*29,40,30,s):''),-33*cos(i*PI/18)))+T(400,575,442,82);break
   case 40:
    art+=R(31,30,414,576,none,0,f,8)+R(464,30,302,251,none,0,f,8)+R(464,304,302,302,none,0,f,8)+D(615,155,98,b,f,11)+P('M615 69V155L687 169',none,f,9)+L(643,316,542,511,f,13)+D(542,511,48,x,f,7)+clip('blast',R(36,36,400,560,f),rep(67,i=>G(231,322,P('M0 -122L-12 -412H9Z',f),i*360/67)))+V(234,191,61,f,H,255);break
  }
  return `<svg lang="ja" xmlns="http://www.w3.org/2000/svg" width="1600" height="1280" viewBox="0 0 800 640" role="img" aria-label="${safe(a.name+' · '+heading)}"><defs>${defs}</defs><g style="${mode==='mono'?'filter:grayscale(1)':''}">${art}</g></svg>`
 }
 function frame(a,mode='art',heading=a.subject){
  return `<img loading="lazy" class="japanesePlate" alt="${a.name} · ${a.subject}" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg(a,mode,heading))}">`
 }
 return {frame,svg}
})()
