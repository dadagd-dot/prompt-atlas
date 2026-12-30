'use strict'
// Original 800 × 450 teaching frames. The sheet supplies only the background.
function explainerFrame(a,step=2){
 const [bg,ink,accent,hot]=a.colors
 const serif='Georgia, AppleMyungjo, Batang, serif'
 const t=(x,y,s,label,c=ink,w=750,f='inherit')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" font-family="${f}" font-weight="${w}" letter-spacing="${-s*.045}">${esc(label)}</text>`
 const box=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
 const dot=(x,y,r,c,edge='none',w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${edge}" stroke-width="${w}"/>`
 const path=(d,c,w=3,dash='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}" stroke-dasharray="${dash}"/>`
 const tag=(x,y,s,c=ink)=>t(x,y,18,s,c,600,'monospace')
 const layer=(n,str)=>step>=n?str:''
 const source={1:0,2:1,6:2,10:3,7:4,8:5,9:6,12:7}[a.no]
 const image=source===undefined?'':`background-image:url('explainers/sheet${Math.floor(source/4)}.jpg');background-position:${source%2*100}% ${Math.floor(source%4/2)*100}%;`
 let art=''
 switch(a.no){
 case 1:
  art=box(51,70,144,35,ink)+tag(65,94,'RALLY / 01',bg)+layer(2,path('M49 281 L218 273',hot,39))+t(44,208,76,'서브도')+t(44,295,85,'한 점?')+layer(1,tag(51,385,'01   /   SERVICE',accent))
  if(!step)art=box(0,0,800,450,bg)+t(44,208,76,'서브도')+t(44,295,85,'한 점?')
  break
 case 2:
  art=box(26,25,231,57,bg)+t(42,64,29,'원정 경기 가는 길')+dot(167,157,9,ink,bg,4)+box(100,95,124,39,bg)+t(116,123,23,'선수 숙소')+
  layer(1,path('M167 157 L280 210 L340 161 L461 185 L508 147 L609 178 L681 134',bg,12)+path('M167 157 L280 210 L340 161 L461 185 L508 147 L609 178 L681 134',accent,6))+
  layer(2,dot(681,134,14,hot,ink,4)+box(606,68,145,44,bg)+t(620,99,24,'원정 경기장'))+box(25,382,213,41,bg)+tag(40,409,'가상 지도  /  예시 경로')
  break
 case 3:
  art=t(36,66,40,'선에 닿았을까?')+tag(585,57,'REPLAY  /  01')+box(116,120,560,259,'#193342')+box(116,245,560,10,ink)+path('M116 120H676V379H116Z M240 120V379 M552 120V379',ink,2)+
  path('M60 350L418 241',accent,3,'8 7')+tag(24,376,'CAM A',accent)+layer(1,path('M738 350L415 240',accent,3,'8 7')+tag(692,376,'CAM B',accent))+
  layer(2,dot(416,241,35,bg+'99',hot,3)+Array.from({length:7},(_,j)=>{const v=6*(j-3),u=Math.sqrt(34**2/2-v*v);return path(`M${416+v-u} ${241+v+u}l${2*u} ${-2*u}`,hot,2)}).join('')+t(431,197,22,'추정 범위',hot)+t(248,420,22,'가상 재구성   /   판정 유보'))
  break
 case 4:
  art=tag(47,56,'24 SERVES    /    가상 기록')+t(42,147,42,'어디로 보냈을까?',ink,700,serif)+t(44,248,step===2?80:94,['24회','왼쪽 9회','37.5%'][step],step?accent:ink,800)+layer(2,t(48,302,26,'왼쪽 9회  /  전체 24회'))+
  Array.from({length:24},(_,j)=>dot(466+j%6*53,135+Math.floor(j/6)*59,19,step&&j<9?accent:'none',step&&j>=9?hot:ink,2)).join('')+t(466,388,22,'점 하나 = 서브 한 번',ink,500)
  break
 case 5:
  art=t(48,76,44,'서브 성공 수')+tag(520,69,'각 20회 시도  /  가상 기록')+
  [0,5,10,15,20].map(v=>path(`M${140+v*28} 130v235`,ink+'55',1)+tag(133+28*v,394,v)).join('')+
  t(56,206,40,'A',accent)+t(56,320,40,'B',hot)+layer(1,box(140,152,448,72,accent)+box(140,265,336,72,hot)+t(504,206,52,'16',bg)+t(393,319,52,'12',bg))+
  layer(2,path('M476 279V245H588V228',ink,2)+t(505,301,26,'4회 차이'))
  break
 case 6:
  art=layer(1,tag(48,88,'18:57   /   MATCH DAY',accent))+layer(2,t(45,296,54,'첫 휘슬',ink,500,serif)+t(45,360,54,'직전',ink,500,serif))
  break
 case 7:
  art=tag(44,66,'CUTAWAY   /   개념도',hot)+t(39,177,54,'공 안에는')+t(39,241,54,'무엇이?')+
  layer(1,path('M575 53H624L680 110',accent)+t(493,62,25,'바깥',accent))+layer(2,path('M401 248L308 339H213',hot)+t(140,349,25,'내부',hot))
  break
 case 8:
  art=layer(1,t(52,129,42,'첫 서브가',ink,500,serif))+layer(2,t(52,194,50,'무거운 날',ink,700,serif)+path('M56 217 Q153 207 279 216',accent))
  break
 case 9:
  art=t(39,100,38,'디그할 때')+t(39,148,38,'어디를 볼까?')+layer(1,path('M415 119 C300 113 311 235 392 226 C474 215 452 112 389 120',accent,4)+t(216,233,26,'① 공',accent)+path('M282 225L335 201',accent))+
  layer(2,t(154,334,26,'② 팔의 방향',accent)+path('M365 288L488 233 M365 288l15 -24 M365 288l31 3',accent,5))
  break
 case 10:
  art=box(47,81,150,42,accent)+t(62,110,21,['01   입문자','02   경험자','03   지도자'][step],hot)+t(43,201,48,'리시브,')+t(43,268,42,['왜 할까요?','어디로 보낼까요?','무엇을 평가할까요?'][step])+tag(49,387,'THE INTERVIEW   /   Q.'+(step+1))
  break
 case 11:
  art=tag(34,52,'RALLY   /   0'+(step+1))+t(44,370,110,'받고',ink,900)+layer(1,t(128,171,108,'올리고',accent,900)+path('M76 242V114L42 145 M76 114L109 145',accent,9))+layer(2,t(362,359,179,'친다',hot,900)+path('M388 388H739',hot,10))
  break
 case 12:{
  const [x,y]=[[474,321],[552,166],[599,111]][step]
  art=box(24,38,226,62,'#FFF3D6')+t(39,79,30,'빈자리 찾기','#17392D')+layer(1,path('M474 321 Q515 201 552 166','#FFFFFF',4,'4 10'))+layer(2,path('M552 166L599 111','#FFFFFF',4,'4 10')+dot(599,111,35,'none','#FFF',3))+dot(x+5,y+9,15,'#36231955')+dot(x,y,15,'#FFFDF6','#D6D0C2')
  break}
 }
 return `<span class="exFrame" style="background-color:${bg};${image}" role="img" aria-label="${esc(a.site+' · '+a.steps[step])}"><svg viewBox="0 0 800 450" width="800" height="450" aria-hidden="true">${art}</svg></span>`
}
