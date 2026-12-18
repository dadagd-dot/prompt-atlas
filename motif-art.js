'use strict'
// A repeat is built once, then translated in the plane. All product surfaces use that same drawing.
const motifArt=(()=>{
 function svg(a,mode='art',colors=a.colors,scale=100,product=a.product){
  const n=a.no,[bg,c,d=bg,e=c,f=d]=colors,H=[28,30].includes(n)?138:120
  const seq=(k,fn)=>Array.from({length:k},(_,i)=>fn(i)).join('')
  const round=x=>Math.round(x*100)/100
  const g=(x,y,v,r=0,s=1,t=s)=>`<g transform="translate(${round(x)} ${round(y)}) rotate(${round(r)}) scale(${s} ${t})">${v}</g>`
  const ref=(name,x,y,r=0,s=1,t=s)=>g(x,y,`<use xlink:href="#${name}"/>`,r,s,t)
  const p=(path,color,stroke='none',w=.8)=>`<path d="${path}" fill="${color}" stroke="${stroke}" stroke-width="${w}"/>`
  const l=(path,color=c,w=.8)=>p(path,'none',color,w)
  const rect=(x,y,w,h,k,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${k}"/>`
  const dot=(x,y,r,b=c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${b}"/>`
  const ring=(x,y,r,b=c,w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${b}" stroke-width="${w}"/>`
  const poly=(k,r,inner=r)=>'M'+Array.from({length:k},(_,i)=>{const rad=i%2?inner:r,t=i*Math.PI*2/k;return round(rad*Math.sin(t))+' '+round(-rad*Math.cos(t))}).join('L')+'Z'
  const grid=(cols,rows,fn)=>seq(rows,j=>seq(cols,i=>fn((i+.5)*120/cols,(j+.5)*H/rows,i,j)))
  const petals=(k,R,r,col)=>seq(k,i=>g(0,0,dot(0,-R,r,col),i*360/k))
  const flower=(x,y,size,col,mid,k=6,angle=0)=>g(x,y,petals(k,5,3.6,col)+dot(0,0,3.1,mid),angle,size)
  const leaf=(x,y,angle,size,col,vein=bg)=>g(x,y,p('M0 0Q-10-9 0-21Q10-9 0 0',col)+l('M0-2V-16',vein,.55),angle,size)
  let seed=n+12
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  let art='',defs=''
  const def=(id,v)=>{defs+=`<g id="${id}">${v}</g>`}
  if(n===1){
   const body='M10-29C-12-31-30-3-22 16C-14 37 21 32 21 9C21-8-6-13 10-29Z'
   def('b',p(body,c,d,1.4)+g(0,2,p(body,bg,d,1.2),0,.8)+flower(-2,10,1.28,e,d,8)+dot(-2,10,2.9,c)+l('M-10 5Q-15-4 2-18',d,1)+leaf(-9,0,40,.56,e)+leaf(-8,-6,-10,.4,f)+seq(16,i=>{let t=i*.22;return dot(21*Math.cos(t)-1,11+18*Math.sin(t),.82,f)})+dot(9,-29,1.8,d))
   art=ref('b',30,30,25,.95)+ref('b',90,90,25,.95)+ref('b',90,30,203,.76)+ref('b',30,90,203,.76)+grid(2,2,(x,y)=>flower(x-30,y-30,.55,d,c,5))
  }else if(n===2){
   const half=p('M0-50Q5-42 5-32C19-48 42-25 32-11C27-2 13-7 18-16Q21-20 25-15C25-28 12-26 7-14Q14-3 30-1C48 2 49 18 36 20Q27 21 29 12Q34 16 36 10C29 3 16 14 17 26Q8 24 4 16Q3 32 22 32Q17 39 6 34L0 48Z',c)+l('M0 37C-1 2 48-2 32-25M2 9Q27-16 38 6M1-23Q19-43 29-30',d,1)+leaf(8,15,54,.8,d)+leaf(0,28,42,.54,d)+p('M3-2Q4-24 14-19Q10-12 3-2',bg)
   def('v',half+g(0,0,half,0,-1,1)+g(0,-4,p(poly(4,22),d),0,.31,1)+dot(0,6,2,bg))
   art=ref('v',60,61)+ref('v',0,1,0,.67)+flower(60,0,.66,d,c,8)
  }else if(n===3){
   const tree=(x,y,s)=>g(x,y,l('M0 0Q-3-19 0-39M2 0L0-18L9-31M-1-9L-8-25M-5-19L-5-36M0-15L7-26',c,.72)+seq(64,i=>{let t=i*2.4,r=Math.sqrt(i)*1.65;return g(r*Math.cos(t),-32+r*Math.sin(t)*1.3,l('M-3 0q1-4 3-1q3-2 4 0M-2 1l4-1m-3 2l4-1',c,.41),rand()*30-15,.6+rand()*.55)}),0,s)
   const terrain=seq(11,i=>l(`M${-27+rand()*14} ${i*.91}q19 ${-4+rand()*5} ${29+rand()*18} -1`,c,.43))
   const house=p('M-9 0V-12L-3-20H10L16-12V0Z',bg,c)+p('M-3-20L4-12H16L10-20Z',c)+l('M4-12V0M-9-12H4M-4 0V-7H-1V0M8-4V-9M12-4V-9',c,1)+seq(8,i=>l('M5 '+(-i*1.3)+'h11',c,.35))
   art=g(29,44,terrain+tree(-15,1,.92)+tree(18,-1,.61)+house)+g(86,102,terrain+tree(22,1,1.02)+l('M-26 0Q-4 2 9-1L5 3H-21ZM-8 0V-28L-23-4H-8M-6-22L5-4H-6Z',c,.87)+seq(9,i=>l(`M-8 ${-23+i*2}l${-1-i*1.35} 3`,c,.46)))+l('M74 19q3-2 6 1q2-4 6-3M87 11q3-2 5 1q2-3 5-2M11 80q3-1 6 1q1-3 5-3',c,.7)
  }else if(n===4){
   def('curl',l('M0 0C-8-19 16-35 31-26C52-12 36 12 23 2C13-6 26-16 28-8M0 0C12 25 29 22 39 12',c,1.7)+p('M2-13Q-1-30 16-37Q1-20 23-22Q13-12 2-13M21 18Q12 9 5 10Q14 24 27 28L24 23Q36 24 42 15Q31 20 21 18',d,c,.8)+dot(28,-8,2.6,e)+leaf(6,9,52,.66,d,c))
   def('scroll',seq(4,i=>ref('curl',0,0,i*90))+flower(0,0,1.06,c,bg,8))
   art=ref('scroll',60,60)+ref('scroll',0,0)+grid(2,2,(x,y)=>flower(x,y,.58,e,d,5))
  }else if(n===5||n===23||n===26){
   const m=n===5?8:n===26?6:4
   art=grid(m,m,(x,y,i,j)=>{
    const t=120/m,mid=(i+j)%2
    return g(x-t/2,y-t/2,rect(0,0,t,t,mid?c:i%2?d:bg)+(n===23&&mid?seq(15,k=>l(`M0 ${k*2}l${k*2} ${-k*2}M${k*2} 30L30 ${2*k}`,d,.9)):''))
   })
  }else if(n===6){
   def('og',p('M0-60C3-34 30-34 30 0S3 34 0 60C-3 34-30 34-30 0S-3-34 0-60',bg,c,2.5)+l('M0-31Q-3-11 0 28M-1 22Q18 2 12-9M-1 21Q-16 6-11-9',c)+p('M0 0Q-18-8 0-30Q18-8 0 0',e,d,1)+leaf(0,9,-54,.84,d)+leaf(0,9,54,.84,d)+flower(0,-10,.65,d,c))
   art=ref('og',30,60)+ref('og',90,0)
  }else if(n===7){
   const lobes=seq(5,i=>g(Math.sin(i*1.6)*4,27-i*13,p('M0 6Q-10-3-21 5L-17-1L-25-3Q-12-19 0 3Q7-20 23-15L17-8L22-8Q9-4 0 6',i%2?e:c,bg,.8)+l('M-18-4Q-9-8 0 5Q5-9 16-11',d,.9),i*5-10,1-i*.06))
   def('ac',lobes+l('M-13 43C21 23-19-8 5-31Q19-44 21-26',d,2.2)+leaf(4,-24,49,.99,c,d))
   art=ref('ac',30,45,16,1.37)+ref('ac',92,104,-13,-1.27,1.27)
  }else if(n===8||n===11){
   const m=n===8?4:7
   art=grid(m,m,(x,y,i,j)=>{
    const col=[c,d,f][(j*3+i+Math.floor(rand()*3))%3],wild=n===8
    return g(x+rand()*(wild?12:6),y+rand()*(wild?12:6),(wild?l('M0 12Q-4 0 0-9',e,1)+leaf(-1,10,-46,.59,e)+leaf(-1,8,42,.71,e):leaf(1,2,115,.5,e))+flower(0,wild?-6:0,.58+rand()*.44,col,bg,4+((i+j)%5),rand()*60),wild?rand()*54-27:rand()*360,wild?1:.77)
   })
  }else if(n===9||n===14){
   const limb=l('M0 0C45 26-45 94 0 120M8 22Q35 6 37 24M-6 75Q-34 50-44 71',e,1.8)+seq(8,i=>leaf(Math.sin(i*.87)*12,i*14+10,i%2?48:-63,.87,e))
   def('rose',flower(0,0,1.7,c,f,9)+flower(0,0,1.06,f,c,8)+ring(0,0,6,bg,1)+dot(0,0,3,d))
   def('bird',p('M-7 0L-25 23L-8 15Q15 16 12-6Q6-20 0-8Z',c,d,.5)+p('M-13 7Q0-7 5 2Q2 11-13 7',bg)+dot(7,-7,1.45,bg)+p('M11-7L18-5L11-4Z',f)+l('M-4 13L-5 17M1 13V17',c,1.2))
   art=(n===9?l('M15 65Q15 85 43 86M75 10Q78 23 99 25',e,1.5):'')+g(15,0,limb)+g(75,60,limb)+ref('rose',13,50)+ref('rose',76,109)+flower(50,33,1.02,d,f,7)+flower(111,93,1,d,f,7)+(n===9?ref('rose',42,85,30,1.32)+ref('rose',99,25,12,1.24):ref('bird',44,87)+ref('bird',107,24,0,-1,1)+dot(64,82,3,d)+dot(86,18,3,d))
  }else if(n===10){
   const q='M-15-15A15 15 0 0 1 15-15A15 15 0 0 1 15 15A15 15 0 0 1-15 15A15 15 0 0 1-15-15'
   art=grid(2,2,(x,y)=>g(x,y,p(q,c,d,3.7)+g(0,0,p(q,'none',e,1.3),0,.78)+p(poly(8,8,3),bg)+dot(-30,-30,3,d)))
  }else if(n===12){
   art=grid(2,2,(x,y,i,j)=>g(x+j*18,y,seq(6,k=>g(0,0,p('M0 2Q-22-20-4-28Q13-34 14-18Q14-5 0 2',(i+j)%2?c:d),k*60,.8+rand()*.35))+dot(3,-1,9,e)+dot(5,-4,4,f),rand()*180))
  }else if(n===13){
   art=seq(4,j=>g(j*30,0,l('M0 0C50 32-50 88 0 120',j%2?c:d,1.1)+seq(12,i=>g(Math.sin(i/12*Math.PI*2)*14,i*10,p('M0 0Q13 9 8 30Q2 22 0 0',j%2?c:d)+l('M0 0Q6 12 7 24',e,.5),i%2?18:-24,i%2?-1:1,1))))
  }else if(n===15){
   art=grid(4,4,(x,y,i,j)=>g(x+14*rand()+j%2*12,y+14*rand(),p('M-13 1Q-12-10-2-9Q12-11 12 3Q8 9-5 9Q-14 9-13 1',c)+p('M-3-8Q-10-4-7 4L-10 7Q-20 1-12-8Q-9-12-3-8M1-9Q10-14 14-3L10 4L7 1Q9-6 1-9M0 6Q9 7 13 4Q11 12-2 10Z',d)+dot(11,14,2,d)+dot(5,-12,1.5,d),rand()*360,.55+rand()*.42))
  }else if(n===16){
   art=seq(6,i=>g(i*20,0,p('M0 0C34 36-24 63-7 95Q2 110 0 120H'+(i%2?11:7)+'C12 98-10 91 6 63Q29 21 '+(i%2?11:7)+' 0Z',c)+p(i%2?'M-6 76Q-11 102-19 107Q-9 102-2 95Z':'M5 32Q12 49-8 66Q4 44 1 22Z',c)))
  }
  if(n===17){
   const bands=[[0,12,c],[12,4,bg],[16,2,e],[18,4,bg],[22,14,c],[36,35,d],[71,8,bg],[79,4,c],[83,6,d],[89,2,e],[91,6,d],[97,7,c]]
   const stripes=bands.map(([x,w,k])=>rect(x,0,w,120,k)).join('')
   art=stripes+`<g opacity=".56" transform="rotate(90 60 60)">${stripes}</g>`
  }else if(n===18)art=seq(4,i=>rect(15+i*30,0,.98,120,c))+seq(3,i=>rect(0,20+i*40,120,.98,c))
  else if(n===19){
   art=grid(4,4,(x,y,i,j)=>g(x+(j%2)*15,y,p('M0-30L15 0L0 30L-15 0Z',j%2?bg:i%2?d:c)))
   art+=grid(4,2,(x,y,i)=>g(x+15,y,`<path d="M-15-30L15 30M-15 30L15-30" fill="none" stroke="${e}" stroke-width="1.15" stroke-dasharray="3 1"/>`))
  }else if(n===20||n===21){
   const m=n===20?32:80,u=120/m
   const yarn=i=>n===20?Math.floor(i/4)%2:i%40<24?Math.floor(i/4)%2:Math.floor(i/2)%2
   let path=''
   for(let y=0;y<m;y++)for(let x=0;x<m;x++){
    if(yarn((x-y+m)%4<2?x:y))path+=`M${x*u} ${y*u}h${u}v${u}h-${u}Z`
   }
   art=p(path,c)+(n===21?grid(2,2,(x,y)=>rect(x-12,y-30,1.1,60,d)+rect(x-30,y-12,60,1.1,d)):'')
  }else if(n===22)art=seq(6,i=>`<path d="M${i*20+10} 0v120" stroke="${c}" stroke-width=".86" stroke-dasharray="2.6 .4"/>`)
  else if(n===24)art=grid(4,4,(x,y,i,j)=>dot(x+15*(j%2),y,8))
  else if(n===25)art=seq(3,j=>g(0,j*40,rect(0,.5,120,1,d)+rect(0,38,120,1,d)+seq(3,i=>g(i*40,0,l('M0 33H33V11H13V18H25V26H6V4H40V33',c,3.6)))))
  else if(n===27){
   // Keep only the part of each wave above the arcs in the next row.
   const arc=seq(4,i=>{const r=20-i*4.7;return l(`M${-r} 0a${r} ${r} 0 0 1 ${2*r} 0`,c,2.3)})
   defs+='<clipPath id="wave"><path d="M-20-21H20V-10A20 20 0 0 0 0 10A20 20 0 0 0-20-10Z"/></clipPath>'
   art=grid(3,12,(x,y,i,j)=>g(x+j%2*20,y,'<g clip-path="url(#wave)">'+arc+'</g>'))
  }else if(n===28||n===30){
   if(n===28){
    const tri=l('M0 0H40L20 34.5ZM0 0L20 11.5L40 0M20 11.5V34.5',c,1.18)
    art=grid(3,4,(x,y,i,j)=>g(i*40+j%2*20,j*34.5,tri+g(20,34.5,tri,0,1,-1)))
   }else{
    const hex='M0-23L20-11.5V11.5L0 23L-20 11.5V-11.5Z'
    art=grid(3,4,(x,y,i,j)=>g(x+20*(j%2),y,l(hex,c,1.6)+g(0,0,l(hex,c,.8),0,.79)+flower(0,0,1.15,d,e,6)))
   }
  }else if(n===29)art=grid(3,3,(x,y)=>ring(x,y,20,c,1.5)+ring(x-20,y-20,20,c,1.5)+dot(x,y-20,1.65,d)+dot(x-20,y,1.65,d))
  else if(n===31)art=seq(120,i=>{
   const k=Math.abs((i%60)-30),offset=i<60?0:60,jitter=(rand()-.5)*9
   return g(i,offset,seq(4,j=>{const h=Math.max(0,60-12*j-2*k+jitter);return rect(0,60-h,1,2*h,[c,bg,d,e][j])}))
  })
  else if(n===32)art=grid(2,2,(x,y)=>g(x,y,p(poly(16,29,15.7),c,d,1.7)+p(poly(16,19,10.3),bg,d,.9)+p(poly(8,8,4),e)+g(-30,-30,p('M-5-18H5V-5H18V5H5V18H-5V5H-18V-5H-5Z',c,d,1.4))))
  const tile=mode==='tile',mock=mode==='product',w=tile?120:360,h=tile?H:288
  const k=tile?1:scale/100*(mock?.59:1)
  def('unit',art)
  const copies=(dim,pitch)=>Math.ceil(dim/2/k/pitch)+1
  const nx=copies(w,120),ny=copies(h,H)
  const surface=rect(0,0,w,h,bg)+g(w/2,h/2,seq(ny*2+1,j=>seq(nx*2+1,i=>ref('unit',(i-nx-.5)*120,(j-ny-.5)*H))),0,k)
  let board=surface
  if(mock){
   const gradient=(id,stops,dir='')=>`<linearGradient id="${id}" ${dir}>${stops.map(([offset,col,opacity])=>`<stop offset="${offset}" stop-color="${col}" stop-opacity="${opacity}"/>`).join('')}</linearGradient>`
   const shade='#24180e',hi='#fff'
   defs+=gradient('fold',[[0,shade,.26],[.04,hi,.14],[.09,shade,.12],[.28,hi,.03],[.7,shade,.03],[.9,hi,.15],[1,shade,.25]])+gradient('bag',[[0,shade,.25],[.08,hi,.13],[.23,shade,.06],[.42,hi,.12],[.8,hi,.03],[1,shade,.26]])+`<radialGradient id="loft"><stop stop-color="#fff" stop-opacity=".13"/><stop offset=".7" stop-color="${shade}" stop-opacity=".05"/><stop offset="1" stop-color="${shade}" stop-opacity=".38"/></radialGradient><filter id="blur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5"/></filter>`
   const outline=['M68 32H292V256H68Z','M58 37Q180 50 301 37Q290 144 301 251Q180 243 58 251Q70 144 58 37Z','M104 32H262V254H104Q96 254 96 246V40Q96 32 104 32Z','M84 84Q180 89 276 84L269 252Q180 262 91 252Z'][product]
   defs+=`<clipPath id="outline">${p(outline,hi)}</clipPath>`
   const loop='M132 92C132 6 228 6 228 92'
   const below=['','',rect(99,36,164,221,bg,6)+rect(106,35,154,220,'#f6f3ea',4),l(loop,c,13)+l(loop,bg,7)][product]
   const above=[
    p('M69 33H291V255H69Z','none',c,12)+l('M78 42H282V246H78Z',bg,1.6)+l('M80 44H280V244H80Z',c,1.4),
    p(outline,'url(#loft)',c,2)+seq(4,i=>g(i%2?298:62,i<2?39:250,p('M0 0L44 26L13 5L40 7Z','#31201421'),0,i%2?-1:1,i<2?1:-1)),
    rect(97,32,9,222,'#150d083f')+rect(107,32,1,222,'#ffffff8c')+rect(237,32,8,222,c)+rect(237,32,1.5,222,'#ffffff4a'),
    l('M84 95Q180 100 276 95M92 245Q180 254 269 245','#44221166',.85)+[132,228].map(x=>rect(x-7,84,14,31,c)+l('M'+(x-5)+' 90l10 22h-10l10-22Z',bg,.75)).join('')
   ][product]
   const object=`<g transform="translate(4 7)" filter="url(#blur)">${p(outline,'#382a1b60')}</g>${below}<g clip-path="url(#outline)">${surface}${p(outline,product===3?'url(#bag)':'url(#fold)')}${above}</g>`
   board=rect(0,0,w,h,'#E6E2D9')+g(180,144,g(-180,-144,object),[-6,4,-8,0][product])
  }
  const res=tile?12:5
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w*res}" height="${h*res}" viewBox="0 0 ${w} ${h}"><defs>${defs}</defs>${board}</svg>`
 }
 const frame=(a,...args)=>`<img alt="${a.name} 예시" class="patternPlate" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg(a,...args))}">`
 return {svg,frame}
})()
