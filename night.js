(() => {
  const find = s => document.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const header = find('header');
  const studio = find('.studio');
  const sky = find('.sky');
  const caption = find('#member');
  const stars = [...sky.querySelectorAll('.star')];
  const clamp = n => Math.min(1, Math.max(0, n));
  const ease = n => {const t = clamp(n); return t*t*(3-2*t)};
  const mix = (a,b,t) => a+(b-a)*t;
  const tau = 2*Math.PI;

  // The hands reach in as the pointer approaches the centre, then relax.
  function reach(e) {
    if (reduce.matches) return;
    const rect = header.getBoundingClientRect();
    const x = (e.clientX-rect.left)/rect.width - .5;
    const y = (e.clientY-rect.top)/rect.height - .46;
    const strength = 1-ease(Math.hypot(x*1.78,y*1.9));
    header.style.setProperty('--pull',strength.toFixed(2));
  }
  function rest(){header.style.setProperty('--pull','0')}
  header.addEventListener('pointermove',reach,{passive:true});
  header.addEventListener('pointerdown',reach,{passive:true});
  header.addEventListener('pointerleave',rest);
  header.addEventListener('pointercancel',rest);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries=>{
      for (const entry of entries) entry.target.classList.toggle('asleep',!entry.isIntersecting);
    });
    observer.observe(header);
    observer.observe(studio);
  }

  let selected = null;
  function show(button){
    caption.replaceChildren();
    if (!button) return;
    const [name,role]=button.getAttribute('aria-label').split(', ');
    const subtitle=document.createElement('small');
    subtitle.textContent=role;
    caption.append(name,subtitle);
  }
  function select(button) {
    selected = selected===button ? null : button;
    for (const star of stars) star.setAttribute('aria-pressed',String(star===selected));
    show(selected);
  }
  for(const star of stars){
    star.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show(star)});
    star.addEventListener('pointerleave',()=>show(selected));
    star.addEventListener('focus',()=>show(star));
    star.addEventListener('blur',()=>show(selected));
    star.addEventListener('click',()=>select(star));
  }
  sky.addEventListener('keydown',e=>{if(e.key==='Escape')select(null)});

  // Six points come apart and settle into the actual engraved strokes.
  const scene = find('#eclipse');
  const veil = find('.negative');
  const canvas = scene.querySelector('canvas');
  const mark = find('.engraving img.centre');
  const points = stars.map(star=>['--x','--y'].map(prop=>parseFloat(star.style.getPropertyValue(prop))/100));
  const dateKey = '342:last-tehran-day';
  let lastDay, frame=0, active=false, typed='', lastKey=0;
  try {lastDay=sessionStorage.getItem(dateKey)} catch {}
  let glyph, dust;
  function prepare(){
    if (glyph) return;
    const image = document.createElement('canvas');
    image.width=580;image.height=766;
    const g = image.getContext('2d',{willReadFrequently:true});
    g.drawImage(mark,542,0,580,766,0,0,580,766);
    g.clearRect(0,0,62,359);
    g.clearRect(505,500,75,266);
    const pixels=g.getImageData(0,0,580,766).data;
    const choices=[];
    for(let i=0;i<pixels.length;i+=8){
      if(pixels[i]>70)choices.push(i/4);
    }
    if(!choices.length) throw Error('Empty engraving');
    // Keep the outside portions more sparsely populated than the spine.
    let seed=342;
    function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
    dust=Array.from({length:2052},(_,i)=>{
      const index=choices[Math.floor(random()*choices.length)];
      return {star:i%6,x:index%580,y:Math.floor(index/580),angle:random()*tau,
        radius:.08+random()*.66,lag:random()*.95,size:.45+1.6*random()};
    });
    glyph=image;
  }
  function stop(){
    if(!active)return;
    cancelAnimationFrame(frame);
    active=false;
    veil.hidden=scene.hidden=true;
    veil.style.opacity=scene.style.opacity='0';
    canvas.width=canvas.height=1;
  }
  function animate(start,ctx,quiet){
    let width=0,height=0;
    function draw(now){
      if (!active)return;
      const t=(now-start)/1000;
      if(t>=(quiet?4.5:12.5)) {stop();return}
      if(width!==innerWidth || height!==innerHeight) {
        width=innerWidth;height=innerHeight;
        const d=Math.min(devicePixelRatio||1,2,2400/Math.max(width,height));
        canvas.width=Math.round(width*d);canvas.height=Math.round(height*d);
        ctx.setTransform(d,0,0,d,0,0);
      }
      const scale=Math.min(width*.86/580,height*.78/766);
      const ox=(width-580*scale)/2,oy=(height-766*scale)/2;
      ctx.clearRect(0,0,width,height);
      ctx.globalAlpha=1;
      if(quiet){
        ctx.drawImage(glyph,ox,oy,580*scale,766*scale);
        scene.style.opacity='1';veil.style.opacity='.96';
      }else{
        scene.style.opacity=String(ease(t/.85)*(1-ease((t-9.75)/1.45)));
        veil.style.opacity=String(ease((t-5.8)/1.45)*(1-ease((t-11.2)/1.3)));
        const span=Math.min(width*.89,height*1.22);
        const nodes=points.map(([x,y])=>[width/2+(x-.5)*span,height/2+(y-.5)*span*.35]);
        const shine=ease((t-.35)/1.1)*(1-ease((t-1.6)/1.65));
        if(shine>0){
          ctx.globalAlpha=shine;ctx.strokeStyle='#888995';ctx.lineWidth=.85;
          ctx.beginPath();nodes.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
          ctx.fillStyle='#fff';
          for (const [x,y] of nodes){
            ctx.beginPath();ctx.moveTo(x,y-17);ctx.quadraticCurveTo(x,y,x+10,y);
            ctx.quadraticCurveTo(x,y,x,y+17);ctx.quadraticCurveTo(x,y,x-10,y);
            ctx.quadraticCurveTo(x,y,x,y-17);ctx.fill();
          }
        }
        const solid=ease((t-5.05)/1.18)*(1-ease((t-8.3)/1.12));
        if(solid>0){
          ctx.globalAlpha=solid;
          ctx.drawImage(glyph,ox,oy,580*scale,766*scale);
        }
        if(t>1 && t<10.8){
          ctx.fillStyle='#f0f0f4';
          for (const p of dust){
            const launch=ease((t-1-p.lag)/2.6);
            const gather=ease((t-2.65-p.lag)/2.35);
            const burst=ease((t-8.1-p.lag)/1.95);
            const alpha=launch*(1-burst)*(1-.98*solid);
            if(alpha<.01)continue;
            const source=nodes[p.star],theta=p.angle+launch*2.7+gather*1.4+burst*1.6;
            const radius=span*p.radius*(launch*(1-gather)+burst*1.65);
            const x=mix(source[0],ox+scale*p.x,gather)+Math.cos(theta)*radius;
            const y=mix(source[1],oy+scale*p.y,gather)+Math.sin(theta)*radius*.83;
            ctx.globalAlpha=alpha*(.48+p.lag*.51);
            ctx.fillRect(x,y,p.size,p.size);
          }
        }
      }
      frame=requestAnimationFrame(draw);
    }
    frame=requestAnimationFrame(draw);
  }
  async function play(){
    if (active || document.hidden)return;
    active=true;
    try{
      if(!mark.naturalWidth)await mark.decode();
      if(!active)return;
      prepare();
      const ctx=canvas.getContext('2d');
      if(!ctx){stop();return}
      scene.hidden=veil.hidden=false;
      animate(performance.now(),ctx,reduce.matches);
    } catch {stop()}
  }
  window.addEventListener('tehran342',e=>{
    if(lastDay===e.detail || reduce.matches || document.hidden)return;
    lastDay=e.detail;
    try {sessionStorage.setItem(dateKey,lastDay)} catch {}
    play();
  });
  find('#tehran').addEventListener('click',play);
  window.addEventListener('keydown',e=>{
    if(active){if(['Escape','Tab','Enter',' '].includes(e.key))stop();return}
    if(e.ctrlKey||e.altKey||e.metaKey||e.repeat||e.target?.isContentEditable)return;
    const now=performance.now();
    if(now-lastKey>1600)typed='';
    lastKey=now;
    typed=(typed+e.key).slice(-3);
    if(typed==='342'){typed='';play()}
  });
  scene.addEventListener('click',stop);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  reduce.addEventListener?.('change',()=>{stop();rest()});
})();
