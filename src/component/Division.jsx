import { useState } from "react";
import img1 from "./assets/images/110.jpeg";
import img2 from "./assets/images/120.jpeg";
import img3 from "./assets/images/130.jpeg";
import img4 from "./assets/images/140.jpeg";
import img5 from "./assets/images/150.jpeg";
import img6 from "./assets/images/160.jpeg";
import img7 from "./assets/images/170.jpeg";

/* ─── DATA ─────────────────────────────────────────────────── */
const WONDERS = [
  { id:1, name:"Photo 1", location:"", year:"", emoji:"🖼️",
    img: img1,
    desc:"" },

  { id:2, name:"Photo 2", location:"", year:"", emoji:"🖼️",
    img: img2,
    desc:"" },

  { id:3, name:"Photo 3", location:"", year:"", emoji:"🖼️",
    img: img3,
    desc:"" },

  { id:4, name:"Photo 4", location:"", year:"", emoji:"🖼️",
    img: img4,
    desc:"" },

  { id:5, name:"Photo 5", location:"", year:"", emoji:"🖼️",
    img: img5,
    desc:"" },

  { id:6, name:"Photo 6", location:"", year:"", emoji:"🖼️",
    img: img6,
    desc:"" },

  { id:7, name:"Photo 7", location:"", year:"", emoji:"🖼️",
    img: img7,
    desc:"" },
];
/* ─── STYLES ────────────────────────────────────────────────── */
const S = {
  /* Global */
  root:{ fontFamily:"'Segoe UI',system-ui,sans-serif", background:"#f0f4f8", minHeight:"100vh", color:"#1a2535" },

  /* ── NAVBAR ── */
  header:{ background:"linear-gradient(135deg,#0a3d62 0%,#1a5276 100%)", boxShadow:"0 4px 24px rgba(10,61,98,.4)", position:"sticky", top:0, zIndex:1000 },
  headerTop:{ display:"flex", alignItems:"center", justifyContent:"center", gap:16, padding:"14px 32px", borderBottom:"1px solid rgba(255,255,255,.12)" },
  emblem:{ fontSize:44 },
  collegeName:{ fontFamily:"Georgia,serif", fontSize:24, fontWeight:900, color:"#fff", letterSpacing:".02em" },
  tagline:{ fontSize:11, fontWeight:600, color:"#e8a020", letterSpacing:".14em", textTransform:"uppercase", marginTop:3 },
  nav:{ display:"flex", justifyContent:"center", gap:4, padding:"0 32px", background:"rgba(0,0,0,.2)" },
  navBtn:(active)=>({ display:"flex", alignItems:"center", gap:6, padding:"12px 22px", background:"none", border:"none", borderBottom: active?"3px solid #e8a020":"3px solid transparent",
    color: active?"#e8a020":"rgba(255,255,255,.8)", fontSize:14, fontWeight:700, cursor:"pointer", letterSpacing:".04em",
    transition:"all .2s", bg: active?"rgba(232,160,32,.1)":"none" }),

  /* ── HOME ── */
  hero:{ position:"relative", minHeight:480, display:"flex", alignItems:"center", justifyContent:"center",
    background:"linear-gradient(135deg,rgba(10,61,98,.9),rgba(26,82,118,.82)), url('https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80') center/cover",
    textAlign:"center", padding:"80px 24px" },
  heroBadge:{ display:"inline-block", background:"rgba(232,160,32,.18)", border:"1px solid rgba(232,160,32,.5)",
    color:"#e8a020", fontSize:12, fontWeight:700, letterSpacing:".12em", textTransform:"uppercase", padding:"6px 18px", borderRadius:50, marginBottom:18 },
  heroH1:{ fontFamily:"Georgia,serif", fontSize:"clamp(28px,5vw,52px)", fontWeight:900, color:"#fff", lineHeight:1.15, marginBottom:16 },
  heroSub:{ fontSize:16, color:"rgba(255,255,255,.82)", lineHeight:1.7, maxWidth:560, margin:"0 auto 32px" },
  heroBtns:{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" },
  btnPrimary:{ background:"linear-gradient(135deg,#e8a020,#d4881a)", color:"#fff", border:"none",
    padding:"13px 32px", borderRadius:50, fontSize:15, fontWeight:700, cursor:"pointer", boxShadow:"0 6px 20px rgba(232,160,32,.4)" },
  btnOutline:{ background:"transparent", color:"#fff", border:"2px solid rgba(255,255,255,.6)",
    padding:"12px 32px", borderRadius:50, fontSize:15, fontWeight:600, cursor:"pointer" },

  statsBar:{ display:"flex", alignItems:"center", justifyContent:"center", flexWrap:"wrap", background:"#0a3d62", padding:"26px 32px" },
  statItem:{ display:"flex", flexDirection:"column", alignItems:"center", padding:"0 32px" },
  statNum:{ fontFamily:"Georgia,serif", fontSize:28, fontWeight:900, color:"#e8a020" },
  statLabel:{ fontSize:11, fontWeight:600, color:"rgba(255,255,255,.7)", textTransform:"uppercase", letterSpacing:".08em", marginTop:4 },
  statDiv:{ width:1, height:44, background:"rgba(255,255,255,.2)" },

  sectionWrap:{ padding:"60px 32px", maxWidth:1100, margin:"0 auto" },
  sectionTitle:{ fontFamily:"Georgia,serif", fontSize:"clamp(22px,3vw,34px)", fontWeight:900, color:"#0a3d62", textAlign:"center", marginBottom:40 },

  featGrid:{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:24 },
  featCard:{ background:"#fff", borderRadius:14, padding:"30px 22px", textAlign:"center", border:"1px solid #dce3ed",
    boxShadow:"0 4px 20px rgba(10,61,98,.08)", transition:"transform .25s,box-shadow .25s", cursor:"default" },
  featIcon:{ fontSize:40, display:"block", marginBottom:14 },
  featTitle:{ fontFamily:"Georgia,serif", fontSize:17, fontWeight:700, color:"#0a3d62", marginBottom:8 },
  featDesc:{ fontSize:13, color:"#5a6a7e", lineHeight:1.65 },

  annSection:{ background:"#e8f4fb", padding:"52px 32px" },
  annList:{ maxWidth:800, margin:"0 auto", display:"flex", flexDirection:"column", gap:12 },
  annItem:{ display:"flex", alignItems:"flex-start", gap:18, background:"#fff", borderRadius:10,
    padding:"16px 22px", borderLeft:"4px solid #e8a020", boxShadow:"0 2px 10px rgba(10,61,98,.06)" },
  annDate:{ fontSize:11, fontWeight:700, color:"#e8a020", whiteSpace:"nowrap", minWidth:88, paddingTop:2, letterSpacing:".04em" },
  annText:{ fontSize:14, color:"#1a2535", lineHeight:1.55 },

  /* ── GALLERY ── */
  galleryPage:{ padding:"60px 32px", background:"#f0f4f8", minHeight:"100vh" },
  galleryHdr:{ textAlign:"center", marginBottom:44 },
  galleryTitle:{ fontFamily:"Georgia,serif", fontSize:"clamp(24px,4vw,40px)", fontWeight:900, color:"#0a3d62", marginBottom:8 },
  gallerySub:{ fontSize:15, color:"#5a6a7e" },
  galleryGrid:{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:24, maxWidth:1160, margin:"0 auto" },
  wonderCard:{ background:"#fff", borderRadius:14, overflow:"hidden", boxShadow:"0 4px 20px rgba(10,61,98,.09)",
    border:"1px solid #dce3ed", cursor:"pointer", transition:"transform .28s,box-shadow .28s" },
  wonderImgWrap:{ position:"relative", width:"100%", height:200, overflow:"hidden" },
  wonderImg:{ width:"100%", height:"100%", objectFit:"cover", transition:"transform .4s" },
  wonderOverlay:{ position:"absolute", inset:0, background:"rgba(10,61,98,.58)", display:"flex",
    alignItems:"center", justifyContent:"center", opacity:0, transition:"opacity .3s" },
  viewBtn:{ background:"#e8a020", color:"#fff", fontSize:13, fontWeight:700, padding:"9px 20px", borderRadius:50 },
  wonderInfo:{ padding:"16px 18px" },
  wonderNum:{ fontSize:11, fontWeight:700, color:"#e8a020", letterSpacing:".1em", textTransform:"uppercase" },
  wonderName:{ fontFamily:"Georgia,serif", fontSize:17, fontWeight:700, color:"#0a3d62", lineHeight:1.2, margin:"4px 0" },
  wonderLoc:{ fontSize:13, color:"#5a6a7e" },

  /* modal */
  backdrop:{ position:"fixed", inset:0, background:"rgba(0,0,0,.78)", display:"flex", alignItems:"center",
    justifyContent:"center", zIndex:9999, padding:20 },
  modalBox:{ background:"#fff", borderRadius:18, maxWidth:660, width:"100%", overflow:"hidden",
    boxShadow:"0 24px 80px rgba(0,0,0,.5)", position:"relative" },
  modalClose:{ position:"absolute", top:12, right:12, background:"rgba(0,0,0,.55)", border:"none",
    color:"#fff", width:34, height:34, borderRadius:"50%", fontSize:15, fontWeight:700, cursor:"pointer", zIndex:2,
    display:"flex", alignItems:"center", justifyContent:"center" },
  modalImg:{ width:"100%", height:290, objectFit:"cover" },
  modalBody:{ padding:"22px 26px 28px" },
  modalTitle:{ fontFamily:"Georgia,serif", fontSize:24, fontWeight:900, color:"#0a3d62", marginBottom:8 },
  modalMeta:{ display:"flex", gap:18, fontSize:13, color:"#5a6a7e", fontWeight:500, marginBottom:12 },
  modalDesc:{ fontSize:14, color:"#1a2535", lineHeight:1.7 },

  /* ── ABOUT (Login/Signup) ── */
  aboutPage:{ minHeight:"100vh", background:"#f0f4f8" },
  aboutBanner:{ background:"linear-gradient(135deg,#0a3d62,#1a5276)", padding:"52px 32px", textAlign:"center" },
  aboutH1:{ fontFamily:"Georgia,serif", fontSize:"clamp(22px,4vw,38px)", fontWeight:900, color:"#fff", marginBottom:14 },
  aboutDesc:{ fontSize:15, color:"rgba(255,255,255,.82)", lineHeight:1.8, maxWidth:660, margin:"0 auto 22px" },
  pills:{ display:"flex", flexWrap:"wrap", gap:10, justifyContent:"center" },
  pill:{ background:"rgba(232,160,32,.15)", border:"1px solid rgba(232,160,32,.45)", color:"#e8a020",
    fontSize:12, fontWeight:600, padding:"7px 18px", borderRadius:50, letterSpacing:".04em" },

  authWrap:{ display:"flex", justifyContent:"center", padding:"52px 24px" },
  authCard:{ background:"#fff", borderRadius:20, boxShadow:"0 12px 48px rgba(10,61,98,.15)",
    border:"1px solid #dce3ed", width:"100%", maxWidth:460, overflow:"hidden" },
  authTabs:{ display:"flex", borderBottom:"2px solid #dce3ed" },
  authTab:(a)=>({ flex:1, padding:"15px", background: a?"rgba(232,160,32,.06)":"none",
    border:"none", borderBottom: a?"3px solid #e8a020":"3px solid transparent", marginBottom:-2,
    fontSize:15, fontWeight:700, color: a?"#0a3d62":"#5a6a7e", cursor:"pointer", transition:"all .2s" }),
  authForm:{ padding:"30px 34px 34px", display:"flex", flexDirection:"column", gap:16 },
  formTitle:{ fontFamily:"Georgia,serif", fontSize:22, fontWeight:900, color:"#0a3d62" },
  formSub:{ fontSize:13, color:"#5a6a7e", marginTop:-8 },
  formGroup:{ display:"flex", flexDirection:"column", gap:5 },
  formLabel:{ fontSize:13, fontWeight:600, color:"#1a2535" },
  formInput:{ padding:"11px 15px", border:"1.5px solid #dce3ed", borderRadius:10, fontSize:14,
    color:"#1a2535", background:"#fafbfc", outline:"none", transition:"border .2s" },
  formRow:{ display:"flex", gap:12, justifyContent:"space-between", alignItems:"center", fontSize:13 },
  forgotLink:{ color:"#1a6699", fontWeight:600, cursor:"pointer" },
  formMsg:{ fontSize:13, padding:"10px 14px", background:"rgba(42,183,202,.1)",
    borderLeft:"3px solid #2ab7ca", borderRadius:8, color:"#0a3d62" },
  submitBtn:{ background:"linear-gradient(135deg,#0a3d62,#1a5276)", color:"#fff", border:"none",
    padding:14, borderRadius:10, fontSize:15, fontWeight:700, cursor:"pointer",
    boxShadow:"0 6px 20px rgba(10,61,98,.28)", marginTop:4 },
  switchText:{ textAlign:"center", fontSize:13, color:"#5a6a7e" },

  /* ── CONTACT ── */
  contactPage:{ padding:"60px 32px", background:"#f0f4f8", minHeight:"100vh" },
  contactHdr:{ textAlign:"center", marginBottom:48 },
  contactTitle:{ fontFamily:"Georgia,serif", fontSize:"clamp(24px,4vw,40px)", fontWeight:900, color:"#0a3d62", marginBottom:8 },
  contactSub:{ fontSize:15, color:"#5a6a7e" },
  contactBody:{ display:"grid", gridTemplateColumns:"300px 1fr", gap:28, maxWidth:1060, margin:"0 auto" },
  infoCard:{ background:"#fff", borderRadius:14, padding:"20px", border:"1px solid #dce3ed",
    boxShadow:"0 4px 18px rgba(10,61,98,.07)", display:"flex", gap:14, marginBottom:14 },
  infoIcon:{ fontSize:28, flexShrink:0 },
  infoH4:{ fontSize:14, fontWeight:700, color:"#0a3d62", marginBottom:6 },
  infoP:{ fontSize:13, color:"#5a6a7e", lineHeight:1.65 },
  formWrap:{ background:"#fff", borderRadius:14, padding:32, border:"1px solid #dce3ed",
    boxShadow:"0 4px 18px rgba(10,61,98,.07)", marginBottom:24 },
  formH2:{ fontFamily:"Georgia,serif", fontSize:20, fontWeight:900, color:"#0a3d62", marginBottom:22 },
  contactForm:{ display:"flex", flexDirection:"column", gap:16 },
  twoCol:{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 },
  sendBtn:{ background:"linear-gradient(135deg,#0a3d62,#1a5276)", color:"#fff", border:"none",
    padding:"13px 28px", borderRadius:10, fontSize:15, fontWeight:700, cursor:"pointer",
    alignSelf:"flex-start", boxShadow:"0 6px 20px rgba(10,61,98,.25)" },
  successMsg:{ background:"rgba(42,183,202,.1)", border:"1.5px solid #2ab7ca", color:"#0a3d62",
    borderRadius:10, padding:"18px 22px", fontSize:15, lineHeight:1.6 },
  mapWrap:{ background:"#fff", borderRadius:14, padding:"24px 24px 0", border:"1px solid #dce3ed",
    boxShadow:"0 4px 18px rgba(10,61,98,.07)", overflow:"hidden" },
  mapIframe:{ width:"100%", height:320, border:"none", borderRadius:"0 0 14px 14px", display:"block" },
};

/* ─── PAGE COMPONENTS ───────────────────────────────────────── */

function Home() {
  return (
    <div>
      {/* Hero */}
      <div style={S.hero}>
        <div style={{ position:"relative", zIndex:1, maxWidth:760, textAlign:"center" }}>
          <p style={S.heroBadge}>Est. 1985 · NAAC A++ Accredited University</p>
          <h1 style={S.heroH1}>WELCOME TO HOME PAGE</h1>
          <p style={S.heroSub}>Empowering minds at <span style={{color:"#f5c842", fontWeight:700}}>NiT</span> — shaping futures and building tomorrow's leaders through world-class education and cutting-edge research.</p>
          <div style={S.heroBtns}>
            <button style={S.btnPrimary}>Explore Programs</button>
            <button style={S.btnOutline}>Virtual Tour</button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={S.statsBar}>
        {[["25,000+","Students"],["1,200+","Faculty"],["150+","Programs"],["98%","Placement"]].map(([n,l],i,a)=>(
          <div key={l} style={{display:"flex",alignItems:"center"}}>
            <div style={S.statItem}><span style={S.statNum}>{n}</span><span style={S.statLabel}>{l}</span></div>
            {i<a.length-1 && <div style={S.statDiv}/>}
          </div>
        ))}
      </div>

      {/* Features */}
      <div style={{...S.sectionWrap, maxWidth:1100}}>
        <h2 style={S.sectionTitle}>Why Choose NiT?</h2>
        <div style={S.featGrid}>
          {[["🔬","Advanced Research","State-of-the-art labs and research centres driving groundbreaking innovation."],
            ["🌍","Global Network","Partnerships with 200+ universities across 50 countries worldwide."],
            ["🏆","Award-Winning Faculty","Learn from Nobel laureates, Padma awardees & industry pioneers."],
            ["💼","Career Support","Dedicated placement cell with ties to 500+ top companies globally."]
          ].map(([icon,title,desc])=>(
            <div key={title} style={S.featCard}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-6px)";e.currentTarget.style.boxShadow="0 16px 48px rgba(10,61,98,.18)"}}
              onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="0 4px 20px rgba(10,61,98,.08)"}}>
              <span style={S.featIcon}>{icon}</span>
              <h3 style={S.featTitle}>{title}</h3>
              <p style={S.featDesc}>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Announcements */}
      <div style={S.annSection}>
        <h2 style={{...S.sectionTitle, marginBottom:32}}>📢 Latest Announcements</h2>
        <div style={S.annList}>
          {[["Feb 20, 2026","Admissions open for B.Tech 2026 batch — Apply before March 31"],
            ["Feb 18, 2026","Annual Science Fest 'InnovatX 2026' registrations now open"],
            ["Feb 15, 2026","National Scholarship Exam results declared — check student portal"],
            ["Feb 10, 2026","New MBA specialization in AI & Data Science launched this semester"],
          ].map(([date,text])=>(
            <div key={date} style={S.annItem}>
              <span style={S.annDate}>{date}</span>
              <span style={S.annText}>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Gallery() {
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);

  return (
    <div style={S.galleryPage}>
      <div style={S.galleryHdr}>
        <h1 style={S.galleryTitle}>🌍 Seven Sites of NiT</h1>
        <p style={S.gallerySub}>Click any site to explore its story</p>
      </div>

      <div style={S.galleryGrid}>
        {WONDERS.map(w => (
          <div key={w.id} style={{...S.wonderCard,
              transform: hovered===w.id?"translateY(-8px)":"none",
              boxShadow: hovered===w.id?"0 16px 48px rgba(10,61,98,.2)":S.wonderCard.boxShadow}}
            onMouseEnter={()=>setHovered(w.id)}
            onMouseLeave={()=>setHovered(null)}
            onClick={()=>setSelected(w)}>
            <div style={S.wonderImgWrap}>
              <img src={w.img} alt={w.name} style={{...S.wonderImg, transform: hovered===w.id?"scale(1.07)":"scale(1)"}} />
              <div style={{...S.wonderOverlay, opacity: hovered===w.id?1:0}}>
                <span style={S.viewBtn}>View Details</span>
              </div>
            </div>
            <div style={S.wonderInfo}>
              <div style={S.wonderNum}>{w.emoji} Wonder #{w.id}</div>
              <h3 style={S.wonderName}>{w.name}</h3>
              <p style={S.wonderLoc}>📍 {w.location}</p>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div style={S.backdrop} onClick={()=>setSelected(null)}>
          <div style={S.modalBox} onClick={e=>e.stopPropagation()}>
            <button style={S.modalClose} onClick={()=>setSelected(null)}>✕</button>
            <img src={selected.img} alt={selected.name} style={S.modalImg}/>
            <div style={S.modalBody}>
              <h2 style={S.modalTitle}>{selected.emoji} {selected.name}</h2>
              <div style={S.modalMeta}>
                <span>📍 {selected.location}</span>
                <span>📅 {selected.year}</span>
              </div>
              <p style={S.modalDesc}>{selected.desc}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function About() {
  const [tab, setTab] = useState("login");
  const [login, setLogin] = useState({email:"",password:""});
  const [signup, setSignup] = useState({name:"",email:"",password:"",confirm:"",role:"student"});
  const [loginMsg, setLoginMsg] = useState("");
  const [signupMsg, setSignupMsg] = useState("");

  const doLogin = e => {
    e.preventDefault();
    setLoginMsg(login.email && login.password ? "✅ Login successful! Redirecting to dashboard..." : "⚠️ Please fill in all fields.");
  };
  const doSignup = e => {
    e.preventDefault();
    if (!signup.name || !signup.email || !signup.password) setSignupMsg("⚠️ Please fill in all required fields.");
    else if (signup.password !== signup.confirm) setSignupMsg("⚠️ Passwords do not match.");
    else setSignupMsg("✅ Account created! Please check your email to verify.");
  };

  const inp = (val, onChange) => ({
    style:{...S.formInput},
    value:val, onChange,
    onFocus: e=>{e.target.style.borderColor="#0a3d62";e.target.style.boxShadow="0 0 0 3px rgba(10,61,98,.1)"},
    onBlur:  e=>{e.target.style.borderColor="#dce3ed";e.target.style.boxShadow="none"},
  });

  return (
    <div style={S.aboutPage}>
      <div style={S.aboutBanner}>
        <h1 style={S.aboutH1}>About NiT</h1>
        <p style={S.aboutDesc}>Founded in 1985, NiT is a premier institution committed to academic excellence, research, and holistic development with 150+ programs across 20 departments.</p>
        <div style={S.pills}>
          {["🏛️ NAAC A++ Accredited","🌐 QS Ranked University","🤝 200+ Industry Partners","📚 40-Year Legacy"].map(p=>(
            <span key={p} style={S.pill}>{p}</span>
          ))}
        </div>
      </div>

      <div style={S.authWrap}>
        <div style={S.authCard}>
          <div style={S.authTabs}>
            <button style={S.authTab(tab==="login")} onClick={()=>{setTab("login");setLoginMsg("");}}>🔐 Login</button>
            <button style={S.authTab(tab==="signup")} onClick={()=>{setTab("signup");setSignupMsg("");}}>📝 Sign Up</button>
          </div>

          {tab==="login" && (
            <form style={S.authForm} onSubmit={doLogin}>
              <h2 style={S.formTitle}>Welcome Back</h2>
              <p style={S.formSub}>Login to your student / faculty portal</p>
              <div style={S.formGroup}>
                <label style={S.formLabel}>Email Address</label>
                <input type="email" placeholder="you@greenfield.edu" {...inp(login.email, e=>setLogin({...login,email:e.target.value}))} />
              </div>
              <div style={S.formGroup}>
                <label style={S.formLabel}>Password</label>
                <input type="password" placeholder="Enter your password" {...inp(login.password, e=>setLogin({...login,password:e.target.value}))} />
              </div>
              <div style={S.formRow}>
                <label style={{display:"flex",alignItems:"center",gap:6,color:"#5a6a7e",cursor:"pointer"}}>
                  <input type="checkbox"/> Remember me
                </label>
                <span style={S.forgotLink}>Forgot password?</span>
              </div>
              {loginMsg && <div style={S.formMsg}>{loginMsg}</div>}
              <button type="submit" style={S.submitBtn}>Login →</button>
              <p style={S.switchText}>Don't have an account? <span style={{color:"#1a6699",fontWeight:700,cursor:"pointer"}} onClick={()=>setTab("signup")}>Sign up here</span></p>
            </form>
          )}

          {tab==="signup" && (
            <form style={S.authForm} onSubmit={doSignup}>
              <h2 style={S.formTitle}>Create Account</h2>
              <p style={S.formSub}>Join the NiT portal</p>
              <div style={S.formGroup}>
                <label style={S.formLabel}>Full Name</label>
                <input type="text" placeholder="Your full name" {...inp(signup.name, e=>setSignup({...signup,name:e.target.value}))} />
              </div>
              <div style={S.formGroup}>
                <label style={S.formLabel}>Email Address</label>
                <input type="email" placeholder="you@greenfield.edu" {...inp(signup.email, e=>setSignup({...signup,email:e.target.value}))} />
              </div>
              <div style={S.formGroup}>
                <label style={S.formLabel}>Role</label>
                <select style={S.formInput} value={signup.role} onChange={e=>setSignup({...signup,role:e.target.value})}>
                  <option value="student">Student</option>
                  <option value="faculty">Faculty</option>
                  <option value="staff">Staff</option>
                </select>
              </div>
              <div style={S.formGroup}>
                <label style={S.formLabel}>Password</label>
                <input type="password" placeholder="Create a strong password" {...inp(signup.password, e=>setSignup({...signup,password:e.target.value}))} />
              </div>
              <div style={S.formGroup}>
                <label style={S.formLabel}>Confirm Password</label>
                <input type="password" placeholder="Re-enter your password" {...inp(signup.confirm, e=>setSignup({...signup,confirm:e.target.value}))} />
              </div>
              {signupMsg && <div style={S.formMsg}>{signupMsg}</div>}
              <button type="submit" style={S.submitBtn}>Create Account →</button>
              <p style={S.switchText}>Already have an account? <span style={{color:"#1a6699",fontWeight:700,cursor:"pointer"}} onClick={()=>setTab("login")}>Login here</span></p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function Contact() {
  const [form, setForm] = useState({name:"",email:"",subject:"",message:""});
  const [sent, setSent] = useState(false);

  const inp = (val, onChange) => ({
    style:{...S.formInput, width:"100%", boxSizing:"border-box"},
    value:val, onChange,
    onFocus: e=>{e.target.style.borderColor="#0a3d62";e.target.style.boxShadow="0 0 0 3px rgba(10,61,98,.1)"},
    onBlur:  e=>{e.target.style.borderColor="#dce3ed";e.target.style.boxShadow="none"},
  });

  return (
    <div style={S.contactPage}>
      <div style={S.contactHdr}>
        <h1 style={S.contactTitle}>📬 Contact Us</h1>
        <p style={S.contactSub}>We'd love to hear from you. Reach out through any of the channels below.</p>
      </div>

      <div style={{...S.contactBody, display:"grid", gridTemplateColumns:"300px 1fr", gap:28, maxWidth:1060, margin:"0 auto"}}>
        {/* Left info */}
        <div>
          {[["📧","Email Address",["admissions@greenfield.edu","support@greenfield.edu","principal@greenfield.edu"]],
            ["📞","Phone Numbers",["+91 98765 43210 (Admissions)","+91 98765 43211 (General)","+91 98765 43212 (Helpdesk)"]],
            ["🏢","Campus Address",["NiT Campus,","NH-48, University Road,","New Delhi – 110001, India"]],
            ["🕐","Office Hours",["Mon–Fri: 9:00 AM – 5:00 PM","Saturday: 9:00 AM – 1:00 PM","Sunday: Closed"]],
          ].map(([icon,title,lines])=>(
            <div key={title} style={S.infoCard}>
              <span style={S.infoIcon}>{icon}</span>
              <div>
                <h4 style={S.infoH4}>{title}</h4>
                {lines.map(l=><p key={l} style={S.infoP}>{l}</p>)}
              </div>
            </div>
          ))}
        </div>

        {/* Right: form + map */}
        <div>
          <div style={S.formWrap}>
            <h2 style={S.formH2}>Send Us a Message</h2>
            {sent ? (
              <div style={S.successMsg}>✅ Thank you, <strong>{form.name}</strong>! Your message has been sent. We'll respond within 24 hours.</div>
            ) : (
              <form style={S.contactForm} onSubmit={e=>{e.preventDefault();if(form.name&&form.email&&form.message)setSent(true);}}>
                <div style={S.twoCol}>
                  <div style={S.formGroup}>
                    <label style={S.formLabel}>Full Name *</label>
                    <input type="text" placeholder="Your name" {...inp(form.name, e=>setForm({...form,name:e.target.value}))} required />
                  </div>
                  <div style={S.formGroup}>
                    <label style={S.formLabel}>Email *</label>
                    <input type="email" placeholder="your@email.com" {...inp(form.email, e=>setForm({...form,email:e.target.value}))} required />
                  </div>
                </div>
                <div style={S.formGroup}>
                  <label style={S.formLabel}>Subject</label>
                  <input type="text" placeholder="What is this about?" {...inp(form.subject, e=>setForm({...form,subject:e.target.value}))} />
                </div>
                <div style={S.formGroup}>
                  <label style={S.formLabel}>Message *</label>
                  <textarea rows={5} placeholder="Write your message here..."
                    style={{...S.formInput, width:"100%", boxSizing:"border-box", resize:"vertical"}}
                    value={form.message} onChange={e=>setForm({...form,message:e.target.value})}
                    onFocus={e=>{e.target.style.borderColor="#0a3d62";e.target.style.boxShadow="0 0 0 3px rgba(10,61,98,.1)"}}
                    onBlur={e=>{e.target.style.borderColor="#dce3ed";e.target.style.boxShadow="none"}}
                    required />
                </div>
                <button type="submit" style={S.sendBtn}>Send Message 📨</button>
              </form>
            )}
          </div>

          <div style={S.mapWrap}>
            <h2 style={{...S.formH2, marginBottom:16}}>📍 Find Us on Map</h2>
            <iframe title="Campus Map" style={S.mapIframe}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83923192776!2d77.06889754725782!3d28.52758200617607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x52c2b7494e204dce!2sNew%20Delhi%2C%20Delhi%2C%20India!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── APP (Router) ──────────────────────────────────────────── */
const PAGES = ["Home","About","Gallery","Contact"];
const ICONS = { Home:"🏠", About:"👤", Gallery:"🖼️", Contact:"📬" };

export default function App() {
  const [page, setPage] = useState("Home");

  return (
    <div style={S.root}>
      {/* NAVBAR */}
      <header style={S.header}>
        <div style={S.headerTop}>
          <span style={S.emblem}>🎓</span>
          <div>
            <div style={S.collegeName}>NiT</div>
            <div style={S.tagline}>Knowledge · Excellence · Innovation</div>
          </div>
        </div>
        <nav style={S.nav}>
          {PAGES.map(p => (
            <button key={p} style={S.navBtn(page===p)} onClick={()=>setPage(p)}>
              {ICONS[p]} {p}
            </button>
          ))}
        </nav>
      </header>

      {/* PAGE CONTENT */}
      <main key={page} style={{animation:"fade .35s ease"}}>
        <style>{`@keyframes fade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}`}</style>
        {page==="Home"    && <Home/>}
        {page==="Gallery" && <Gallery/>}
        {page==="About"   && <About/>}
        {page==="Contact" && <Contact/>}
      </main>
    </div>
  );
}