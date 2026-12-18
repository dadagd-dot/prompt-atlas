'use strict'
const pixelRender=(()=>{
 const {W,H,empty}=pixelArt
 const cache=new WeakMap()
 function frame(a,f,mode='art'){
  if(!cache.has(a))cache.set(a,new Map())
  const frames=cache.get(a),key=mode+f
  if(!frames.has(key))frames.set(key,pixelArt.draw(a,f,mode))
  return frames.get(key)
 }
 function paint(canvas,art,offset=0){
  const ctx=canvas.getContext('2d')
  const pixels=ctx.createImageData(W,H)
  const lut=art.colors.map(hex=>parseInt(hex.slice(1),16))
  art.data.forEach((k,i)=>{
   if(k===empty)return
   const v=lut[k]
   pixels.data.set([v>>16,(v>>8)&255,v&255,255],i*4)
  })
  ctx.putImageData(pixels,offset,0)
 }
 function raster(a,f,mode='art',sheet=false){
  const c=document.createElement('canvas')
  c.width=W*(sheet?8:1);c.height=H
  for(let i=0;i<(sheet?8:1);i++)paint(c,frame(a,sheet?i:f,mode),W*i)
  return c
 }
 function poster(a,mode='art',f=0){
  const image=frame(a,f,mode)
  image.url??=raster(a,f,mode).toDataURL()
  return `<img class="pxPlate" src="${image.url}" width="96" height="64" alt="${a.subject} · ${pixelModes[mode]} · ${f}F">`
 }
 function gif(a,mode='art',fps=8){
  // Per-frame palettes allow swaps. A clear code every 28 literals keeps each LZW code at six bits.
  const bytes=[]
  function ascii(s){for(const ch of s)bytes.push(ch.charCodeAt(0))}
  function word(x){bytes.push(x&255,x>>8)}
  ascii('GIF89a');word(W);word(H);bytes.push(0x70,0,0)
  bytes.push(33,255,11);ascii('NETSCAPE2.0');bytes.push(3,1,0,0,0)
  for(let f=0;f<8;f++){
   const {data,colors}=frame(a,f,mode)
   bytes.push(33,249,4,9)
   word(Math.round((f+1)*100/fps)-Math.round(f*100/fps))
   bytes.push(empty,0,44);word(0);word(0);word(W);word(H);bytes.push(132)
   for(let k=0;k<32;k++){
    const value=colors[k]?parseInt(colors[k].slice(1),16):0
    bytes.push(value>>16,value>>8&255,value&255)
   }
   bytes.push(5)
   const stream=[]
   let buffer=0,bits=0
   function code(v){
    buffer|=v<<bits;bits+=6
    if(bits>=8){stream.push(buffer&255);buffer>>=8;bits-=8}
   }
   data.forEach((k,i)=>{if(i%28===0)code(32);code(k)})
   code(33)
   if(bits)stream.push(buffer)
   for(let j=0;j<stream.length;j+=255){
    const block=stream.slice(j,j+255)
    bytes.push(block.length,...block)
   }
   bytes.push(0)
  }
  bytes.push(59)
  return new Uint8Array(bytes)
 }
 function save(a,f,mode,kind,fps){
  const link=document.createElement('a')
  const anim=kind==='gif',sheet=kind==='sheet'
  link.href=anim?URL.createObjectURL(new Blob([gif(a,mode,fps)],{type:'image/gif'})):raster(a,f,mode,sheet).toDataURL()
  link.download=`PX${String(a.no).padStart(3,'0')}-${a.subject}-${mode}-${anim?fps+'fps':sheet?'sheet':f+'F'}.${anim?'gif':'png'}`
  document.body.append(link);link.click();link.remove()
  if(anim)setTimeout(()=>URL.revokeObjectURL(link.href),10000)
 }
 return {frame,paint,raster,poster,gif,save}
})()
