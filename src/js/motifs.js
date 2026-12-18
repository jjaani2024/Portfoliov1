window.PortfolioMotifs = (() => {
  const $ = selector => document.querySelector(selector);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  // Illustrator 원본 순서대로 폭, 높이, 경로 목록
  const coffee = [
  [
    138.84,
    138.84,
    "M138.84,69.42c0,19.17-7.77,36.52-20.33,49.09s-29.92,20.33-49.09,20.33-36.52-7.77-49.09-20.33S0,88.59,0,69.42C0,31.08,31.08,0,69.42,0c19.17,0,36.52,7.77,49.09,20.33s20.33,29.92,20.33,49.09Z"
  ],
  [
    133.09,
    124.83,
    "M69.15,1.01c13.63-1.51,25.31-1.31,35.26.44,1.38.24,2.74.61,4.19,1.07s3.05,1.3,4.47,2.5c1.39,1.17,2.62,2.48,3.83,3.8s3.07,3.7,4.13,5.08c3.55,4.62,5.96,9.95,8.19,15.35,1.01,2.46,2.43,7,2.69,9.69.02.17.02.38.08.6.98,5.36,1.32,10.9.97,16.54-1.06,17.8-8.98,33.94-20.91,45.92-13.07,13.13-30.94,22.33-50.35,22.82-8.86.22-24.17-1.35-30.94-6.12-.05-.04-.11-.1-.19-.13-5.75-2.64-11.02-6.15-15.72-10.33-5.25-4.68-9.41-10.47-11.56-17.02-1.48-4.5-2.51-9.14-2.97-13.97s-.42-9.51.1-14.38C2.67,41.82,14.74,24.33,31.94,13.11c3.85-2.51,11.09-5.81,15.49-7.37,6.92-2.46,14.22-3.9,21.72-4.73Z",
    "M44.5,47.36c-1.62,1.69-2.93,3.76-3.94,5.84l-.7,1.43c-.17.35-.39.67-.7.89-.39.28-.85.17-1.14-.2-.96-1.23-1.09-3.85-.95-5.49.32-3.9,2.09-7.57,4.48-10.64,3.19-4.09,7.49-7.21,12.33-8.97,3.23-1.18,6.88-1.6,10.2-.68.99.27,2.32.76,2.72,1.69.36.85-.13,1.96-.63,2.76-1.74,2.8-4.24,5-7.21,6.4-.96.45-1.91.81-2.93,1.12l-3.69,1.14c-.97.3-1.86.67-2.77,1.11-1.89.91-3.6,2.08-5.06,3.6Z"
  ],
  [
    129.01,
    119.27,
    "M70.21,10.48c13.81-3.17,24.45-6.39,33.78-9.63,1.26-.44,2.53-.7,4.01-.83s3.3.46,4.81,1.7c1.45,1.19,2.62,2.62,3.81,4.03.75.88,2.93,4.08,3.6,5.02,3.23,4.51,4.75,9.84,6.68,14.97.62,1.66,1.32,7.56,1.79,9.3-.08.11-.07.33-.01.54.51,5.13.42,10.35-.28,15.6-2.13,16.43-10.18,31.35-21.49,42.75-13.57,13.7-31.93,24.32-51.62,25.3-5.9.29-24.34-1.48-29.21-4.08-.02-.05-.07-.11-.15-.14-5.52-2.09-10.62-5-15.26-8.62-5.21-4.06-9.09-9.48-10.02-15.81-.62-4.26-.84-8.52-.53-12.91s.97-8.63,2.02-12.93C6.67,46.15,19.08,31.98,35.73,22.05c2.63-1.57,11.68-5.19,14.62-6.21,6.47-2.26,13.15-3.81,19.86-5.35Z",
    "M32.53,47.63c-3.24,3.37-5.86,7.53-7.89,11.69l-1.4,2.87c-.34.69-.77,1.33-1.4,1.78-.79.57-1.69.35-2.28-.4-1.92-2.45-2.17-7.69-1.9-10.98.64-7.8,4.18-15.15,8.97-21.27,6.39-8.17,14.98-14.41,24.66-17.95,6.45-2.36,13.75-3.19,20.39-1.37,1.98.54,4.65,1.52,5.43,3.38.72,1.71-.26,3.92-1.26,5.53-3.48,5.59-8.49,9.99-14.42,12.79-1.92.91-3.82,1.61-5.85,2.24l-7.39,2.27c-1.94.6-3.72,1.34-5.55,2.22-3.78,1.81-7.21,4.16-10.12,7.2Z"
  ],
  [
    127.46,
    120.72,
    "M73.24,26.98c13.95-5.05,23.65-11.34,32.31-19.7,1.14-1.1,2.33-2.04,3.83-2.73,1.6-.74,3.54-.38,5.14.91,1.51,1.22,2.61,2.76,3.8,4.26.36.45,2.75,4.47,3.07,4.96,2.91,4.41,3.53,9.72,5.17,14.59.28.84.66,8.03.9,8.9-.15.06-.17.27-.1.48.04,4.9-.49,9.81-1.53,14.66-3.19,15.06-11.39,28.77-22.07,39.59-14.07,14.27-32.88,26.32-52.88,27.79-2.95.22-25.04-.74-27.47-2.04.01-.05-.02-.13-.1-.15-5.28-1.55-10.23-3.85-14.81-6.91C3.33,108.16-.31,103.12.02,96.98c.21-4.02.85-7.9,1.92-11.85s2.37-7.75,3.93-11.49c6.77-16.14,19.42-26.94,35.61-35.63,1.35-.72,12.27-4.56,13.75-5.06,6.03-2.06,12.06-3.82,18.01-5.98Z",
    "M22.52,54.93c-4.86,5.06-8.79,11.29-11.83,17.53l-2.09,4.3c-.51,1.04-1.16,2-2.09,2.67-1.18.85-2.54.52-3.42-.59C.21,75.16-.17,67.3.24,62.37c.96-11.7,6.27-22.72,13.45-31.91C23.27,18.2,36.17,8.84,50.68,3.54,60.36,0,71.31-1.25,81.27,1.48c2.97.81,6.97,2.28,8.15,5.07,1.08,2.56-.4,5.88-1.9,8.29-5.22,8.39-12.73,14.99-21.63,19.19-2.88,1.36-5.73,2.42-8.78,3.36l-11.08,3.41c-2.91.9-5.58,2.01-8.32,3.33-5.67,2.72-10.81,6.24-15.19,10.8Z"
  ],
  [
    143.6,
    133.16,
    "M143.6,43.82v8.51c-.22,0-.27.21-.2.42-1.77,19.04-12.09,36.57-25.43,50.14-14.58,14.84-34.08,26.36-54.14,30.27h-25.74c.04-.05.02-.14-.06-.16-5.04-1.04-9.83-2.71-14.35-5.19-5.12-2.82-8.54-7.49-6.93-13.41,1.03-3.78,2.54-7.27,4.36-10.78,9.71-18.74,22.72-32.82,43.5-38.61l12.88-3.91c5.64-1.71,10.92-3.91,16.16-6.6,13.94-7.16,22.94-16.31,30.84-29.76,1.04-1.77,2.11-3.37,3.65-4.64,1.65-1.36,3.79-1.22,5.48.12,1.56,1.24,2.86,2.73,3.78,4.5l2.55,4.89c1.97,4.66,2.94,9.44,3.66,14.22Z",
    "M29.89,73.24c-6.48,6.75-11.72,15.06-15.77,23.38l-2.79,5.73c-.67,1.38-1.55,2.67-2.79,3.56-1.58,1.13-3.39.7-4.55-.79C.14,100.21-.36,89.74.18,83.16c1.28-15.6,8.36-30.3,17.94-42.55C30.89,24.27,48.09,11.79,67.44,4.72,80.34,0,94.94-1.67,108.23,1.98c3.96,1.09,9.3,3.04,10.86,6.76,1.43,3.41-.53,7.84-2.53,11.06-6.96,11.18-16.98,19.99-28.84,25.59-3.84,1.81-7.64,3.23-11.7,4.48l-14.78,4.54c-3.88,1.19-7.44,2.68-11.1,4.43-7.56,3.63-14.41,8.32-20.25,14.41Z"
  ]
];

  // 원두 외에는 실제 프로젝트 그래픽이 준비될 때까지 사용하는 임시 도형.
  const samples = [
    "M50 24C67 -12 108 26 76 50C111 70 71 110 50 76C29 110 -11 70 24 50C-8 26 33 -12 50 24ZM60 50A10 10 0 1 0 40 50A10 10 0 1 0 60 50",
    "M46 5Q50 -3 54 5C62 35 65 38 95 46Q103 50 95 54C65 62 62 65 54 95Q50 103 46 95C38 65 35 62 5 54Q-3 50 5 46C35 38 38 35 46 5Z",
    "M12 82Q-1 10 91 8Q96 94 19 89L68 32Z",
    "M8 45Q8 37 16 37H30L43 10Q50 0 56 12L68 55L74 45H94L77 80Q70 91 64 80L48 40L36 62H8Z",
    "M50 7C78 7 94 22 94 50S78 93 50 93S6 78 6 50S22 7 50 7ZM50 30A20 20 0 1 0 50 70A20 20 0 1 0 50 30"
  ];
  const graphics = {
    dangyeonhee:coffee, "featured-project":temporary(4), "terra-brew":temporary(1),
    "verdant-archive":temporary(2), "pulse-run-club":temporary(3), "memoire-bistro":temporary(0)
  };
  function temporary(i){
    const [outer,hole]=samples[i].split(/(?=M)/);
    return [coffee[0],[100,100,outer,...(hole?[hole]:[])]];
  }
  function svg([w,h,...ds]){
    return `<svg width="30" viewBox="0 0 ${w} ${h}" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="${ds.join(" ")}"/></svg>`;
  }
  function dial(data,links,options={}){
    const events=new AbortController();
  const icon = '<svg viewBox="-56 -56 112 112" aria-hidden="true" fill="currentColor"><g><path/><path/></g></svg>';
  document.body.insertAdjacentHTML("beforeend", `
    <aside id="bean"><button aria-expanded="false" aria-label="프로젝트 목차">${icon}</button>
    <span class="now" aria-hidden="true"></span><nav inert aria-label="프로젝트 목차"></nav></aside>`);
    const bean=$("#bean"), menu=$("#bean nav");
    let value=0,current=-1,frame;
    const paths = [...bean.querySelectorAll("path")];
    // 서로 다른 베지어 곡선을 같은 수의 점으로 샘플링하고 방향과 시작점을 맞춘다.
    const count = 180;
    const shapes = data.map(([w,h,...ds]) => paths.map((path,j) => {
      if (!ds[j]) return Array(count).fill(data===coffee?[-10,-10]:[0,0]);
      path.setAttribute("d",ds[j]);
      const length = path.getTotalLength();
      const points = Array.from({length:count},(_,i) => {
        const p = path.getPointAtLength(length*i/count);
        return [(p.x-w/2)*100/Math.max(w,h),(p.y-h/2)*100/Math.max(w,h)];
      });
      if (points.reduce((s,[x,y],i) => s+x*points[(i+1)%count][1]-y*points[(i+1)%count][0],0)<0) points.reverse();
      const start = points.reduce((b,p,i)=>p[0]<points[b][0]?i:b,0);
      return points.slice(start).concat(points.slice(0,start));
    }));
    function draw(v) {
      value=v;
      const k=Math.min(data.length-2,Math.floor(v)), t=v-k;
      paths.forEach((path,j)=>{
        const b=shapes[k+1][j];
        const pts=shapes[k][j].map(([x,y],i)=>[x+(b[i][0]-x)*t,y+(b[i][1]-y)*t]);
        path.setAttribute("d","M"+pts.join("L")+"Z");
      });
    }

    const steps=links.map((_,i)=>(i+1)*(data.length-1)/links.length);
    if(data===coffee && links.length===3)steps.splice(0,3,2,3,4);
    links.forEach((link,i)=>{
      const copy=link.cloneNode(true);
      copy.removeAttribute("data-section-link");
      copy.onclick=e=>{e.preventDefault();toggle(bean,false);link.click()};
      menu.append(copy);
      options.step?.(link,i,svg(data[Math.round(steps[i])]));
    });
    const label=bean.querySelector(".now");
    let labelTimer, closeTimer;
    function flash(index){
      clearTimeout(labelTimer);
      label.textContent=links[index].textContent.trim();
      label.classList.add("visible");
      labelTimer=setTimeout(()=>label.classList.remove("visible"),1500);
    }
    function sync(){
      const index=links.findIndex(a=>a.hasAttribute("aria-current"));
      if(index===current)return;
      if(index<0)label.classList.remove("visible");
      else if(menu.inert)flash(index);
      current=index;
      menu.style.setProperty("--index",Math.max(0,index));
      menu.querySelectorAll("a").forEach((a,i)=>i===index?a.setAttribute("aria-current","location"):a.removeAttribute("aria-current"));
      options.active?.(index);
      cancelAnimationFrame(frame);
      const from=value, to=steps[index]??0, start=performance.now(), duration=options.speed?.() ?? 400;
      function tick(now){
        const t=Math.min(1,Math.max(0,(now-start)/duration));
        draw(from+(to-from)*t*t*(3-2*t));
        if(t<1)frame=requestAnimationFrame(tick);
        else options.settled?.(index);
      }
      if(motion.matches){draw(to);options.settled?.(index)}
      else frame=requestAnimationFrame(tick);
    }
    const observer=new MutationObserver(sync);
    links.forEach(a=>observer.observe(a,{attributes:true,attributeFilter:["aria-current"]}));
    function toggle(root,open){
      if(root===bean){
        clearTimeout(closeTimer);
        menu.inert=!open;
        if(open)label.classList.remove("visible");
      }else root.querySelector(".panel").hidden=!open;
      root.querySelector("button").setAttribute("aria-expanded",open);
    }

    menu.onpointerenter=e=>{
      if(e.pointerType==="mouse")clearTimeout(closeTimer);
    };
    bean.onpointerenter=e=>{
      if(e.pointerType==="mouse")toggle(bean,true);
    };
    bean.onpointerleave=e=>{
      if(e.pointerType==="mouse"&&!menu.contains(document.activeElement))toggle(bean,false);
    };
    for(const root of [bean,options.tools].filter(Boolean)){
      const button=root.querySelector("button");
      button.onclick=e=>{
        if(root===bean){
          toggle(bean,true);
          if(e.detail>0)closeTimer=setTimeout(()=>{
            if(!menu.contains(document.activeElement))toggle(bean,false);
          },2500);
        }else toggle(root,root.querySelector(".panel").hidden);
      };
      root.onfocusout=e=>{if(e.relatedTarget&&!root.contains(e.relatedTarget))toggle(root,false)};
      document.addEventListener("click",e=>{if(!root.contains(e.target))toggle(root,false)},{signal:events.signal});
      document.addEventListener("keydown",e=>{
        if(e.key==="Escape"&&button.getAttribute("aria-expanded")==="true"){
          toggle(root,false);
          button.focus();
        }
      },{signal:events.signal});
    }

    draw(0);sync();
    return {
      outline(done){
        const group=bean.querySelector("g");
        group.style.fill=done?"none":"currentColor";
        group.style.stroke=done?"currentColor":"none";
        group.style.strokeWidth=4;
      },
      finish(){cancelAnimationFrame(frame);draw(data.length-1)},
      dispose(){
        observer.disconnect();events.abort();cancelAnimationFrame(frame);
        clearTimeout(labelTimer);clearTimeout(closeTimer);bean.remove();
      }
    };
    }
  const orders=["12341234","11223344","11123334","12344321","12131413","11234322"];
  const pick=list=>list[Math.floor(Math.random()*list.length)];
  function randomRows(previous){
    const top=pick(orders.filter(order=>order!==previous));
    // 아래줄은 다른 반복 규칙을 돌려 보며 같은 열에 같은 그림이 없는 후보만 남긴다.
    const choices=[];
    for(const order of orders){
      if(order===top)continue;
      for(let i=0;i<order.length;i++){
        const row=order.slice(i)+order.slice(0,i);
        if([...row].every((digit,j)=>digit!==top[j]))choices.push(row);
      }
    }
    return [top,pick(choices)];
  }

  const key="portfolio:motifs:v1";
  const visited=new Set();
  let rows=randomRows(),seed=0;
  try{
    const saved=JSON.parse(sessionStorage.getItem(key));
    if(Array.isArray(saved))saved.forEach(id=>visited.add(id));
  }catch{}
  function mount(project,projects){
    const ids=new Set(projects.map(p=>p.id));
    const collection=[...visited].filter(id=>ids.has(id));
    const graphic=id=>graphics[id]??temporary(1);
    if(!project&&!collection.length)return;
    const footer=$(".site-footer");
    const returns=$(".detail-indicator .detail-return");
    if(returns){
      $(".detail-footer-works").hidden=true;
      footer.prepend(returns);
    }

    footer.insertAdjacentHTML("beforeend",`<div id="strip"><div class="paper"></div><button disabled>↝　셔플</button></div>`);
    const strip=$("#strip"),paper=strip.querySelector(".paper"),shuffle=strip.querySelector("button");
    let flight;
    function pattern(){
      const n=collection.length;
      shuffle.disabled=!n;
      if(!n)return;
      const columns=Math.max(4,Math.floor(paper.clientWidth/52));
      paper.style.gridTemplateColumns=`repeat(${columns},1fr)`;
      const icons=collection.map(id=>svg(graphic(id).at(-1)));
      const slots=[];
      for(let i=0;i<columns*2;i++){
        const col=i%columns, bottom=i>=columns, row=rows[Number(bottom)];
        // 네 종류일 때는 비교 툴의 배열을 그대로 사용한다.
        let slot=n===4?Number(row[col%row.length])-1:(col+seed+(bottom?1:0))%n;
        if(n!==4&&col>=n)slot=(Number(row[col%row.length])+seed+Math.floor(col/4))%n;
        if(bottom&&slot===slots[col])slot=(slot+1)%n;
        slots.push(slot);
      }
      // 좁은 화면에서 반복이 잘려도 수집한 종류가 하나씩은 보이도록 한다.
      for(let slot=0;slot<n;slot++){
        if(slots.includes(slot))continue;
        const duplicate=slots.findIndex((value,i)=>slots.indexOf(value)!==i);
        if(duplicate>=0)slots[duplicate]=slot;
      }
      paper.innerHTML=slots.map(slot=>icons[slot]).join("");
      [...paper.children].forEach((tile,i)=>{
        tile.dataset.motif=collection[slots[i]];
        tile.style.transform=`rotate(${seed*45+(i%2?90:0)+(i>=columns?seed*30:0)}deg)`;
      });
      return paper.children[slots.lastIndexOf(n-1)];
    }
    const links=[...document.querySelectorAll("[data-section-link]")];
    const last=links.at(-1);
    const section=last && document.getElementById(last.dataset.sectionLink);
    let complete=false, pending;
    function ready(){
      if(!complete || !strip.isConnected || document.hidden || visited.has(project.id) ||
          !last?.hasAttribute("aria-current") || !section || section.getBoundingClientRect().bottom>innerHeight)return false;
      const rect=paper.getBoundingClientRect();
      return rect.height>0 && Math.min(innerHeight,rect.bottom)-Math.max(0,rect.top)>=rect.height/2;
    }
    // 마지막 모핑이 끝난 뒤 세 조건이 연속으로 유지될 때만 수집한다.
    function check(){
      if(!ready()){
        clearTimeout(pending);
        pending=undefined;
      }else if(pending===undefined){
        pending=setTimeout(collect,600);
      }
    }
    const dialView=project?dial(graphic(project.id),links,{
      active(){complete=false;check()},
      settled(index){complete=index>=0 && index===links.length-1;check()}
    }):null;
    function collect(){
      pending=undefined;
      if(!ready())return;
      visited.add(project.id);collection.push(project.id);
      try{sessionStorage.setItem(key,JSON.stringify(collection))}catch{}
      dialView.outline(true);
      const svg=$("#bean svg"), pos=svg.getBoundingClientRect();
      const beanTile=pattern();
      if(motion.matches)return;
      const target=beanTile.getBoundingClientRect();
      const clone=beanTile.cloneNode(true);
      Object.assign(clone.style,{position:"fixed",left:pos.left+"px",top:pos.top+"px",width:pos.width+"px",height:pos.height+"px",color:"var(--bean)",zIndex:60,pointerEvents:"none"});
      document.body.append(clone);
      const dx=target.left+target.width/2-pos.left-pos.width/2,dy=target.top+target.height/2-pos.top-pos.height/2;
      const anim=flight=clone.animate([{transform:"none"},{transform:`translate(${dx}px,${dy}px) rotate(270deg)`}],{duration:580,easing:"cubic-bezier(.45,0,.8,.45)"});
      beanTile.style.opacity=0;
      anim.onfinish=anim.oncancel=()=>{clone.remove();beanTile.style.opacity=1};
    }
    shuffle.onclick=()=>{rows=randomRows(rows[0]);seed=(seed+1)%8;pattern()};

    dialView?.outline(visited.has(project?.id));
    pattern();
    const resize=new ResizeObserver(pattern);
    resize.observe(paper);
    const visibility=new IntersectionObserver(check,{threshold:.5});
    const listeners=new AbortController();
    if(project && !visited.has(project.id)){
      visibility.observe(paper);
      const config={passive:true,signal:listeners.signal};
      window.addEventListener("scroll",check,config);
      window.addEventListener("resize",check,config);
      document.addEventListener("visibilitychange",check,config);
    }
    return ()=>{
      clearTimeout(pending);listeners.abort();
      resize.disconnect();visibility.disconnect();flight?.cancel();
      strip.remove();returns?.remove();dialView?.dispose();
    };
  }
  // 브라우저 기본 커서를 사용해 움직임 지연 없이 중심에서 클릭한다.
  function cardCursor(id){
    const shape=graphics[id];
    if(!shape)return "pointer";
    const [w,h,...paths]=shape.at(-1);
    const color=getComputedStyle(document.documentElement).getPropertyValue("--color-brand-main").trim();
    const icon=`<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="-8 -8 116 116">
      <path transform="translate(${50-50*w/Math.max(w,h)} ${50-50*h/Math.max(w,h)}) scale(${100/Math.max(w,h)})"
        d="${paths.join(" ")}" fill="${color}" fill-rule="evenodd" stroke="white" stroke-width="1.5" stroke-linejoin="round" vector-effect="non-scaling-stroke" paint-order="stroke"/>
    </svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(icon)}") 14 14, pointer`;
  }
  return {cardCursor,mount,dial,coffee,svg,samples,randomRows};
})();
