'use strict'
const identityArt=(()=>{
 let serial=0
 const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
 const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const path=(d,c)=>`<path d="${d}" fill="${c}"/>`
 const line=(d,c,w=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`
 const group=(transform,s)=>`<g transform="${transform}">${s}</g>`
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const frame=(x,y,w,h,content)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="hidden">${content}</svg>`
 function type(x,y,size,word,color,style='sans',anchor='start',max=900){
  const [,font,weight,italic,spacing]=identityTypes[style]
  const width=[...word].reduce((n,c)=>n+(/[^\x00-\xff]/.test(c)?1:/[ilI .,]/.test(c)?.28:/[A-ZMWmw]/.test(c)?.82:.56),0)
  const s=Math.min(size,max/(style==='mono'?word.length*.61:width))
  return `<text font-family="${esc(font)}" font-size="${s}" font-weight="${weight}" font-style="${italic}" text-anchor="${anchor}" x="${x}" y="${y}" fill="${color}" letter-spacing="${spacing}">${esc(word)}</text>`
 }
 function logo(a,x,y,size,c,d,small=false){
  return group(`translate(${x} ${y}) scale(${size/550})`,brandInk(a.logo.vector[small?'small':'final'],c,d))
 }
 function motif(a,id){
  const [b,c,d]=a.colors
  const ray=(n,w,len)=>repeat(n,i=>group(`rotate(${i*360/n} 200 130)`,rect(200-w/2,130-len,w,len*.68,i%3?c:d)))
  const block=(x,y,s)=>group(`translate(${x} ${y}) scale(${s})`,path('M0 0l60 -34 60 34 -60 34Z',c)+path('M0 5l57 33v68L0 73Z',d)+path('M63 38l57 -33v68l-57 33Z',c))
  const stamp=(s=340)=>logo(a,200,130,s,c,d,true)
  const rings=(n,r)=>repeat(n,i=>`<circle cx="200" cy="130" r="${r+i*14}" fill="none" stroke="${i%3?c:d}" stroke-width="3"/>`)
  switch(a.no){
   case 1:return repeat(6,i=>line(`M${45+i*22} 262V148a${155-i*22} ${155-i*22} 0 0 1 ${310-i*44} 0V262`,i===4?d:c,13))
   case 2:return circle(200,130,126,d)+logo(a,200,132,367,c,b,true)
   case 3:return logo(a,200,130,342,c,d)
   case 4:return repeat(4,i=>path(`M${-95+i*134} 12l114 118 -114 118h-70l112 -118 -112 -118Z`,i===2?d:c))
   case 5:return line('M44 12H356V248H44Z M34 12H54 M44 2V22 M356 238V258 M346 248H366',d,2)+stamp(246)
   case 6:return repeat(8,i=>path(`M${i*53-24} 218l44 -89 44 89Z`,d))+rect(135,0,130,260,b)+stamp(248)
   case 7:return rect(200,0,200,260,c)+logo(a,99,130,245,c,c,true)+logo(a,299,130,245,b,b,true)
   case 8:return repeat(8,i=>circle(200+174*Math.cos(i*.785),130+108*Math.sin(i*.785),i%2?18:10,d))+stamp(315)
   case 9:return logo(a,200,130,396,c,d)
   case 10:return repeat(7,i=>group(`translate(${i*64-60} 0)`,path('M0 248L76 12H112L36 248Z',c)))
   case 11:return rect(28,10,344,240,d)+type(42,218,216,'03',b,'mono')
   case 12:return rings(8,27)+circle(200,130,55,c)+circle(227,108,47,b)
   case 13:return `<defs><linearGradient id="${id}"><stop stop-color="${d}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs>`+path('M200 128C-48 -238 -41 371 200 128C441 371 448 -238 200 128C-55 416 64 -32 200 128C336 -32 455 416 200 128',`url(#${id})`)
   case 14:return repeat(3,i=>path(`M0 ${90+55*i}q100 -112 200 0t200 0V260H0Z`,[d,c,b][i]))
   case 15:return repeat(3,i=>group(`rotate(${i*38-38} 200 238)`,logo(a,200,109,252,i===1?c:d,c,true)))
   case 16:return line('M-5 219H87L244 62H405',d,22)+repeat(3,i=>circle([70,168,330][i],[219,138,62][i],22,c)+circle([70,168,330][i],[219,138,62][i],13,b))
   case 17:return circle(198,126,120,d)+type(194,234,315,'V',b,'serif','middle')
   case 18:return repeat(8,i=>repeat(5,j=>(i+j)%3===1?'':rect(i*50+4,j*50+7,44,44,(j+i)%2?d:c)))
   case 19:return repeat(3,i=>rect(22+i*121,53,112,146,i===1?d:c)+type(78+i*121,154,75,['모','M','모'][i],b,'bold','middle'))
   case 20:return repeat(4,i=>line(`M28 ${34+i*63}H372`,c))+type(26,201,190,'Aa',c,'serif')+type(372,76,33,'01',c,'mono','end')
   case 21:return circle(69,158,54,d)+circle(333,73,38,d)+logo(a,200,126,386,c,c)
   case 22:return logo(a,202,130,328,c,d,true)
   case 23:return repeat(4,i=>path(`M${-86+i*95} 243l181 -230h64l-182 230Z`,i===1?d:c))
   case 24:return ray(36,7,123)+circle(200,130,23,d)
   case 25:return repeat(10,i=>line(`M-10 ${88+i*16}q105 -122 210 -40t210 -20`,i%4?c:d,9))
   case 26:return repeat(6,i=>repeat(3,j=>logo(a,i*84-20+(j%2)*42,45+j*86,113,(i+j)%3?c:d,d,true)))
   case 27:return circle(182,137,113,d)+repeat(9,i=>group(`rotate(${i*40} 182 137)`,path('M182 128L152 50Q182 38 212 50Z',b)))+path('M264 94Q260 2 372 8Q358 95 264 94Z',c)
   case 28:return path('M-76 260L191 0L471 260Z',c)+path('M-30 260L83 154L183 260Z',d)+path('M191 0L267 71L174 56L130 98Z',b)
   case 29:return circle(200,105,97,d)+repeat(4,i=>rect(28+i*18,135+i*29,344-i*36,14,c)+rect(0,149+i*29,400,14,b))
   case 30:return repeat(5,i=>line(`M${32+84*i} 7V253M32 ${8+61*i}H368`,c))+rect(32,69,168,122,d)+logo(a,285,160,190,c,d,true)
   case 31:return path('M-55 249L73 12H152L24 249ZM202 249L330 12H409L281 249Z',c)+path('M73 12H152L281 249H202Z',d)
   case 32:return block(0,87,1.06)+block(133,42,1.08)+block(266,126,1.04)
  }
 }
 function render(a,m='board'){
  if(m==='pack')return packArt.studio(a.pack)
  const id='vis'+(++serial),[b,c,d]=a.colors,n=a.no
  const basic=(x,y,s,small=false)=>logo(a,x,y,s,c,n===7?c:d,small)
  const title=(x,y,size,limit,align='start')=>type(x,y,size,a.line1,c,a.type,align,limit)+type(x,y+size*.91,size,a.line2,c,a.type,align,limit)
  function poster(){
   const center=[2,3,7,8,12,13,15,17,21,24,26,29].includes(n)
   const reverse=[2,3,5,6,8,9,13,15,17,20,21,22,24,26,27,29,31].includes(n)
   const artY=reverse?92:270
   let s=rect(0,0,400,600,b)+basic(72,46,94)+type(372,49,12,'S / '+String(n).padStart(2,'0'),c,'mono','end')+line('M26 87H374',c,1.2)
   s+=group(`translate(0 ${artY})`,frame(0,0,400,260,motif(a,id)))
   if(n===22)s+=repeat(3,i=>type(100,384+58*i,51,a.ko.replace(' ','')[i],c,'serif','middle'))+title(188,418,60,193)
   else s+=title(center?200:24,reverse?431:169,81,344,center?'middle':'start')
   s+=line('M26 545H374',c,1.2)+type(26,577,16,a.ko,c,'bold')+type(374,577,13,a.brand,c,'sans','end',173)
   return s
  }
  const direction=n===6?'RIDGE CAFÉ':n===16?'PIER 02':n===11?'No. 03':a.line1+' '+a.line2
  function sign(){
   let s=rect(0,0,560,220,a.pack.colors[3])+rect(0,0,560,220,'#ffffff2b')
   for(const x of [81,473])s+=rect(x,0,6,47,'#252528')
   s+=rect(26,47,514,152,'#0002',3)+rect(22,41,516,151,'#0004',3)+rect(22,36,516,152,c,3)
   s+=logo(a,127,112,189,b,b)+line('M237 65V159',b,1.3)
   s+=type(259,109,31,direction,b,a.type,'start',188)+type(260,139,15,a.ko,b,'sans')
   s+=line('M465 111H505M485 91L505 111L485 131',b,5)
   for(const x of [34,525])for(const y of [48,176])s+=circle(x,y,2,'#8888')
   if(n===11)s+=repeat(3,i=>rect(259+i*80,150,76,10,[d,b,d][i]))
   if(n===16)s+=line('M258 164H349L364 149H518',d,6)+circle(349,164,6,b)
   if([10,23,25,26,28,31,32].includes(n)){
    const strip={...a,colors:[c,b,d]}
    s+=frame(253,150,272,30,repeat(4,i=>group(`translate(${i*72} -8) scale(.18)`,motif(strip,id+'s'))))
   }
   if(n===13)s+=frame(258,151,250,22,`<defs><linearGradient id="${id}band"><stop stop-color="${d}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`+rect(0,0,250,12,`url(#${id}band)`))
   return s
  }
  function mobile(){
   let s=rect(0,0,298,380,a.pack.colors[3])+rect(0,0,298,380,'#0001')
   s+=rect(30,35,248,450,'#0002',37)+rect(25,26,248,448,'#18181b',36)+rect(31,32,236,430,n===12?c:b,31)
   s+=rect(112,41,74,14,'#18181b',7)
   const paper=n===12?c:b,ink=n===12?b:c
   s+=rect(49,80,46,46,ink,11)+logo(a,72,103,48,paper,paper,true)+type(106,108,17,a.brand,ink,'bold','start',118)+line('M229 98h18M229 105h18',ink,2)
   s+=type(48,184,40,a.line1,ink,a.type,'start',203)+type(48,223,40,a.line2,ink,a.type,'start',203)
   s+=type(50,257,14,a.ko,ink,'sans')+circle(227,250,17,ink)+line('M220 250h14m-6 -6 6 6 -6 6',paper,2)
   return s+frame(32,282,234,98,group('translate(0 -17) scale(.585)',motif(n===12?{...a,colors:[c,b,d]}:a,id+'m')))
  }
  function kit(){
   return rect(0,0,262,380,b)+basic(131,131,242)+repeat(3,i=>rect(87.34*i,267,87.34,113,a.colors[i])+type(87.34*i+43.67,315,13,a.colors[i],i===0?c:i===1?b:contrastInk(a.colors[i]),'mono','middle'))
  }
  const [w,h,content]=m==='poster'?[400,600,poster()]:m==='mobile'?[298,380,mobile()]:m==='sign'?[560,220,sign()]:[960,600,frame(0,0,400,600,poster())+frame(400,0,560,220,sign())+frame(400,220,298,380,mobile())+frame(698,220,262,380,kit())]
  return `<svg class="idArt" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(a.brand)} · ${identityModes[m]}">${content}</svg>`
 }
 function contrastInk(hex){
  const [r,g,b]=hex.slice(1).match(/../g).map(s=>parseInt(s,16))
  return r*.299+g*.587+b*.114>148?'#171717':'white'
 }
 return {render,logo}
})()
