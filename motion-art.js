'use strict'
// One deterministic frame for gallery, player, comparison and high-resolution stills.
function drawMotion(canvas,a,f){
 const c=canvas.getContext('2d'),[bg,ink,accent,alt]=a.colors
 const {PI:P,sin,cos,abs,pow,max,min}=Math,T=P*2,t=f/120,u=t*T
 const clamp=x=>min(1,max(0,x)),r=(s,e,v=f)=>clamp((v-s)/(e-s)),smooth=x=>x*x*(3-2*x)
 const ease=(s,e,v=f)=>smooth(r(s,e,v)),gate=(s,e,k,l,v=f)=>ease(s,e,v)-ease(k,l,v)
 const loop=(n,fn)=>{for(let i=0;i<n;i++)fn(i)}
 const at=(x,y,fn,angle=0,sx=1,sy=sx)=>{c.save();c.translate(x,y);c.rotate(angle);c.scale(sx,sy);fn();c.restore()}
 const rect=(x,y,w,h,col,rad=0)=>{c.fillStyle=col;if(rad){c.beginPath();c.roundRect(x,y,w,h,rad);c.fill()}else c.fillRect(x,y,w,h)}
 const fill=col=>rect(0,0,960,540,col)
 const ellipse=(x,y,w,h,col,stroke=0)=>{c.beginPath();c.ellipse(x,y,w,h,0,0,T);c.closePath();paint(col,stroke)}
 const dot=(x,y,s,col,line=0)=>ellipse(x,y,s,s,col,line)
 const paint=(col,n)=>{if(n){c.strokeStyle=col;c.lineWidth=n;c.stroke()}else{c.fillStyle=col;c.fill()}}
 const path=(points,col,n=0,close=false)=>{c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(close)c.closePath();paint(col,n)}
 const cut=(x,y,w,h,fn)=>{c.save();c.beginPath();c.rect(x,y,w,h);c.clip();fn();c.restore()}
 const txt=(s,x,y,size,color=ink,weight=800,align='center',family='Arial',limit=920,stroke=0)=>{
  c.font=weight+' '+size+'px '+family+', "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
  c.textAlign=align;c.textBaseline='middle';c.fillStyle=color
  if(stroke){c.strokeStyle=color;c.lineWidth=stroke;c.strokeText(s,x,y,limit)}
  c.fillText(s,x,y,limit)
 }
 const label=(s,x,y,col=ink,align='left',sz=23)=>txt(s,x,y,sz,col,600,align,'monospace')
 const burst=(x,y,R,n,col,theta=0,ratio=.68)=>path(Array.from({length:n*2},(_,i)=>{
  const v=i*P/n+theta,d=i%2?R*ratio:R;return [x+d*cos(v),y+d*sin(v)]
 }),col,0,true)
 const arrow=(x,y,len,col,width=20)=>{
  const h=width*1.85
  path([[x,y],[x+len,y]],col,width)
  path([[x+len-h,y-h],[x+len,y],[x+len-h,y+h]],col,width)
 }
 const petals=(x,y,R,n,col,angle=0)=>loop(n,i=>at(x,y,()=>ellipse(R*.52,0,R*.48,R*.21,col),angle+i*T/n))
 const gradient=(x,y,X,Y,...cols)=>{const g=c.createLinearGradient(x,y,X,Y);cols.forEach((k,i)=>g.addColorStop(i/(cols.length-1),k));return g}
 const serif='Georgia, "Times New Roman"', mono='monospace'
 c.save();c.setTransform(canvas.width/960,0,0,canvas.height/540,0,0);c.lineJoin='round';fill(bg)
 switch(a.no){
 case 1:{
  const x=139+682*gate(6,51,66,111)
  txt('Tempo',475,150,250,ink,'italic bold','center',serif,867)
  loop(32,i=>rect(67+i*26.6,480,2,i%5?11:26,ink))
  loop(13,i=>{const h=(f-i*1.65+120)%120;dot(139+682*gate(6,51,66,111,h),376,84,ink,2.2)})
  dot(x,376,84,accent);at(x,376,()=>{dot(0,0,54,alt,3);dot(28,0,14,alt)},x/84)
  break}
 case 2:{
  const h=max(0,f-5)/30,s=.32+.68*(1-Math.exp(-4.8*h)*cos(18*h))-.68*ease(88,116)
  loop(5,i=>ellipse(480,270,450-i*38,230-i*22,alt,1.8))
  at(480,270,()=>{burst(0,0,201,17,ink,u/17,.76);txt('POP!',0,9,137,bg,900,'center','Arial',340,4)},-.14+.16*(s-1),s)
  label('02',32,39);label('ELASTIC',924,500,accent,'right')
  break}
 case 3:{
  const starts=[0,34,57,72,82,89,120],heights=[335,154,66,28,13,0]
  const i=starts.findIndex(v=>v>f)-1,q=r(starts[i],starts[i+1]),h=i===0?335*(1-q*q):heights[i]*4*q*(1-q)
  const x=105+750*t,stretch=1-.28*max(0,1-abs(f-starts[i])/3)*(i?1/i:0)
  txt('B O U N C E',480,232,137,ink,900,'center','Arial',880)
  rect(0,458,960,82,ink);loop(15,i=>rect(i*70,462,2,78,bg))
  ellipse(x,458,71-h*.105,12,alt)
  at(x,458-h-66*stretch,()=>at(0,0,()=>{dot(0,0,66,accent);ellipse(0,0,22,65,alt,4);path([[-65,0],[65,0]],alt,4)},x/66),0,1/stretch,stretch)
  break}
 case 4:{
  const x=275-107*gate(4,27,27,43)+1120*ease(27,53)-1120*(1-ease(66,93))*(f>=66)
  label('출발 신호',52,57);label('04 / GO',908,57,ink,'right');path([[52,93],[908,93]],ink,3)
  txt('GO',478,316,475,alt,900,'center','Arial',845)
  arrow(x-132,291,398,accent,60)
  loop(2,i=>path([[x+245+i*91,176],[x+360+i*91,291],[x+245+i*91,406]],accent,53))
  break}
 case 5:{
  loop(11,i=>{const v=(f-i*4+120)%120,h=74+326*gate(0,21,43,69,v)
   rect(36+81*i,481-h,75,h,gradient(0,481,0,481-h,accent,ink),38)
   dot(73.5+81*i,519-h,15,bg)})
  txt('WAVE',46,47,58,alt,900,'left');label('11 CHANNELS',919,48,alt,'right')
  break}
 case 6:{
  const x=200+560*gate(0,25,60,85)
  label('잔향',43,57);label('AFTER / IMAGE',916,57,ink,'right');rect(0,112,960,3,ink)
  loop(3,i=>{const h=f%60,dir=f<60?1:-1,d=max(0,h-15)/30
   const ang=dir*(.47*sin(P*r(0,15,h))+.55*sin(d*(10+i*2))*Math.exp(-2.2*d))
   at(x,113,()=>{rect(-2,0,4,138+82*i,ink);dot(0,138+82*i,48,[ink,accent,alt][i])},ang)})
  dot(x,113,18,ink);break}
 case 7:{
  const moon=()=>dot(360*cos(u),117*sin(u),35+10*sin(u),alt)
  at(480,267,()=>{loop(6,i=>ellipse(0,0,391-i*14,152-i*14,ink,1.7));if(sin(u)<0)moon();dot(0,0,198,accent);txt('Orbit',0,12,139,bg,'italic bold','center',serif);if(sin(u)>=0)moon()},-.34)
  label('공전',37,44);label('360°',919,501,ink,'right');break}
 case 8:{
  loop(30,i=>{const pts=Array.from({length:111},(_,j)=>[j*9-10,256+147*sin(j*.071-u-i*.06)+i*2.1+49*sin(j*.129+u-i*.1)])
   path(pts,i===29?ink:i%2?accent:alt,i===29?8:2.7)})
  txt('Trace',50,83,117,ink,'italic bold','left',serif);label('잔상 연구',906,502,ink,'right');break}
 case 9:{
  function scene(dark){
   const col=dark?ink:bg,fg=dark?bg:ink
   fill(col);txt(dark?'NIGHT':'DAY',480,320,280,fg,900,'center','Arial',854)
   dot(480,95,59,dark?alt:accent);if(dark)dot(501,74,52,col)
   loop(16,i=>rect(55+i*56,487,32,4,fg))
  }
  const x=960*gate(10,51,68,109)
  scene(false);cut(0,0,x,540,()=>scene(true));rect(x-3,0,6,accent);break}
 case 10:{
  const z=gate(9,47,73,111)
  txt('봄',480,294,341,ink)
  c.save();c.beginPath();c.arc(480,270,558*z,0,T);c.clip();fill(accent)
  loop(3,i=>petals(480,270,415-i*92,12,[ink,bg,alt][i],u/12+i*.22))
  dot(480,270,135,ink);txt('Bloom',480,280,82,bg,'italic bold','center',serif,239)
  c.restore();break}
 case 11:{
  const q=gate(10,51,72,113),w=302+376*q
  rect(480-w/2,119,w,302,ink,151-131*q)
  const x=482+138*q
  dot(x,119,21*q,bg);dot(x,421,21*q,bg)
  c.globalAlpha=q;txt('PASS',377,256,151,bg,900,'center','Arial',399);label('입장권   /   01',188,361,bg)
  loop(20,i=>rect(670+i*5,180,1+(i%3),180,bg))
  c.globalAlpha=1;dot(480,270,94*(1-q),accent);dot(480,270,34*(1-q),alt);break}
 case 12:{
  const sun=f>=60
  fill(sun?alt:bg)
  if(sun){dot(480,270,202,accent);loop(13,i=>rect(0,283+i*19,960,3+i*.7,alt))}
  else{dot(480,270,202,ink);loop(22,i=>dot(480,270,78+i*5.45,bg,1));dot(480,270,74,accent);at(480,270,()=>dot(25,0,12,ink),2*u)}
  label(sun?'SUNSET':'RECORD',45,48,ink);label(sun?'18  00':'SIDE A',911,490,ink,'right');break}
 case 13:{
  const w=cos(u),front=w>0
  ellipse(480,474,258*abs(w)+21,15,alt)
  at(480,258,()=>{rect(-303,-176,606,352,front?ink:accent,24)
   if(front){txt('앞',0,23,240,bg);label('A',-267,-136,bg)}
   else{burst(0,0,149,14,bg);txt('뒤',0,12,152,ink);label('B',-267,-136,ink)}
   rect(-303,-176,606,352,'rgba(0,0,0,'+(.36*(1-abs(w)))+')',24)
  },0,max(.012,abs(w)),1)
  break}
 case 14:{
  loop(10,i=>{const q=gate(0,24,60,84,f-i*3.5)
   cut(i*96,0,96,540,()=>{fill(bg);txt('CLOSE',480,288,285,ink,900,'center','Arial',881)})
   cut(i*96,0,96*q,540,()=>{fill(accent);txt('OPEN',480,288,318,alt,900,'center','Arial',884)})});break}
 case 15:{
  for(let i=-3;i<7;i++){
   const z=pow(2,2*t-i)
   at(480,270,()=>{rect(-480,-270,960,540,i%2?ink:bg)
    rect(-450,-240,900,480,i%2?accent:alt);rect(-442,-232,884,464,i%2?ink:bg)
    txt('INTO',0,-180,96,i%2?alt:accent)
   },0,z)
  }break}
 case 16:{
  fill(gradient(0,0,0,540,bg,alt));dot(672,197,128,accent)
  txt('저 너머',63,93,83,ink,800,'left')
  loop(3,i=>{const pts=Array.from({length:201},(_,j)=>{
   const v=j*T/200+u*(i+1)
   return [j*4.8,293+i*88+68*sin(v)+25*sin(2*v+.4)+12*sin(5*v)]})
   path([...pts,[960,550],[0,550]],[alt,accent,ink][i])})
  break}
 case 17:{
  ;['표면','위로'].forEach((s,i)=>{
   const v=gate(5,31,78,104,f-9*i),y=36+234*i
   cut(0,y,960,219,()=>txt(s,i?909:52,y+122+(1-v)*245,227,i?accent:ink,900,i?'right':'left'))
   rect(51,y+217,858,3,alt)
  })
  label('RISE',908,206,ink,'right');arrow(78,403,221,ink,18)
  break}
 case 18:{
  const step=87+109*gate(8,52,69,113)
  loop(5,i=>{const x=480+(i-2)*step
   rect(x,64,1,405,alt);dot(x,83,7,accent)
   txt('SPACE'[i],x,285,146,ink,500,'center',serif,92)})
  label('자간',43,500);label('+'+Math.round(step-87)+' PX',918,500,ink,'right')
  break}
 case 19:{
  loop(6,i=>{
   const y=267+111*sin(u-i*.85)
   loop(3,j=>txt('RIPPLE'[i],119+145*i,y+(2-j)*25,202,[alt,accent,ink][j],900,'center','Arial',151,4))
  });break}
 case 20:{
  const q=(1-cos(u))/2
  txt('볼륨',480,269,330,ink,300,'center','Arial',776,1+15*q)
  loop(36,i=>rect(46+i*24.4,461,18,33,i<q*36?accent:alt))
  label('WEIGHT',44,54);label(Math.round(100+800*q).toString(),914,54,ink,'right')
  break}
 case 21:{
  const a='0959',b='1000'
  loop(4,i=>{const x=66+201*i+(i>1?42:0),v=gate(4,26,65,87,f-7*(3-i))
   rect(x,99,184,335,ink,18)
   cut(x,108,184,315,()=>{txt(a[i],x+92,291-v*346,260,bg,700,'center',mono);txt(b[i],x+92,637-v*346,260,bg,700,'center',mono)})
   rect(x,266,184,6,alt)
  });dot(480,218,14,accent);dot(480,315,14,accent)
  label('정각',68,58);label('LOCAL TIME',895,488,ink,'right')
  break}
 case 22:{
  const index=Math.floor(f/40),v=ease(21,38,f%40)
  const chars='낮밤꿈낮'
  txt('도시의',49,290,194,ink,800,'left','Arial',551)
  rect(623,114,290,310,accent,25)
  cut(623,114,290,310,()=>{loop(2,i=>txt(chars[index+i],768,287+(i-v)*312,226,bg))})
  rect(53,423,535,4,alt);label('CITY / 0'+(index+1),58,129)
  break}
 case 23:{
  const s='ROTATE   •   ROTATE   •   '
  loop(s.length,i=>at(480,270,()=>txt(s[i],0,-216,54,ink,800),i*T/s.length+u/2))
  at(480,270,()=>{burst(0,0,155,10,accent,0,.53);dot(0,0,53,alt)},-u/2)
  break}
 case 24:{
  const i=Math.floor(f/30),q=ease(0,8,f%30)
  const word=['더','크게','더','LOUD'][i],col=[ink,accent,ink,alt][i]
  txt(word,480,290,[179,302,388,430][i]*(.8+.2*q),col,900,'center','Arial',910)
  loop(4,j=>rect(41+j*222,493,207,11,j===i?col:ink+'42'))
  break}
 case 25:{
  const shape=new Path2D('M 84 348 C 350 298 393 -50 258 92 C 158 205 158 443 354 360 C 499 301 399 151 341 278 C 279 424 493 362 550 294 C 609 211 508 161 480 278 C 446 418 603 352 656 251 L 576 467 C 696 117 817 204 746 323 C 707 397 601 319 848 269')
  c.lineCap='round';c.lineWidth=22;c.setLineDash([2899,3200]);c.lineDashOffset=2899*(1-ease(0,78))-2899*ease(92,120)
  c.strokeStyle=ink;c.stroke(shape);c.setLineDash([]);dot(893,260,18*gate(66,80,92,110),accent)
  label('L O O P    S T U D I O',915,54,alt,'right');break}
 case 26:{
  const q=gate(55,74,83,102)
  loop(8,i=>{const v=gate(1,31,76,104,f-i*2)
   at(480-205*q,270,()=>{rect(15+191*(1-v),-31,164,62,i%2?ink:accent,31)},i*P/4+(1-v)*P*.75)})
  c.globalAlpha=q;txt('Forma',495,281,133,alt,800,'left','Arial',404);c.globalAlpha=1
  break}
 case 27:{
  const beat=f%15
  loop(23,i=>{
   const h=30+pow(1-((beat+i%4*2)%15)/15,2)*(301+95*sin(i*2+u))
   rect(41+38.5*i,270-h/2,29,h,i%5?ink:accent,14)
  })
  label('120 BPM',40,48,alt);label('0'+(1+Math.floor(f/15))+' / 08',918,490,alt,'right')
  break}
 case 28:{
  txt('출근길',50,82,66,ink,900,'left');label('MODES   /   %',909,80,ink,'right')
  ;[48,32,20].forEach((n,i)=>{
   const w=n*11.5*gate(4,39,81,108,f-5*i),y=186+i*115
   txt(['지하철','버스','도보'][i],51,y,39,ink,700,'left')
   rect(211,y-42,564,84,ink+'13');rect(211,y-42,w,84,[accent,ink,alt][i])
   label(Math.round(w/11.5)+'%',910,y,ink,'right',46)
  });break}
 case 29:{
  const q=gate(16,43,77,104)
  c.globalAlpha=q;fill(ink);c.globalAlpha=1
  const x=340+280*q
  rect(220,148,520,244,ink,122);c.globalAlpha=q;rect(220,148,520,244,bg,122);c.globalAlpha=1
  dot(x,270,103,accent);dot(x+34,240,83*q,bg)
  if(q>.5)loop(3,i=>burst(x-41+i*45,221+(i%2)*44,9,4,alt))
  label(q>.5?'NIGHT MODE':'LIGHT MODE',480,454,q>.5?bg:ink,'center',26)
  break}
 case 30:{
  const rows=['11000000011','11100000111','11110001111','11011011011','11001110011','11000100011','11000000011','11000000011','11000000011']
  rows.forEach((row,j)=>[...row].forEach((cell,i)=>{
   if(cell==='0')return
   const k=j*11+i,v=gate(0,36,70,104,f-(k%9)*2)
   const x=480+(i-5)*48*v+410*cos(k*9.8)*(1-v),y=270+(j-4)*48*v+229*sin(k*2.5)*(1-v)
   dot(x,y,7+15*v,[ink,alt,accent][(i+j)%3])
  }));label('M  /  01',38,40);break}
 case 31:{
  at(480,270,()=>{loop(3,j=>{const y=(j-1)*190
   rect(-800,y-90,1600,180,[accent,ink,alt][j])
   loop(6,i=>{const x=(i-2)*540-540*(j===1?1-t:t)
    txt('NEXT',x,y+10,129,bg,900,'left','Arial',342);arrow(x+378,y,104,bg,18)
   })})},-.157);break}
 case 32:{
  const w=326+302*gate(3,36,65,99),h=181+177*gate(29,59,89,119)
  rect(0,0,w,h,ink);rect(w,0,960-w,h,accent);rect(0,h,w,540-h,alt)
  cut(0,0,w,h,()=>txt('SYN',w/2,h*.56,h*1.02,bg,900,'center','Arial',w-32))
  cut(w,h,960-w,540-h,()=>txt('C',w+(960-w)/2,h+(540-h)*.55,(540-h)*1.05,ink))
  cut(w,0,960-w,h,()=>{loop(14,i=>ellipse((960+w)/2,h/2,18+i*23,12+i*13,ink,5))})
  cut(0,h,w,540-h,()=>{at(w/2,(h+540)/2,()=>{burst(0,0,193,16,bg,0,.27)},u/4);label('LIVE',20,h+31,ink)})
  break}
 }
 c.restore()
}
