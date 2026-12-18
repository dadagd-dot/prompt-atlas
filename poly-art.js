'use strict'
const polyArt=(()=>{
 const rad=Math.PI/180,sin=Math.sin,cos=Math.cos
 const norm=v=>{const h=Math.hypot(...v);return v.map(t=>t/h)}
 const sub=(a,b)=>a.map((x,i)=>x-b[i])
 const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a]
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
 const rgb=h=>h.slice(1).match(/../g).map(v=>parseInt(v,16))
 const cache=new Map()
 function model(a,n=8){
  const key=a.id+'/'+n
  if(cache.has(key))return cache.get(key)
  const V=[],F=[],{animal:t,habitat:b,no}=a
  let hero=true
  function tri(i,j,k,c){
   if(i===j||i===k||j===k)return
   const N=norm(cross(sub(V[j],V[i]),sub(V[k],V[i])))
   F.push({i,j,k,N,c,hero})
  }
  // Horizontal contours. A zero radius is a shared pole.
  function rings(x,y,z,w,h,d,c,rows,count=n,tilt=0){
   const u=cos(tilt*rad),v=sin(tilt*rad)
   let prev
   for(const [level,r,twist=0] of rows){
    const row=[]
    for(let j=0;j<count;j++){
     if(!r&&j){row.push(row[0]);continue}
     const ang=(j+twist)*Math.PI*2/count,X=w*r*sin(ang),Y=h*level
     row.push(V.length)
     V.push([x+X*u-Y*v,y+X*v+Y*u,z+d*r*cos(ang)+(hero?.38:0)])
    }
    if(prev)for(let j=0;j<count;j++){
     const k=(j+1)%count
     tri(prev[j],prev[k],row[j],c)
     tri(prev[k],row[k],row[j],c)
    }
    prev=row
   }
  }
  const ball=(x,y,z,w,h,d,c,k=n,tilt=0)=>rings(x,y,z,w,h,d,c,[[-1,0],[-.57,.8,.5],[0,1],[.57,.8,.5],[1,0]],k,tilt)
  const gem=(x,y,z,w,h,d,c,k=6,tilt=0)=>rings(x,y,z,w,h,d,c,[[-1,0],[0,1],[1,0]],k,tilt)
  const rod=(x,y,X,Y,z,r,c,r2=r,k=6)=>rings((x+X)/2,(y+Y)/2,z,r,Math.hypot(X-x,Y-y),r,c,[[-.5,0],[-.5,1],[.5,r2/r],[.5,0]],k,-Math.atan2(X-x,Y-y)/rad)
  const cone=(x,y,z,r,h,c,k=7,tilt=0)=>rings(x,y,z,r,h,r,c,[[0,0],[0,1],[1,0]],k,tilt)
  const pair=fn=>{fn(-1);fn(1)}
  const bird=t==='owl'||t==='penguin',frog=t==='frog',deer=t==='deer',fox=t==='fox',cat=t==='cat',rabbit=t==='rabbit',bear=t==='bear'
  const H=frog?1.16:deer?2.04:bird?1.9:1.67,W=frog?1.09:deer?.74:bird?.86:bear?1:.91
  const eye=(x,y,z,r)=>{
   ball(x,y,z,r,r*1.12,r*.77,0,7)
   gem(x-r*.18,y+r*.31,z+r*.68,r*.26,r*.27,r*.18,2,5)
  }
  if(fox){
   ball(-1.01,.62,-.48,.48,.91,.54,1,n,58)
   gem(-1.76,1.05,-.5,.39,.59,.43,2,6,66)
  }
  if(cat){
   rod(-.3,.4,-1.24,.66,-.49,.19,1)
   rod(-1.18,.59,-1.48,1.32,-.49,.185,1)
   rod(-1.46,1.25,-1.42,1.67,-.49,.18,2,.14)
   ball(-1.42,1.67,-.49,.14,.14,.14,2,6)
  }
  if(deer||rabbit||bear)ball(-.59,.57,-.37,.33,.32,.33,2,6)
  ball(0,bird?1.04:.82,-.08,bird?.92:.78,bird?1.07:.83,.72,1)
  ball(0,bird?1.04:.74,.32,bird?.72:.55,bird?.85:.65,.43,2)
  pair(s=>{
   if(!bird){
    ball(s*(frog?.75:.57),.42,0,.41,.45,.46,1)
    ball(s*(frog?.86:.64),.16,.31,.29,.16,.49,frog?1:2,6)
    ball(s*.34,.51,.56,.195,.47,.23,1,7,s*7)
   }else ball(s*.86,1.18,.02,.24,.73,.42,1,7,s*(no===13?39:21))
   ball(s*(bird?.31:.33),bird?.18:.145,bird?.46:.65,bird?.32:.22,bird?.18:.145,.34,bird?3:fox||deer?0:2,7)
  })
  if(deer)ball(0,1.5,0,.5,.74,.52,1)
  ball(0,H,.13,W,frog?.66:bird?.8:.83,.76,1)
  pair(s=>{
   if(fox||cat||t==='owl'){
    const base=H+.36,r=t==='owl'?.27:.42,h=t==='owl'?.59:.97
    cone(s*.49,base,.06,r,h,1,5,-s*14)
    if(!bird)cone(s*.53,base+.16,.25,.215,h*.59,fox?0:2,5,-s*14)
   }
   if(bear){
    ball(s*.72,H+.57,.03,.35,.37,.265,1,7)
    ball(s*.73,H+.59,.18,.2,.23,.14,0,6)
   }
   if(rabbit||deer){
    const tilt=deer?-s*59:-s*(no===24?10:15)+(no===24?16:0),x=s*(deer?.79:.47),y=H+(deer?.37:1.08)
    ball(x,y,.02,.252,deer?.5:.91,.24,1,n,tilt)
    ball(x,y,.155,.163,deer?.323:.7,.135,deer?2:3,7,tilt)
    if(deer){
     rod(s*.29,H+.37,s*.47,H+1.03,-.02,.098,0,.079)
     rod(s*.45,H+.97,s*.71,H+1.52,-.02,.082,0,.04)
     rod(s*.52,H+1.08,s*.29,H+1.4,-.02,.067,0,.035)
    }
   }
   if(frog){
    ball(s*.54,H+.46,.37,.39,.4,.36,1)
    ball(s*.54,H+.5,.6,.29,.29,.23,2)
    eye(s*.54,H+.51,.79,.173)
   }else if(bird){
    const owl=t==='owl'
    ball(s*.326,H+.015,.67,.409,.43,.237,2)
    eye(s*.34,H+.06,.887,owl?.212:.124)
   }else{
    if(fox)ball(s*.44,H-.245,.55,.5,.285,.33,2,6,s*20)
    eye(s*W*.404,H+.062,.809,bear?.106:.105)
   }
  })
  if(frog){
   ball(0,H-.18,.636,.78,.35,.304,2)
   rod(-.28,H-.08,0,H-.16,.944,.024,0)
   rod(0,H-.16,.28,H-.08,.944,.024,0)
  }else if(bird){
   gem(0,H-.147,.986,.236,.18,.327,3,4)
  }else{
   const l=fox?.477:deer?.39:bear?.356:.256
   ball(0,H-.22,.789,bear?.484:.382,.317,l,2)
   ball(0,H-.113,.767+l,rabbit?.086:.166,rabbit?.064:.116,.112,rabbit?3:0,6)
  }
  const split=V.length,cut=F.length
  hero=false
  const count=12+no%4
  rings(0,0,0,3.19,1,2.49,6,[[-.78,0],[-.67,.78,.5],[-.27,.988],[ -.15,.992],[-.15,0]],count)
  rings(0,0,0,3.19,1,2.49,4,[[-.17,0],[-.17,1],[0,1],[0,0]],count)
  let seed=no*119
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  const rock=(x,z,r)=>ball(x,r*.29,z,r,r*.52,r*.83,6,5+no%3,rand()*35)
  function crystal(x,z,h,r,c,tilt){
   rings(x,0,z,r,h,r,c,[[-.05,0],[-.05,1],[.71,.78,.12],[1,0]],5,tilt)
  }
  function plant(x,z,h,s){
   if(b==='pine'){
    rod(x,0,x,h*.49,z,.13,6)
    for(let i=0;i<3;i++)cone(x,h*(.16+i*.212),z,h*(.279-i*.043),h*.445,5,7)
   }else if(b==='rock'){
    rock(x,z,.85)
    ball(x,h*.22,z,.74,h*.38,.62,5,5,s*17)
    rock(x-s*.46,z+.56,.38)
   }else if(b==='spire'||b==='ice'){
    crystal(x,z,h,.57,5,-s*9)
    crystal(x-s*.43,z+.21,h*.68,.355,b==='ice'?4:6,s*5)
    crystal(x+s*.24,z+.36,h*.5,.314,5,-s*22)
   }else if(b==='desert'){
    rod(x,0,x,h,z,.221,5,.17,7)
    ball(x,h,z,.172,.18,.172,5,7)
    for(const m of [-1,1]){
     const y=h*(.53+m*.133),X=x+m*.46
     rod(x,y,X,y+.08,z,.121,5)
     rod(X,y,X,y+.38,z,.133,5,.116)
     ball(X,y+.38,z,.115,.109,.115,5,6)
    }
   }else if(b==='mushroom'){
    for(const [X,Z,H] of [[x,z,h],[x+s*.39,z+.56,h*.407]]){
     rod(X,0,X,H*.75,Z,H*.097,2,H*.074)
     rings(X,H*.68,Z,H*.37,H*.32,H*.37,3,[[0,0],[0,1],[.63,.72,.5],[1,0]],8)
     for(let j=0;j<4;j++)ball(X+H*.297*sin(j*1.63),H*.79,Z+H*.297*cos(j*1.63),H*.066,H*.04,H*.066,2,5)
    }
   }else if(b==='pond'){
    rock(x,z,.48)
    for(let i=0;i<5;i++){
     const dx=x+rand()*.58-.29,y=h*(.39+rand()*.39)
     rod(dx,0,dx,y,z,.038,5)
     ball(dx,y,z,.085,.26,.085,6,5)
    }
   }
  }
  const heights=[2.53,1.78,2.13,2.78]
  pair(s=>{
   const h=heights[(no+(s>0?2:0))%4]
   plant(s*(1.79+rand()*.24),-1.04,h,s)
   if(b==='pine'||b==='ice')plant(s*1.12,-1.76,h*.55,s)
   if(b!=='pond')rock(s*2.39,.554,.4)
   for(let j=0;j<(b==='meadow'?6:2);j++){
    const x=s*(1.24+rand()*.94),z=j?rand()*1.09:-.62
    if(b==='pond'){
     ball(x,.014,z,.475,.06,.334,5,7)
     if(j)gem(x,.15,z,.178,.207,.178,3,6)
    }else if(b==='meadow'||b==='pine'||b==='mushroom'){
     const y=b==='meadow'?.55+rand()*.86:.27
     for(const m of [-1,0,1])gem(x+m*.13,y*.29,z,.096,y*.36,.101,5,4,m*32+14)
     if(b==='meadow'){
      rod(x,0,x,y,z,.029,5)
      ball(x,y,z,.15,.136,.15,3,5)
     }
    }else rock(x,z,.17+rand()*.176)
   }
   for(let j=0;j<3;j++){
    const x=s*(.6+rand()*.93),z=1.55+rand()*.42
    if(b==='pond')ball(x,.023,z,.262,.045,.166,5,7)
    else rock(x,z,.076+rand()*.105)
   }
  })
  const scene={V,F,cut,split}
  cache.set(key,scene)
  return scene
 }


 function project(V,angle,pitch,scale,cx,cy,focus){
  const ax=sin(angle),az=cos(angle),up=sin(pitch),forward=cos(pitch)
  return V.map(([x,y,z])=>{
   const q=x*ax+z*az
   return [cx+scale*(x*az-z*ax),cy-scale*((y-focus)*forward-q*up),y*up+q*forward]
  })
 }
 // Barycentric scan conversion, shared by camera and light depth passes.
 function pass(V,F,w,h,opts){
  const depth=new Float32Array(w*h).fill(-Infinity)
  for(const f of F){
   const {i,j,k,N,c}=f,[x,y,z]=V[i],[x1,y1,z1]=V[j],[x2,y2,z2]=V[k]
   const dx=x1-x,dy=y1-y,ex=x2-x,ey=y2-y,D=dx*ey-dy*ex
   if(D>-.00001)continue
   const X=Math.max(0,Math.ceil(Math.min(x,x1,x2))),Y=Math.max(0,Math.ceil(Math.min(y,y1,y2)))
   const right=Math.min(w-1,Math.floor(Math.max(x,x1,x2))),bottom=Math.min(h-1,Math.floor(Math.max(y,y1,y2)))
   const a=ey/D,b=-ex/D,d=-dy/D,e=dx/D
   let r,g,blue,shadow,bias,lit,wire,edge1,edge2,edge3
   if(opts){
    const {palette,mode,L,light,S}=opts
    const base=mode==='clay'?[226,218,203]:palette[c]
    const diffuse=dot(L,N)
    const gain=mode==='flat'?1:.685+Math.max(0,diffuse)*.41+N[1]*.092
    ;[r,g,blue]=base.map(v=>Math.min(255,v*gain))
    if(mode==='value')r=g=blue=.2126*r+.7152*g+.0722*blue
    wire=opts.wire||mode==='wire'
    if(mode==='wire'){r=r*.37+151;g=g*.37+151;blue=blue*.37+151}
    if(wire){
     edge1=opts.stroke*Math.hypot(a,b)
     edge2=opts.stroke*Math.hypot(d,e)
     edge3=opts.stroke*Math.hypot(a+d,b+e)
    }
    if(light&&diffuse>.065){
     bias=.016+.013/Math.max(.085,diffuse);shadow=light
     lit=[S[i],S[j],S[k]]
    }
   }
   for(let yy=Y;yy<=bottom;yy++){
    let u=a*(X-x)+b*(yy-y),v=d*(X-x)+e*(yy-y)
    for(let xx=X,idx=yy*w+X;xx<=right;xx++,idx++,u+=a,v+=d){
     const t=1-u-v
     if(u<-.000001||v<-.000001||t<-.000001)continue
     const q=t*z+u*z1+v*z2
     if(depth[idx]>=q)continue
     depth[idx]=q
     if(!opts)continue
     const offset=idx*4,pix=opts.pix
     if(wire&&(u<edge1||v<edge2||t<edge3)){
      pix[offset]=35;pix[offset+1]=39;pix[offset+2]=53
      continue
     }
     let factor=1
     if(shadow){
      const [A,B,C]=lit
      const sx=Math.round(t*A[0]+u*B[0]+v*C[0]),sy=Math.round(t*A[1]+u*B[1]+v*C[1])
      if(shadow[sy*opts.size+sx]>t*A[2]+u*B[2]+v*C[2]+bias)factor=.756
     }
     pix[offset]=r*factor;pix[offset+1]=g*factor;pix[offset+2]=blue*factor
    }
   }
  }
  return depth
 }
 function draw(canvas,a,mode='art',options={}){
  const {angle=20,right=false,shadows=true,n=8,wire=false}=options
  const {V,F,cut}=model(a,n),faces=mode==='hero'?F.slice(0,cut):mode==='bg'?F.slice(cut):F
  const w=canvas.width,h=canvas.height,ctx=canvas.getContext('2d')
  const palette=a.colors.map(rgb)
  ctx.fillStyle=mode==='clay'||mode==='value'||mode==='wire'?'#EFEFEF':a.colors[7]
  ctx.fillRect(0,0,w,h)
  const image=ctx.getImageData(0,0,w,h)
  const pitch=17*rad,theta=angle*rad
  const P=project(V,theta,pitch,1,0,0,0)
  let left=Infinity,top=Infinity,maxX=-Infinity,maxY=-Infinity
  const first=mode==='bg'?cut:0,last=mode==='hero'?cut:F.length
  for(let j=first;j<last;j++){
   const {i}=F[j],[x,y]=P[i]
   left=Math.min(left,x);top=Math.min(top,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y)
  }
  const scale=Math.min(.887*w/(maxX-left),.88*h/(maxY-top),w/(mode==='hero'?3.6:6.47))
  for(const p of P){
   p[0]=w/2+scale*(p[0]-(left+maxX)/2)
   p[1]=h/2+scale*(p[1]-(top+maxY)/2)
  }
  const sun=(right?57:-57)*rad,elev=46*rad,size=w>1100?992:512
  const L=[sin(sun)*cos(elev),sin(elev),cos(sun)*cos(elev)]
  const S=project(V,sun,elev,size/9,size/2,size/2,1)
  const light=shadows&&mode!=='flat'&&mode!=='wire'?pass(S,faces,size,size):null
  pass(P,faces,w,h,{pix:image.data,L,palette,mode,light,S,size,wire,stroke:Math.max(.34,w/1600)})
  ctx.putImageData(image,0,0)
 }
 function frame(a,mode='art'){
  return `<lp-plate class="polyPlate" data-no="${a.no}" data-mode="${mode}" role="img" aria-label="${a.subject} · ${polyModes[mode]}"></lp-plate>`
 }
 function install(){
  customElements.define('lp-plate',class extends HTMLElement{
   connectedCallback(){
    if(this.firstChild)return
    const c=document.createElement('canvas')
    c.width=650;c.height=520
    draw(c,polyLibrary[this.dataset.no-1],this.dataset.mode)
    this.append(c)
   }
  })
 }
 return {model,draw,frame,install}
})()


// glTF binary with two separable meshes and per-face normals.
function polyGLB(a,n=8){
 const {V,F}=polyArt.model(a,n)
 const doc={asset:{version:'2.0',generator:'Prompt Atlas'},scene:0,scenes:[{nodes:[0,1]}],nodes:[],meshes:[],accessors:[],bufferViews:[],buffers:[],materials:[]}
 const data=[]
 function block(values,bounds=false){
  const id=doc.accessors.length
  const attr={bufferView:id,componentType:5126,count:values.length/3,type:'VEC3'}
  if(bounds){
   attr.min=[Infinity,Infinity,Infinity];attr.max=attr.min.map(x=>-x)
   values.forEach((v,i)=>{const j=i%3;attr.min[j]=Math.min(v,attr.min[j]);attr.max[j]=Math.max(v,attr.max[j])})
  }
  doc.bufferViews.push({buffer:0,byteOffset:data.length*4,byteLength:values.length*4,target:34962})
  doc.accessors.push(attr)
  for(const v of values)data.push(v)
  return id
 }
 a.colors.slice(0,7).forEach(hex=>{
  const color=hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
  doc.materials.push({name:hex,pbrMetallicRoughness:{baseColorFactor:[...color,1],roughnessFactor:1,metallicFactor:0}})
 })
 for(const [mesh,name] of ['Character','Landscape'].entries()){
  const primitives=[]
  doc.nodes.push({name,mesh})
  doc.meshes.push({name,primitives})
  doc.materials.forEach((_,material)=>{
   const positions=[],normals=[]
   for(const f of F)if(f.c===material&&f.hero===(mesh===0)){
    for(const i of [f.i,f.j,f.k]){positions.push(...V[i]);normals.push(...f.N)}
   }
   if(positions.length)primitives.push({attributes:{POSITION:block(new Float32Array(positions),true),NORMAL:block(normals)},material})
  })
 }
 const bin=new Float32Array(data)
 doc.buffers.push({byteLength:bin.byteLength})
 const json=JSON.stringify(doc),meta=new TextEncoder().encode(json.padEnd(Math.ceil(json.length/4)*4))
 const length=28+meta.length+bin.byteLength
 const result=new Uint8Array(length)
 result.set(new Uint8Array(new Uint32Array([0x46546c67,2,length,meta.length,0x4e4f534a]).buffer))
 result.set(meta,20)
 result.set(new Uint8Array(new Uint32Array([bin.byteLength,0x004e4942]).buffer),20+meta.length)
 result.set(new Uint8Array(bin.buffer),28+meta.length)
 return result
}
