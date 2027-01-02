(() => {
  "use strict";
  const BASE = new URL(".", document.currentScript?.src || location.href);

  // Robot guide «Джо»: a flight engine that never covers text, plus a character layer
  // (speech, moods, menu, site tour, reactions to the page). Navigation stays native.
  const main = document.querySelector("main");
  if (!main || document.getElementById("jakhon-robot")) return;

  const robot = document.createElement("div");
  robot.id = "jakhon-robot";
  robot.className = "jakhon-robot";
  robot.innerHTML = [
    '<button class="jakhon-robot__button" type="button">',
    "<svg class=\"jakhon-robot__art\" viewBox=\"0 0 74 96\" aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\">",
    "<defs>",
    "<linearGradient id=\"jr-shell\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#dde3ea\"/></linearGradient>",
    "<linearGradient id=\"jr-jet\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop class=\"jr-jet-a\" offset=\"0\"/><stop class=\"jr-jet-b\" offset=\"1\"/></linearGradient>",
    "</defs>",
    "<ellipse class=\"jr-shadow\" cx=\"37\" cy=\"91.5\" rx=\"17\" ry=\"2.4\" fill=\"#0a0e14\" opacity=\".22\"/>",
    "<g class=\"jr-thruster\"><path d=\"M30 80 Q26 89 37 96 Q48 89 44 80Z\" fill=\"url(#jr-jet)\"/><path d=\"M33.5 80 Q32 86 37 91 Q42 86 40.5 80Z\" fill=\"#fff\" opacity=\".85\"/></g>",
    "<g class=\"jr-all\">",
    "<g class=\"jr-leg jr-leg-left\"><rect x=\"27\" y=\"73\" width=\"7\" height=\"13\" rx=\"3.5\" fill=\"url(#jr-shell)\" stroke=\"#14171c\" stroke-width=\"1.8\"/><rect x=\"23.5\" y=\"83.5\" width=\"12\" height=\"6\" rx=\"3\" fill=\"#14171c\"/></g>",
    "<g class=\"jr-leg jr-leg-right\"><rect x=\"40\" y=\"73\" width=\"7\" height=\"13\" rx=\"3.5\" fill=\"url(#jr-shell)\" stroke=\"#14171c\" stroke-width=\"1.8\"/><rect x=\"38.5\" y=\"83.5\" width=\"12\" height=\"6\" rx=\"3\" fill=\"#14171c\"/></g>",
    "<g class=\"jr-arm jr-arm-left\"><rect x=\"11.5\" y=\"58\" width=\"7\" height=\"17\" rx=\"3.5\" fill=\"url(#jr-shell)\" stroke=\"#14171c\" stroke-width=\"1.8\"/><circle cx=\"15\" cy=\"76\" r=\"3.7\" fill=\"#14171c\"/></g>",
    "<g class=\"jr-arm jr-arm-right\"><rect x=\"55.5\" y=\"58\" width=\"7\" height=\"17\" rx=\"3.5\" fill=\"url(#jr-shell)\" stroke=\"#14171c\" stroke-width=\"1.8\"/><circle cx=\"59\" cy=\"76\" r=\"3.7\" fill=\"#14171c\"/></g>",
    "<g class=\"jr-body\"><rect x=\"21\" y=\"55\" width=\"32\" height=\"23\" rx=\"10\" fill=\"url(#jr-shell)\" stroke=\"#14171c\" stroke-width=\"1.8\"/><circle cx=\"37\" cy=\"67.5\" r=\"5.2\" fill=\"#14171c\"/><circle class=\"jr-core jr-fill\" cx=\"37\" cy=\"67.5\" r=\"3\"/></g>",
    "<g class=\"jr-head\">",
    "<g class=\"jr-antenna\"><path d=\"M37 13 V6\" stroke=\"#14171c\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle class=\"jr-led jr-fill\" cx=\"37\" cy=\"4.6\" r=\"3.3\" stroke=\"#14171c\" stroke-width=\"1.5\"/></g>",
    "<rect x=\"3.5\" y=\"27\" width=\"6\" height=\"13\" rx=\"3\" fill=\"#14171c\"/><rect x=\"64.5\" y=\"27\" width=\"6\" height=\"13\" rx=\"3\" fill=\"#14171c\"/>",
    "<rect x=\"8\" y=\"12\" width=\"58\" height=\"45\" rx=\"20\" fill=\"url(#jr-shell)\" stroke=\"#14171c\" stroke-width=\"2\"/>",
    "<path d=\"M19 17.5 Q28 13.6 40 14\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>",
    "<rect x=\"13.5\" y=\"20.5\" width=\"47\" height=\"29\" rx=\"13\" fill=\"#14171c\"/>",
    "<path d=\"M21 25.5 Q37 22 53 25.5\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".14\" stroke-width=\"2\" stroke-linecap=\"round\"/>",
    "<ellipse class=\"jr-blush\" cx=\"15.5\" cy=\"52.6\" rx=\"3.2\" ry=\"1.7\" fill=\"#ff8fa3\"/><ellipse class=\"jr-blush\" cx=\"58.5\" cy=\"52.6\" rx=\"3.2\" ry=\"1.7\" fill=\"#ff8fa3\"/>",
    "<g class=\"jr-gaze\">",
    "<g class=\"jr-face jr-face--normal\"><g class=\"jr-eye\"><rect class=\"jr-fill\" x=\"23.3\" y=\"26.5\" width=\"8.4\" height=\"12.6\" rx=\"4.2\"/><circle cx=\"25.7\" cy=\"29.7\" r=\"1.4\" fill=\"#fff\"/></g><g class=\"jr-eye\"><rect class=\"jr-fill\" x=\"42.3\" y=\"26.5\" width=\"8.4\" height=\"12.6\" rx=\"4.2\"/><circle cx=\"44.7\" cy=\"29.7\" r=\"1.4\" fill=\"#fff\"/></g><path class=\"jr-line jr-mouth\" d=\"M33 43 Q37 46 41 43\" stroke-width=\"1.8\"/></g>",
    "<g class=\"jr-face jr-face--happy\"><path class=\"jr-line\" d=\"M23 35.5 Q27.5 27.5 32 35.5\" stroke-width=\"3\"/><path class=\"jr-line\" d=\"M42 35.5 Q46.5 27.5 51 35.5\" stroke-width=\"3\"/><path class=\"jr-fill jr-mouth\" d=\"M32 41.6 Q37 48 42 41.6Z\"/></g>",
    "<g class=\"jr-face jr-face--wink\"><path class=\"jr-line\" d=\"M23 35.5 Q27.5 27.5 32 35.5\" stroke-width=\"3\"/><rect class=\"jr-fill\" x=\"42.3\" y=\"26.5\" width=\"8.4\" height=\"12.6\" rx=\"4.2\"/><circle cx=\"44.7\" cy=\"29.7\" r=\"1.4\" fill=\"#fff\"/><path class=\"jr-line jr-mouth\" d=\"M33 43 Q37 46.6 41 43\" stroke-width=\"1.8\"/></g>",
    "<g class=\"jr-face jr-face--love\"><path d=\"M27.5 38.2 C21.2 33.6 22.8 27.6 27.5 30.6 C32.2 27.6 33.8 33.6 27.5 38.2Z\" fill=\"#ff5d7a\"/><path d=\"M46.5 38.2 C40.2 33.6 41.8 27.6 46.5 30.6 C51.2 27.6 52.8 33.6 46.5 38.2Z\" fill=\"#ff5d7a\"/><path class=\"jr-line jr-mouth\" d=\"M33 43 Q37 46.6 41 43\" stroke-width=\"1.8\"/></g>",
    "<g class=\"jr-face jr-face--wow\"><circle class=\"jr-line\" cx=\"27.5\" cy=\"33\" r=\"5\" stroke-width=\"2.4\"/><circle class=\"jr-fill\" cx=\"27.5\" cy=\"33\" r=\"1.9\"/><circle class=\"jr-line\" cx=\"46.5\" cy=\"33\" r=\"5\" stroke-width=\"2.4\"/><circle class=\"jr-fill\" cx=\"46.5\" cy=\"33\" r=\"1.9\"/><ellipse class=\"jr-fill\" cx=\"37\" cy=\"44\" rx=\"2.3\" ry=\"2.7\"/></g>",
    "<g class=\"jr-face jr-face--sleepy\"><path class=\"jr-line\" d=\"M23.5 33.5 Q27.5 36.6 31.5 33.5\" stroke-width=\"2.4\"/><path class=\"jr-line\" d=\"M42.5 33.5 Q46.5 36.6 50.5 33.5\" stroke-width=\"2.4\"/><path class=\"jr-line\" d=\"M35 44 H39\" stroke-width=\"1.8\"/></g>",
    "<g class=\"jr-face jr-face--dizzy\"><path class=\"jr-line\" d=\"M24 29.5 L31 36.5 M31 29.5 L24 36.5\" stroke-width=\"2.4\"/><path class=\"jr-line\" d=\"M43 29.5 L50 36.5 M50 29.5 L43 36.5\" stroke-width=\"2.4\"/><path class=\"jr-line\" d=\"M31.6 44.4 q1.8 -2.6 3.6 0 t3.6 0 t3.6 0\" stroke-width=\"1.8\"/></g>",
    "<g class=\"jr-face jr-face--scared\"><circle class=\"jr-fill\" cx=\"27.5\" cy=\"31.5\" r=\"2.8\"/><circle class=\"jr-fill\" cx=\"46.5\" cy=\"31.5\" r=\"2.8\"/><path class=\"jr-line\" d=\"M22.5 26 L30 24.6 M51.5 26 L44 24.6\" stroke-width=\"1.6\"/><path class=\"jr-line\" d=\"M31.6 43.6 q1.8 -2.6 3.6 0 t3.6 0 t3.6 0\" stroke-width=\"1.8\"/></g>",
    "</g>",
    "</g>",
    "</g>",
    "</svg>",
    '</button>',
    '<div class="jakhon-robot__bubble" aria-hidden="true"></div>'
  ].join("");
  document.body.append(robot);

  // Aero Orb: preserve landing geometry and velocity-aware navigation.
  const button = robot.querySelector("button");
  const bubble = robot.querySelector(".jakhon-robot__bubble");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const reduced = () => motion.matches;
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const bounds = () => ({ w: robot.offsetWidth || (innerWidth <= 820 ? 38 : 48), h: robot.offsetHeight || (innerWidth <= 820 ? 53 : 67) });
  const headerEdge = () => {
    const header = document.querySelector(".site-header");
    if (!header) return 8;
    const r = header.getBoundingClientRect();
    return r.top < 4 ? Math.max(8, r.bottom + 8) : 8;
  };

  // Each attachment has a real target element, a surface (ledge/side) and an
  // offset derived from getBoundingClientRect(). No absolute magic coordinates.
  // Only visual panels and controls can support the mascot.
  const anchorsSelector = [
    "main .project-card", "main .service", "main .price-card",
    "main .release-card", "main .upcoming-card", "main .related-card",
    "main .search-paths-grid a", "main .direction-card",
    "main .roadmap-card", "main .feature-card", "main .studio-card",
    "main .bot-studio-card", "main .motion-plan", "main .lab-shell",
    "main .lab-node", "main .hero-persona", "main .hero-visual",
    "main .developer-photo-card", "main .masterworks-item",
    "main .tile", "main .tg-bots", "main .steps li", "main .calc-inputs",
    "main .calc-output", "main .brief", "main .faq-list details", "main .card"
  ].join(",");
  const protectedSelector = [
    "main h1", "main h2", "main h3", "main p", "main li",
    "main a", "main button", "main input", "main textarea", "main select",
    "main .section-label", "main .price-value", "main .price-label",
    "main .project-top", "main .project-type", "main .contact-form", "main .faq-list",
    "main summary", "main label", "main .project-status",
    "header a", "header button", "header select", "footer a",
    "main [role='button']", "main [contenteditable='true']"
  ].join(",");

  let anchors = [];
  let current = null; // { element, side, kind, x, y }
  let x = -200, y = -200;
  let flight = 0, flightToken = 0;
  let scrollFrame = 0, scrollTimeout = 0, navTimeout = 0;
  let hoverTimeout = 0, actionTimeout = 0, bubbleTimeout = 0, idleTimeout = 0;
  let requested = null, lastFlight = -10000, lastInteraction = performance.now();
  let lastSelected = null, obstacleCache = [], obstacleAt = -10000, obstacleScrollAt = 0;
  let lastScroll = -10000, lastAnchorCheck = -10000, scrollVelocity = 0, lastScrollY = window.scrollY || 0;
  // A single velocity-bearing flight state survives every target change.
  // All visible relocation uses continuous velocity-controlled motion.
  let air=null,patrolSequence=0;
  let suppressClickUntil = 0;
  const drag = {
    pointerId: null, armed: false, active: false, timer: 0, frame: 0,
    startX: 0, startY: 0, grabX: 0, grabY: 0,
    clientX: 0, clientY: 0, targetX: 0, targetY: 0, lastTime: 0,
    pointerType: ""
  };
  const dragging = () => drag.armed || drag.active;

  const isTyping = target => target instanceof Element &&
    !!target.closest("textarea,select,[contenteditable='true'],input:not([type=range]):not([type=radio]):not([type=checkbox]):not([type=button]):not([type=submit])");
  function modalOpen() {
    return document.body.classList.contains("menu-open") ||
      !!document.querySelector('dialog[open], [aria-modal="true"]:not([hidden])') ||
      isTyping(document.activeElement) ||
      !!(window.getSelection && window.getSelection()?.toString().trim());
  }
  function visible(el, rect) {
    if (!el || !el.isConnected || el.closest("[hidden], [inert]")) return false;
    if (!el.getClientRects().length) return false;
    const r = rect || el.getBoundingClientRect();
    return r.width > 9 && r.height > 7 && r.bottom > headerEdge() + 4 &&
      r.top < innerHeight - 12 && r.right > 0 && r.left < innerWidth;
  }
  function blockedRect(r) {
    const pad = 7;
    return { l:r.left-pad, t:r.top-pad, r:r.right+pad, b:r.bottom+pad };
  }
  // Cache in document space: scrolling only translates rectangles. Avoid
  // measuring hundreds of Range glyph boxes on every animation frame.
  function collectObstacles(force=false) {
    const now=performance.now();
    const sy=window.scrollY||0, delta=sy-obstacleScrollAt;
    if(!force && obstacleCache.length && now-obstacleAt<150 &&
       Math.abs(delta)<Math.min(160,innerHeight*.18)) {
      if(delta===0)return obstacleCache;
      return obstacleCache.map(r=>r.fixed?r:{
        l:r.l,t:r.t-delta,r:r.r,b:r.b-delta,fixed:false
      });
    }
    obstacleAt=now;
    obstacleScrollAt=sy;
    const out=[],range=document.createRange();
    const textContainers=/^(H1|H2|H3|P|LI|LABEL|SUMMARY|A|SMALL)$/;
    for(const el of document.querySelectorAll(protectedSelector)){
      if(el.closest("[hidden], [inert]")||!el.getClientRects().length)continue;
      // The panel itself is a landing surface, not an obstruction. Its child
      // headings, paragraphs and controls remain in the obstacle map.
      if(el.matches(anchorsSelector) && isPhysicalSurface(el))continue;
      let rects=el.getClientRects();
      if(textContainers.test(el.tagName)){
        try{
          range.selectNodeContents(el);
          const lines=range.getClientRects();
          if(lines.length)rects=lines;
        }catch{/* Fall back to the element rectangle. */}
      }
      const fixed=!!el.closest("header") ||
        window.getComputedStyle?.(el)?.position==="fixed";
      for(const r of rects){
        if(r.width<3||r.height<3||r.bottom<headerEdge()||
           r.top>innerHeight||r.right<0||r.left>innerWidth)continue;
        out.push({...blockedRect(r),fixed});
      }
    }
    range.detach?.();
    obstacleCache=out;
    return out;
  }
  function overlaps(a, b) {
    return a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t;
  }
  function spaceFree(point, obstacles) {
    if (!point) return false;
    const {w, h} = bounds();
    if (point.x < 7 || point.y < headerEdge() ||
        point.x + w > innerWidth - 7 || point.y + h > innerHeight - 10) return false;
    // Exclude the entire opaque robot, not merely its feet, from text and controls.
    const box = {l:point.x+4, t:point.y+3, r:point.x+w-4, b:point.y+h-6};
    return !obstacles.some(rect => overlaps(box, rect));
  }
  function isPhysicalSurface(el) {
    if(!visible(el) || el.closest("dialog,[aria-modal='true']"))return false;
    const r=el.getBoundingClientRect(),{w}=bounds();
    if(r.width<Math.max(48,w*1.35) || r.height<19)return false;
    const cs=window.getComputedStyle?.(el);
    if(!cs)return false;
    const bg=(cs.backgroundColor||"").replace(/\s/g,"").toLowerCase();
    const solid=!!bg && bg!=="transparent" && bg!=="rgba(0,0,0,0)" &&
      bg!=="#0000" && bg!=="#00000000";
    const gradient=!!cs.backgroundImage && cs.backgroundImage!=="none";
    const bc=(cs.borderTopColor||"").replace(/\s/g,"").toLowerCase();
    const border=cs.borderTopStyle!=="none" && cs.borderTopStyle!=="hidden" &&
      parseFloat(cs.borderTopWidth||"0")>=0.5 && bc!=="transparent" &&
      bc!=="rgba(0,0,0,0)";
    const shadow=!!cs.boxShadow && cs.boxShadow!=="none";
    return solid||gradient||border||shadow;
  }
  function pointsOnSurface(el) {
    if(!isPhysicalSurface(el))return [];
    const r=el.getBoundingClientRect(),{w}=bounds();
    // Soles occupy y≈90/96 of the SVG, rather than the wrapper's bottom.
    const top=r.top-w*1.205;
    const left=Math.max(r.left+7,8);
    const right=Math.min(r.right-w-7,innerWidth-w-8);
    if(right<left)return [];
    const xs=[r.left+Math.min(18,r.width*.2)-w*.5,
      r.left+r.width*.5-w*.5,
      r.right-Math.min(18,r.width*.2)-w*.5];
    return xs.map((xx,slot)=>({
      x:clamp(xx,left,right),y:top,side:"ledge",
      slot,kind:"perched",element:el
    }));
  }
  function chooseAnchor(preferred=null,{nearby=false,exclude=null}={}) {
    if(modalOpen())return null;
    const obstacles=collectObstacles(),candidates=[];
    const allowed=anchors.filter(el=>el!==exclude && isPhysicalSurface(el));
    if(preferred && preferred!==exclude && isPhysicalSurface(preferred) &&
       !allowed.includes(preferred))allowed.unshift(preferred);
    const reference=clamp(innerHeight*.56,headerEdge()+115,innerHeight-100);
    for(const el of allowed) {
      const r=el.getBoundingClientRect();
      if(nearby&&current?.element &&
         Math.abs(r.top-current.element.getBoundingClientRect().top)>innerHeight*.45)continue;
      const preferredMatch=el===preferred || !!preferred?.contains?.(el);
      for(const point of pointsOnSurface(el)){
        if(!spaceFree(point,obstacles))continue;
        let score=Math.abs(point.y-reference)*.55 +
          Math.hypot(point.x-x,point.y-y)*.09;
        if(preferredMatch)score-=260;
        if(current?.element===el && current.slot===point.slot)score-=95;
        if(r.top<headerEdge()+65)score+=75;
        if(point.y>innerHeight-bounds().h-65)score+=55;
        candidates.push({...point,score});
      }
    }
    candidates.sort((a,b)=>a.score-b.score);
    return candidates[0]||null;
  }
  function setPosition(px,py) {
    x=px;y=py;
    robot.style.transform="translate3d("+px.toFixed(1)+"px,"+py.toFixed(1)+"px,0)";
  }
  function show(yes) {
    robot.classList.toggle("is-hidden",!yes);
    if(!yes)hideBubble();
    button.tabIndex=yes?0:-1;
    button.setAttribute("aria-hidden",String(!yes));
  }
  function pose(point) {
    robot.classList.toggle("is-perched", point?.kind==="perched");
    robot.classList.toggle("is-clinging", point?.kind==="clinging");
    robot.classList.toggle("is-docked", point?.kind==="docked");
    robot.classList.toggle("is-facing-left", point?.side==="left");
    robot.dataset.anchorSide=point?.side||"none";
  }
  function resetFlight() {
    flightToken++;
    if(flight)cancelAnimationFrame(flight);
    flight=0;air=null;
    robot.classList.remove("is-flying","is-patrolling","is-takeoff",
      "is-cruising","is-descending","is-flight-fast","is-flight-braking",
      "is-landing","is-bouncing");
    robot.style.setProperty("--jr-speed","0");
    robot.style.setProperty("--jr-yaw","0deg");
    robot.style.setProperty("--jr-roll","0deg");
    robot.style.setProperty("--jr-pitch","-7deg");
    robot.dataset.flightDirection="idle";
    robot.dataset.flightPhase="rest";
  }
  const smooth=t=>{
    const a=clamp(t,0,1);return a*a*(3-2*a);
  };
  function setFlightStage(stage) {
    for(const name of ["takeoff","cruising","descending"])
      robot.classList.toggle("is-"+name,stage===name);
    robot.dataset.flightPhase=stage;
  }
  function setFlightAttitude(vx,vy,phase) {
    const speed=Math.hypot(vx,vy);
    const yaw=clamp(vx/21,-19,19);
    const roll=clamp(vx/30,-13,13);
    const pitch=phase==="takeoff"?-13:phase==="descending"?10:
      clamp(-vy/20,-11,11);
    robot.style.setProperty("--jr-yaw",yaw.toFixed(1)+"deg");
    robot.style.setProperty("--jr-roll",roll.toFixed(1)+"deg");
    robot.style.setProperty("--jr-pitch",pitch.toFixed(1)+"deg");
    robot.style.setProperty("--jr-speed",(clamp(speed/390,0,1)).toFixed(3));
    robot.style.setProperty("--jr-jet-period",
      (speed>265?".13":speed>130?".21":".37")+"s");
    robot.classList.toggle("is-flight-fast",speed>240);
    robot.classList.toggle("is-flight-braking",speed<70 && phase!=="takeoff");
    robot.dataset.flightDirection=Math.abs(vx)>Math.abs(vy)*1.2?
      (vx>0?"right":"left"):(vy>0?"down":"up");
  }
  function segmentFree(from,to,obstacles=collectObstacles()) {
    const d=Math.hypot(to.x-from.x,to.y-from.y);
    if(d<.5)return true;
    const n=Math.ceil(d/13);
    for(let i=1;i<=n;i++){
      const t=i/n;
      if(!spaceFree({x:from.x+(to.x-from.x)*t,
        y:from.y+(to.y-from.y)*t},obstacles))return false;
    }
    return true;
  }
  // Grid route search happens only when the direct route is blocked.
  // Each grid cell is a safe full-robot footprint, not just an empty point.
  function planRoute(from,to,obstacles=collectObstacles()) {
    if(segmentFree(from,to,obstacles))return [to];
    const {w,h}=bounds(),left=8,top=headerEdge()+5;
    const maxX=innerWidth-w-8,maxY=innerHeight-h-10;
    if(maxX<left||maxY<top)return null;
    const gap=clamp(Math.min(innerWidth,innerHeight)/13,38,64);
    const xs=[],ys=[];
    for(let v=left;v<maxX;v+=gap)xs.push(v);
    xs.push(maxX);
    for(let v=top;v<maxY;v+=gap)ys.push(v);
    ys.push(maxY);
    const columns=xs.length,rows=ys.length;
    const cells=Array.from({length:columns*rows},(_,i)=>{
      const ix=i%columns,iy=Math.floor(i/columns);
      const p={x:xs[ix],y:ys[iy]};
      return {...p,free:spaceFree(p,obstacles),i,ix,iy};
    });
    const startSeeds=[],finishSeeds=new Set();
    const radius=gap*3.25;
    for(const node of cells){
      if(!node.free)continue;
      if(Math.hypot(node.x-from.x,node.y-from.y)<radius &&
         segmentFree(from,node,obstacles))startSeeds.push(node.i);
      if(Math.hypot(node.x-to.x,node.y-to.y)<radius &&
         segmentFree(node,to,obstacles))finishSeeds.add(node.i);
    }
    if(!startSeeds.length||!finishSeeds.size)return null;
    const dist=new Float64Array(cells.length).fill(Infinity);
    const parent=new Int32Array(cells.length).fill(-1);
    const visited=new Uint8Array(cells.length);
    const open=[];
    for(const id of startSeeds) {
      dist[id]=Math.hypot(cells[id].x-from.x,cells[id].y-from.y);
      open.push(id);
    }
    let reached=-1;
    const dirs=[[0,1],[0,-1],[1,0],[-1,0],[1,1],[1,-1],[-1,1],[-1,-1]];
    let attempts=0;
    while(open.length&&attempts++<cells.length){
      let best=0,score=Infinity;
      for(let i=0;i<open.length;i++){
        const n=cells[open[i]];
        const f=dist[n.i]+Math.hypot(n.x-to.x,n.y-to.y);
        if(f<score){score=f;best=i;}
      }
      const id=open.splice(best,1)[0];
      if(visited[id])continue;
      visited[id]=1;
      if(finishSeeds.has(id)){reached=id;break;}
      const node=cells[id];
      for(const [dx,dy] of dirs){
        const ix=node.ix+dx,iy=node.iy+dy;
        if(ix<0||iy<0||ix>=columns||iy>=rows)continue;
        const ni=iy*columns+ix,next=cells[ni];
        if(!next.free||visited[ni])continue;
        if(!segmentFree(node,next,obstacles))continue;
        const nd=dist[id]+Math.hypot(next.x-node.x,next.y-node.y);
        if(nd>=dist[ni])continue;
        dist[ni]=nd;parent[ni]=id;
        open.push(ni);
      }
    }
    if(reached<0)return null;
    const raw=[];
    for(let id=reached;id>=0;id=parent[id])raw.push(cells[id]);
    raw.reverse();raw.push(to);
    // String-pull across visible unobstructed corridors for smooth turns.
    const waypoints=[];
    let base=from,i=0;
    while(i<raw.length){
      let last=i;
      for(let j=i+1;j<raw.length;j++){
        if(segmentFree(base,raw[j],obstacles))last=j;
        else break;
      }
      const selected=raw[last];
      waypoints.push({x:selected.x,y:selected.y});
      base=selected;i=last+1;
    }
    return waypoints;
  }
  function livePoint(point) {
    if(!point?.element||!isPhysicalSurface(point.element))return null;
    return pointsOnSurface(point.element).find(p=>p.slot===point.slot)||null;
  }
  // The same continuous motion engine drives landing and free patrol.
  function touchDown(landed,now){
    resetFlight();current=landed;
    setPosition(landed.x,landed.y);pose(landed);show(true);
    robot.dataset.flightPhase="rest";
    robot.dataset.flightDirection="idle";
    robot.style.setProperty("--jr-speed","0");
    robot.classList.add("is-landing");
    setTimeout(()=>robot.classList.remove("is-landing"),420);
    lastFlight=now;
    onLanded(landed);
  }
  function flightTick(now,token){
    if(token!==flightToken||!air||dragging()||document.hidden)return;
    if(modalOpen()){resetFlight();show(false);return;}
    const state=air;
    const dt=clamp((now-state.last)/1000,.008,.045);
    state.last=now;
    const obstacles=collectObstacles();
    // Watchdog: a jump scroll can leave the robot over text or without a route.
    // Instead of hanging in place forever it hops straight to a safe spot.
    state.movedAt??=now;
    if(now-state.movedAt>1100 && (state.mode==="landing"||!spaceFree({x,y},obstacles))){
      const aimed=state.mode==="landing"?livePoint(state.target):null;
      const spot=(aimed&&spaceFree(aimed,obstacles)?aimed:null)||chooseAnchor(null);
      if(spot){touchDown(spot,now);emit("✦",3);return;}
      const free=freeFlightPosition(obstacles,true);
      state.movedAt=now;
      if(free){setPosition(free.x,free.y);state.vx=0;state.vy=0;state.path=[];}
    }
    let destination=null;
    if(state.mode==="landing"){
      const live=livePoint(state.target);
      if(live && spaceFree(live,obstacles)){
        state.target=live;current=live;
      }else{
        const alternative=chooseAnchor(null,{exclude:state.target?.element});
        if(alternative){state.target=alternative;current=alternative;}
        else {state.mode="patrol";state.stage="cruising";current=null;
          robot.classList.add("is-patrolling");}
      }
    }
    if(state.mode==="landing"){
      const target=state.target;
      if(state.stage==="takeoff"){
        destination={x:state.takeoffX,y:state.takeoffY};
        if(Math.hypot(destination.x-x,destination.y-y)<3){
          state.stage="cruising";state.path=[];state.plannedAt=0;state.plannedGoal=null;
        }
      }
      if(state.stage==="cruising"){
        const approach={x:target.x,y:target.y-27};
        const good=spaceFree(approach,obstacles);
        destination=good?approach:target;
        if(Math.hypot(destination.x-x,destination.y-y)<8 &&
           Math.hypot(state.vx,state.vy)<70){
          state.stage="descending";state.path=[];
        }
      }
      if(state.stage==="descending")destination={x:target.x,y:target.y};
    }else{
      robot.classList.add("is-patrolling");
      state.stage="cruising";
      if(now-state.lastSupportCheck>820){
        state.lastSupportCheck=now;
        const found=chooseAnchor(requested&&visible(requested)?requested:null);
        if(found){
          // anchorTo() retargets this same flight, so the frame loop must go on.
          anchorTo(found,true);
          flight=requestAnimationFrame(t=>flightTick(t,token));
          return;
        }
      }
      if(!state.patrolGoal || Math.hypot(x-state.patrolGoal.x,
          y-state.patrolGoal.y)<8 || !spaceFree(state.patrolGoal,obstacles)){
        if(now>state.nextPatrol){
          patrolSequence++;
          state.patrolGoal=freeFlightPosition(obstacles,true);
          state.nextPatrol=now+2400;
          state.path=[];
        }
      }
      destination=state.patrolGoal || {x,y};
    }
    if(state.mode==="landing"&&state.stage==="descending" &&
       Math.hypot(destination.x-x,destination.y-y)<2.3 &&
       Math.hypot(state.vx,state.vy)<38){
      touchDown(livePoint(state.target)||state.target,now);
      return;
    }
    const direct=segmentFree({x,y},destination,obstacles);
    if(direct){
      state.path=[];
    }else if((!state.path.length || !spaceFree(state.path[0],obstacles) ||
      (state.plannedGoal&&Math.hypot(destination.x-state.plannedGoal.x,
      destination.y-state.plannedGoal.y)>75)) && now>=state.retryAt){
      const route=planRoute({x,y},destination,obstacles);
      state.path=route||[];
      state.plannedAt=now;
      state.plannedGoal={x:destination.x,y:destination.y};
      if(!route)state.retryAt=now+390;
    }
    if(!direct&&!state.path.length&&now<state.retryAt){
      // Wait for the next bounded path search instead of repeatedly pushing
      // into the same obstacle and postponing replanning on every frame.
      state.vx*=.76;state.vy*=.76;
      setFlightStage(state.stage);
      setFlightAttitude(state.vx,state.vy,state.stage);
      flight=requestAnimationFrame(t=>flightTick(t,token));
      return;
    }
    let course=destination;
    while(state.path.length && Math.hypot(x-state.path[0].x,
        y-state.path[0].y)<Math.max(9,Math.hypot(state.vx,state.vy)*dt*.9)){
      state.path.shift();
    }
    if(state.path.length)course=state.path[0];
    // Vector acceleration with braking-distance control; heading and engine
    // strength are derived from actual velocity (not progress through a timer).
    const dx=course.x-x,dy=course.y-y,d=Math.hypot(dx,dy);
    const acceleration=state.stage==="descending"?510:680;
    const brake=state.stage==="descending"?550:660;
    const topSpeed=innerWidth<820?240:415;
    const speedLimit=Math.min(topSpeed,Math.sqrt(2*brake*d));
    const wantedX=d>0.01?dx/d*speedLimit:0;
    const wantedY=d>0.01?dy/d*speedLimit:0;
    let ax=wantedX-state.vx,ay=wantedY-state.vy;
    const magnitude=Math.hypot(ax,ay);
    const maxChange=acceleration*dt;
    if(magnitude>maxChange){ax*=maxChange/magnitude;ay*=maxChange/magnitude;}
    let vx=state.vx+ax,vy=state.vy+ay;
    const next={x:x+vx*dt,y:y+vy*dt};
    if(segmentFree({x,y},next,obstacles)){
      state.vx=vx;state.vy=vy;
      if(Math.hypot(next.x-x,next.y-y)>.25)state.movedAt=now;
      setPosition(next.x,next.y);
    }else{
      // A newly moving text block invalidated the corridor. Stop thrusting
      // into it: keep the robot visible and revise the route.
      state.vx*=.65;state.vy*=.65;
      state.path=[];state.plannedAt=0;state.plannedGoal=null;
      state.retryAt=now+220;
      if(!spaceFree({x,y},obstacles)){
        // Existing position is temporarily covered by moving content.
        // Do not snap elsewhere; wait for a free corridor.
        state.vx=0;state.vy=0;
      }
    }
    setFlightStage(state.stage);
    setFlightAttitude(state.vx,state.vy,state.stage);
    flight=requestAnimationFrame(t=>flightTick(t,token));
  }
  function beginAir(mode,target=null){
    if(dragging())return;
    if(reduced()){
      resetFlight();
      if(target){current=target;setPosition(target.x,target.y);pose(target);show(true);}
      else {
        const safe=freeFlightPosition(collectObstacles());
        if(safe&&x<0)setPosition(safe.x,safe.y);
        if(safe)show(true);else show(false);
      }
      return;
    }
    if(x<0){
      // Initial mount only: position while the robot is not yet visible.
      const seed=target||freeFlightPosition(collectObstacles());
      if(!seed){show(false);return;}
      setPosition(seed.x,seed.y);
    }
    if(air){
      air.mode=mode;
      air.target=target;
      air.stage=mode==="landing"?"cruising":"cruising";
      air.path=[];air.plannedAt=0;air.plannedGoal=null;
      air.patrolGoal=null;
      robot.classList.toggle("is-patrolling",mode==="patrol");
      // Keep current velocity, location and the running RAF.
      show(true);return;
    }
    const support=current;
    const lift=Math.min(41,innerWidth<820?24:34);
    const upper={x,y:y-lift};
    const canLift=support && spaceFree(upper,collectObstacles()) &&
      segmentFree({x,y},upper);
    air={
      mode,target,stage:canLift?"takeoff":"cruising",
      takeoffX:x,takeoffY:upper.y,vx:0,vy:0,
      last:performance.now(),path:[],plannedAt:0,plannedGoal:null,retryAt:0,
      patrolGoal:null,nextPatrol:0,lastSupportCheck:0
    };
    robot.classList.remove("is-perched","is-clinging","is-docked",
      "is-landing","is-napping","is-balancing");
    robot.classList.add("is-flying");
    robot.classList.toggle("is-patrolling",mode==="patrol");
    setFlightStage(air.stage);show(true);
    const token=flightToken;
    flight=requestAnimationFrame(t=>flightTick(t,token));
  }
  function freeFlightPosition(obstacles=collectObstacles(),different=false) {
    const {w,h}=bounds();
    const xs=[9,innerWidth-w-9,innerWidth*.2,innerWidth*.8-w,
      innerWidth*.5-w*.5];
    const ys=[.25,.40,.57,.73].map(v=>clamp(innerHeight*v,
      headerEdge()+7,innerHeight-h-10));
    const options=[];
    for(const px of xs)for(const py of ys){
      const pt={x:clamp(px,8,innerWidth-w-8),y:py};
      if(!spaceFree(pt,obstacles))continue;
      const distance=Math.hypot(pt.x-x,pt.y-y);
      const favorX=patrolSequence%2===0;
      const directionalPenalty=different ?
        (favorX&&Math.abs(pt.x-x)<innerWidth*.2?180:0)+
        (!favorX&&Math.abs(pt.y-y)<innerHeight*.16?180:0):0;
      options.push({...pt,score:distance*.08+directionalPenalty+
        (different&&distance<65?300:0)});
    }
    options.sort((a,b)=>a.score-b.score);
    return options[0]||null;
  }
  function startFreeFlight(){
    if(dragging())return;
    if(air?.mode==="patrol")return;
    current=null;
    beginAir("patrol");
  }
  function anchorTo(point,animate=true){
    if(dragging())return;
    if(!point){startFreeFlight();return;}
    if(modalOpen()){resetFlight();show(false);return;}
    const same=current?.element===point.element&&current?.slot===point.slot;
    if(same&&!air){
      current=point;setPosition(point.x,point.y);pose(point);show(true);
      return;
    }
    if(air?.mode==="landing" && same) {
      air.target=point;
      return;
    }
    current=point;
    lastSelected=point.element;
    if(!robot.classList.contains("is-ready")||reduced()){
      resetFlight();setPosition(point.x,point.y);pose(point);show(true);
    }else beginAir("landing",point);
  }
  function refreshAnchors() {
    anchors=Array.from(new Set(document.querySelectorAll(anchorsSelector)));
  }
  function settle(preferred=null,animate=true){
    if(dragging())return;
    if(modalOpen()){resetFlight();show(false);return;}
    if(!anchors.length)refreshAnchors();
    const target=(preferred&&visible(preferred)?chooseAnchor(preferred):null)||
      chooseAnchor();
    if(!target){anchorTo(null);return;}
    if(flight && current?.element===target.element && !robot.classList.contains("is-patrolling"))return;
    anchorTo(target,animate);
  }
  function followSurface(now) {
    scrollFrame=0;
    if(dragging())return;
    if(modalOpen()){resetFlight();show(false);return;}
    if(!anchors.length)refreshAnchors();
    const moving=now-lastScroll<340;
    // The aircraft follows the *same world object* at every scroll frame.
    if(flight && robot.classList.contains("is-patrolling")){
      const ground=chooseAnchor(requested&&visible(requested)?requested:null);
      if(ground)anchorTo(ground,true);
      return;
    }
    if(flight)return; // its flight frame calculates the dynamic DOM target
    const attached=livePoint(current);
    const rects=collectObstacles();
    const grounded=attached&&spaceFree(attached,rects);
    const yMid=attached?attached.y+bounds().h*.5:-1000;
    const healthy=grounded&&yMid>headerEdge()+90&&yMid<innerHeight-90;
    // Only compare anchors periodically to avoid selecting a new object
    // each time a few pixels of scroll take place.
    if(now-lastAnchorCheck>115 || !grounded){
      lastAnchorCheck=now;
      const preferred=requested && visible(requested)?requested:null;
      const selected=chooseAnchor(preferred) ;
      if(selected && (!current ||
        selected.element!==current.element||selected.slot!==current.slot)){
        if(!healthy || selected.score+38<(current?.score??9999) ||
           (preferred&&selected.element===preferred)){
          anchorTo(selected,true);
          return;
        }
      }
      if(!grounded){
        anchorTo(selected||null,true);return;
      }
    }
    if(grounded){
      current={...attached,score:current.score};
      setPosition(attached.x,attached.y);
      pose(attached);
      show(true);
    }else if(!moving){
      settle(null,true);
    }
  }
  function scheduleScroll(){
    if(dragging())return;
    lastScroll=performance.now();
    const cy=window.scrollY||0;
    scrollVelocity=cy-lastScrollY;lastScrollY=cy;
    // Cached text boxes follow scrollY without forcing a layout read.
    clearTimeout(idleTimeout);
    if(!scrollFrame)scrollFrame=requestAnimationFrame(followSurface);
    clearTimeout(scrollTimeout);
    scrollTimeout=setTimeout(()=>{
      scrollTimeout=0;
      if(requested && visible(requested)){
        const target=requested;requested=null;
        settle(target,true);
      }else {
        requested=null;
        settle(null,true);
      }
      scheduleIdle();
    },290);
  }
  function navigateTo(target){
    if(!target||dragging())return;
    requested=target;
    lastInteraction=performance.now();
    // Browser owns smooth scrolling; follow a target as it enters view.
    // As each surface enters the viewport, the robot follows its actual edge.
    if(visible(target))settle(target,true);
  }
  function closestAnchor(target) {
    if (!(target instanceof Element) || target.closest("dialog,footer")) return null;
    if (isTyping(target)) return null;
    return target.closest(".tile,.tg-bots,.brief,.steps li,.project-card,.service,.price-card,.related-card,.upcoming-card,.release-card,.search-paths-grid a,.hero-persona,.hero-visual,.masterworks-item,.lab-tab,.roadmap-card,.direction-card,.studio-card,.section-label,h1,h2,h3,.article-section") ||
      (target.matches("a,button") && target.closest("main") ? target : null);
  }
  // Hover fixation: select a safe outer edge after a short dwell, never chase
  // each mousemove. Keyboard focus gets the same surface-aware treatment.
  document.addEventListener("pointerover",ev=>{
    if (ev.pointerType==="touch" || reduced() || modalOpen() || dragging() || flight || performance.now()-lastScroll<900) return;
    const el=closestAnchor(ev.target);
    if (!el || el===current?.element) return;
    clearTimeout(hoverTimeout);
    hoverTimeout=setTimeout(()=>{
      if(performance.now()-lastFlight<550 || modalOpen())return;
      const point=chooseAnchor(el);
      if(point?.element===el)anchorTo(point,true);
    },360);
  },{passive:true});
  document.addEventListener("pointerout",()=>clearTimeout(hoverTimeout),{passive:true});
  document.addEventListener("focusin",ev=>{
    if(isTyping(ev.target)){show(false);return;}
    const el=closestAnchor(ev.target);
    if(el&&!reduced()&&!modalOpen()&&!dragging()&&performance.now()-lastScroll>650){
      const point=chooseAnchor(el);
      if(point?.element===el)anchorTo(point,true);
    }
  });
  document.addEventListener("focusout",()=>setTimeout(()=>{if(!dragging())settle(null,false)},200));
  document.addEventListener("click",ev=>{
    obstacleAt=-10000; // cards, filters and accordions may change layout
    if(!(ev.target instanceof Element))return;
    const link=ev.target.closest('a[href^="#"]');
    if(link&&!link.closest(".skip-link")){
      let id;
      try {id=decodeURIComponent((link.getAttribute("href")||"").slice(1));}catch{return;}
      if(id)navigateTo(id==="top"? document.querySelector(".hero")||main : document.getElementById(id));
    }
  });
  window.addEventListener("scroll",scheduleScroll,{passive:true});
  window.addEventListener("scrollend",()=>{
    if(dragging())return;
    clearTimeout(scrollTimeout);scrollTimeout=0;
    if(requested&&visible(requested)){
      const el=requested;requested=null;settle(el,true);
    }else {requested=null;settle(null,true);}
  },{passive:true});
  window.addEventListener("hashchange",scheduleScroll);
  window.addEventListener("resize",()=>{
    if(dragging())return;
    resetFlight();refreshAnchors();obstacleAt=-10000;
    settle(current?.element,true);
  },{passive:true});
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden){resetFlight();clearTimeout(idleTimeout);}
    else {settle(null,false);scheduleIdle();}
  });
  document.addEventListener("selectionchange",()=>{
    // Selection remains readable, and the mascot cannot steal drag events.
    if(window.getSelection?.()?.toString().trim())show(false);
    else if(!modalOpen())scheduleScroll();
  });

  // ── Character: speech, moods, particles ────────────────────────────────
  const TG="https://t.me/JakhonUZ";
  const finePointer=window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  const memory={
    get(key){try{return localStorage.getItem("jakhon-robot-"+key);}catch{return null;}},
    set(key,value){try{localStorage.setItem("jakhon-robot-"+key,value);}catch{/* private mode */}}
  };
  function language() {
    const value=(document.documentElement.lang||"ru").toLowerCase();
    return value.startsWith("uz")?"uz":value.startsWith("en")?"en":"ru";
  }
  // key: [Russian, English, Uzbek]; "|" separates variants, {0} {1} are values.
  const TEXT={
    label:["Робот Джо: открыть меню","Jo the robot: open menu","Jo robot: menyuni ochish"],
    first:["Привет! Я Джо, робот этого сайта. Нажмите на меня.","Hi! I’m Jo, this site’s robot. Tap me.","Salom! Men Jo, shu saytning robotiman. Meni bosing."],
    back:["С возвращением!|Рад видеть вас снова!","Welcome back!|Good to see you again!","Xush kelibsiz!|Sizni yana ko‘rganimdan xursandman!"],
    morning:["Доброе утро!","Good morning!","Xayrli tong!"],
    day:["Добрый день!","Good afternoon!","Xayrli kun!"],
    evening:["Добрый вечер!","Good evening!","Xayrli kech!"],
    night:["Поздно уже, а вы тут. Уважаю.","It’s late and you’re here. Respect.","Kech bo‘ldi, siz esa shu yerdasiz. Hurmat."],
    menu:["Чем помочь?|Куда летим?|Я слушаю.","How can I help?|Where to?|I’m listening.","Qanday yordam beray?|Qayerga uchamiz?|Eshitaman."],
    mTour:["Экскурсия по сайту","Site tour","Sayt bo‘ylab sayohat"],
    mProjects:["Проекты","Projects","Loyihalar"],
    mWrite:["Написать Жахонгиру","Message Jahongir","Jahongirga yozish"],
    mSearch:["Поиск","Search","Qidiruv"],
    mTrick:["Покажи трюк","Do a trick","Hunar ko‘rsat"],
    mQuiet:["Помолчи","Be quiet","Jim tur"],
    mTalk:["Можешь говорить","You can talk","Gapiraver"],
    quietOn:["Молчу. Нажмите на меня, если понадоблюсь.","Going quiet. Tap me if you need me.","Jim turaman. Kerak bo‘lsam, bosing."],
    quietOff:["Ура, снова можно болтать!","Yay, I can chat again!","Ura, yana gaplashsam bo‘ladi!"],
    trick:["Смотрите!|Оп!|Та-дам!","Watch this!|Hop!|Ta-da!","Qarang!|Hop!|Ta-dam!"],
    tourNext:["Дальше","Next","Keyingi"],
    tourStop:["Хватит","Stop","Yetarli"],
    tourProjects:["Здесь проекты. Нажмите «Развернуть», и откроются видео и шаги.","Projects live here. Press “Expand” to see videos and steps.","Bu yerda loyihalar. «Ochish»ni bosing, video va bosqichlar chiqadi."],
    tourTelegram:["Каналы и боты. Три бота уже работают, их можно открыть.","Channels and bots. Three bots are live and you can open them.","Kanallar va botlar. Uchta bot ishlayapti, ochib ko‘rsa bo‘ladi."],
    tourServices:["Что Жахонгир делает на заказ: программы, приложения, боты, сайты.","What Jahongir builds for clients: software, apps, bots, websites.","Jahongir buyurtmaga nima qiladi: dasturlar, ilovalar, botlar, saytlar."],
    tourMotion:["AI-видео. Выберите качество и длину, цена посчитается сама.","AI video. Pick quality and length, the price works itself out.","AI video. Sifat va uzunlikni tanlang, narx o‘zi hisoblanadi."],
    tourPricing:["Цены на разработку. Это ориентир, точная цена после обсуждения.","Development prices. A guide; the exact price comes after a talk.","Ishlab chiqish narxlari. Bu taxminiy, aniq narx suhbatdan keyin."],
    tourAbout:["А это Жахонгир. Он меня и придумал.","And this is Jahongir. He’s the one who made me.","Bu esa Jahongir. Meni u o‘ylab topgan."],
    tourContacts:["Тут можно собрать заявку за минуту и отправить в Telegram.","Here you can put a request together in a minute and send it on Telegram.","Bu yerda bir daqiqada so‘rov tuzib, Telegram’ga yuborish mumkin."],
    tourEnd:["Вот и весь сайт. Напишем Жахонгиру?","That’s the whole site. Shall we message Jahongir?","Sayt shu. Jahongirga yozamizmi?"],
    idle:["Меня можно перетащить. Зажмите и тяните.|Нажмите на меня дважды. Не пожалеете.|Я сижу только там, где не мешаю читать.|Цвет моих глаз зависит от того, где я сижу.|Если я мешаю, скажите «Помолчи» в моём меню.",
      "You can drag me. Press and pull.|Tap me twice. You won’t regret it.|I only sit where I don’t block the text.|My eye colour depends on where I’m sitting.|If I’m in the way, pick “Be quiet” in my menu.",
      "Meni sudrab ko‘chirsa bo‘ladi. Bosib turib torting.|Meni ikki marta bosing. Afsuslanmaysiz.|Men faqat o‘qishga xalaqit bermaydigan joyda o‘tiraman.|Ko‘zlarim rangi qayerda o‘tirganimga bog‘liq.|Xalaqit bersam, menyumdan «Jim tur»ni tanlang."],
    idleDesk:["Ctrl+K открывает поиск по сайту.|Погладьте меня курсором. Мне нравится.","Ctrl+K opens site search.|Stroke me with the cursor. I like it.","Ctrl+K sayt bo‘yicha qidiruvni ochadi.|Meni kursor bilan silang. Menga yoqadi."],
    grab:["Ой! Лечу!|Куда мы?|Держите крепче!","Whoa! I’m flying!|Where are we going?|Hold me tight!","Voy! Uchyapman!|Qayerga ketyapmiz?|Mahkam ushlang!"],
    shake:["Не трясите, укачивает!","Don’t shake me, I get dizzy!","Silkitmang, boshim aylanadi!"],
    drop:["Спасибо, тут уютно.|Хорошее место.|Мягкая посадка.","Thanks, it’s cosy here.|Nice spot.|Soft landing.","Rahmat, bu yer shinam.|Yaxshi joy.|Yumshoq qo‘nish."],
    dropDizzy:["Ух… Всё кружится.","Phew… everything is spinning.","Uf… hammasi aylanyapti."],
    pet:["Мрр. Приятно!|Ещё!","Purr. That’s nice!|More!","Mrr. Yoqimli!|Yana!"],
    tickle:["Ха-ха, щекотно!|Хватит, я же робот!","Ha-ha, that tickles!|Stop, I’m a robot!","Ha-ha, qitiq!|Bas, men robotman-ku!"],
    flip:["Сальто!|Оп-ля!","Backflip!|Hop-la!","Salto!|Hop-la!"],
    dance:["Танцуем!|Это мой любимый трек.","Let’s dance!|That’s my favourite track.","Raqsga tushamiz!|Bu mening sevimli kuyim."],
    wake:["А? Я не спал!|Проснулся. Что я пропустил?","Huh? I wasn’t sleeping!|I’m up. What did I miss?","A? Uxlamagan edim!|Uyg‘ondim. Nimani o‘tkazib yubordim?"],
    scrollFast:["Ух, как быстро!|Потише, я не успеваю!","Whoa, that’s fast!|Slow down, I can’t keep up!","Voy, juda tez!|Sekinroq, ulgurmayapman!"],
    bottom:["Вот и конец страницы.|Ниже ничего нет, я проверил.","That’s the end of the page.|Nothing below, I checked.","Sahifa oxiri shu.|Pastda hech narsa yo‘q, tekshirdim."],
    top:["Снова наверху.|С высоты лучше видно.","Back at the top.|Better view from up here.","Yana tepadamiz.|Tepadan yaxshiroq ko‘rinadi."],
    lang:["Теперь говорю по-русски.","I speak English now.","Endi o‘zbekcha gapiraman."],
    copied:["Скопировано!","Copied!","Nusxalandi!"],
    offline:["Интернет пропал. Я пока тут.","The internet is gone. I’m still here.","Internet uzildi. Men hali shu yerdaman."],
    online:["Интернет вернулся!","The internet is back!","Internet qaytdi!"],
    resize:["Ого, экран изменился.|Перестраиваюсь.","Whoa, the screen changed.|Rearranging.","Voy, ekran o‘zgardi.|Moslashyapman."],
    leave:["Уже уходите?","Leaving already?","Ketyapsizmi?"],
    comeback:["Вы вернулись! Я ждал.","You’re back! I waited.","Qaytdingiz! Kutib turgandim."],
    faq:["Хороший вопрос.|Этот вопрос задают часто.","Good question.|People ask that a lot.","Yaxshi savol.|Buni ko‘p so‘rashadi."],
    dialogClose:["Ну как, интересно?|Если что, напишите Жахонгиру.","So, interesting?|If anything, message Jahongir.","Xo‘sh, qiziqmi?|Savol bo‘lsa, Jahongirga yozing."],
    tab:["Экран «{0}». Настоящий, не рисунок.","The “{0}” screen. Real, not a drawing.","«{0}» ekrani. Haqiqiy, rasm emas."],
    plan_ultra:["Ultra: максимум деталей.","Ultra: maximum detail.","Ultra: maksimal detallar."],
    plan_high:["High: хороший баланс для рекламы.","High: a good balance for ads.","High: reklama uchun yaxshi muvozanat."],
    plan_medium:["Medium: разумно по цене.","Medium: sensible on price.","Medium: narxi maqbul."],
    plan_low:["Low: быстро и недорого.","Low: quick and cheap.","Low: tez va arzon."],
    calcTotal:["{0} за {1} сек. Считаю быстро.","{0} for {1} sec. I count fast.","{1} soniya uchun {0}. Tez hisoblayman."],
    calcExtra:["Учёл.|Добавил в расчёт.","Noted.|Added to the estimate.","Hisobga oldim.|Hisobga qo‘shdim."],
    loopOk:["{0}. Сигнал в норме.|Датчик доволен.","{0}. Signal is fine.|The sensor is happy.","{0}. Signal joyida.|Datchik mamnun."],
    loopOutside:["Ток вышел из рабочей зоны!","The current left the working range!","Tok ish oralig‘idan chiqdi!"],
    loopFault:["Авария! Проверьте датчик!|Обрыв! Мне страшно.","Fault! Check the sensor!|Broken wire! I’m scared.","Avariya! Datchikni tekshiring!|Sim uzildi! Qo‘rqyapman."],
    briefKind:["{0}? Жахонгир такое умеет.","{0}? Jahongir can do that.","{0}? Jahongir buni uddalaydi."],
    briefWhen:["Записал срок.","Deadline noted.","Muddatni yozib oldim."],
    briefSend:["Отправляйте! Жахонгир ответит.","Send it! Jahongir will reply.","Yuboring! Jahongir javob beradi."],
    tgOpen:["Открываю Telegram.","Opening Telegram.","Telegram ochilyapti."],
    extOpen:["Откроется в новой вкладке.","It opens in a new tab.","Yangi oynada ochiladi."],
    call:["Звоним Жахонгиру!","Calling Jahongir!","Jahongirga qo‘ng‘iroq!"],
    episode:["Эту серию Жахонгир сделал сам.","Jahongir made this episode himself.","Bu qismni Jahongir o‘zi yaratgan."],
    hoverCta:["Смелее, нажимайте.","Go on, press it.","Dadil bo‘ling, bosing."],
    hoverSearch:["Поиск находит разделы и проекты.","Search finds sections and projects.","Qidiruv bo‘lim va loyihalarni topadi."],
    hoverLang:["Я знаю три языка.","I know three languages.","Men uch tilni bilaman."],
    p_localai:["LOCALAI отвечает без интернета.","LOCALAI answers without the internet.","LOCALAI internetsiz javob beradi."],
    p_j1calc:["Подвигайте ток, тут живой расчёт.","Move the current, this calculation is live.","Tokni suring, bu yerda jonli hisob."],
    p_kipshop:["У KIPSHOP открыто демо.","KIPSHOP has an open demo.","KIPSHOP demosi ochiq."],
    p_secretly:["Secretly уже запущен. Там даже шахматы есть.","Secretly is live. It even has chess.","Secretly ishga tushgan. U yerda hatto shaxmat bor."],
    p_iestest:["IES test проверяет знание правил.","IES test checks how well you know the rules.","IES test qoidalarni bilishni tekshiradi."],
    p_iesteam:["IES team: мультсериал о безопасности.","IES team: a cartoon about safety.","IES team: xavfsizlik haqida multserial."],
    p_mejdunami:["MejduNami ещё в работе.","MejduNami is still in progress.","MejduNami hali ishlanmoqda."],
    p_doctor:["Доктор Пшик уже ждёт пациентов!","Doctor Pshik is waiting for patients!","Doktor Pshik bemorlarni kutyapti!"],
    p_auto:["J1 Startup: здесь будут продавать и покупать машины.","J1 Startup: a place to sell and buy cars.","J1 Startup: bu yerda mashina sotiladi va olinadi."],
    p_alarm:["Этот будильник расскажет о погоде и что надеть.","This alarm will tell you the weather and what to wear.","Bu budilnik ob-havoni va nima kiyishni aytadi."],
    p_zavod:["В «Заводи» строят конвейеры. Включите видео!","In Zavod you build conveyors. Play the video!","Zavodda konveyer quriladi. Videoni yoqing!"],
    p_smena:["«J1 Смена»: город, вызовы и штурмы.","J1 Smena: a city, calls and raids.","J1 Smena: shahar, chaqiruvlar va hujumlar."],
    p_gorst:["Соединяйте маленькие планеты в большие.","Join small planets into big ones.","Kichik sayyoralarni kattasiga birlashtiring."],
    p_vecherka:["«Вечёрка» собирает друзей за одной игрой.","Vechyorka brings friends together in one game.","Vechyorka do‘stlarni bitta o‘yinga yig‘adi."],
    p_nihol:["Nihol хранит записи только на устройстве.","Nihol keeps your notes on the device only.","Nihol yozuvlarni faqat qurilmada saqlaydi."],
    p_siemens:["SiemensDoc читает проекты контроллеров.","SiemensDoc reads controller projects.","SiemensDoc kontroller loyihalarini o‘qiydi."],
    sTile:["Нажмите на плитку, покажу проект.","Tap the tile and I’ll show the project.","Plitkani bosing, loyihani ko‘rsataman."],
    sBots:["Тут боты и каналы. Их можно открыть.","Bots and channels are here. You can open them.","Bu yerda botlar va kanallar. Ochsa bo‘ladi."],
    sPrice:["Цена зависит от задачи.","The price depends on the task.","Narx vazifaga bog‘liq."],
    sSteps:["Так идёт работа: шаг за шагом.","That’s how the work goes: step by step.","Ish shunday boradi: qadam-baqadam."],
    sFaq:["Тут ответы на частые вопросы.","Answers to common questions are here.","Bu yerda ko‘p beriladigan savollarga javoblar."],
    sCalc:["Тут считается цена видео.","The video price is calculated here.","Bu yerda video narxi hisoblanadi."],
    sBrief:["Соберите заявку, я подожду.","Put a request together, I’ll wait.","So‘rov tuzing, kutib turaman."],
    sService:["Это Жахонгир делает на заказ.","Jahongir builds this for clients.","Buni Jahongir buyurtmaga qiladi."],
    party:["Секретный код! Вечеринка!","Secret code! Party time!","Maxfiy kod! Bazm!"]
  };
  const pick=list=>list[Math.floor(Math.random()*list.length)];
  const lastVariant={};
  function phrase(key,...values) {
    const row=TEXT[key];
    if(!row)return "";
    const variants=row[{ru:0,en:1,uz:2}[language()]].split("|");
    let index=Math.floor(Math.random()*variants.length);
    if(variants.length>1&&index===lastVariant[key])index=(index+1)%variants.length;
    lastVariant[key]=index;
    return variants[index].replace(/\{(\d)\}/g,(_,n)=>values[n]??"");
  }
  function applyLabels() {
    button.setAttribute("aria-label",phrase("label"));
    button.title=phrase("label");
  }

  let quiet=memory.get("quiet")==="1";
  let lastSay=-100000,bubbleSticky=false,bubbleWatch=0,moodTimeout=0;
  function setMood(mood,duration=2400) {
    clearTimeout(moodTimeout);
    robot.dataset.mood=mood;
    if(duration)moodTimeout=setTimeout(()=>{robot.dataset.mood=napping?"sleepy":"normal";},duration);
  }
  const REACTIONS={"is-inspecting":1700,"is-waving":1100,"is-bouncing":900,"is-balancing":1300,
    "is-flipping":950,"is-spinning":900,"is-dancing":2600,"is-nodding":800,"is-shaking":800,
    "is-shivering":1000,"is-stretching":1500,"is-cheering":1300,"is-pointing":1800,"is-sensing":700};
  function react(name,duration=REACTIONS[name]||900) {
    if(reduced()||dragging()||(flight&&name!=="is-sensing"))return;
    clearTimeout(actionTimeout);
    robot.classList.remove(...Object.keys(REACTIONS));
    void robot.offsetWidth;
    robot.classList.add(name);
    actionTimeout=setTimeout(()=>robot.classList.remove(name),duration);
  }
  function safeBounce() {
    const {w,h}=bounds();
    const box={l:x-7,t:y-32,r:x+w+7,b:y+h-6};
    return y-32>headerEdge() && !collectObstacles(true).some(rect=>overlaps(box,rect));
  }
  function emit(symbol,count=3,kind="") {
    if(reduced()||robot.classList.contains("is-hidden"))return;
    for(let i=0;i<count;i++){
      const dot=document.createElement("span");
      dot.className="jr-fx "+kind;
      dot.setAttribute("aria-hidden","true");
      dot.textContent=symbol;
      dot.style.setProperty("--dx",Math.round(Math.random()*44-22)+"px");
      dot.style.animationDelay=i*150+"ms";
      dot.addEventListener("animationend",()=>dot.remove());
      robot.append(dot);
    }
  }
  // The bubble may cover content for a moment, but it never leaves the viewport.
  function placeBubble() {
    const {w,h}=bounds(),bw=bubble.offsetWidth,bh=bubble.offsetHeight;
    const pad=8,top=headerEdge();
    const sides=x+w/2<innerWidth/2?["right","left","up","down"]:["left","right","up","down"];
    let spot=null;
    for(const side of sides){
      let left=side==="right"?x+w+8:side==="left"?x-bw-8:x+(w-bw)/2;
      let topEdge=side==="up"?y-bh-8:side==="down"?y+h+2:y-6;
      if(side==="up"||side==="down")left=clamp(left,pad,Math.max(pad,innerWidth-bw-pad));
      else topEdge=clamp(topEdge,top,Math.max(top,innerHeight-bh-pad));
      if(left>=pad&&left+bw<=innerWidth-pad&&topEdge>=top&&topEdge+bh<=innerHeight-pad){
        spot={left,topEdge};break;
      }
    }
    if(!spot)spot={left:clamp(x+(w-bw)/2,pad,Math.max(pad,innerWidth-bw-pad)),
      topEdge:clamp(y-bh-8,top,Math.max(top,innerHeight-bh-pad))};
    bubble.style.left=(spot.left-x).toFixed(1)+"px";
    bubble.style.top=(spot.topEdge-y).toFixed(1)+"px";
  }
  function hideBubble() {
    clearTimeout(bubbleTimeout);clearInterval(bubbleWatch);
    bubbleSticky=false;
    bubble.classList.remove("is-visible","has-actions");
    bubble.setAttribute("aria-hidden","true");
    robot.classList.remove("is-talking");
    button.setAttribute("aria-expanded","false");
  }
  // force: an answer to a direct action on the robot. Everything else is ambient
  // chatter: rate-limited, silent in quiet mode and never over an open menu.
  function speak(text,{force=false,mood,anim,hold,actions}={}) {
    if(!text||robot.classList.contains("is-hidden"))return false;
    const now=performance.now();
    if(!force&&(quiet||bubbleSticky||dragging()||now-lastSay<6500))return false;
    lastSay=now;
    hideBubble();
    const line=document.createElement("p");
    line.textContent=text;
    bubble.replaceChildren(line);
    if(actions?.length){
      const box=document.createElement("div");
      box.className="jr-actions";
      for(const action of actions){
        const item=document.createElement(action.href?"a":"button");
        if(action.href){item.href=action.href;item.target="_blank";item.rel="noopener noreferrer";}
        else item.type="button";
        item.textContent=action.label;
        if(action.main)item.className="is-main";
        item.addEventListener("click",ev=>{
          ev.stopPropagation();
          lastInteraction=performance.now();
          if(action.run)action.run();else hideBubble();
        });
        box.append(item);
      }
      bubble.append(box);
      bubbleSticky=true;
      bubble.classList.add("has-actions");
      bubble.removeAttribute("aria-hidden");
      button.setAttribute("aria-expanded","true");
    }
    placeBubble();
    bubble.classList.add("is-visible");
    robot.classList.add("is-talking");
    bubbleWatch=setInterval(placeBubble,280);
    bubbleTimeout=setTimeout(hideBubble,hold??(actions?16000:clamp(1500+text.length*55,2300,5200)));
    setTimeout(()=>robot.classList.remove("is-talking"),Math.min(1800,600+text.length*30));
    if(mood)setMood(mood);
    if(anim)react(anim);
    return true;
  }
  const say=(key,options,...values)=>speak(phrase(key,...values),options);

  // Pointer Events: hold and drag using the same logic for mouse, touch and pen.
  // Pointer capture means the robot stays in your hand even when you move fast.
  function dragTick(now) {
    drag.frame=0;
    if (!drag.active) return;
    const dt=clamp(now-(drag.lastTime||now-16),8,45);
    drag.lastTime=now;
    const smooth=1-Math.exp(-dt/48);
    setPosition(x+(drag.targetX-x)*smooth,y+(drag.targetY-y)*smooth);
    if(Math.abs(x-drag.targetX)+Math.abs(y-drag.targetY)>.35)
      drag.frame=requestAnimationFrame(dragTick);
  }
  function moveDragTarget() {
    const {w,h}=bounds();
    drag.targetX=clamp(drag.clientX-drag.grabX,6,Math.max(6,innerWidth-w-6));
    drag.targetY=clamp(drag.clientY-drag.grabY,headerEdge()+4,
      Math.max(headerEdge()+4,innerHeight-h-8));
    if(!drag.frame)drag.frame=requestAnimationFrame(dragTick);
  }
  function startDrag() {
    if(!drag.armed || drag.active)return;
    clearTimeout(drag.timer);
    resetFlight();
    drag.active=true;
    current=null;
    lastInteraction=performance.now();
    robot.classList.remove("is-hidden","is-patrolling",
      "is-flying","is-napping","is-waving","is-landing","is-scrolling",
      "is-perched","is-clinging","is-docked");
    robot.classList.add("is-grabbed","is-dragging");
    button.tabIndex=0;
    button.setAttribute("aria-hidden","false");
    bubble.classList.remove("is-visible");
    drag.lastTime=performance.now();
    moveDragTarget();
    onGrab();
  }
  button.addEventListener("pointerdown",ev=>{
    if(dragging()||robot.classList.contains("is-hidden")||
       (robot.classList.contains("is-flying")&&!robot.classList.contains("is-patrolling"))||(!ev.isPrimary)||
       (ev.pointerType==="mouse"&&ev.button!==0))return;
    drag.armed=true;
    drag.active=false;
    drag.pointerId=ev.pointerId;
    drag.pointerType=ev.pointerType;
    drag.startX=drag.clientX=ev.clientX;
    drag.startY=drag.clientY=ev.clientY;
    drag.grabX=ev.clientX-x;
    drag.grabY=ev.clientY-y;
    clearTimeout(idleTimeout);
    clearTimeout(hoverTimeout);
    clearTimeout(drag.timer);
    drag.timer=setTimeout(startDrag,ev.pointerType==="touch"?180:190);
    try{button.setPointerCapture(ev.pointerId)}catch{}
  });
  button.addEventListener("pointermove",ev=>{
    if(!drag.armed||ev.pointerId!==drag.pointerId)return;
    drag.clientX=ev.clientX;drag.clientY=ev.clientY;
    const distance=Math.hypot(ev.clientX-drag.startX,ev.clientY-drag.startY);
    if(!drag.active && drag.pointerType!=="touch" && distance>7)startDrag();
    if(drag.active){ev.preventDefault();moveDragTarget();onDragMove(ev);}
    else if(distance>15 && drag.pointerType==="touch"){
      // A scroll gesture started before the long-press: do not steal it.
      clearTimeout(drag.timer);drag.armed=false;
      try{button.releasePointerCapture(ev.pointerId)}catch{}
      scheduleIdle();
    }
  });
  function dropRobot(ev, cancelled=false) {
    if(!drag.armed && !drag.active)return;
    if(ev?.pointerId!=null && ev.pointerId!==drag.pointerId)return;
    clearTimeout(drag.timer);
    const wasDragged=drag.active;
    drag.armed=false;
    drag.active=false;
    if(drag.frame)cancelAnimationFrame(drag.frame);
    drag.frame=0;
    robot.classList.remove("is-grabbed","is-dragging");
    try{if(drag.pointerId!=null && button.hasPointerCapture?.(drag.pointerId))
      button.releasePointerCapture(drag.pointerId)}catch{}
    drag.pointerId=null;
    if(wasDragged){
      suppressClickUntil=performance.now()+450;
      lastInteraction=performance.now();
      refreshAnchors();
      let nearest=null,closest=Infinity;
      const px=ev?.clientX??drag.clientX,py=ev?.clientY??drag.clientY;
      // Magnetic snap uses actual nearby surfaces, not arbitrary coordinates.
      for(const el of anchors){
        if(!visible(el))continue;
        const r=el.getBoundingClientRect();
        const distance=Math.hypot(
          px-clamp(px,r.left,r.right),py-clamp(py,r.top,r.bottom));
        if(distance<closest){closest=distance;nearest=el;}
      }
      const target=chooseAnchor(nearest)||chooseAnchor();
      if(target)anchorTo(target,!cancelled);
      else anchorTo(null);
    }
    onDrop(wasDragged);
    scheduleIdle();
  }
  button.addEventListener("pointerup",ev=>dropRobot(ev));
  button.addEventListener("pointercancel",ev=>dropRobot(ev,true));
  button.addEventListener("lostpointercapture",ev=>{
    if(drag.armed||drag.active)dropRobot(ev,true);
  });
  window.addEventListener("blur",()=>dropRobot(null,true));

  // ── Behaviour: clicks, menu, tour ──────────────────────────────────────
  let napping=false,napTimer=0;
  function touch() {
    lastInteraction=performance.now();
    if(napping)wake();
  }
  function nap() {
    napping=true;
    robot.classList.add("is-napping");
    setMood("sleepy",0);
    napTimer=setInterval(()=>{if(!document.hidden)emit("z",1,"jr-fx--z");},2300);
  }
  function wake() {
    napping=false;
    clearInterval(napTimer);
    robot.classList.remove("is-napping");
    setMood("wow",900);
    if(Math.random()<.5)say("wake");
  }
  function trick(kind) {
    const move=kind||pick(["flip","dance","cheer"]);
    if(move==="flip"){
      react(safeBounce()?"is-flipping":"is-spinning");
      setMood("happy",1400);
      speak(phrase("flip"),{force:true,hold:1500});
    }else if(move==="dance"){
      react("is-dancing");setMood("happy",2600);emit("♪",4);
      speak(phrase("dance"),{force:true,hold:2300});
    }else if(move==="tickle"){
      react("is-shivering");setMood("happy",1600);
      speak(phrase("tickle"),{force:true,hold:1800});
    }else{
      react("is-cheering");setMood("love",1600);emit("✦",5);
      speak(phrase("trick"),{force:true,hold:1500});
    }
  }
  function toggleQuiet() {
    quiet=!quiet;
    memory.set("quiet",quiet?"1":"0");
    speak(phrase(quiet?"quietOn":"quietOff"),{force:true,mood:quiet?"sleepy":"happy",anim:quiet?"is-nodding":"is-cheering"});
  }
  let lastNav=-100000;
  function goSection(id) {
    const target=document.getElementById(id);
    if(!target){location.href=new URL("index.html#"+id,BASE).href;return;}
    lastNav=performance.now();
    target.scrollIntoView({behavior:reduced()?"auto":"smooth",block:"start"});
    navigateTo(target);
  }
  const tourStops=[["projects","tourProjects"],["telegram","tourTelegram"],["services","tourServices"],
    ["motion","tourMotion"],["pricing","tourPricing"],["about","tourAbout"],["contacts","tourContacts"]]
    .filter(([id])=>document.getElementById(id));
  let tourTimer=0;
  function tourStep(index) {
    clearTimeout(tourTimer);
    hideBubble();
    if(index>=tourStops.length){
      speak(phrase("tourEnd"),{force:true,mood:"love",anim:"is-cheering",
        actions:[{label:phrase("mWrite"),href:TG,main:true}]});
      emit("✦",5);
      return;
    }
    const [id,key]=tourStops[index];
    goSection(id);
    let tries=0;
    tourTimer=setTimeout(function announce() {
      const busy=performance.now()-lastScroll<400||robot.classList.contains("is-hidden")||
        (flight&&!robot.classList.contains("is-patrolling"));
      if(busy&&tries++<16){tourTimer=setTimeout(announce,260);return;}
      speak((index+1)+"/"+tourStops.length+" · "+phrase(key),{force:true,hold:24000,mood:"happy",anim:"is-pointing",
        actions:[{label:phrase("tourNext"),main:true,run:()=>tourStep(index+1)},
          {label:phrase("tourStop"),run:hideBubble}]});
    },750);
  }
  let greeted=false;
  function openMenu(viaKeyboard) {
    const hour=new Date().getHours();
    const hello=greeted?phrase("menu"):
      phrase(hour<5?"night":hour<12?"morning":hour<18?"day":hour<23?"evening":"night")+" "+phrase("menu");
    greeted=true;
    const actions=[];
    if(tourStops.length>=3)actions.push({label:phrase("mTour"),main:true,run:()=>tourStep(0)});
    actions.push({label:phrase("mProjects"),run:()=>{hideBubble();goSection("projects");}});
    actions.push({label:phrase("mWrite"),href:TG});
    const search=document.querySelector("[data-command-open]");
    if(search)actions.push({label:phrase("mSearch"),run:()=>{hideBubble();search.click();}});
    if(!reduced())actions.push({label:phrase("mTrick"),run:()=>trick()});
    actions.push({label:phrase(quiet?"mTalk":"mQuiet"),run:toggleQuiet});
    speak(hello,{force:true,actions,mood:"happy",anim:"is-waving"});
    if(viaKeyboard)bubble.querySelector("a,button")?.focus();
  }
  let clickStamps=[],menuTimer=0;
  button.setAttribute("aria-haspopup","true");
  button.setAttribute("aria-expanded","false");
  button.addEventListener("click",ev=>{
    ev.stopPropagation();
    if(drag.active || performance.now()<suppressClickUntil) return;
    const now=performance.now();
    touch();
    clickStamps=clickStamps.filter(stamp=>now-stamp<2400);
    const double=clickStamps.length&&now-clickStamps[clickStamps.length-1]<380;
    clickStamps.push(now);
    clearTimeout(menuTimer);
    if(clickStamps.length>=6){clickStamps=[];trick("tickle");}
    else if(double){if(clickStamps.length===2)trick("flip");}
    else if(bubbleSticky)hideBubble();
    else {
      const viaKeyboard=ev.detail===0;
      menuTimer=setTimeout(()=>openMenu(viaKeyboard),viaKeyboard?0:240);
    }
    scheduleIdle();
  });
  motion.addEventListener?.("change",()=>{resetFlight();settle(null,true);scheduleIdle();});

  // ── Senses: the robot notices what the visitor does with the page ───────
  let gazeFrame=0,gazeX=innerWidth/2,gazeY=innerHeight/3;
  function lookAt(px,py) {
    gazeX=px;gazeY=py;
    if(!gazeFrame)gazeFrame=requestAnimationFrame(()=>{
      gazeFrame=0;
      const {w,h}=bounds();
      const dx=gazeX-(x+w/2),dy=gazeY-(y+h*.32),distance=Math.hypot(dx,dy)||1;
      const reach=Math.min(1,distance/150);
      robot.style.setProperty("--jr-look-x",(dx/distance*reach).toFixed(2));
      robot.style.setProperty("--jr-look-y",(dy/distance*reach).toFixed(2));
    });
  }
  let strokes=0,strokeDirection=0,strokeAt=0,lastMoveTouch=0;
  document.addEventListener("pointermove",ev=>{
    lookAt(ev.clientX,ev.clientY);
    const now=performance.now();
    if(now-lastMoveTouch>1500){lastMoveTouch=now;if(napping)wake();}
  },{passive:true});
  document.addEventListener("pointerdown",ev=>{touch();lookAt(ev.clientX,ev.clientY);},{passive:true});
  button.addEventListener("pointerenter",ev=>{
    if(ev.pointerType==="mouse"&&!dragging()){robot.classList.add("is-hover");setMood("happy",1200);}
  });
  button.addEventListener("pointerleave",()=>robot.classList.remove("is-hover"));
  // Stroking: several quick left-right passes over the robot.
  button.addEventListener("pointermove",ev=>{
    if(ev.pointerType!=="mouse"||dragging()||Math.abs(ev.movementX)<2)return;
    const now=performance.now(),direction=Math.sign(ev.movementX);
    if(now-strokeAt>1300)strokes=0;
    if(direction!==strokeDirection){strokeDirection=direction;strokes++;strokeAt=now;}
    if(strokes>=5){
      strokes=0;touch();setMood("love",2200);emit("♥",3,"jr-fx--heart");
      speak(phrase("pet"),{force:!quiet,hold:1800});
    }
  });
  let shakes=0,shakeDirection=0,shakeAt=0,dizzy=false;
  function onGrab() {
    touch();hideBubble();dizzy=false;shakes=0;
    setMood("wow",0);
    speak(phrase("grab"),{force:!quiet,hold:1500});
  }
  function onDragMove(ev) {
    const now=performance.now(),direction=Math.sign(ev.movementX||0);
    if(!direction||Math.abs(ev.movementX)<6)return;
    if(now-shakeAt>900)shakes=0;
    if(direction!==shakeDirection){shakeDirection=direction;shakes++;shakeAt=now;}
    if(shakes>=6&&!dizzy){dizzy=true;setMood("dizzy",0);speak(phrase("shake"),{force:!quiet,hold:1600});}
  }
  function onDrop(wasDragged) {
    if(!wasDragged){if(robot.dataset.mood==="wow")setMood("normal",0);return;}
    setMood(dizzy?"dizzy":"happy",dizzy?2600:1500);
    const line=phrase(dizzy?"dropDizzy":"drop");
    setTimeout(()=>speak(line,{force:!quiet}),650);
    dizzy=false;
  }
  function accentFor(element) {
    if(!element)return "";
    const parts=(getComputedStyle(element).backgroundColor.match(/[\d.]+/g)||[]).map(Number);
    if(parts.length<3||(parts.length>3&&parts[3]<.5))return "";
    const [r,g,b]=parts.map(v=>v/255),max=Math.max(r,g,b),min=Math.min(r,g,b),delta=max-min;
    const light=(max+min)/2;
    if(delta<.08||light>.92)return "";
    const saturation=delta/(1-Math.abs(2*light-1));
    if(saturation<.22)return "";
    const hue=max===r?((g-b)/delta+6)%6:max===g?(b-r)/delta+2:(r-g)/delta+4;
    return "hsl("+Math.round(hue*60)+" "+Math.round(Math.max(72,saturation*100))+"% 70%)";
  }
  const commented=new WeakSet();
  function surfaceKey(element) {
    const project=element.closest("[data-project]")?.dataset.project;
    if(project&&TEXT["p_"+project])return "p_"+project;
    return element.matches(".tile")?"sTile":element.matches(".tg-bots")?"sBots":
      element.matches(".price-card")?"sPrice":element.matches(".steps li")?"sSteps":
      element.matches(".faq-list details")?"sFaq":element.matches(".calc-inputs,.calc-output,.motion-plan")?"sCalc":
      element.matches(".brief")?"sBrief":element.matches(".service")?"sService":null;
  }
  function onLanded(point) {
    const element=point?.element;
    robot.style.setProperty("--jr-accent",accentFor(element));
    if(!element)robot.style.removeProperty("--jr-accent");
    else if(!robot.style.getPropertyValue("--jr-accent"))robot.style.removeProperty("--jr-accent");
    lookAt(gazeX,gazeY);
    if(!element||commented.has(element)||performance.now()-lastScroll<900||Math.random()>.45)return;
    const key=surfaceKey(element);
    if(key&&say(key,{mood:"happy"}))commented.add(element);
  }
  const hoverSaid=new Set();
  let dwellTimer=0;
  if(finePointer)document.addEventListener("pointerover",ev=>{
    clearTimeout(dwellTimer);
    const target=ev.target instanceof Element?ev.target:null;
    if(!target||target.closest(".jakhon-robot"))return;
    const control=target.closest("a,button,summary,select,input,label,[role='button']");
    robot.classList.toggle("is-alert",!!control);
    if(!control)return;
    const key=control.matches("[data-command-open]")?"hoverSearch":
      control.matches("#site-language-select")?"hoverLang":
      control.matches("main .btn-primary,main .btn-light")?"hoverCta":null;
    if(key&&!hoverSaid.has(key))dwellTimer=setTimeout(()=>{if(say(key))hoverSaid.add(key);},900);
  },{passive:true});
  document.addEventListener("focusin",ev=>{
    if(!(ev.target instanceof Element)||ev.target.closest(".jakhon-robot"))return;
    const box=ev.target.getBoundingClientRect();
    lookAt(box.left+box.width/2,box.top+box.height/2);
  });
  let inputTimer=0;
  const videoLine=()=>say("calcTotal",{anim:"is-nodding"},
    document.getElementById("video-total")?.textContent||"",document.getElementById("video-duration")?.value||"");
  document.addEventListener("click",ev=>{
    const target=ev.target instanceof Element?ev.target:null;
    if(!target||target.closest(".jakhon-robot"))return;
    touch();
    if(bubbleSticky)hideBubble();
    if(target.closest('a[href^="#"]'))lastNav=performance.now();
    react("is-sensing");
    const toggle=target.closest(".case-toggle"),idea=target.closest(".upcoming-card");
    if(idea||(toggle&&!toggle.parentElement.open)){
      const key="p_"+(idea||toggle.closest("[data-project]")).dataset.project;
      if(TEXT[key]){speak(phrase(key),{force:!quiet,mood:"happy",anim:"is-nodding"});return;}
    }
    const tab=target.closest(".shot-tabs button");
    if(tab){say("tab",{mood:"happy"},tab.textContent.trim());return;}
    const plan=target.closest(".motion-plan[data-plan]");
    if(plan){say("plan_"+plan.dataset.plan,{anim:"is-nodding"});return;}
    if(target.closest("[data-motion-seconds]")){setTimeout(videoLine,60);return;}
    if(target.closest("#brief-send")){
      speak(phrase("briefSend"),{force:!quiet,mood:"love",anim:"is-cheering"});
      emit("♥",4,"jr-fx--heart");return;
    }
    if(target.closest("#motion-copy,#quote-copy")){say("copied",{mood:"happy",anim:"is-nodding"});return;}
    if(target.closest(".faq-list summary")){say("faq",{anim:"is-nodding"});return;}
    if(target.closest(".episodes a")){say("episode",{mood:"happy"});return;}
    const link=target.closest("a[href]");
    if(!link)return;
    const href=link.getAttribute("href")||"";
    if(/^https:\/\/t\.me\//.test(href))say("tgOpen",{anim:"is-waving"});
    else if(href.startsWith("tel:"))say("call",{mood:"happy"});
    else if(link.target==="_blank")say("extOpen");
  });
  document.addEventListener("input",ev=>{
    const target=ev.target instanceof Element?ev.target:null;
    if(!target)return;
    touch();
    if(target.closest("#loop-calc")){
      const state=document.getElementById("loop-state")?.dataset.state||"";
      const fault=state.startsWith("Авария"),outside=state.includes("вне"),invalid=state.startsWith("Конец");
      if(fault)setMood("scared",1800);else if(outside||invalid)setMood("wow",1500);
      clearTimeout(inputTimer);
      inputTimer=setTimeout(()=>{
        if(fault)speak(phrase("loopFault"),{force:!quiet,mood:"scared",anim:"is-shivering"});
        else if(outside)say("loopOutside",{mood:"wow"});
        else if(!invalid&&Math.random()<.5)
          say("loopOk",{mood:"happy"},document.getElementById("loop-value")?.textContent||"");
      },650);
    }else if(target.id==="video-duration"){
      clearTimeout(inputTimer);inputTimer=setTimeout(videoLine,700);
    }else if(target.closest(".motion-extras")){
      say("calcExtra",{anim:"is-nodding"});
    }else if(target.matches("#brief input[type=radio]")){
      const label=target.closest("label")?.textContent.trim()||"";
      clearTimeout(inputTimer);
      inputTimer=setTimeout(()=>say(target.name==="kind"?"briefKind":"briefWhen",{anim:"is-nodding"},label),300);
    }
  });
  document.addEventListener("copy",()=>say("copied",{mood:"happy"}));
  document.addEventListener("jakhon:languagechange",()=>{
    applyLabels();hideBubble();
    setTimeout(()=>speak(phrase("lang"),{force:!quiet,mood:"happy",anim:"is-waving"}),350);
  });
  document.querySelectorAll("dialog").forEach(dialog=>dialog.addEventListener("close",()=>{
    if(dialog.id==="project-detail-dialog")setTimeout(()=>say("dialogClose",{mood:"happy"}),800);
  }));
  window.addEventListener("offline",()=>say("offline",{mood:"wow"}));
  window.addEventListener("online",()=>say("online",{mood:"happy",anim:"is-cheering"}));
  let lastWidth=innerWidth,resizeTimer=0;
  window.addEventListener("resize",()=>{
    clearTimeout(resizeTimer);
    resizeTimer=setTimeout(()=>{
      if(Math.abs(innerWidth-lastWidth)>120)say("resize",{mood:"wow"});
      lastWidth=innerWidth;
    },700);
  },{passive:true});
  let hiddenAt=0,leaveSaid=false;
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden){hiddenAt=performance.now();hideBubble();}
    else if(hiddenAt&&performance.now()-hiddenAt>20000)
      setTimeout(()=>say("comeback",{mood:"happy",anim:"is-waving"}),700);
  });
  document.documentElement.addEventListener("mouseleave",ev=>{
    if(ev.clientY>0||leaveSaid||performance.now()<15000)return;
    leaveSaid=true;say("leave",{mood:"wow"});
  });
  let trail=[],bottomSaid=false,deep=false;
  window.addEventListener("scroll",()=>{
    touch();
    const now=performance.now(),top=window.scrollY||0;
    trail.push([now,top]);
    while(now-trail[0][0]>700)trail.shift();
    let travelled=0;
    for(let i=1;i<trail.length;i++)travelled+=Math.abs(trail[i][1]-trail[i-1][1]);
    if(travelled>innerHeight*2.4&&now-lastNav>2200){
      trail=[[now,top]];setMood("dizzy",2200);say("scrollFast");
    }
    const limit=document.documentElement.scrollHeight-innerHeight;
    if(top>innerHeight*2)deep=true;
    if(limit>innerHeight&&top>=limit-30){if(!bottomSaid){bottomSaid=true;say("bottom");}}
    else if(top<40&&deep){deep=false;bottomSaid=false;say("top",{mood:"happy"});}
  },{passive:true});
  const secret=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight"];
  let secretIndex=0;
  document.addEventListener("keydown",ev=>{
    touch();
    if(ev.key==="Escape"&&bubbleSticky){
      const inside=bubble.contains(document.activeElement);
      hideBubble();
      if(inside)button.focus();
    }
    secretIndex=ev.key===secret[secretIndex]?secretIndex+1:ev.key===secret[0]?1:0;
    if(secretIndex===secret.length){
      secretIndex=0;
      react("is-dancing");setMood("love",2600);emit("♪",5);emit("✦",5);
      speak(phrase("party"),{force:true,hold:2400});
    }
  });

  // Surfaces also move without scrolling (reveal animations, tabs, FAQ rows).
  // A resting robot checks its own ledge and steps back onto it.
  setInterval(()=>{
    if(document.hidden||flight||dragging()||!current||modalOpen()||
       performance.now()-lastScroll<400||robot.classList.contains("is-hidden"))return;
    const live=livePoint(current);
    if(live&&Math.hypot(live.x-x,live.y-y)<1.5)return;
    if(live&&spaceFree(live,collectObstacles(true))){current=live;setPosition(live.x,live.y);}
    else settle(null,true);
  },450);

  // Blinking and idle life: small moves at rest, a nap after a long pause.
  (function blink() {
    setTimeout(()=>{
      if(!document.hidden&&!reduced()){
        robot.classList.add("is-blink");
        setTimeout(()=>robot.classList.remove("is-blink"),130);
      }
      blink();
    },1800+Math.random()*4200);
  })();
  function scheduleIdle() {
    clearTimeout(idleTimeout);
    if(reduced()||document.hidden)return;
    idleTimeout=setTimeout(()=>{
      const now=performance.now(),idle=now-lastInteraction;
      if(modalOpen()||flight||dragging()||!current||napping||bubbleSticky||
         now-lastScroll<1200||idle<3800){scheduleIdle();return;}
      if(idle>48000){nap();scheduleIdle();return;}
      const roll=Math.random();
      if(roll<.2)react("is-inspecting");
      else if(roll<.33)react("is-stretching");
      else if(roll<.45)react("is-waving");
      else if(roll<.55){if(safeBounce())react("is-bouncing");}
      else if(roll<.64)react("is-balancing");
      else if(roll<.73)react("is-sensing");
      else if(roll<.82)setMood(pick(["happy","wink"]),1400);
      else if(idle>9000)say(finePointer&&Math.random()<.35?"idleDesk":"idle",{mood:"happy"});
      scheduleIdle();
    },5200+Math.random()*3200);
  }

  // Start on a measured safe surface or hide if the viewport has no free space.
  refreshAnchors();
  settle(null,false);
  robot.classList.add("is-ready");
  robot.dataset.mood="normal";
  applyLabels();
  onLanded(current);
  scheduleIdle();
  if(location.hash.length>1) setTimeout(()=>settle(document.getElementById(decodeURIComponent(location.hash.slice(1))),false),500);
  setTimeout(()=>{
    const visits=Number(memory.get("visits")||0);
    let fresh=true;
    try{fresh=!sessionStorage.getItem("jakhon-robot-met");sessionStorage.setItem("jakhon-robot-met","1");}catch{/* private mode */}
    if(!fresh)return;
    memory.set("visits",String(visits+1));
    say(visits?"back":"first",{mood:"happy",anim:"is-waving"});
  },1700);
})();
