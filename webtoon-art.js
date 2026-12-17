'use strict'
// Each cut has a 400-unit baseline. The scene, lettering and guides are independent layers.
const toonArt=(()=>{
 const looks={
  sunrise:'231E37 664865 E88A75 FFD99E FFF1D7 DC3E3B',
  sea:'192D46 326688 72B7C6 C5E7DD FFF0CC EF4E3B',
  blue:'141735 354076 5262AB 9AABDE FFE8BE F74F44',
  night:'13152B 25254A 464375 8B80BB FFE6AD FF7151',
  rain:'1C263E 394B69 637D93 AFC3CA E8E9DD E45142',
  mint:'163242 275964 42A79C ABE0C3 FFF6CE FF6040',
  peach:'412136 924250 FD9475 FFCDAF FFF7D7 CD2D48',
  memory:'392C37 815749 BA8A64 E7C7A2 FDF0D4 A44232',
  fog:'252436 545469 96939E CCCAD1 F5F1E8 E13736',
  dusk:'241837 682F5A A84666 FE8C76 FFD696 F44837'
 }
 const scenery={bay:'등대와 방파제',roof:'옥상과 전깃줄',rail:'철길과 건널목',room:'우편 분류실',train:'열차 창가',alley:'경사진 골목',field:'들판과 구름',void:'단색 여백',dock:'부두 난간',sky:'넓은 하늘'}
 const acting={n:'가만히 응시',s:'옅은 미소',j:'눈을 감고 웃음',x:'커진 동공과 벌어진 입',a:'낮춘 눈썹과 다문 입',t:'눈가에 고인 눈물',d:'내리깐 눈과 굳은 입',b:'붉어진 뺨과 곁눈질'}
 const frames={a:'하루',b:'윤',c:'소금',i:'하루의 눈',e:'봉인된 편지',u:'편지를 내민 손',k:'역 시계',p:'종이비행기',m:'우체통',f:'운동화',v:'멀리 선 하루',w:'나란히 선 두 사람',z:'빈 풍경',h:'돌아선 하루',g:'하루와 윤'}
 const effects={rain:'빗줄기',wind:'바람',flash:'집중선',speed:'속도선',snow:'눈송이',glow:'빛 알갱이',tilt:'기울인 수평선',shade:'역광',petal:'꽃잎',echo:'잔상',still:'정지'}
 const types={say:'대화',whisper:'속삭임',think:'생각',box:'내레이션',shout:'외침',sound:'효과음',none:'무언'}
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const at=(x,y,s,k=1,r=0,flip=false)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${flip?-k:k} ${k})">${s}</g>`
 const wrap=(tr,s)=>`<g transform="${tr}">${s}</g>`
 const fade=(s,o)=>`<g opacity="${o}">${s}</g>`
 const txt=(x,y,t,size=18,c='#181621',w=600,anchor='middle',extra='')=>`<text x="${x}" y="${y}" font-family="Apple SD Gothic Neo,AppleGothic,Noto Sans CJK KR,sans-serif" font-weight="${w}" text-anchor="${anchor}" font-size="${size}" fill="${c}" stroke="none" ${extra}>${esc(t)}</text>`
 const token=(str,look)=>{
  const [param,bubble='none',...words]=str.split(':')
  const [bg,shot,fx,h,pal]=param.split(' ')
  const [id,place='m',mood='n']=shot
  return {bg,id,place,mood,fx,h:+h,look:pal||look,bubble,words:words.join(':'),left:place==='l'||place==='L',big:place==='L'||place==='R'||place==='M'}
 }
 function draw(a,i,mode='art',cover=false){
  const c=a.cuts[i],{bg,id,place,mood,fx,bubble,words,left,big}=c
  const H=cover?300:c.h,mid=H*.54,side=place.toLowerCase()==='m'?0:left?-1:1
  const [ink,deep,blue,mist,sun,red]=looks[c.look].split(' ').map(h=>'#'+h)
  const white='#FFFAEF',skin=['night','blue','rain'].includes(c.look)?'#EABDB4':'#FFD6B0',rose=['night','blue','rain'].includes(c.look)?'#B77A83':'#DE876C'
  const dark=['night','blue','dusk'].includes(c.look),lineOnly=mode==='ink',draft=mode==='board'
  const pen=lineOnly?'#1d1c24':draft?'#405876':ink
  const paint=(fill,w)=>`fill="${!fill?'none':lineOnly||draft?(fill===ink?pen:'#fff'):fill}" stroke="${pen}" stroke-width="${draft?Math.min(w||.75,1.4):lineOnly?(w||1):w}"`
  const p=(f,d,w=0)=>`<path d="${d}" ${paint(f,w)}/>`
  const l=(d,w=2)=>p(null,d,w)
  const r=(f,x,y,w,h,s=0,b=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${b}" ${paint(f,s)}/>`
  const e=(f,x,y,rx,ry=rx,w=0)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${paint(f,w)}/>`
  const light=(d,w=2,color=sun)=>`<path d="${d}" fill="none" stroke="${lineOnly?pen:color}" stroke-width="${w}"/>`
  const seed=a.no*5+([25,3,31].includes(a.no)?0:i*7)
  function sky(){
   const x=side>0?83:306
   const bands=many(18,j=>fade(r(mist,-60,mid-202+j*12,520,12.4),(j+1)/21))
   const cloud=p(white,'M-82 0L-44 -5Q-35 -25 -13 -21Q6 -49 33 -12L53 -10L108 0Z M-64 7L6 5L-17 10Z')
   return r(blue,-150,-130,700,H+260)+(lineOnly?'':bands)+e(sun,x,mid-66,37)+
    (dark?many(25,j=>e(white,(j*97+seed)%411,((j+seed)*43)%Math.ceil(mid),j%4?1:1.7)): '')+
    fade(at(62+seed%75,mid-75,cloud,.9)+at(316,mid-26,cloud,1.3)+at(240-seed%180,mid-124,cloud,.65),dark?.24:.68)+
    p(blue,'M-80 '+(mid+22)+`l148 -35 26 10 24 -7 86 32 145 -42 160 40v250h-589Z`)
  }
  function town(){
   return many(14,j=>{
    const h=18+((j*17+seed)%43)
    return at(j*36-40,mid+34,r(deep,0,-h,37,h+10)+many(3,k=>r((j+k)%3?blue:sun,k*10+4,6-h,6,7)))
   })
  }
  function pole(x,y,k=1){
   return at(x,y,r(ink,-3,-58,7,265)+r(ink,-21,-44,44,4)+r(ink,-18,-27,38,4)+many(3,j=>r(ink,j*15-17,-51,4,9))+
    l('M-14 -48Q-142 5 -422 -48M14 -48Q-120 24 -422 -41M-17 -25Q-140 52 -420 -18M-14 -48L320 -108M14 -48Q100 -16 360 -58',1.6),k)
  }
  function water(){
   const lighthouse=r(ink,-12,-71,24,9)+p(white,'M-8 -64L-17 0H17L8 -64Z',2)+r(red,-11,-48,22,14)+r(sun,-9,-86,18,16,2)+p(red,'M-15 -86L0 -99L15 -86Z',2)+l('M0 -99v-11M-14 -66v-9h28v9',1.5)
   return r(deep,-100,mid+12,600,260)+r(blue,-100,mid+18,600,260)+many(40,j=>r(j%3===0?deep:mist,(j*73+seed)%441-30,mid+21+(j*29)%172,6+(j*43)%53,j%4+1))+
    at(left||a.no===21?312:82,mid+20,p(ink,'M-125 0L-60 -9L-15 -4L32 -5L87 6Z')+lighthouse,.77)
  }
  function background(){
   if(bg==='sky')return sky()+r(blue,0,mid+34,400,H)
   if(bg==='void')return r(mist,0,0,400,H)
   if(bg==='room'){
    return r(deep,0,0,400,H)+at(0,mid-166,many(4,j=>many(6,k=>at(k*70,j*83,r(ink,1,0,67,77)+r(blue,4,2,59,70)+r(deep,4,2,59,10)+r(mist,20,22,26,10)+r(ink,24,44,20,5))))+
    r(ink,0,0,123,330)+r(sun,0,0,112,330)+r(deep,55,0,7,330)+r(deep,0,115,120,6))+
    fade(p(sun,`M0 0H113L400 ${mid+30}V${H}H267L0 102Z`),.22)+r(ink,0,H*.85,400,H*.2)+r(blue,0,H*.85,400,7)
   }
   let out=sky()
   if(['bay','dock','train'].includes(bg))out+=water()
   if(['roof','alley','rail'].includes(bg))out+=town()
   if(bg==='dock'||bg==='roof')out+=at(0,mid+23,r(deep,-60,72,560,162)+many(11,j=>r(ink,j*51-50,0,5,76))+r(ink,-60,0,560,6)+r(ink,-60,30,560,3)+p(ink,'M-50 160L490 76V245H-50Z'))
   if(bg==='roof')out+=pole(left?332:48,mid-65,1.12)
   if(bg==='rail')out+=pole(310,mid-53,1.1)+pole(255,mid-13,.56)+at(0,mid+32,
    r(deep,-70,0,550,300)+many(8,j=>r(ink,194-j*j*4,j*j*2,19+j*j*11,2+j))+
    p(mist,'M194 0L-171 230H-134L200 0ZM206 0L450 230H408L201 0Z')+r(ink,50,-139,9,224)+
    at(54,-114,r(goldColor(),-31,-6,62,12,2),1,43)+at(54,-114,r(goldColor(),-31,-6,62,12,2),1,-43)+r(ink,23,-83,64,30,0,13)+e(red,40,-68,10)+e(deep,69,-68,10))
   if(bg==='train')out+=r(ink,0,0,400,21)+r(deep,0,16,400,12)+r(ink,0,H-47,400,55)+r(deep,0,H-47,400,7)+r(ink,side>0?62:320,0,13,H)+fade(p(white,`M0 16H55L194 ${H}H157ZM84 16H99L229 ${H}H218Z`),.27)
   if(bg==='alley')out+=at(0,mid+35,p(blue,'M-120 0H560V300H-120Z')+p(deep,'M-50 -246L154 -106V5L-41 143ZM460 -249L242 -56V0L478 133Z')+p(ink,'M-40 -95L137 -65V-48L-40 -63ZM266 -42L417 -107V-85L266 -36Z')+
    p(sun,'M14 -37L86 -32V20L14 48ZM295 -26L359 -44V38L295 13Z')+l('M44 -36V35M326 -34V25M3 123L166 3M400 126L239 2',4)+pole(129,-62,.68)+pole(256,-51,.6))
   if(bg==='field')out+=at(0,mid+10,p(deep,'M-50 4Q80 -8 221 23L470 -12V260H-50Z')+p(blue,'M-20 43L461 13V260H-20Z')+
    many(49,j=>at(j*12-60,48+(j*37)%137,p(j%4?deep:ink,'M-4 13Q-3 0 -12 -33L-1 -8L12 -24L3 13Z')+e(j%3?sun:white,-9,-31,4,3),.36+(j%6)*.16)))
   if(bg==='bay'&&H>400)out+=at(174,166,l('M-33 -4Q-20 -12 -12 -2Q-7 -14 4 -12M18 10Q27 6 33 14Q35 6 44 7',3))
   if(bg==='bay')out+=at(0,mid+66,p(ink,'M-80 22L220 57L480 8V230H-80Z')+p(deep,'M-80 26L225 71L477 13V98L-80 116Z'))
   return out
  }
  function goldColor(){return lineOnly?white:'#FFCA54'}
  function eyes(m){
   const wide=m==='x',closed=m==='j'||m==='d',sad=m==='t',angry=m==='a'
   const single=j=>{
    const lash=closed?(m==='j'?'M-17 1Q-4 -14 14 1L2 -3L-21 5Z':'M-15 -3Q-7 6 13 1Q-9 12 -19 -2Z'):'M-22 -13L-15 -10Q0 -16 16 -3Q3 -10 -15 -5L-22 -9L-16 -9Z'
    const pupil=wide?6:8
    return at(j===1?-25:25,0,wrap(`scale(${j} 1)`,
     (closed?'':p(white,'M-16 -6Q1 -13 14 0L12 6Q-6 15 -15 4Z')+
      e(ink,3*j,0,pupil,wide?8:10)+e(blue,3*j,3,pupil*.68,5)+e(ink,3*j,-2,4,6)+e(white,3*j+3,-4,2.65)+l('M-10 8l8 2',1.2))+
     p(ink,lash,1)+l(angry?'M-18 -23L14 -12':sad||m==='d'?'M-17 -14Q-6 -13 10 -24':wide?'M-16 -25Q0 -34 12 -23':'M-16 -17Q-2 -24 13 -18',3)+
     (sad?e(white,-12,6,4,3)+light('M-11 7Q-7 23 -15 34',3,white)+e(white,-15,34,2.5,4):'')+
     (m==='b'||m==='j'?l('M-17 15l-5 6M-11 15l-5 6M-5 15l-5 6',1):'')))
   }
   return single(1)+single(-1)
  }
  function actor(boy,m){
   const coat=boy?deep:red,hair=ink
   const coatShape=p(coat,'M-24 59L-84 86Q-112 99 -113 195H109Q108 101 74 88L23 62Z',3)+p(ink,'M-79 88L-64 99L-84 193H-99ZM54 103L89 172L79 112L101 194H22Z')
   const neck=p(skin,'M-22 35L-24 76L4 106L26 76L20 40Z',2)+p(rose,'M-22 43L22 39L23 62L-12 86L-24 73Z')
   const back=boy?p(hair,'M-52 -4L-71 13L-62 -21L-83 -18L-62 -44Q-43 -96 12 -80L39 -93L33 -76Q82 -65 72 -13L70 24L52 35Z',2):
    p(hair,'M-68 -15Q-55 -94 12 -84Q80 -79 73 -7L83 62L49 68L56 54L39 70L-25 71L-58 79L-55 62L-81 77Z',2)
   const jaw=p(skin,'M-53 -26L-46 21Q-42 44 6 61Q44 43 51 23L57 -37L0 -62Z',2.7)+
    p(rose,'M-52 -29L-43 23Q-31 42 6 61L-25 31L-28 12L-23 -12L9 -26L0 -13L30 -26L45 -11L49 6L55 -39L-10 -57Z')+e(skin,-52,10,10,14,2)+l('M-56 5l6 4 -3 6',1.5)
   const mouth=m==='x'?e(ink,9,37,6,6):m==='j'?p(ink,'M-6 32Q7 35 23 28Q10 55 -6 32Z',2)+p(rose,'M3 39Q7 34 15 37Q11 44 3 39Z'):
     l(m==='s'||m==='b'?'M-4 32Q8 39 21 30':m==='a'?'M-3 37L19 32':m==='t'||m==='d'?'M-3 36Q10 30 20 36':'M2 34L15 33',2.3)
   const bang=boy?p(hair,'M-62 -27L-53 25L-38 -14L-42 0L-19 -28L-25 -10L0 -31L-6 -12L19 -39L36 -15L34 -29L52 11L67 -35L30 -64L-28 -71Z',2)+
    p(deep,'M-60 -40L-29 -65L-37 -52L-6 -66L-13 -55L19 -65L-8 -43L-10 -49L-42 -32L-36 -42Z'):
    p(hair,'M-66 -30L-48 47L-39 -16L-25 -22L-27 -14L-2 -25L-7 -13L22 -28L29 -16L26 -37L45 -19L55 35L64 -35L7 -76L-43 -61Z',2)+
    p(deep,'M-56 -47Q-20 -80 32 -66L55 -48L30 -55L36 -51L12 -56L18 -49L-15 -54L-13 -48Z')+light('M-62 -28l16 -10M-60 -21l16 -10',4,sun)+e(sun,-53,25,3,6,1.3)
   const collar=boy?p(mist,'M-35 64L-6 93L22 69L43 80L22 116L-5 98L-20 121L-47 78Z',3)+p(ink,'M-18 96H6L0 111L8 177L-20 169L-12 109Z'):
    p(red,'M-43 62Q0 88 37 61L53 78L33 99L-18 114L-56 85Z',3)+p(deep,'M-49 81L5 96L41 79L30 95L-17 108Z')+p(red,'M-29 89Q-99 75 -130 40L-120 76L-143 82Q-103 106 -40 105Z',3)
   const tilt=m==='d'?9:m==='b'?-7:m==='x'?-4:m==='j'?-6:0
   return coatShape+neck+at(0,0,back+jaw+eyes(m)+p(rose,'M9 9L15 20L8 22Z')+l('M13 18l2 2',1.4)+mouth+bang,1,tilt)+collar+
    l('M-64 116l-8 35M47 106l17 44M-6 121l-3 62',2)
  }
  const envelope=r(white,-81,-50,162,100,4,3)+p(mist,'M-80 -48L0 24L80 -48Z')+l('M-80 48L-13 -4M80 48L14 -4',2)+p(white,'M-80 -49L0 12L80 -49Z',2)+e(red,0,7,15,15,2)+e(sun,0,7,6)
  function prop(){
   switch(id){
    case 'e':return envelope
    case 'u':return p(skin,'M-270 124L-116 10L-67 -4L-31 50L-77 77L-204 198Z',3)+p(red,'M-260 84L-137 19L-79 99L-240 214Z',4)+envelope+
     p(skin,'M-103 22L-65 -19Q-28 -30 -64 21L-63 58L-90 68Z',3)+l('M-68 -14l8 8M-62 24l-13 16',2)
    case 'p':return p(white,'M-115 -23L116 -32L-34 56L-44 15Z',3)+p(mist,'M-44 15L116 -32L-13 23L-34 56Z',2)+p(sun,'M-13 23L116 -32L-15 70Z',2)+l('M-84 -13L-56 -14',2)
    case 'k':return e(ink,0,0,75)+e(white,0,0,64)+many(12,j=>at(0,0,l('M0 -59V-51',3),1,j*30))+l('M-30 17L0 0L-4 -46',5)+e(red,0,0,6)
    case 'm':return r(ink,-8,40,16,220)+r(red,-56,-61,112,135,4,8)+r(ink,-45,-36,90,14,1)+r(white,-25,12,50,28,2)+l('M-17 20H17M-17 29H5',2)+txt(0,-3,'03',16,white,900)
    case 'f':return p(ink,'M-90 -188L0 -160L-15 8L-77 -1Z')+p(white,'M-67 -4L-17 -2L10 21L71 34Q89 59 62 62H-72Q-89 58 -67 -4Z',4)+p(red,'M-63 -4L-43 18L-11 37L-68 35Z')+l('M-71 47H76M-20 7L-28 17M-8 13L-15 22M6 21L-2 29',3)
   }
  }
  function cat(){
   return p(ink,'M-48 114Q-82 88 -57 14L-63 -66L-20 -34Q0 -38 22 -34L63 -66L55 12Q88 99 42 118Z',3)+
    p(rose,'M-53 -47L-33 -32L-50 -22ZM51 -47L32 -32L48 -22Z')+
    (mood==='j'||mood==='d'?light('M-35 1q12 -12 25 0M10 1q12 -12 25 0',4):[-1,1].map(j=>e(sun,j*24,-1,13,mood==='x'?15:10)+e(ink,j*24+2,0,mood==='x'?7:4,9)+e(white,j*24+5,-4,2)).join(''))+
    p(rose,'M-5 10H5L0 15Z')+light('M-10 18Q-4 22 0 15Q4 22 10 18M-38 11L-74 5M-38 16L-75 20M38 11L74 5M38 16L75 20',2)+p(red,'M-52 37Q0 54 54 36L55 52L0 68L-54 51Z')+e(sun,0,63,10)
  }
  const group=id==='g'||id==='w'
  const person=['a','b','c'].includes(id),cx=id==='w'&&left?145:group||id==='i'?200:200+side*(big?75:92)
  const cy=H*(big?.55:.57)+(H<210?0:10)
  const scale=Math.min(id==='p'?.83:2,(big?1.55:1)*Math.min(1.2,H/258))
  function subject(){
   if(id==='z')return ''
   if(id==='i')return at(200,mid+8,r(skin,-175,-120,350,245)+p(rose,'M-88 -63L-21 -14L4 -41L46 -18L92 -65Z')+eyes(mood)+p(ink,'M-95 -86L-43 -2L-36 -41L-22 -25L-11 -51L2 -22L8 -53L40 -25L49 -46L62 -1L86 -74Z'),Math.min(H/64,4.7),-5,!left)
   if(id==='g')return at(96,cy,actor(false,mood),scale*.81)+at(306,cy+1,actor(true,mood==='x'?'n':'s'),scale*.89,0,true)
   if(id==='h')return at(cx,cy,p(ink,'M-91 214V100Q-86 73 -34 64L-69 65L-64 -16Q-60 -75 2 -73Q68 -65 64 -3L69 64L38 61L78 82L94 214Z')+p(red,'M-48 61H50L84 101L39 95L34 173L-86 147L-82 93Z',2)+light('M-62 -8L-48 -16M-62 0L-48 -8',4),scale)
   if(id==='v'||id==='w'){
    const small=boy=>p(ink,'M-58 154L-48 410H-16L0 222L25 410H55L62 157Z')+r(ink,-49,395,53,23,0,9)+r(ink,21,395,55,23,0,9)+actor(boy,mood)
    const mini=Math.min(H*.00125,.4)
    return at(cx-(id==='w'?37:0),H*.41,small(false),mini)+(id==='w'?at(cx+39,H*.385,small(true),mini*1.05,0,true):'')
   }
   let fig=person?id==='c'?cat():actor(id==='b',mood):prop()
   const pos=at(cx,cy,fig,scale,person?0:id==='m'||id==='k'?0:left?10:-11,person&&side>0)
   return fx==='echo'?fade(at(-62,0,pos),.19)+fade(at(-31,0,pos),.38)+pos:pos
  }
  function effect(){
   if(fx==='rain')return fade(many(67,j=>light(`M${(j*79)%470} ${(j*49+seed)%(H+55)-55}l-16 52`,j%3?1.2:2.5,white)),.58)
   if(fx==='speed')return many(26,j=>p(j%3?ink:white,`M${j%2?400:0} ${(j*67)%H}l${(j%2?-1:1)*(40+j*4)} -18l${(j%2?1:-1)*(40+j*4)} 21Z`))
   if(fx==='flash')return many(47,j=>at(cx,cy,p(ink,`M-4 -610L0 -${86+(j*29)%70}L11 -610Z`),1,j*360/47))
   if(fx==='wind')return fade(light(`M-10 ${H*.63}q70 -64 153 -27T444 ${H*.41}M-40 ${H*.72}Q83 ${H*.41} 150 ${H*.7}`,2,white),.78)
   if(['snow','glow','petal'].includes(fx))return many(35,j=>fade(at((j*97+seed)%400,(j*83+j*j*21+seed)%H,fx==='petal'?p('#FFB2B5','M-8 3Q-1 -8 11 -3Q6 8 -8 3Z'):e(fx==='glow'?sun:white,0,0,1+j%5),.8+j%3*.2,j*37),.28+j%5*.16))
   if(fx==='shade')return fade(r(ink,0,0,400,H),.32)+light(`M-10 ${mid-7}L410 ${mid-11}`,1.7)
   return ''
  }
  function speech(){
   if(!words||['clean','bg','ink'].includes(mode))return ''
   const rows=words.split('/'),x=group?(i%2?284:116):side===1?101:side===-1?299:200
   const font=bubble==='whisper'?16:bubble==='shout'?21:19
   const w=Math.max(...rows.map(s=>Array.from(s).reduce((v,c)=>v+(c===' '?.36:/[.?!,]/.test(c)?.44:.94),0)))*font+34
   const h=rows.length*24+26,y=side?Math.min(H*.31,71):h/2+16
   const label=rows.map((s,j)=>txt(0,7+(j-(rows.length-1)/2)*24,s,font,'#151523',bubble==='shout'?900:600)).join('')
   if(bubble==='sound')return at(x,side?H*.4:y+7,txt(0,0,words,34,ink,900,'middle','style="paint-order:stroke;stroke:white;stroke-width:5px"'),1,-12)
   if(bubble==='box')return at(Math.max(w/2+14,Math.min(386-w/2,x)),h/2+14,r('#FFFFFF',-w/2,-h/2,w,h,1.8)+label)
   const dx=group||!side?0:side
   let balloon=e('#FFFFFF',0,0,w*.56,h*.56,2.25)
   if(id==='z'&&bubble==='say'){
    balloon+=p('#FFFFFF',`M${w*.34} 12L${409-x} 39L${w*.44} 4`,2)
   }else if(bubble==='think')balloon+=e('#FFFFFF',dx*w*.33,h*.5+5,6,6,1.8)+e('#FFFFFF',dx*w*.4,h*.5+17,3,3,1.6)
   else if(bubble==='shout')balloon=p('#FFFFFF','M'+many(36,j=>{const t=j*Math.PI/18,k=j%2?.53:.65;return `${Math.cos(t)*w*k},${Math.sin(t)*h*k} `})+'Z',2.4)
   else if(bubble==='whisper')balloon=`<g stroke-dasharray="4 4">${balloon}</g>`
   else balloon+=p('#FFFFFF',`M${dx*w*.24-8} ${h*.39}L${dx*w*.50} ${h*.5+21}L${dx*w*.24+9} ${h*.39}`,2.2)+p('#FFFFFF',`M${dx*w*.24-12} ${h*.31}h25l-13 7Z`)
   return at(x,y,balloon+label)
  }
  let back=background(),front=subject()
  if(mode==='bg')front=''
  if(mode==='type'){back=fade(back+front,.17);front=''}
  const fxBack=['wind','speed','flash'].includes(fx)
  if(fx==='tilt'){back=at(200,H/2,at(-200,-H/2,back+front),1.24,-10);front=''}
  const layout=draft?`<rect x="3" y="3" width="394" height="${H-6}" fill="none" stroke="#187DDD" stroke-dasharray="6 3" stroke-width="3"/><path d="M133 0V${H}M267 0V${H}M0 ${H/3}H400M0 ${H*2/3}H400" fill="none" stroke="#2C80CC" stroke-dasharray="4 3"/>`:''
  return `<g stroke-linecap="round" stroke-linejoin="round"> ${back}${fxBack&&!draft&&mode!=='bg'&&mode!=='type'?effect():''}${front}${fxBack||mode==='bg'||mode==='type'||draft?'':effect()}${speech()}${layout}</g>`
 }
 // Export individual panels and a full strip without external images or resources.
 const modes={art:'완성',clean:'대사 없이',board:'구도선',ink:'선화',bg:'배경',type:'말풍선'}
 const svg=(body,h,title)=>`<svg xmlns="http://www.w3.org/2000/svg" class="wtPlate" width="800" height="${h*2}" viewBox="0 0 400 ${h}" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title><rect width="400" height="${h}" fill="white"/>${body}</svg>`
 function plate(a,i=a.key,m='art',cover=false){
  const c=a.cuts[i]
  return svg(draw(a,i,m,cover),cover?300:c.h,`${a.subject} · ${i+1}컷 ${modes[m]} · ${a.script[i]}`)
 }
 function strip(a,m='art',gaps=a.gaps){
  let y=0
  const panels=a.cuts.map(({h},i)=>{
   const s=`<svg x="0" y="${y}" width="400" height="${h}" viewBox="0 0 400 ${h}" overflow="hidden">${draw(a,i,m)}</svg>`
   y+=h+(gaps[i]||0)
   return s
  })
  return svg(panels.join(''),y,a.subject+' · '+modes[m])
 }
 return {looks,scenery,acting,frames,effects,types,token,modes,plate,strip}
})()
