'use strict'
const patternArt=(()=>{
 const round=n=>Math.round(n*1000)/1000
 const turn=d=>Math.PI*d/180
 function svg(a,mode='art',motif=a.motif,scale=100,colors=a.colors){
  const n=a.no,H=n===8?276:240,W=240,band=n===16||n===17
  const tile=mode==='tile',grid=mode==='grid',w=tile?W:band?300:480,h=tile||band?H:384
  const left=(W-w)/2,top=(H-h)/2
  const [paper,ink,stem,gold,leaf]=colors
  const shape=[
   `<path d="M1 17 Q-3 2 1-9" fill="none" stroke="${stem}" stroke-width="2.1"/><path fill="${stem}" d="M1 17Q-12 16-14 1Q-2 3 1 17"/><path fill="${leaf}" d="M1 17Q1 3 14-1Q12 12 1 17"/><path fill="${ink}" d="M-12-15L-5-10L0-18L5-10L12-15Q13 0 0 1Q-12 0-12-15"/><circle cy="-5" r="2.7" fill="${gold}"/>`,
   `<path d="M-5 7L-7 15H-3M2 8V15H6" stroke="${stem}" stroke-width="1.5" fill="none"/><path fill="${gold}" d="M10-11L19-8L10-5"/><path fill="${ink}" d="M-18-7L-4-3Q-1-18 9-13C16-10 13 8 1 10Q-8 12-13 4L-18 2L-13 1Z"/><path fill="${stem}" d="M-12 3Q-1-9 5 0Q2 10-12 3"/><path d="M-6 3L0 0" stroke="${paper}" stroke-width="1.3"/><circle cx="7" cy="-8" r="1.6" fill="${paper}"/>`,
   `<path d="M-7 17L5-14M-3 7L-7-8M0-1L10 3" stroke="${stem}" stroke-width="1.6" fill="none"/><path fill="${stem}" d="M1-3Q-11-7-7-18Q3-16 1-3M-4 11Q-17 11-16-3Q-6-2-4 11"/><path fill="${leaf}" d="M-4 13Q3 2 14 8Q9 19-4 13M2-6Q4-18 16-16Q14-6 2-6"/><circle cx="-6" cy="-5" r="4.7" fill="${gold}"/><circle cx="7" cy="-3" r="5" fill="${ink}"/><circle cx="12" cy="3" r="3.3" fill="${ink}"/>`,
   `<path fill="${ink}" d="M-15-15H15A30 30 0 0 1-15 15Z"/><path fill="${stem}" d="M-15 15H15V-15Z"/><circle cx="-6" cy="-6" r="6.4" fill="${gold}"/><path fill="${leaf}" d="M1 15L15 1V15Z"/>`,
   `<path d="M-7 15L7-13" stroke="${stem}" stroke-width="1.6"/><path fill="${stem}" d="M4-7Q6-20 18-15Q15-5 4-7"/><path fill="${leaf}" d="M5-8Q-5-7-9-17Q4-19 5-8"/><path fill="${ink}" d="M-12 15Q-16 1-6-7Q-2-10 6-10L8-8Q15 3 4 13Q0 17-9 16L-12 18Z"/><path d="M-8 6Q-8 0-3-3" stroke="${paper}" stroke-linecap="round" stroke-width="1.8" fill="none"/><circle cx="13" cy="10" r="3" fill="${gold}"/>`
  ][motif]
  const back=[],marks=[],pins=[]
  // Store one period. Repaint translated copies outside the edges before clipping.
  function put(list,x,y,body){list.push({x:round(x),y:round(y),body})}
  function mark(x,y,size=1,r=0,sx=1,sy=1){
   const s=size*scale/100
   put(marks,x,y,`<use xlink:href="#motif" transform="rotate(${round(r)}) scale(${round(s*sx)} ${round(s*sy)})"/>`)
   if(grid)put(pins,x,y,`<circle r="3.5" stroke="#202020" stroke-width="1"/><path stroke="#191919" stroke-width="2.6" d="M0 0V-${round(size*14)}" transform="rotate(${round(r+(sy<0?180:0))})"/><path d="M0 0V-${round(size*14)}" transform="rotate(${round(r+(sy<0?180:0))})"/>`)
  }
  function line(x,y,d,c=leaf,sw=1){put(back,x,y,`<path d="${d}" stroke="${c}" stroke-width="${sw}" fill="none"/>`)}
  function box(x,y,width,height,c){put(back,x,y,`<rect width="${width}" height="${height}" fill="${c}"/>`)}
  function dot(x,y,r=3,c=gold){put(back,x,y,`<circle r="${r}" fill="${c}"/>`)}
  function cells(cols,rows,fn){for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)fn((i+.5)*W/cols,(j+.5)*H/rows,i,j)}
  let seed=187+n
  const rand=()=>((seed=seed*16807%2147483647)/2147483647-.5)
  const wave='M0 0c40-56 80-56 120 0s80 56 120 0'
  const vine='M0 0c-32 40-32 80 0 120s32 80 0 120'
  switch(n){
   case 1:cells(3,3,(x,y)=>mark(x,y,1.59));break
   case 2:
    cells(3,1,x=>{for(const d of [-1,1]){box(x+d*28-1,0,2,240,leaf);box(x+d*33,0,1,240,gold)}})
    cells(3,4,(x,y)=>mark(x,y,1.22));break
   case 3:
    ;[[5,24,1.2,30],[69,8,.86,123],[122,34,1.4,-42],[191,14,.82,-150],[44,58,1.07,-118],[88,82,.66,10],[168,86,1.15,170],[219,76,.87,75],[12,117,.98,-15],[64,132,1.02,135],[111,111,1.25,70],[198,132,1.12,-85],[153,152,.7,20],[30,189,1.45,53],[89,188,.86,-40],[132,208,.98,175],[183,195,1.38,-9],[232,163,.65,125]].forEach(v=>mark(...v));break
   case 4:cells(4,3,(x,y,i)=>mark(x,y+40*(i%2),1.43));break
   case 5:cells(3,4,(x,y,i,j)=>mark(x+40*(j%2),y,1.36));break
   case 6:cells(3,3,(x,y,i)=>mark(x,(y+80*i/3)%240,1.5));break
   case 7:cells(3,4,(x,y,i,j)=>{
    x+=40*(j%2);line(x,y,'M-40 0L0-60L40 0',leaf,2);dot(x,y-60,4);mark(x,y,1.25)
   });break
   case 8:cells(3,4,(x,y,i,j)=>{
    x+=40*(j%2);line(x,y,'M-40 23V-23L0-46L40-23',stem,2);mark(x,y,1.54)
   });break
   case 9:cells(4,4,(x,y,i,j)=>(i+j)%2?box(x-30,y-30,60,60,stem):mark(x,y,1.2));break
   case 10:cells(3,3,(x,y)=>{
    line(x-40,y-40,'M0 0Q20-14 40 0T80 0M0 0Q-14 20 0 40T0 80',leaf,2);dot(x-40,y-40);mark(x,y,1.46)
   });break
   case 11:cells(1,3,(x,y)=>{box(0,y-31,240,6,leaf);box(0,y+31,240,1.6,gold)})
    cells(4,3,(x,y)=>mark(x,y,1.19));break
   case 12:cells(1,3,(x,y)=>{for(const t of [0])line(t,y-40,'M0 0l-240 240',stem,5)})
    cells(4,3,(x,y)=>mark(x,(y-x+240)%240,1.16,-45));break
   case 13:cells(2,4,(x,y)=>{
    const plank=(x,y,r)=>{put(back,x,y,`<rect transform="rotate(${r})" x="-41" y="-20" width="82" height="40" fill="none" stroke="${leaf}" stroke-width="2"/>`);mark(x,y,.86,r)}
    plank(x-45,y+15,45);plank(x+15,y-15,-45)
   });break
   case 14:cells(2,4,(x,y)=>{line(x,y,'M-60-30L0 30L60-30',stem,7);mark(x-30,y-30,.8,45);mark(x+30,y-30,.8,-45)});break
   case 15:cells(1,3,(x,y)=>line(0,y-40,wave,leaf,4))
    cells(4,3,(x,y)=>{const t=x/240*Math.PI*2;mark(x,y-32*Math.sin(t),.92,-Math.atan(.84*Math.cos(t))*180/Math.PI)});break
   case 16:case 17:
    for(const y of n===16?[186]:[54,186]){
     box(0,y-35,240,2,leaf);box(0,y+33,240,2,leaf)
     cells(4,1,x=>{mark(x,y,1.31,y<100?180:0);dot(x-30,y,3)})
     cells(8,1,x=>mark(x,y+(y<100?50:-50),.49,y<100?180:0))
    }break
   case 18:case 25:cells(4,4,(x,y,i,j)=>mark(x+j%2*24+rand()*16,y+rand()*14,1.18,n===25?0:rand()*42));break
   case 19:cells(8,8,(x,y,i,j)=>mark(x+14*(j%2)+rand()*11,y+rand()*10,.51,rand()*330));break
   case 20:cells(2,2,(x,y)=>mark(x+rand()*44,y+rand()*33,.95,rand()*65));break
   case 21:cells(2,2,(x,y,i,j)=>{
    x+=j*54;const r=rand()*360
    for(let k=0;k<3;k++){const d=r+k*120;mark(x+23*Math.sin(turn(d)),y-23*Math.cos(turn(d)),.91,d)}
   });break
   case 22: [2,4,6,8,6,4,2].forEach((m,j)=>cells(m,1,x=>mark(x,(j+.5)*240/7,.69)));break
   case 23:cells(4,4,(x,y,i,j)=>mark(x,y,(i+j)%2?.76:1.53));break
   case 24:cells(3,1,x=>line(x,0,vine,stem,2))
    cells(3,4,(x,y,i,j)=>{const dir=j%2?1:-1;x-=18*Math.sign(120-y);line(x,y,`M0 0l${dir*16} -12`,stem,2);mark(x+dir*17,y-14,1.04,dir*48)});break
   case 26:cells(4,4,(x,y,i,j)=>mark(x,y,1.23,180*(j%2)));break
   case 27:cells(4,4,(x,y,i,j)=>mark(x,y,1.22,90*((i+2*j)%4)));break
   case 28:cells(4,4,(x,y,i,j)=>mark(x,y,1.34,0,i%2?-1:1,j%2?-1:1));break
   case 29:cells(4,4,(x,y,i,j)=>mark(x+30*(j%2),y,1.3,0,1,j%2?-1:1));break
   case 30:cells(2,2,(x,y)=>{for(let k=0;k<4;k++){const t=turn(k*90+18);mark(x+33*Math.sin(t),y-33*Math.cos(t),1.03,90*k)}});break
   case 31:case 32:
    dot(120,120,n===31?22:8,stem);dot(120,120,n===31?10:4)
    for(const [m,r,size] of n===31?[[12,77,1.13]]:[[8,47,.89],[16,96,.94]]){
     for(let k=0;k<m;k++){const d=k*360/m;mark(120+r*Math.sin(turn(d)),120-r*Math.cos(turn(d)),size,d+(n===31?0:90))}
    }break
  }
  function repeat(list,margin){
   let out=''
   for(const v of list){
    for(let x=v.x-2*W;x<=left+w+margin;x+=W){
     if(x<left-margin)continue
     for(let y=band?v.y:v.y-2*H;y<=top+h+margin;y+=H){
      if(y>=top-margin)out+=`<g transform="translate(${round(x)} ${round(y)})">${v.body}</g>`
      if(band)break
     }
    }
   }
   return out
  }
  const guide=grid?`<g fill="#fc552a" stroke="#fff" stroke-width="1.6">${repeat(pins,30)}<rect x="1" y="1" width="238" height="${H-2}" fill="none" stroke-width="3"/><rect x="1" y="1" width="238" height="${H-2}" fill="none" stroke="#141414" stroke-width="2" stroke-dasharray="6 4"/></g>`:''
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w*6}" height="${h*6}" viewBox="${left} ${top} ${w} ${h}"><defs><g id="motif">${shape}</g></defs><rect x="${left}" y="${top}" width="${w}" height="${h}" fill="${paper}"/>${repeat(back,240)}${repeat(marks,42)}${guide}</svg>`
 }
 function frame(a,...args){
  return `<img class="patternPlate" alt="${a.name} · ${a.use}" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg(a,...args))}">`
 }
 return {svg,frame}
})()
