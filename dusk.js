(() => {
  const image = new Image();
  image.src = 'assets/dusk.jpg';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let dispose, paused = reduced.matches, time = 0;
  // Two moving cloud decks. Sample different heights through a noise volume
  // so wisps form and dissolve as the wind shears the cloud edges.
  function clouds(scene) {
    const ctx = layer(scene, 465, 132, 0, 528);
    const pixels = ctx.createImageData(465,132);
    const field = new Float32Array(64**3);
    let seed=473;
    for(let i=0;i<field.length;i++){
      seed = (Math.imul(seed,1664525)+1013904223)>>>0;
      field[i]=seed/4294967296;
    }
    function sample(x,y,z){
      const i=Math.floor(x), j=Math.floor(y), k=Math.floor(z);
      let a=x-i,b=y-j,d=z-k;
      a*=a*(3-2*a); b*=b*(3-2*b); d*=d*(3-2*d);
      const l=i&63, r=(i+1)&63, u=(j&63)<<6, v=((j+1)&63)<<6;
      const f=(k&63)<<12, g=((k+1)&63)<<12;
      return (1-d)*((1-b)*((1-a)*field[f+u+l]+a*field[f+u+r])+b*((1-a)*field[f+v+l]+a*field[f+v+r]))
          +d*((1-b)*((1-a)*field[g+u+l]+a*field[g+u+r])+b*((1-a)*field[g+v+l]+a*field[g+v+r]));
    }
    let last=-1;
    return t=>{
      if(t-last<.075) return;
      last=t;
      const data=pixels.data;
      for(let y=0;y<132;y++){
        const depth=165/(166-y);
        const fade=Math.min(1,(132-y)/28);
        for(let x=0;x<465;x++){
          const u=(x-268)*depth*.018, v=depth*4.8+u*.27;
          const billow=sample(u+t*.065,v,t*.042);
          const w=u*2.7+billow*.9+t*.24, h=v*2.5+billow;
          const edge=sample(w,h,t*.085+17);
          const detail=sample(w*3,h*3,t*.16+30);
          const density=.54*billow+.29*edge+.17*detail;
          const rim=Math.max(0,1-13*Math.abs(density-.49))*Math.min(1,y/104);
          const i=(y*465+x)*4;
          data[i]=12+rim*175;
          data[i+1]=33+rim*151;
          data[i+2]=81+rim*141;
          data[i+3]=fade*(Math.min(110,Math.max(0,(density-.47)*370))+rim*44);
        }
      }
      ctx.putImageData(pixels,0,0);
    };
  }

  // Project the water plane below the horizon. Sum directional swells
  // with deep-water dispersion, then light the moving slopes.
  function ocean(scene){
    const width=930, rows=144;
    const ctx=layer(scene,width,rows,550,288);
    const frame=ctx.createImageData(width,rows);
    const waves=[
      [27,.18,.32],[19,-.28,.26],[12,.53,.22],[8,-.64,.16],
      [5,.31,.14],[3.4,-.41,.11],[2.3,.78,.08],[1.6,-.65,.06]
    ].map(([length,angle,weight])=>{
      const k=2*Math.PI/length;
      return {dx:k*Math.sin(angle),dz:k*Math.cos(angle),speed:Math.sqrt(9.81*k),weight};
    });
    const mask=new Float32Array(width*rows);
    const reflection=new Float32Array(mask.length);
    const clamp=x=>Math.min(1,Math.max(0,x));
    for(let i=0;i<mask.length;i++){
      const x=i%width*2,y=Math.floor(i/width)*2;
      const coast=Math.min(1160+3.2*y,1650-2.9*y);
      mask[i]=clamp(y/28)*clamp((coast-x)/90)*clamp((277-y)/56);
      reflection[i]=Math.exp(-(((x-1110)/(60+y*.85))**2));
    }
    const slopes=new Float32Array(width);
    return t=>{
      const data=frame.data;
      for(let y=1;y<rows;y++){
        slopes.fill(0);
        const z=17500/(y*2+14);
        for(const wave of waves){
          const step=wave.dx*z/600;
          const phase=wave.dz*z+wave.speed*t-465*step;
          // Trigonometric recurrence along each projected scan line.
          const cs=Math.cos(step), sn=Math.sin(step);
          const amplitude=wave.weight*clamp(2.4-wave.dz*z*2/(y*2+14));
          if(!amplitude) continue;
          let s=Math.sin(phase)*amplitude,c=Math.cos(phase)*amplitude;
          for(let x=0;x<width;x++){
            slopes[x]+=s;
            const next=s*cs+c*sn;
            c=c*cs-s*sn; s=next;
          }
        }
        for(let x=0;x<width;x++){
          const i=y*width+x, p=i*4, slope=slopes[x];
          const lit=clamp((slope-.12)*2.3), gold=reflection[i];
          data[p]=3+lit*(67+181*gold);
          data[p+1]=18+lit*(125+65*gold);
          data[p+2]=49+lit*(178-71*gold);
          data[p+3]=mask[i]*(37+Math.abs(slope)*103+lit*gold*53);
        }
      }
      ctx.putImageData(frame,0,0);
    };
  }

  function layer(scene,w,h,top,height){
    const canvas=document.createElement('canvas');
    canvas.width=w;
    canvas.height=h;
    canvas.style.cssText='width:100%;left:0;top:'+top/846*100+'%;height:'+height/846*100+'%';
    scene.append(canvas);
    return canvas.getContext('2d');
  }

  function silverWaves(canvas,index) {
    const ctx=canvas.getContext('2d');
    ctx.scale(2,2);
    const silver=ctx.createLinearGradient(0,0,360,0);
    ['#8c9db5','#f8fbff','#adbed1','#ffffff','#98abbe'].forEach((v,i)=>silver.addColorStop(i/4,v));
    ctx.strokeStyle=silver;
    return t=>{
      ctx.clearRect(0,0,360,112);
      for(let j=0;j<17;j++){
        ctx.beginPath();
        ctx.lineWidth=j===0?1.5:.85;
        ctx.globalAlpha=.55+.28*Math.cos(j*.39-t*.63);
        for(let x=0;x<=360;x+=3){
          const u=(index*360+x)*.016;
          const y=48+j*1.45+17*Math.sin(u-t*.48+j*.105)
            +8*Math.sin(u*1.62+t*.32-j*.083)+4*Math.cos(u*.58+t*.58);
          ctx.lineTo(x,y);
        }
        ctx.stroke();
      }
    };
  }

  window.startDusk = async (hero, lang) => {
    dispose?.();
    try { await image.decode(); } catch { return; }
    if (!hero.isConnected) return;
    const viewport = document.createElement('div');
    viewport.className='dusk-scene';
    viewport.setAttribute('aria-hidden','true');
    const scene=document.createElement('div');
    scene.style.position='absolute';
    const airliner=document.createElement('div');
    airliner.className='airliner';
    scene.append(airliner);
    viewport.append(scene);
    hero.prepend(viewport);
    hero.classList.add('live');
    const resize = new ResizeObserver(() => {
      const w=viewport.clientWidth, h=viewport.clientHeight, scale=Math.max(w/1860,h/846);
      scene.style.width=1860*scale+'px';
      scene.style.height=846*scale+'px';
      scene.style.left=(w-1860*scale)*(matchMedia('(max-width:760px)').matches ? .74 : .58)+'px';
      scene.style.top=(h-846*scale)/2+'px';
    });
    resize.observe(viewport);
    const sky=clouds(scene), sea=ocean(scene);
    const c=layer(scene,1860,96,540,96);
    function draw(t){
      sky(t);
      sea(t);
      c.setTransform(1,0,0,1,0,-540);
      c.clearRect(0,540,1860,96);
      for(const [u,v] of [[1447,575],[1515,582],[1584,593],[1663,610],[1714,560],[1788,530]]){
        const glow=c.createRadialGradient(u,v,0,u,v,10);
        glow.addColorStop(0,'rgba(255,215,161,'+(.43+.32*Math.sin(t*1.6+u))+')');
        glow.addColorStop(1,'#ffb76400');
        c.fillStyle=glow; c.fillRect(u-10,v-10,20,20);
      }
    }
    const button=document.createElement('button');
    button.className='motion';
    hero.append(button);
    const research=document.querySelector('.ri-list');
    const waves=Array.from(document.querySelectorAll('.waves'),silverWaves);
    let frame, last, visible=true, researchVisible=false;
    waves.forEach(render=>render(time));
    function tick(now){
      if(now-last>=40){
        time+=Math.min(now-last,100)/1000;
        last=now;
        if(visible) draw(time);
        if(researchVisible) waves.forEach(render=>render(time));
      }
      frame=requestAnimationFrame(tick);
    }
    function sync(){
      cancelAnimationFrame(frame);
      button.title=lang==='zh'?(paused?'播放页面动画':'暂停页面动画'):(paused?'Play animations':'Pause animations');
      button.setAttribute('aria-label',button.title);
      button.innerHTML='<svg viewBox="0 0 16 16"><path d="'+(paused?'M4 2L14 8 4 14Z':'M3 2h3v12H3zM10 2h3v12h-3z')+'"/></svg>';
      last=performance.now();
      if(!paused && (visible || researchVisible) && !document.hidden) frame=requestAnimationFrame(tick);
    }
    button.onclick=()=>{paused=!paused;sync()};
    const preference=()=>{paused=reduced.matches;sync()};
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(entry.target===hero) visible=entry.isIntersecting;
        if(entry.target===research) researchVisible=entry.isIntersecting;
      }
      sync();
    });
    if(research) observer.observe(research);
    observer.observe(hero);
    reduced.addEventListener('change',preference);
    document.addEventListener('visibilitychange',sync);
    draw(time); sync();
    dispose=()=>{
      cancelAnimationFrame(frame);
      observer.disconnect(); resize.disconnect();
      reduced.removeEventListener('change',preference);
      document.removeEventListener('visibilitychange',sync);
    };
  };
})();
