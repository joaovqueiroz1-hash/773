import { useState, useEffect, useRef, useCallback } from "react";
import * as THREE from "three";

const WA = "https://wa.me/5511999999999?text=Quero%20agendar%20uma%20sess%C3%A3o%20estrat%C3%A9gica";
const LOGO_SRC = "data:image/webp;base64,UklGRoAEAABXRUJQVlA4WAoAAAAYAAAA2wAAHAAAQUxQSCIDAAABoFVrW9joeiUg4ZMQCTj466A4aB0UBxMHiYMeBxwHlfBJQMJzESBpMmvNbURMgLZG301/znUg689p9N3+HutA1hdXjjUpQb6UQZEUYfmGw1WMvtvfYx3I+lJOB4bfY3KffyOj7/atqGN/i29f5zWw6M9hPmDXC1N65GaKoTHFaCMWo41YjNOuEOMkaUp5+7hNB1mMcWrYLeVmiqEzxSiFKaWc9aK/6Go2V4Y/d0lvmEcc5hGH+0CIcZIiFL0qg34/ILyAYpIezvDn3nDQo7I1H7CrWWXr28r2JUWoAxGooReBMBBhaX0AqrtXtq9d0aE+JWlh6022P50X7Sf9RVdzKDGoO81AlCrE3grwr7fCoiPA8xTUnFYgjoUfoJgkJfCHqTslh9hiuVmQ9Bmwq91g0fgNipRh6YTK/5XSc4jHvINGZ5iHokN9qulgGo6wtLLa9BedoPr+fyMzxB2qVClADa0E9xlCK4LrGNOwgQ+EH6CYmgZFOyvemvbZGY5MIwVszxtMKpBaBVeE3FrheUzRzkrtRYf6VDdC3uO90CmdRWdY8v5pxEF7V4hSgtIwWKQP3ggV7BQOrfADFFM/fUPd3LFTRB37tVAhbFaYpAxxk6DoXA71qdEnR+4K3lj0e2mG58ZxSQHmzRvuJ5uB11A+g8w39ptFKJJucJekQg2SgetkSg7FBhKscfe0S7Y6i34zFQjSCra5wVNKsJxO5uD3oaxDd0gyPzSc7Q22p0DYZMgy+E/bUClSgel8UgZenQjLOSJHLjrbDP/2VKq2AYoS3BuaIRh8dAXdHNwaAcqeD37I8xA7XYSy4wFLQwUmx9WOkJ9wv4bsA/W5UYE4ZlAOSUcsOp0KfG7WCfEFWCvCG5aOPlQHu4iUgcUkJfD71AuxwHxIPMIuYE7T3SvNrG4FmHoZYNFlFB3cJM003d0rW7dD9Nm36AKytW76JaqfAVc/bOKFZG/gJSl9NoPFdEzcZwcEs3BQMAsNSdMt5e0jTUGjwczCgMzMNGhmkmQWJJnZHjOTZGYjkplZkKQQ0yNvH+kW1DSzPUp7Fv0tbfUh+yMAVlA4IHYAAABwBgCdASrcAB0APkUaikQioaEbZAAoBES0gzgxwCBAfgB+gH8AADTfKLMonAxAj1BCguMOJ1gNmwJ/YAAA/v06khaxwL//C53//wqn+XB+/+rIcban7K3v///4QYWAqKv//8ICGj/vBdCaCfLQCm/gq8GwAAAARVhJRroAAABFeGlmAABJSSoACAAAAAYAEgEDAAEAAAABAAAAGgEFAAEAAABWAAAAGwEFAAEAAABeAAAAKAEDAAEAAAACAAAAEwIDAAEAAAABAAAAaYcEAAEAAABmAAAAAAAAAEgAAAABAAAASAAAAAEAAAAGAACQBwAEAAAAMDIxMAGRBwAEAAAAAQIDAACgBwAEAAAAMDEwMAGgAwABAAAA//8AAAKgBAABAAAA3AAAAAOgBAABAAAAHQAAAAAAAAA=";

/* ── Hooks ── */
function useW() { const [w,s]=useState(typeof window!=="undefined"?window.innerWidth:1200); useEffect(()=>{const h=()=>s(window.innerWidth);window.addEventListener("resize",h);return()=>window.removeEventListener("resize",h)},[]);return w; }
function useTouch() { const [t,s]=useState(false); useEffect(()=>{s("ontouchstart" in window||navigator.maxTouchPoints>0)},[]);return t; }
function useReveal(th=0.08) { const r=useRef(null);const [v,s]=useState(false); useEffect(()=>{const el=r.current;if(!el)return;const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){s(true);o.disconnect()}},{threshold:th});o.observe(el);return()=>o.disconnect()},[th]);return [r,v]; }
function useCountUp(end,vis,dur=1600) { const [v,s]=useState(0); useEffect(()=>{if(!vis)return;const t0=performance.now();const tick=n=>{const p=Math.min((n-t0)/dur,1);s(Math.round((1-Math.pow(1-p,4))*end));if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)},[vis,end,dur]);return v; }
function useScrollY() { const [y,s]=useState(0); useEffect(()=>{const h=()=>s(window.scrollY);window.addEventListener("scroll",h,{passive:true});return()=>window.removeEventListener("scroll",h)},[]);return y; }

/* ── Styles ── */
function Styles() {
  const touch = useTouch();
  return <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600&family=Space+Mono:wght@400;700&display=swap');
    :root { --f:'Poppins',sans-serif; --m:'Space Mono',monospace; --c:#5B2D8E; --bg:#080808; --dim:#888; }
    *{margin:0;padding:0;box-sizing:border-box}
    html{scroll-behavior:smooth;-webkit-tap-highlight-color:transparent}
    body{background:var(--bg);color:#fff;overflow-x:hidden;font-family:var(--f);${touch?"":"cursor:none;"}}
    ${touch?"":"a,button{cursor:none}"}
    ::selection{background:var(--c);color:#fff}
    @keyframes fadeIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
    @keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:.6}}
  `}</style>;
}

/* ── Cursor (desktop only) ── */
function Cursor() {
  const touch=useTouch(); const d=useRef(null); const r=useRef(null); const [h,sH]=useState(false);
  useEffect(()=>{if(touch)return;const mv=e=>{if(d.current){d.current.style.left=e.clientX+"px";d.current.style.top=e.clientY+"px"}if(r.current){r.current.style.left=e.clientX+"px";r.current.style.top=e.clientY+"px"}};const ov=()=>sH(true);const ou=()=>sH(false);window.addEventListener("mousemove",mv);const ob=new MutationObserver(()=>{document.querySelectorAll("a,button,[data-h]").forEach(el=>{el.removeEventListener("mouseenter",ov);el.removeEventListener("mouseleave",ou);el.addEventListener("mouseenter",ov);el.addEventListener("mouseleave",ou)})});ob.observe(document.body,{childList:true,subtree:true});return()=>{window.removeEventListener("mousemove",mv);ob.disconnect()}},[touch]);
  if(touch)return null;
  return <><div ref={d} style={{position:"fixed",width:h?8:5,height:h?8:5,background:h?"var(--c)":"#fff",borderRadius:"50%",pointerEvents:"none",zIndex:99999,transform:"translate(-50%,-50%)",transition:"all .2s"}}/><div ref={r} style={{position:"fixed",width:h?44:28,height:h?44:28,border:`1px solid ${h?"var(--c)":"rgba(255,255,255,.25)"}`,borderRadius:"50%",pointerEvents:"none",zIndex:99998,transform:"translate(-50%,-50%)",transition:"all .15s cubic-bezier(.16,1,.3,1)",mixBlendMode:"difference"}}/></>;
}

/* ── Three.js (light on mobile) ── */
function Particles() {
  const mount=useRef(null);const mouse=useRef({x:0,y:0});const w=useW();const touch=useTouch();const mobile=w<768;
  useEffect(()=>{
    if(!mount.current)return;let W=window.innerWidth,H=window.innerHeight;
    const scene=new THREE.Scene();const cam=new THREE.PerspectiveCamera(60,W/H,1,1000);cam.position.z=mobile?400:300;
    const ren=new THREE.WebGLRenderer({alpha:true,antialias:!mobile});ren.setSize(W,H);ren.setPixelRatio(Math.min(devicePixelRatio,mobile?1:2));mount.current.appendChild(ren.domElement);
    const N=mobile?500:2000;const geo=new THREE.BufferGeometry();const pos=new Float32Array(N*3),vel=new Float32Array(N);
    for(let i=0;i<N;i++){pos[i*3]=(Math.random()-.5)*800;pos[i*3+1]=(Math.random()-.5)*800;pos[i*3+2]=(Math.random()-.5)*600;vel[i]=.05+Math.random()*.2}
    geo.setAttribute("position",new THREE.BufferAttribute(pos,3));
    scene.add(new THREE.Points(geo,new THREE.PointsMaterial({size:mobile?2:1.4,color:new THREE.Color("#5B2D8E"),transparent:true,opacity:.25,sizeAttenuation:true})));
    const wire=new THREE.Mesh(new THREE.IcosahedronGeometry(mobile?70:110,2),new THREE.MeshBasicMaterial({color:new THREE.Color("#5B2D8E"),wireframe:true,transparent:true,opacity:.04}));scene.add(wire);
    const onMv=e=>{mouse.current.x=(e.clientX/W-.5)*2;mouse.current.y=-(e.clientY/H-.5)*2};if(!touch)window.addEventListener("mousemove",onMv);
    let raf,t=0;const loop=()=>{raf=requestAnimationFrame(loop);t+=.004;const p=geo.attributes.position.array;for(let i=0;i<N;i++){p[i*3+1]-=vel[i];if(p[i*3+1]<-400)p[i*3+1]=400}geo.attributes.position.needsUpdate=true;wire.rotation.x=t*.2;wire.rotation.y=t*.3;if(!touch){cam.position.x+=(mouse.current.x*30-cam.position.x)*.015;cam.position.y+=(mouse.current.y*30-cam.position.y)*.015}cam.lookAt(scene.position);ren.render(scene,cam)};loop();
    const onRe=()=>{W=window.innerWidth;H=window.innerHeight;cam.aspect=W/H;cam.updateProjectionMatrix();ren.setSize(W,H)};window.addEventListener("resize",onRe);
    return()=>{cancelAnimationFrame(raf);if(!touch)window.removeEventListener("mousemove",onMv);window.removeEventListener("resize",onRe);mount.current?.contains(ren.domElement)&&mount.current.removeChild(ren.domElement);ren.dispose()};
  },[mobile,touch]);
  return <div ref={mount} style={{position:"absolute",inset:0,zIndex:0}}/>;
}

/* ── Reveal ── */
function R({children,d=0,s={}}){const [ref,vis]=useReveal();return <div ref={ref} style={{...s,opacity:vis?1:0,transform:vis?"translateY(0)":"translateY(24px)",transition:`all .7s cubic-bezier(.16,1,.3,1) ${d}s`}}>{children}</div>}

/* ── Button ── */
function Btn({children,href,ghost,full}){
  const click=e=>{if(!href||href===WA){e.preventDefault();window.dispatchEvent(new Event("openContactModal"))}};
  return <a href={href||"#"} data-h onClick={click} target={href&&href!==WA?"_blank":undefined} rel={href&&href!==WA?"noopener noreferrer":undefined}
    style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,padding:"16px 28px",fontFamily:"var(--f)",fontSize:14,fontWeight:700,letterSpacing:".04em",textTransform:"uppercase",textDecoration:"none",WebkitTapHighlightColor:"transparent",transition:"all .3s",width:full?"100%":"auto",
    ...(ghost?{background:"transparent",color:"#fff",border:"1px solid rgba(255,255,255,.15)"}:{background:"var(--c)",color:"#fff",border:"none"}),
  }}>{children}</a>;
}

/* ── Label + Title ── */
function Label({children}){return <div style={{fontFamily:"var(--m)",fontSize:10,letterSpacing:".18em",color:"var(--c)",textTransform:"uppercase",marginBottom:12,display:"flex",alignItems:"center",gap:10}}><span style={{width:20,height:1,background:"var(--c)"}}/>{children}</div>}
function Title({children}){return <h2 style={{fontFamily:"var(--f)",fontSize:"clamp(28px,6vw,52px)",fontWeight:800,lineHeight:1.08,letterSpacing:"-.02em",marginBottom:12}}>{children}</h2>}
function Desc({children}){return <p style={{fontFamily:"var(--f)",fontSize:15,fontWeight:300,lineHeight:1.7,color:"rgba(255,255,255,.35)",marginBottom:40,maxWidth:540}}>{children}</p>}

/* ══════════════ NAV ══════════════ */
function Nav() {
  const w=useW();const y=useScrollY();const mobile=w<768;const show=y>100;
  if(mobile) return (
    <nav style={{position:"fixed",bottom:0,left:0,right:0,zIndex:100,background:"rgba(8,8,8,.96)",backdropFilter:"blur(16px)",WebkitBackdropFilter:"blur(16px)",borderTop:"1px solid rgba(255,255,255,.05)",padding:"10px 16px max(10px,env(safe-area-inset-bottom))",transform:show?"translateY(0)":"translateY(100%)",transition:"transform .4s cubic-bezier(.16,1,.3,1)"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8}}>
        {[{l:"Início",h:"#top"},{l:"Serviços",h:"#servicos"},{l:"Método",h:"#metodo"},{l:"Pacotes",h:"#pacotes"}].map((x,i)=>(
          <a key={i} href={x.h} style={{fontFamily:"var(--f)",fontSize:11,fontWeight:500,color:"rgba(255,255,255,.45)",textDecoration:"none",padding:"8px 4px",textAlign:"center",flex:1}}>{x.l}</a>
        ))}
        <a href="#" onClick={e=>{e.preventDefault();window.dispatchEvent(new Event("openContactModal"))}} style={{background:"var(--c)",padding:"10px 18px",borderRadius:8,fontFamily:"var(--f)",fontSize:11,fontWeight:700,color:"#fff",textDecoration:"none",whiteSpace:"nowrap"}}>Agendar</a>
      </div>
    </nav>
  );

  // Desktop dock
  const [hI,sI]=useState(-1);const items=[{l:"Início",h:"#top"},{l:"Números",h:"#numeros"},{l:"Serviços",h:"#servicos"},{l:"Método",h:"#metodo"},{l:"Legislação",h:"#legislacao"},{l:"Pacotes",h:"#pacotes"}];
  const sc=i=>{if(hI===-1)return 1;const d=Math.abs(i-hI);return d===0?1.3:d===1?1.12:1};
  return <nav style={{position:"fixed",bottom:show?28:-100,left:"50%",transform:"translateX(-50%)",zIndex:100,transition:"bottom .5s cubic-bezier(.16,1,.3,1)"}}>
    <div style={{display:"flex",alignItems:"flex-end",gap:4,padding:"8px 12px",background:"rgba(20,20,20,.85)",backdropFilter:"blur(20px)",WebkitBackdropFilter:"blur(20px)",border:"1px solid rgba(255,255,255,.08)",borderRadius:18}}>
      {items.map((x,i)=><a key={i} href={x.h} data-h onMouseEnter={()=>sI(i)} onMouseLeave={()=>sI(-1)} style={{padding:"8px 14px",fontFamily:"var(--m)",fontSize:10,letterSpacing:".05em",color:hI===i?"#fff":"rgba(255,255,255,.45)",textDecoration:"none",textTransform:"uppercase",borderRadius:10,background:hI===i?"rgba(91,45,142,.2)":"transparent",transform:`scale(${sc(i)})`,transformOrigin:"bottom",transition:"all .25s cubic-bezier(.16,1,.3,1)",whiteSpace:"nowrap"}}>{x.l}</a>)}
      <div style={{width:1,height:24,background:"rgba(255,255,255,.08)",margin:"0 8px"}}/>
      <a href="#" data-h onClick={e=>{e.preventDefault();window.dispatchEvent(new Event("openContactModal"))}} onMouseEnter={()=>sI(items.length)} onMouseLeave={()=>sI(-1)} style={{padding:"8px 18px",fontFamily:"var(--m)",fontSize:10,color:"#fff",textDecoration:"none",textTransform:"uppercase",borderRadius:10,background:"var(--c)",fontWeight:700,transform:`scale(${hI===items.length?1.15:1})`,transformOrigin:"bottom",transition:"all .25s cubic-bezier(.16,1,.3,1)"}}>Agendar</a>
    </div>
  </nav>;
}

function TopBar(){const [s,sS]=useState(true);const last=useRef(0);useEffect(()=>{const h=()=>{const y=window.scrollY;sS(y<80||y<last.current);last.current=y};window.addEventListener("scroll",h,{passive:true});return()=>window.removeEventListener("scroll",h)},[]);
  return <header style={{position:"fixed",top:0,left:0,right:0,zIndex:90,padding:"14px 20px",display:"flex",justifyContent:"space-between",alignItems:"center",transition:"all .4s cubic-bezier(.16,1,.3,1)",transform:s?"translateY(0)":"translateY(-100%)",opacity:s?1:0,mixBlendMode:"difference"}}>
    <a href="#top" data-h style={{textDecoration:"none"}}><img src={LOGO_SRC} alt="FlowLinker" style={{height:18,opacity:.9}}/></a>
    <a href="#" data-h onClick={e=>{e.preventDefault();window.dispatchEvent(new Event("openContactModal"))}} style={{fontFamily:"var(--m)",fontSize:10,color:"#fff",textDecoration:"none",letterSpacing:".1em",textTransform:"uppercase",padding:"8px 16px",border:"1px solid rgba(255,255,255,.25)"}}>Contato</a>
  </header>;
}

function Progress(){const [p,s]=useState(0);useEffect(()=>{const h=()=>{const t=document.body.scrollHeight-window.innerHeight;s(t>0?window.scrollY/t:0)};window.addEventListener("scroll",h,{passive:true});return()=>window.removeEventListener("scroll",h)},[]);return <div style={{position:"fixed",top:0,left:0,right:0,height:2,zIndex:999}}><div style={{height:"100%",width:`${p*100}%`,background:"var(--c)"}}/></div>}

function Marquee({text}){const c=`${text}   ·   `.repeat(8);return <div style={{overflow:"hidden",padding:"14px 0",borderTop:"1px solid rgba(255,255,255,.03)",borderBottom:"1px solid rgba(255,255,255,.03)"}}><div style={{whiteSpace:"nowrap",animation:"marquee 30s linear infinite"}}><span style={{fontFamily:"var(--f)",fontSize:14,fontWeight:300,color:"rgba(255,255,255,.05)",letterSpacing:".04em",textTransform:"uppercase"}}>{c}</span></div></div>}

/* ══════════════ HERO ══════════════ */
function Hero(){
  const w=useW();const mobile=w<768;
  const [t,sT]=useState({d:0,h:0,m:0,s:0});
  useEffect(()=>{const tick=()=>{const d=new Date("2026-10-04")-new Date();if(d<=0)return;sT({d:Math.floor(d/864e5),h:Math.floor(d%864e5/36e5),m:Math.floor(d%36e5/6e4),s:Math.floor(d%6e4/1e3)})};tick();const id=setInterval(tick,1000);return()=>clearInterval(id)},[]);

  return <section id="top" style={{position:"relative",minHeight:"100vh",minHeight:"100svh",display:"flex",alignItems:"center",overflow:"hidden"}}>
    <Particles/>
    <div style={{position:"relative",zIndex:10,width:"100%",maxWidth:1100,margin:"0 auto",padding:`${mobile?"100px 20px 90px":"140px 40px 80px"}`}}>
      <R><Label>Eleições 2026</Label></R>
      <R d={.08}><h1 style={{fontFamily:"var(--f)",fontSize:"clamp(32px,9vw,88px)",fontWeight:800,lineHeight:.98,letterSpacing:"-.03em"}}>Candidato sem estratégia é <span style={{color:"var(--c)",fontStyle:"italic"}}>turista na eleição.</span></h1></R>
      <R d={.2}><p style={{fontFamily:"var(--f)",fontSize:mobile?15:17,fontWeight:300,lineHeight:1.7,color:"rgba(255,255,255,.4)",maxWidth:520,margin:"28px 0 36px"}}>Já estruturamos <strong style={{color:"#fff",fontWeight:600}}>+47 campanhas eleitorais</strong> com tráfego pago, IA dentro da lei e conteúdo que <strong style={{color:"#fff",fontWeight:600}}>converte atenção em voto</strong>.</p></R>
      <R d={.3}><div style={{display:"flex",flexDirection:mobile?"column":"row",gap:12}}><Btn full={mobile}>Sessão estratégica gratuita</Btn><Btn href="#metodo" ghost full={mobile}>Conheça o método</Btn></div></R>
      <R d={.4}><div style={{display:"flex",gap:16,marginTop:40,flexWrap:"wrap",alignItems:"center"}}>
        <span style={{fontFamily:"var(--f)",fontSize:10,fontWeight:500,letterSpacing:".12em",textTransform:"uppercase",color:"var(--dim)"}}>1º turno em</span>
        <div style={{display:"flex",gap:14}}>
          {[["d","dias"],["h","hrs"],["m","min"],["s","seg"]].map(([k,l])=><div key={k} style={{textAlign:"center"}}><div style={{fontFamily:"var(--f)",fontSize:mobile?22:26,fontWeight:800,color:"var(--c)",lineHeight:1,fontVariantNumeric:"tabular-nums",animation:k==="s"?"pulse 1s ease infinite":"none"}}>{String(t[k]).padStart(2,"0")}</div><div style={{fontFamily:"var(--m)",fontSize:8,color:"var(--dim)",marginTop:3,letterSpacing:".1em",textTransform:"uppercase"}}>{l}</div></div>)}
        </div>
      </div></R>
    </div>
  </section>;
}

/* ══════════════ NUMBERS ══════════════ */
function Numbers(){
  const w=useW();const mobile=w<768;
  const stats=[{e:47,s:"+",l:"Campanhas"},{e:89,s:"%",l:"Eleitos"},{e:12,s:"M+",l:"Alcance"},{e:350,s:"+",l:"Conteúdos/mês"}];
  return <section id="numeros" style={{padding:`${mobile?48:80}px 20px`,borderTop:"1px solid rgba(255,255,255,.04)"}}>
    <div style={{maxWidth:1100,margin:"0 auto",display:"grid",gridTemplateColumns:mobile?"repeat(2,1fr)":"repeat(4,1fr)",gap:mobile?24:40}}>
      {stats.map((s,i)=>{const [ref,vis]=useReveal();const v=useCountUp(s.e,vis);return <div key={i} ref={ref}>
        <div style={{fontFamily:"var(--f)",fontSize:mobile?36:56,fontWeight:800,lineHeight:1,letterSpacing:"-.03em"}}>{v}<span style={{color:"var(--c)"}}>{s.s}</span></div>
        <div style={{fontFamily:"var(--m)",fontSize:9,letterSpacing:".12em",color:"var(--dim)",textTransform:"uppercase",marginTop:8}}>{s.l}</div>
      </div>})}
    </div>
  </section>;
}

/* ══════════════ DIAGNOSTICO ══════════════ */
function Diagnostico(){
  const w=useW();const mobile=w<768;
  const items=[
    {n:"01",t:"Perfil morto",d:"Publica todo dia e ninguém engaja. Conteúdo sem estratégia é ruído."},
    {n:"02",t:"Sem tráfego",d:"Conta com orgânico enquanto o adversário paga pra aparecer. Quem não investe, desaparece."},
    {n:"03",t:"Risco legal",d:"Novas regras do TSE para IA são severas. Sem rotulagem = multa e cassação."},
    {n:"04",t:"Começou tarde",d:"Pré-campanha não é opcional. Quem constrói audiência agora chega com autoridade."},
    {n:"05",t:"Invisível",d:"Mesma estética de todo político. Eleitor não distingue, não lembra, não vota."},
    {n:"06",t:"Sem dados",d:"Sem métricas, sem monitoramento. Decidir no achismo é apostar o mandato na sorte."},
  ];
  return <section style={{padding:`${mobile?60:120}px 20px`,maxWidth:1100,margin:"0 auto"}}>
    <R><Label>Diagnóstico</Label></R>
    <R d={.05}><Title>Seu candidato se reconhece aqui?</Title></R>
    <R d={.1}><Desc>Erros que vemos em <strong style={{color:"#fff",fontWeight:600}}>9 de cada 10</strong> pré-candidatos. Todos têm solução.</Desc></R>
    <div style={{display:"grid",gridTemplateColumns:mobile?"1fr":"repeat(2,1fr)",gap:12}}>
      {items.map((x,i)=><R key={i} d={i*.04}><div style={{padding:mobile?"24px 20px":"36px 32px",border:"1px solid rgba(255,255,255,.04)",background:"var(--bg)"}}>
        <span style={{fontFamily:"var(--m)",fontSize:11,color:"var(--c)"}}>{x.n}</span>
        <h3 style={{fontFamily:"var(--f)",fontSize:17,fontWeight:700,margin:"12px 0 8px"}}>{x.t}</h3>
        <p style={{fontFamily:"var(--f)",fontSize:13,fontWeight:300,lineHeight:1.65,color:"rgba(255,255,255,.3)"}}>{x.d}</p>
      </div></R>)}
    </div>
  </section>;
}

/* ══════════════ ANTES / DEPOIS ══════════════ */
function BeforeAfter(){
  const w=useW();const mobile=w<768;
  const before=["Perfil sem identidade","Posts genéricos","Sem tráfego pago","Sem monitoramento","Comunicação reativa"];
  const after=["Marca política forte","Conteúdo diário com propósito","Tráfego segmentado","Métricas em tempo real","Comunicação blindada"];
  return <section style={{padding:`${mobile?60:120}px 20px`,maxWidth:1100,margin:"0 auto"}}>
    <R><Label>Transformação</Label></R>
    <R d={.05}><Title>Antes vs. <span style={{fontStyle:"italic",fontWeight:400,color:"var(--c)"}}>depois de nós.</span></Title></R>
    <div style={{display:"grid",gridTemplateColumns:mobile?"1fr":"1fr 1fr",gap:12,marginTop:32}}>
      <R d={.1}><div style={{padding:mobile?"24px 20px":"40px 36px",border:"1px solid rgba(255,255,255,.05)"}}>
        <div style={{fontFamily:"var(--m)",fontSize:10,color:"var(--dim)",letterSpacing:".12em",textTransform:"uppercase",marginBottom:24}}>Sem a FlowLinker</div>
        {before.map((t,i)=><div key={i} style={{display:"flex",gap:12,marginBottom:14,alignItems:"center"}}><span style={{fontFamily:"var(--m)",fontSize:12,color:"rgba(255,255,255,.12)"}}>✕</span><span style={{fontFamily:"var(--f)",fontSize:14,fontWeight:300,color:"rgba(255,255,255,.28)"}}>{t}</span></div>)}
      </div></R>
      <R d={.15}><div style={{padding:mobile?"24px 20px":"40px 36px",border:"1px solid rgba(91,45,142,.1)",background:"rgba(91,45,142,.02)"}}>
        <div style={{fontFamily:"var(--m)",fontSize:10,color:"var(--c)",letterSpacing:".12em",textTransform:"uppercase",marginBottom:24}}>Com a FlowLinker</div>
        {after.map((t,i)=><div key={i} style={{display:"flex",gap:12,marginBottom:14,alignItems:"center"}}><span style={{fontFamily:"var(--m)",fontSize:12,color:"var(--c)"}}>—</span><span style={{fontFamily:"var(--f)",fontSize:14,fontWeight:500,color:"rgba(255,255,255,.65)"}}>{t}</span></div>)}
      </div></R>
    </div>
  </section>;
}

/* ══════════════ SERVIÇOS ══════════════ */
function Servicos(){
  const w=useW();const mobile=w<768;
  const [a,sA]=useState(mobile?-1:0);
  const items=[
    {t:"Estratégia de Campanha",d:"Planejamento completo. Narrativa, posicionamento, calendário editorial e metas baseadas em dados."},
    {t:"Tráfego Pago Eleitoral",d:"Meta Ads, Google Ads e TikTok Ads com segmentação cirúrgica por região. Cada real tem retorno medido."},
    {t:"FlowLinker — Distribuição",d:"Compartilhamento em escala: grupos, DMs de seguidores de adversários, viralização controlada."},
    {t:"Conteúdo que Converte",d:"Carrosséis, Reels, Stories e roteiros sob medida para gerar reconhecimento e intenção de voto."},
    {t:"IA Dentro da Lei",d:"Inteligência artificial com rotulagem conforme Resolução TSE 23.757/2026. Sem risco jurídico."},
    {t:"Gestão de Crise",d:"Monitoramento contínuo e resposta rápida. Protegemos a imagem antes do dano escalar."},
  ];
  return <section id="servicos" style={{padding:`${mobile?60:120}px 20px`,maxWidth:1100,margin:"0 auto"}}>
    <R><Label>Serviços</Label></R>
    <R d={.05}><Title>Arsenal completo <span style={{fontStyle:"italic",fontWeight:400,color:"var(--c)"}}>para eleger.</span></Title></R>
    <div style={{marginTop:32}}>
      {items.map((s,i)=><R key={i} d={i*.03}>
        <div onClick={()=>sA(a===i?-1:i)} style={{borderBottom:"1px solid rgba(255,255,255,.05)",padding:"18px 0",WebkitTapHighlightColor:"transparent",cursor:"pointer"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div style={{display:"flex",gap:14,alignItems:"baseline"}}>
              <span style={{fontFamily:"var(--m)",fontSize:10,color:a===i?"var(--c)":"var(--dim)"}}>{String(i+1).padStart(2,"0")}</span>
              <span style={{fontFamily:"var(--f)",fontSize:mobile?15:17,fontWeight:a===i?700:400,color:a===i?"#fff":"rgba(255,255,255,.35)",transition:"all .3s"}}>{s.t}</span>
            </div>
            <span style={{fontFamily:"var(--m)",fontSize:16,color:a===i?"var(--c)":"rgba(255,255,255,.08)",transform:a===i?"rotate(45deg)":"none",transition:"all .3s",display:"inline-block",flexShrink:0,marginLeft:8}}>+</span>
          </div>
          <div style={{maxHeight:a===i?160:0,overflow:"hidden",transition:"max-height .4s cubic-bezier(.16,1,.3,1)"}}>
            <p style={{fontFamily:"var(--f)",fontSize:13,fontWeight:300,lineHeight:1.7,color:"rgba(255,255,255,.35)",padding:"12px 0 4px 36px"}}>{s.d}</p>
          </div>
        </div>
      </R>)}
    </div>
  </section>;
}

/* ══════════════ MÉTODO ══════════════ */
function Metodo(){
  const w=useW();const mobile=w<768;
  const phases=[{n:"01",t:"Diagnóstico",p:"Sem 1–2",d:"Auditoria: perfil, concorrentes, região e eleitor-alvo."},{n:"02",t:"Arquitetura",p:"Sem 3–4",d:"Narrativa, identidade, calendário e plano de tráfego."},{n:"03",t:"Execução",p:"Contínuo",d:"Produção diária, anúncios, FlowLinker e métricas."},{n:"04",t:"Eleição",p:"45 dias finais",d:"Mobilização total, crise, agenda e operação de guerra."}];
  return <section id="metodo" style={{padding:`${mobile?60:120}px 20px`,maxWidth:1100,margin:"0 auto"}}>
    <R><Label>Método</Label></R>
    <R d={.05}><Title>Do zero ao mandato <span style={{fontStyle:"italic",fontWeight:400,color:"var(--c)"}}>em 4 fases.</span></Title></R>
    <div style={{display:"grid",gridTemplateColumns:mobile?"1fr 1fr":"repeat(4,1fr)",gap:12,marginTop:40}}>
      {phases.map((p,i)=><R key={i} d={i*.06}><div style={{padding:mobile?"24px 16px":"40px 24px",border:"1px solid rgba(255,255,255,.04)",background:"var(--bg)",height:"100%"}}>
        <div style={{fontFamily:"var(--f)",fontSize:mobile?32:48,fontWeight:800,color:"rgba(91,45,142,.06)",lineHeight:1,marginBottom:12}}>{p.n}</div>
        <div style={{fontFamily:"var(--m)",fontSize:9,color:"var(--c)",letterSpacing:".12em",textTransform:"uppercase",marginBottom:10}}>{p.p}</div>
        <h3 style={{fontFamily:"var(--f)",fontSize:mobile?15:18,fontWeight:700,marginBottom:8}}>{p.t}</h3>
        <p style={{fontFamily:"var(--f)",fontSize:12,fontWeight:300,lineHeight:1.65,color:"rgba(255,255,255,.3)"}}>{p.d}</p>
      </div></R>)}
    </div>
  </section>;
}

/* ══════════════ LEGISLAÇÃO ══════════════ */
function Legislacao(){
  const w=useW();const mobile=w<768;
  const List=({items,color})=>items.map((t,i)=><div key={i} style={{display:"flex",gap:10,marginBottom:12,alignItems:"baseline"}}><span style={{fontFamily:"var(--m)",fontSize:11,color,flexShrink:0}}>—</span><span style={{fontFamily:"var(--f)",fontSize:13,fontWeight:300,lineHeight:1.6,color:"rgba(255,255,255,.45)"}}>{t}</span></div>);
  return <section id="legislacao" style={{padding:`${mobile?60:120}px 20px`,maxWidth:1100,margin:"0 auto"}}>
    <R><Label>TSE 2026</Label></R>
    <R d={.05}><Title>IA nas eleições: <span style={{fontStyle:"italic",fontWeight:400,color:"var(--c)"}}>o que muda.</span></Title></R>
    <R d={.1}><Desc>Quem não domina as regras <strong style={{color:"#fff",fontWeight:600}}>arrisca o mandato</strong>. Nós protegemos seu candidato.</Desc></R>
    <div style={{display:"grid",gridTemplateColumns:mobile?"1fr":"1fr 1fr",gap:12}}>
      <R d={.1}><div style={{padding:mobile?"24px 20px":"40px",border:"1px solid rgba(34,197,94,.08)"}}>
        <div style={{fontFamily:"var(--f)",fontSize:12,fontWeight:700,color:"#22c55e",letterSpacing:".08em",textTransform:"uppercase",marginBottom:24}}>Permitido</div>
        <List items={["Vídeos e imagens gerados por IA (com rotulagem)","Chatbots identificados como automação","Monitoramento e análise de tendências","Dublagem sintética rotulada","Menção a candidatura na pré-campanha"]} color="#22c55e"/>
      </div></R>
      <R d={.15}><div style={{padding:mobile?"24px 20px":"40px",border:"1px solid rgba(91,45,142,.08)"}}>
        <div style={{fontFamily:"var(--f)",fontSize:12,fontWeight:700,color:"var(--c)",letterSpacing:".08em",textTransform:"uppercase",marginBottom:24}}>Proibido</div>
        <List items={["Deepfakes sem rotulagem","IA com voz/imagem nos 3 dias antes da eleição","Plataformas recomendando candidatos","Nudez ou violência política via IA","Republicar conteúdo removido pelo TSE"]} color="var(--c)"/>
      </div></R>
    </div>
    <R d={.2}><div style={{textAlign:"center",marginTop:36}}><Btn>Consultoria sobre IA + TSE</Btn></div></R>
  </section>;
}

/* ══════════════ DEPOIMENTOS ══════════════ */
function Depoimentos(){
  const w=useW();const mobile=w<768;
  const items=[
    {q:"Em 90 dias, o candidato saiu do zero para referência absoluta na região. Tráfego e conteúdo transformaram tudo.",a:"Coordenador de campanha",t:"Eleito — 2º mais votado"},
    {q:"FlowLinker foi divisor de águas. Alcance massivo com investimento mínimo.",a:"Assessor parlamentar",t:"Eleito — de suplente a titular"},
    {q:"Cada centavo rastreado. Resultado mensurável do primeiro ao último dia.",a:"Candidato a Deputado Federal",t:"Eleito — maior votação da região"},
  ];
  return <section style={{padding:`${mobile?60:120}px 20px`,maxWidth:1100,margin:"0 auto",borderTop:"1px solid rgba(255,255,255,.04)"}}>
    <R><Label>Referências</Label></R>
    <R d={.05}><Title>Quem trabalhou com a gente, <span style={{fontStyle:"italic",fontWeight:400,color:"var(--c)"}}>venceu.</span></Title></R>
    <div style={{display:"grid",gridTemplateColumns:mobile?"1fr":"repeat(3,1fr)",gap:12,marginTop:32}}>
      {items.map((x,i)=><R key={i} d={i*.06}><div style={{padding:mobile?"24px 20px":"36px 28px",border:"1px solid rgba(255,255,255,.04)",display:"flex",flexDirection:"column",justifyContent:"space-between",height:"100%"}}>
        <p style={{fontFamily:"var(--f)",fontSize:14,fontWeight:300,lineHeight:1.7,color:"rgba(255,255,255,.5)",fontStyle:"italic",marginBottom:28}}>"{x.q}"</p>
        <div><p style={{fontFamily:"var(--f)",fontSize:12,fontWeight:500,color:"rgba(255,255,255,.25)",marginBottom:8}}>{x.a}</p>
        <span style={{fontFamily:"var(--m)",fontSize:9,letterSpacing:".08em",textTransform:"uppercase",color:"var(--c)",padding:"4px 10px",background:"rgba(91,45,142,.08)"}}>{x.t}</span></div>
      </div></R>)}
    </div>
  </section>;
}

/* ══════════════ PACOTES ══════════════ */
function Pacotes(){
  const w=useW();const mobile=w<768;
  const plans=[
    {n:"Suporte",s:"Assessoria Pontual",f:false,i:["Consultoria mensal (2 reuniões)","Auditoria de perfil","Planejamento de pauta","Orientação TSE e IA","Relatório mensal","Suporte via WhatsApp"]},
    {n:"Estratégia",s:"Gestão Completa",f:true,i:["Tudo do Suporte","Gestão de Instagram, TikTok e Facebook","12–16 peças criativas/mês","Stories diários","Tráfego pago — Meta Ads","FlowLinker em escala","Monitoramento de concorrentes","Relatórios semanais"]},
    {n:"Eleição Total",s:"Operação 360°",f:false,i:["Tudo do Estratégia","Produção audiovisual completa","Gestão de crise 24h","IA estratégica dentro da lei","WhatsApp segmentado","SEO local","Treinamento de oratória","Horário eleitoral gratuito"]},
  ];
  return <section id="pacotes" style={{padding:`${mobile?60:120}px 20px`,maxWidth:1100,margin:"0 auto"}}>
    <R><Label>Investimento</Label></R>
    <R d={.05}><Title>Três caminhos. <span style={{fontStyle:"italic",fontWeight:400,color:"var(--c)"}}>Um objetivo.</span></Title></R>
    <R d={.08}><p style={{fontFamily:"var(--f)",fontSize:13,fontWeight:300,color:"rgba(255,255,255,.28)",marginBottom:36}}>Valores sob consulta.</p></R>
    <div style={{display:"grid",gridTemplateColumns:mobile?"1fr":"repeat(3,1fr)",gap:12}}>
      {plans.map((p,i)=><R key={i} d={i*.06}><div style={{padding:mobile?"28px 20px":"48px 32px",display:"flex",flexDirection:"column",height:"100%",border:p.f?"2px solid rgba(91,45,142,.2)":"1px solid rgba(255,255,255,.04)",background:p.f?"rgba(91,45,142,.02)":"var(--bg)"}}>
        {p.f&&<span style={{fontFamily:"var(--m)",fontSize:9,letterSpacing:".15em",color:"var(--c)",textTransform:"uppercase",marginBottom:12}}>Mais procurado</span>}
        <h3 style={{fontFamily:"var(--f)",fontSize:mobile?24:30,fontWeight:800,letterSpacing:"-.02em"}}>{p.n}</h3>
        <span style={{fontFamily:"var(--m)",fontSize:10,color:"var(--dim)",letterSpacing:".08em",textTransform:"uppercase",marginBottom:24}}>{p.s}</span>
        <div style={{flex:1}}>{p.i.map((x,j)=><div key={j} style={{display:"flex",gap:10,marginBottom:11,alignItems:"baseline"}}><span style={{fontFamily:"var(--m)",fontSize:9,color:p.f?"var(--c)":"rgba(255,255,255,.1)"}}>—</span><span style={{fontFamily:"var(--f)",fontSize:12,fontWeight:300,color:"rgba(255,255,255,.4)"}}>{x}</span></div>)}</div>
        <div style={{marginTop:28}}><Btn ghost={!p.f} full>Consultar</Btn></div>
      </div></R>)}
    </div>
  </section>;
}

/* ══════════════ CTA + FOOTER ══════════════ */
function CTA(){
  const w=useW();const mobile=w<768;
  return <section style={{position:"relative",padding:`${mobile?100:180}px 20px`,textAlign:"center",overflow:"hidden",background:"linear-gradient(180deg,var(--bg),#0d0818)"}}>
    <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",fontFamily:"var(--f)",fontSize:"clamp(80px,20vw,280px)",fontWeight:900,color:"rgba(91,45,142,.03)",pointerEvents:"none",lineHeight:1}}>2026</div>
    <div style={{position:"relative",zIndex:10}}>
      <R><Title><span style={{display:"block"}}>A eleição já começou.</span><span style={{fontStyle:"italic",fontWeight:400,color:"var(--c)"}}>E o seu candidato?</span></Title></R>
      <R d={.1}><p style={{fontFamily:"var(--f)",fontSize:15,fontWeight:300,lineHeight:1.7,color:"rgba(255,255,255,.3)",maxWidth:480,margin:"0 auto 28px"}}>Cada dia sem estratégia é um dia que o adversário avança.</p></R>
      <R d={.2}><Btn full={mobile}>Agendar sessão gratuita</Btn></R>
      <R d={.3}><p style={{fontFamily:"var(--m)",fontSize:9,letterSpacing:".15em",color:"rgba(255,255,255,.1)",textTransform:"uppercase",marginTop:36}}>Máximo 5 candidatos por ciclo</p></R>
    </div>
  </section>;
}

function Footer(){const w=useW();const mobile=w<768;return <footer style={{padding:`20px 20px ${mobile?80:20}px`,borderTop:"1px solid rgba(255,255,255,.03)",display:"flex",flexDirection:mobile?"column":"row",justifyContent:"space-between",alignItems:mobile?"flex-start":"center",gap:10}}><img src={LOGO_SRC} alt="FlowLinker" style={{height:14,opacity:.5}}/><span style={{fontFamily:"var(--m)",fontSize:9,color:"rgba(255,255,255,.1)"}}>© 2026 — Não configura propaganda eleitoral.</span></footer>}

/* ══════════════ LEADS + MODAL + ADMIN ══════════════ */
function useLeads(){const[l,s]=useState([]);return{leads:l,addLead:x=>s(p=>[...p,{...x,id:Date.now(),date:new Date().toISOString()}]),clearLeads:()=>{if(confirm("Apagar todos os leads?"))s([])}}}

function Modal({open,onClose,onSubmit}){
  const[fd,sF]=useState({name:"",whatsapp:"",isCandidate:"Sim",state:"",role:""});
  if(!open)return null;
  const sub=e=>{e.preventDefault();onSubmit(fd);onClose();sF({name:"",whatsapp:"",isCandidate:"Sim",state:"",role:""});alert("Enviado! Entraremos em contato.")};
  const inp={width:"100%",padding:"14px 16px",border:"1px solid rgba(255,255,255,.08)",background:"rgba(255,255,255,.02)",color:"#fff",fontFamily:"var(--f)",fontSize:14,outline:"none",borderRadius:0,WebkitAppearance:"none"};
  return <div style={{position:"fixed",inset:0,zIndex:9999,display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(0,0,0,.88)",backdropFilter:"blur(12px)",padding:16}}>
    <div style={{background:"var(--bg)",border:"1px solid rgba(255,255,255,.06)",padding:"32px 24px",width:"100%",maxWidth:440,position:"relative",maxHeight:"90vh",overflowY:"auto"}}>
      <button onClick={onClose} style={{position:"absolute",top:12,right:16,background:"transparent",border:"none",color:"rgba(255,255,255,.3)",fontSize:28,padding:4}}>×</button>
      <Label>Sessão Estratégica</Label>
      <h3 style={{fontFamily:"var(--f)",fontSize:20,fontWeight:700,marginBottom:24}}>Agende sua sessão gratuita</h3>
      <form onSubmit={sub} style={{display:"flex",flexDirection:"column",gap:12}}>
        <input required placeholder="Nome completo" value={fd.name} onChange={e=>sF({...fd,name:e.target.value})} style={inp}/>
        <input required placeholder="WhatsApp com DDD" value={fd.whatsapp} onChange={e=>sF({...fd,whatsapp:e.target.value})} style={inp} type="tel" inputMode="tel"/>
        <select required value={fd.isCandidate} onChange={e=>sF({...fd,isCandidate:e.target.value})} style={inp}><option value="Sim">Sou Candidato</option><option value="Não">Assessor / Equipe</option></select>
        {fd.isCandidate==="Não"&&<input required placeholder="Seu cargo" value={fd.role} onChange={e=>sF({...fd,role:e.target.value})} style={inp}/>}
        <input required placeholder="Estado (SP, RJ...)" value={fd.state} onChange={e=>sF({...fd,state:e.target.value})} style={inp} maxLength={2}/>
        <button type="submit" style={{background:"var(--c)",color:"#fff",padding:16,border:"none",fontFamily:"var(--f)",fontWeight:700,fontSize:14,textTransform:"uppercase",marginTop:4}}>Enviar e agendar</button>
      </form>
    </div>
  </div>;
}

function Admin({open,onClose,leads,onClear}){
  const w=useW();const mobile=w<768;
  const[ok,sOk]=useState(false);const[em,sEm]=useState("");const[pw,sPw]=useState("");const[err,sErr]=useState("");
  useEffect(()=>{if(!open){sOk(false);sEm("");sPw("");sErr("")}},[open]);
  if(!open)return null;
  const login=e=>{e.preventDefault();if(em.trim().toLowerCase()==="contato@marketingpolitico.com.br"&&pw==="Viverdedrop@5")sOk(true);else{sErr("Credenciais incorretas.");sPw("")}};
  const inp={width:"100%",padding:"14px 16px",border:"1px solid rgba(255,255,255,.08)",background:"rgba(255,255,255,.02)",color:"#fff",fontFamily:"var(--f)",fontSize:14,outline:"none",borderRadius:0,WebkitAppearance:"none"};

  if(!ok) return <div style={{position:"fixed",inset:0,zIndex:10000,background:"rgba(0,0,0,.92)",backdropFilter:"blur(16px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
    <div style={{background:"var(--bg)",border:"1px solid rgba(255,255,255,.06)",padding:"36px 24px",width:"100%",maxWidth:400,position:"relative"}}>
      <button onClick={onClose} style={{position:"absolute",top:12,right:16,background:"transparent",border:"none",color:"rgba(255,255,255,.3)",fontSize:24,padding:4}}>×</button>
      <Label>Acesso Restrito</Label>
      <h3 style={{fontFamily:"var(--f)",fontSize:20,fontWeight:700,marginBottom:20}}>Painel Admin</h3>
      <form onSubmit={login} style={{display:"flex",flexDirection:"column",gap:12}}>
        <input type="email" required placeholder="E-mail" value={em} onChange={e=>{sEm(e.target.value);sErr("")}} style={inp} autoFocus/>
        <input type="password" required placeholder="Senha" value={pw} onChange={e=>{sPw(e.target.value);sErr("")}} style={inp}/>
        {err&&<div style={{fontFamily:"var(--f)",fontSize:13,color:"var(--c)",padding:12,background:"rgba(91,45,142,.06)",border:"1px solid rgba(91,45,142,.12)"}}>! {err}</div>}
        <button type="submit" style={{background:"var(--c)",color:"#fff",padding:16,border:"none",fontFamily:"var(--f)",fontWeight:700,fontSize:14,textTransform:"uppercase"}}>Entrar</button>
      </form>
    </div>
  </div>;

  return <div style={{position:"fixed",inset:0,zIndex:10000,background:"var(--bg)",overflowY:"auto",padding:"20px 16px"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12,marginBottom:24}}>
      <div><h2 style={{fontFamily:"var(--f)",fontSize:22,fontWeight:800}}>Leads ({leads.length})</h2></div>
      <div style={{display:"flex",gap:8}}><button onClick={onClear} style={{background:"transparent",color:"var(--c)",border:"1px solid rgba(91,45,142,.2)",padding:"8px 14px",fontFamily:"var(--m)",fontSize:10,textTransform:"uppercase"}}>Apagar</button><button onClick={()=>{sOk(false);onClose()}} style={{background:"rgba(255,255,255,.04)",color:"#fff",border:"1px solid rgba(255,255,255,.06)",padding:"8px 14px",fontFamily:"var(--m)",fontSize:10,textTransform:"uppercase"}}>Sair</button></div>
    </div>
    {leads.length===0?<p style={{fontFamily:"var(--f)",fontSize:14,color:"rgba(255,255,255,.2)",textAlign:"center",padding:"40px 0"}}>Nenhum lead.</p>
    :leads.map(l=><div key={l.id} style={{padding:"16px 0",borderBottom:"1px solid rgba(255,255,255,.03)"}}>
      <div style={{fontFamily:"var(--f)",fontSize:15,fontWeight:600}}>{l.name}</div>
      <div style={{fontFamily:"var(--m)",fontSize:11,color:"var(--dim)",marginTop:4}}>{l.whatsapp} · {l.state}{l.role?` · ${l.role}`:""}</div>
      <div style={{display:"flex",gap:8,marginTop:6,alignItems:"center"}}>
        <span style={{fontFamily:"var(--m)",fontSize:9,padding:"3px 8px",background:l.isCandidate==="Sim"?"rgba(34,197,94,.08)":"rgba(255,255,255,.04)",color:l.isCandidate==="Sim"?"#22c55e":"var(--dim)"}}>{l.isCandidate==="Sim"?"Candidato":"Assessor"}</span>
        <span style={{fontFamily:"var(--m)",fontSize:9,color:"rgba(255,255,255,.15)"}}>{new Date(l.date).toLocaleDateString()}</span>
      </div>
    </div>)}
  </div>;
}

/* ══════════════ APP ══════════════ */
export default function App(){
  const{leads,addLead,clearLeads}=useLeads();const[modal,sM]=useState(false);const[admin,sA]=useState(false);
  useEffect(()=>{const o=()=>sM(true);window.addEventListener("openContactModal",o);const k=e=>{if(e.ctrlKey&&e.shiftKey&&(e.key==="a"||e.key==="A"))sA(true)};window.addEventListener("keydown",k);return()=>{window.removeEventListener("openContactModal",o);window.removeEventListener("keydown",k)}},[]);
  return <div style={{background:"var(--bg)",color:"#fff",minHeight:"100vh"}}>
    <Styles/><Cursor/><Progress/><TopBar/><Nav/>
    <Hero/>
    <Marquee text="ESTRATÉGIA DIGITAL   ·   TRÁFEGO PAGO   ·   FLOWLINKER   ·   IA DENTRO DA LEI   ·   +47 CAMPANHAS   ·   CONTEÚDO QUE ELEGE"/>
    <Numbers/><Diagnostico/><BeforeAfter/>
    <Marquee text="PRÉ-CAMPANHA   ·   REELS   ·   CARROSSÉIS   ·   STORIES   ·   WHATSAPP   ·   META ADS   ·   TIKTOK ADS   ·   GESTÃO DE CRISE"/>
    <Servicos/><Metodo/><Legislacao/><Depoimentos/><Pacotes/><CTA/><Footer/>
    <Modal open={modal} onClose={()=>sM(false)} onSubmit={addLead}/>
    <Admin open={admin} onClose={()=>sA(false)} leads={leads} onClear={clearLeads}/>
    <button onClick={()=>sA(true)} style={{position:"fixed",bottom:14,right:14,background:"transparent",border:"none",color:"rgba(255,255,255,.03)",fontSize:9,zIndex:999}}>A</button>
  </div>;
}
