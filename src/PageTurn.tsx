import {useEffect, useRef, useState} from 'react';

type Point = {x:number; y:number};
const clamp = (value:number) => Math.max(0, Math.min(1, value));

/** Draws a textured paper surface as perspective-projected triangles. */
export default function PageTurn({image, progress}: {image:string; progress:number}) {
  const canvasRef=useRef<HTMLCanvasElement>(null);
  const imageRef=useRef<HTMLImageElement|null>(null);
  const [ready,setReady]=useState(false);
  const progressRef=useRef(progress);
  const drawRef=useRef<()=>void>(()=>{});
  progressRef.current=progress;

  useEffect(()=>{
    let cancelled=false;
    const img=new Image();
    img.onload=()=>{if(!cancelled){imageRef.current=img;drawRef.current();setReady(true)}};
    img.src=image;
    return()=>{cancelled=true};
  },[image]);

  useEffect(()=>{
    const canvas=canvasRef.current;
    if(!canvas)return;
    const ctx=canvas.getContext('2d');
    if(!ctx)return;
    const render=()=>{
      const img=imageRef.current;
      const bounds=canvas.getBoundingClientRect();
      if(!img||!bounds.width||!bounds.height)return;
      const phone=window.matchMedia('(max-width:767px)').matches;
      const dpr=Math.min(window.devicePixelRatio||1,phone?1.5:2);
      const w=bounds.width,h=bounds.height;
      if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
        canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
      }
      ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
      const p=progressRef.current;
      const cols=phone?18:30,rows=phone?12:18,camera=w*1.8;
      const coverScale=Math.max(w/img.naturalWidth,h/img.naturalHeight);
      const sourceW=w/coverScale,sourceH=h/coverScale;
      const sourceX=(img.naturalWidth-sourceW)/2;
      const project=(u:number,v:number):Point=>{
        const local=clamp((p*1.38-v*.23-(1-u)*.15));
        const smooth=local*local*(3-2*local);
        const angle=Math.PI*smooth;
        const x=u*w;
        const z=Math.sin(angle)*x*.48;
        const perspective=camera/(camera+z);
        return {x:x*Math.cos(angle)*perspective,y:h/2+(v*h-h/2)*perspective+Math.sin(angle)*u*h*.065};
      };
      const drawTriangle=(a:Point,b:Point,c:Point,sa:Point,sb:Point,sc:Point)=>{
        const det=sa.x*(sb.y-sc.y)+sb.x*(sc.y-sa.y)+sc.x*(sa.y-sb.y);
        if(Math.abs(det)<.0001)return;
        const aa=(a.x*(sb.y-sc.y)+b.x*(sc.y-sa.y)+c.x*(sa.y-sb.y))/det;
        const bb=(a.y*(sb.y-sc.y)+b.y*(sc.y-sa.y)+c.y*(sa.y-sb.y))/det;
        const cc=(a.x*(sc.x-sb.x)+b.x*(sa.x-sc.x)+c.x*(sb.x-sa.x))/det;
        const dd=(a.y*(sc.x-sb.x)+b.y*(sa.x-sc.x)+c.y*(sb.x-sa.x))/det;
        const ee=(a.x*(sb.x*sc.y-sc.x*sb.y)+b.x*(sc.x*sa.y-sa.x*sc.y)+c.x*(sa.x*sb.y-sb.x*sa.y))/det;
        const ff=(a.y*(sb.x*sc.y-sc.x*sb.y)+b.y*(sc.x*sa.y-sa.x*sc.y)+c.y*(sa.x*sb.y-sb.x*sa.y))/det;
        const center={x:(a.x+b.x+c.x)/3,y:(a.y+b.y+c.y)/3};
        const expand=(point:Point)=>{const dx=point.x-center.x,dy=point.y-center.y;const length=Math.hypot(dx,dy)||1;return {x:point.x+dx/length*.65,y:point.y+dy/length*.65}};
        const ea=expand(a),eb=expand(b),ec=expand(c);
        ctx.save();
        ctx.beginPath();ctx.moveTo(ea.x,ea.y);ctx.lineTo(eb.x,eb.y);ctx.lineTo(ec.x,ec.y);ctx.closePath();ctx.clip();
        ctx.transform(aa,bb,cc,dd,ee,ff);ctx.drawImage(img,0,0);
        ctx.restore();
      };
      for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
        const u0=col/cols,u1=(col+1)/cols,v0=row/rows,v1=(row+1)/rows;
        const a=project(u0,v0),b=project(u1,v0),c=project(u0,v1),d=project(u1,v1);
        const sa={x:sourceX+u0*sourceW,y:v0*sourceH},sb={x:sourceX+u1*sourceW,y:v0*sourceH};
        const sc={x:sourceX+u0*sourceW,y:v1*sourceH},sd={x:sourceX+u1*sourceW,y:v1*sourceH};
        drawTriangle(a,b,c,sa,sb,sc);drawTriangle(b,d,c,sb,sd,sc);
      }
      ctx.save();
      ctx.globalCompositeOperation='source-atop';
      const shading=ctx.createLinearGradient(0,0,w,0);
      const strength=Math.sin(Math.PI*p)*.3;
      shading.addColorStop(0,'rgba(0,0,0,0)');
      shading.addColorStop(.7,'rgba(0,0,0,'+(strength*.3)+')');
      shading.addColorStop(1,'rgba(0,0,0,'+strength+')');
      ctx.fillStyle=shading;ctx.fillRect(0,0,w,h);
      ctx.restore();
    };
    drawRef.current=render;
    const observer=new ResizeObserver(render);observer.observe(canvas);
    render();
    return()=>{observer.disconnect();drawRef.current=()=>{}};
  },[]);

  useEffect(()=>{drawRef.current()},[progress]);
  return <><img className="bookPageFallback" src={image} alt="" style={{visibility:ready?'hidden':'visible'}}/><canvas className="bookTurningPage" ref={canvasRef} aria-hidden="true"/></>;
}
