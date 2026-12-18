'use strict'
const animArt=(()=>{
 const palettes=['9BDBEC FFF2C7 74B8B8 407E80','FFE1A5 FFFFDD F49B65 C65449','F8AAB0 FFF1D6 CD7490 824B73','B7DCC2 FFF5CD 6CA695 23636B','FE9566 FFDE90 C45049 763854','354577 A1D7EF 425F91 263760'].map(row=>row.split(' ').map(c=>'#'+c))
 const ink='#20223D',fur='#FFF2D6',red='#FF492E',coat='#3261B5',gold='#FFBD3E'
 const names={bay:'등대와 수평선이 보이는 방파제',station:'큰 유리창이 반복되는 역 대합실',city:'옥상과 급수탑이 겹친 시가지',hill:'완만한 언덕이 이어지는 들길',pine:'침엽수와 먼 산이 겹친 숲길'}
 function paint(n,p,f){
  if(n===31&&f>=36)return palettes[0]
  if(n!==32)return palettes[p]
  const i=f<36?0:4,j=f<36?4:5,t=f<36?f/36:(f-36)/35
  return palettes[i].map((v,k)=>'#'+[1,3,5].map(x=>Math.round(parseInt(v.slice(x,x+2),16)*(1-t)+parseInt(palettes[j][k].slice(x,x+2),16)*t).toString(16).padStart(2,'0')).join(''))
 }
 const clamp=t=>Math.max(0,Math.min(1,t))
 const tau=Math.PI*2,s=Math.sin,c=Math.cos
 const linear=(f,l,r)=>clamp((f-l)/(r-l)),ease=t=>t*t*(3-2*t)
 const round=x=>Math.round(x*100)/100
 function pose(n,frame){
  const f=n===8?frame-frame%2:frame
  const E=(l,r)=>ease(linear(f,l,r)),pulse=(center,width)=>Math.exp(-(((f-center)/width)**2))
  const path=(...pairs)=>{
   let v=pairs[1]
   for(let i=2;i<pairs.length;i+=2)v+=(pairs[i+1]-pairs[i-1])*E(pairs[i-2],pairs[i])
   return v
  }
  let x=320,y=0,bend=0,head=0,tail=0,wind=n===19?0:5*s(f*.19),ear=0,sy=1,zoom=1,camX=0,camY=0,pan=0,eye=1,gaze=.46,look=0,smile=.6,brow=0,mouth=0,width=1,blush=.27,hand=15,arm=-16,feet=[[14,0],[-14,0]],focus=160
  function cycle(period,stance,stride,lift,run=false){
   const phase=(f%period)/period,step=(phase*2)%1
   feet=[phase,(phase+.5)%1].map(u=>{
    if(u<stance)return [stride*(.5-u/stance),0]
    const v=(u-stance)/(1-stance)
    return [stride*(ease(v)-.5),lift*s(Math.PI*v)]
   })
   hand=12-51*c(phase*tau)
   arm=-12+51*c(phase*tau)
   bend=run?16:5
   y=run?-7+16*step*(step-.66): -4*s(tau*step)
   pan=stride*f/(period*stance)
   tail=11*s(phase*tau-.6)
   wind+=run?8*s(f*.6):4*s(f*.2)
   if(run){brow=.6;smile=0}
  }
  function jump(l,r,h){
   const t=linear(f,l,r)
   y=4*t*(1-t)*h
   const k=s(Math.PI*t)
   feet=[[14+19*k,10*k],[-14-18*k,18*k]]
   hand=15+101*k;arm=-14-86*k;tail=22*s(t*tau)
  }
  if(n>=17&&n<=24){zoom=n===18||n===24?2.45:n===20||n===21?1.58:1.84;focus=153;gaze=0;smile=0}
  switch(n){
   case 1:
    jump(19,44,68);sy=path(0,1,14,.7,19,1.16,30,1,42,1.1,44,.69,52,1.06,61,1)
    eye=1-pulse(44,2);mouth=.64*pulse(31,6);break
   case 2:
    jump(25,51,72);x=180-28*E(0,19)+288*linear(f,25,51);if(f<25)feet=[[14+180-x,0],[-14+180-x,0]]
    bend=path(0,0,19,-19,25,20,43,11,52,17,65,0)
    sy=1-.26*pulse(19,5)-.23*pulse(52,4);hand-=74*pulse(19,6);ear=-20*pulse(19,6);brow=.55;break
   case 3:{
    cycle(12,.34,46,30,true);const u=E(25,34),t=Math.max(0,f-34)
    x=125+9*Math.min(f,25)+43*(1-(1-linear(f,25,34))**2)
    pan=0;bend*=1-u;y*=1-u;hand=hand*(1-u)+u*26;arm=arm*(1-u)-u*20
    feet=feet.map(([dx,h],i)=>[dx*(1-u)+(i?-19:19)*u,h*(1-u)])
    wind=wind*(1-u)+51*s(t*.19)*Math.exp(-t*.065)
    tail=tail*(1-u)+48*s(t*.21)*Math.exp(-t*.068);break}
   case 4:hand=10+125*(E(10,38)-E(55,71));smile=E(10,38);zoom=1.33;break
   case 5:hand=path(0,14,15,133,26,66,37,133,48,66,60,17);head=9*s(f*tau/22);zoom=1.32;break
   case 6:head=path(0,0,13,0,21,31,30,6,40,18,50,14);eye=1+.4*pulse(20,7);mouth=.4*E(13,20);zoom=1.48;break
   case 7:y=path(0,0,18,6,44,-3,62,0);feet=[[14,-y],[-14,-y]];ear=34*pulse(28,4);zoom=1.26;break
   case 8:case 9:case 26:cycle(24,.5,48,19);x=290;break
   case 10:case 25:case 31:cycle(12,.34,54,37,true);x=n===25?142+98*E(0,15)+57*linear(f,15,51)+92*E(51,71):285;pan-=x-285;if(n===31&&f>=36){smile=1;brow=0}break
   case 11:cycle(36,.55,45,31);bend=17;sy=.88;hand=74;arm=48;gaze=s(f*.16);smile=0;break
   case 12:cycle(36,.5,38,14);bend=-6+6*c(f*tau/36);y*=1.9;ear=21;hand=40;arm=-37;smile=-.55;break
   case 13:{
    const u=f%18,v=u<8?u/8:(u-8)/10,k=4*v*(1-v)
    y=k*(u<8?17:43);pan=f*3;hand=58+k*54;arm=-hand;mouth=.76
    const b=u<8?0:ease(v)
    feet=[[10-24*b,4*k],[-14+24*b,21*(1-b)+11*k]]
    if(f%36>=18)feet.reverse()
    break}
   case 14:{
    cycle(12,.34,46,28,true);pan=0;x=122+8*Math.min(f,24)+96*(1-(1-linear(f,24,48))**2)
    const h=E(18,24)-E(48,61)
    bend=16*(1-E(16,24))-23*h
    if(f>=24){y=0;feet=[[15+25*h,0],[-15+18*h,0]];hand=15+86*h;arm=-17-84*h;mouth=.67*h;eye=1+.3*h;brow=0}
    break}
   case 15:{
    if(f<18)cycle(24,.5,48,18)
    pan=0;x=180+5*Math.min(f,18)+45*E(19,37)+12*E(37,56)
    if(f>=18){
     const r=path(18,0,27,1,37,.68,56,0)
     bend=35*r;hand=14+97*r;arm=-16-80*r;y=-12*r;head=-9*r
     feet=[[15+26*pulse(37,6),16*pulse(29,5)],[270-x-7+45*E(37,56),12*pulse(46,5)]]
     mouth=.8*r;smile=E(38,52)
    }break}
   case 16:jump(17,47,74);x=197+255*linear(f,17,47);if(f<17)feet=[[14,0],[-14-23*(1-E(0,16)),16*pulse(8,4)]];sy=1-.17*pulse(15,3)-.19*pulse(51,4);smile=E(47,56);brow=1-smile;break
   case 17:gaze=-1+2*E(10,14);look=-1+2*E(15,20);bend=-5+10*E(20,30);smile=E(30,49);break
   case 18:eye=1-E(18,20)+E(22,27);brow=.72*(1-E(18,29));smile=E(28,45);break
   case 19:gaze=E(7,13);y=13*pulse(37,3);eye=1+.55*E(32,37)-.39*E(39,52);mouth=.85*E(32,37)-.45*E(39,52);bend=-9*pulse(37,4);break
   case 20:gaze=-E(4,12)+1.83*E(48,57);head=-16*E(13,27);y=-10*E(14,27);blush=.19+.74*E(22,40);smile=.74;break
   case 21:{
    const h=E(18,29)-E(54,58);brow=1.4*E(4,15);hand+=50*h+110*E(54,58);arm=-hand
    y=-12*h+(f>=43&&f<56?2*s(f*2):0);smile=-.85;mouth=E(54,57);break}
   case 22:y=8*pulse(30,4)+5*pulse(47,4)-9*E(49,63);brow=-1;smile=-1;ear=21;head=-10*E(45,63);break
   case 23:{
    const h=pulse(14,5)+.8*pulse(30,4)+.56*pulse(43,4)
    y=h*12;head=-10*h;eye=1-E(6,12)+E(44,53);mouth=h;smile=1;break}
   case 24:mouth=path(0,0,9,.62,15,0,19,.74,27,.12,36,1,43,.15,51,.85,61,0);width=path(0,1,9,.42,16,1,36,1.15,51,.83);brow=-.54;smile=E(53,63);break
   case 27:zoom=1+1.35*E(14,65);hand=15+41*E(0,14);eye=1+.32*E(14,30);smile=0;break
   case 28:zoom=2.32-1.32*E(12,71);head=-13*E(0,15);ear=24*E(0,33);smile=-.7;hand=57-44*E(4,32);break
   case 29:{const t=f-22,u=t<0?0:Math.exp(-t*.15)
    zoom=1.09;focus=180;camX=9*u*c(t*2.6);camY=11*u*s(t*2.8)
    y=65*(1-linear(f,0,22)**2)+9*pulse(30,3);sy=1-.29*pulse(23,2);eye=1-pulse(22,3);break}
   case 30:hand=path(0,15,14,72,27,132,35,83,44,121,52,98,63,15);break
   case 32:head=12*E(8,32)-16*E(48,67);eye=1-E(53,65);ear=21*E(50,69);break
  }
  // Keep planted feet at the ground line while the pelvis bobs.
  if([3,8,9,10,11,12,14,15,25,26,31].includes(n)){
   feet=feet.map(([dx,lift])=>[dx,lift-y])
  }
  return {f,x,y,bend,head,tail,wind,ear,sy,zoom,camX,camY,pan,eye,gaze,look,smile,brow,mouth,width,blush,hand,arm,feet,focus}
 }
 const path=(d,fill,stroke='none',w=2)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
 const e=(x,y,w,h,col)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${col}"/>`
 const box=(x,y,w,h,col,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}" rx="${r}"/>`
 const g=(x,y,d,angle=0,scale=1)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${d}</g>`
 const fade=(o,d)=>`<g opacity="${clamp(o)}">${d}</g>`
 const line=(d,col,w=2)=>path(d,'none',col,w)
 const times=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('')
 function scene(a,p,front){
  const {f,pan}=p,n=a.no,loc=n===31&&f>=36?'bay':a.loc
  const [sky,sun,far,near]=paint(n,a.tone,f)
  const strip=(w,rate,art)=>times(Math.ceil(640/w)+2,i=>g((i-1)*w-((pan*rate%w+w)%w),0,art))
  if(front){
   if(n===26)return strip(720,1.8,path('M682 0H716L710 360H682L688 92L605 12L612 0L689 49Z',ink)+path('M0 360Q82 280 102 338L139 311L126 360Z',ink))
   if(n===31&&f>=21&&f<=51){
    const x=640-1480*linear(f,21,51)
    return g(x,0,box(0,0,840,360,ink)+box(18,0,5,360,near)+box(798,0,24,360,near))
   }
   return ''
  }
  const light=n===30||n===32
  const yy=n===32?55+f*3:n===30?178:82
  let out=box(0,0,640,360,sky)+e(light?320:491,yy,n===30?141:47,n===30?141:47,sun)
  if(a.tone===5&&n!==31||n===32)out+=fade(n===32?(f-42)/25:1,times(38,i=>e(i*163%640,i*i*19%163,1+i%2,1+i%2,fur)))
  out+=fade(.52,strip(660,.085,path('M32 91Q54 77 77 80Q126 34 169 83L223 91ZM219 128Q248 97 292 118L345 128ZM446 130Q469 114 519 120Q551 88 601 123L642 130Z',sun)))
  out+=strip(690,.15,path('M0 196L71 154L100 166L173 123L233 184L349 169L396 146L434 169L519 144L616 186L690 196V302H0Z',far))
  if(loc==='bay'){
   out+=box(0,205,640,93,near)+strip(690,.55,path('M0 218L44 197L91 195L123 181L189 197L203 216Z',near)+g(116,196,path('M-19 0L-11 -85H11L19 0Z',fur)+path('M-14 -54H14L16 -35H-16Z',red)+box(-14,-110,28,26,ink)+box(-9,-105,18,14,sun)+path('M-22 -110L0 -128L22 -110ZM-21 -86H21V-81H-21Z',ink)))
   out+=fade(.55,strip(320,.8,times(10,i=>box(25*i,213+i*i%44,13+8*(i%4),2,sun,1))))
  }
  if(loc==='city'||loc==='station'){
   out+=strip(640,.55,times(8,i=>{const y=150+(17*i)%60
    return g(80*i,y,box(0,0,82,148,near)+box(9,-14,18,14,near)+fade(.58,times(4,j=>box(9+16*j,14,7,13,sun))))})+
    g(90,144,path('M-24 51L-19 -9H19L27 51M-19 21L23 50M18 21L-21 50','none',ink,4)+box(-26,-36,52,55,ink,3)+path('M-33 -35L0 -54L33 -35Z',ink)+box(-22,-28,3,38,near)))
   if(loc==='station')out+=strip(220,1,box(0,0,18,282,ink)+box(0,198,221,7,ink)+box(0,0,221,22,ink)+path('M0 82L45 22H69L0 128Z',ink)+fade(.17,path('M33 197L119 22H161L74 197ZM84 197L171 22H181L94 197Z',fur)))+box(0,245,640,29,ink)
  }
  if(loc==='pine'||loc==='hill'){
   out+=strip(640,.55,path('M0 209Q118 151 326 212Q470 253 640 209V315H0Z',near)+(loc==='pine'?times(11,i=>g(i*60,242,path('M0 -170L-27 -99L-16 -99L-39 -43H-24L-51 0H51L24 -43H39L16 -99H27Z',near),0,.55+i*19%9/10)):times(6,i=>g(i*115,222,box(-3,-40,6,45,near)+e(0,-49,17,29,near)))))
   out+=strip(640,.83,path('M0 236Q98 281 247 233T640 236V311H0Z',far))
  }else if(loc!=='station')out+=strip(126,.94,box(0,231,127,6,ink)+box(16,231,7,44,ink))
  out+=box(0,266,640,94,far)+box(0,266,640,6,sun)+box(0,324,640,36,near)
  out+=strip(148,1,path('M0 285H26L21 288H-5ZM89 305H143L138 308H84Z',near)+path('M71 325L55 351H16L35 325Z',far))
  if(n===15)out+=path('M278 285L283 273L296 275L300 285Z',ink)
  if(n===16)out+=e(329,285,90,12,near)+e(332,283,78,8,sky)+e(327,282,41,1,fur)
  return out
 }
 function fox(n,p,mode){
  const {f,x,y,bend,head,tail,wind,ear,sy,eye,gaze,look,smile,brow,mouth,width,blush,hand,arm,feet}=p
  const rig=mode==='rig',dark=n===30&&!rig
  const k=rig?'#3159C4':ink,b=dark?ink:coat,r=dark?ink:red,h=dark?ink:fur,yellow=dark?ink:gold
  const limb=(d,w,col,tipX,tipY)=>rig?line(d,k,4)+e(tipX,tipY,6,6,red):line(d,k,w+5)+line(d,col,w)
  const legs=feet.map(([dx,lift],i)=>{
   const ax=i?-10:10,ay=-48,fy=-9-(lift/sy),fx=dx*sy
   const knee=(ax+fx)/2+9+lift*.32
   const d=`M${ax} ${ay}L${knee} ${(fy+ay)/2-3}L${fx} ${fy}`
   return limb(d,13,b,fx,fy)+(rig?'':g(fx,fy,path('M-9 -5L7 -7L10 -3Q24 -2 22 7H-9Z',k,k,3)+box(-6,3,25,3,yellow)))
  }).reverse().join('')
  const plume=g(-10,-52,rig?line('M0 0Q-73 15 -105 -33',k,4):path('M0 0Q-26 -12 -44 -13Q-88 -14 -110 -43Q-106 25 -48 24Q-15 19 0 0Z',h,k,3)+path('M-106 -34Q-104 -12 -87 3L-83 -3L-73 -1L-80 -12Q-93 -19 -106 -34',b),tail)
  function sleeve(side,angle){
   let dx=side*22+52*s(angle*tau/360),dy=-36+52*c(angle*tau/360)
   if([4,5,30].includes(n)&&side===1)dx+=13*clamp(angle/110)
   if(n===20||n===12){dx=side*(n===12?34:9);dy=n===12?-11:-18-12*ease(linear(f,12,26))}
   const d=`M${side*21} -36Q${side*33+(dx-side*22)*.5} ${(-36+dy)/2+8} ${dx} ${dy}`
   return limb(d,16,b,dx,dy)+(rig?'':e(dx,dy,11,11,k)+e(dx,dy,8,8,yellow))
  }
  const scarf=g(-16,-44,rig?line('M0 0Q-53 -21 -110 0',k,3):path(`M0 0Q-34 -17 -60 ${-4-wind*.38}T-113 ${-6-wind}L-100 ${7-wind}L-115 ${17-wind}Q-97 ${25-wind} -62 ${13-wind*.4}T0 16Z`,r,k,3))
  let body=rig?line('M0 0V-82M-21 -36H21',k,4)+e(0,0,7,7,red):path('M-21 -47Q-34 -27 -31 5Q-8 13 30 5Q32 -17 22 -46Z',b,k,3)+line('M4 -31V7',k)+line('M-23 -32L23 0',k,6)+box(-30,-51,60,20,k,10)+box(-27,-48,54,14,r,8)
  if(n===12)body+=box(-40,-32,80,50,k,7)+box(-37,-29,74,44,yellow,5)+path('M-36 -28L0 0L36 -28',yellow,k,3)
  const ears=[-1,1].map(i=>g(i*28,-23,path('M-18 0Q-13 -30 0 -47Q13 -36 17 5Z',rig?'none':h,k,3)+(rig?'':path('M-8 -7L0 -33L7 -6Z',r)),i*(18+(n===7&&i===-1?0:ear)))).join('')
  let face=ears+(rig?e(0,0,53,40,fur)+line('M-51 0H51M0 -38V38',k,2)+line('M0 0L35 -14',red,4):path('M-49 -9Q-45 -41 0 -40Q46 -41 48 -9L58 6L48 5L55 16Q0 55 -55 16L-48 6L-58 7Z',h,k,3))
  if(!rig&&!dark){
   const eyes=[-1,1].map(i=>{
    const x=i*20
    return fade(blush,e(i*33,12,10,5,red))+
     (eye>.19?e(x,1,7,10*eye,ink)+e(x+3*gaze,1,2.9,4*eye,fur):line(`M${x-7} 1q7 -6 14 0`,k,3))+
     line(`M${x-7} ${-15+4*i*brow}l14 ${-8*i*brow}`,k,3)+
     (n===22&&f>=16?e(x,11+((f-16)%23)**2*.19,3,5,'#52C5FF'):'')
   }).join('')
   face+=g(look*8+3,0,eyes+path('M-6 6Q0 3 6 6Q2 16 -6 6',k)+
    (mouth>.08?e(0,19,9*width,8*mouth,k)+e(0,19+3*mouth,5*width,3*mouth,red):line(`M-7 18q7 ${8*smile} 14 0`,k,2.7)))
  }
  if(rig)face+=`<ellipse rx="53" ry="40" stroke="${k}" stroke-width="3" fill="none"/>`
  const top=scarf+body+sleeve(-1,arm)+sleeve(1,hand)+g(0,-83,face,head)
  return g(x,285-y,plume+legs+g(0,-45,top,bend),0,`${1/sy} ${sy}`)
 }
 function frame(a,f,mode='art'){
  const p=pose(a.no,f),n=a.no
  const cam=art=>g(320+p.camX,180+p.camY,g(-320,-(180+(p.focus-180)*(p.zoom-1)/p.zoom),art),0,p.zoom)
  let pic=mode==='rig'?box(0,0,640,360,'#F9F7F1')+line('M0 285H640',ink):scene(a,p,false)
  if(mode!=='bg'){
   pic+=fade(.28,e(p.x,286,Math.max(22,66-p.y*.45),7,ink))
   if(mode==='onion')pic+=fade(.27,fox(n,pose(n,Math.max(0,f-5)),'art'))+fade(.24,fox(n,pose(n,Math.min(71,f+5)),'art'))
   pic+=fox(n,p,mode)
   if((n===14&&f>=24&&f<48)||(n===29&&f>=22&&f<38))pic+=fade(1-(f-(n===14?24:22))/24,times(6,i=>e(p.x+(i%2&&n===29?1:-1)*(55+i*11),280-i*i,10-i,6,fur)))
  }
  if(mode!=='rig')pic+=scene(a,p,true)
  return `<svg class="anFrame" xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 640 360" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${a.subject} · ${f}F">${cam(pic)}</svg>`.replace(/-?\d+\.\d{3,}/g,num=>round(+num))
 }
 return {frame,pose,paint,names,palettes,ink,fur,red,coat,gold}
})()
