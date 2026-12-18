'use strict'
const isoArt=(()=>{
 // ink, accent, secondary, warm, paper, foliage, water, paving, outside, glass
 const palettes=[
 '203247 EE5A39 197C86 F7B847 FFF5DA 66AD78 63C9DA E8DFC5 F8EDE0 245563',
 '192E46 F26A3E 3474AF F8C64B FDF2D5 73AD79 60BBC6 CFD9D6 F4E9D4 21445E',
 '20314C F87057 416ABB F9C74B F8F4E7 30A596 65CBDF C1D9E3 E5F1F3 304769',
 '1C3A40 E44B36 398278 F5C362 FFF4DB 74AB68 69C4BB C5DBC3 EDF3DF 205064',
 '322746 E06544 565594 F9BC53 FFECD5 439C83 61BBD3 EBD7B9 F5EBDC 45406E',
 '332C53 FF685B 7771BC FFC45C FFF2E9 559E85 7DD1D4 DDCCDB F6E6ED 3D3E6B',
 '392A33 E36535 236D74 FDAF4E FFF4D8 819D52 68B5B6 EBC894 F7E8CC 394860',
 '222947 ED6445 3665A4 F9BD47 FFF5DF 628F77 589EBF D6D6E4 EAE8F4 27375B',
 '283E50 A08870 536F84 C5ADA0 F4F6F0 6B918A 8AB6C3 E0EAF2 DCE6EE 45596E',
 '202A49 EF5635 0A7887 FFAC32 FEF2CD 309890 3FACCA AFD9D8 D8F1F3 214260',
 '171731 F44A63 424A91 FF9E54 99B1D4 338286 4F93BE 495881 222747 FFE295',
 '20253F EA4F42 3066B5 FAC446 F9F4EA 6BAC7E 62C9DA D4DBC7 EAF1E7 233D53'
 ].map(row=>row.split(' ').map(h=>'#'+h))
 const names={house:'박공 건물',shop:'차양 상점',path:'보행로',tree:'활엽수',box:'우편함',flowers:'꽃밭',fence:'울타리',cargo:'컨테이너',truck:'차량',crate:'나무 상자',tank:'물탱크',pipe:'배관',lamp:'조명',steps:'계단',block:'직육면체',pine:'침엽수',arch:'아치',bench:'벤치',tower:'빌딩',desk:'작업 책상',shelf:'서가',chair:'의자',plant:'화분',mat:'러그',table:'테이블',round:'원형 탁자',counter:'카운터',stool:'스툴',bed:'침대',sofa:'소파',sculpt:'조형물',train:'열차',deck:'부두',boat:'배',pool:'수면',tent:'텐트',bridge:'다리',stall:'가판대',beacon:'등대',speaker:'스피커',pillar:'기둥',umbrella:'파라솔',person:'인물'}
 const baseNames={grass:'잔디',yard:'포장 블록',room:'실내 마루',court:'광장',road:'보도와 차도',rail:'승강장과 철로',sea:'바다',canal:'수변 포장',snow:'눈밭'}
 const u=Math.sqrt(3)/2
 const fmt=n=>Number(n.toFixed(2))
 const repeat=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('')
 function blend(color,target,t){
  return '#'+[1,3,5].map(i=>Math.round(parseInt(color.slice(i,i+2),16)*(1-t)+parseInt(target.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('')
 }
 function gray(color){
  const [r,g,b]=color.slice(1).match(/../g).map(k=>parseInt(k,16))
  return '#'+Math.round(.21*r+.72*g+.07*b).toString(16).padStart(2,'0').repeat(3)
 }
 function frame(a,mode='art',options={}){
  const plan=mode==='plan',grid=mode==='grid'||plan,wire=mode==='wire',actors=mode==='people'
  const {right=false,shadows=true,step=1,selected=-1}=options
  const palette=mode==='value'?a.colors.map(gray):a.colors
  const [ink,red,blue,gold,white,leaf,water,paving,bg,glass]=palette
  const base=({grass:blend(leaf,white,.42),snow:white,sea:water,room:blend(paving,white,.45)})[a.base]||paving
  const dark=(c,t=.25)=>blend(c,ink,t),bright=(c,t=.18)=>blend(c,white,t)
  const list=a.objects
  const highest=Math.min(0,...list.map(o=>(o.x+o.y)/2-o.z-o.h),a.base==='room'?-4:0)
  const unit=plan?51:Math.min(41,557/(10.65-highest)),ox=400,oy=plan?64:320-unit*(10.65+highest)/2
  function P(x,y,z=0){
   return plan?[fmt(145+unit*x),fmt(oy+unit*y)]:[fmt(ox+u*unit*(x-y)),fmt(oy+unit*((x+y)/2-z))]
  }
  const poly=(points,c,stroke=c,width=.55)=>`<polygon points="${points.map(v=>v.join(',')).join(' ')}" fill="${c}" stroke="${stroke}" stroke-width="${width}"/>`
  const face=(points,c)=>poly(points.map(v=>P(...v)),c)
  const seg=([x,y],[x1,y1],c,w=1,extra='')=>`<path d="M${x} ${y}L${x1} ${y1}" stroke="${c}" stroke-width="${w}" ${extra}/>`
  const line=(v,k,c,w=1,extra='')=>seg(P(...v),P(...k),c,w,extra)
  const txt=(x,y,t,c=ink,size=15)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial,sans-serif" font-size="${size}" font-weight="700" fill="${c}">${t}</text>`
  const ellipse=([x,y],rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="${c}"/>`
  const dot=(v,r,c)=>ellipse(v,r,r,c)
  const fade=(o,body)=>`<g opacity="${o}">${body}</g>`
  const floor=(x,y,z,w,d,c)=>face([[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]],c)
  const front=(x,y,z,w,h,c)=>face([[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]],c)
  const side=(x,y,z,d,h,c)=>face([[x,y,z],[x,y+d,z],[x,y+d,z+h],[x,y,z+h]],c)
  const left=c=>dark(c,right?.33:.09),east=c=>dark(c,right?.08:.36)
  function box(x,y,z,w,d,h,c){
   return front(x,y+d,z,w,h,left(c))+side(x+w,y,z,d,h,east(c))+floor(x,y,z+h,w,d,bright(c,.13))
  }
  function cylinder(x,y,z,r,h,c,r2=r,lid=true){
   let res=''
   const point=(i,l,sz)=>[x+Math.cos(i*Math.PI/16)*sz,y+Math.sin(i*Math.PI/16)*sz,l]
   for(let j=-4;j<12;j++){
    const t=(j+4)/16
    res+=face([point(j,z,r),point(j+1,z,r),point(j+1,z+h,r2),point(j,z+h,r2)],dark(c,.04+.37*(right?t:1-t)))
   }
   return res+(lid?ellipse(P(x,y,z+h),unit*r2*Math.SQRT2*u,unit*r2/Math.SQRT2,bright(c,.18)):"")
  }
  function cage(o,col=ink,weight=1.2){
   const {x,y,z,w,d,h}=o
   const corners=[[x,y],[x+w,y],[x+w,y+d],[x,y+d]]
   return repeat(4,j=>{
    const v=corners[j],k=corners[(j+1)%4]
    return line([...v,z],[...k,z],col,weight)+(plan?'':line([...v,z],[...v,z+h],col,weight)+line([...v,z+h],[...k,z+h],col,weight))
   })
  }
  const pole=(x,y,z,h,r,c)=>box(x-r/2,y-r/2,z,r,r,h,c)
  function rails(x,y,z,w,d,h,c){
   const alongX=w>d,len=Math.max(w,d),count=Math.max(2,Math.round(len/.75))
   return repeat(count+1,j=>pole(x+(alongX?w*j/count:0),y+(alongX?0:d*j/count),z,h,.09,c))+box(x-.04,y-.04,z+h-.1,alongX?w+.08:.12,alongX?.12:d+.08,.11,c)
  }
  function person(o){
   const {x,y,z,w,d,h,c}=o
   const [xx,yy]=P(x+w/2,y+d/2,z),s=unit*h/100
   const coat=palette[c],skin=mode==='value'?'#C9C9C9':o.i%2?'#CA7D56':'#FFC08A'
   if(plan)return dot([xx,yy],12,coat)+dot([xx,yy-1],7,ink)
   const dir=o.i%2===0?1:-1
   const arm=seg([-12,-61],[-18,-38],skin,7)+seg([12,-61],[21,-45],skin,7)
   return `<g transform="translate(${xx} ${yy}) scale(${fmt(s)*dir} ${fmt(s)})">`+
    (shadows?fade(.21,ellipse([2,0],24,8,ink)):'')+
    seg([-6,-37],[-10,-4],ink,10)+seg([6,-37],[12,-4],ink,10)+seg([-11,-3],[-4,-3],white,6)+seg([12,-3],[19,-3],white,6)+arm+
    seg([-11,-62],[-14,-51],left(coat),11)+seg([11,-62],[15,-51],east(coat),11)+
    poly([[-12,-67],[8,-69],[14,-34],[-15,-35]],coat)+poly([[-12,-67],[-6,-66],[-6,-35],[-15,-35]],dark(coat))+
    dot([1,-78],13,skin)+dot([-1,-85],13,ink)+dot([-8,-78],8,ink)+dot([10,-76],1.7,ink)+
    (o.i%2?dot([-11,-95],7,ink):seg([-12,-86],[20,-86],gold,5)+ellipse([0,-90],13,8,gold))+'</g>'
  }
  function item(o){
   const {type,x,y,z,w,d,h}=o
   const x2=x+w,y2=y+d,t=z+h,m=x+w/2,q=y+d/2,c=palette[o.c],r=Math.min(w,d)/2
   if(type==='person')return person(o)
   if(plan){
    if(['tree','pine','tank','plant','beacon','round','umbrella','pillar'].includes(type))return dot(P(m,q),r*unit,c)+dot(P(m,q),r*unit*.46,bright(c,.3))
    return floor(x,y,z,w,d,bright(c,.15))+cage(o,ink,1.2)+(type==='steps'?repeat(5,i=>line([x,y+(i+1)*d/6],[x2,y+(i+1)*d/6],ink)):'')
   }
   const legs=(height,color)=>[.1,.9].map(i=>[.14,.86].map(j=>pole(x+w*i,y+d*j,z,height,.13,color)).join('')).join('')
   const cap=(height,color)=>box(x,y,z+height-.14,w,d,.14,color)
   const panes=(height,count)=>repeat(count,i=>{
    const b=w/count,e=d/count
    return front(x+b*(i+.13),y2,z+height,b*.74,.62,glass)+side(x2,y+e*(i+.13),z+height,e*.74,.62,glass)
   })
   function gable(body,roof){
    const b=z+body
    return face([[x,y2,b],[m,y2,t],[x2,y2,b]],left(roof))+
     face([[x,y,b],[m,y,t],[m,y2,t],[x,y2,b]],bright(c,.16))+
     face([[m,y,t],[x2,y,b],[x2,y2,b],[m,y2,t]],east(c))+
     line([x,y2,b],[m,y2,t],c,4)+line([m,y2,t],[x2,y2,b],c,4)+line([m,y,t],[m,y2,t],bright(c,.32),3)
   }
   switch(type){
    case 'mat':case 'path':return floor(x,y,z,w,d,c)+(type==='mat'?floor(x+.13,y+.13,z,w-.26,d-.26,bright(c,.24)):'')
    case 'house':{
     const b=.69*h
     return box(x,y,z,w,d,b,white)+gable(b,white)+
      front(m-.43,y2,z,.86,Math.min(1.95,b-.12),blue)+front(m-.29,y2,z+1,.57,.56,glass)+
      front(x+.18,y2,z+.95,w*.18,.75,glass)+side(x2,y+.3,z+.8,d-.6,.96,glass)+
      repeat(3,j=>side(x2,y+.24+j*(d-.6)/3,z+.8,.1,.96,white))+
      box(x2-.8,y+.46,t-.87,.46,.46,1,ink)+box(x2-.85,y+.41,t+.1,.56,.56,.13,c)
    }
    case 'shop':{
     const wh=h-.3
     return box(x,y,z,w,d,wh,white)+front(x+.22,y2,z+.46,w*.57,1.48,glass)+front(x+w*.65,y2,z,w*.27,2.1,c)+
      front(x+w*.69,y2,z+.8,w*.19,1,glass)+side(x2,y+.27,z+.63,d-.54,1.3,glass)+
      box(x+.08,y+.08,t-.3,w-.16,d-.16,.3,c)+
      box(x+.45,y+.5,t,.85,.85,.28,white)+
      repeat(9,j=>{const X=x+w*j/9,K=j%2?white:c
       return face([[X,y2,t-.45],[X+w/9,y2,t-.45],[X+w/9,y2+.55,t-.8],[X,y2+.55,t-.8]],K)+front(X,y2+.55,t-.97,w/9,.17,left(K))})
    }
    case 'tower':return box(x,y,z,w,d,h,c)+repeat(Math.floor(h/1.55),j=>panes(.55+j*1.55,3))+cap(h,white)+box(x+.48,y+.42,t,w*.39,d*.38,.26,ink)
    case 'steps':return repeat(6,j=>box(x,y+d*j/6,z,w,d/6,h*(6-j)/6,c))
    case 'arch':{
     const radius=w*.31,base=t-radius-.5,leftX=m-radius,rightX=m+radius
     const arch=i=>[m+radius*Math.cos(i*Math.PI/20),base+radius*Math.sin(i*Math.PI/20)]
     let s=box(x,y,z,leftX-x,d,h,c)+box(rightX,y,z,x2-rightX,d,h,c)
     s+=side(leftX,y,z,d,base-z,east(c))
     for(let i=0;i<20;i++){
      const [X,b]=arch(i),[X1,b1]=arch(i+1)
      s+=face([[X,y,b],[X1,y,b1],[X1,y2,b1],[X,y2,b]],dark(c,.48))+face([[X,y2,b],[X1,y2,b1],[X1,y2,t],[X,y2,t]],left(c))
     }
     return s+cap(h,bright(c,.14))
    }
    case 'fence':return rails(x,y,z,w,d,h,c)
    case 'tree':case 'pine':case 'plant':{
     const pot=type==='plant',cone=type==='pine'
     let s=pot?cylinder(m,q,z,r*.62,h*.35,white,r*.8):pole(m,q,z,h*.55,.25,ink)
     if(cone)return s+repeat(3,j=>cylinder(m,q,z+h*(.21+j*.18),r*(1-j*.17),h*.43,dark(c,.2-j*.09),.01))
     if(pot){
      for(let i=0;i<7;i++){
       const X=m+Math.cos(i*1.7)*r*.73,Y=q+Math.sin(i*1.7)*r*.73,Z=t-(i%4)*h*.12
       s+=line([m,q,z+h*.3],[X,Y,Z],dark(c,.28),2.5)+face([[m,q,z+h*.37],[X-.2,Y,Z-.36],[X,Y,Z],[X+.22,Y,Z-.35]],i%2?c:dark(c,.22))
      }
      return s
     }
     const center=P(m,q,z+h*.64),rad=r*unit
     return s+dot(center,rad,dark(c,.28))+dot([center[0]+(right?1:-1)*rad*.18,center[1]-rad*.22],rad*.86,c)+dot([center[0]+(right?1:-1)*rad*.39,center[1]-rad*.51],rad*.43,bright(c,.18))
    }
    case 'tank':return cylinder(m,q,z,r,h,c)+repeat(3,j=>cylinder(m,q,z+(h-.15)*j/2,r+.025,.1,white,r+.025,false))+cylinder(m,q,t,r*.32,.18,ink)
    case 'pillar':return cylinder(m,q,z,r,h,c)+cylinder(m,q,t-.16,r+.11,.16,bright(c))
    case 'pipe':return box(x,y,z,w,d,h,c)+repeat(3,j=>box(x-.05,y+j*d/3,z,w+.1,.12,h+.09,ink))
    case 'crate':return box(x,y,z,w,d,h,c)+line([x,y2,z],[x2,y2,t],dark(c,.4),3)+line([x2,y2,z],[x,y2,t],dark(c,.4),3)+line([m,y,t],[m,y2,t],white,4)
    case 'cargo':return box(x,y,z,w,d,h,c)+repeat(9,i=>front(x+.15+i*w/10,y2,z+.13,.075,h-.26,dark(c,.35)))+side(x2,q,z,.06,h,ink)+repeat(2,j=>line([x2,y+.37+j*d/2,z+.2],[x2,y+.37+j*d/2,t-.2],white,1.5))
    case 'box':return box(x,y,z,w,d,h,c)+front(x+.13,y2,z+.8,w-.26,.14,ink)+front(x+.3,y2,z+.45,w-.6,.18,white)
    case 'flowers':return box(x,y,z,w,d,h*.53,leaf)+repeat(11,i=>dot(P(x+.12+(w-.24)*(i%6)/5,y+.2+Math.floor(i/6)*.39,t),4,i%2?white:c))
    case 'pool':return box(x,y,z,w,d,h,water)+ripples(x,y,w,d,t)
    case 'deck':return box(x,y,z,w,d,h,c)+repeat(Math.floor(d*2),i=>line([x,y+i*.5,t],[x2,y+i*.5,t],dark(c),1.5))
    case 'bridge':return box(x+.15,y,z,.5,d,h,c)+box(x2-.7,y,z,.5,d,h,c)+box(x,y,t-.21,w,d,.21,c)+rails(x,y,t,w,.1,.76,ink)+rails(x,y2,t,w,.1,.76,ink)
    case 'tent':return gable(0,c)+face([[x+.65,y2,z],[m,y2,t-.65],[x2-.65,y2,z]],ink)
    case 'beacon':return cylinder(m,q,z,r,h*.73,white,r*.66)+cylinder(m,q,z+h*.28,r*.9,h*.16,c,r*.82,false)+cylinder(m,q,z+h*.72,r*.95,.22,ink)+cylinder(m,q,z+h*.75,r*.55,h*.17,gold)+cylinder(m,q,z+h*.91,r*.83,h*.09,c,.01)
    case 'boat':return face([[x,y,z+.8],[x2-.8,y,z+.8],[x2,q,z+.8],[x2-.8,y2,z+.8],[x,y2,z+.8]],white)+face([[x,y2,z+.8],[x2-.8,y2,z+.8],[x2,q,z+.8],[x2-.7,q,z+.05],[x+.21,y2,z+.05]],left(c))+box(x+.5,y+.33,z+.8,w*.44,d-.66,h-.8,white)+front(x+.62,y2-.33,t-.64,w*.37,.36,glass)+box(x+.41,y+.22,t,w*.5,d-.44,.12,red)
    case 'train':case 'truck':{
     const train=type==='train'
     let s=box(x,y,z+.24,w,d,h-.24,c)
     s+=train?panes(.94,7):box(x,y,z+.42,w*.61,d,h-.27,white)+front(x+w*.67,y2,z+.88,w*.27,.62,glass)
     s+=side(x2,y+.16,t-.84,d-.32,.58,glass)
     for(const p of [.12,.78])s+=side(x2,y+p*d,z+.46,.22,.19,gold)
     for(const p of [.21,.79]){
      const v=P(x+w*p,y2,z+.38)
      s+=ellipse(v,unit*.32,unit*.4,ink)+dot(v,.14*unit,white)
     }
     return s
    }
    case 'stall':return box(x,y,z,w,d,1,white)+legs(h,ink)+repeat(5,i=>box(x+.26+w*i*.17,y+.65,z+1,.45,.65,.28,[red,gold,leaf][i%3]))+repeat(9,i=>box(x+i*w/9,y,t-.23,w/9,d,.23,i%2?white:c))
    case 'bench':case 'sofa':case 'chair':{
     const seat=type==='bench'?.55:.67
     let s=legs(seat,ink)+box(x,y,z+seat-.2,w,d,.28,c)+box(x,y,z+seat,w,.25,h-seat,c)
     if(type==='sofa')s+=repeat(2,i=>box(x+i*(w-.34),y+.23,z+.7,.34,d-.23,.46,c))+box(x+.53,y+.38,z+.76,.82,.68,.31,gold)
     return s
    }
    case 'bed':return box(x,y,z,w,d,.42,ink)+box(x,y,z+.42,w,d,.49,white)+box(x,y+d*.32,z+.85,w,d*.68,.1,c)+box(x+.53,y+.15,z+.91,w-1,.65,.22,bright(c,.65))
    case 'counter':return box(x,y,z,w,d,h,c)+cap(h,white)+box(x+.25,y+.25,t,w*.23,d*.48,.5,ink)+cylinder(x2-.45,q,t,.19,.32,red)
    case 'table':return legs(h-.14,ink)+cap(h,c)
    case 'desk':return legs(1.05,ink)+cap(1.15,c)+box(m-.15,q-.3,z+1.15,.3,.3,.38,ink)+box(m-.96,q-.45,z+1.4,1.92,.18,.95,ink)+front(m-.86,q-.27,z+1.51,1.72,.74,water)+floor(m-.7,q+.3,z+1.17,1.4,.37,ink)
    case 'shelf':{
     let s=box(x,y,z,w,d,h,c)
     const count=Math.floor(d/.27)
     for(let i=0;i<4;i++){
      const b=z+.12+i*h/4
      s+=side(x2,y+.09,b,d-.18,h/4-.15,ink)
      for(let j=0;j<count-1;j++)s+=side(x2,y+.14+.27*j,b,.19,h/4-(j%3)*.06-.21,[white,red,blue,gold,leaf][(j+i*2)%5])
     }
     return s
    }
    case 'round':case 'stool':return cylinder(m,q,z,r*.21,h,ink)+cylinder(m,q,t-.14,r,.14,c)
    case 'umbrella':return pole(m,q,z,h,.1,ink)+cylinder(m,q,t-.6,r,.6,c,.05)+cylinder(m,q,z+.97,r*.58,.16,white)
    case 'speaker':{
     let s=box(x,y,z,w,d,h,c)
     for(const p of [.31,.72])s+=ellipse(P(m,y2,z+h*p),unit*w*.3,unit*w*.34,dark(paving,.59))+dot(P(m,y2,z+h*p),unit*.18,ink)
     return s
    }
    case 'lamp':return pole(m,q,z,h-.47,.12,ink)+box(x,y,t-.62,w,d,.5,gold)+cap(h,ink)
    case 'sculpt':{
     const top=[m,q,t],under=[m,q,z]
     const corners=[[x,q],[m,y],[x2,q],[m,y2]].map(v=>[...v,z+h*.45])
     return [2,3].map((j,i)=>face([corners[j],corners[(j+1)%4],under],dark(c,.42-i*.18))+face([corners[j],corners[(j+1)%4],top],i?bright(c,.18):c)).join('')
    }
    default:return box(x,y,z,w,d,h,c)
   }
  }
  function ripples(x,y,w,d,z){
   return fade(.51,repeat(28,i=>{
    const u=x+(i*13%31)/32*(w-.58),v=y+(i*7%33)/33*d
    return line([u,v,z],[u+.35+(i%3)*.09,v,z],i%4?white:ink,1.8)
   }))
  }
  function floorGrid(){
   return fade(.55,repeat(10/step+1,i=>line([i*step,0],[i*step,10],ink,.85)+line([0,i*step],[10,i*step],ink,.85)))
  }
  function walls(){
   let art=box(0,0,0,10,.3,4,white)+box(0,0,0,.3,10,4,paving)
   art+=front(2,.3,1.45,5.9,1.9,water)+side(.3,2,1.5,4.8,1.75,bright(water,.26))
   for(let i=0;i<4;i++)art+=front(2+1.94*i,.3,1.45,.1,1.9,white)+side(.3,2+1.56*i,1.5,.1,1.75,white)
   return art+box(1.9,.25,1.37,6.2,.22,.12,white)+box(.25,1.9,1.42,.22,5.1,.12,white)
  }
  function ground(){
   let art=plan?floor(0,0,0,10,10,base):box(0,0,-.52,10,10,.52,base)
   if(a.base==='room'&&!plan)art+=walls()
   if(a.base==='road'){
    art+=floor(0,5,0,10,3,dark(paving,.67))
    art+=repeat(6,i=>floor(2.2,5.12+i*.49,0,1.6,.25,white))
    art+=repeat(4,i=>floor(4.4+i*1.45,6.47,0,.75,.06,gold))
   }
   if(a.base==='rail'){
    art+=floor(0,4.9,0,10,3.1,dark(paving))
    art+=repeat(15,i=>floor(i*.67,5.3,0,.27,2.3,ink))
    art+=floor(0,5.6,0,10,.16,white)+floor(0,7,0,10,.16,white)+floor(0,4.55,0,10,.12,gold)
   }
   if(a.base==='sea')art+=ripples(0,0,10,10,0)
   if(['room','court','yard'].includes(a.base)&&!grid)art+=fade(.13,repeat(9,i=>line([0,i+1],[10,i+1],ink,.8)+(a.base==='room'?'':line([i+1,0],[i+1,10],ink,.8))))
   if(a.base==='grass')art+=fade(.4,repeat(53,i=>{const x=(i*37%95)/10,y=(i*29%93)/10;return line([x,y],[x+.14,y],leaf,2.8)}))
   return art
  }
  function cast(o){
   const {x,y,w,d,h,z,type}=o
   if(z>.1||h<.3||['person','arch','bridge','deck'].includes(type))return ''
   const dx=(right?.1:.42)*h,dy=(right?.42:.1)*h
   if(['pillar','plant','tree','pine','tank','stool','round','lamp','umbrella'].includes(type)){
    const q=Math.min(w,d)/2
    const points=Array.from({length:24},(_,i)=>{
     const theta=i*Math.PI/12,shift=Math.cos(theta)*dx+Math.sin(theta)*dy>0
     return P(Math.min(10,x+w/2+Math.cos(theta)*q+(shift?dx:0)),Math.min(10,y+d/2+Math.sin(theta)*q+(shift?dy:0)))
    })
    return poly(points,ink)
   }
   const pts=[[x,y],[x+w,y],[x+w+dx,y+dy],[x+w+dx,y+d+dy],[x+dx,y+d+dy],[x,y+d]]
   const arr=pts.map(([X,Y])=>P(Math.min(10,X),Math.min(10,Y)))
   return poly(arr,ink)+floor(x,y,z,w,d,ink)
  }
  const sorted=[...list].sort((a,b)=>{
   const depth=o=>(o.h<.3?-25:0)+o.x+o.y+(o.w+o.d)*.5+o.z*.35
   return depth(a)-depth(b)
  })
  // Draw supported components after their own platform, even near its back edge.
  for(const o of sorted.slice()){
   if(!o.z)continue
   const b=list.find(v=>v!==o&&Math.abs(v.h+v.z-o.z)<.01&&o.x>=v.x&&o.y>=v.y&&o.x+o.w<=v.x+v.w+.01&&o.y+o.d<=v.y+v.d+.01)
   if(b&&sorted.indexOf(b)>sorted.indexOf(o)){sorted.splice(sorted.indexOf(o),1);sorted.splice(sorted.indexOf(b)+1,0,o)}
  }
  let scene=`<rect width="800" height="640" fill="${bg}"/>`
  if(shadows&&!plan&&!wire)scene+=fade(.12,poly([[0,0],[10,0],[10,10],[0,10]].map(([x,y])=>P(x+.26,y+.26,-.62)),ink))
  scene+=wire?floor(0,0,0,10,10,white):ground()
  if(grid||wire||actors)scene+=floorGrid()
  if(shadows&&!plan&&!wire&&!actors)scene+=fade(.16,sorted.map(cast).join(''))
  sorted.forEach(o=>{
   if(mode==='bg'&&o.type==='person')return
   if(wire){scene+=fade(.82,cage(o));return}
   if(actors&&o.type!=='person'){scene+=fade(.12,cage(o));return}
   if(!plan&&!actors&&shadows&&o.h>.4&&o.type!=='person'){
    const round=['pillar','tree','pine','tank','plant','beacon','stool','lamp','sculpt'].includes(o.type)
    scene+=fade(.115,round?ellipse(P(o.x+o.w/2,o.y+o.d/2,o.z),o.w*.58*unit,o.d*.33*unit,ink):floor(o.x,o.y,o.z,o.w,o.d,ink))
   }
   scene+=item(o)
   if(grid&&['path','deck','pool','mat','block'].includes(o.type)){
    let lines=''
    for(let i=step;i<10;i+=step){
     if(o.x<i&&o.x+o.w>i)lines+=line([i,o.y,o.z+o.h],[i,o.y+o.d,o.z+o.h],ink,.8)
     if(o.y<i&&o.y+o.d>i)lines+=line([o.x,i,o.z+o.h],[o.x+o.w,i,o.z+o.h],ink,.8)
    }
    scene+=fade(.42,lines)
   }
  })
  if(grid||wire){
   if(plan){
    for(let i=0;i<=10;i+=2)scene+=txt(145+i*unit,48,i)+txt(123,oy+i*unit+5,i)
    scene+=txt(683,48,'X')+txt(123,603,'Y')
   }else{
    const p=[77,552]
    for(const [dx,dy,k,col] of [[44,25,'X',red],[-44,25,'Y',blue],[0,-51,'Z',ink]])
     scene+=seg(p,[77+dx,552+dy],col,3)+txt(77+dx*1.29,557+dy*1.29,k,bright(col,.1),17)
    scene+=dot(p,4,ink)
   }
  }
  if(list[selected]){
   const o=list[selected],mid=P(o.x+o.w/2,o.y+o.d/2,o.z+o.h)
   scene+=cage(o,white,5)+cage(o,ink,2.5)+dot(mid,16,ink)+txt(mid[0],mid[1]+5,selected+1,white,14)
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" class="isoPlate" width="1600" height="1280" viewBox="0 0 800 640" role="img" aria-label="${a.subject} · ${isoModes[mode]}" stroke-linejoin="round" stroke-linecap="round">${scene}</svg>`
 }
 return {names,baseNames,palettes,frame}
})()
