'use strict'
const posterArt=(()=>{
 const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
 const disk=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const path=(d,c)=>`<path d="${d}" fill="${c}"/>`
 const line=(d,c,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const move=(transform,s)=>`<g transform="${transform}">${s}</g>`
 const rotate=(deg,x,y,s)=>move(`rotate(${deg} ${x} ${y})`,s)
 const txt=(x,y,size,t,c,width=0,style='',align='middle')=>`<text x="${x}" y="${y}" text-anchor="${align}" font-size="${size}" font-family="${style.includes('serif')?'Georgia,Times New Roman':'Arial,Helvetica'},sans-serif" font-weight="${style.includes('light')?400:900}" letter-spacing="${style.includes('wide')?'.16em':'-.03em'}" font-style="${style.includes('italic')?'italic':'normal'}" ${width?'textLength="'+width+'" lengthAdjust="spacingAndGlyphs"':''} fill="${c}">${esc(t)}</text>`
 const legible=color=>{const [r,g,b]=color.slice(1).match(/../g).map(v=>parseInt(v,16));return r*.299+g*.587+b*.114>151?'#171719':'white'}
 function overlay(a,m){
  const {w,h}=a
  if(m==='original')return ''
  const badge=(x,y,i)=>disk(x,y,10,'#121214')+txt(x,y+4,11,i+1,'white')
  let layer=''
  if(m==='layout'){
   layer=rect(0,0,w,h,'#14151a30')+move(`scale(${w/100} ${h/100})`,line(a.axes,'#0c0e19',1.06)+line(a.axes,'#cfff39',.58))
  }else if(m==='type'){
   layer=rect(0,0,w,h,'#10132740')+repeat(a.boxes.length/4,i=>{
    const [x,y,b,t]=a.boxes.slice(i*4,i*4+4).map((v,j)=>v*(j%2?h:w)/100)
    return `<rect x="${x}" y="${y}" width="${b}" height="${t}" fill="#ffffff20" stroke="#10121a" stroke-width="4"/><rect x="${x}" y="${y}" width="${b}" height="${t}" fill="none" stroke="${i?'#72edff':'#fff14a'}" stroke-width="2"/>`+badge(Math.min(w-11,x+10),Math.max(11,y+2),i)
   })
  }else if(m==='color'){
   layer=a.samples.map(([x,y,c],i)=>disk(x,y,12,'#141414')+disk(x,y,11,'white')+disk(x,y,9,c)+txt(x,y+4,11,i+1,legible(c))).join('')
  }
  return `<svg class="posterOverlay" viewBox="0 0 ${w} ${h}" aria-hidden="true">${layer}</svg>`
 }
 function plate(a,m){
  if(m==='study')return study(a)
  return `<span class="posterScan" style="--rw:${a.w};--rh:${a.h}"><img width="${a.w}" height="${a.h}" src="${a.img}" alt="${esc(a.work)} · ${posterModes[m]}">${overlay(a,m)}</span>`
 }
 function study(a){
  const [b,c,d,e]=a.colors,T=a.title,N=a.no
  const title=(y,s=116,col=c,width=356,style='')=>txt(200,y,s,T,col,width,style)
  const meta=(y=575,col=c)=>txt(23,y,15,a.event,col,Math.min(162,[...a.event].length*14),'','start')+txt(377,y,13,'10.18   18:00   /   STUDIO 04',col,166,'','end')
  const ring=(x,y,r,stroke,w)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${stroke}" fill="none" stroke-width="${w}"/>`
  const rays=(x,y,n,s,c1,c2)=>repeat(n,i=>rotate(i*360/n,x,y,rect(x-6,y-s,12,s*.66,i%2?c1:c2)))
  const leaf=(x,y,k,ang,col)=>move(`translate(${x} ${y}) rotate(${ang}) scale(${k})`,path('M0 0Q-81 -96 0 -170Q81 -96 0 0Z',col))
  const stripe=(y,h,col=b)=>rect(0,y,400,h,col)
  let art=rect(0,0,400,600,b),footer=meta()
  switch(N){
   case 1:
    art+=rect(200,0,200,600,c)+disk(200,192,167,d)+path('M200 25A167 167 0 0 0 200 359Z',c)+disk(200,192,90,b)+disk(200,192,43,e)+line('M0 192H400M200 0V600',e,2)
    art+=rect(14,385,372,138,d)+title(500,127,c,352)+txt(305,58,14,'FRAME  /  01',b)
    footer=txt(23,570,15,a.event,c,85,'','start')+txt(377,570,13,'10.18   18:00   /   STUDIO 04',b,166,'','end');break
   case 2:
    art+=repeat(8,i=>rect(90+i*35,26,16,406,c))+disk(149,288,137,c)+ring(149,288,102,b,6)+ring(149,288,65,d,30)
    art+=rotate(21,200,269,rect(-50,181,500,159,b)+title(310,140,d,370))+line('M20 506H380',c,5);break
   case 3:
    art+=repeat(3,i=>{const x=98+102*i,y=i===1?124:216;return line(`M${x} ${y}V386`,d,4)+repeat(16,j=>rotate(j*22.5,x,y,rect(x-9,y-97,18,93,c)))+disk(x,y,19,d)})+leaf(200,426,.92,-61,d)+leaf(200,426,.92,61,d)+title(524,102,c,355,'serif');break
   case 4:
    art+=repeat(8,i=>{const x=187*(1-Math.pow(.69,i)),y=424-295*Math.pow(.77,i);return rect(x,y,64*Math.pow(.69,i),548-y-i*13,[d,e,c][i%3])+rect(400-x-55*Math.pow(.69,i),y-28,55*Math.pow(.69,i),557-y-i*13,[e,d,c][i%3])})
    art+=path('M-40 550L200 421L440 550Z',b)+line('M24 547L200 422L376 547',c,2)+title(105,110,c,315,'italic');break
   case 5:
    art+=rotate(-9,200,270,rect(44,69,312,390,d)+title(121,84,c,295)+disk(188,279,125,c)+ring(188,279,93,b,2)+ring(188,279,66,e,22)+disk(217,247,23,b))+txt(378,525,31,'FOCUS  /  04',e,0,'','end');break
   case 6:
    art+=leaf(200,290,1.35,23,c)+path('M200 290L290 78Q351 235 200 290Z',d)+line('M169 364L288 81',b,3)+line('M162 360L200 290',c,4)+title(480,71,c,282,'wide serif');break
   case 7:
    art+=rect(18,20,261,108,c)+txt(147,105,89,T,b,232)+rotate(-17,200,295,path('M46 198L200 238L354 198V370L200 410L46 370Z',d)+path('M200 238L354 198V370L200 410Z',e)+line('M200 238V410',b,3))
    art+=rect(118,470,264,112,c)+txt(250,519,25,a.event,b,200)+txt(250,556,16,'10.18   18:00    STUDIO 04',b,204)
    footer='';break
   case 8:
    art+=repeat(18,i=>line(`M${27+i*11} 448q108 -110 18 -205t35 -208`,c,6))+repeat(5,i=>txt(374,49+26*i,15,['EARTH','WATER','AIR','HEAT','STONE'][i],c,93,'','end'))+stripe(427,173,d)+title(535,111)
    break
   case 9:
    art+=rotate(-12,200,135,title(166,141,d,348))+rotate(-12,200,348,rect(44,239,312,215,e)+line('M44 239L200 371L356 239M44 454L158 335M356 454L242 335',b,7)+disk(200,366,26,d))
    footer=rotate(-12,200,536,meta(535,d));break
   case 10:
    art+=rotate(17,213,268,rect(170,-50,200,720,d)+repeat(7,i=>rect(180,59+i*65,181,23,e)))+rotate(-13,184,285,T.split('').map((l,i)=>txt(155,139+i*119,173,l,c,194)).join(''))+rotate(-12,200,478,rect(-20,460,450,63,b)+txt(200,505,44,'OPEN STUDIO',c,355));break
   case 11:
    art+=disk(202,249,171,d)+ring(202,249,145,c,84)+repeat(15,i=>rotate(i*24,202,249,txt(202,127,56,T[i%5],b)))+disk(202,249,67,b)+disk(202,249,19,e)+line('M202 249V484',e,3)+txt(200,509,29,'BOOK CLUB',c,223,'wide')
    break
   case 12:
    art+=disk(106,163,82,c)+disk(106,163,49,b)+disk(106,163,26,d)+line('M106 38V283M10 163H369',c,2)+txt(278,145,84,T.slice(1),c,184)+rotate(-11,205,379,rect(50,274,310,210,d)+path('M68 453L187 322L230 384L275 348L338 453Z',c)+disk(283,317,18,e));break
   case 13:
    art+=title(76,73)+rotate(-90,50,304,txt(50,326,60,'LIVE / 04',c,390))+rotate(90,350,304,txt(350,326,60,'PARADE',c,390))
    art+=path('M157 127Q158 258 288 346H98Q197 254 157 127Z',e)+ring(204,383,95,c,28)+line('M153 134H239V408',c,19);break
   case 14:
    art+=stripe(90,151,d)+title(220,150)+repeat(3,i=>ring(173,378,58+i*43,i===1?d:c,7))+rect(269,196,46,207,d)+disk(292,402,41,d)+disk(292,402,22,c);break
   case 15:
    art+=title(150,159,c,360,'serif')+line('M20 173H380M20 469H380',d,9)+repeat(6,i=>txt(47,219+45*i,33,'0'+(i+1),d)+txt(90,219+45*i,31,['Buy less','Cook slowly','Use it all','Eat local','Save more','Share a meal'][i],c,0,'serif','start'))+txt(199,533,58,'Join us.',c,331,'italic serif');break
   case 16:
    art+=rotate(-12,200,127,title(164,140,c,300,'light italic serif'))+disk(303,273,62,c)+repeat(8,i=>rotate(i*22,200,455,path('M200 455L69 255Q108 211 172 212Z',i%2?d:c)))+stripe(450,150,e);break
   case 17:
    art+=repeat(4,i=>{const h=[34,124,218,293][i],r=[192,141,89,42][i];return path(`M${200-r} 509V${h+r}a${r} ${r} 0 0 1 ${r*2} 0V509Z`,[c,e,d,b][i])})+disk(201,442,8,c)+rect(196,450,10,31,c)+stripe(479,121,b)+title(535,49,c,340,'wide light');break
   case 18:
    art+=title(63,55,c,328,'wide light')+disk(200,132,17,e)+line('M200 146V442',e,6)+repeat(13,i=>rect(i*33,429-(i*47%88),33,172,d))+repeat(6,i=>line(`M200 432Q${200+i*19} 263 ${200+i*36} 459M200 432Q${200-i*19} 263 ${200-i*36} 459`,c,2))+stripe(467,133,d);break
   case 19:
    art+=disk(111,163,77,e)+path('M0 299L148 215L400 385V601H0Z',d)+path('M0 435L307 181L400 156V600H0Z',c)+title(503,118,e);footer=meta(575,e);break
   case 20:
    art+=repeat(6,i=>disk([75,206,318,161,282,203][i],[149,112,162,223,247,297][i],81,[d,e,d,c,e,d][i]))+line('M-5 184L200 413L405 184',c,13)+title(535,124);break
   case 21:
    art+=title(92,84,c,341,'wide light')+path('M0 352L190 118L362 323L400 282V504H0Z',d)+stripe(352,129,e)+path('M0 489L92 287L178 489L284 403L400 488V535H0Z',c)+repeat(3,i=>line(`M${262+i*44} 273V447`,b,7));break
   case 22:
    art+=path('M0 344L400 114V600H0Z',e)+path('M0 470L36 31L226 470Z',d)+path('M235 470L308 306L393 470Z',b)+line('M36 34L226 470L378 249',c,6)+txt(373,263,101,T,c,205,'serif','end')+stripe(532,68,b);break
   case 23:
    art+=disk(208,202,83,c)+stripe(277,323,d)+repeat(8,i=>leaf(194,338,.89,i*45,d))+disk(194,338,39,b)+repeat(9,i=>leaf(i%2?401:0,i*47,.99,i%2?-62:64,c))+stripe(413,187,c)+title(515,112,b,315,'serif italic');footer=meta(575,b);break
   case 24:{
    let seed=100
    const rand=()=>((seed=seed*16807%2147483647)/2147483647)
    art+=stripe(0,313,e)+[d,c,b].map((col,j)=>repeat(4,i=>disk(105*i,203+j*89-i*17,130,col))).join('')
    art+=repeat(590,i=>{const x=rand()*400;return disk(x,(i%2?244:150)-x*.135+rand()*76,rand()*2.4,i%2?b:c)})+title(510,127,e)+repeat(86,()=>disk(rand()*400,420+rand()*95,rand()*1.8,b));break}
   case 25:
    art+=line('M243 422V156Q243 99 160 125L133 145',c,10)+disk(195,275,84,c)+disk(169,139,25,c)+path('M170 130L38 156L170 149Z',d)+disk(163,133,4,b)+title(512,128)+line('M0 468H400',d,8);break
   case 26:
    art+=title(95,89)+ring(200,307,146,d,8)+disk(140,265,17,e)+disk(260,265,17,e)+repeat(7,i=>rect(110+i*26,340+Math.abs(3-i)*-7,21,33,c))+txt(200,526,45,'SMILE',c,323,'wide');break
   case 27:
    art+=disk(201,230,98,c)+path('M109 203V47L192 158H218L293 51V231Z',c)+disk(157,193,13,b)+disk(242,193,13,b)+rect(145,312,120,159,c)+repeat(4,i=>line(`M61 ${135+i*87}h278L61 ${222+i*87}`,d,7))+repeat(17,i=>rect(60+i*17,135,2,350,d))+stripe(469,131,e)+title(534,74,d);footer=meta(577,d);break
   case 28:
    art+=disk(178,157,138,d)+path('M400 201L244 13L124 119L158 191Q101 233 28 228L20 274L170 268L234 208L201 153L226 132L400 323Z',c)+title(398,115)+repeat(18,i=>rect(23+20*i,478-i*39%65,16,51+i*39%65,e));break
   case 29:
    art+=repeat(9,i=>{const x=78+121*(i%3),y=84+142*Math.floor(i/3);return rotate(i*31-20,x,y,rect(x-44,y-62,88,124,[d,e,c][(i+Math.floor(i/3))%3])+rect(x-33,y-48,64,5,b)+rect(x-33,y-38,39,4,b))})+stripe(436,164,e)+title(531,95);break
   case 30:
    art+=repeat(11,i=>rect(i*40-8,0,5+i%4*5,448,e))+path('M335 161L0 416V220Z',c)+disk(335,161,14,c)+path('M12 303L121 311L180 251L228 279L303 213L247 304L171 288L127 341Z',d)+stripe(411,189,d)+title(521,117);break
   case 31:
    art+=rotate(17,194,236,rect(76,52,218,341,d))+path('M0 413L377 64L196 475Z',e)+disk(130,139,70,c)+repeat(6,i=>line(`M${99+i*11} 85L${274+i*9} 383`,b,4))+txt(378,524,97,T,c,198,'light','end')+txt(28,508,38,'open',c,124,'serif italic','start');break
   case 32:
    art+=rotate(9,200,257,line('M29 170H171L200 188L227 170H369V356H227L200 371L171 356H29Z',c,4)+path('M215 122H276V322L244 299L215 322Z',d))+disk(173,84,38,c)+line('M180 136L231 222L147 230L101 304',e,35)+title(511,136,d);break
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" class="posterStudy" role="img" aria-label="${esc(T)} 응용 포스터" width="400" height="600" viewBox="0 0 400 600">${art}${footer}</svg>`
 }
 return {plate,study}
})()
