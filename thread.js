(() => {
  const one = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const opening = one('header');
  const lead = one('#beneath');
  const words = all('.surface h2 > span > span');
  const plates = all('.still .print');
  const articles = all('article');
  const studio = one('.studio');
  const mobile = all('article .print');
  const signature = one('.signature');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const stacked = matchMedia('(max-width:760px),(max-aspect-ratio:4/5)');
  const clamp = n => Math.min(1, Math.max(0, n));
  const ease = n => {const t = clamp(n); return t*t*(3 - 2*t)};
  const put = (element,prop,value) => {
    const next = value.toFixed(3);
    if (element.style.getPropertyValue(prop) !== next) element.style.setProperty(prop,next);
  };

  // Fine, stationary etched contours on either side of the opening line.
  const svg = one('.tide svg');
  for (let i=0;i<38;i++) {
    const path = document.createElementNS('http://www.w3.org/2000/svg','path');
    const k=i/37;
    const d = 'M-10 '+(95+234*k)+' C180 '+(-120+594*k)+' 245 '+(485-425*k)+
      ' 558 '+(210+42*k)+' S1090 '+(140+120*k)+' 1240 '+(250-60*k)+
      ' S1460 '+(460-590*k)+' 1610 '+(122+205*k);
    path.setAttribute('d',d);
    path.setAttribute('opacity',String(.26+.43*Math.sin(Math.PI*k)));
    svg.appendChild(path);
  }

  let pending = false;
  function paint() {
    pending = false;
    const h = Math.max(1,window.innerHeight);
    const start = opening.getBoundingClientRect();
    const statement = lead.getBoundingClientRect();
    const rects = articles.map(el => el.getBoundingClientRect());
    const teamY = studio.getBoundingClientRect().top/h;
    const signY = signature.getBoundingClientRect().top/h;
    const still = motion.matches;
    put(opening,'--ink',still ? 1 : 1-ease(-start.top/h/.85));
    put(opening,'--glint',still ? 1 : 1-ease(-start.top/h/.23));

    // The entire first line is legible when the section's anchor is reached.
    const progress = (.58*h-statement.top)/Math.max(1,statement.height*.65);
    words.forEach((word,index)=>{
      const offset = index*.085+(index >= 5 ? .09 : 0);
      put(word,'--word',still ? 1 : .065+.935*ease((progress-offset)/.16));
    });
    put(lead,'--water',still ? .65 : .16+.65*ease(progress));
    const distances = rects.map(rect=>Math.abs((rect.top+rect.height/2-h/2)/Math.max(rect.height,1)));
    // Keep an illustration visible until the incoming one takes over.
    articles.forEach((article,index)=>{
      const near = 1-ease((distances[index]-.20)/.60);
      put(plates[index],'--light',near);
      const center = (rects[index].top + rects[index].height/2 - h/2)/rects[index].height;
      const arrive = ease((.86 - center)/.65);
      // A settled print fades evenly when leaving. The next one seeps in.
      put(plates[index],'--wet',still ? 1 : arrive);
      const mobileReveal = ease((1.06 - rects[index].top/h)/.57);
      put(mobile[index],'--wet',still ? 1 : mobileReveal);
      put(mobile[index],'--mobileInk',still ? 1 : mobileReveal);
      put(article,'--read',still || stacked.matches ? 1 : .28+.72*near);
    });
    put(studio,'--draw',still ? 0 : 1-ease((.87-teamY)/.79));
    put(studio,'--reveal',still ? 1 : .12+.88*ease((1-teamY)/.78));
    put(signature,'--reveal',still ? 1 : .15+.85*ease((1-signY)/.72));
  }
  function queue() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(paint);
  }
  ['resize','scroll','pageshow','load'].forEach(event => window.addEventListener(event,queue,{passive:true}));
  motion.addEventListener?.('change',queue);
  document.fonts?.ready.then(queue);
  paint();

  const clock = one('#clock');
  const copyright = one('#year');
  const local = new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Tehran',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
  const year = new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Tehran',year:'numeric'});
  function tick() {
    const now = new Date();
    clock.textContent = local.format(now);
    clock.dateTime = now.toISOString();
    copyright.textContent = year.format(now);
    if(clock.textContent.startsWith('03:42:') && !document.hidden) {
      window.dispatchEvent(new CustomEvent('tehran342',{detail:now.toISOString().slice(0,10)}));
    }
  }
  window.addEventListener("load",tick);
  tick();
  setInterval(tick,1000);
})();
