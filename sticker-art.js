'use strict'
// Local coordinates are centred on a 300-unit square. One beat is 100 ms.
const stickerArt=(()=>{
 const rigs={
  1:['모루','귤색 원형 귀와 파란 배달 모자로 상반신만 남겨도 곰을 구별한다.'],
  2:['찌리','뾰족한 양 귀와 넓은 크림색 볼을 연결해 여우의 역삼각 윤곽을 잡는다.'],
  3:['덱','라디오 손잡이와 직사각형 표시창에 짧은 관절과 둥근 손을 연결한다.'],
  5:['피오','원형 꽃술을 열 장의 둥근 꽃잎으로 감싸고 두 잎을 손으로 쓴다.'],
  6:['두콩','둥근 남색 외곽에 밝은 얼굴과 짧은 부리를 놓고 날개 끝을 둥글린다.'],
  11:['탭','두 귀를 짧고 굵게 줄이고 얼굴 양옆에 큰 글러브를 단다.'],
  29:['린','왼쪽은 노랑, 오른쪽은 보라로 나누고 삼각 귀와 짧은 수염을 남긴다.'],
  30:['묵점','큰 미색 얼굴에 검은 귀와 눈가 반점을 붙이고 두 팔은 먹색으로 묶는다.']
 }
 const tones={red:'#F43B57',gold:'#FFBC22',blue:'#61CBFF',purple:'#8752D1',green:'#13A875',white:'#FFFFFF',pink:'#FF8C99'}
 const {red,gold,blue,purple,green,white,pink}=tones
 const clamp=x=>Math.min(1,Math.max(0,x))
 const ease=x=>clamp(x)**2*(3-2*clamp(x))
 const pulse=(x,k=1)=>Math.sin(x*k*Math.PI)
 const round=x=>Math.round(x*100)/100
 function pose(move,f){
  const release=move==='sorry'?10:13
  const t=f/20,beat=ease((f-2)/6)*(1-ease((f-release)/(20-release))),wind=Math.max(0,1-Math.abs(f-2)/2)
  const q=pulse((f-8)/6,2)*beat,bob=pulse(t,2)*2
  let x=0,y=bob,tilt=0,nod=0,squish=0,right=[58,82],left=[-58,82],leg=0,hit=beat
  const both=(a,b)=>{left=[-a,b];right=[a,b]}
  const p=beat,w=wind
  switch(move){
   case 'wave':right=[89+19*q,-21-7*q];tilt=-9*p;break
   case 'bow':both(17,86);nod=27*p;y+=7*p;squish=.12*p;break
   case 'ok':right=[84,25];nod=7*q;y-=5*p;break
   case 'cross':both(-36,46);x=8*q;tilt=7*q;break
   case 'sorry':both(18,99);nod=35*p;y+=8*p;squish=.17*p;tilt=4*p;break
   case 'pump':right=[78,-38+48*(1-Math.cos((f-8)*.96))];left=[-34,63];tilt=-7*p;y+=6*q;break
   case 'open':both(96,14);tilt=-6*p;y-=6*p;break
   case 'please':both(15,61);tilt=11*q+6*p;nod=3*q;break
   case 'sway':both(59,30);tilt=12*q+8*p;x=9*q;break
   case 'laugh':both(21,82);y+=9*pulse(t,6);squish=.07*pulse(t,6);tilt=7*p;break
   case 'sob':both(56,44);y+=4*pulse(t,10);nod=8*p;break
   case 'jump':both(94,20);y+=9*w-8*p;squish=.11*w-.04*p;leg=12*p;break
   case 'rage':both(65,46);x=6*pulse(t,14)*p;squish=.17*p;nod=11*p;break
   case 'still':nod=4*p;y=0;break
   case 'tip':both(19,62);y-=p*(9+6*Math.cos((f-8)*.94));break
   case 'shy':both(28,42);tilt=12*p;nod=7*p;break
   case 'clap':hit=(1+Math.cos((f-8)*Math.PI/3))/2;both(16+39*(1-hit),65-5*hit);nod=4*hit;break
   case 'run':leg=19*Math.cos((f-8)*Math.PI/4)*p;left=[-56,55-leg];right=[72,55+leg];tilt=11*p;y-=Math.abs(leg)*.36;break
   case 'nod':both(33,69);tilt=17*p;nod=18*p+3*q;break
   case 'melt':both(75,108);squish=.27*p;y+=11*p;nod=21*p;break
   case 'shake':both(24,58);x=7*pulse(t,16)*p;tilt=3*q;break
   case 'peek':both(59,52);y+=82*(1-p)+19;tilt=10*p;x=13*p;break
   case 'leap':both(89,-21);y+=10*w-13*p;leg=19*p;squish=.14*w;break
   case 'think':right=[23,49];tilt=9*p;break
   case 'gift':both(41,78);nod=-6*p;break
   case 'tilt':tilt=-12*p;both(71,56);break
   case 'hit':both(73,104);squish=.23*p;y+=6*p-9*w;nod=11*p;break
   case 'ask':right=[84,28];tilt=-15*p;break
   case 'glasses':right=[70,11];nod=7*p;break
   case 'cup':both(38,83);nod=-2*p;break
   case 'party':both(97,-4);y-=8*p;tilt=6*q;break
   case 'bye':x=20*p;left=[-88+15*q,-7];tilt=11*p;break
  }
  const hand=(v,side)=>[side*48+(v[0]-side*48)*p,85+(v[1]-85)*p]
  return {x,y,tilt,nod,squish,leg,p,q,hit,hands:[hand(left,-1),hand(right,1)]}
 }
 function plate(a,frame=8,mode='finish',clear=false){
  const f=+frame,{hero:h,move,fx,mood,phrase}=a
  const [ink,main,accent,light,aux]=a.inks
  const {x,y,tilt,nod,squish,leg,p,q,hit,hands}=pose(move,f)
  const wire=mode==='shape',dark=mode==='silhouette',simple=wire||dark
  const faceOnly=mode==='face',showFX=!simple&&!faceOnly&&mode!=='pose',cap=mode==='finish'
  const skin=move==='cross'?'#593678':h===30?ink:h===5?aux:h===11?accent:h===3?accent:main
  const wrap=(tr,s)=>`<g transform="${tr}">${s}</g>`
  const at=(x,y,s,k=1,r=0)=>wrap(`translate(${round(x)} ${round(y)}) rotate(${round(r)}) scale(${round(k)})`,s)
  const paint=(c,w)=>`fill="${!c?'none':wire?'#548fd615':dark?ink:c}" stroke="${wire?'#3972AB':ink}" stroke-width="${wire?1.6:w}"`
  const path=(d,c,w=5)=>`<path d="${d}" ${paint(c,w)}/>`
  const line=(d,w=5)=>path(d,null,w)
  const e=(u,v,rx,ry,c,w=5)=>`<ellipse cx="${u}" cy="${v}" rx="${rx}" ry="${ry}" ${paint(c,w)}/>`
  const box=(u,v,w,b,k,c,stroke=5)=>`<rect x="${u}" y="${v}" width="${w}" height="${b}" rx="${k}" ${paint(c,stroke)}/>`
  const mirror=s=>s+wrap('scale(-1 1)',s)
  const heart=c=>path('M0 16C-40 -9 -12 -28 0 -13C12 -28 40 -9 0 16Z',c,3)
  const sparkle=c=>path('M0 -21Q3 -4 17 0Q3 4 0 21Q-3 4 -17 0Q-3 -4 0 -21Z',c,3)
  const glyph=(txt,size,c=ink)=>`<text text-anchor="middle" y="0" fill="${c}" stroke="${white}" stroke-width="7" paint-order="stroke" font-family="Apple SD Gothic Neo,AppleGothic,Noto Sans CJK KR,sans-serif" font-size="${size}" letter-spacing="-1" font-weight="900">${txt}</text>`
  const m=f<3||f>17?'base':mood,eyes=h===30?white:ink
  function eye(j){
   let eye='',brow=''
   const closed=m==='wink'&&j===1||['smile','laugh','cry'].includes(m)
   if(closed||m==='sleep'||m==='blank'){
    const d=m==='blank'?'M-10 0H10':m==='sleep'?'M-10 -2Q0 7 10 -2':'M-11 4Q0 -10 11 4'
    eye=`<path d="${d}" fill="none" stroke="${eyes}" stroke-width="6"/>`
   }else if(m==='love')eye=at(0,0,heart(red),.69)
   else if(['shine','plead'].includes(m)){
    eye=e(0,0,15,18,ink,0)+(m==='shine'?at(0,0,sparkle(white),.72):e(-5,-6,6,7,white,0)+e(6,6,3,3,white,0))
   }else if(m==='shock')eye=e(0,0,14,16,white,3.8)+e(0,1,4,5,ink,0)
   else if(m==='tired'||m==='cool'||(m==='doubt'&&j===1))eye=path('M-10 -2H10Q5 14 -9 5Z',eyes,3)
   else eye=e(m==='shy'?-6:m==='peek'?6:m==='think'?5:0,m==='think'?-4:m==='worry'?3:0,7,10,eyes,0)+e(-2,-4,2,2,white,0)
   if(['grit','angry','stern'].includes(m))brow=line('M-13 -10L11 -22',7)
   if(['worry','plead','cry'].includes(m))brow=line('M-12 -22Q-3 -15 10 -16',4)
   if(m==='doubt'&&j<0||m==='shock')brow=line('M-9 -21Q0 -29 11 -22',4)
   return at(j*26,0,(h===30?at(0,0,e(0,0,19,22,ink,0),1,-j*19):'')+eye+wrap(`scale(${j} 1)`,brow))
  }
  function face(){
   let mouth=line('M-9 18Q0 27 9 18',4)
   if(['laugh','smile','wink','cry'].includes(m))mouth=at(0,14,path('M-18 0Q0 4 18 0C18 29 -18 29 -18 0Z',ink,3)+path('M-11 15Q0 5 11 15Q0 24 -11 15',pink,0),m==='laugh'||m==='cry'?1:.67)
   if(['stern','blank'].includes(m))mouth=line('M-9 19H9',4)
   if(['shock','sleep','doubt'].includes(m))mouth=e(0,21,6,m==='shock'?10:6,ink,1)
   if(['grit','angry'].includes(m))mouth=box(-16,13,32,13,6,white,4)+line('M-5 14v11M6 14v11',2)
   if(m==='worry'||m==='tired')mouth=line('M-12 22q5 -9 12 -4q7 -7 13 1',4)
   if(m==='cool'||m==='think')mouth=line('M-10 22Q5 24 13 13',4)
   if(h===6)mouth=path('M-17 16Q0 2 17 16L0 '+(['shock','tired'].includes(m)?35:26)+'Z',accent,3.5)+line('M-13 17Q0 '+(m==='worry'?10:21)+' 13 17',3)
   else if([1,2,11,29].includes(h))mouth=path('M-6 6Q0 2 6 6L0 11Z',ink,2)+mouth
   let mark=[1,2,29].includes(h)?e(0,16,24,19,light,0):''
   if(['shy','wink','smile','plead','love'].includes(m))mark+=mirror(e(44,15,11,6,pink,0))
   if(h===29||h===11)mark+=mirror(line('M41 11l15 -2M42 18l13 4',2.6))
   if(m==='cry')mark+=mirror(box(17,2,18,16+48*p+7*q,9,blue,3))
   if(m==='shy')mark+=mirror(line('M40 11l-3 7M48 11l-3 7',2))
   if(m==='tired')mark+=mirror(line('M18 12h12',2.5))
   let specs=''
   if(move==='glasses'&&f>=3&&f<=17)specs=at(0,-39*(1-p),mirror(path('M3 -12H54L48 10Q25 31 8 10Z',ink)+path('M16 -6L24 -6L15 7L10 4Z',white,0))+line('M-7 -7H7',6))
   return mark+eye(-1)+eye(1)+mouth+specs
  }
  function head(){
   let base=''
   if(h===1)base=mirror(e(52,-43,22,22,main)+e(52,-43,11,11,aux,3))+e(0,0,73,57,main)+path('M-36 -53Q-30 -87 10 -72Q30 -69 38 -49Z',accent)+path('M-49 -54Q-15 -69 31 -49Q15 -37 -49 -54Z',accent,4)
   if(h===2)base=path('M-74 -67L-23 -43L-12 -57L-4 -44L70 -65L61 -11L86 1L0 60L-85 1L-60 -10Z',main)+mirror(path('M61 -51L37 -40L55 -29Z',ink,0))+path('M-85 1L-37 12L0 5L37 12L86 1L0 60Z',light,3)
   if(h===3)base=line('M-31 -39V-63H31V-39',11)+mirror(box(60,-21,23,43,7,aux))+box(-72,-49,144,101,20,main)+box(-60,-36,120,73,15,light,4)
   if(h===5){
    for(let i=0;i<10;i++)base+=wrap(`rotate(${i*36})`,e(0,-54,20,20,main,4))
    base+=e(0,0,51,51,accent)
   }
   if(h===6)base=e(0,0,72,66,main)+path('M0 -30C-60 -62 -83 49 0 58C83 49 60 -62 0 -30Z',light,3)+path('M-56 -39Q0 -67 56 -39L48 -51Q0 -77 -48 -51Z',aux,4)+e(0,-66,11,11,accent,4)
   if(h===11)base=mirror(at(26,-52,e(0,0,16,32,main)+e(0,0,7,23,accent,0),1,16+q*7))+e(0,5,69,51,main)
   if(h===29)base=path('M0 -43L-61 -68L-72 2Q-72 57 0 57Q72 57 72 2L61 -68Z',accent)+path('M0 -43L61 -68L72 2Q72 57 0 57Q-14 29 0 6Q14 -10 0 -43Z',main,3)+e(-36,-38,7,7,light,0)+at(36,-38,sparkle(light),.55)
   if(h===30)base=mirror(e(52,-44,23,23,ink))+e(0,0,75,61,main)
   const fill=simple?'':at(0,3,face(),h===5?.83:h===3?.9:1)
   return base+fill
  }
  function hand(i){
   const [u,v]=hands[i],j=i?1:-1
   const route=move==='cross'?`M${j*43} 94L${u} ${v}`:`M${j*36} 87Q${j*68} ${v+22} ${u} ${v}`
   const limb=wire?line(route,2):line(route,27)+`<path d="${route}" fill="none" stroke="${dark?ink:skin}" stroke-width="18"/>`
   let palm=e(0,0,h===11?22:17,h===11?23:18,skin,4)
   if(i&&move==='ok'&&p>.4)palm=path('M-17 11V-7Q-7 -13 -7 -28Q6 -38 7 -12H18Q25 -7 17 10Q15 16 10 16H-11Z',skin,4)
   else if(h===11)palm+=e(-11*j,10,10,12,skin,3)
   else if((i&&move==='wave'||!i&&move==='bye')&&p>.35)palm=path('M-16 15Q-32 -4 -22 -7L-14 -3V-21Q-8 -30 -4 -19Q2 -35 7 -19Q17 -25 17 -12V6Q14 26 -16 15Z',skin,4)
   return limb+at(u,v,palm,1,q*22)
  }
  function prop(){
   if(fx==='gift')return at(0,78,heart(red)+e(-9,-8,4,2,white,0),.6+1.5*p+.09*q)
   if(fx==='steam')return at(0,93-15*p,e(31,0,15,14,red,4)+e(31,0,8,7,light,3)+box(-31,-17,62,39,11,red,4)+e(0,-15,30,7,'#8F4632',3))
   return ''
  }
  const headAt=at(0,7+nod,wrap(`scale(${round(1+squish*.45)} ${round(1-squish)})`,head()),1,tilt)
  const body=e(0,73,48,39,h===5?aux:main)+box(-39,47,78,16,7,accent,4)
  const feet=[-1,1].map(j=>(move==='run'?line(`M${j*25} 92L${j*31} ${109-j*leg}`,14):'')+at(j*(31+(move==='leap'?leg:0)),109-(move==='run'?j*leg:(move==='leap'||move==='jump'?leg*.45:0)),e(0,0,21,12,h===11?aux:h===6?accent:ink,4),1,leg*j)).join('')
  let actor=at(x,y,feet+body+headAt+hand(0)+hand(1)+prop())
  if(move==='peek'){
   // Clip the entrance at the top edge of the ledge.
   actor=`<svg x="-150" y="-150" width="300" height="225" viewBox="-150 -150 300 225" overflow="hidden">${at(x,y,headAt)}</svg>`+box(-105,74,210,38,15,main)+mirror(e(51,75,15,13,accent,4))
  }
  function effects(){
   const k=ease((f-3)/4)*(1-ease((f-14)/5))
   if(!k)return ''
   const pairAt=(s,x,y,size=1)=>mirror(at(x,y,s,k*size))
   const rays=line('M-11 -17L0 -31M3 -9L20 -14M8 4L23 7',5)
   const drop=path('M0 -24Q25 13 1 14Q-23 12 0 -24Z',blue,3)+e(4,4,3,5,white,0)
   const burst=path('M-14 4L3 -22L5 -4L19 -10L-4 24L-2 0Z',gold,3)
   switch(fx){
    case 'rays':return at(105,-43,rays,k)
    case 'heart':{
     const a=move==='bow'?k*ease((f-6)/4):k
     return at(-104,-16-f*2,heart(red),a,-17)+at(99,19-f*3,heart(red),a*.78,15)
    }
    case 'check':return at(105,-40,path('M-25 -3L-16 -12L-5 -1L16 -24L26 -14L-5 18Z',green,3),k)
    case 'cross':return pairAt(line('M-11 -11L11 11M-11 11L11 -11',9),109,11)
    case 'sweat':return at(move==='tilt'?108:-89,-53+f*3,drop,k,move==='tilt'?-20:20)
    case 'bolt':return at(-94,-17,burst,k*1.22,-9)+at(112,-23,burst,k*.75,14)
    case 'spark':case 'shine':return pairAt(sparkle(gold),101,-36+q*5,1.06)+pairAt(sparkle(white),116,40-q*9,.6)
    case 'tear':return mirror(at(97+q*7,-2+f,drop,.85*k,-61))
    case 'rain':return pairAt(drop,90,32+q*11,.67)
    case 'shock':return mirror(at(105,-41,rays,k,10))
    case 'anger':return at(81,-36,mirror(path('M4 -23Q3 -6 20 -7V-1Q-2 1 -2 -22Z',red,2.6)+path('M4 23Q3 6 20 7V1Q-2 -1 -2 22Z',red,2.6)),k,12)
    case 'dots':return [-1,0,1].map((j,i)=>at(101,12+j*22,e(0,0,6,6,ink),k*ease((f-3-i*2)/2))).join('')
    case 'blush':return pairAt(heart(pink),98,10+q*6,.66)
    case 'clap':return hit>.65?pairAt(rays,98,53):''
    case 'speed':return at(-101,10,line('M-26 0H18M-18 20H21M-21 40H6',6),k)
    case 'zzz':return at(97,-22-f*2,glyph('Z',36,purple),k,13)+at(78,-16,glyph('z',24,purple),k)
    case 'battery':return at(99,-31,box(-26,-14,48,28,5,white,4)+box(-19,-8,9,16,1,red,0)+box(22,-5,5,10,2,ink,2),k,-13)
    case 'vibe':return pairAt(line('M0 -33l-9 22 9 19 -9 22 6 8M16 -19l-6 12 7 17',4),106,6)
    case 'question':return at(move==='peek'?-100:100,-11+q*6,glyph('?',63,gold),k,12)
    case 'confetti':return Array.from({length:14},(_,i)=>at((i%2?1:-1)*(84+((i*13)%41)),(i*43%129)-60+((f-8)**2)*.72,box(-4,-8,8,16,2,[red,gold,blue,green][i%4],2),k,f*13+i*31)).join('')
    case 'load':return Array.from({length:8},(_,i)=>at(104,-20,wrap(`rotate(${i*45+f*45})`,e(0,-20,2+i*.55,2+i*.55,i===7?main:ink,0)),k)).join('')
    case 'impact':return pairAt(burst,110,49,1.2)
    case 'glint':return at(-44,y+nod, sparkle(white),k*.85)
    case 'steam':return at(79,56,line(`M0 7q${9+5*q} -12 0 -20t0 -21M14 0q${-9-5*q} -12 0 -20t0 -19`,4),k)
    case 'echo':return [0,1].map(i=>`<g opacity="${.24+i*.18}">${at(-119+i*22,4+i*4,e(0,0,13,18,main,3),k)}</g>`).join('')
    default:return ''
   }
  }
  const title=a.name+' · '+phrase
  const textSize=phrase.length<3?43:phrase.length<5?38:34
  const word=cap?at(0,-98,glyph(phrase,textSize),fx==='impact'?.8+.33*p:.98+.02*p,-3+q*2):''
  const bg=clear?'':`<rect x="-190" y="-150" width="380" height="300" fill="${wire?'#EAF3FF':dark?'#F3F2EF':a.paper}"/>`
  const art=faceOnly?at(0,4,head(),1.61):actor+(showFX?effects():'')+word
  return `<svg xmlns="http://www.w3.org/2000/svg" class="stPlate" width="${clear?600:750}" height="600" viewBox="${clear?'-150 -150 300 300':'-187.5 -150 375 300'}" role="img" aria-label="${title} ${f}프레임"><title>${title}</title>${bg}<g stroke-linejoin="round" stroke-linecap="round">${art}</g></svg>`
 }
 return {rigs,plate}
})()
