'use strict'
// Palette indices 0–15 are opaque. Index 16 is empty on the sprite layer.
const pixelArt=(()=>{
 const W=96,H=64,empty=16
 const palettes=[
 '17223C 253555 30527C 3881A5 52AEC0 79D9D3 B8F1DF F1FFDE 353A76 4A78C4 87D9FC 993A4C E35B39 FF9952 FFDA65 FFF8E4',
 '201735 3C2250 67335F 9A4665 D36165 F99568 FFC77E FFE8A1 2D3055 566499 8DA4D5 812D5F DD4253 FF8C48 FFDD6B FFF8DB',
 '272044 4C3467 765083 AD6590 DD8294 F7ABA2 FFD3A8 FFE8C6 273968 4079A1 85DAD4 933860 D94B5E FF8353 FFDC74 FFFFF0',
 '0D2634 153D48 1C5A5D 2C7E6D 5A9F6B 92C774 CFE591 F6F0B3 29395C 47669B 84C9DA 9C3540 EC5639 FF9E42 FFE173 FFF8D7',
 '1C1833 2F2454 443470 5E459A 8362B1 B680C5 ECB1DC FFD9DF 25456B 3782A7 79DACC 902D68 D54E7A FE9865 FFE673 FFF9E4',
 '161C39 233059 374A85 485FAD 6286D2 8CB9E8 B0DBF2 DFF8F5 3B3370 6366B3 8CD6E9 803A62 E55261 FF9B71 FFD478 FFFBF1',
 '282137 48304B 754159 AF5853 DB7653 F0A14F F8C960 FDE49B 144359 207974 66CDA0 993154 DA4342 FF874B FFDF71 FFF8D7',
 '100F2E 191942 222863 303D91 3664AC 4597C0 73DCD0 C4FFE6 43347A 805AD0 C393E2 8F2E6C E44370 F88B63 FFDB82 FFF7DC'
 ].map(s=>s.split(' ').map(v=>'#'+v))
 const hash=(x,y)=>((x*131+y*167+(x*y+31)*119)^(x*x*3+y*y*7))>>>0
 function layer(){
  const data=new Uint8Array(W*H).fill(empty)
  function put(x,y,k){
   x=Math.round(x);y=Math.round(y)
   if(x>=0&&x<W&&y>=0&&y<H)data[y*W+x]=k
  }
  function rect(x,y,w,h,k){
   for(let j=0;j<h;j++)for(let i=0;i<w;i++)put(x+i,y+j,k)
  }
  function oval(x,y,rx,ry,k){
   for(let j=-ry;j<=ry;j++){
    const d=Math.round(rx*Math.sqrt(1-(j/(ry+.25))**2))
    rect(x-d,y+j,2*d+1,1,k)
   }
  }
  function line(x,y,u,v,k){
   const steps=Math.max(1,Math.abs(x-u),Math.abs(y-v))
   for(let j=0;j<=steps;j++)put(x+(u-x)*j/steps,y+(v-y)*j/steps,k)
  }
  function star(x,y,k,r=1){rect(x-r,y,r*2+1,1,k);rect(x,y-r,1,r*2+1,k)}
  return {data,put,rect,oval,line,star}
 }
 function landscape(a,f){
  const {no:n,place,tone}=a
  const {data,put,rect,oval,line,star}=layer()
  const night=tone===7||place==='forest'
  const phase=n===19?0:[0,1,2,3,4,3,2,1][f]
  for(let y=0;y<H;y++){
   const band=Math.min(3,Math.floor(y/10))
   for(let x=0;x<W;x++){
    let t=band
    if(n===11&&y%10>=6&&band<3&&(x+y)%2)t++
    put(x,y,t+(night?1:3))
   }
  }
  const sx=n%3===0?22:73,sy=13+n%4
  oval(sx,sy,11,11,night?4:6);oval(sx,sy,9,9,night?7:15)
  if(n===32)for(let x=0;x<W;x++){
   const h=9+Math.round(3*Math.sin(x/12)+2*Math.cos(x/5))
   for(let j=0;j<6;j++)put(x,h+j,[4,5,6,9][(Math.floor(x/4)+j+f)%4])
  }
  if(night)for(let i=0;i<38;i++){
   const x=hash(i,n)%96,y=hash(i,9)%26
   if(i%11===0)star(x,y,7);else put(x,y,(i+f)%8===0?15:5)
  }
  if(n!==32)for(let j=0;j<5;j++){
   const x=(j*31+n*13+phase)%120-13,y=6+(j*7+n)%22,k=night?3:7
   rect(x-7,y,19,2,k);rect(x-3,y-2,9,2,k);rect(x,y-3,4,1,k);rect(x+8,y+3,8,1,k)
  }
  const mountain=(base,amp,k,shift,period)=>{
   for(let x=0;x<W;x++){
    const t=(x+shift+n*5)%period,r=Math.abs(t-period/2)
    const h=base-Math.round(amp*(1-r*2/period))+((x+shift)%4===0?1:0)
    rect(x,h,1,53-h,k)
    if(t<period/2)rect(x,h,1,1+Math.floor(r*.29),k+1)
   }
  }
  function pine(x,y,h,k){
   rect(x-1,y-h,2,h,k)
   for(let j=0;j<h-2;j++){
    const d=Math.floor(j*.26)-(j%6===0?1:0)
    if(d>=0)rect(x-d,y-h+j,d*2+1,1,k)
    if(j%6===2)put(x-d-1,y-h+j,k+1)
   }
  }
  function house(x,y,w,h,k,snow=false){
   rect(x,y-h,w,h,k);rect(x+2,y-h+2,w-4,h-2,k+1)
   for(let j=0;j<=w/2;j++){
    rect(x+j-2,y-h-j,w+4-2*j,1,k)
    put(x+j-2,y-h-j,snow?15:12);put(x+w+1-j,y-h-j,snow?7:11)
   }
   rect(x+3,y-h+3,3,4,14);rect(x+w-5,y-h+4,3,h-4,k)
  }
  if(place==='sea'){
   mountain(37,7,4,0,48)
   rect(0,35,W,18,3)
   const x=sx<40?78:16
   rect(x-4,21,9,14,1);rect(x-3,21,5,14,15);rect(x+2,21,2,14,9)
   rect(x-3,25,7,4,12);rect(x-5,19,11,2,0);rect(x-3,14,7,5,1)
   rect(x-2,15,4,3,14);rect(x-4,13,9,1,0);rect(x-2,11,5,2,12);rect(x,8,1,3,0)
   oval(x,34,12,2,1);oval(x-4,33,7,1,2)
   for(let y=37;y<52;y++)for(let i=0;i<96;i++){
    const d=Math.round(Math.sin((y+f)*Math.PI/4)*2)
    if(n===20&&Math.abs(i-x)<=10){
     const v=data[(70-y)*W+i+d]
     put(i,y,v===15?6:v<3?2:4)
    }else if(Math.abs(i-sx)<(y%5+1)*2)put(i,y,[5,7,6][(i+y+phase)%3])
    else if(hash(i+phase,y)%11<2)put(i,y,5)
   }
  }
  if(place==='ridge'||place==='snow'){
   mountain(39,16,4,n===23?phase:0,48)
   mountain(45,12,3,n===23?phase*2:0,38)
   mountain(52,9,2,n===23?phase*3:0,55)
   if(place==='snow'){
    for(const x of [4,13,27,62,84,93])pine(x,50,14+x%14,1)
    house(9,52,18,11,2,true);house(72,51,14,9,2,true)
   }else for(let j=0;j<12;j++)pine(j*9,52,5+hash(j,n)%10,1)
  }
  if(place==='city'){
   for(let k=0;k<2;k++)for(let j=0;j<10;j++){
    const x=j*11-3+k*5,h=14+hash(j,n+k)%23-8*k,c=3-2*k
    rect(x,52-h,10,h,c);rect(x+2,50-h,5,2,c);rect(x+3,45-h,1,6,c)
    rect(x+8,52-h,2,h,c+1)
    for(let r=0;r<h-3;r+=4)for(let m=0;m<2;m++)
     rect(x+1+m*4,54-h+r,2,2,hash(r+j,m+n)%5===1?14:c+1)
   }
   rect(9,9,2,44,0);rect(4,13,13,1,0);rect(6,17,9,1,0)
   for(let x=0;x<W;x++){
    const y=13+Math.round(7*Math.sin((x-10)*Math.PI/83))
    put(x,y,0);put(x,y+4,1)
   }
  }
  if(place==='shrine'){
   mountain(42,15,4,0,58)
   for(let j=0;j<15;j++)pine(j*7,52,16+hash(j,n)%17,2)
   for(const x of [16,76]){
    rect(x,17,5,37,11);rect(x+1,17,2,36,12);rect(x-1,45,7,9,1)
    rect(x-2,16,9,2,1)
   }
   rect(10,21,76,3,11);rect(10,21,76,1,13)
   rect(8,12,80,4,11);rect(8,12,80,2,12);rect(4,9,88,3,0)
   rect(2,7,6,3,0);rect(88,7,6,3,0)
   for(let x=2;x<96;x+=7){rect(x,42,2,9,1);rect(x,43,7,2,11)}
  }
  if(place==='forest'){
   for(let j=0;j<14;j++){
    const x=j*8-3,k=j%3===0?2:3
    rect(x,0,3,52,k);line(x,28,x-9,11,k)
    for(let i=0;i<7;i++)oval(x+hash(j,i)%11-5,hash(i+n,j)%20,6,4,k)
   }
   for(const x of [2,92]){
    rect(x-4,0,8,53,1);rect(x,13,2,32,2)
    for(let i=0;i<40;i++)oval(x+(x>50?-1:1)*(hash(i,n)%24),hash(n,i)%14,5,4,i%3)
    for(let i=0;i<19;i++)oval(x+(x>50?-1:1)*(hash(n+3,i)%20),45+i%6,5,4,i%3)
   }
   for(let i=0;i<28;i++)put(hash(i,2)%96,15+hash(i,5)%37,6)
   if(n===15)for(const x of [17,28,69,82]){
    const y=22+x%14+phase
    oval(x,y,4,4,4);oval(x,y,2,2,5);star(x,y,14,1);put(x,y,15)
   }
  }
  if(place==='ruin'){
   mountain(47,15,4,0,64)
   for(const [x,h] of [[3,22],[16,31],[70,26],[84,32]]){
    rect(x,52-h,9,h,2);rect(x+1,52-h,5,h,4);rect(x+2,52-h,1,h,6)
    for(let j=0;j<h;j+=6)rect(x,52-h+j,9,1,3)
    rect(x-2,50-h,13,3,2);rect(x-2,49-h,13,2,5)
   }
   rect(1,13,25,5,3);rect(1,13,25,2,6);rect(68,16,27,4,3)
   for(let j=0;j<10;j++)oval(j*13,52,8,hash(j,1)%7,2)
  }
  if(place==='sky'){
   for(const [x,y,w,k] of [[13,20,11,5],[81,25,14,4],[22,42,19,3],[75,48,24,2]]){
    for(let j=0;j<w*.55;j++)rect(x-w+j*2,y+j,2*w-j*4,1,k===5?4:k)
    rect(x-w,y,w*2,2,k+2);rect(x-w+3,y+2,w-3,2,k+1)
    if(w>14)pine(x,y,w-6,k-1)
   }
  }
  const snow=place==='snow'
  rect(0,52,W,12,snow?5:1);rect(0,52,W,4,snow?7:3);rect(0,52,W,1,snow?15:5)
  for(let i=0;i<96;i++){
   const x=hash(i,n)%W,y=53+hash(n,i)%11
   rect(x,y,1+i%4,1,snow?(i%2?15:6):i%3)
   if(i%4===0&&Math.abs(x-48)>22)line(x,52,x+i%5-2,50-i%4,4)
  }
  if(n===18)for(let x=0;x<W;x+=8){
   rect(x,56,8,8,0);rect(x+1,56,7,7,2);rect(x+1,56,7,1,5);rect(x+2,57,3,1,4);put(x+6,61,1)
  }
  if(n===24)for(let i=0;i<62;i++){
   const x=(hash(n,i)+phase)%W,y=(hash(i,3)+(i%2?8:16)*f)%H
   rect(x,y,i%2?1:2,1,15)
  }
  if(n===31)for(let i=0;i<11;i++){
   const age=(f+i*5)%8,ang=i*2.4,r=17+age*2
   star(48+Math.cos(ang)*r,34+Math.sin(ang)*r*.79,age<4?15:14,age<4?1:0)
  }
  return data
 }
 function sprite(a,f){
  const {no:n,who}=a
  const {data,put,rect,oval,line,star}=layer()
  const lift=n===27?[0,-2,3,7,8,6,1,-2][f]:who==='drake'?[1,2,3,4,3,2,1,0][f]:0
  const bob=n===25?[0,0,1,2,2,1,1,0][f]:n===26?[0,1,0,-1,0,1,0,-1][f]:n===29?0:[0,0,1,1,1,0,0,0][f]
  const foot=54-lift,y=foot-21+bob,x=48
  const cat=who==='cat',fox=who==='fox',drake=who==='drake',mage=who==='mage',bird=who==='bird'
  const main=fox?12:cat?8:drake?9:bird?8:15
  const shade=fox?11:cat?1:drake?8:bird?1:10
  const blink=n===29?[4,4,4,2,1,2,4,4][f]:f===6?1:4
  const sway=[0,1,2,2,1,0,-1,-1][f]
  if(fox||cat){
   for(let i=0;i<18;i++){
    const u=x-8-i,v=y+13-Math.floor(i*i/24)+Math.round(sway*i/10)
    if(fox){
     oval(u,v,4,6,i>13?10:11);oval(u,v-2,4,4,i>13?15:12)
     rect(u-1,v-6,2,1,i>13?15:13)
    }else{oval(u,v,2,2,1);rect(u-1,v-1,3,2,9)}
   }
  }
  if(drake){
   for(const side of [-1,1]){
    const dy=[-8,-13,-17,-14,-6,1,4,0][f]
    for(let j=0;j<20;j++){
     const u=x+(8+j)*side,v=y+8+Math.round(j*dy/19)
     const height=Math.min(11,Math.max(1,Math.floor(12*Math.sin((j+1)*Math.PI/21))))
     rect(u,v,1,height,11);rect(u,v,1,Math.ceil(height*.65),13);put(u,v,14)
     if(j%7===0)rect(u,v,1,height,8)
    }
   }
  }
  const stride=n===26?[4,2,0,-1,-3,-1,0,2][f]:0
  for(const side of [-1,1]){
   const u=x+side*(6+stride)
   const h=n===26&&((side<0&&f===2)||(side>0&&f===6))?2:0
   rect(u-3,foot-5-h,7,6,bird?12:8)
   rect(u-3,foot-3-h,7,3,bird?14:mage?11:shade)
  }
  oval(x,y+11,10,8,mage?8:shade)
  oval(x-1,y+10,8,7,mage?9:main)
  if(!mage)oval(x+1,y+12,5,5,bird||fox||cat?15:10)
  if(n===26)for(const side of [-1,1])line(x+side*5,y+14,x+side*(6+stride),foot-4,8)
  for(const side of [-1,1]){
   const ax=x+side*10
   oval(ax,y+12,3,4,shade);rect(ax-2,y+9,4,4,main)
  }
  if(['mage','rabbit','bird','cat','pilot'].includes(who)){
   const diff=[0,2,3,2,0,-2,-3,-2][f]
   if(!cat)for(let j=0;j<19;j++){
    const v=y+7+Math.round(j*(diff+2)/17)+Math.round(Math.sin(j*.4+f*Math.PI/4))
    rect(x-8-j,v,1,5,11);rect(x-8-j,v,1,3,12);if(j===16)rect(x-8-j,v,1,3,14)
   }
   rect(x-10,y+7,21,5,11);rect(x-10,y+7,20,3,12);rect(x-8,y+7,6,1,13)
   rect(x,y+10,3,3,14)
  }
  if(who==='rabbit'){
   for(const side of [-1,1])for(let i=0;i<18;i++){
    const d=Math.min(3,i+1,18-i)
    const u=x+side*(6+Math.floor(i/4))+(side===1&&i>12?sway:0)
    rect(u-d,y-6-i,2*d+1,1,15);if(i>2&&i<15)rect(u-1,y-6-i,3,1,13)
   }
  }
  if(cat||fox||drake){
   for(const side of [-1,1])for(let j=0;j<12;j++){
    const u=x+side*(8+Math.floor(j/3)),d=Math.max(1,6-Math.floor(j/2))
    rect(u-d,y-4-j,d*2+1,1,drake?14:main)
    if(j<8&&!drake)rect(u-d+2,y-4-j,d*2-3,1,fox?11:12)
   }
  }
  oval(x,y,14,10,shade);oval(x-1,y-1,13,9,main)
  if(fox||cat||drake)rect(x-7,y-9,9,1,fox?13:10)
  if(fox){
   for(const side of [-1,1])for(let j=0;j<12;j++)
    rect(x+side*(14-j)-(side>0?1:0),y+1+Math.floor(j/3),2,4,15)
   oval(x,y+6,5,2,15);rect(x-1,y+4,3,2,0)
  }
  if(mage||who==='cap'){
   rect(x-12,y-5,25,4,10)
   if(mage){
    for(let j=0;j<=16;j++){
     const w=16-j
     rect(x-w+Math.floor(j/3),y-6-j,2*w+1,1,8)
     rect(x-w+Math.floor(j/3),y-6-j,w+1,1,9)
    }
    rect(x-14,y-9,28,3,11);rect(x-13,y-9,21,2,12)
    rect(x-20,y-6,41,3,8);rect(x-17,y-6,29,1,10)
    star(x+6,y-9,14,2);put(x+6,y-9,15)
   }else{
    oval(x,y-9,19,11,11);oval(x-1,y-11,18,9,12)
    rect(x-18,y-6,37,6,11);rect(x-19,y-5,39,3,13)
    for(const [u,v,r] of [[-11,-12,4],[2,-16,4],[12,-10,3],[-2,-8,2]]){
     oval(x+u,y+v,r,r-1,14);rect(x+u-1,y+v-1,3,2,15)
    }
   }
  }
  if(bird){
   oval(x-5,y+1,6,6,15);oval(x+5,y+1,6,6,15)
   rect(x-3,y+3,7,2,14);rect(x-2,y+5,5,1,12)
   rect(x-13,y-10,27,3,11);oval(x,y-11,11,5,12)
   rect(x-13,y-10,27,3,13);oval(x-5,y-17,3,3,14)
  }
  if(who==='pilot'){
   oval(x,y-1,15,13,10);oval(x-1,y-2,14,12,15)
   rect(x-16,y-4,5,9,12);rect(x+12,y-4,5,9,11)
   oval(x,y-1,12,8,8);oval(x,y-2,12,7,0);rect(x-7,y+4,14,1,9)
   const d=n===14?[0,1,2,3,4,3,2,1][f]:0
   line(x-8+d,y-3,x-4+d,y-7,15);line(x-5+d,y-3,x-2+d,y-6,10)
   if(n===8)for(let j=1;j<7;j++){
    const row=y-14+j
    for(let u=x-16;u<=x+16;u++)if(data[row*W+u]===15&&data[(row-1)*W+u]!==15)put(u,row,10)
   }
  }
  for(const side of [-1,1]){
   const ey=y+(mage||who==='cap'?2:0),u=x+side*6,k=cat?14:who==='pilot'?7:0
   rect(u-1,ey+2-blink,3,blink,k)
   if(blink>2&&who!=='pilot')put(u-1,ey+2-blink,15)
   if(cat)for(const j of [1,4])rect(x+(side===1?10:-15),y+j,6,1,10)
   if(['rabbit','cap','mage'].includes(who))rect(u+(side>0?1:-3),ey+3,3,1,13)
  }
  if(!bird&&!fox&&who!=='pilot')rect(x-1,y+4+(who==='cap'||mage?1:0),3,1,cat?13:0)
  // Four-neighbour silhouette boundary. Keep a separate source to prevent growing extra rows.
  const raw=data.slice()
  for(let i=W;i<data.length-W;i++){
   const lit=raw[i+1]!==empty||raw[i+W]!==empty
   if(raw[i]===empty&&(lit||raw[i-1]!==empty||raw[i-W]!==empty))
    data[i]=lit&&n===3?11:lit&&n===12?7:0
   if(raw[i]!==empty&&n===16&&raw[i+W]===empty)data[i]=6
   if(n===1&&raw[i]!==empty)data[i]=Math.abs(Math.floor(i/W)-y)<=2&&(raw[i]===14||raw[i]===15)?14:0
  }
  return data
 }
 function rgb(a,f){
  return palettes[a.no===19&&f>=4?4:a.tone]
 }
 function draw(a,f,mode='art'){
  const bg=landscape(a,f),fg=sprite(a,f)
  const z=a.no===27?[17,18,14,11,9,12,15,18][f]:17
  if(a.no===13)for(let i=0;i<30;i++)bg.fill(2,(54+Math.floor(i/7))*W+46+i,(54+Math.floor(i/7))*W+54+i)
  for(let j=-1;j<=1;j++){
   const r=j?z-5:z
   bg.fill(0,(55+j)*W+48-r,(55+j)*W+49+r)
  }
  const p=rgb(a,f)
  const data=new Uint8Array(W*H)
  for(let i=0;i<data.length;i++){
   const char=fg[i]!==empty
   let k=mode==='hero'?fg[i]:mode==='bg'?bg[i]:char?fg[i]:bg[i]
   if(mode==='sil')k=char?0:16
   if(mode==='flat'&&char)k=[0,8,9,9,9,9,10,10,8,9,15,12,12,12,14,15][k]
   if(mode==='flat'&&!char)k=16
   if(a.no===5&&k!==empty)k=[0,0,2,2,2,5,5,15,2,2,5,2,5,5,15,15][k]
   data[i]=k
  }
  const colors=mode==='value'?p.map(hex=>{
   const [r,g,b]=hex.slice(1).match(/../g).map(h=>parseInt(h,16))
   return '#'+Math.round(.2126*r+.7152*g+.0722*b).toString(16).padStart(2,'0').repeat(3)
  }):p
  return {data,colors}
 }
 return {W,H,empty,draw,rgb,palettes}
})()
