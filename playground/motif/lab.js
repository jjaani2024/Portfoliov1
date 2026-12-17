const {dial,coffee,svg,samples:paths,randomRows}=window.PortfolioMotifs;
const original=i=>svg(coffee[i]);
const $ = selector => document.querySelector(selector);
if (new URLSearchParams(location.search).get("project") !== "dangyeonhee") {
  location.replace("?page=motif&project=dangyeonhee");
} else {
  mount();
}

function mount() {
  document.title = "Motif Playground · 카페 당연희";
  const links = [...document.querySelectorAll("[data-section-link]")];
  // 로컬 전용 화면을 벗어날 때는 일반 사이트를 다시 로드한다.
  document.querySelectorAll("[data-route]").forEach(a => a.removeAttribute("data-route"));
  document.body.insertAdjacentHTML("beforeend", `
    <aside id="tools"><button aria-expanded="false">●　Motif Playground　＋</button>
    <div class="panel" hidden><strong>원두 모티프 조절</strong><p>단계를 누르면 해당 구간으로 이동해요.</p>
    <div class="steps"></div>
    <label>크기 <output></output><input id="size" type="range" min="20" max="48" value="24"></label>
    <label>오른쪽 여백 <output></output><input id="edge" type="range" min="4" max="52" value="4"></label>
    <label>변화 시간 <output></output><input id="speed" type="range" min="100" max="1000" step="50" value="400"></label>
    <label>공통 모티프 색<input type="color" value="#5ca0d3"></label>
    <label>푸터에 임시 모티프 3종 섞기<input id="mix" type="checkbox" checked></label>
    <button id="showPattern">푸터 패턴 보기 ↓</button>
    <details><summary>Illustrator 제작 규격 제안</summary><p>160 × 160 정사각형 아트보드에 중심 정렬. 도형의 긴 변은 140 이내. 닫힌 단색 면으로 만들고 선은 윤곽선으로 변환하세요. 블렌드를 확장한 뒤 단계별 SVG로 내보내세요.</p><p>이번 시안은 원본 1 → 3 → 4 → 5를 사용하고 2는 첫 전환 중에 지나갑니다. 다음 작업은 목차 수만큼 준비해도 좋아요.</p></details>
    <p>초기화하면 이 탭의 원두를 비우고 개요로 이동합니다.</p><button id="reset">다시 수집하기 ↥</button></div></aside>`);
  $(".site-footer").insertAdjacentHTML("beforeend", `<div id="strip"><div class="paper"></div><button disabled>↝　셔플</button></div>`);
  const paper = $(".paper"), shuffle = $("#strip button");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const key = "playground:bean";
  let collected = false, seed = 0, flight;
  try { collected = sessionStorage.getItem(key) === "1"; } catch {}

  const view=dial(coffee,links,{
    tools:$("#tools"),
    speed:()=>+$("#speed").value,
    active:index=>document.querySelectorAll(".steps button").forEach((b,i)=>b.setAttribute("aria-pressed",i===index)),
    step(link,i,image){
    const button=document.createElement("button");
    button.innerHTML=image+"<br>"+(i+1);
    button.title=link.textContent;
    button.onclick=()=>link.click();
    $(".steps").append(button);
    }
  });
  const closeTools=()=>{
    $("#tools .panel").hidden=true;
    $("#tools>button").setAttribute("aria-expanded","false");
  };
  const mix=$("#mix");
  let rows=randomRows();
  mix.onchange=()=>pattern();
  $("#showPattern").onclick=()=>{
    closeTools();
    paper.scrollIntoView({behavior:motion.matches?"instant":"smooth",block:"center"});
  };
  for(const input of document.querySelectorAll("#tools input:not([type=checkbox])")){
    if(input.type==="color"){
      input.value=getComputedStyle(document.documentElement).getPropertyValue("--color-brand-main").trim();
    }
    input.oninput=()=>{
      if(input.type==="color")document.documentElement.style.setProperty("--bean",input.value);
      else{
        const unit=input.id==="speed"?"ms":"px";
        input.parentElement.querySelector("output").value=input.value+unit;
        document.documentElement.style.setProperty("--"+input.id,input.value+unit);
      }
    };
    if(input.type!=="color")input.oninput();
  }
  const samples=paths.slice(0,3).map(d=>svg([100,100,d]));
  function pattern(){
    const columns=Math.max(4,Math.floor(paper.clientWidth/52));
    paper.style.gridTemplateColumns=`repeat(${columns},1fr)`;
    const motifs=[original(4)];
    if(mix.checked)motifs.push(...samples);
    let landing=0;
    paper.innerHTML=collected?Array.from({length:columns*2},(_,i)=>{
      const row=rows[Math.floor(i/columns)];
      const slot=mix.checked?Number(row[(i%columns)%row.length])-1:0;
      if(slot===0)landing=i;
      return motifs[slot];
    }).join(""):"";
    [...paper.children].forEach((s,i)=>{
      s.style.transform=`rotate(${seed*45+(i%2?90:0)+(i>=columns?seed*30:0)}deg)`;
    });
    shuffle.disabled=!collected;
    view.outline(collected);
    return paper.children[landing];
  }
  function collect(){
    const rect=paper.getBoundingClientRect();
    if(collected||rect.top+rect.height/2>innerHeight||rect.bottom<0)return;
    collected=true;
    try{sessionStorage.setItem(key,"1")}catch{}
    view.finish();
    const svg=$("#bean svg"), pos=svg.getBoundingClientRect();
    const beanTile=pattern();
    if(motion.matches)return;
    const target=beanTile.getBoundingClientRect();
    const clone=beanTile.cloneNode(true);
    Object.assign(clone.style,{position:"fixed",left:pos.left+"px",top:pos.top+"px",width:pos.width+"px",height:pos.height+"px",color:"var(--bean)",zIndex:60,pointerEvents:"none"});
    document.body.append(clone);
    const dx=target.left+target.width/2-pos.left-pos.width/2,dy=target.top+target.height/2-pos.top-pos.height/2;
    const anim=flight=clone.animate([{transform:"none"},{transform:`translate(${dx}px,${dy}px) rotate(270deg)`}],{duration:580,easing:"cubic-bezier(.45,0,.8,.45)"});
    paper.style.opacity=0;
    anim.onfinish=anim.oncancel=()=>{clone.remove();paper.style.opacity=1};
  }
  shuffle.onclick=()=>{rows=randomRows(rows[0]);seed=(seed+1)%8;pattern()};
  $("#reset").onclick=()=>{
    flight?.cancel();collected=false;seed=0;
    try{sessionStorage.removeItem(key)}catch{}
    closeTools();links[0].click();window.scrollTo({top:0,behavior:"instant"});pattern();
  };
  pattern();
  new ResizeObserver(pattern).observe(paper);
  new IntersectionObserver(collect,{threshold:.5}).observe(paper);
}
