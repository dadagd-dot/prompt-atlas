'use strict'
// Each drawing uses local coordinates around the centre of a 320 × 256 artboard.
// The same paths supply the construction, flat colours, silhouette and expression studies.
const characterArt=(()=>{
 const designs=[]
 const add=(title,hex,face,draw)=>designs.push({title,hex,face,draw})
 function figure(d,mode='finish',emotion=0){
  const [x,y,s,style]=d.face,colors=d.hex.split(' ').map(h=>'#'+h)
  const draft=mode==='shape',solid=mode==='silhouette',flat=mode==='flat'
  const ink=colors[0]
  let body=''
  const mark=(kind,attrs,c,w=3.4,angle=0,cx=0,cy=0)=>{
   const fill=c===null?'none':solid?'#171719':draft?'#5399ff15':colors[c]
   const line=solid?'#171719':draft?'#3465ac':ink
   body+=`<${kind} ${attrs} fill="${fill}" stroke="${line}" stroke-width="${draft?1.35:w}"${angle?' transform="rotate('+angle+' '+cx+' '+cy+')"':''}/>`
  }
  const p=(c,path,w)=>mark('path',`d="${path}"`,c,w)
  const e=(c,x,y,rx,ry=rx,angle=0,w)=>mark('ellipse',`cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"`,c,w,angle,x,y)
  const r=(c,x,y,w,h,k=6,angle=0,b)=>mark('rect',`x="${x}" y="${y}" width="${w}" height="${h}" rx="${k}"`,c,b,angle,x+w/2,y+h/2)
  const l=(path,w=3.4)=>p(null,path,w)
  const detail=fn=>{if(!draft&&!solid&&!flat)fn()}
  const pair=fn=>{for(const sign of [1,-1]){body+=`<g transform="scale(${sign} 1)">`;fn();body+='</g>'}}
  const star=(c,x,y,z)=>p(c,`M${x} ${y-z}q2 ${z-2} ${z} ${z}q-${z-2} 2 -${z} ${z}q-2 -${z-2} -${z} -${z}q${z-2} -2 ${z} -${z}Z`,2.4)
  const feet=(c=0,dist=32,base=96)=>pair(()=>r(c,dist-16,base-22,41,22,11))
  const face=()=>{
   if(solid||flat||draft)return
   body+=`<g transform="translate(${x} ${y}) scale(${s})">`
   const sad=emotion===3,wow=emotion===2,happy=emotion===1
   pair(()=>{
    if(style==='wide')body+='<g transform="translate(53 0)">'
    if(style==='mask')e(0,22,0,16,19,14,0)
    if(happy){
     if(style==='mask')p(3,'M10 3Q19 -16 29 3Q19 -4 10 3',0)
     else l('M11 1Q19 -13 27 1',5)
    }else{
     const a=style==='mask'?3:0
     if(wow&&a===0)e(3,19,0,10,12,0,2.7)
     e(a,19,0,wow?5:style==='dot'?5:6,sad?6:wow?7:style==='dot'?5:10,0,0)
     if(!wow&&style!=='dot')e(a===0?3:0,17,-4,1.8,1.8,0,0)
    }
    if(sad||wow||style==='brow')l(sad?'M10 -18Q16 -12 28 -13':wow?'M10 -18Q22 -29 29 -17':'M10 -14L29 -21',style==='brow'?7:3.5)
    if(style==='wide')body+='</g>'
    if(style==='whisker')l('M31 7L46 4M32 13L45 16',2.4)
    if(happy&&!['whisker','wide','mask'].includes(style))l('M29 8l-3 5M36 8l-3 5',2)
   })
   if(style==='beak'){
    p(2,wow?'M-12 11Q0 -1 12 11L0 28Z':'M-15 11Q0 -2 15 11L0 20Z',2.7)
    l(sad?'M-11 13Q0 6 11 13':happy?'M-12 10Q0 19 12 10':'M-11 11H11',2)
   }else{
    if(['nose','whisker'].includes(style))p(0,'M-6 7Q-6 3 0 4Q9 3 6 7L0 12Z',1)
    if(wow)e(0,0,19,6,7,0,1)
    else if(happy)p(0,'M-12 13Q0 17 12 13Q0 37 -12 13Z',2)
    else l(sad?'M-8 21Q0 13 8 21':style==='whisker'?'M-11 14Q-5 20 0 12Q6 20 11 14':'M-8 14Q0 22 8 14',3.3)
   }
   body+='</g>'
  }
  d.draw({e,p,l,r,feet,star,face,pair,detail})
  return `<g stroke-linejoin="round" stroke-linecap="round">${body}</g>`
 }
 // 01–08 / shape vocabulary
 add('귤 배달부 모루','292339 FF783D 3966D9 FFF0C8 FBB936 FFE3BC',[0,-29,1.15,'nose'],({e,p,r,l,feet,pair,face,detail})=>{
  feet();pair(()=>{e(1,59,40,17,31,-32);e(1,47,-73,23);e(4,47,-73,12)})
  e(1,0,41,54,51);e(3,0,49,34,33)
  p(2,'M-34 20Q-78 5 -106 30L-84 35L-88 51Q-51 49 -34 20Z')
  r(2,-52,9,104,25,12);e(1,0,-30,71,56);e(3,0,-13,27,20,0,0)
  p(2,'M-24 -85Q-16 -115 19 -100Q41 -94 46 -76L31 -72Z')
  p(2,'M-46 -85Q-12 -97 35 -77Q37 -61 -16 -72Z')
  face();detail(()=>{pair(()=>e(4,43,-16,9,5,0,0));l('M40 28L-27 79',6)})
  r(4,-50,50,45,31,8,9);detail(()=>{l('M-46 56L-28 70L-8 62',2.6);e(2,6,-98,5)})
 })
 add('번개 여우 찌리','282133 EF5129 F9CE4B FFF5DD 6139A1 F4DDEC',[-22,-29,.91,'whisker'],({e,p,l,face,detail})=>{
  p(1,'M9 60L39 18L60 26L70 -19L125 -73L113 15L85 6L94 54L37 80Z')
  p(3,'M70 -19L125 -73L113 15L85 6L95 -18L76 -6Z')
  p(1,'M-28 -25L37 83H-74Z');p(3,'M-53 9L-5 11L-25 64Z')
  p(0,'M-60 63L-43 66L-45 93H-78Q-81 82 -63 81ZM-9 65H8L14 81Q30 82 29 93H-4Z')
  p(1,'M-89 -89L-34 -59L-15 -71L-21 -55L43 -96L27 -37L52 -23L-22 21L-98 -18L-73 -32Z')
  p(3,'M-98 -18L-49 -8L-22 -12L6 -8L52 -23L-22 21Z')
  detail(()=>{p(0,'M-80 -76L-53 -59L-71 -52ZM30 -80L10 -61L26 -53Z',0);l('M-55 40L-48 56M6 36L0 56')})
  face()
 })
 add('비트 수리공 덱','1D282C 6383ED FE6246 FEF7DA FFCE47 D4E2FC',[0,-32,1.05,'dot'],({r,e,l,p,feet,pair,face,detail})=>{
  feet(0,33,99);pair(()=>{r(0,24,57,18,30);r(4,55,13,24,40,10);r(2,51,41,32,29,8);r(4,66,-48,22,43)})
  r(1,-58,3,116,71,14);l('M-36 -68V-87H36V-68',12)
  r(1,-76,-71,152,88,18);r(3,-61,-57,122,59,10)
  r(4,-39,30,78,29);face()
  detail(()=>{r(0,-26,38,52,12);pair(()=>{e(3,17,44,4,4,0,0);l('M61 57v10M72 57v10',2)});r(2,45,-79,18,8,3);l('M-50 -47h15',3)})
 })
 add('이슬 요정 또르','1D2650 54CFE3 FC7658 F7F5DE 385CDF D9F1F1',[0,14,1.27,'dot'],({e,p,l,feet,face,detail})=>{
  feet(4,27,100);p(1,'M23 -105C14 -60 79 -30 79 19C79 112 -80 109 -80 17Q-80 -22 23 -105Z')
  p(4,'M-77 37Q-27 84 21 61Q67 48 78 10C93 107 -57 112 -77 37Z',0)
  p(1,'M-60 40Q-104 49 -92 17Q-84 6 -70 20M60 40Q91 57 99 25Q100 12 78 21')
  detail(()=>{e(3,-35,-16,10,22,35,0);e(3,-49,10,5,5,0,0);e(2,44,-72,9,14,16);e(1,65,-51,6)})
  face()
 })
 add('꽃잎 무용수 피오','3A2437 FA6761 FFB813 FFF1D5 4D9978 FCE8DE',[0,-25,.94,'dot'],({e,p,l,face,detail})=>{
  l('M-5 43L-19 91M9 42Q35 83 58 59',9);e(4,-24,94,15,7);e(4,62,56,8,14,25)
  p(4,'M0 42Q-83 67 -95 8Q-59 -4 0 42Q53 -2 93 7Q88 63 0 42Z')
  p(4,'M-10 -5L-31 62Q0 77 31 62L10 -5Z')
  for(let i=0;i<10;i++){const t=i*Math.PI/5;e(1,53*Math.sin(t),-25-53*Math.cos(t),19,29,i*36)}
  e(2,0,-25,43);detail(()=>{l('M-84 17L-52 37M85 16L55 35',2);e(3,-18,-50,6,4,-28,0)});face()
 })
 add('콩 펭귄 두콩','152638 314E68 FF9B28 FFF4E2 6CCDC8 E0EAD7',[9,-26,1,'beak'],({e,p,l,detail,face})=>{
  e(2,-40,88,27,11,-11);e(2,34,87,25,11,13)
  p(1,'M-78 38C-76 -8 -41 3 -44 -54C-50 -125 80 -102 72 -29C66 9 84 28 65 61C35 115 -83 96 -78 38Z')
  p(3,'M-55 38C-51 13 -30 8 -29 -22Q-28 -73 12 -53Q53 -72 56 -17C52 15 77 63 16 78Q-59 92 -55 38Z')
  p(1,'M-52 13Q-111 -2 -98 25Q-86 46 -61 43M52 4Q97 27 76 48Q63 56 42 26')
  detail(()=>{p(4,'M-44 -58Q-10 -76 62 -55L61 -67Q9 -88 -44 -71Z');e(2,-2,-91,11);l('M-20 42l5 6M0 39l4 6M19 40l4 6',2.4)})
  face()
 })
 add('유성 길잡이 핀','30205B FFC539 FE6355 FFF7D8 9172EE E7E0FF',[0,-9,1.24,'brow'],({p,e,star,face,detail})=>{
  p(4,'M9 -52L75 -98L55 -66L92 -75L37 -18Z')
  p(1,'M-12 -89Q0 -116 12 -89L36 -39L96 -32Q119 -28 101 -10L56 25L67 81Q69 103 49 91L0 60L-50 91Q-70 102 -66 80L-55 25L-101 -10Q-119 -28 -96 -32L-36 -39Z')
  p(2,'M-28 42Q0 53 28 42L24 56L0 64L-24 56Z');star(3,0,53,12)
  detail(()=>{star(3,-79,-69,11);star(2,95,53,8);e(3,-12,-52,5,11,23,0)});face()
 })
 add('무지개 터널 루','2C284A FC6749 FFCA42 FFF5EA 497AD7 DDF2ED',[-6,-55,.74,'dot'],({p,e,r,l,face,detail})=>{
  const arch=(c,k)=>p(c,`M-${k} 70V0A${k} ${k} 0 0 1 ${k} 0V70H${k-19}V0A${k-19} ${k-19} 0 0 0 -${k-19} 0V70Z`)
  arch(1,91);arch(2,72);arch(4,53)
  p(3,'M-113 92Q-135 62 -103 61Q-90 35 -67 52Q-42 38 -32 64Q-6 63 -21 92Z')
  p(3,'M21 92Q9 69 32 61Q39 32 66 52Q92 36 105 63Q132 66 115 92Z')
  e(2,-6,-52,34,27,0,0);face();detail(()=>{l('M-78 72h15M56 72h16',3);e(3,-61,-54,4,11,51,0)})
 })
 // 09–16 / proportions
 add('달 탐사원 누비','252343 8B79ED FB663C FFF6E4 A3E8E2 E8E5FF',[0,-26,1.52,'dot'],({p,e,r,l,feet,pair,star,face,detail})=>{
  feet(2,23,101);r(1,-44,14,88,61);pair(()=>{r(3,28,31,25,40,12,-33);e(2,51,67,14)})
  r(3,-32,25,64,60,17);l('M59 -67L75 -99',5);e(2,76,-101,9)
  e(3,0,-26,87,72);pair(()=>r(1,75,-45,20,41,9))
  e(0,0,-25,72,57);e(4,0,-19,61,45)
  detail(()=>{star(3,-49,-55,11);l('M-14 62H12',6);e(2,14,62,5)});face()
 })
 add('늪지기 플리','32243F FC8090 FDB834 FFF0D9 C74360 FCE0CB',[-30,-73,.75,'beak'],({p,l,e,detail,face})=>{
  l('M3 -1V92H-20M26 -2L68 35L14 66',7)
  p(2,'M-3 83Q-38 82 -35 99H7V82ZM15 59L-2 71L27 78L24 54Z')
  p(1,'M-27 -64Q21 -51 -12 -24C-46 13 45 40 88 -29L42 -25Q20 -36 9 -27Q34 -75 -22 -82Z')
  e(1,-31,-74,32,29);p(4,'M8 -8Q21 -33 65 -14Q40 21 8 -8Z')
  detail(()=>l('M28 -10l7 6M41 -12l6 5M-59 -92l-8 -10M-52 -97l-2 -11',3));face()
 })
 add('잽 토끼 탭','26223E F6ECDC F44A3D FFFFF6 3563D0 D8E5FF',[0,-28,1,'whisker'],({e,p,r,l,feet,pair,face,detail})=>{
  feet(4,31,101);pair(()=>{e(1,19,-73,14,39,11);e(2,19,-77,6,24,11,0)})
  r(1,-36,-9,72,97,26);r(4,-41,48,82,34,10);r(3,-13,53,26,17)
  e(1,0,-24,53,42);face()
  pair(()=>{r(3,39,33,36,32,6,22);e(2,67,9,37,41,14);e(2,44,26,16,18,-18);detail(()=>{l('M64 -18Q81 -22 88 -7',3);r(0,47,46,17,6,2,20)})})
 })
 add('바위 운반꾼 묵','212D3B 536685 F98445 FFDA99 384560 D9E8E1',[0,-66,.72,'brow'],({p,r,e,l,feet,pair,face,detail})=>{
  feet(4,32,97);r(1,-64,-52,128,132,42);e(4,0,21,53,48)
  pair(()=>{r(1,43,-47,63,133,28,12);r(4,45,43,55,44,19);e(1,27,-70,10)})
  r(1,-31,-98,62,64,23);e(3,0,-62,29,22);face()
  p(2,'M-43 -42L0 -32L42 -42L26 -20L0 -4L-28 -20Z')
  detail(()=>pair(()=>{l('M60 72V86M74 72V86M87 71V82',2.6);p(0,'M66 -27L86 -21L88 -9Z',0)}))
 })
 add('티타임 마술사 잔','382539 117F77 EE6037 FCECC8 EFB535 F9E5CF',[0,12,1,'dot'],({r,e,l,p,feet,face,detail,star})=>{
  feet(0,24,101);r(1,-32,34,64,52,15)
  p(3,'M39 -5C108 -21 87 41 38 33L40 18Q81 14 51 8Z')
  p(3,'M-58 -21H58Q57 53 0 52Q-59 53 -58 -21Z')
  p(1,'M-39 -21L-50 -95Q0 -107 50 -95L39 -21Z')
  p(2,'M-42 -50Q0 -40 42 -50V-22H-42Z')
  r(1,-75,-29,150,15,7);p(2,'M0 56L-24 46V69L0 59L23 69V46Z')
  star(4,18,-39,14);face();detail(()=>l('M-30 -82l4 22M-23 -79l1 9',2.6))
 })
 add('빵집 강아지 바통','3E2A30 D2874E 4A924F FFE1A1 F75F34 FCF0CA',[-77,-23,.83,'nose'],({p,e,l,r,detail,face})=>{
  p(1,'M76 7Q111 3 115 -25C142 -44 135 28 84 36Z')
  for(const x of [-74,-45,49,79])r(1,x,24,20,43,10)
  r(1,-87,-17,193,68,34);e(1,-73,-19,46,49);e(3,-77,-10,24,17,0,0)
  e(0,-36,-19,15,39,-14);p(2,'M-99 14L-48 13L-65 41Z')
  p(3,'M-27 -23Q-24 -47 5 -46H72Q102 -42 98 -19Q93 -7 54 -11H-14Z')
  detail(()=>{l('M0 -42l10 14M25 -44l10 14M50 -44l10 14');e(4,-64,24,5)});face()
 })
 add('항구 집게 반반','362042 FE624F FFB534 FFF1CE D64244 FFE7DA',[22,12,.94,'dot'],({p,e,l,r,pair,face,detail})=>{
  for(const x of [-1,1])for(let j=0;j<3;j++)l(`M${22+x*37} ${26+j*8}l${x*(39-j*9)} ${8+j*7}l${x*8} 16`,8)
  l('M-15 20Q-73 38 -76 -14M62 31Q96 31 102 -11',14)
  p(1,'M-64 1C-138 8 -144 -85 -84 -95L-74 -43L-36 -85Q3 -30 -64 1Z')
  p(1,'M100 0Q64 -28 91 -46L102 -27L117 -44Q141 -10 100 0Z')
  e(1,22,20,57,43);p(2,'M-23 42Q22 51 67 42Q21 86 -23 42Z')
  face();detail(()=>{e(3,-103,-43,7,15,16,0);e(4,61,15,6,6,0,0);e(4,52,23,4,4,0,0)})
 })
 add('초침 주자 틱','18243E 4054D6 FF6335 FFF4C9 FBC032 DAEDFA',[4,-14,1.11,'brow'],({p,r,l,e,detail,face})=>{
  l('M-18 22L-60 65L-97 42M22 32L79 32L51 87',12)
  p(2,'M-91 30Q-122 13 -113 70L-94 64Z');p(2,'M39 76L63 82Q106 85 91 100H32Z')
  l('M-41 -30L-86 -11L-95 12M56 -5L89 -28L87 -61',8)
  e(3,-96,15,13);e(3,87,-64,14)
  r(2,-11,-92,30,25,5);e(1,4,-11,64);e(3,4,-11,52)
  detail(()=>{for(let i=0;i<12;i++){const t=i*Math.PI/6;e(i%3?0:2,4+43*Math.cos(t),-11+43*Math.sin(t),i%3?2:4,i%3?2:4,0,0)}l('M-118 -53H-67M-96 -69H-54',3)});face()
 })
 // 17–24 / outline and gesture
 add('찻집 주인 우림','302538 33AF99 FF7240 FFF1D8 FFBE28 D5F0E9',[0,9,1.2,'dot'],({e,p,l,r,feet,face,detail})=>{
  feet(0,35,92)
  p(1,'M46 -32C147 -96 164 65 49 57L53 37C129 32 114 -51 53 -10Z')
  p(1,'M-48 -13L-86 -22L-94 -55H-134Q-116 -38 -107 -1Q-96 36 -58 40Z')
  e(1,0,11,78,68);r(4,-49,-51,98,14)
  e(2,0,-79,15);p(3,'M-58 -49Q0 -105 58 -49Z')
  detail(()=>{l('M-104 -45l5 12M-53 -10l-4 10',4);for(let x=-2;x<=2;x++)e(3,x*19,55-x*x*2,5,5,0,0)})
  face()
 })
 add('숲의 기록자 단비','402B36 C97341 ED5137 FDE6B6 629561 F8E9CE',[0,-8,1.05,'nose'],({p,e,r,l,pair,face,detail})=>{
  pair(()=>{l('M22 -35Q69 -63 55 -104M52 -67Q91 -64 91 -91M58 -82L38 -95',10);e(4,89,-99,14,7,-36);e(1,55,-32,28,14,-23);r(0,10,61,17,38)})
  e(1,0,52,36,36);p(2,'M-33 23H32L19 47L-1 60Z')
  e(1,0,-9,55,48);e(3,0,4,34,24,0,0)
  detail(()=>pair(()=>{e(3,12,-36,4,6,0,0);e(3,25,-30,3,4,0,0)}));face()
 })
 add('바람 우체부 솔','252950 FB4C42 FFCD31 FFF2DA 3265CA D7E6FC',[20,-34,.85,'dot'],({p,e,l,face,detail})=>{
  p(4,'M20 55C-13 122 -67 44 -107 98L-100 72L-126 74C-67 17 -8 94 20 25Z')
  p(1,'M20 -103L108 -36L20 55L-67 -36Z')
  p(2,'M-67 -36L20 -103L-12 -36L20 55Z')
  p(3,'M108 -36L20 -103L54 -36L20 55Z')
  p(2,'M-53 65L-74 38L-92 77L-53 65L-35 91L-22 56Z');face()
  detail(()=>{l('M-65 -36H-14M55 -36H106',2);e(4,20,14,6)})
 })
 add('달밤 순찰대 두루','282042 694DC8 FFC732 FFF8DE B497FA E9DFFE',[7,-32,1,'dot'],({p,e,l,star,face,detail})=>{
  p(1,'M-24 -13Q-62 0 -121 83L-70 70L-44 101L-7 69L24 100L55 72L105 85Q83 19 50 -17Z')
  p(4,'M-18 6Q-53 55 -72 69L-44 101L0 28L23 99L55 72L27 8Z')
  p(1,'M-60 -21Q-72 -88 67 -104L47 -79Q95 -25 45 6Q0 41 -60 -21Z')
  e(3,6,-29,49,35);face();star(2,5,18,19)
  detail(()=>{star(3,-80,46,8);star(2,66,41,9);l('M-32 -65Q-17 -75 -2 -77',3)})
 })
 add('라디오 탐정 삐코','222135 4CB3C0 FF715B FFF0D2 FFC844 F7E9CA',[0,-6,1,'mask'],({p,e,r,l,pair,feet,face,detail})=>{
  feet(0,23,95);p(1,'M-27 10H27L47 79H-47Z')
  pair(()=>{l('M21 -34Q19 -85 63 -91',6);e(2,65,-91,15);r(4,57,-27,22,45,10);l('M28 33l23 23',12)})
  r(1,-63,-51,126,88,38);r(3,-51,-35,102,61,26);face()
  detail(()=>{r(2,-14,44,28,21);l('M-7 54H7',3);pair(()=>e(3,60,-96,4,4,0,0))})
 })
 add('파도 타는 고래 밀','20295C 4774E7 FF733B FFF5DF 6CCFD7 DBF2F7',[-39,-4,1.05,'dot'],({p,e,l,face,detail})=>{
  p(1,'M-108 14C-120 -81 18 -87 30 -4Q67 18 81 -32Q42 -44 45 -89Q83 -88 94 -55Q106 -80 136 -72Q143 -30 108 -25Q93 73 -21 69Q-107 68 -108 14Z')
  p(3,'M-106 24Q-48 60 77 31C30 84 -89 86 -106 24Z')
  p(1,'M10 17Q30 69 61 46Q50 29 40 16')
  p(2,'M-99 86Q-4 102 104 64Q126 67 96 84Q-11 117 -99 86Z')
  detail(()=>{e(4,-56,-79,7,16,-29);e(4,-28,-88,6,12,18);l('M-75 40l5 11M-58 46l4 10',2)})
  face()
 })
 add('사막 안내자 초록','17352C 57AD6A FC664D FFF0D6 F9BB36 FCE5C4',[0,-31,.98,'dot'],({p,e,l,r,face,detail})=>{
  p(1,'M-32 26Q-104 36 -99 -38C-100 -65 -67 -62 -67 -40Q-70 -9 -32 -9M32 -4Q72 3 69 -58C71 -86 102 -85 101 -55Q112 29 32 32')
  r(1,-39,-83,78,162,38);p(2,'M-56 44H56L43 99H-43Z');r(4,-61,37,122,18,5)
  for(let j=0;j<5;j++){const a=j*1.2566;e(2,13*Math.cos(a)+11,13*Math.sin(a)-81,9)}
  e(4,11,-81,8);face();detail(()=>{l('M-23 6v17M0 4v18M23 4v17M-85 -28l3 8M87 -43v12',2);p(3,'M-17 67H17L0 88Z')})
 })
 add('버섯 탐험가 송이','352231 ED4B39 31725A FFF2C8 FFBE32 E1F0D5',[0,-10,.76,'dot'],({p,e,l,r,pair,face,detail})=>{
  l('M-13 46L-56 89M16 51L55 84M-27 20L-68 51M25 26L87 10',11)
  r(2,-80,75,44,23,11,-12);r(2,44,75,42,23,11,14)
  l('M87 -7L96 101',5);e(4,87,10,11);e(4,-67,51,11)
  p(3,'M-31 -47Q-25 24 -46 46Q-3 71 44 50L30 -47Z');r(2,-34,16,68,16,8)
  p(1,'M-91 -37C-79 -121 75 -135 92 -37Q85 -22 0 -33Q-75 -23 -91 -37Z')
  detail(()=>{e(3,-43,-55,14,11,-32,0);e(3,5,-82,18,12,0,0);e(3,54,-54,11,10,0,0);r(4,-13,26,28,21,5)});face()
 })
 // 25–32 / expression and colour
 add('도서관장 우후','322442 8551AA FABC37 FFF0D1 D990C1 EFE2FB',[0,-25,1.48,'brow'],({p,e,l,r,feet,pair,face,detail})=>{
  feet(2,28,95);e(1,0,26,69,62);e(4,0,35,44,49)
  pair(()=>e(1,60,39,19,39,23))
  p(1,'M-72 -95L-31 -71Q0 -82 31 -71L72 -95L69 -18Q61 25 0 27Q-66 24 -69 -18Z')
  pair(()=>e(3,29,-25,32,36));e(3,0,-1,16,21,0,0)
  face();detail(()=>{for(let i=-1;i<=1;i++)l(`M${i*20-6} 46l6 6 6 -6`,3);l('M-13 64L-6 71L2 64M6 64L13 71L20 64',3)})
 })
 add('심해 관측원 망치','172844 36ADA9 FFF037 FFF6D5 146C81 D8F5E9',[0,-39,1.1,'wide'],({p,e,l,r,face,detail})=>{
  p(1,'M-33 -49Q-51 15 0 46Q54 89 109 36L124 -6L87 11L73 -7L68 36Q23 29 33 -49Z')
  p(4,'M-6 9Q-53 -8 -85 47Q-34 60 -6 9Z')
  p(1,'M-69 -64Q0 -51 69 -64C129 -113 136 25 69 -11Q0 -25 -69 -11C-136 25 -129 -112 -69 -64Z')
  e(2,0,-19,35,19,0,0);face()
  detail(()=>{l('M-36 -8l-6 8M-27 -6l-5 9M-18 -4l-4 8',2.6);e(3,-93,-60,6,3,0,0)})
 })
 add('빙하 요리사 무스','213050 6C99B9 F16B55 FFF5DA A6DBDC D4E8F7',[0,-10,1.22,'nose'],({p,e,l,r,pair,face,detail})=>{
  e(1,0,50,70,48);pair(()=>e(1,67,66,39,19,33));e(1,0,-7,75,66)
  p(3,'M-31 -59L-35 -77Q-67 -105 -25 -101Q1 -127 23 -101Q62 -107 36 -77L31 -59Z')
  r(2,-36,-73,72,16);pair(()=>{p(3,'M9 26L38 14L23 60Z');e(4,22,15,28,19)})
  detail(()=>pair(()=>l('M33 9l22 -5M34 16l21 2M34 23l16 7',2)));face()
 })
 add('축제 가면 탈리','311B43 FD593B FBC842 FFF3D1 158976 FBE0CE',[0,-16,.96,'mask'],({p,e,l,r,feet,pair,star,face,detail})=>{
  feet(0,25,98);p(4,'M-19 0H19L61 80Q0 95 -61 80Z')
  pair(()=>{p(1,'M41 -53Q99 -67 100 -10Q79 -15 54 17Z');l('M80 -19V15',4);e(2,80,22,13)})
  p(1,'M-70 -61Q0 -103 70 -61L58 0L0 50L-58 0Z')
  p(3,'M-59 -47L0 -36L59 -47L45 -2L0 28L-45 -2Z')
  star(2,0,-72,24);face();detail(()=>{star(3,0,66,12);pair(()=>l('M50 -58L39 -62M54 -52L45 -55',2.5))})
 })
 add('낮과 밤의 고양이 린','292244 7362C9 F4B930 FFF1CD FE855B E5DFFD',[0,-22,1.1,'whisker'],({p,e,l,star,feet,face,detail})=>{
  p(1,'M21 62Q99 86 89 26C81 -31 135 6 111 59Q91 105 5 87Z')
  feet(0,27,98);e(1,0,48,49,42);e(3,0,54,26,31)
  p(2,'M0 -71L-61 -103L-72 -23Q-70 27 0 31Q74 27 72 -23L61 -103Z')
  p(1,'M0 -71L61 -103L72 -23Q74 27 0 31Q-17 1 0 -12Q17 -43 0 -71Z')
  e(3,0,-7,18,15,0,0);face();detail(()=>{e(3,-31,-64,10,10,0,0);star(3,31,-64,12);star(4,0,51,11)})
 })
 add('먹빛 판다 묵점','202026 FFF9E9 FF493C FFF9E9 202026 E9E6DC',[0,-24,1.3,'mask'],({e,p,r,pair,feet,face,detail})=>{
  feet(0,32,95);e(0,0,37,61,54);e(1,0,41,43,44)
  pair(()=>{e(0,52,-72,24);e(0,51,44,18,32,-36)})
  e(1,0,-22,76,61);face()
  p(2,'M0 44L-29 30V57L0 48L29 57V30Z');detail(()=>e(2,0,45,8))
 })
 add('밤길 등불 루멘','1C254C 5268AE FFBC33 FFF6CF 8AA5DD D6E2F9',[0,-26,.97,'dot'],({e,p,r,pair,l,face,detail})=>{
  pair(()=>{
   p(1,'M12 0C61 -84 142 -94 114 -11Q106 22 61 28Q114 55 63 89Q17 89 9 44Z')
   e(4,71,-16,22,40,46);e(0,77,-24,15);e(3,78,-27,5,5,0,0)
   l('M16 -41Q12 -75 48 -96',6);e(2,48,-96,8)
  })
  e(0,0,36,31,55);e(2,0,41,25,39);e(3,0,43,15,23,0,0)
  e(3,0,-23,42,36);face();detail(()=>pair(()=>{e(4,60,53,9,14,-36,0);e(4,37,40,5,5,0,0)}))
 })
 add('딸기 정원사 달리','472437 E94E5B 328161 FFF0DA FFBF57 FAE3D6',[-70,3,.88,'dot'],({e,p,r,l,face,detail})=>{
  p(4,'M-103 1Q-98 83 -51 83H81Q129 84 115 65L14 27L-44 -6Z')
  l('M-91 -21L-109 -55M-65 -28L-64 -70',6);e(2,-110,-56,10);e(2,-64,-70,10)
  e(4,-70,0,39,38);face()
  p(1,'M-26 -35C-12 -87 90 -79 99 -16Q108 44 42 66Q-45 66 -26 -35Z')
  p(2,'M34 -62L1 -81L30 -78L41 -103L52 -80L83 -89L64 -63L80 -44L43 -56L16 -38Z')
  detail(()=>{for(let j=0;j<4;j++)for(let i=0;i<4;i++)e(3,-7+24*i+9*(j%2),-23+21*j,3,6,24,0);l('M-57 58H-29',3)})
 })
 // Plates and expression sheets
 const emotions=['기본','기쁨','놀람','걱정']
 const views={finish:'완성',shape:'형태',ratio:'비율',silhouette:'실루엣',emotion:'표정',flat:'배색',steps:'제작 과정'}
 const steps=['shape','silhouette','flat','finish']
 function panel(a,m){
  const d=a.design
  if(m==='ratio'){
   const [x,y,w,h]=a.box
   const k=Math.min(221/w,177/h)
   const dx=-(x+w/2)*k,dy=-(y+h/2)*k
   const W=w*k/2,H=h*k/2,line=d.face[1]*k+dy
   return `<g transform="translate(${dx} ${dy}) scale(${k})" opacity=".74">${figure(d)}</g>
   <rect x="-${W}" y="-${H}" width="${2*W}" height="${2*H}" fill="none" stroke="#28263b" stroke-width=".95"/>
   <path d="M-${W} 0H${W} M0 -${H}V${H}" stroke="#28263b" stroke-dasharray="3 3"/>
   <path d="M-118 ${line}H${W}" stroke="#c2340c" stroke-width="1.45"/>
   <g font-family="monospace" font-size="12" text-anchor="middle"><text y="${-H-8}">W ${w}</text><text y="${H+16}">W / H ${a.aspect}</text><text x="${W+17}" transform="rotate(90 ${W+17} 0)">H ${h}</text><text x="-138" y="${line+4}" fill="#ad270b">${a.eye}%</text></g>`
  }
  if(m==='emotion'||m==='steps'){
   const [x,y,s,type]=d.face
   const half=type==='wide'?116:Math.max(40,s*56)
   const box=m==='emotion'?[x-half,y-half*.66,half*2,half*1.35]:[-160,-128,320,256]
   return steps.map((step,i)=>{
    const x=i%2*158-157,y=Math.floor(i/2)*126-125
    const label=m==='emotion'?emotions[i]:(i+1)+'  '+views[step]
    return `<svg x="${x}" y="${y}" width="156" height="104" overflow="hidden" viewBox="${box.join(' ')}" preserveAspectRatio="xMidYMid ${m==='emotion'?'slice':'meet'}"><rect x="-400" y="-300" width="800" height="600" fill="${m==='emotion'?a.paper:step==='shape'?'#ecf3ff':step==='silhouette'?'#efefed':a.paper}"/>${figure(d,m==='emotion'?'finish':step,m==='emotion'?i:0)}</svg>
    <text x="${x+78}" y="${y+118}" font-family="sans-serif" font-weight="600" font-size="11" text-anchor="middle">${label}</text>`
   }).join('')
  }
  return figure(d,m)
 }
 function plate(a,m='finish',emotion=0,transparent=false){
  const bg=({shape:'#edf4ff',ratio:'#faf9f6',silhouette:'#f1f0ec',steps:'#fff',emotion:'#fff'})[m]||a.paper
  const title=a.subject+' · '+views[m]+(m==='finish'?' · '+emotions[emotion]:'')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-160 -128 320 256" width="960" height="768" class="chPlate" role="img" aria-label="${title}"><title>${title}</title>${transparent?'':`<rect x="-160" y="-128" width="320" height="256" fill="${bg}"/>`}${m==='finish'?figure(a.design,m,emotion):panel(a,m)}</svg>`
 }
 return {designs,views,emotions,steps,plate}
})()
