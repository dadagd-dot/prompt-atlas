'use strict'
// All examples advance one action at a time. A snapshot also captures hidden information.
const gameCore=(()=>{
 const holeMap=[[],[2,5],[2,3],[],[1,3,5],[3,4],[2,4],[],[1,4]]
 const walls={9:[6,12],10:[1,6,13],11:[2,7,12],12:[1,3,10,14],13:[2,12],14:[8,1,3],15:[7,12,13],16:[6,8]}
 const neighbors=i=>[i+1,i+5,i-5,i-1].filter(j=>j>=0&&j<15&&Math.abs(j%5-i%5)<=1)
 const start=a=>({pos:a.kind===1?5:0,turn:0,msg:a.goal,win:false,lost:false,flag:0,count:0,box:6,visible:[0,5,6,9,10],got:[],hp:3,enemy:[3,2,3,5,4,2,3,4][a.no-17]||0,heat:0})
 const buttons=(a,s)=>a.no===28&&s.flag?['수락','거절','종료']:a.buttons
 const danger=(n,s)=>n===17&&s.turn%3===1||n===22&&s.turn%2===1||n===24&&s.enemy===2&&!s.flag
 const missing=(n,s,i)=>holeMap[n].includes(i)||n===6&&i===3&&!s.flag
 function status(a,s){
  switch(a.no){
   case 1:return '거리 '+s.pos+'/6'
   case 2:return s.flag?'충전 완료':'충전 대기'
   case 3:return s.flag?'열쇠 보유':'문 잠김'
   case 4:return '복귀점 '+s.flag
   case 5:return s.pos===2?'발사 가능':'발판으로'
   case 6:return s.flag?'다리 열림':'다리 접힘'
   case 7:return '조각 '+s.got.length+'/3'
   case 8:return '등불 '+s.count+'회'
   case 10:return '시야 '+s.visible.length+'/15'
   case 11:return '고리 '+(s.flag?'통과':'대기')
   case 12:return '상자 '+(s.win?'도착':'운반')
   case 13:return s.flag?'전원 켜짐':'전원 꺼짐'
   case 14:return '빙판 이동'
   case 15:return '잔여 '+(6-s.turn)+'회'
   case 16:return '신호 '+s.count+'/2'
   case 17:return danger(a.no,s)?'공격 예고':'접근 중'
   case 18:return s.flag?'노출':'보호막'
   case 19:return '전력 '+s.count+'/2'
   case 20:return s.flag?'냉각 필요':'광선 준비'
   case 21:return ['해','달','달','해','완료'][s.count]
   case 22:return danger(a.no,s)?'반사 기회':'대기 턴'
   case 23:return '연계 '+s.count+'/3'
   case 24:return s.enemy>2?'1단계':'2단계'
   case 25:return '광석 '+s.count+'  렌즈 '+s.flag
   case 26:return '적재 '+s.count+'/5'
   case 27:return '동전 '+(5-s.count)
   case 28:return s.flag?'제안 도착':'신뢰 '+s.count
   case 29:return '임무 '+s.count+'/3'
   case 30:return '연구 '+s.count+'/3'
   case 31:return s.count?'입력 '+s.count+'/4':'△ □ ○ △'
   case 32:return '전력 '+s.count+'  열 '+s.heat
   default:return '이동 '+s.turn
  }
 }
 function step(a,prev,k){
  const n=a.no,s={...prev,input:k,msg:'',got:[...prev.got],visible:[...prev.visible]}
  if(s.win||s.lost||!buttons(a,s)[k-1])return prev
  const say=msg=>{s.msg=msg;return s}
  const win=()=>{s.win=true;return say('성공! '+a.subject+' 임무를 마쳤습니다.')}
  if(a.kind===0){
   if(k===3){
    if(n===2){s.flag=1;return say('충전 완료. 다음 점프는 세 칸을 이동합니다.')}
    if(n===5&&s.pos!==2)return say('두 칸째 화살표 발판에서만 발사할 수 있어요.')
    if(n===6){
     if(s.pos!==1)return say('첫 칸의 스위치 위에서 전환하세요.')
     s.flag=1-s.flag;return say(s.flag?'중앙 다리가 펼쳐졌습니다.':'다리를 다시 접었습니다.')
    }
    if(n===8){s.count=2;return say('다음 두 번의 이동 동안 앞길이 보입니다.')}
   }
   const distance=k===2&&n===2&&s.flag?3:k
   const next=s.pos+distance
   if(next>6)return say('목표를 지나칩니다. 더 짧게 이동하세요.')
   if(n===3&&!s.flag&&next>=4)return say('문이 잠겼습니다. 두 칸째 열쇠를 놓쳤다면 한 수 되돌리세요.')
   if(next===6&&n===7&&s.got.length!==3)return say('조각이 부족합니다. 되돌려서 남은 마름모를 모으세요.')
   s.turn++
   if(n===8)s.count=Math.max(0,s.count-1)
   if(n===2&&k===2)s.flag=0
   if(missing(n,s,next)){
    s.pos=n===4?s.flag:0
    if(n===6)s.flag=0
    return say(s.pos?'틈에 빠져 중간 깃발로 돌아왔습니다.':'발판이 없어 출발점으로 돌아왔습니다.')
   }
   s.pos=next
   if(n===3&&next===2){s.flag=1;return say('열쇠를 얻어 문이 열렸습니다.')}
   if(n===4&&next===2){s.flag=2;return say('중간 깃발을 켰습니다. 이곳부터 다시 도전할 수 있어요.')}
   if(n===7&&[2,4,5].includes(next))s.got.push(next)
   return next===6?win():say(distance+'칸 이동 · '+status(a,s))
  }
  if(a.kind===1){
   const d=[1,5,-5,-1][k-1]
   const open=(i,j)=>neighbors(i).includes(j)&&!walls[n].includes(j)&&!(n===13&&j===7&&!s.flag)
   let j=s.pos+d
   if(!open(s.pos,j))return say(n===13&&j===7?'번개 판을 밟아 문을 여세요.':'막힌 곳입니다. 다른 방향을 선택하세요.')
   if(n===12&&s.box===j){
    if(!open(j,j+d))return say('상자 뒤에 빈칸이 없습니다.')
    s.box=j+d
   }
   if(n===14)while([6,7,13].includes(j)&&open(j,j+d))j+=d
   if(n===11&&(j===6||j===8)){j=14-j;s.flag=1}
   if(n===10)s.visible=[...new Set([...s.visible,...neighbors(j)])]
   if(n===13&&j===1)s.flag=1
   if(n===16&&j===[2,12][s.count])s.count++
   s.pos=j;s.turn++
   if(n===12?s.box===8:j===9&&(n!==16||s.count===2))return win()
   if(n===15&&s.turn>=6){s.lost=true;return say('이동 횟수를 다 썼습니다. 한 수 되돌리거나 다시 시작하세요.')}
   if(n===16&&j===9)return say('두 신호를 순서대로 켜야 합니다.')
   return say(buttons(a,s)[k-1]+' 이동 · '+status(a,s))
  }
  if(a.kind===2){
   const hit=d=>{s.enemy=Math.max(0,s.enemy-d);s.msg='드론 내구도 −'+d}
   const warn=danger(n,s)
   switch(n){
    case 17:case 24:
     if(warn){
      if(k===1){s.hp=0;s.msg='경고 턴에 피격되었습니다. 되돌린 뒤 방어하세요.'}
      else{s.msg='충격을 막았습니다. 이제 공격할 수 있어요.';s.flag=1}
     }else if(k===1)hit(1)
     else s.msg='방어했습니다. 경고가 없을 때 공격하세요.'
     break
    case 18:
     if(k===2){s.flag=1;s.msg='보호막이 해제되었습니다.'}
     else if(!s.flag)s.msg='보호막이 사격을 흡수했습니다.'
     else hit(1)
     break
    case 19:
     if(k===2){s.count=Math.min(2,s.count+1);s.msg='전력 '+s.count+'/2'}
     else if(s.count===2){s.count=0;hit(3)}
     else return say('전력 두 칸을 채워야 합니다.')
     break
    case 20:
     if(k===1&&s.flag)return say('냉각 중입니다. 기본 사격을 한 번 사용하세요.')
     s.flag=k===1?1:0;hit(k===1?2:1);break
    case 21:
     if(k===[1,2,2,1][s.count]){s.count++;hit(1)}
     else s.msg='속성이 맞지 않습니다. 현재 기호를 확인하세요.'
     break
    case 22:
     if(warn&&k===1)hit(1)
     else if(warn){s.hp--;s.msg='반사 기회를 놓쳤습니다. 내구도 −1'}
     else s.msg='이제 빛이 날아옵니다. 반사할 기회입니다.'
     break
    case 23:
     if(k===s.count+1){s.count++;s.msg='연계 '+s.count+'/3';if(s.count===3)hit(3)}
     else{s.count=0;s.msg='연계가 끊겼습니다. 표식부터 다시 시도하세요.'}
     break
   }
   s.turn++
   if(s.enemy===0)return win()
   if(s.hp===0){s.lost=true;return s}
   if(danger(n,s))s.msg+=' · '+status(a,s)+(n===24?' 충격 예고':'')
   return s
  }
  s.turn++
  switch(n){
   case 25:
    if(k===1)s.count=Math.min(2,s.count+1)
    if(k===2)s.flag=1
    if(k===3){
     if(s.count===2&&s.flag){s.count=s.flag=0;s.got=[3];return win()}
     return say('광석 2개와 렌즈 1개가 필요합니다.')
    }
    break
   case 26:case 27:{
    const cost=(n===26?[4,3,2]:[4,2,3])[k-1]
    if(s.got.includes(k)){
     if(n===27)return say('이미 구입한 품목입니다.')
     s.got=s.got.filter(i=>i!==k);s.count-=cost
    }else{
     if(s.count+cost>5)return say(n===26?'공간 부족. 실은 물건을 다시 눌러 꺼내세요.':'동전이 부족합니다. 되돌리기로 구매를 취소하세요.')
     s.got.push(k);s.count+=cost
    }
    if(s.got.length===2)return win()
    break}
   case 28:
    if(s.flag&&k===1)return win()
    if(k===3||s.flag){s.flag=s.count=0;return say('무전 연결을 새로 시작합니다.')}
    if(k===1){s.count=1;return say('“안녕, 여행자! 무엇을 도와줄까?”')}
    if(!s.count)return say('“누구시죠? 인사부터 해 주세요.”')
    s.flag=1;return say('“신호기까지 안내할게. 함께 갈래?”')
   case 29:case 30:
    if(k!==s.count+1)return say(k<=s.count?'이미 완료한 단계입니다.':buttons(a,s)[s.count]+'부터 진행하세요.')
    s.got.push(k);s.count++
    if(s.count===3)return win()
    return say(buttons(a,s)[k-1]+' 완료 · 다음은 '+buttons(a,s)[k])
   case 31:
    if(k!==[2,3,1,2][s.count]){s.count=0;return say('다시 기억해 보세요. △ □ ○ △')}
    s.count++
    if(s.count===4)return win()
    break
   case 32:
    if(k===1){s.count=Math.min(6,s.count+2);s.heat+=2}
    if(k===2)s.heat=Math.max(0,s.heat-4)
    if(k===3)return s.count===6&&s.heat<=2?win():say('전력 6과 열 2 이하를 모두 맞춰 주세요.')
    break
  }
  return say(status(a,s))
 }
 const trace=a=>a.route.reduce((list,k)=>[...list,step(a,list.at(-1),k)],[start(a)])
 return {start,step,trace,status,buttons,danger,missing,walls}
})()
