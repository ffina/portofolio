(() => {
  'use strict';
  const hero = document.querySelector('[data-cat-hero]');
  if (hero) {
    const grid = hero.previousElementSibling;
    if (grid && grid.querySelector('.hero-meta')) {
      const meta = grid.querySelector('.hero-meta');
      const name = grid.querySelector('.hero-name');
      // Remove the original Tailwind utilities, rather than competing with their injected stylesheet.
      grid.classList.remove('grid-cols-1','md:grid-cols-12','gap-8');
      meta.classList.remove('md:col-span-4');
      if (name) {
        name.parentElement.classList.remove('md:col-span-8');
        name.parentElement.classList.add('cat-hero-name-column');
        const accent = name.querySelector('.accent-underline');
        if (accent && !name.querySelector('.cat-name-line') && /^Sharfina Ardhiyanti Anam$/.test(name.textContent.trim().replace(/\s+/g,' '))) {
          const first = document.createElement('span');
          first.className='cat-name-line';
          first.append(document.createTextNode('Shar'), accent);
          const middle=document.createElement('span'), last=document.createElement('span');
          middle.className=last.className='cat-name-line';
          middle.textContent='Ardhiyanti';last.textContent='Anam';
          // Limit the explicit line split to the existing name, preserving any custom name.
          name.replaceChildren(first,middle,last);
        }
      }
      grid.classList.add('cat-hero-grid');
      grid.insertBefore(hero, meta);
    }
  }
  const study = /kalkulus\.html$/.test(location.pathname);
  const project = /\/projects\//.test(location.pathname);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const touchUI = matchMedia('(hover: none), (pointer: coarse)');
  const readHidden = () => { try { return sessionStorage.getItem('portfolio-cat-hidden') === 'yes'; } catch { return false; } };
  const mascot = document.createElement('aside');
  mascot.className = 'cat-companion' + (hero ? '' : ' is-mini') + (study ? ' is-study' : '');
  mascot.setAttribute('aria-label','Portfolio cat companion');
  mascot.innerHTML = `<div class="cat-stage">
    <button class="cat-pet" type="button" aria-label="Pet the cat">
      <svg viewBox="0 0 200 190" aria-hidden="true">
        <g class="cat-awake" stroke="#80978a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <path class="cat-tail" d="M139 153 Q184 171 182 130 Q179 110 166 127" stroke="#a7b8ad" stroke-width="13" fill="none"/>
          <ellipse cx="103" cy="142" rx="44" ry="39" fill="#a7b8ad"/>
          <path d="M47 66 L43 16 Q44 9 51 15 L82 40 Q101 33 121 40 L151 15 Q158 9 159 19 L155 68 Q170 91 154 113 Q133 137 99 133 Q65 136 46 112 Q30 91 47 66Z" fill="#c8d5cd"/>
          <path d="M53 30 L56 53 L73 43 M149 30 L146 53 L130 43" fill="#729382" stroke-width="2"/>
          <path d="M90 40l7 13m13-13-7 13" stroke="#9aafa1" fill="none"/>
          <g class="cat-eyes"><ellipse cx="75" cy="82" rx="18" ry="21" fill="#eaf4ed" stroke="#53695c" stroke-width="2"/><ellipse cx="125" cy="82" rx="18" ry="21" fill="#eaf4ed" stroke="#53695c" stroke-width="2"/>
          <g class="cat-pupils" stroke="none"><ellipse cx="75" cy="82" rx="10" ry="13" fill="#247949"/><ellipse cx="125" cy="82" rx="10" ry="13" fill="#247949"/><ellipse cx="75" cy="82" rx="5" ry="10" fill="#0f2e1a"/><ellipse cx="125" cy="82" rx="5" ry="10" fill="#0f2e1a"/><circle cx="72" cy="77" r="3" fill="white"/><circle cx="122" cy="77" r="3" fill="white"/></g></g>
          <path d="M96 104 Q100 100 104 104 L100 108Z" fill="#53695c" stroke-width="1.5"/>
          <path d="M100 108 Q94 118 88 112 M100 108 Q106 118 112 112 M48 100 L25 96 M48 108 L26 112 M152 100 L175 96 M152 108 L174 112" fill="none" stroke="#53695c" stroke-width="2"/>
          <ellipse class="cat-foot cat-foot-left" cx="80" cy="172" rx="19" ry="11" fill="#c8d5cd"/><ellipse class="cat-foot cat-foot-right" cx="126" cy="172" rx="19" ry="11" fill="#c8d5cd"/>
          <path d="M89 133 Q100 141 114 133" stroke="#4ade80" stroke-width="5" fill="none"/><circle cx="101" cy="141" r="5" fill="#4ade80"/>
          <g class="cat-glasses" fill="none" stroke="#284336" stroke-width="3"><circle cx="75" cy="82" r="24"/><circle cx="125" cy="82" r="24"/><path d="M99 82h2"/></g>
          <g class="cat-push-paw"><path d="M127 139 Q143 132 145 149 L141 170 Q134 178 127 170 L119 151Z" fill="#c8d5cd"/><path d="M132 167l1 5m5-6 1 4" stroke="#80978a" stroke-width="1.5"/></g><g class="cat-book"><path d="M65 144 L100 153 L135 144 V171 L100 180 L65 171Z" fill="#247949" stroke="#4ade80"/><path d="M100 153v27" stroke="#a7f3c0"/><path d="M73 154l18 5m18 0 18-5" stroke="#a7f3c0" stroke-width="2"/></g>
        </g>
        <g class="cat-sleep-pose" stroke="#80978a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <ellipse cx="111" cy="147" rx="68" ry="34" fill="#a7b8ad"/>
          <path d="M160 143 Q183 173 125 171 Q105 168 117 159" fill="none" stroke="#c8d5cd" stroke-width="15"/>
          <path d="M33 132 L29 105 L53 118 Q69 112 86 117 L106 102 L104 134 Q118 163 80 171 Q38 174 29 152Z" fill="#c8d5cd"/>
          <path d="M44 142q7 7 14 0m17 0q7 7 14 0M62 152q4 4 8 0" fill="none" stroke="#53695c" stroke-width="2.5"/>
          <text class="cat-zzz" x="116" y="102" font-size="18" fill="#4ade80" stroke="none">z Z</text>
        </g><text class="cat-heart" x="100" y="22" font-size="24" text-anchor="middle" fill="#4ade80">♥</text>
      </svg>
    </button>
    <button class="cat-ball" type="button" aria-label="Drag and flick the ball, or press Enter to throw"></button>
  </div><p class="cat-caption" aria-live="polite"></p><button class="cat-toggle" type="button"></button>`;
  (hero || document.body).append(mascot);
  const pet = mascot.querySelector('.cat-pet'), eyes = mascot.querySelector('.cat-pupils'), ball = mascot.querySelector('.cat-ball'), caption = mascot.querySelector('.cat-caption'), toggle = mascot.querySelector('.cat-toggle');
  const stage = mascot.querySelector(".cat-stage");
  const message = study ? 'Study buddy' : project ? 'Project inspector' : 'A little company ♡';
  const idleMessage=()=>hero&&!mascot.classList.contains('is-mini')?(touchUI.matches?'Swipe the ball up!':'Flick the ball up!'):message;
  let hidden = readHidden(), sleeping = false, lastActivity = performance.now(), lastPlay = performance.now(), timer, frame, lastTick = 0;
  let catX=.48, ballX=.82, ballY=0, vx=0, vy=0, spin=0, dragging=false, dragged=false, dragX=0, dragY=0, dragT=0, target=catX, chase=false, walkUntil=0, jumpStart=-Infinity, jumpHeight=0, jumpPower=0, lastJump=-Infinity, approachSide=-1, caught=false, throwAt=0, landing=null, catVelocity=0;
  let studyScenes=[], studyVisit=null, studyCheck=0, studyIndex=-1, studyCandidate=-1, studyCandidateSince=0;
  let visit = null, lastVisit = -15000, lastCard = null, traitScene = null, traitBusy = false, traitCount=0, traitNext=0, traitWasVisible=false, traitManualUntil=0, traitSynthetic=false;
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const active = () => { lastActivity = performance.now(); };
  const wake = () => {
    active();
    if (sleeping) { sleeping = false; pet.classList.remove('is-sleeping'); caption.textContent = idleMessage(); }
  };
  const say = (text, className) => {
    clearTimeout(timer); pet.classList.remove('is-petted','is-playing');
    if(className) pet.classList.add(className);
    caption.textContent = text;
    timer = setTimeout(() => { pet.classList.remove('is-petted','is-playing'); if(!sleeping && !dragging && !chase) caption.textContent = idleMessage(); }, 1700);
  };
  const finishVisit = () => {
    if(!visit) return;
    visit.card.classList.remove('cat-featured'); visit.node.remove(); visit = null;
    mascot.classList.remove('is-visiting');
  };
  const visibility = () => {
    mascot.classList.toggle('is-hidden', hidden);
    toggle.textContent = hidden ? 'Show cat' : 'Hide cat';
    toggle.setAttribute('aria-expanded', String(!hidden));
    if(hidden) { finishVisit(); chase = dragging = false; vx=vy=ballY=jumpHeight=0; target = catX; caught=false; landing=null; catVelocity=0; pet.classList.remove('is-walking','is-caught'); }
    if(traitScene) traitScene.hidden=hidden;
    if(hidden) finishStudyVisit();
    studyScenes.forEach(scene=>{scene.rail.hidden=hidden;});
    if(hidden) mascot.classList.remove('is-at-traits');
  };
  caption.textContent = hero ? (touchUI.matches?'Swipe the ball up!':'Flick the ball up!') : message;
  visibility();
  toggle.addEventListener('click', () => {
    hidden = !hidden; visibility(); wake();
    try { sessionStorage.setItem('portfolio-cat-hidden', hidden ? 'yes' : 'no'); } catch {}
  });
  const look = (x,y) => {
    const r = pet.getBoundingClientRect(), dx=x-r.left-r.width/2, dy=y-r.top-r.height*.43, d=Math.max(30,Math.hypot(dx,dy));
    eyes.setAttribute('transform', `translate(${dx/d*6} ${dy/d*6})`);
  };
  document.addEventListener('pointermove', e => {
    if(hidden || reduced.matches || e.pointerType === 'touch') return;
    wake(); if(chase || dragging || visit) return;
    cancelAnimationFrame(frame); frame=requestAnimationFrame(()=>look(e.clientX,e.clientY));
  }, {passive:true});
  document.addEventListener('pointerdown', e=>{
    wake();
    if(!hidden && !reduced.matches && e.pointerType==='touch' && !dragging && !chase && !visit) look(e.clientX,e.clientY);
  }, {passive:true});
  document.addEventListener('keydown', wake);
  window.addEventListener('scroll', wake, {passive:true});
  document.documentElement.addEventListener('pointerleave', () => eyes.removeAttribute('transform'));
  pet.addEventListener('click', () => { wake(); lastPlay=performance.now(); say(study ? 'You got this!' : 'Purr… ♡','is-petted'); });
  // Touch users can pet with a finger; vertical page scrolling remains native.
  let rubbing=false, lastRub=0;
  pet.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){rubbing=true;lastRub=performance.now();}});
  pet.addEventListener('pointermove',e=>{
    if(!rubbing || e.pointerType!=='touch')return;
    look(e.clientX,e.clientY);
    if(performance.now()-lastRub>280){lastRub=performance.now();wake();say('Purr… ♡','is-petted');}
  },{passive:true});
  ['pointerup','pointercancel','pointerleave'].forEach(type=>pet.addEventListener(type,()=>{rubbing=false;}));
  // Read arena dimensions once per frame; render positions with transforms, not layout changes.
  let arenaWidth=1, arenaHeight=1, petWidth=1, petHeight=1, ballWidth=1, ballHeight=1;
  const measureArena=()=>{
    arenaWidth=Math.max(1,stage.clientWidth||stage.getBoundingClientRect().width);
    arenaHeight=Math.max(1,stage.clientHeight);
    petWidth=Math.max(1,pet.offsetWidth);petHeight=Math.max(1,pet.offsetHeight);
    ballWidth=Math.max(1,ball.offsetWidth);ballHeight=Math.max(1,ball.offsetHeight);
  };
  measureArena();
  const gravity=800;
  const floor=()=>Math.max(0,arenaHeight-ballHeight-6);
  const stageWidth=()=>arenaWidth;
  const ballInset=()=>Math.min(.45,Math.max(.055,(ballWidth/2+3)/arenaWidth));
  const catInset=()=>Math.min(.48,Math.max(.12,(petWidth/2+2)/arenaWidth));
  const clampBall=x=>clamp(x,ballInset(),1-ballInset());
  const clampCat=x=>clamp(x,catInset(),1-catInset());
  let renderedPet='',renderedBall='';
  const renderPosition=()=>{
    const round=n=>Math.round(n*10)/10;
    const p=`translate3d(${round(catX*arenaWidth-petWidth/2)}px,${round(-jumpHeight)}px,0)`;
    const b=`translate3d(${round(ballX*arenaWidth-ballWidth/2)}px,${round(-ballY)}px,0) rotate(${round(spin%360)}deg)`;
    if(p!==renderedPet){pet.style.transform=p;renderedPet=p;}
    if(b!==renderedBall){ball.style.transform=b;renderedBall=b;}
  };
  renderPosition();
  const releaseCatch=()=>{
    caught=false;landing=null;jumpHeight=0;catVelocity=0;pet.classList.remove('is-caught','is-playing','is-walking');
  };
  const catchBall=now=>{
    if(caught)return;
    caught=true;chase=false;vx=vy=catVelocity=0;target=catX;walkUntil=0;
    landing={start:now,catY:jumpHeight,ballY};
    lastPlay=now;clearTimeout(timer);pet.classList.remove('is-walking','is-playing','is-petted');
    pet.classList.add('is-caught');
    caption.textContent='Gotcha! ♡';
    timer=setTimeout(()=>{if(caught&&!sleeping)caption.textContent=idleMessage();},2000);
  };
  const throwBall = (speedX,speedY=0) => {
    releaseCatch();throwAt=performance.now();
    wake();lastPlay=performance.now();chase=true;approachSide=ballX>=catX?-1:1;vx=reduced.matches?0:speedX;vy=reduced.matches?0:speedY;
    if(reduced.matches){ballX=clampBall(ballX>.5?.2:.8);ballY=0;catX=clampCat(ballX);catchBall(performance.now());}
    else caption.textContent='Catch me if you can!';
  };
  const defaultThrow=()=>throwBall(ballX>.5?-2:2,Math.min(650,Math.sqrt(2*gravity*Math.max(25,floor()*.88))));
  ball.addEventListener('pointerdown', e=>{
    if(e.button!==0)return;
    e.preventDefault();measureArena();wake();releaseCatch();dragging=true;dragged=false;vx=vy=0;chase=true;approachSide=ballX>=catX?-1:1;
    dragX=e.clientX;dragY=e.clientY;dragT=performance.now();ball.setPointerCapture(e.pointerId);caption.textContent='Flick up or sideways!';
  });
  ball.addEventListener('pointermove', e=>{
    if(!dragging||!ball.hasPointerCapture(e.pointerId))return;
    const r=stage.getBoundingClientRect(),now=performance.now(),elapsed=Math.max(12,now-dragT);
    if(Math.hypot(e.clientX-dragX,e.clientY-dragY)>2)dragged=true;
    vx=clamp((e.clientX-dragX)/elapsed*1000/Math.max(1,r.width),-4,4);
    vy=clamp((dragY-e.clientY)/elapsed*1000,-1050,1050);
    ballX=clampBall((e.clientX-r.left)/Math.max(1,r.width));
    ballY=clamp(r.bottom-e.clientY-ballHeight/2,0,floor());
    dragX=e.clientX;dragY=e.clientY;dragT=now;
  });
  ball.addEventListener('pointerup', e=>{
    if(!dragging)return;
    dragging=false;
    if(ball.hasPointerCapture(e.pointerId))ball.releasePointerCapture(e.pointerId);
    if(dragged&&performance.now()-dragT<130&&(Math.abs(vx)>.12||Math.abs(vy)>25))throwBall(vx,vy);
    else if(dragged&&ballY>8)throwBall(0,0);
    else defaultThrow();
  });
  ball.addEventListener('pointercancel',()=>{dragging=false;chase=false;vx=vy=0;ballY=0;});
  ball.addEventListener('click',e=>{if(e.detail===0)defaultThrow();});
  stage.addEventListener('click',e=>{
    if(e.target!==stage || hidden || mascot.classList.contains('is-mini'))return;
    const r=stage.getBoundingClientRect();
    look(e.clientX,e.clientY);
    if((e.pointerType==='touch'||touchUI.matches)&&!reduced.matches){
      throwBall(clamp(((e.clientX-r.left)/r.width-ballX)*3,-2.8,2.8),Math.min(620,Math.sqrt(2*gravity*Math.max(20,r.bottom-e.clientY))));
    }
  },{passive:true});
  const resetStage=()=>{releaseCatch();catX=.48;ballX=.82;vx=vy=ballY=jumpHeight=0;dragging=chase=false;target=catX;};
  if(hero) {
    new IntersectionObserver(([entry])=>{
      finishVisit(); resetStage();
      mascot.classList.toggle('is-mini',!entry.isIntersecting);
      (entry.isIntersecting?hero:document.body).append(mascot);
      if(!sleeping)caption.textContent=idleMessage();
    },{threshold:.15}).observe(hero);
  }
  // Section-local scenes: the cat emerges at a real edge instead of flying over text.
  const cards=[...document.querySelectorAll('.project-card')];
  const gallery=document.querySelector('.ronaldo-gallery');
  const experienceCards=gallery?[...gallery.querySelectorAll('.card')]:[];
  let lastExperienceIndex=-1,lastProjectIndex=-1;
  const stack=document.querySelector('[data-trait-stack]');
  const inView=(el, margin=40)=>{
    if(!el) return false;
    const r=el.getBoundingClientRect();
    return r.width>0 && r.height>0 && r.top>margin && r.bottom<innerHeight-margin;
  };
  const sceneArt=()=> {
    const svg=pet.querySelector('svg').cloneNode(true);
    svg.querySelector('.cat-pupils')?.removeAttribute('transform');
    return svg;
  };
  // Calculus scenes are anchored to card edges, away from reading and controls.
  function finishStudyVisit(){
    if(!studyVisit)return;
    studyVisit.scene.rail.classList.remove('is-active','is-retreating');
    studyVisit.scene.rail.setAttribute('data-cat-phase','idle');
    if(studyVisit.scene.interactive)studyVisit.scene.actor.tabIndex=-1;
    studyVisit=null;mascot.classList.remove('is-study-local');
  }
  if(study){
    const tutor=document.querySelector('[data-carousel]');
    const stats=document.querySelector('[data-count-target]')?.parentElement?.parentElement;
    const feedback=document.querySelector('#feedback-grid');
    const pdf=document.querySelector('[data-pdf-embed]');
    const extra=[...document.querySelectorAll('.after-hero h3')].find(el=>/extra materials/i.test(el.textContent))?.parentElement;
    const definitions=[
      {kind:'tutor',target:tutor?.closest('.zoom-section'),anchor:tutor,after:true,label:'Next photo →',action:()=>tutor?.querySelector('[data-carousel-next]')?.click()},
      {kind:'stats',target:stats,peek:true},
      {kind:'feedback',target:feedback,peek:true},
      {kind:'notes',target:pdf,action:()=>{}},
      {kind:'extra',target:extra}
    ];
    definitions.forEach(def=>{
      if(!def.target?.parentElement)return;
      const rail=document.createElement('div');
      rail.className='cat-study-rail cat-study-'+def.kind;
      rail.hidden=hidden;
      const interactive=Boolean(def.action);
      const actor=document.createElement(interactive?'button':'span');
      actor.className='cat-study-actor';
      if(interactive){
        actor.type='button';actor.tabIndex=-1;
        actor.setAttribute('aria-label',def.kind==='tutor'?'Cat: show next tutoring photo':'Pet the studying cat');
      }else actor.setAttribute('aria-hidden','true');
      const art=document.createElement('span');art.className='cat-study-art';
      const svg=sceneArt();
      if(def.peek)svg.setAttribute('viewBox','0 0 200 137');
      art.append(svg);actor.append(art);
      if(def.label){const label=document.createElement('span');label.className='cat-study-label';label.textContent=def.label;label.setAttribute('aria-hidden','true');actor.append(label);}
      const prop=document.createElement('span');prop.className='cat-study-prop';prop.setAttribute('aria-hidden','true');
      prop.textContent=def.kind==='stats'?'∫':def.kind==='extra'?'✎':def.kind==='notes'?'↗':'';
      actor.append(prop);
      if(def.peek){const paws=document.createElement('span');paws.className='cat-study-paws';paws.setAttribute('aria-hidden','true');actor.append(paws);}
      rail.append(actor);
      if(def.kind==='tutor')def.target.parentElement.classList.add('cat-study-tutor-host');
      if(def.kind==='extra')def.target.classList.add('cat-study-extra-target');
      def.target.parentElement.insertBefore(rail,def.after?def.target.nextSibling:def.target);
      const scene={...def,rail,actor,interactive,count:0,seen:false};
      studyScenes.push(scene);
      if(interactive)actor.addEventListener('click',()=>{
        if(hidden||document.querySelector('.project-modal:not([hidden])')||(!reduced.matches&&!rail.classList.contains('is-active')))return;
        if(actor.classList.contains('is-pawing'))return;
        wake();actor.classList.add('is-pawing');
        const invoke=()=>{if(!hidden&&rail.isConnected!==false&&(reduced.matches||studyVisible(scene))&&!document.querySelector('.project-modal:not([hidden])'))def.action();};
        if(reduced.matches)invoke();else setTimeout(invoke,260);
        setTimeout(()=>actor.classList.remove('is-pawing'),750);
      });
      if(reduced.matches&&interactive){rail.classList.add('is-static');actor.tabIndex=0;}
    });
  }
  const studyVisible=scene=>{
    const r=scene.rail.getBoundingClientRect(),t=scene.target.getBoundingClientRect();
    return r.width>0&&r.height>0&&r.top>=20&&r.bottom<=innerHeight-24&&t.bottom>0&&t.top<innerHeight;
  };
  // Match the actual card edge, including rotated feedback cards and responsive rows.
  const studyAnchor=scene=>{
    const r=scene.rail.getBoundingClientRect(), target=(scene.anchor||scene.target).getBoundingClientRect();
    if(!r.width||!target.width)return false;
    if(scene.kind==='tutor'){
      scene.rail.style.setProperty('--study-pos','50%');
      scene.rail.style.setProperty('--study-bottom','0px');
      return true;
    }
    let anchor=target;
    if(scene.peek){
      const selector=scene.kind==='feedback'?'.feedback-card':':scope > div';
      const candidates=[...scene.target.querySelectorAll(selector)]
        .map(el=>el.getBoundingClientRect()).filter(b=>b.width>70&&b.height>0);
      if(!candidates.length)return false;
      const firstTop=Math.min(...candidates.map(b=>b.top));
      const topRow=candidates.filter(b=>b.top<firstTop+35);
      anchor=topRow[(Math.max(1,scene.count)-1)%topRow.length];
    }
    const actorWidth=scene.actor.offsetWidth||80;
    const half=Math.min(actorWidth/2+2,r.width/2);
    const desired=scene.peek?anchor.left+anchor.width*.5:
      anchor.right-actorWidth/2-12;
    const x=clamp(desired-r.left,half,Math.max(half,r.width-half));
    // The paws/feet sit on the bordering surface, not a fixed percentage in empty space.
    const edge=scene.after?r.bottom:anchor.top;
    const y=scene.after?0:clamp(r.bottom-edge,-3,8);
    scene.rail.style.setProperty('--study-pos',x+'px');
    scene.rail.style.setProperty('--study-bottom',y+'px');
    return true;
  };
  const studyBlocked=()=>Boolean(document.querySelector('.project-modal:not([hidden])')||
    document.activeElement?.matches?.('[data-pdf-frame]'));
  const updateStudy=now=>{
    if(!study||now-studyCheck<150)return;
    studyCheck=now;
    // A scene is eligible again only after its card and rail genuinely leave the viewport.
    // Merely reading, tapping, or waiting on the same section cannot replay it.
    for(const scene of studyScenes){
      const r=scene.rail.getBoundingClientRect(),t=scene.target.getBoundingClientRect();
      if(Math.max(r.bottom,t.bottom)<-32||Math.min(r.top,t.top)>innerHeight+32)scene.seen=false;
    }
    const blocked=studyBlocked();
    const openedPdf=document.querySelector('[data-pdf-frame][src]'),pdfRect=openedPdf?.getBoundingClientRect();
    mascot.classList.toggle('is-study-reading',blocked||Boolean(pdfRect&&pdfRect.bottom>0&&pdfRect.top<innerHeight));
    if(hidden||blocked||reduced.matches){finishStudyVisit();studyCandidate=-1;return;}
    if(studyVisit){
      const t=now-studyVisit.start,scene=studyVisit.scene;
      if(!studyVisible(scene)||!studyAnchor(scene)){finishStudyVisit();return;}
      if(document.activeElement===scene.actor&&scene.actor.matches(':focus-visible')){scene.rail.classList.remove('is-retreating');return;}
      if(t>4000){finishStudyVisit();return;}
      if(t>3100)scene.rail.classList.add('is-retreating');
      return;
    }
    if(sleeping||dragging||chase||visit||traitBusy){studyCandidate=-1;return;}
    // Only enter an unplayed, visible scene. No timer can wake a sleeping cat.
    let eligible=-1;
    for(let offset=1;offset<=studyScenes.length;offset++){
      const index=(studyIndex+offset+studyScenes.length)%studyScenes.length,scene=studyScenes[index];
      if(scene.seen||!studyVisible(scene))continue;
      eligible=index;break;
    }
    if(eligible<0){studyCandidate=-1;return;}
    if(studyCandidate!==eligible){studyCandidate=eligible;studyCandidateSince=now;return;}
    if(now-studyCandidateSince<450)return;
    {
      const index=eligible,scene=studyScenes[index];
      scene.count++;
      if(!studyAnchor(scene)){scene.count--;studyCandidate=-1;return;}
      studyIndex=index;studyCandidate=-1;scene.seen=true;
      scene.rail.classList.add('is-active');scene.rail.setAttribute('data-cat-phase','active');
      if(scene.interactive)scene.actor.tabIndex=0;
      studyVisit={scene,start:now};mascot.classList.add('is-study-local');
    }
  };
  const clearTopEdge=card=>{
    const r=card.getBoundingClientRect();
    return !cards.some(other=>{
      if(other===card)return false;
      const o=other.getBoundingClientRect();
      return o.width>0 && o.bottom>r.top-56 && o.bottom<=r.top+2 && o.left<r.right-12 && o.right>r.right-94;
    });
  };
  const experienceAnchor=card=>{
    const r=card.getBoundingClientRect(),g=gallery.getBoundingClientRect();
    const left=Math.max(r.left,g.left,6),right=Math.min(r.right,g.right,innerWidth-6);
    if(right-left<Math.min(84,r.width*.65)||r.top<58||r.top>innerHeight-100||r.bottom<120)return null;
    return {left:Math.max(left,right-Math.min(82,right-left)-5),top:r.top-52,width:Math.min(82,right-left-5)};
  };
  const eligible=card=>experienceCards.includes(card)?Boolean(experienceAnchor(card)):inView(card,55)&&clearTopEdge(card);
  const contextCards=()=>experienceCards.filter(eligible).length?experienceCards:cards;
  const nextContextCard=()=>{
    const group=contextCards(),exp=group===experienceCards,previous=exp?lastExperienceIndex:lastProjectIndex;
    for(let offset=1;offset<=group.length;offset++){
      const idx=(previous+offset+group.length)%group.length;
      if(eligible(group[idx]) && (group[idx]!==lastCard||offset===group.length))return group[idx];
    }
    return null;
  };
  const startVisit=(card,now)=>{
    if(study||hidden||dragging||chase||visit||traitBusy||reduced.matches||!mascot.classList.contains('is-mini')||now-lastVisit<9500||!eligible(card)||document.querySelector('.project-modal:not([hidden])'))return false;
    const isExperience=experienceCards.includes(card);
    const node=document.createElement('span');
    node.className='cat-project-peek'+(isExperience?' cat-experience-peek':'');node.setAttribute('aria-hidden','true');
    node.append(sceneArt());
    const paws=document.createElement('span');paws.className='cat-peek-paws';node.append(paws);
    if(isExperience)document.body.append(node);else card.append(node);
    if(!isExperience)card.classList.add('cat-featured');
    visit={node,card,start:now,isExperience};lastVisit=now;lastCard=card;
    if(isExperience)lastExperienceIndex=experienceCards.indexOf(card);else lastProjectIndex=cards.indexOf(card);
    mascot.classList.add('is-visiting');
    if(isExperience)positionExperiencePeek(node,card);
    return true;
  };
  const positionExperiencePeek=(node,card)=>{
    const p=experienceAnchor(card);if(!p)return false;
    node.style.left=p.left+'px';node.style.top=p.top+'px';node.style.width=p.width+'px';return true;
  };
  [...experienceCards,...cards].forEach(card=>card.addEventListener('pointerenter',()=>startVisit(card,performance.now())));
  const updateVisit=now=>{
    if(!visit)return;
    const t=now-visit.start;
    const stillVisible=visit.isExperience?positionExperiencePeek(visit.node,visit.card):inView(visit.card,0);
    if(!stillVisible||hidden||document.querySelector('.project-modal:not([hidden])')||t>4400){finishVisit();return;}
    if(t>3450)visit.node.classList.add('is-retreating');
  };
  // A short automatic play session: up to three swipes while visible, then rest.
  const advanceTrait=(automatic=false)=>{
    if(hidden||traitBusy||!stack)return;
    const front=stack.querySelector('.trait-card:first-child');
    if(!front||front.classList.contains('is-leaving'))return;
    traitBusy=true; if(automatic)traitCount++;else traitManualUntil=performance.now()+10000; traitNext=performance.now()+6000; finishVisit();
    if(!automatic)wake();
    traitScene.classList.add('is-swiping');
    mascot.classList.add('is-visiting');
    const delay=reduced.matches?0:420;
    setTimeout(()=>{
      if(!hidden && (!automatic || inView(stack,30)) && stack.querySelector('.trait-card:first-child')===front && !front.classList.contains('is-leaving')){
        traitSynthetic=true;try{stack.click();}finally{traitSynthetic=false;}
      }
    },delay);
    setTimeout(()=>{
      traitScene.classList.remove('is-swiping');
      mascot.classList.remove('is-visiting');traitBusy=false;
    },reduced.matches?60:1150);
  };
  if(stack){
    const wrap=stack.parentElement;
    wrap.classList.add('cat-trait-wrap');
    traitScene=document.createElement('button');traitScene.type='button';traitScene.className='cat-trait-scene';
    traitScene.setAttribute('aria-label','Ask the cat to swipe to the next trait');
    traitScene.append(sceneArt());
    const hint=document.createElement('span');hint.className='cat-trait-label';hint.textContent='Playing with cards…';traitScene.append(hint);
    wrap.insertBefore(traitScene,stack);
    traitScene.hidden=hidden;
    traitScene.addEventListener('click',()=>advanceTrait(false));
    stack.addEventListener('click',()=>{if(!traitSynthetic)traitManualUntil=performance.now()+10000;});
  }
  const tick = now => {
    const dt=Math.min(.033,(now-(lastTick||now))/1000);lastTick=now;
    if(!hidden && !document.hidden) {
      measureArena();
      if(!sleeping && !dragging && !chase && !visit && !studyVisit && !traitBusy && now-lastActivity>=10000) {
        sleeping=true;pet.classList.add('is-sleeping');pet.classList.remove('is-walking');caption.textContent='Zzz…';
      }
      if(!sleeping && !visit && !traitBusy && !reduced.matches) {
        if(!dragging&&!caught){
          const airborne=ballY>.1||Math.abs(vy)>1;
          if(airborne){
            vy-=gravity*dt;ballY+=vy*dt;
            if(ballY>floor()){ballY=floor();vy=-Math.abs(vy)*.46;}
            if(ballY<=0){ballY=0;vy=vy < -80 ? -vy*.53 : 0;vx*=.78;}
          }
          if(Math.abs(vx)>.025){ballX+=vx*dt;spin+=vx*dt*780;
            const edge=ballInset();
            if(ballX<edge||ballX>1-edge){
              ballX=clampBall(ballX);
              // Reflect only an outward velocity; settle weak rebounds instead of rattling.
              if((ballX<=edge&&vx<0)||(ballX>=1-edge&&vx>0))vx=Math.abs(vx)<.12?0:-vx*.68;
            }
            vx*=Math.pow(ballY>0?.76:.18,dt);
          }else vx=0;
        }
        if(chase||dragging){
          // Keep a stable approach side with a wide hysteresis band around center.
          // Near a wall, always approach from the interior, never through the ball.
          const inset=catInset();
          if(ballX<inset+.08)approachSide=1;
          else if(ballX>1-inset-.08)approachSide=-1;
          else if(ballX-catX>.28)approachSide=-1;
          else if(catX-ballX>.28)approachSide=1;
          const reach=Math.min(.19,Math.max(.07,(petWidth*.22+ballWidth*.35)/stageWidth()));
          target=clampCat(ballX+approachSide*reach);
          if(ballY>32&&Math.abs(catX-ballX)<.25&&now-lastJump>1100&&!dragging&&vy<100){
            jumpStart=now;lastJump=now;jumpPower=Math.min(mascot.classList.contains('is-mini')?40:105,ballY*.55);
          }
          const jumpT=clamp((now-jumpStart)/560,0,1);
          jumpHeight=Math.sin(Math.PI*jumpT)*jumpPower;
          const grounded=ballY<2&&Math.abs(vy)<8;
          const arrived=Math.abs(catX-target)<=Math.max(.018,5/arenaWidth);
          const closeEnough=Math.abs(catX-ballX)<=Math.max(.17,reach+.035);
          const pawReach=Math.max(.08,(petWidth*.26+ballWidth*.5)/stageWidth());
          const atPaw=Math.abs(catX-ballX)<pawReach&&Math.abs(ballY-jumpHeight)<Math.max(15,petHeight*.24);
          // Capture immediately on contact after launch; lock the state until the next throw.
          if(!dragging&&now-throwAt>220&&((atPaw&&vy<=35)||(grounded&&Math.abs(vx)<.07&&(arrived||closeEnough))))catchBall(now);
        } else if(!caught&&now-lastPlay>6200 && hero && !mascot.classList.contains('is-mini')) {
          target=clampCat(catX>.5?.26:.72);walkUntil=now+1500;lastPlay=now;
        }
        const delta=clampCat(target)-catX;
        const canMove=!caught&&(chase||dragging||now<walkUntil);
        // A pixel dead-zone plus acceleration-limited movement avoids frame-to-frame reversals.
        const tolerance=Math.max(.015,4/arenaWidth);
        const desired=canMove&&Math.abs(delta)>tolerance?Math.sign(delta)*Math.min(chase?.85:.33,Math.abs(delta)*4):0;
        catVelocity+=(desired-catVelocity)*(1-Math.exp(-12*dt));
        if(!canMove||Math.abs(delta)<=tolerance){catVelocity=0;}
        const move=catVelocity*dt;
        if(move*delta>0)catX=clampCat(catX+Math.sign(delta)*Math.min(Math.abs(delta),Math.abs(move)));
        const moving=canMove&&Math.abs(catVelocity)>.045&&Math.abs(delta)>tolerance;
        pet.classList.toggle('is-walking',moving);
        if(chase||dragging){
          const dx=(ballX-catX)*arenaWidth,dy=jumpHeight+petHeight*.57-ballY-ballHeight/2;
          const d=Math.max(38,Math.hypot(dx,dy));
          eyes.setAttribute('transform',`translate(${dx/d*6} ${dy/d*6})`);
        }
      }
      if(landing){
        const k=clamp((now-landing.start)/280,0,1),ease=k*k*(3-2*k);
        jumpHeight=landing.catY*(1-ease);ballY=landing.ballY*(1-ease);
        if(k===1){landing=null;jumpHeight=ballY=0;}
      }
      if(!study&&!visit&&!traitBusy&&!dragging&&!chase&&!reduced.matches&&mascot.classList.contains('is-mini')&&now-lastVisit>=9500&&!inView(stack,40)){
        const candidate=nextContextCard();if(candidate)startVisit(candidate,now);
      }
      catX=clampCat(catX);ballX=clampBall(ballX);
      renderPosition();
      updateVisit(now);
      updateStudy(now);
      const atTraits=Boolean(traitScene && inView(stack,40) && mascot.classList.contains('is-mini') && !visit && !dragging && !chase);
      mascot.classList.toggle('is-at-traits',atTraits);
      if(traitScene)traitScene.classList.toggle('is-present',atTraits);
      if(atTraits&&!traitWasVisible){traitNext=now+2400;traitCount=0;}
      if(atTraits && traitCount<3 && !reduced.matches && !dragging && !chase && !visit && !traitBusy && now>=traitNext && now>=traitManualUntil){
        advanceTrait(true);
      }
      traitWasVisible=atTraits;

    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
