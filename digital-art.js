'use strict'
const digitalArt=(()=>{
 function svg(a,mode='art',heading=a.subject){
  const [b,s,x,y,f]=a.colors,n=a.no,W='#fff',K='#050510',none='none'
  const safe=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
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
  const stars=(k,h,c=W)=>rep(k,()=>dot(round(800*rand()),round(h*rand()),rand()*1.7+.5,c))
  const grid=(h,c)=>rep(25,i=>line(400+(i-12)*12,h,400+(i-12)*152,660,c,1.8))+rep(12,i=>line(0,h+(640-h)*(i/12)**2,800,h+(640-h)*(i/12)**2,c,2))
  const clouds=(X,Y,m=1,c=W)=>group(X,Y,el(0,0,96,19,c)+dot(-30,-12,32,c)+dot(13,-26,44,c)+dot(55,-11,25,c),0,m)
  const eye=(X,Y,m=1)=>group(X,Y,p('M-170 0Q-18 -142 170 -5Q20 140 -170 0',W,K,5)+dot(0,0,61,b,K,5)+rep(40,i=>group(0,0,line(0,25,rand()*7,56,i%2?K:s,2),9*i))+dot(0,0,30,K)+dot(13,-19,11,W),-8,m)
  const play=(X,Y,r,c,icon)=>dot(X,Y,r,c)+group(X,Y,p('M-10 -17L18 0L-10 17Z',icon),0,r/38)
  const flower=(X,Y,r,c,v)=>group(X,Y,rep(7,j=>group(0,0,el(0,-14,7,14,c),j*360/7))+dot(0,0,7,v),0,r/28)
  const hills=(c,d)=>p('M0 365Q200 240 494 392T850 380V660H0Z',c)+p('M0 465Q410 270 810 413V650H0Z',d)
  const info=(t,c=f)=>cap(400,588,t,17,c)
  switch(n){
   case 1:{
    const chrome=grad('chrome',[W,s,W,b,f,x,b,W,s]),disc=grad('disc',[W,s,'#F8CAFF',y,s,W,'#FCFFA3',y,s],'diag')
    art=page(grad('sky',[s,b,W,b],'diag'))+fade(.46,rep(20,i=>line(0,i*42,800,i*42-240,W,1.5)))
    art+=group(450,301,dot(0,0,247,disc,W,4)+rep(13,i=>dot(0,0,204+i*3,none,W,.7))+dot(0,0,61,b,s,10)+dot(0,0,42,W))
    art+=group(401,319,el(0,0,374,103,none,x,7)+el(0,16,398,117,none,W,3)+dot(-335,-46,20,x),-22)
    art+=group(386,376,title(2,10,646,188,f,sans,'font-style="italic" stroke="#15276B" stroke-width="12"')+title(0,0,646,188,chrome,sans,'font-style="italic" stroke="white" stroke-width="4"'),-9)
    art+=star(161,302,65)+star(566,251,38)+star(681,359,60)+star(235,143,39,x)+cap(140,64,'STEREO / MD',18)+cap(630,582,'DIGITAL AUDIO +',18,x)
    break
   }
   case 2:{
    art+=rect(43,45,714,550,f,4)+rect(49,51,702,538,b)+rect(57,59,686,38,s)+cap(163,85,'ARCHIVE.EXE',15,W)+rep(3,i=>rect(646+32*i,65,26,25,b,0,f,2))
    art+=rect(58,105,684,468,grad('dream',[s,b,y]))+dot(423,298,118,y)
    art+=rect(58,366,684,207,grad('pool',[x,s]))+rep(98,i=>fade(.62,rect(62+rand()*529,369+rand()*198,rand()*149,rand()*4+1,i%2?b:y)))
    const column=rect(-32,8,64,297,grad('marble',[s,W,b,W,s],'across'))+rep(6,i=>rect(-27+i*10,18,4,271,s,2))+rect(-48,-8,96,20,y)+rect(-38,11,76,9,b)+rect(-49,298,98,17,b)+rect(-54,315,108,12,y)+[-1,1].map(k=>dot(k*36,15,13,b,s,3)+dot(k*36,15,6,s)).join('')
    art+=group(625,224,column,0,.95)+group(163,160,column,0,1.19)+fade(.14,rep(90,i=>rect(58,110+i*5,684,1,f)))+title(408,346,351,63,f,serif,'letter-spacing="7"',400)+cap(408,391,'V I R T U A L   S P A',12)
    break
   }
   case 3:{
    art=page(grad('dusk',[b,s,x,b,b]))+stars(70,280)
    art+=clip('sun',dot(400,270,157,K),rect(237,112,326,315,grad('sunset',[f,'#FF8735',x]))+rep(10,i=>rect(230,243+i*17,340,2+i,s)))
    const ridge='M0 222L74 292L150 260L263 338L357 371L405 393H0Z'
    const range=p(ridge,b,x,2)+p('M0 222L145 365L74 292L207 362L150 260L263 338L226 313L281 369',none,s,3)
    art+=range+'<g transform="translate(800 0) scale(-1 1)">'+range+'</g>'+rect(0,385,800,255,b)+grid(385,x)
    art+=p('M355 385H445L740 640H60Z',K,y,4)+p('M261 528L280 463L326 426H475L525 465L539 528L515 554H284Z',b,x,4)+p('M298 460L334 432H467L502 460Z',s,y,3)+rect(270,477,260,37,K,6)+[283,433].map(u=>rep(3,j=>rect(u,482+j*9,84,5,x))).join('')+rect(374,502,52,16,f)
    art+=title(397,97,592,80,grad('letter',[W,y,s,W]),sans,'font-style="italic" stroke="#fff" stroke-width="1.4"')+cap(400,606,'MIDNIGHT   /   LIVE',16,y)
    break
   }
   case 4:{
    art=page(grad('city',[b,s,x,b]))
    for(let j=0;j<3;j++)for(let k of [-1,1]){
     const width=344-j*81
     for(let u=0;u<width;u+=62){
      const X=k<0?u:749-u,H=rand()*190+55*(2-j)
      art+=rect(X,H,68,573-H,j===1?s:b)+fade(.54,rep(37,i=>rect(X+rand()*52,H+rand()*320,rand()*9+3,4,i%4?x:y)))
     }
    }
    art+=rect(0,468,800,172,grad('road',[s,b,K]))+rep(130,i=>fade(rand()*.55,rect(rand()*750,471+rand()*162,5+rand()*53,rand()*5,i%3?x:y)))
    art+=p('M-10 48Q340 355 804 78M-10 40Q334 317 810 22M-10 186Q408 405 815 93',none,K,5)
    art+=rect(74,87,88,276,y)+group(98,224,txt(0,0,'DATA',66,b),90)+rect(608,141,101,226,x)+group(640,250,txt(0,0,'07',87,s),90)+rect(223,254,81,41,y)+cap(264,282,'ID',22,b)
    art+=fade(.28,rep(147,i=>{const X=rand()*834,Y=rand()*598;return line(X,Y,X-9,Y+41,f)}))
    art+=dot(404,355,24,K)+p('M374 373L436 373L461 461H437L451 507H361L372 465H348Z M372 483H432L444 552H421L403 499L385 552H361Z',K)+line(375,380,428,381,y,6)
    art+=title(400,102,390,65,f,sans,'letter-spacing="5"')+cap(406,607,'ACCESS   /   RESTRICTED',17,x)
    break
   }
   case 5:{
    art=page(grad('air',[b,s,W]))+clouds(151,231,1.35)+clouds(691,167,.8)+hills(y,grad('field',[x,y]))
    art+=rep(530,i=>{const X=rand()*800,Y=438+rand()*222;return line(X,Y,X+rand()*11,Y-5-rand()*24,i%2?y:x,1.8)})
    const water=grad('water',[W,s,b,y,x],'rad')
    ;[[416,297,167],[166,372,60],[638,178,48],[612,432,38],[280,115,31],[683,315,16]].forEach(([u,v,r])=>{
     art+=fade(.72,dot(u,v,r,water,W,4))+group(u,v,p('M-72 -41Q-35 -107 40 -72Q-30 -82 -72 -41',W)+el(-55,-49,13,9,W)+p('M11 90Q85 85 91 8Q89 83 11 90',W),0,r/100)
    })
    art+=title(397,371,573,150,'#13669D',sans,'font-style="italic"')+title(394,364,573,150,W,sans,'font-style="italic"')+star(547,193,58)+star(146,411,36)+info('WATER   /   AIR   /   LIFE',W)
    break
   }
   case 6:{
    art+=stars(280,640)+rep(21,i=>star(rand()*800,rand()*640,rand()*20+8,i%2?y:W))
    art+=rect(80,70,640,491,s,0,K,6)+rect(87,76,626,46,x)+cap(222,104,'my_homepage.htm',17)+rect(94,137,612,399,b)+rect(659,82,40,33,s)+txt(679,108,'×',30,b)
    art+=title(401,250,509,72,x,serif,'font-style="italic"')+title(396,244,509,72,y,serif,'font-style="italic"')
    art+=rep(3,i=>group(152+i*188,299,p('M0 0H40L51 11H99V71H0Z',y,K,3)+p('M0 72L13 24H113L99 72Z','#FFB72B',K,3)+txt(55,114,['Gallery','Links','Guestbook'][i],23,'#97C1FF',serif)+line(0,118,110,118,'#97C1FF',2)))
    art+=rep(6,i=>rect(280+i*41,458,36,48,K,0,s)+txt(298+i*41,492,'008392'[i],28,'#9DFF72',mono))+p('M551 361L559 472L584 448L609 488L629 476L601 435L635 429Z',W,K,5)
    break
   }
   case 7:{
    art=page(grad('pink',[b,x,b],'diag'))
    const gem=grad('gem',[W,b,s,W],'rad')
    const phone=rect(-132,-241,264,482,y,46)+rect(-132,-252,264,482,s,46,b,5)+rect(-105,-219,210,193,y,23)+rect(-92,-205,184,161,b,11)+
     p('M0 -62Q-107 -130 -55 -162Q-23 -185 0 -147Q32 -194 61 -154Q99 -124 0 -62',s,W,4)+rect(-131,-12,262,30,gem,9)+
     rep(12,i=>rect(-103+i%3*71,41+Math.floor(i/3)*42,62,35,gem,14)+txt(-72+i%3*71,65+Math.floor(i/3)*42,'123456789*0#'[i],20,y))+
     rep(42,i=>dot(i%2?118:-118,-203+Math.floor(i/2)*19,8,gem,W))+rep(11,i=>dot(-90+i*18,-232,8,gem,W))
    art+=group(406,331,phone,21)+rep(19,i=>star(rand()*800,rand()*622,rand()*29+12))
    art+=group(366,378,title(2,4,619,149,y,serif,'stroke="#662064" stroke-width="17" font-style="italic"')+title(0,0,619,149,gem,serif,'stroke="white" stroke-width="3" font-style="italic"'),-14)+star(146,354,56)+star(651,211,57)
    break
   }
   case 8:
    art+=rep(48,i=>group(400+sin(i*.14)*71,327,el(0,0,365-i*4.9,224-i*3.4,none,i%6?x:y,3),i*4.25-70))
    art+=rect(18,18,764,604,none,x,2)+cap(162,58,'ACID   /   03',19,x)+cap(627,589,'23:00 — 06:00',19,x)+group(402,398,title(0,0,724,208,f,sans,'font-style="italic" paint-order="stroke" stroke="#111112" stroke-width="12"'),-12)
    break
   case 9:
    const ring=el(0,0,411,92,none,y,33)+el(0,0,411,122,none,f,3)
    art+=stars(150,640)+group(527,355,ring,-23)+dot(527,355,229,x)
    art+=group(527,355,clip('orbit',rect(-450,0,900,146,K),ring),-23)
    art+=p('M-28 550L106 397L243 479L347 443L629 623L803 509V641H0Z',s)+p('M0 613L180 480L321 582L594 528L708 587L800 476V645H0Z',b)
    art+=p('M37 461L232 246L54 427Z',y)+group(233,240,p('M0 -69Q40 -18 18 36L41 66L0 52L-41 66L-18 36Q-41 -18 0 -69',f)+dot(0,-4,11,b),42,.78)
    art+=title(320,123,527,101)+cap(255,162,'INTERSTELLAR TOURS   /   05',17)
    break
   case 10:{
    art+=rect(52,49,696,553,s,28,f,6)+rect(75,139,650,243,f,16)
    art+=title(258,117,344,49,f,mono)+cap(587,114,'FIELD UNIT',22,f)
    ;[260,540].forEach(u=>{art+=dot(u,260,102,b,s,3)+dot(u,260,68,s)+rep(6,i=>group(u,260,el(0,40,12,21,b),60*i))+dot(u,260,14,f)})
    art+=rect(96,404,331,132,f,9)+cap(262,509,'A   00:12:27',24,y)+rep(31,i=>{const h=rand()*48+5;return rect(110+i*10,469-h,6,h,y)})+rep(3,i=>rect(450+i*83,409,77,130,f,7)+rect(453+i*83,409,70,111,i===2?x:'#E6DDCB',4)+txt(489+i*83,476,['◀','▶','●'][i],28,f))
    art+=rep(4,i=>group(i%2?717:83,i<2?81:571,dot(0,0,9,b)+line(-6,0,6,0,s,2),i*60))
    break
   }
   case 11:{
    art+=dot(524,206,127,y)+clouds(147,223,1,s)+clouds(720,130,.85,s)+hills('#87B59D',x)
    for(let j=0;j<4;j++){
     const X=[-50,165,482,650][j],Y=[311,369,316,235][j]
     art+=rect(X,Y,198,324,s,13)+rect(X+21,Y+26,157,265,b)+rep(4,i=>rect(X-6,Y+59+i*60,210,16,s)+rep(10,k=>dot(X+9+19*k,Y+52+i*60,6+rand()*11,x)))
     art+=group(X+27,Y-45,p('M0 0H134L158 44H21Z',f,s,3)+rep(5,i=>line(i*27,0,i*27+21,44,b,2))+line(10,22,146,22,b,2))
    }
    art+=p('M-30 516Q421 357 842 470',none,f,38)+p('M-30 503Q421 344 842 457',none,s,23)
    art+=rep(4,i=>group(330+i*50,399-i*1.4,dot(0,-17,6,f)+rect(-5,-12,11,23,i%2?x:f,5)))
    art+=p('M0 486Q312 625 800 477V640H0Z',x)+rep(22,i=>dot(rand()*800,540+rand()*140,37+rand()*36,i%2?x:'#246956'))
    art+=title(312,112,536,81,f)+cap(232,153,'COMMUNITY POWER',18,f)
    break
   }
   case 12:{
    art+=stars(105,640)+dot(361,307,237,x)+group(381,334,el(0,0,372,96,none,y,3),-26)
    art+=p('M62 647Q98 496 264 463L275 361Q146 147 342 99Q535 67 547 228L540 265L587 320L550 334L557 353L540 365L552 380L534 392Q541 452 444 431L448 479Q617 508 661 648Z',s)
    art+=p('M197 642Q158 524 307 487L307 377L436 430L401 485L548 640Z','#492045')+dot(313,219,144,b)+rep(39,i=>{const t=i*2.4;return dot(279+cos(t)*sqrt(i)*22,230+sin(t)*sqrt(i)*25,41,b)})
    art+=p('M467 266L533 260L496 279Z',b)+line(488,258,528,253,x,3)+dot(411,361,39,none,x,8)+dot(411,361,19,b,x,4)
    art+=rep(59,i=>{const h=rand()*47*(.4+sin(i*.37)**2);return line(559+i*4,366-h,559+i*4,366+h,y,2)})+dot(646,150,21,y)
    art+=title(398,568,676,75,f,serif)+cap(400,607,'SOUND ARCHIVE   /   VOL. 1',16,y)
    break
   }
   case 13:{
    art=page(grad('dream',[b,s,x,b]))+fade(.68,clouds(174,229,1.22,f)+clouds(625,331,1.32,f))
    art+=p('M0 431Q200 362 444 431Q597 479 811 391V641H0Z',b)+p('M311 481H501L813 611L468 562Z',y)
    art+=rect(299,147,202,340,f)+rect(314,162,171,325,grad('inside',[y,b,x]))+clip('door',rect(315,165,167,320,K),stars(180,378)+dot(422,270,38,f)+clouds(358,434,.62,f))
    art+=p('M313 162L192 113V543L313 487Z',s,f,6)+dot(218,348,9,y)+title(414,99,453,55,f,serif,'letter-spacing="8"',400)
    break
   }
   case 14:
    art+=hills('#5B9B3D',s)+rep(19,i=>fade(.21,rect(rand()*750,rand()*550,103,12,i%2?W:f)))
    art+=rect(182,96,437,326,y,0,f,5)+rect(193,107,415,44,b)+cap(325,137,'UNKNOWN.JPG',20,W)+rect(580,114,24,24,x)+eye(397,263,1.47)+rect(330,355,116,43,y,0,f,4)+txt(389,387,'OK',26,f,mono)
    art+=group(404,517,rect(-333,-63,666,92,f)+title(0,9,590,70,y,mono),-4)+p('M491 328L493 441L513 418L538 459L557 447L532 406L567 400Z',x,f,4)
    break
   case 15:{
    art=page(s)+p('M0 0H800L474 250H330Z',y)+p('M0 640L330 367H474L800 640Z',y)+rect(330,250,144,117,b)+rect(376,284,44,83,x)
    for(let i=0;i<6;i++){
     const t=.64**i,H=280-t*255
     art+=rect(400-175*t,H,350*t,35*t,x)+line(0,640-260*(1-t),800,640-260*(1-t),b,1)
     art+=p(`M${330-354*t} ${250-77*t}l${75*t} ${17*t}V${367+183*t}l${-75*t} ${68*t}Z`,b)
     art+=p(`M${474+339*t} ${250-98*t}l${-69*t} ${20*t}V${367+174*t}l${69*t} ${67*t}Z`,f)
    }
    art+=rep(8,i=>line(339+i*19,369,-281+i*194,640,b,1))+title(149,145,214,32,f,mono)+cap(403,282,'EXIT',10,x)
    break
   }
   case 16:{
    art+=fade(.4,rep(20,i=>rect(i*40,0,19,640,s)+rect(0,i*40,800,19,s)))+rect(71,53,658,534,b,215,f,3)
    art+=dot(400,330,159,s)+rect(304,307,189,127,b,2,f,4)+rect(442,229,32,82,x)+p('M269 328L393 207L529 328Z',x,f,3)+rect(375,365,52,70,f,15)
    art+=[321,442].map(u=>rect(u,355,35,36,y,1,f,3)+line(u,373,u+35,373,f,2)+line(u+17,355,u+17,391,f,2)).join('')
    art+=rep(28,i=>{const t=i*PI/27;return flower(400+228*cos(t),331+160*sin(t),16+rand()*18,i%2?W:x,y)})+title(400,170,490,69,f,serif,'font-style="italic"',500)+cap(400,550,'GARDEN ISSUE   /   05',14,x)
    break
   }
   case 17:{
    const metal=grad('metal',['#54575B',f,s,'#DDDCD6',s],'diag')
    art+=rep(160,i=>line(0,i*4,800,i*4,s,.5))+rect(55,51,690,541,b,21,K,5)+title(400,120,311,41,f,mono)
    for(let u of [240,560]){
     art+=rect(u-136,150,272,153,K,14)+rect(u-127,160,254,133,grad('g'+u,['#CDA873',y,W]),8)
     art+=rep(27,i=>group(u,314,line(0,-135,0,-124,i>20?x:b,3),i*3-39))+line(u,288,u+(u===240?-35:51),190,x,5)+txt(u,272,'VU',20,b,mono)
     art+=dot(u,433,101,K)+dot(u,424,92,metal)+dot(u,424,73,b)+dot(u,424,69,metal)+group(u,424,line(0,-79,0,-40,b,7),u===240?-42:36)
     art+=cap(u,564,u===240?'GAIN   –6 dB':'LEVEL   +4 dB',18)
    }
    break
   }
   case 18:
    art+=dot(571,219,117,y)+p('M-20 414L206 188L402 389L552 294L820 483H0Z',f)+p('M0 360Q300 317 437 397L820 340V490H0Z',s)
    art+=title(260,133,390,87)+cap(179,183,'RAIL   /   07:35',20)+rect(0,464,800,176,W)+txt(182,549,'Seoul → East',33)+cap(126,581,'ONE WAY',15)+rect(469,506,273,87,x,9)+txt(605,560,'Book a seat',29,W)
    break
   case 19:
    art+=title(223,116,319,68)+cap(643,106,'OCT   /   08',20)+rep(7,i=>rect(54+i*100,152,89,114,i===3?x:s,i===3?44:18)+txt(98+i*100,192,'MTWTFSS'[i],19,i===3?W:f)+txt(98+i*100,241,String(i+5),33,i===3?W:f))
    art+=rect(55,292,689,137,s,49)+flower(126,361,44,x,y)+txt(384,354,'Team critique',37)+cap(336,394,'09:00 – 10:30',16)+rect(55,443,398,124,f,38)+txt(254,517,'12:00    Lunch',31,b)+rect(466,443,278,124,y,61)+txt(604,519,'+  Add',36)
    break
   case 20:{
    const orbs=dot(228,231,183,grad('violet',['#DFC8FF',x,s],'rad'))+dot(621,412,161,grad('coral',['#FFE4AE',y,'#C03869'],'rad'))
    art+=orbs+clip('glass',rect(122,125,556,389,W,44),blur('frost',29,orbs)+fade(.65,page(b)))+fade(.67,rect(122,125,556,389,none,44,W,2))
    art+=title(335,222,307,42,f,sans,'letter-spacing="7"',400)+txt(295,411,'18°',159,f,sans,400)+dot(562,265,50,y)+clouds(537,303,.72)+cap(293,466,'SEOUL    21:00',19)+cap(535,461,'12° / 21°',16)
    break
   }
   case 21:{
    const button=(X,Y,r)=>blur('br'+X,11,dot(X+11,Y+11,r,s)+dot(X-12,Y-12,r,y))+dot(X,Y,r,b)
    art+=title(400,100,249,38,f,sans,'letter-spacing="8"')+button(400,290,141)+dot(400,290,112,grad('dial',[s,y],'diag'))+dot(400,290,98,b)+p('M323 364A106 106 0 1 1 494 242',none,x,10)+txt(400,308,'72',61)+cap(399,350,'VOL',16)
    art+=button(254,518,49)+button(547,518,49)+blur('mid',9,dot(410,531,59,s)+dot(389,505,59,W))+play(400,518,59,x,W)
    for(let u of [254,547])art+=group(u,518,p('M-12 -13L8 0L-12 13ZM8 -13H13V13H8Z',f),u===254?180:0)
    break
   }
   case 22:
    art+=cap(169,62,'INDEPENDENT SHOW',21)+dot(728,50,19,y)+line(28,90,772,90,f,4)+title(398,249,757,174)+line(28,281,772,281,f,5)
    art+=['01   INDEX','02   WORKS','03   APPLY'].map((v,i)=>txt(232,361+i*96,v,54,x,mono,500,'text-decoration="underline"')+txt(730,361+i*96,'↗',55,x)+line(28,383+i*96,772,383+i*96,f,2)).join('')+cap(186,616,'HTML   /   OFFLINE',17)
    break
   case 23:
    art+=rect(39,44,442,343,x,39)+title(252,168,323,83,b)+rep(5,i=>el(269,271,148,55,none,b,3+i*.6).replace('<ellipse','<ellipse transform="rotate('+(i-2)*10+' 269 271)"'))
    art+=rect(495,44,268,343,s,39)+cap(629,107,'BATTERY',18)+txt(628,214,'82%',73)+rep(8,i=>rect(534+i*25,258,18,74,i<7?x:b,7))+rect(39,401,243,195,y,37)+txt(159,511,'04',73,b)+cap(159,554,'DEVICES',16,b)+rect(296,401,467,195,s,38)
    art+=rep(37,i=>{const h=(cos(.6*i)+1.4)*27;return rect(328+i*11,500-h,6,h*2,i<19?y:f,3)})
    break
   case 24:
    art+=title(207,110,309,65)+cap(646,95,'MY LIBRARY',15,y)
    art+=['Sea glass','Cloud atlas','Driftwood'].map((v,i)=>group(45,153+i*129,rect(0,0,708,116,i===0?s:b,16)+rect(15,13,89,89,[x,y,s][i],6)+rep(6,j=>dot(59,58,6+6*j,none,i===2?y:b,2))+txt(278,70,v,33,i===0?x:f)+cap(610,66,['03:24','05:31','04:18'][i],17,y))).join('')
    art+=rep(5,i=>{const h=rand()*29+15;return rect(490+i*8,206-h/2,4,h,x)})+rect(56,567,567,7,s,3)+rect(56,567,232,7,x,3)+dot(288,570,10,x)+play(704,568,42,x,b)
    break
   case 25:{
    const bands=(X,Y,c)=>rep(21,i=>{const v=i*20-200,w=sqrt(42025-v*v),q=i%5===1?56:i%4===0?-36:0
     return rect(X-w+q,Y+v,w*2,20,c)})
    art+=bands(382,307,x)+bands(419,313,y)+bands(400,310,f)+rep(49,i=>rect(rand()*700,rand()*584,rand()*170,rand()*6+1,i%3?[b,s][i%2]:x))+rect(42,267,710,109,b)+title(402,351,688,93,f,mono)+info('DATA LOSS     /     00:00:24')
    break
   }
   case 26:{
    const colors=[b,s,y,x,f]
    const scale=5
    for(let i=0;i<160;i++){
     const peak=round(57+16*sin(i*.064)+6*sin(i*.17)-17*cos(.04*i)+rand()*5)
     const stop=91+round(rand()*33)
     const col=Array.from({length:stop-peak},(_,j)=>Math.min(4,Math.floor(rand()*4+sin(i*.15)*.9+1)))
     col.sort((a,b)=>a-b)
     art+=rect(i*scale,peak*scale,scale,(128-peak)*scale,s)
     let j=peak
     for(let q=0;q<5;q++){
      const len=col.lastIndexOf(q)<0?0:col.lastIndexOf(q)-col.indexOf(q)+1
      if(len)art+=rect(i*scale,j*scale,scale,len*scale,colors[q])
      j+=len
     }
    }
    art+=title(393,131,600,75,f,serif,'letter-spacing="12"',400)+cap(402,182,'SINGLE    /    006',17,x)
    break
   }
   case 27:{
    const bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
    let path=''
    for(let row=-47;row<=47;row++)for(let col=-47;col<=47;col++){
     const z=sqrt(47**2-col**2-row**2)
     if(z*.49-col*.58-row*.55>47*(bayer[(row&3)*4+(col&3)]/16-.17))path+=`M${398+col*5} ${298+row*5}h5v5h-5Z`
    }
    art+=p(path,f)+cap(102,71,'N° 01',21,x)+title(400,596,611,59,f,mono,'letter-spacing="16"')
    break
   }
   case 28:{
    const chars=' .:-=+*#%@'
    for(let j=0;j<30;j++){
     let str=''
     for(let i=0;i<66;i++){
      const u=(i-33)*.061,v=(j-15)*.107,d=Math.hypot(u,v)-1
      const light=sqrt(.45**2-d*d)*12-d*5*(u+v)+1
      str+=chars[Math.min(9,Math.max(0,Math.floor(light)))]||' '
     }
     art+=txt(400,91+j*15,str,17,j<11?f:x,mono,600,'xml:space="preserve" style="white-space:pre"')
    }
    art+=cap(146,60,'TTY_01   [ON]',18,y)+title(396,593,321,55,x,mono)+rect(582,549,21,44,x)
    break
   }
   case 29:{
    let scene=rect(0,0,100,80,s)+rect(0,49,100,31,x)
    const block=(u,v,w,h,c)=>rect(u,v,w,h,c)
    scene+=rep(17,i=>{const d=round(sqrt(72-(i-8)**2));return block(71-d,27+i,d*2,1,f)})
    scene+=rep(55,i=>block(round(rand()*96),50+round(rand()*28),round(rand()*7)+1,1,i%2?b:f))
    scene+=rep(8,i=>block(0,47+i*2,66-i*4,2,b))
    scene+=block(42,23,11,27,b)+block(43,25,9,24,f)+block(43,31,9,6,y)+block(43,43,9,6,y)+block(40,21,15,3,b)+block(43,15,9,6,b)+block(45,16,5,4,f)+rep(4,i=>block(46-i,11+i,3+2*i,1,y))
    scene+=rep(4,i=>{const u=2+9*i,v=37-i%2*4;return block(u,v,10,51-v,b)+block(u+1,v+1,8,9,i%2?f:y)+block(u+2,v+3,2,4,b)+block(u+6,v+3,2,4,b)})
    art='<g shape-rendering="crispEdges" transform="scale(8)">'+scene+'</g>'+title(177,133,289,65,f,mono)+cap(633,572,'PORT   /   8 BIT',15,b)
    break
   }
   case 30:
    art+=dot(537,227,144,y)+p('M0 527L221 301L407 477L596 269L800 512V640H0Z',s)+p('M0 466L221 301L178 431L0 510M596 269L673 400L523 398Z',x)
    art+=p('M-30 588L356 142L842 593Z',x)+p('M356 142L282 350L85 565Z',f)+p('M356 142L494 321L347 295Z',y)+p('M356 142L282 350L346 445L347 295Z',s)+p('M347 295L532 494L346 445Z',b)+p('M494 321L799 564L532 494Z',s)+p('M0 594L282 350L346 445L494 512L800 547V640H0Z',b)
    art+=title(396,596,606,70,f,sans,'letter-spacing="12"')
    break
   case 31:{
    const blocks=[]
    for(let i=0;i<11;i++)for(let j=0;j<11;j++){
     if((i-5)**2+(j-5)**2>26+rand()*6)continue
     for(let k=-2;k<=0;k++)blocks.push([i,j,k,k===0?x:y])
    }
    for(let h=1;h<4;h++)blocks.push([4,4,h,f])
    for(let u=2;u<7;u++)for(let v=2;v<7;v++)for(let h=4;h<9;h++)if((u-4)**2+(v-4)**2+(h-6)**2<8)blocks.push([u,v,h,x])
    for(const [u,v] of [[6,7],[7,7],[8,5],[3,8]])blocks.push([u,v,1,y])
    art+=fade(.38,rep(29,i=>el(400,430,i*18,i*7,none,s,2)))
    blocks.sort((a,b)=>a[0]+a[1]+a[2]-b[0]-b[1]-b[2])
    for(const [u,v,h,c] of blocks)art+=group(400+(u-v)*34,237+(u+v)*17-h*33,p('M0 -17L34 0L0 17L-34 0Z',c,b,.65)+p('M-34 0L0 17V50L-34 33Z',c===x?y:c===f?f:s,b,.7)+p('M34 0L0 17V50L34 33Z',c===x?s:c===f?y:b,b,.7))
    art+=title(155,95,216,53,f,mono)
    break
   }
   case 32:{
    const node=(u,v)=>{
     const k=v/36,z=u/14
     const h=183*Math.exp(-((z+.38)**2+(k-.36)**2)*16)+122*Math.exp(-((z-.77)**2+(k-.61)**2)*27)+21*sin(4*z+k*7)
     return [400+u*(10+k*15),278+273*k-h].map(round).join(' ')
    }
    art+=rep(37,j=>p('M'+rep(45,i=>node(i-22,j)+' ')+'L980 700H-180Z',b,j<15?s:y,1.6))
    art+=rep(45,i=>p('M'+rep(37,j=>node(i-22,j)+' '),none,x,1))
    art+=title(411,100,576,63,f,mono,'letter-spacing="9"')+cap(401,603,'FREQUENCY    /    440 HZ',15,x)
    break
   }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1280" viewBox="0 0 800 640" role="img" aria-label="${safe(a.name+' · '+heading)}"><defs>${defs}</defs><g style="${mode==='mono'?'filter:grayscale(1)':''}">${art}</g></svg>`
 }
 function frame(a,mode='art',heading=a.subject){
  return `<img loading="lazy" class="digitalPlate" alt="${a.name} · ${a.subject}" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg(a,mode,heading))}">`
 }
 return {frame,svg}
})()
