import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

const BLUE = "#2E5BFF";
const LIME = "#CCFF00";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:ital,wght@0,300;0,400;0,500;0,700;1,400&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
.pf{font-family:'IBM Plex Sans',system-ui,sans-serif;background:#050505;color:#e2e8f0;overflow-x:hidden}
.mono{font-family:'JetBrains Mono','Courier New',monospace}
@keyframes pulse-dot{0%,100%{box-shadow:0 0 0 0 rgba(0,230,100,.6)}60%{box-shadow:0 0 0 8px rgba(0,230,100,0)}}
@keyframes blink{0%,49%{opacity:1}50%,100%{opacity:0}}
@keyframes float-y{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
.glass{background:rgba(255,255,255,.025);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.07);transition:border-color .3s,box-shadow .3s}
.glass:hover{border-color:rgba(46,91,255,.35)!important;box-shadow:0 0 30px rgba(46,91,255,.12),inset 0 0 30px rgba(46,91,255,.03)!important}
.skill-cell:hover{border-color:rgba(204,255,0,.4)!important;box-shadow:0 0 25px rgba(204,255,0,.12),inset 0 0 20px rgba(204,255,0,.03)!important}
.project-card .p-overlay{opacity:0;transition:opacity .35s}
.project-card:hover .p-overlay{opacity:1}
.project-card .p-btn{opacity:0;transform:translateY(8px);transition:opacity .35s,transform .35s}
.project-card:hover .p-btn{opacity:1;transform:translateY(0)}
.nav-link{position:relative;color:rgba(226,232,240,.55);font-size:12px;letter-spacing:.08em;transition:color .2s;cursor:pointer}
.nav-link::after{content:'';position:absolute;bottom:-4px;left:0;width:0;height:1px;background:#2E5BFF;transition:width .3s}
.nav-link:hover{color:#e2e8f0}
.nav-link:hover::after{width:100%}
::-webkit-scrollbar{width:3px}
::-webkit-scrollbar-track{background:#050505}
::-webkit-scrollbar-thumb{background:#2E5BFF;border-radius:2px}
`;

const ME = {
  name:"Shakib Sulary",
  location:"Uttara, Dhaka",
  phone:"+880 1792032479",
  email:"sakibsulery@gmail.com",
  linkedin:"https://linkedin.com",
  about:"Recent EEE Graduate with hands-on experience in industrial automation, power systems, and circuit design. Proven project development skills demonstrated through builds like an Autonomous Trolley and Arduino Drone. Excellent leadership and communication abilities. Eager to contribute technical skills to a challenging engineering environment.",
  university:"Khwaja Yunus Ali University",
  dept:"Dept. of Electrical and Electronic Engineering",
  degree:"B.Sc. in Engineering (EEE)",
  duration:"2020 – 2024",
  cgpa:"3.25 / 4.00",
};

const SKILLS = [
  { id:1, title:"Industrial Automation & PLC",  icon:"⬡", desc:"PLC programming, VFD, HMI — TICI certified training", wide:true,  accent:LIME },
  { id:2, title:"MATLAB / Simulink",            icon:"◈", desc:"Power systems modelling & CC-CV simulation",           wide:false, accent:BLUE },
  { id:3, title:"KiCad — PCB Design",           icon:"◻", desc:"Schematic capture & PCB layout workflow",              wide:false, accent:LIME },
  { id:4, title:"Arduino & Embedded Firmware",  icon:"{ }",desc:"Arduino Uno, MPU6050, flight control & BLDC motors",  wide:true,  accent:BLUE },
  { id:5, title:"Proteus Simulation",           icon:"∿", desc:"Virtual prototyping & circuit validation",             wide:false, accent:LIME },
  { id:6, title:"Jetson Nano & Lidar",          icon:"◎", desc:"Edge-AI processing, obstacle avoidance logic",         wide:false, accent:BLUE },
  { id:7, title:"Power Systems",                icon:"⚡", desc:"Transformers, generators, motors — hands-on maintenance",wide:false,accent:LIME },
  { id:8, title:"BLDC Motors & Drones",         icon:"▣", desc:"Quadcopter build, ESC tuning, gyro stabilisation",    wide:false, accent:BLUE },
];

const PROJECTS = [
  {
    id:1,
    title:"EV Charging Infrastructure",
    type:"Thesis — Power Systems",
    year:"2024",
    desc:"Designed and simulated a 6.35 kW fast charger using a high-frequency inverter with resonant tuning. Charging methodology: CC-CV (Constant Current & Constant Voltage), fully validated via MATLAB/Simulink.",
    tags:["MATLAB","Simulink","HF Inverter","CC-CV","Power Electronics"],
  },
  {
    id:2,
    title:"Arduino Based Quadcopter Drone",
    type:"Embedded Systems / Robotics",
    year:"2023",
    desc:"Built a fully functional quadcopter using an Arduino Uno and MPU6050 gyroscope with BLDC motors. Developed the complete flight control system with sensor feedback integration for stable flight.",
    tags:["Arduino Uno","MPU6050","BLDC Motors","C++","Flight Control"],
  },
  {
    id:3,
    title:"Autonomous Trolley",
    type:"Robotics / Computer Vision",
    year:"2023",
    desc:"Designed a self-driving trolley using Lidar technology and a Jetson Nano edge-AI board. Programmed real-time obstacle avoidance logic to process and respond to Lidar sensor data on the fly.",
    tags:["Jetson Nano","Lidar","Python","Obstacle Avoidance","Edge AI"],
  },
];

const TIMELINE = [
  {
    id:1,
    role:"Industrial Intern",
    org:"Training Institute for Chemical Industries (TICI), Narsingdi",
    year:"Internship",
    desc:"Hands-on maintenance and inspection of transformers, generators, and motors. Programmed PLC systems and analysed industrial safety protocols and control system hierarchies.",
    accent:BLUE,
  },
  {
    id:2,
    role:"Dean's Recognition Award  ·  Best Project Award",
    org:"Khwaja Yunus Ali University",
    year:"Awards",
    desc:"Received the Dean's Recognition Award for academic excellence and the Best Project Award for outstanding project development throughout the B.Sc. programme.",
    accent:LIME,
  },
  {
    id:3,
    role:"Member — KYAU Robotics Club",
    org:"Khwaja Yunus Ali University",
    year:"2020–2024",
    desc:"Active participant in robotics competitions and hardware workshops, contributing to drone and autonomous systems projects across multiple academic years.",
    accent:BLUE,
  },
  {
    id:4,
    role:"Data Volunteer",
    org:"Livestock & Dairy Development Project (LDDP)",
    year:"Volunteering",
    desc:"Collected and verified field data for local farmers to assist the government in accurate funding distribution across rural farming communities.",
    accent:LIME,
  },
  {
    id:5,
    role:"Census Enumerator",
    org:"Population and Housing Census",
    year:"Volunteering",
    desc:"Contributed to national data collection as a trained census enumerator, covering assigned districts with accuracy and diligence.",
    accent:BLUE,
  },
];

const CERTS = [
  { title:"Operations Research (1): Models and Applications", issuer:"Coursera", accent:BLUE },
  { title:"30-Day PLC, VFD & HMI — Industrial Automation", issuer:"Gobeshona Learning", accent:LIME },
];

const TERMINAL_LINES = [
  "$ system.init()  ————————  PORTFOLIO OS v2.1.0",
  "$ profile.load(\"Shakib Sulary — EEE\")  ——  OK",
  "$ skills.map()  —  PLC · MATLAB · Arduino · Lidar",
  "$ projects.mount()  ———————  3 systems online",
  "$ awards.list()  ——  Dean's Award · Best Project",
  "$ status.set(AVAILABLE_FOR_INNOVATION)  ✓",
];

/* ─── GridBackground ─────────────────────────────────── */
function GridBG() {
  return (
    <div style={{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",overflow:"hidden"}}>
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="sg" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#2E5BFF" strokeWidth="0.25" opacity="0.5"/>
          </pattern>
          <pattern id="bgp" width="120" height="120" patternUnits="userSpaceOnUse">
            <rect width="120" height="120" fill="url(#sg)"/>
            <path d="M 120 0 L 0 0 0 120" fill="none" stroke="#2E5BFF" strokeWidth="0.6" opacity="0.45"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bgp)" opacity="0.3"/>
      </svg>
      <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 80% 80% at 50% 50%, transparent 30%, #050505 100%)"}}/>
      <div style={{position:"absolute",bottom:0,left:0,right:0,height:"40%",background:"linear-gradient(to top, #050505, transparent)"}}/>
    </div>
  );
}

/* ─── Cursor Glow ────────────────────────────────────── */
function CursorGlow({ x, y }) {
  return (
    <div style={{
      position:"fixed",left:x-250,top:y-250,width:500,height:500,
      borderRadius:"50%",
      background:"radial-gradient(circle, rgba(46,91,255,.055) 0%, transparent 65%)",
      pointerEvents:"none",zIndex:1,
      transition:"left .12s ease-out, top .12s ease-out",
    }}/>
  );
}

/* ─── Terminal ───────────────────────────────────────── */
function Terminal({ lines, complete }) {
  return (
    <div className="glass mono" style={{
      borderRadius:10,padding:"18px 22px",fontSize:12.5,lineHeight:2,
      border:`1px solid rgba(46,91,255,.22)`,maxWidth:560,
      boxShadow:`0 0 40px rgba(46,91,255,.08)`,
    }}>
      <div style={{display:"flex",gap:6,marginBottom:14,alignItems:"center"}}>
        {["#FF5F57","#FEBC2E","#28C840"].map((c,i)=>(
          <div key={i} style={{width:10,height:10,borderRadius:"50%",background:c}}/>
        ))}
        <span style={{marginLeft:10,fontSize:10.5,color:"rgba(226,232,240,.3)",letterSpacing:".12em"}}>
          PORTFOLIO_OS — bash — 80×24
        </span>
      </div>
      {lines.map((line, i) => (
        <div key={i} style={{color:i===lines.length-1?LIME:"rgba(226,232,240,.7)",letterSpacing:".02em"}}>
          {line}
          {i===lines.length-1 && !complete && (
            <span style={{animation:"blink 1s step-end infinite",marginLeft:3,color:LIME}}>█</span>
          )}
        </div>
      ))}
    </div>
  );
}

/* ─── Navbar ─────────────────────────────────────────── */
function Nav() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({behavior:"smooth"});
  return (
    <motion.nav
      initial={{y:-70,opacity:0}} animate={{y:0,opacity:1}}
      transition={{duration:.7,ease:"easeOut"}}
      style={{
        position:"fixed",top:0,left:0,right:0,zIndex:200,
        display:"flex",alignItems:"center",justifyContent:"space-between",
        padding:"0 48px",height:58,
        background:"rgba(5,5,5,.88)",
        backdropFilter:"blur(24px)",
        borderBottom:"1px solid rgba(255,255,255,.045)",
      }}
    >
      <div className="mono" style={{color:BLUE,fontSize:14,fontWeight:700,letterSpacing:".04em"}}>
        //<span style={{color:"rgba(226,232,240,.5)"}}> Shakib</span><span style={{color:LIME}}>·</span>EEE
      </div>
      <div style={{display:"flex",gap:28}}>
        {["skills","projects","experience","contact"].map(s=>(
          <span key={s} className="nav-link mono" onClick={()=>go(s)}>{s}</span>
        ))}
      </div>
      <div style={{display:"flex",alignItems:"center",gap:7}}>
        <div style={{width:7,height:7,borderRadius:"50%",background:"#00E664",animation:"pulse-dot 2.2s infinite"}}/>
        <span className="mono" style={{fontSize:10.5,color:"#00E664",letterSpacing:".12em"}}>AVAILABLE</span>
      </div>
    </motion.nav>
  );
}

/* ─── Section Label ──────────────────────────────────── */
function SectionLabel({ num, label }) {
  return (
    <motion.div initial={{opacity:0,x:-20}} whileInView={{opacity:1,x:0}}
      viewport={{once:true}} transition={{duration:.6}}
      style={{marginBottom:40}}>
      <div className="mono" style={{color:BLUE,fontSize:11,letterSpacing:".22em",marginBottom:10}}>
        // {num}. {label.toUpperCase()}
      </div>
      <div style={{width:40,height:1,background:`linear-gradient(to right,${BLUE},transparent)`}}/>
    </motion.div>
  );
}

/* ─── Hero ───────────────────────────────────────────── */
function Hero({ terminalLines, terminalComplete }) {
  return (
    <section style={{
      minHeight:"100vh",display:"flex",flexDirection:"column",
      justifyContent:"center",padding:"90px 60px 60px",position:"relative",zIndex:2,
    }}>
      <div style={{position:"absolute",top:"18%",right:"8%",width:440,height:440,borderRadius:"50%",
        background:`radial-gradient(circle, rgba(46,91,255,.07) 0%, transparent 70%)`,
        animation:"float-y 9s ease-in-out infinite",pointerEvents:"none"}}/>
      <div style={{position:"absolute",bottom:"18%",right:"22%",width:200,height:200,borderRadius:"50%",
        background:`radial-gradient(circle, rgba(204,255,0,.04) 0%, transparent 70%)`,
        animation:"float-y 6s ease-in-out infinite 2s",pointerEvents:"none"}}/>

      <div style={{maxWidth:980,position:"relative"}}>
        {/* Status */}
        <motion.div initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}}
          transition={{delay:.25}} style={{display:"inline-flex",alignItems:"center",gap:8,marginBottom:28}}>
          <div style={{width:8,height:8,borderRadius:"50%",background:"#00E664",animation:"pulse-dot 2s infinite"}}/>
          <span className="mono" style={{fontSize:11,color:"#00E664",letterSpacing:".18em"}}>
            AVAILABLE FOR INNOVATION
          </span>
        </motion.div>

        {/* ID tag */}
        <motion.div className="mono" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}
          transition={{delay:.35,duration:.7}}
          style={{fontSize:13,color:BLUE,letterSpacing:".18em",marginBottom:14}}>
          // Shakib Sulary — KYAU EEE '24 — Uttara, Dhaka
        </motion.div>

        {/* Headline */}
        <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}}
          transition={{delay:.45,duration:.8}}
          style={{fontSize:"clamp(36px,5.8vw,72px)",fontWeight:700,lineHeight:1.06,letterSpacing:"-.03em",marginBottom:20}}>
          <span style={{color:"#e2e8f0"}}>EEE Graduate</span>
          <br/>
          <span style={{color:BLUE}}>Power &amp; </span>
          <span style={{background:`linear-gradient(90deg, ${LIME}, #a8ff00)`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
            Automation
          </span>
          <br/>
          <span style={{color:"rgba(226,232,240,.6)"}}>Robotics Builder</span>
        </motion.h1>

        <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}
          transition={{delay:.6,duration:.7}}
          style={{fontSize:16,color:"rgba(226,232,240,.5)",maxWidth:500,lineHeight:1.8,marginBottom:28}}>
          {ME.about}
        </motion.p>

        {/* Info chips */}
        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.7}}
          style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:28}}>
          {[
            {icon:"📍", val:"Uttara, Dhaka"},
            {icon:"🎓", val:"KYAU — CGPA 3.25"},
            {icon:"📞", val:"+880 1792032479"},
          ].map(c=>(
            <div key={c.val} className="glass mono" style={{
              display:"flex",alignItems:"center",gap:7,
              padding:"7px 14px",borderRadius:6,fontSize:11.5,
              color:"rgba(226,232,240,.55)",letterSpacing:".04em",
            }}>
              <span style={{fontSize:12}}>{c.icon}</span>{c.val}
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}
          transition={{delay:.75}} style={{display:"flex",gap:12,marginBottom:44}}>
          <button onClick={()=>document.getElementById("projects")?.scrollIntoView({behavior:"smooth"})}
            style={{
              padding:"11px 26px",background:BLUE,color:"#fff",border:"none",
              borderRadius:6,fontSize:13.5,fontWeight:600,cursor:"pointer",
              letterSpacing:".05em",fontFamily:"inherit",
              boxShadow:`0 0 22px rgba(46,91,255,.45)`,transition:"transform .2s,box-shadow .2s",
            }}
            onMouseEnter={e=>{e.target.style.transform="translateY(-2px)";e.target.style.boxShadow=`0 0 36px rgba(46,91,255,.65)`;}}
            onMouseLeave={e=>{e.target.style.transform="";e.target.style.boxShadow=`0 0 22px rgba(46,91,255,.45)`;}}>
            View Projects ↗
          </button>
          <button onClick={()=>document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})}
            style={{
              padding:"11px 26px",background:"transparent",color:LIME,
              border:`1px solid ${LIME}`,borderRadius:6,fontSize:13.5,fontWeight:600,
              cursor:"pointer",letterSpacing:".05em",fontFamily:"inherit",
              transition:"background .2s,box-shadow .2s",
            }}
            onMouseEnter={e=>{e.target.style.background="rgba(204,255,0,.06)";e.target.style.boxShadow=`0 0 22px rgba(204,255,0,.2)`;}}
            onMouseLeave={e=>{e.target.style.background="transparent";e.target.style.boxShadow="";}}>
            Contact Me
          </button>
        </motion.div>

        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1,duration:.7}}>
          <Terminal lines={terminalLines} complete={terminalComplete}/>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Skills Bento ───────────────────────────────────── */
function Skills() {
  return (
    <section id="skills" style={{padding:"100px 60px",position:"relative",zIndex:2}}>
      <SectionLabel num="02" label="Technical Skills"/>
      <motion.h2 initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}}
        viewport={{once:true}} transition={{duration:.6}}
        style={{fontSize:36,fontWeight:700,letterSpacing:"-.02em",marginBottom:48}}>
        Tools &amp; Technologies
      </motion.h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
        {SKILLS.map((sk,i)=>(
          <motion.div key={sk.id}
            initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}}
            viewport={{once:true}} transition={{duration:.5,delay:i*.065}}
            style={{gridColumn:sk.wide?"span 2":"span 1"}}>
            <div className="glass skill-cell" style={{
              borderRadius:10,padding:"26px 22px",height:"100%",cursor:"default",
              position:"relative",overflow:"hidden",
            }}>
              <div style={{position:"absolute",top:16,right:16,width:6,height:6,borderRadius:"50%",
                background:sk.accent,boxShadow:`0 0 10px ${sk.accent}88`}}/>
              <div className="mono" style={{fontSize:20,color:sk.accent,marginBottom:11,lineHeight:1}}>{sk.icon}</div>
              <div style={{fontWeight:600,fontSize:15,marginBottom:6,letterSpacing:"-.01em"}}>{sk.title}</div>
              <div className="mono" style={{fontSize:11,color:"rgba(226,232,240,.38)",letterSpacing:".02em",lineHeight:1.65}}>
                {sk.desc}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}}
        viewport={{once:true}} transition={{duration:.5,delay:.4}}
        style={{marginTop:10}}>
        <div className="glass" style={{borderRadius:10,padding:"16px 22px",display:"flex",alignItems:"center",gap:12,flexWrap:"wrap"}}>
          <span className="mono" style={{fontSize:11,color:"rgba(226,232,240,.3)",letterSpacing:".12em"}}>
            PRODUCTIVITY //
          </span>
          {["Microsoft Excel","PowerPoint","Word"].map(t=>(
            <span key={t} className="mono" style={{
              fontSize:11,padding:"4px 12px",
              background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.09)",
              borderRadius:4,color:"rgba(226,232,240,.5)",letterSpacing:".04em",
            }}>{t}</span>
          ))}
          <span className="mono" style={{fontSize:11,color:"rgba(226,232,240,.25)",marginLeft:"auto",letterSpacing:".06em"}}>
            Languages: Bangla · English
          </span>
        </div>
      </motion.div>
    </section>
  );
}

/* ─── Projects ───────────────────────────────────────── */
function Projects() {
  return (
    <section id="projects" style={{padding:"100px 60px",position:"relative",zIndex:2}}>
      <SectionLabel num="03" label="Project & Thesis"/>
      <motion.h2 initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}}
        viewport={{once:true}} transition={{duration:.6}}
        style={{fontSize:36,fontWeight:700,letterSpacing:"-.02em",marginBottom:48}}>
        Selected Builds
      </motion.h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(290px,1fr))",gap:12}}>
        {PROJECTS.map((p,i)=>(
          <motion.div key={p.id} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}}
            viewport={{once:true}} transition={{duration:.55,delay:i*.09}}>
            <div className="glass project-card" style={{
              borderRadius:10,overflow:"hidden",position:"relative",
              border:"1px solid rgba(255,255,255,.07)",minHeight:250,cursor:"default",
            }}>
              <div style={{padding:"14px 20px",borderBottom:"1px solid rgba(255,255,255,.06)",
                display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span className="mono" style={{fontSize:10,color:BLUE,letterSpacing:".15em"}}>
                  {p.type.toUpperCase()}
                </span>
                <span className="mono" style={{fontSize:10,color:"rgba(226,232,240,.3)",letterSpacing:".1em"}}>{p.year}</span>
              </div>
              <div style={{padding:"20px 20px 22px"}}>
                <h3 style={{fontSize:17,fontWeight:600,letterSpacing:"-.01em",marginBottom:10,lineHeight:1.3}}>
                  {p.title}
                </h3>
                <p style={{fontSize:13.5,color:"rgba(226,232,240,.5)",lineHeight:1.75,marginBottom:16}}>
                  {p.desc}
                </p>
                <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                  {p.tags.map(t=>(
                    <span key={t} className="mono" style={{
                      fontSize:10.5,padding:"4px 10px",
                      background:`rgba(46,91,255,.1)`,border:`1px solid rgba(46,91,255,.25)`,
                      borderRadius:4,color:BLUE,letterSpacing:".06em",
                    }}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="p-overlay" style={{
                position:"absolute",inset:0,
                background:"linear-gradient(to top, rgba(46,91,255,.12) 0%, transparent 60%)",
                display:"flex",alignItems:"flex-end",padding:20,
              }}>
                <button className="p-btn mono" style={{
                  padding:"9px 18px",background:"transparent",
                  border:`1px solid ${LIME}`,color:LIME,borderRadius:5,
                  fontSize:11,cursor:"pointer",letterSpacing:".08em",fontFamily:"inherit",
                }}>
                  VIEW SCHEMATIC →
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ─── Experience / Leadership ────────────────────────── */
function Experience() {
  return (
    <section id="experience" style={{padding:"100px 60px",position:"relative",zIndex:2}}>
      <SectionLabel num="04" label="Experience, Awards & Leadership"/>
      <motion.h2 initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}}
        viewport={{once:true}} transition={{duration:.6}}
        style={{fontSize:36,fontWeight:700,letterSpacing:"-.02em",marginBottom:24}}>
        Impact &amp; Milestones
      </motion.h2>

      {/* Education card */}
      <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}}
        viewport={{once:true}} transition={{duration:.6,delay:.1}}
        style={{marginBottom:36}}>
        <div className="glass" style={{
          borderRadius:10,padding:"22px 26px",border:`1px solid rgba(46,91,255,.2)`,
          display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:16,
        }}>
          <div>
            <div className="mono" style={{fontSize:10.5,color:BLUE,letterSpacing:".15em",marginBottom:8}}>EDUCATION</div>
            <div style={{fontWeight:600,fontSize:17}}>{ME.degree}</div>
            <div style={{fontSize:14,color:"rgba(226,232,240,.55)",marginTop:4}}>{ME.dept}</div>
            <div style={{fontSize:14,color:"rgba(226,232,240,.4)",marginTop:2}}>{ME.university}</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div className="mono" style={{fontSize:26,fontWeight:700,color:LIME,textShadow:`0 0 20px rgba(204,255,0,.3)`}}>
              {ME.cgpa}
            </div>
            <div className="mono" style={{fontSize:11,color:"rgba(226,232,240,.35)",letterSpacing:".1em",marginTop:4}}>
              {ME.duration}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Certs */}
      <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}}
        viewport={{once:true}} transition={{duration:.55,delay:.15}}
        style={{marginBottom:40}}>
        <div className="mono" style={{fontSize:10.5,color:"rgba(226,232,240,.28)",letterSpacing:".15em",marginBottom:12}}>
          // CERTIFICATIONS
        </div>
        <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
          {CERTS.map(c=>(
            <div key={c.title} className="glass" style={{
              borderRadius:8,padding:"16px 18px",flex:"1",minWidth:220,
              border:`1px solid ${c.accent}33`,
            }}>
              <div style={{width:8,height:8,borderRadius:"50%",background:c.accent,
                boxShadow:`0 0 10px ${c.accent}99`,marginBottom:10}}/>
              <div style={{fontWeight:500,fontSize:13.5,lineHeight:1.4,marginBottom:6}}>{c.title}</div>
              <div className="mono" style={{fontSize:10.5,color:c.accent,letterSpacing:".08em"}}>{c.issuer}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Timeline */}
      <div style={{position:"relative",maxWidth:720}}>
        <div style={{
          position:"absolute",left:14,top:0,bottom:0,width:1,
          background:"linear-gradient(to bottom, transparent, rgba(46,91,255,.5) 10%, rgba(46,91,255,.5) 90%, transparent)",
        }}/>
        <div style={{display:"flex",flexDirection:"column"}}>
          {TIMELINE.map((item,i)=>(
            <motion.div key={item.id}
              initial={{opacity:0,x:-30}} whileInView={{opacity:1,x:0}}
              viewport={{once:true}} transition={{duration:.55,delay:i*.09}}
              style={{display:"flex",gap:28,paddingBottom:32,position:"relative"}}>
              <div style={{flexShrink:0,width:28,display:"flex",justifyContent:"center"}}>
                <div style={{
                  width:10,height:10,borderRadius:"50%",
                  background:item.accent,boxShadow:`0 0 14px ${item.accent}99`,
                  border:`2px solid #050505`,position:"relative",zIndex:1,marginTop:8,
                }}/>
              </div>
              <div className="glass" style={{flex:1,borderRadius:9,padding:"18px 20px",border:"1px solid rgba(255,255,255,.07)"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8,flexWrap:"wrap",gap:8}}>
                  <div>
                    <div style={{fontWeight:600,fontSize:14.5,letterSpacing:"-.01em"}}>{item.role}</div>
                    <div className="mono" style={{fontSize:11,color:item.accent,letterSpacing:".07em",marginTop:3}}>{item.org}</div>
                  </div>
                  <span className="mono" style={{
                    fontSize:10,padding:"3px 10px",
                    background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.08)",
                    borderRadius:4,color:"rgba(226,232,240,.35)",letterSpacing:".06em",whiteSpace:"nowrap",
                  }}>{item.year}</span>
                </div>
                <p style={{fontSize:13,color:"rgba(226,232,240,.5)",lineHeight:1.7}}>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Contact ────────────────────────────────────────── */
function Contact() {
  const [copied, setCopied] = useState(false);
  const copyEmail = () => {
    navigator.clipboard.writeText(ME.email).catch(()=>{});
    setCopied(true);
    setTimeout(()=>setCopied(false),2200);
  };
  const socials = [
    { label:"LinkedIn", href:ME.linkedin, icon:(
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
      </svg>
    )},
    { label:"GitHub", href:"#", icon:(
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
      </svg>
    )},
  ];
  return (
    <section id="contact" style={{
      padding:"100px 60px 80px",position:"relative",zIndex:2,
      borderTop:"1px solid rgba(255,255,255,.05)",
    }}>
      <div style={{maxWidth:640}}>
        <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}}
          viewport={{once:true}} transition={{duration:.6}}>
          <div className="mono" style={{color:BLUE,fontSize:11,letterSpacing:".22em",marginBottom:12}}>
            // 05. CONTACT
          </div>
          <h2 style={{fontSize:36,fontWeight:700,letterSpacing:"-.02em",marginBottom:16}}>
            Let's Build Something
          </h2>
          <p style={{fontSize:16,color:"rgba(226,232,240,.45)",lineHeight:1.8,marginBottom:36}}>
            Open to full-time engineering roles, industrial automation projects, and research collaborations.
            Don't hesitate to reach out.
          </p>
        </motion.div>

        <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}}
          viewport={{once:true}} transition={{duration:.6,delay:.1}}
          style={{display:"flex",alignItems:"center",gap:10,marginBottom:14,flexWrap:"wrap"}}>
          <div className="glass mono" style={{
            padding:"12px 20px",borderRadius:8,fontSize:13.5,
            color:"rgba(226,232,240,.7)",border:"1px solid rgba(255,255,255,.08)",letterSpacing:".03em",
          }}>{ME.email}</div>
          <button onClick={copyEmail} style={{
            padding:"12px 22px",
            background:copied?`rgba(204,255,0,.12)`:"transparent",
            border:`1px solid ${copied?LIME:"rgba(255,255,255,.15)"}`,
            color:copied?LIME:"rgba(226,232,240,.7)",
            borderRadius:7,fontSize:13,fontWeight:500,cursor:"pointer",
            letterSpacing:".04em",fontFamily:"inherit",transition:"all .25s",
          }}>{copied?"✓ Copied!":"Copy Email"}</button>
        </motion.div>

        <motion.div initial={{opacity:0}} whileInView={{opacity:1}}
          viewport={{once:true}} transition={{delay:.18}} style={{marginBottom:28}}>
          <div className="glass mono" style={{
            display:"inline-flex",alignItems:"center",gap:10,
            padding:"11px 18px",borderRadius:8,fontSize:13,
            color:"rgba(226,232,240,.5)",border:"1px solid rgba(255,255,255,.07)",letterSpacing:".04em",
          }}>
            <span style={{fontSize:14}}>📞</span>{ME.phone}
          </div>
        </motion.div>

        <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}}
          viewport={{once:true}} transition={{duration:.6,delay:.22}}
          style={{display:"flex",gap:10,marginBottom:36}}>
          {socials.map(s=>(
            <a key={s.label} href={s.href} style={{
              display:"flex",alignItems:"center",gap:8,padding:"10px 18px",
              background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.08)",
              borderRadius:7,color:"rgba(226,232,240,.55)",
              fontSize:13,fontWeight:500,transition:"color .2s,border-color .2s,box-shadow .2s",cursor:"pointer",
            }}
            onMouseEnter={e=>{e.currentTarget.style.color=BLUE;e.currentTarget.style.borderColor=`rgba(46,91,255,.4)`;e.currentTarget.style.boxShadow=`0 0 18px rgba(46,91,255,.15)`;}}
            onMouseLeave={e=>{e.currentTarget.style.color="rgba(226,232,240,.55)";e.currentTarget.style.borderColor="rgba(255,255,255,.08)";e.currentTarget.style.boxShadow="";}}>
              {s.icon}<span>{s.label}</span>
            </a>
          ))}
        </motion.div>

        {/* Reference */}
        <motion.div initial={{opacity:0}} whileInView={{opacity:1}}
          viewport={{once:true}} transition={{delay:.3}}
          style={{padding:"16px 20px",borderRadius:8,border:"1px solid rgba(255,255,255,.06)",background:"rgba(255,255,255,.02)"}}>
          <div className="mono" style={{fontSize:10,color:"rgba(226,232,240,.25)",letterSpacing:".15em",marginBottom:10}}>
            // REFERENCE
          </div>
          <div style={{fontWeight:500,fontSize:14}}>Prof. Mohammad Shahed Akond</div>
          <div style={{fontSize:13,color:"rgba(226,232,240,.45)",marginTop:3}}>
            Head &amp; Professor, EEE Dept. — Khwaja Yunus Ali University
          </div>
          <div className="mono" style={{fontSize:12,color:BLUE,marginTop:6,letterSpacing:".03em"}}>
            msakond.eee@kyau.edu.bd
          </div>
        </motion.div>

        <div className="mono" style={{marginTop:50,fontSize:11,color:"rgba(226,232,240,.18)",letterSpacing:".1em"}}>
          © 2025 Shakib Sulary — Built with precision.
        </div>
      </div>
    </section>
  );
}

/* ─── Main ───────────────────────────────────────────── */
export default function Portfolio() {
  const [mouse,  setMouse]  = useState({x:-500,y:-500});
  const [tLines, setTLines] = useState([TERMINAL_LINES[0].substring(0,1)]);
  const [tDone,  setTDone]  = useState(false);

  useEffect(()=>{
    const h=(e)=>setMouse({x:e.clientX,y:e.clientY});
    window.addEventListener("mousemove",h);
    return ()=>window.removeEventListener("mousemove",h);
  },[]);

  useEffect(()=>{
    let lineIdx=0, charIdx=1;
    const committed=[];
    const iv=setInterval(()=>{
      if(lineIdx>=TERMINAL_LINES.length){clearInterval(iv);setTDone(true);return;}
      charIdx++;
      if(charIdx>TERMINAL_LINES[lineIdx].length){
        committed.push(TERMINAL_LINES[lineIdx]);
        lineIdx++; charIdx=0;
        if(lineIdx<TERMINAL_LINES.length) setTLines([...committed,""]);
      } else {
        setTLines([...committed, TERMINAL_LINES[lineIdx].substring(0,charIdx)]);
      }
    },26);
    return ()=>clearInterval(iv);
  },[]);

  return (
    <div className="pf" style={{background:"#050505",minHeight:"100vh",color:"#e2e8f0",position:"relative"}}>
      <style>{CSS}</style>
      <GridBG/>
      <CursorGlow x={mouse.x} y={mouse.y}/>
      <Nav/>
      <Hero terminalLines={tLines} terminalComplete={tDone}/>
      <Skills/>
      <Projects/>
      <Experience/>
      <Contact/>
    </div>
  );
}
