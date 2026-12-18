'use strict'
const gameArt=(()=>{
 const ink='#162139',paper='#FFF7DD',orange='#FF6138',yellow='#FFD44D',mint='#6BFFCF'
 const skies=[
  '81DADC FFF4C0 51AAA8 26687A','F6A773 FFE59A E86B57 75395C','9FA4ED F9D5FA 6D6CB1 3C427A','ADDFAC FFF1B7 60B193 28635F',
  'FDADB9 FFF0BE D97793 873E68','8EC8F7 F9F4CE 508CC9 304D92','FDCC60 FFF7CD DB803F 754147','253763 B8ECFA 3B5191 222D54'
 ].map(row=>row.split(' ').map(v=>'#'+v))
 const places=['청록 해협','노을 협곡','보랏빛 관측소','숲의 유적','분홍 구름항','푸른 빙벽','황금 사막','별빛 기지']
 const palette=n=>[...skies[(n-1)%8],ink,paper,orange,yellow,mint]
 const many=(num,fn)=>Array.from({length:num},(_,i)=>fn(i)).join('')
 const box=(x,y,w,h,col,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${col}"/>`
 const dot=(x,y,r,col)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`
 const path=(d,col,stroke='none',w=2)=>`<path d="${d}" fill="${col}" stroke="${stroke}" stroke-width="${w}"/>`
 const line=(d,col,w=2)=>path(d,'none',col,w)
 const g=(x,y,art,z=1)=>`<g transform="translate(${x} ${y}) scale(${z})">${art}</g>`
 const fade=(alpha,art)=>`<g opacity="${alpha}">${art}</g>`
 const txt=(x,y,t,size=18,col=paper,anchor='middle')=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${col}" font-weight="700" font-family="system-ui,sans-serif">${t}</text>`
 const ring=(x,y,r,col,w=3)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${col}" stroke-width="${w}" fill="none"/>`
 const plus=(x,y,col)=>line(`M${x-4} ${y}h8m-4 -4v8`,col,2)
 function sky(a){
  const [top,glow,mid,low]=a.colors,i=(a.no-1)%8
  const sx=[448,142,462,345,136,480,364,178][i],sy=115+i%3*14
  let art=box(0,0,640,360,top)+fade(.2,dot(sx,sy,86,glow))+dot(sx,sy,64,glow)
  if(i===2||i===7)art+=`<ellipse cx="${sx}" cy="${sy}" rx="112" ry="20" transform="rotate(-17 ${sx} ${sy})" fill="none" stroke="${paper}" stroke-width="5"/>`
  art+=fade(.76,many(23,k=>k%4?dot((k*107+i*13)%617,17+k*k%146,k%3===0?2:1,paper):plus((k*71+99)%635,59+(k*41)%103,paper)))
  art+=fade(.65,many(4,j=>g((j*186+23*i)%633-46,79+(31*j+i*9)%80,path('M0 0H16V-7H39V-16H75V-11H91V-4H137V0Z',glow)+box(106,5,54,3,glow))))
  art+=many(9,j=>g(j*88-32,254,path('M-100 0L-29 -66L-15 -66L14 -108L47 -57L67 -56L145 0Z',mid)+fade(.44,path('M14 -108L19 -61L42 -40L51 0H145L67 -56L47 -57Z',low)),.65+((j*13+i*7)%10)*.079))
  art+=box(0,238,640,122,mid)
  const pine=path('M0 -123L-23 -73H-12L-31 -35H-17L-42 0H42L17 -35H31L12 -73H23Z',low)
  const tower=box(-14,-116,28,116,low)+box(-23,-127,46,14,low)+box(-6,-151,12,24,low)+box(-2,-170,4,34,low)+dot(0,-170,5,orange)+box(-6,-100,12,8,glow)+box(-6,-80,12,8,glow)
  if([1,3,5].includes(i))art+=many(14,j=>g(j*54-15,268,pine,.48+((j*23+i)%9)*.1))
  else art+=g(i%2?522:88,250,tower,.85)+g(i%2?446:155,252,tower,.53)
  art+=path('M0 235L84 232L131 249H260L319 231L359 246L425 243L493 233L567 234L640 206V360H0Z',low)
  art+=fade(.34,many(26,j=>box((j*103)%635,257+j*19%96,6+j*9%40,3,glow)))
  art+=path('M0 273L32 304L54 298L74 335L111 349L167 345L201 360H0ZM640 257L609 298L606 326L572 319L496 360H640Z',ink)
  return art
 }
 function bot(z,active){
  return g(0,0,
   box(-17,-12,14,12,ink,4)+box(4,-12,14,12,ink,4)+
   box(-19,-35,38,26,ink,7)+box(-15,-33,30,19,orange,5)+box(-8,-26,15,7,ink,2)+box(-5,-24,8,3,mint)+
   box(-27,-33,11,20,ink,5)+box(-24,-29,5,9,yellow,2)+box(17,-33,11,20,ink,5)+box(20,-29,5,9,yellow,2)+
   line('M7 -61L14 -77',ink,4)+dot(14,-77,6,ink)+dot(14,-77,3,active?mint:orange)+
   box(-30,-65,60,38,ink,13)+box(-26,-61,52,29,paper,10)+box(-20,-56,40,21,ink,8)+
   box(-32,-54,7,18,ink,3)+box(25,-54,7,18,ink,3)+box(-30,-51,4,11,orange,2)+box(27,-51,4,11,orange,2)+
   (active?line('M-10 -44l4 -4 4 4M6 -44l4 -4 4 4',mint,3):box(-9,-51,5,11,mint,2)+box(7,-51,5,11,mint,2)),z)
 }
 function flag(x,y,z=1,on=false){
  return g(x,y,line('M0 0V-65',ink,6)+dot(0,-66,5,yellow)+path('M3 -63H39L29 -50L39 -37H3Z',on?mint:orange,ink,3)+line('M9 -52l5 5 8 -10',paper,3),z)
 }
 const gem=path('M0 -18L15 0L0 18L-15 0Z',yellow,ink,3)+path('M0 -12V0H-9Z',paper)
 const key=ring(-7,0,8,ink,9)+line('M0 0H17V7M9 0V5',ink,9)+ring(-7,0,8,yellow,5)+line('M0 0H17V7M9 0V5',yellow,5)
 const bolt=path('M0 -20L-14 4H-2L-6 19L16 -6H4L9 -20Z',yellow,ink,3)
 const pad=(x,y)=>g(x,y,box(-30,-9,60,11,ink,5)+box(-24,-7,48,6,yellow,3))
 const coord=(a,i)=>a.kind===0?[59+i*86,253-((i*7+a.no*3)%5)*8]:[124+i%5*98,143+Math.floor(i/5)*78]
 function actor(a,s,prev){
  const [x,y]=coord(a,s.pos),[px,py]=coord(a,prev?.pos??s.pos)
  const arc=a.kind===0&&s.pos>prev?.pos+1?73:9
  const points=many(9,i=>{
   const t=i/8
   return [(px-x)*(1-t),(py-y)*(1-t)-4*arc*t*(1-t)].join(' ')+';'
  }).slice(0,-1)
  const move=prev&&prev.pos!==s.pos?`<animateTransform attributeName="transform" type="translate" values="${points}" dur="${a.kind?'.2':'.32'}s" fill="freeze"/>`:''
  return g(x,y,'<g>'+move+bot(a.kind===0?.85:.66,s.win)+'</g>')
 }
 function platforms(a,s,prev){
  let out=''
  for(let i=0;i<=6;i++){
   const [x,y]=coord(a,i),n=a.no
   if(n===8&&!s.count&&i>0&&i<6&&s.pos!==i){
    out+=g(x,0,box(-39,176,78,134,ink,8)+txt(0,251,'?',32));continue
   }
   if(gameCore.missing(n,s,i)){
    if(n===6&&i===3)out+=`<rect x="${x-37}" y="${y}" width="74" height="22" stroke="${paper}" fill="none" stroke-width="3" stroke-dasharray="6 5"/>`
    continue
   }
   out+=g(x,y,path('M-39 0H39V33H28L21 51H5L-7 60L-28 48V37H-39Z',ink)+box(-33,11,66,18,a.colors[3],3)+box(-39,0,78,10,ink,2)+box(-36,1,72,6,mint,2)+box(-23,14,19,4,a.colors[2])+box(6,20,15,5,a.colors[2]))
   if(i===6)out+=flag(x+12,y,1.13,true)
   if(n===4&&i===2)out+=flag(x-27,y,.8,!!s.flag)
   if(n===3&&i===2&&!s.flag)out+=g(x,y-29,key)
   if(n===3&&i===4&&!s.flag)out+=g(x,y,box(-29,-95,58,95,ink,6)+box(-21,-89,42,89,a.colors[3])+g(0,-54,key))
   if(n===5&&i===2)out+=pad(x,y)+g(x,y-28,line('M-13 5L0 -7L13 5M-13 16L0 4L13 16',yellow,6))
   if(n===6&&i===1)out+=pad(x,y)+g(x,y-28,bolt)
   if(n===7&&[2,4,5].includes(i)&&!s.got.includes(i))out+=g(x,y-31,gem)
  }
  return out+actor(a,s,prev)
 }
 function board(a,s,prev){
  const n=a.no
  let out=''
  for(let i=0;i<15;i++){
   const [x,y]=coord(a,i),fog=n===10&&!s.visible.includes(i)
   let tile=box(-46,-43,92,74,ink,10)+box(-43,-41,86,62,fog?ink:a.colors[2],8)+box(-43,-41,86,55,fog?ink:a.colors[1],8)
   if(fog)tile+=txt(0,-6,'?',23,a.colors[2])
   if(!fog&&(gameCore.walls[n].includes(i)||n===13&&i===7&&!s.flag))tile+=box(-40,-56,80,69,ink,8)+box(-36,-53,72,42,a.colors[3],6)+box(-24,-5,48,5,a.colors[2],2)+(n===13&&i===7?g(0,-32,bolt,.83):'')
   if(n===12&&i===8)tile+=box(-24,-37,48,45,ink,4)+box(-19,-32,38,35,mint)
   if(n===11&&[6,8].includes(i))tile+=ring(0,-14,23,ink,6)+ring(0,-14,17,orange,6)+dot(0,-14,10,ink)
   if(n===13&&i===1)tile+=s.flag?dot(0,-13,17,mint):g(0,-14,bolt)
   if(n===14&&[6,7,13].includes(i))tile+=line('M-22 -27L-10 -14L-22 -1M-4 -27L8 -14L-4 -1M14 -27L26 -14L14 -1',a.colors[3],6)
   if(n===16&&[2,12].includes(i))tile+=dot(0,-14,22,ink)+txt(0,-5,s.count>(i===2?0:1)?'✓':i===2?'1':'2',25,yellow)
   if(n!==12&&i===9)tile+=flag(0,1,.83,true)
   out+=g(x,y,tile)
  }
  if(n===12){
   const [x,y]=coord(a,s.box)
   out+=g(x,y,box(-30,-53,60,59,ink,5)+box(-25,-49,50,46,yellow)+line('M-20 -42L20 -9M20 -42L-20 -9',orange,6))
  }
  return out+actor(a,s,prev)
 }
 function fight(a,s,prev){
  const n=a.no,warn=gameCore.danger(n,s),accent=n===24&&s.enemy<=2?orange:a.colors[2]
  const hp=(x,y,count,max,color)=>g(x,y,box(-5,-5,max*28+5,21,ink,4)+many(max,j=>box(28*j,0,23,11,j<count?color:'#43516E',2)))
  let art=path('M0 283L106 240H534L640 283V331H0Z',ink)+path('M0 287L108 246H531L640 287Z',a.colors[3])+box(0,286,640,7,mint)+many(10,j=>box(j*67,307,37,5,a.colors[3]))
  art+=g(142,271,bot(1.45,s.win))+hp(100,117,s.hp,3,mint)
  if(!s.win){
   const drone=path('M-33 -9L-100 -35L-86 8L-46 25H46L86 8L100 -35L33 -9Z',accent,ink,7)+box(-54,-44,108,92,ink,28)+box(-47,-38,94,61,accent,22)+box(-37,-23,74,33,ink,13)+dot(0,-6,12,orange)+dot(-4,-9,5,paper)+box(-22,30,44,9,yellow,3)+many(n%4+1,j=>box(j*12-6*(n%4),-54,6,13,ink,2))
   art+=g(471,195,drone,n===24?1.16:1)
   if(n===18&&!s.flag)art+=ring(471,191,106,mint,6)+fade(.22,dot(471,191,102,mint))
   if(warn)art+=g(320,157,path('M0 -38L40 30H-40Z',orange,ink,5)+txt(0,18,'!',42))
   if(n===21)art+=g(471,106,dot(0,0,23,ink)+(s.count===1||s.count===2?dot(0,0,14,paper)+dot(6,-5,13,ink):dot(0,0,15,yellow)))
   if(n===19)art+=many(2,j=>g(260+j*45,195,dot(0,0,21,ink)+(s.count>j?bolt:ring(0,0,12,paper))))
   if(n===23)art+=many(3,j=>g(259+j*48,166,dot(0,0,20,ink)+txt(0,7,s.count>j?'✓':j+1,20,yellow)))
   art+=hp(471-14*a.maxHP,68,s.enemy,a.maxHP,orange)
  }
  if(prev&&s.enemy<prev.enemy)art+='<g><animate attributeName="opacity" values="1;1;0" dur=".36s" fill="freeze"/>'+line('M186 210L441 191',yellow,13)+line('M186 210L441 191',paper,5)+g(460,195,path('M0 -50L10 -11L45 -29L21 3L51 6L6 14L-7 43L-14 9L-48 23L-23 -6L-42 -32L-8 -13Z',yellow))+'</g>'
  if(prev&&gameCore.danger(n,prev)&&s.hp===prev.hp)art+='<g><animate attributeName="opacity" values="1;1;0" dur=".5s" fill="freeze"/>'+line('M193 120Q271 200 193 276',mint,12)+'</g>'
  return art
 }
 function station(a,s,prev){
  const n=a.no
  const lens=ring(0,0,15,mint,5)+line('M13 13L24 24',paper,6)
  const mail=box(-19,-14,38,28,yellow,3)+line('M-14 -7L0 4L14 -7',ink,4)
  const check=path('M-16 4L-6 15L18 -15','none',mint,7)
  const cell=box(-14,-18,28,39,mint,4)+box(-6,-23,12,6,mint)+g(0,0,bolt,.65)
  const chip=box(-19,-16,38,32,paper,4)+box(-10,-9,20,18,orange)+many(3,i=>box(-14+i*12,-21,4,42,yellow))
  const radio=dot(0,0,5,mint)+line('M-9 -10Q-21 0 -9 10M9 -10Q21 0 9 10M-15 -17Q-34 0 -15 17M15 -17Q34 0 15 17',mint,3)
  const shape={
   25:[gem,lens,bolt],
   26:[path('M-21 -11L12 -19L23 12L-11 20Z',paper)+dot(-12,-6,3,ink)+dot(13,7,3,ink),cell,ring(-6,0,14,yellow,5)+ring(8,0,14,yellow,5)],
   27:[path('M-24 -15L-8 -21L9 -14L24 -20V15L9 21L-8 14L-24 20Z',paper)+line('M-8 -17V10M9 -11V16',orange,3),cell,chip],
   28:s.flag?[check,line('M-14 -14L14 14M14 -14L-14 14',orange,6),box(-17,-17,34,34,orange,5)]:[mail,txt(0,13,'?',42,yellow),box(-17,-17,34,34,orange,5)],
   29:[mail,lens,radio],30:[chip,bolt,radio],
   31:[ring(0,0,17,mint,6),path('M0 -19L21 16H-21Z',yellow),box(-17,-17,34,34,orange)],
   32:[bolt,line('M-15 -15L15 15M-15 15L15 -15M0 -21V21M-21 0H21',mint,4),radio]
  }[n]
  let out=box(31,99,578,198,ink,22)+box(38,107,564,182,a.colors[3],16)+box(46,115,548,166,ink,13)+g(111,246,bot(1.15,s.win))+box(72,253,78,5,mint,3)
  const names=gameCore.buttons(a,s)
  if(n===30)out+=line('M220 188H492',yellow,7)
  names.forEach((label,i)=>{
   const checked=s.got.includes(i+1)||n===25&&(i===0?s.count===2:i===1&&s.flag)||n===28&&s.count&&i===0&&!s.flag
   const color=checked?mint:n===30&&s.count<i?'#98A9BA':a.colors[1]
   const symbol=shape[i]
   const card=box(-60,-66,120,132,color,10)+box(-54,-60,108,80,ink,7)+g(-1,-20,checked?check:symbol,1.18)+txt(0,50,label,label.length>5?16:20,ink)+dot(-44,-50,10,orange)+txt(-44,-45,i+1,13,paper)
   const pop=prev&&s.turn!==prev.turn&&s.input===i+1?'<animateTransform attributeName="transform" type="translate" values="0 0;0 -10;0 0" dur=".28s"/>':''
   out+=g(238+i*136,198,'<g>'+pop+card+'</g>')
  })
  return out
 }
 function frame(a,s,mode='art',prev=null){
  let pic=sky(a)
  if(mode!=='bg')pic+=[platforms,board,fight,station][a.kind](a,s,prev)
  if(mode==='art'||mode==='grid'){
   pic+=g(22,17,box(0,0,192,44,ink,10)+dot(21,22,6,orange)+txt(39,29,gameCore.status(a,s),19,paper,'start'))
   pic+=g(483,17,box(0,0,135,44,ink,10)+txt(68,29,s.win?'CLEAR':s.lost?'RETRY':'TURN '+String(s.turn).padStart(2,'0'),20,s.win?mint:paper))
   if(s.win)pic+=many(18,j=>g(35+(j*117)%572,66+(j*71)%175,plus(0,0,j%2?yellow:paper),1.1))
  }
  if(mode==='grid'){
   pic+=fade(.58,line('M213 0V360M427 0V360M0 120H640M0 240H640',paper,2))
   const rect=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${orange}" stroke-width="3" stroke-dasharray="8 4"/>`
   pic+=rect(17,12,202,54)+rect(478,12,145,54)+[rect(15,143,610,132),rect(74,84,492,246),rect(65,70,525,212),rect(31,99,578,198)][a.kind]
  }
  return `<svg class="gmFrame" xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 640 360" role="img" aria-label="${a.subject} · ${gameCore.status(a,s)} · ${s.turn}턴" stroke-linecap="round" stroke-linejoin="round">${pic}</svg>`
 }
 return {palette,places,frame}
})()
