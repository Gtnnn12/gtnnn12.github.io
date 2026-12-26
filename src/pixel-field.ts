/** Original GTNN pixel sculpture and binary field. No third-party artwork. */
export function mountPixelField(canvas: HTMLCanvasElement): () => void {
  const ctx=canvas.getContext("2d");
  if(!ctx)return ()=>{};
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
  let visible=true, frame=0, last=0, width=0, height=0, start=performance.now();
  const inside=(x:number,y:number,poly:number[][]):boolean=>{
    let hit=false;
    for(let i=0,j=poly.length-1;i<poly.length;j=i++){
      const a=poly[i]!,b=poly[j]!;
      if(((a[1]!>y)!==(b[1]!>y))&&(x<(b[0]!-a[0]!)*(y-a[1]!)/(b[1]!-a[1]!)+a[0]!))hit=!hit;
    }
    return hit;
  };
  const top=[[.5,.1],[.84,.29],[.5,.48],[.16,.29]],topHole=[[.5,.2],[.67,.29],[.5,.38],[.33,.29]];
  const left=[[.16,.29],[.5,.48],[.5,.85],[.16,.65]],leftHole=[[.26,.45],[.4,.53],[.4,.68],[.26,.6]];
  const right=[[.5,.48],[.84,.29],[.84,.65],[.5,.85]],rightHole=[[.6,.53],[.74,.45],[.74,.6],[.6,.68]];
  const draw=(time:number)=>{
    if(!width||!height)return;
    const t=reduced.matches?1:(time-start)/1000;
    ctx.clearRect(0,0,width,height);
    const step=width<450?8:11;
    const wave=0.15*Math.sin(t*.65);
    ctx.font=String(step-2)+"px ui-monospace, monospace";
    ctx.textAlign="center";ctx.textBaseline="middle";
    const glyphs=["0","1",":","·","+","×"];
    for(let y=step/2;y<height;y+=step){
      for(let x=step/2;x<width;x+=step){
        const nx=x/width,ny=y/height;
        let face=0;
        if(inside(nx,ny,top)&&!inside(nx,ny,topHole))face=1;
        if(inside(nx,ny,left)&&!inside(nx,ny,leftHole))face=2;
        if(inside(nx,ny,right)&&!inside(nx,ny,rightHole))face=3;
        const hash=Math.sin(x*12.9898+y*78.233)*43758.5453;
        const rnd=hash-Math.floor(hash);
        const flicker=.5+.5*Math.sin(t*1.35+x*.047+y*.071+rnd*2.7);
        if(face){
          const shine=Math.max(0,1-Math.abs(nx-(.28+.5*(.5+.5*Math.sin(t*.45))))*4);
          const tone=face===1?.92:face===2?.55:.78;
          const alpha=Math.min(1,(.25+.46*flicker+.25*shine)*tone);
          const side=(step-3)*(.72+.28*flicker);
          ctx.fillStyle=face===2?"rgba(199,99,66,"+alpha+")":"rgba(244,147,108,"+alpha+")";
          ctx.fillRect(x-side/2,y-side/2,side,side);
        }else{
          const band=Math.exp(-Math.pow((ny-(.83+wave+.055*Math.sin(nx*9+t*.46)))/.19,2));
          const edge=Math.max(0,1-nx*2.6)*.18;
          const density=band*.35+edge;
          if(rnd<density+.075&&flicker>.17){
            const alpha=(.08+.22*flicker)*(band+.2)*(rnd<.18?1.18:.82);
            ctx.fillStyle="rgba(210,205,196,"+Math.min(.38,alpha)+")";
            ctx.fillText(glyphs[Math.floor((rnd*7+t*.08)%glyphs.length)]!,x,y);
          }
        }
      }
    }
  };
  const resize=()=>{const r=canvas.getBoundingClientRect();width=Math.max(1,r.width);height=Math.max(1,r.height);const ratio=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);draw(performance.now())};
  const tick=(time:number)=>{frame=0;if(!visible||document.hidden||reduced.matches)return;if(time-last>66){draw(time);last=time}frame=requestAnimationFrame(tick)};
  const resume=()=>{if(!frame&&visible&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(tick);else if(reduced.matches)draw(performance.now())};
  const stop=()=>{if(frame)cancelAnimationFrame(frame);frame=0};
  const ro=new ResizeObserver(resize);ro.observe(canvas);
  const io=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??false;if(visible){start=performance.now();resume()}else stop()});io.observe(canvas);
  const visibility=()=>{if(document.hidden)stop();else resume()};
  const onReduced=()=>{stop();draw(performance.now());resume()};
  document.addEventListener("visibilitychange",visibility);reduced.addEventListener("change",onReduced);
  resize();resume();
  return ()=>{stop();ro.disconnect();io.disconnect();document.removeEventListener("visibilitychange",visibility);reduced.removeEventListener("change",onReduced)};
}
