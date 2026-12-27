'use strict'
// Package coordinates are nominal millimetres. One renderer supplies the artwork for flat and folded faces.
const packArt=(()=>{
 const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
 const path=(d,c)=>`<path d="${d}" fill="${c}" fill-rule="evenodd"/>`
 const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const line=(d,c,w=.45,dash='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-dasharray="${dash||'none'}"/>`
 const text=(x,y,s,t,c,anchor='middle',ls=.11)=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" font-family="Arial, sans-serif" font-weight="bold" text-anchor="${anchor}" letter-spacing="${ls*s}">${esc(t)}</text>`
 const group=(tr,s)=>`<g transform="${tr}">${s}</g>`
 const move=(x,y,s)=>group(`translate(${x} ${y})`,s)
 const scale=(x,y,k,s)=>group(`translate(${x} ${y}) scale(${k})`,s)
 const loop=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const port=(x,y,w,h,content)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="hidden">${content}</svg>`
 const logo=(a,x,y,k,ink,accent,small=false)=>scale(x,y,k/550,brandInk(a.logo.vector[small?'small':'final'],ink,accent))
 const pane=(w,h,c)=>rect(0,0,w,h,c)
 const isTray=a=>a.kind==='lid'
 function front(a,w,h,model=false){
  const [bg,ink,ac]=a.colors,n=a.no,m=w*.5,unit=Math.min(w,h)
  let art=pane(w,h,bg)
  const wave=(y,amp,color)=>path(`M0 ${y}q${w*.25} ${-amp} ${m} 0t${m} 0V${h}H0Z`,color)
  const bottom=h*(n===18?.892:a.kind==='pouch'?.885:.92)
  let cy=.46,sw=.92
  if(n===1){
   art+=circle(m,h*.72,w*.078,ac)+line(`M${m} ${h*.6}v${h*.18}`,ac,.42)
   sw=.82;cy=.39
  }
  if(n===2)art+=loop(6,i=>loop(2,j=>rect(w*(.11+i*.135),h*(.73+j*.055),w*.112,h*.042,(i+j)%2?ac:ink)))
  if(n===3)art+=rect(0,0,w*.032,h,ac)+rect(w*.968,0,w*.032,h,ac)
  if(n===4){
   cy=.32;sw=.86
   const r=w*.225,y=h*.665
   if(model)art+=circle(m,y,r,'#7D3818')+circle(m,y,r*.95,'#FE9A1F')+circle(m,y,r*.83,'#FFCB51')+loop(9,i=>group(`rotate(${i*40} ${m} ${y})`,path(`M${m} ${y-1}l${-r*.245} ${-r*.7}q${r*.23} ${-r*.09} ${r*.49} 0Z`,'#ED771D')))+circle(m,y,r*.12,'#FFF4CE')
   else art+=circle(m,y,r,'#fff')
  }
  if(n===5){
   cy=.32
   art+=path(`M0 ${h*.69}L${w*.42} ${h*.48}L${w} ${h*.69}V${h*.82}H0Z`,ink)+path(`M0 ${h*.77}L${w*.68} ${h*.55}L${w} ${h*.71}V${h*.82}H0Z`,ac)
  }
  if(n===6||n===13||n===24)sw=n===13?.64:.94
  if(n===7){sw=1.23;cy=.49;art+=line(`M0 ${h*.15}H${w}M0 ${h*.84}H${w}`,ac,.48)}
  if(n===8)art+=loop(8,i=>circle(w*(i%2?.83:.17),h*(.24+Math.floor(i/2)*.17),w*(i%3===0?.056:.029),ac))
  if(n===9){sw=.94;art+=rect(w*.08,h*.15,w*.84,.5,ink)+rect(w*.08,h*.79,w*.84,.5,ink)}
  if(n===10){cy=.43;art+=wave(h*.72,h*.19,ac)+wave(h*.786,h*.118,ink)}
  if(n===11){
   cy=.38;sw=.8
   art+=loop(6,i=>loop(2,j=>{
    const x=w*(.074+i*.146),y=h*(.633+j*.098)
    return rect(x,y,w*.115,h*.077,ink)+rect(x+w*.016,y+w*.016,w*.083,h*.077-w*.032,bg)+circle(x+w*.057,y+h*.038,w*.021,ac)
   }))
  }
  if(n===12){cy=.37;art+=wave(h*.704,h*.19,ac)}
  if(n===14){
   cy=.31
   art+=loop(3,i=>{
    const x=w*[.19,.5,.81][i],y=h*[.67,.58,.7][i],r=w*(i===1?.12:.09)
    return line(`M${x} ${y}Q${m} ${h*.8} ${x} ${h*.85}`,ink,1)+loop(7,j=>group(`rotate(${j*360/7} ${x} ${y})`,circle(x,y-r*.8,r*.55,i===1?ink:ac)))+circle(x,y,r*.56,bg)
   })
  }
  if(n===15){
   sw=.66
   art+=loop(5,i=>`<circle cx="${m}" cy="${h*.46}" r="${w*(.33+i*.042)}" stroke="${ac}" fill="none" stroke-width=".66"/>`)
  }
  if(n===16){cy=.31;sw=.64;art+=text(m,h*.818,w*.62,'03',ac,'middle',-.065)}
  if(n===17){
   const s=unit*1.02
   art+=logo(a,m-1,h*.5-1,s,'#fff9ef','#fff9ef',true)+logo(a,m+.8,h*.5+.8,s,'#988776','#988776',true)+logo(a,m,h*.5,s,bg,bg,true)
  }
  if(n===18){
   sw=1.11
   art+=line(`M${w*.05} ${h*.06}h${w*.9}v${h*.88}h${-w*.9}Z`,ink,.55)
  }
  if(n===19)art+=loop(18,i=>line(`M0 ${i*h*.1}l${w} ${-w}`,ac,2.8))
  if(n===20){
   cy=.41
   art+=loop(11,i=>path(`M${w*i/10} ${h*(.74-.11*Math.sin(i*2)**2)}l${w*.08} ${h*.16}h${-w*.16}Z`,ink))
  }
  if(n===21){
   cy=.31;sw=.7
   const y=h*.704,r=h*.173
   art+=circle(m-r*.56,y,r,ink)+circle(m+r*.56,y,r,ac)+path(`M${m} ${y-.828*r}a${r} ${r} 0 0 1 0 ${1.656*r}a${r} ${r} 0 0 1 0 ${-1.656*r}Z`,'#491B38')
  }
  if(n===22&&model)art+=circle(m,h*.43,unit*.365,'#eebca5')
  if(n===23)art+=rect(0,h*.136,w,h*.018,ac)+rect(0,h*.816,w,h*.018,ac)
  if(n===24){cy=.36;sw=.77;art+=path(`M0 ${h*.7}L${w*.27} ${h*.58}L${w*.71} ${h}H0Z`,ac)+path(`M${w*.26} ${h}L${w*.79} ${h*.57}L${w} ${h*.72}V${h}Z`,ink)}
  if(n===25)art+=loop(5,i=>circle(w*(.2+.15*i),h*.765,w*.035,ac))
  if(n===26||n===29){cy=.5;art+=wave(.79*h,h*.11,ac)}
  if(n===29)art+=path('M9 16L13 18L9 20Z',ink)
  if(n===27){
   cy=.54
   art+=rect(0,13,w,7,ink)+text(m,17.9,3,'PULL    ›    ›    ›',bg)
  }
  if(n===28){cy=.49;sw=.86}
  if(n===30)art+=rect(0,h*.74,w,h*.086,ink)+text(m,h*.804,h*.058,a.amount, bg)
  if(n===31){sw=.87;art+=rect(0,h*.954,w,h*.046,ac)}
  if(n===32)art+=rect(w*.1,h*.69,w*.8,.56,ac)
  if(n!==17)art+=logo(a,m,h*cy,unit*sw,ink,ac)
  const captionY=[26,29].includes(n)?.218:n===28?.195:n===27?.25:n===8?.14:n===18?.122:.099
  art+=text(m,h*captionY,Math.min(w*.045,h*.048,w*.078*10/a.product.length),a.product,ink)
  art+=text(m,bottom,Math.min(w*.043,h*.041),n===30?'ROOM SCENT':a.amount,[10,24].includes(n)?bg:n===12?bg:ink)
  return port(0,0,w,h,art)
 }
 function panel(a,k,w,h,model=false){
  const [bg,ink,ac]=a.colors
  if(k===0)return front(a,w,h,model)
  if(k===2&&a.kind==='tube'){
   let back=pane(w,h,bg)
   for(const x of [w*.25,w*.75]){
    back+=text(x,h*.3,w*.033,x<w/2?'SERIES':'NET WT',ink)
    back+=loop(6,i=>rect(x-w*.18,h*(.36+i*.033),w*.36,h*.01,ink))
    back+=text(x,h*.68,w*.045,x<w/2?'Nº '+a.no:a.amount,ink)
   }
   return back
  }
  const color=k===1&&![12,27].includes(a.no)?ink:bg,fg=color===ink?bg:ink
  let s=pane(w,h,color)
  if(a.no===12)s+=path(`M0 ${h*.704}q${w*.25} ${-h*.19} ${w*.5} 0t${w*.5} 0V${h}H0Z`,ac)
  if(a.no===27)s+=rect(0,13,w,7,ink)
  if(k===1||k===3){
   s+=logo(a,w*.5,h*.24,Math.min(w*.91,h*.55),fg,fg,true)
   s+=group(`translate(${w/2} ${h*.64}) rotate(-90)`,text(0,0,Math.min(w*.109,h*.04),a.product,fg))
  }else{
   s+=text(w*.5,h*.267,Math.min(w*.053,h*.048),a.product,fg)
   s+=loop(7,i=>rect(w*.12,h*(.33+i*.036),w*(i===6?.44:.76),h*.011,fg))
   s+=loop(22,i=>rect(w*(.19+i*.028),h*.738,w*(i%3===0?.02:.01),h*.095,a.no===12?bg:fg))
   s+=text(w*.5,h*.9,w*.033,'SAMPLE  /  '+String(a.no).padStart(2,'0'),a.no===12?bg:fg)
  }
  return port(0,0,w,h,s)
 }
 function lid(a,w,d){
  const [bg,ink,ac]=a.colors
  return pane(w,d,bg)+logo(a,w*.5,d*.5,Math.min(w*.74,d*1.18),ink,ac,true)
 }
 function measures(a){
  const {w,d,h,kind}=a
  const tube=kind==='tube',flat=kind==='pouch',tray=isTray(a),prism=kind==='prism'
  const band=kind==='drawer'||kind==='sleeve'
  const widths=prism?[w,w,w]:tube?[Math.PI*w*.25,Math.PI*w*.25,Math.PI*w*.25,Math.PI*w*.25]:[w,d,w,d]
  const tab=Math.min(14,Math.floor(w*.15))
  return {tube,flat,tray,prism,band,widths,tab}
 }
 function pickNames(a){
  if(a.kind==='pouch')return ['앞면','뒷면']
  if(isTray(a))return ['덮개','받침']
  if(a.kind==='prism')return ['앞면','오른쪽','왼쪽']
  if(a.kind==='tube')return ['앞면','옆면','뒷면','반대 옆면']
  return ['앞면','오른쪽','뒷면','왼쪽']
 }
 function buildNet(a){
  const {w,d,h,kind}=a,{tube,flat,tray,prism,band,widths,tab}=measures(a)
  const [bg,ink,ac]=a.colors
  let cw=0,ch=0,art='',cuts='',folds='',joins='',extras='',selection=[]
  const cut=cmd=>{cuts+=cmd+' '}
  const fold=cmd=>{folds+=cmd+' '}
  const join=(x,y,b,t)=>{joins+=rect(x,y,b,t,'#ef991f',0)}
  const zone=(x,y,b,t)=>{selection.push([x,y,b,t])}
  const frame=(x,y,b,t)=>`M${x} ${y}h${b}v${t}h${-b}Z`
  const special=cmd=>{extras+=cmd+' '}
  function trayPiece(x,y,W,H,D,base){
   const inner=kind==='drawer'?ac:ink
   const X=x+W,Y=y+H,j=Math.min(D*.62,W*.17)
   if(base&&a.no===31){
    art+=move(x,y,pane(W,H,ac)+logo(a,W*.5,H*.5,W*.96,ink,bg,true))
   }else art+=move(x,y,base?pane(W,H,inner):front(a,W,H))
   for(const [xx,sgn] of [[x,-1],[X,1]]){
    art+=rect(sgn<0?x-D:X,y,D,H,base?inner:bg)
    cut(`M${xx} ${y}h${D*sgn}v${H}h${-D*sgn}`)
    fold(`M${xx} ${y}V${Y}`)
   }
   for(const [yy,sgn] of [[y,-1],[Y,1]]){
    const yy2=yy+D*sgn
    art+=rect(x,Math.min(yy,yy2),W,D,base?inner:bg)
    fold(`M${x} ${yy}H${X} M${x} ${yy}V${yy2}M${X} ${yy}V${yy2}`)
    cut(`M${x} ${yy}H${x-j}L${x-j*.75} ${yy2}H${X+j*.75}L${X+j} ${yy}H${X}`)
    join(x-j*.75,Math.min(yy,yy2),j*.75,D);join(X,Math.min(yy,yy2),j*.75,D)
   }
  }
  if(flat){
   cw=w*2+12;ch=h
   for(const i of [0,1]){
    const x=i*(w+12)
    zone(x,0,w,h)
    art+=move(x,0,panel(a,i*2,w,h))
    if(a.no===29)cut(`M${x} 0h${w}v16l-3 2 3 2V${h}H${x}V20l3 -2 -3 -2Z`)
    else cut(frame(x,0,w,h))
    join(x,0,w,8);join(x,h-8,w,8);join(x,8,6,h-16);join(x+w-6,8,6,h-16)
    if(a.no===26)special(`M${x+6} 19h${w-12}M${x+6} 23h${w-12}`)
    if(a.no===29)special(`M${x+3} 18h${w-6}`)
   }
  }else if(tube){
   const b=widths[0],len=w*Math.PI
   cw=len+6;ch=h+w+12
   // The label seam bisects the back. Keep the two information blocks on either side.
   ;[3,0,1].forEach((k,i)=>{
    const x=(i+.5)*b
    art+=move(x,0,panel(a,k,b,h))
    selection[k]=[x,0,b,h]
   })
   const rear=panel(a,2,b,h)
   art+=port(0,0,b/2,h,move(-b/2,0,rear))+port(3.5*b,0,b/2,h,rear)
   selection[2]=[0,0,b/2,h]
   join(len,0,6,h);cut(frame(0,0,cw,h))
   const r=w*.47
   art+=circle(cw/2,h+6+r,r,bg)+logo(a,cw/2,h+6+r,w,ink,ac,true)
   cut(`M${cw/2-r} ${h+6+r}a${r} ${r} 0 1 0 ${r*2} 0a${r} ${r} 0 1 0 ${-r*2} 0Z`)
  }else if(tray){
   const f=Math.round(d*.68)
   cw=2*w+2+2*d+2*f+14;ch=h+2*d
   trayPiece(f,d-1,w+2,h+2,f,false);zone(f,d-1,w+2,h+2)
   const x=2*f+w+16+d
   trayPiece(x,d,w,h,d,true);zone(x,d,w,h)
  }else{
   const len=widths.reduce((sum,x)=>sum+x,0),reach=prism?Math.sqrt(3)*w/2:band?0:d+tab
   const top=reach,bottom=top+h
   cw=len+tab;ch=h+2*reach
   let x=tab
   cut(`M${x} ${top}L0 ${top+4}V${bottom-4}L${x} ${bottom}M${cw} ${top}V${bottom}`)
   join(0,top+4,tab,h-8)
   widths.forEach((b,i)=>{
    art+=move(x,top,panel(a,i,b,h))
    zone(x,top,b,h)
    fold(`M${x} ${top}V${bottom}`)
    for(const [y,sgn] of [[top,-1],[bottom,1]]){
     const X=x+b
     if(band){
      if(kind==='drawer'&&i===0&&sgn<0)cut(`M${x} 0H${x+w/2-12}a12 12 0 0 0 24 0H${X}`)
      else cut(`M${x} ${y}H${X}`)
     }else if(prism){
      if(i!==0){cut(`M${x} ${y}H${X}`);continue}
      const mid=x+b/2,tip=y+sgn*reach,j=w*.1
      art+=path(`M${x} ${y}L${mid} ${tip}L${X} ${y}Z`,bg)
      fold(`M${x} ${y}L${mid} ${tip}L${X} ${y}Z`)
      cut(`M${x} ${y}l${-j*.5} ${sgn*j*1.5}L${mid-j} ${tip}H${mid+j}L${X+j*.5} ${y+sgn*j*1.5}L${X} ${y}`)
      joins+=path(`M${x} ${y}l${-j*.5} ${sgn*j*1.5}L${mid-j} ${tip}H${mid+j}L${X+j*.5} ${y+sgn*j*1.5}L${X} ${y}L${mid} ${tip}Z`,'#ef991f')
     }else if(i===1||i===3){
      const len=Math.min(d*.72,w*.44)
      fold(`M${x} ${y}H${X}`)
      cut(`M${x} ${y}l${d*.14} ${sgn*len}h${d*.72}L${X} ${y}`)
     }else if(i===((kind==='reverse'&&sgn>0)?2:0)){
      const Y=y+d*sgn
      fold(`M${x} ${y}H${X}M${x} ${Y}H${X}`)
      cut(`M${x} ${y}V${Y}l3 ${sgn*tab}h${w-6}L${X} ${Y}V${y}`)
      art+=move(x,Math.min(y,Y),sgn<0?lid(a,w,d):pane(w,d,ink))
     }else cut(`M${x} ${y}H${X}`)
    }
    x+=b
   })
   if(kind==='window'){
    const r=.225*w,cy=top+.665*h
    cut(`M${tab+w/2-r} ${cy}a${r} ${r} 0 1 0 ${r*2} 0a${r} ${r} 0 1 0 ${-r*2} 0Z`)
   }
   if(a.no===27)special(`M${tab} ${top+13}H${cw}M${tab} ${top+20}H${cw}`)
   if(kind==='hang'){
    const tx=cw/2-23,ty=ch+6
    cut(frame(tx,ty,46,42)+`M${tx+18} ${ty+11}a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z`)
    art+=rect(tx,ty,46,42,bg);join(tx,ty+24,46,18);ch+=50
   }
   if(kind==='drawer'){
    const W=w-2,H=h-2,D=d-1
    trayPiece((cw-W)/2,h+14+D,W,H,D,true)
    ch=h+14+H+2*D
   }
  }
  return {cw,ch,cuts,folds,joins,extras,art,selection}
 }

 let seq=0
 function net(a,plain=false,selected=-1,standalone=false){
  const prefix=standalone?'':'flat'+(++seq)+'-'
  const {cw,ch,cuts,folds,joins,extras,art,selection}=buildNet(a)
  const pad=8,u=Math.max(cw,ch)/450
  const highlight=([x,y,w,h])=> `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" fill-opacity=".13" stroke="#131318" stroke-width="${6*u}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#DFEF36" stroke-width="${3.4*u}"/>`
  let frame=selected<0?'':highlight(selection[selected])
  if(a.kind==='tube'&&selected===2){
   const [,y,w,h]=selection[2]
   frame+=highlight([cw-6-w,y,w,h])
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" class="packNet" role="img" aria-label="${a.name} ${plain?'구조선':'전개도'}" width="${cw+pad*2}mm" height="${ch+pad*2}mm" viewBox="-8 -8 ${cw+16} ${ch+16}">
   ${plain?'':`<g id="${prefix}artwork">${art}</g>`}
   <g id="${prefix}bond" opacity=".65">${joins}</g>
   <g id="${prefix}cut">${line(cuts,'#E72B45',u*1.45)}</g>
   <g id="${prefix}crease">${line(folds,'#1672FF',u*1.45,`${4.4*u} ${2.7*u}`)}</g>
   <g id="${prefix}feature">${line(extras,'#9222CD',u*1.9,`${2*u} ${1.8*u}`)}</g>
   ${frame}</svg>`
 }
 function studio(a,selected=-1,transparent=false){
  const id='pkg'+(++seq),url=k=>'url(#'+id+k+')'
  const {w,h,d,kind,no}=a,[paper,ink,ac,stage]=a.colors
  const k=Math.max(0,selected)
  const gradient=(key,values,vertical=false)=>`<linearGradient id="${id+key}" x2="${vertical?0:1}" y2="${vertical?1:0}">${values.map(([pos,c,alpha])=>`<stop offset="${pos}" stop-color="${c}" stop-opacity="${alpha}"/>`).join('')}</linearGradient>`
  const defs=`<defs>${gradient('light',[[0,'white',.36],[.45,'white',.07],[1,'black',.12]])}
  ${gradient('round',[[0,'black',.29],[.08,'black',.1],[.26,'white',.19],[.46,'white',0],[.84,'black',.2],[.96,'black',.34],[1,'black',.15]])}
  ${gradient('satin',[[0,'white',.22],[.07,'white',.05],[.33,'white',.02],[.8,'black',.03],[1,'black',.12]])}
  ${gradient('shine',[[0,'white',0],[.43,'white',0],[.56,'white',.23],[.62,'white',0],[1,'black',.05]],true)}
  <filter id="${id}blur" x="-100%" y="-150%" width="300%" height="400%"><feGaussianBlur stdDeviation="9"/></filter></defs>`
  let obj='',W=w,H=h,cluster=false
  const oval=(x,y,rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`
  if(kind==='tube'){
   const b=w*Math.PI/4
   obj+=pane(w,h,paper)
   obj+=port(0,0,w,h,group(`scale(${w/b} 1)`,panel(a,k,b,h,true)))
   obj+=rect(0,-4,w,10,ink)+rect(0,h-1,w,4,ink)+line(`M0 6H${w}`,'#0005',.7)
   obj+=rect(0,-4,w,h+7,url('round'))
   obj+=oval(w/2,-4,w/2,w*.075,paper)+oval(w/2,-4,w*.47,w*.063,ink)+oval(w/2,-4,w*.45,w*.056,paper)
   obj+=group(`translate(${w/2} -4) scale(1 .13)`,logo(a,0,0,w,ink,ac,true))
   obj=move(0,w*.075+4,obj);H=h+w*.075+7
  }else if(kind==='pouch'){
   obj+=panel(a,k===0?0:2,w,h,true)
   obj+=rect(0,0,w,h,url('satin'))+rect(0,0,w,8,'#0001')+rect(0,h-8,w,8,'#0002')
   obj+=loop(4,i=>line(`M1 ${i*1.5+1.7}H${w-1}M1 ${h-i*1.5-1.7}H${w-1}`,'#0003',.35))
   for(const x of [0,w-6]){
    obj+=rect(x,8,6,h-16,'#0001')+line(`M${x+3} 10V${h-9}`,'#fff4',.8)
   }
   obj+=path(`M6 8L${w*.38} 8L13 12V${h-16}L6 ${h-8}Z`,'#fff3')
   obj+=path(`M${w-6} 8L${w-17} 17V${h-16}L${w-6} ${h-8}Z`,'#0001')
   if(no===26)obj+=rect(5,18,w-10,6,'#0002')+line(`M6 19H${w-6}M6 22H${w-6}`,'#fff9',.9)
   if(no===29)obj+=path(`M0 16L3 18L0 20ZM${w} 16l-3 2 3 2Z`,stage)+line(`M6 18H${w-6}`,ink,.5,'2 2')
  }else{
   const tray=isTray(a),prism=kind==='prism',wrap=kind==='sleeve',drawer=kind==='drawer'
   const xx=!tray&&!prism&&k%2?d:w,zz=prism?w:!tray&&k%2?w:d
   const depth=zz*(prism?.64:.52),rise=zz*(prism?.23:.29),tilt=.082,drop=xx*tilt
   const ext=wrap?(no===32?15:5):drawer?12:0
   let face=tray?(k===1?(no===31?pane(xx,h,ac)+logo(a,xx/2,h/2,w*.96,ink,paper,true):pane(w,h,ink)):front(a,w,h,true)):panel(a,k,xx,h,true)
   let side=tray?rect(0,0,zz,h,ink)+rect(0,0,d*.68,h,paper):panel(a,(k+1)%(prism?3:4),zz,h,true)
   let top=tray?rect(0,0,w,d,ink)+rect(0,0,w,d*.68,paper):lid(a,xx,zz)
   if(k===1&&tray){
    side=pane(zz,h,ink);top=pane(w,d,ink)
    face+=line(`M0 0H${xx}V${h}H0Z`,ink,2.6)+line(`M1 2H${xx-1}V${h-1}`,'#0003',3)
   }
   if(wrap||drawer){
    let inner=no===32?ac:no===22?'#E1B290':no===3?'#525651':no===28?ac:ink
    top=pane(xx,zz,inner)
    if(no===32)top+=line(`M${xx/2} 0V${zz}`,'#0009',1.2)
    face=rect(0,-ext,xx,h+2*ext,inner)+(no===32?line(`M${xx/2} ${-ext}V${h+ext}`,'#0009',1.2):'')+face
    side=rect(0,-ext,zz,h+2*ext,inner)+side
    if(drawer&&k===0)face+=path(`M${w/2-12} 0a12 12 0 0 0 24 0Z`,inner)
   }
   if(no===17||no===18||no===19)face+=rect(0,0,xx,h,url('shine'))
   if(no===20)face+=loop(145,i=>line(`M${(i*77.17)%xx} ${(i*43.3)%h}l.65 .26`,i%3?'#472b1970':'#fff7',.24))
   if(no===30&&k===0&&selected<0){
    cluster=true
    obj+=group('translate(-78 -9) rotate(-5)',panel({...a,amount:'NO. 10',colors:['#FFC599',ink,ac,stage]},0,w,h)+rect(0,0,w,h,url('satin')))
    obj+=group('translate(77 -15) rotate(6)',panel({...a,amount:'NO. 11',colors:['#A1D8CB',ink,ac,stage]},0,w,h)+rect(0,0,w,h,url('satin')))
   }
   const xEdge=xx+depth
   const topY=no===25?27:0
   const head=no===25?move(w*.5+depth-23,drop-24,path('M0 0H46V24H0ZM18 11a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z',paper)):''
   const roof=prism?path(`M0 ${rise}L${xx} ${drop+rise}L${xEdge} ${drop}Z`,paper):group(`matrix(1 ${tilt} ${depth/zz} ${-rise/zz} 0 ${rise-ext})`,group(`translate(0 ${zz}) scale(1 -1)`,top)+rect(0,0,xx,zz,'#fff2'))
   const flank=group(`matrix(${depth/zz} ${-rise/zz} 0 1 ${xx} ${rise+drop})`,side+rect(0,-ext,zz,h+2*ext,'#05051542'))
   const main=group(`matrix(1 ${tilt} 0 1 0 ${rise})`,face+rect(0,-ext,xx,h+2*ext,url('satin'))+line(`M${xx} 0V${h}`,'#fff5',.45))
   obj=move(cluster?80:0,ext+topY+(cluster?22:0),obj+head+roof+flank+main)
   W=cluster?238:xEdge;H=h+rise+drop+2*ext+topY+(cluster?22:0)
  }
  const ratio=Math.min(492/W,348/H),pw=W*ratio,ph=H*ratio
  const ground=225+ph/2
  const shade=`<g filter="${url('blur')}">${oval(395,ground-4,pw*.72,15,'#1D100D33')}${oval(352,ground-5,pw*.46,8,'#20150E5C')}</g>`
  return `<svg xmlns="http://www.w3.org/2000/svg" class="packModel" width="720" height="450" viewBox="0 0 720 450" role="img" aria-label="${a.name} ${a.use} ${selected<0?'조립 시안':pickNames(a)[k]}">${defs}${transparent?'':rect(0,0,720,450,stage)+rect(0,0,720,450,url('light'))}${shade}${scale((720-pw)/2,(450-ph)/2,ratio,obj)}</svg>`
 }
 return {net,studio,pickNames,buildNet}
})()
