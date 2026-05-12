import { useState, useEffect, useRef, useCallback } from "react";
import {
  ArrowRight, ArrowLeft, Check, CheckCircle2, X, Lock, Play, Pause,
  User, BookOpen, ClipboardList, Award, CreditCard, Bell, LogOut,
  Shield, ShieldCheck, Activity, AlertTriangle, Eye, EyeOff,
  Loader2, Plus, Search, Zap, Fingerprint, Video,
  Mail, LogIn, QrCode, Download, Upload, Camera, Clock,
  ChevronRight, Users, Printer, Link2, XCircle, BarChart2,
  Hash, AlertCircle, Star, TrendingUp, Phone, MapPin,
  Building2, FileText, RotateCcw, CheckSquare, Cpu, Brain,
  Wifi, WifiOff, RefreshCw, ChevronDown, Globe, Info
} from "lucide-react";

// ── CONSTANTS ─────────────────────────────────────────────────────────────────

const CHAPTERS = [
  { id: 1, title: "Road Safety Fundamentals", duration: "45 min", color: "#C41E3A", topics: ["Traffic rules & signals", "Road signs & markings", "Safe following distance", "Night & rain driving"] },
  { id: 2, title: "First Aid Basics", duration: "60 min", color: "#2563EB", topics: ["Wound care & dressing", "Controlling bleeding", "Fracture immobilisation", "Burns treatment"] },
  { id: 3, title: "Emergency Response", duration: "35 min", color: "#059669", topics: ["Emergency call procedure", "Scene assessment", "Triage fundamentals", "Shock & trauma"] },
  { id: 4, title: "CPR & AED Techniques", duration: "40 min", color: "#D97706", topics: ["Adult CPR technique", "AED operation", "Choking rescue", "Paediatric CPR"] },
];

const QUESTIONS = [
  { q: "What is the minimum safe following distance on a highway?", opts: ["1 second", "2 seconds", "3 seconds", "4 seconds"], ans: 2 },
  { q: "In a road accident, what should you check FIRST?", opts: ["Vehicle damage", "Victim's consciousness", "Insurance papers", "Bystanders"], ans: 1 },
  { q: "The universal emergency number in India is:", opts: ["100", "108", "112", "199"], ans: 2 },
  { q: "How many chest compressions per minute in adult CPR?", opts: ["60–70", "80–90", "100–120", "130–140"], ans: 2 },
  { q: "For a deep wound, your first action should be:", opts: ["Apply antiseptic", "Apply firm direct pressure", "Remove embedded object", "Give water"], ans: 1 },
  { q: "The recovery position is used for:", opts: ["Cardiac arrest", "Unconscious patients who are breathing", "Fractures", "Choking"], ans: 1 },
  { q: "What does AED stand for?", opts: ["Advanced Emergency Device", "Automated External Defibrillator", "Arterial Electroshock Device", "Assisted Electrical Defuser"], ans: 1 },
  { q: "Blood Group O-negative is known as:", opts: ["Rare donor group", "Universal donor", "Universal recipient", "Common donor"], ans: 1 },
  { q: "Stopping distance INCREASES with:", opts: ["Lower speed", "Effective brakes", "Wet / slippery roads", "Good daylight visibility"], ans: 2 },
  { q: "Immediate treatment for a burn injury is:", opts: ["Apply butter or oil", "Cool under running water for 10 min", "Apply bandage immediately", "Pop the blister"], ans: 1 },
];

const TRAINING_PROGRAMS = [
  { id: "basic", name: "Basic Road Safety and First Aid Training For Driving Licence", fee: 300, duration: "3 hrs", audience: "For Driving Licence Applicants", color: "#C41E3A" },
  { id: "professional", name: "Professional First Aid Training", fee: 1500, duration: "8 hrs", audience: "Industries & Corporate", color: "#2563EB" },
  { id: "cpr", name: "CPR Training", fee: 500, duration: "4 hrs", audience: "General Public", color: "#059669" },
  { id: "school", name: "First Aid for Schools", fee: 800, duration: "6 hrs", audience: "Teachers & School Staff", color: "#D97706" },
];

const DISTRICTS = ["Ambala", "Gurugram", "Faridabad", "Rohtak", "Hisar", "Karnal", "Panipat", "Sonipat", "Yamunanagar", "Kurukshetra", "Panchkula", "Rewari"];

const CENTERS_BY_DISTRICT = {
  "Ambala": ["Ambala City", "Ambala Cantt", "Naraingarh", "Barara"],
  "Gurugram": ["Gurugram City", "Manesar", "Sohna"],
  "Faridabad": ["Faridabad City", "Ballabhgarh", "NIT Faridabad"],
  "Rohtak": ["Rohtak City", "Asthal Bohar"],
  "Hisar": ["Hisar City", "Hansi", "Narnaul"],
  "Karnal": ["Karnal City", "Assandh", "Nilokheri"],
  "Panipat": ["Panipat City", "Samalkha"],
  "Sonipat": ["Sonipat City", "Gohana"],
  "Yamunanagar": ["Jagadhri", "Radaur"],
  "Kurukshetra": ["Kurukshetra City", "Thanesar", "Pehowa"],
  "Panchkula": ["Panchkula City", "Kalka", "Morni"],
  "Rewari": ["Rewari City", "Dharuhera"],
};

const TRAINING_DATES = ["14/05/2026", "16/05/2026", "18/05/2026", "20/05/2026", "22/05/2026", "25/05/2026"];

const MOCK_CANDIDATES = [
  { id: "REG001", name: "Arjun Sharma", email: "arjun@example.com", phone: "9812345678", center: "Ambala City", program: "Basic Road Safety And First Aid Training For Driving Licence", progress: 100, status: "certified", score: 82, regDate: "2026-04-10" },
  { id: "REG002", name: "Priya Verma", email: "priya@example.com", phone: "9823456789", center: "Ambala City", program: "Basic Road Safety And First Aid Training For Driving Licence", progress: 75, status: "training", score: null, regDate: "2026-04-18" },
  { id: "REG003", name: "Rohit Patel", email: "rohit@example.com", phone: "9834567890", center: "Ambala City", program: "CPR Training", progress: 100, status: "assessment", score: 55, regDate: "2026-04-22" },
  { id: "REG004", name: "Sneha Gupta", email: "sneha@example.com", phone: "9845678901", center: "Panchkula City", program: "Professional First Aid Training", progress: 40, status: "training", score: null, regDate: "2026-05-01" },
  { id: "REG005", name: "Vikram Reddy", email: "vikram@example.com", phone: "9856789012", center: "Ambala City", program: "Basic Road Safety And First Aid Training For Driving Licence", progress: 100, status: "certified", score: 91, regDate: "2026-04-05" },
];

const AUDIT_LOGS = [
  { time: "2026-05-12 09:41:22", user: "REG001 – Arjun Sharma", action: "CERTIFICATE_DOWNLOAD", resource: "cert#IRCS-2026-A7F2E9", result: "success", ip: "103.21.x.x" },
  { time: "2026-05-12 09:12:04", user: "admin", action: "ADMIN_LOGIN", resource: "system", result: "success", ip: "192.168.1.5" },
  { time: "2026-05-12 08:55:19", user: "REG003 – Rohit Patel", action: "ASSESSMENT_SUBMIT", resource: "course#C1", result: "fail (55%)", ip: "49.37.x.x" },
  { time: "2026-05-11 18:30:11", user: "REG002 – Priya Verma", action: "VIDEO_PROGRESS", resource: "chapter#2 (75%)", result: "success", ip: "157.42.x.x" },
  { time: "2026-05-11 17:02:55", user: "instructor01", action: "DEPT_LOGIN", resource: "system", result: "success", ip: "10.0.0.22" },
  { time: "2026-05-11 15:14:33", user: "REG005 – Vikram Reddy", action: "CERTIFICATE_DOWNLOAD", resource: "cert#IRCS-2026-B3D1F7", result: "success", ip: "117.55.x.x" },
];

// ── UTILS ─────────────────────────────────────────────────────────────────────

function simpleHash(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 0x01000193);
  const hex = (h >>> 0).toString(16).toUpperCase().padStart(8, "0");
  const rev = hex.split("").reverse().join("");
  return `${hex}${rev}${hex.slice(0, 8)}`;
}

function formatHash(hash) {
  return hash.match(/.{1,4}/g).join(" ");
}

function QRCodeSVG({ data, size = 100 }) {
  const N = 21;
  let seed = 0x12345678;
  for (let i = 0; i < data.length; i++) { seed = ((seed << 5) - seed + data.charCodeAt(i)) | 0; }
  const rng = () => { seed = (Math.imul(1664525, seed) + 1013904223) | 0; return (seed >>> 0) / 0x100000000; };
  const M = Array.from({ length: N }, () => Array(N).fill(0));
  const finder = (r0, c0) => {
    for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++)
      M[r0 + r][c0 + c] = (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4)) ? 1 : 0;
  };
  finder(0, 0); finder(0, N - 7); finder(N - 7, 0);
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
    const fin = (r < 8 && c < 8) || (r < 8 && c >= N - 8) || (r >= N - 8 && c < 8);
    if (!fin) M[r][c] = rng() > 0.45 ? 1 : 0;
  }
  const cs = size / N;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display: "block" }}>
      <rect width={size} height={size} fill="white" />
      {M.map((row, r) => row.map((cell, c) => cell ? <rect key={`${r}-${c}`} x={c * cs} y={r * cs} width={cs} height={cs} fill="#0F172A" /> : null))}
    </svg>
  );
}

function ProgressBar({ value, color = "#C41E3A", height = 6 }) {
  return (
    <div style={{ height, background: "#E2E5ED", borderRadius: height, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${Math.min(100, Math.max(0, value))}%`, background: color, borderRadius: height, transition: "width 0.4s ease" }} />
    </div>
  );
}

function Badge({ children, color = "red" }) {
  const map = { red: ["#FDF2F4", "#C41E3A"], green: ["#EAF7F0", "#1A7A4A"], blue: ["#EEF4FF", "#1D4ED8"], amber: ["#FFFBEB", "#B45309"], gray: ["#F4F5FA", "#64748B"] };
  const [bg, text] = map[color] || map.gray;
  return <span style={{ background: bg, color: text, fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 20 }}>{children}</span>;
}

function Modal({ onClose, children, wide }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,0.7)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }} onClick={onClose}>
      <div style={{ background: "white", borderRadius: 16, maxWidth: wide ? 900 : 520, width: "100%", maxHeight: "90vh", overflowY: "auto", position: "relative" }} onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}

// ── IRCS HEADER COMPONENT (appears on every page) ─────────────────────────────

function IRCSHeader({ showNav = true, nav }) {
  return (
    <div style={{ background: "white", borderBottom: "3px solid #C41E3A", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
      {/* Top orange bar */}
      <div style={{ background: "#E8720C", padding: "4px 32px", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 16 }}>
        <span style={{ fontSize: 11, color: "white", fontWeight: 600 }}>🌐 haryanaredcross.in</span>
        <span style={{ fontSize: 11, color: "white" }}>|</span>
        <span style={{ fontSize: 11, color: "white", fontWeight: 600 }}>📞 +91-7696438770</span>
        {showNav && nav && (
          <>
            <span style={{ fontSize: 11, color: "white" }}>|</span>
            <button onClick={() => nav("home")} style={{ background: "none", border: "none", color: "white", fontSize: 11, fontWeight: 700, cursor: "pointer" }}>Logout</button>
          </>
        )}
      </div>
      {/* Main header branding */}
      <div style={{ padding: "12px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "white" }}>
        {/* Left logo: St. John Ambulance */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <svg width="70" height="70" viewBox="0 0 70 70">
            <circle cx="35" cy="35" r="33" fill="none" stroke="#1a1a1a" strokeWidth="2"/>
            <path d="M35 8 L35 62 M8 35 L62 35" stroke="#1a1a1a" strokeWidth="1"/>
            <text x="35" y="18" textAnchor="middle" fontSize="5.5" fontWeight="bold" fill="#1a1a1a">ST. JOHN</text>
            <text x="35" y="60" textAnchor="middle" fontSize="5.5" fontWeight="bold" fill="#1a1a1a">INDIA</text>
            <text x="10" y="37" textAnchor="middle" fontSize="4.5" fontWeight="bold" fill="#1a1a1a" transform="rotate(-90,10,37)">AMBULANCE</text>
            {/* Maltese cross */}
            <polygon points="35,18 38,26 46,26 40,31 42,39 35,34 28,39 30,31 24,26 32,26" fill="#1a1a1a" />
          </svg>
        </div>
        {/* Center branding */}
        <div style={{ textAlign: "center", flex: 1, padding: "0 20px" }}>
          <div style={{ fontSize: 11, color: "#C41E3A", fontWeight: 800, letterSpacing: 2, marginBottom: 2 }}>THROUGH HUMANITY TO PEACE</div>
          <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 22, fontWeight: 700, color: "#1a1a1a", lineHeight: 1.2 }}>Indian Red Cross Society</div>
          <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 14, color: "#1a1a1a", lineHeight: 1.4 }}>&amp;</div>
          <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 20, fontWeight: 700, color: "#1a1a1a", lineHeight: 1.2 }}>St. John Ambulance (India)</div>
          <div style={{ fontSize: 12, fontWeight: 800, color: "#1a1a1a", letterSpacing: 2, marginTop: 2 }}>HARYANA STATE BRANCH</div>
        </div>
        {/* Right logo: Red Cross */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <svg width="70" height="70" viewBox="0 0 70 70">
            <circle cx="35" cy="35" r="33" fill="none" stroke="#C41E3A" strokeWidth="2"/>
            <text x="35" y="15" textAnchor="middle" fontSize="5" fontWeight="bold" fill="#C41E3A">RED CROSS</text>
            <text x="35" y="62" textAnchor="middle" fontSize="5" fontWeight="bold" fill="#C41E3A">HARYANA</text>
            {/* Red cross */}
            <rect x="27" y="20" width="16" height="35" fill="#C41E3A"/>
            <rect x="17.5" y="30" width="35" height="15" fill="#C41E3A"/>
          </svg>
        </div>
      </div>
    </div>
  );
}

// ── IRCS FOOTER COMPONENT ─────────────────────────────────────────────────────

function IRCSFooter() {
  return (
    <footer style={{ background: "#1a1a1a" }}>
      <div style={{ background: "#C41E3A", padding: "20px 32px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 15, fontWeight: 700, color: "white" }}>Indian Red Cross Society &amp; St. John Ambulance (India)</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)", marginTop: 2 }}>Haryana State Branch — Road Safety Training Portal</div>
          </div>
          <div style={{ display: "flex", gap: 24 }}>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)" }}>
              <div style={{ fontWeight: 700, color: "white", marginBottom: 2 }}>Contact</div>
              <div>Red Cross Bhawan, Sector-16A, Chandigarh</div>
              <div>📞 +91-7696438770 | helpdesredcross@gmail.com</div>
            </div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)" }}>
              <div style={{ fontWeight: 700, color: "white", marginBottom: 2 }}>Portal Info</div>
              <div>GSTIN: 04ABGAS4405B1Z1</div>
              <div>© 2026 IRCS Haryana. All Rights Reserved.</div>
            </div>
          </div>
        </div>
      </div>
      <div style={{ background: "#0f0f0f", padding: "10px 32px", display: "flex", justifyContent: "center", alignItems: "center", gap: 8 }}>
        <Cpu size={13} color="#64748B" />
        <span style={{ fontSize: 11, color: "#64748B" }}>Powered by</span>
        <span style={{ fontSize: 12, fontWeight: 800, color: "#E8720C", letterSpacing: 0.5 }}>QuantData Solutions Pvt. Ltd.</span>
        <span style={{ fontSize: 11, color: "#444", marginLeft: 8 }}>| Anti-Fraud Technology Partner</span>
      </div>
    </footer>
  );
}

// ── HOME PAGE ─────────────────────────────────────────────────────────────────

function HomePage({ nav }) {
  const [showLogin, setShowLogin] = useState(false);
  const [loginTab, setLoginTab] = useState("applicant");
  const [adminId, setAdminId] = useState("admin");
  const [adminPw, setAdminPw] = useState("admin123");
  const [deptId, setDeptId] = useState("instructor");
  const [deptPw, setDeptPw] = useState("instructor123");
  const [showAdminPw, setShowAdminPw] = useState(false);
  const [showDeptPw, setShowDeptPw] = useState(false);

  const features = [
    { icon: Shield, title: "Cryptographic Certificate", desc: "SHA-256 signed. No template to steal or forge. Candidate photo embedded.", color: "#2563EB" },
    { icon: Video, title: "AI Proctored Assessment", desc: "Webcam records the exam. Face detection flags absence or impersonation.", color: "#7C3AED" },
    { icon: Lock, title: "Video Lock Technology", desc: "Training videos cannot be skipped. Assessment unlocks only after 100% completion.", color: "#C41E3A" },
    { icon: Fingerprint, title: "Biometric Registration", desc: "Live face captured at registration, cryptographically bound to certificate.", color: "#059669" },
    { icon: Brain, title: "AI Fraud Detection", desc: "Real-time anomaly scoring on every login, payment, and submission action.", color: "#D97706" },
    { icon: QrCode, title: "Live QR Verification", desc: "Any certificate QR scan hits live database. Photo and hash verified instantly.", color: "#0891B2" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#F4F5FA", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <IRCSHeader showNav={false} />

      {/* Nav bar */}
      <div style={{ background: "#1A2B5E", padding: "0 32px", height: 48, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", gap: 4 }}>
          {["Home", "About", "Training Programs", "Verify Certificate", "Contact"].map((item, i) => (
            <button key={item} onClick={() => { if (item === "Verify Certificate") nav("verify"); }} style={{ padding: "0 14px", height: 48, background: "none", border: "none", color: i === 0 ? "#E8720C" : "rgba(255,255,255,0.75)", fontWeight: i === 0 ? 700 : 400, fontSize: 13, cursor: "pointer", borderBottom: i === 0 ? "2px solid #E8720C" : "2px solid transparent" }}>
              {item}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => { setShowLogin(true); setLoginTab("applicant"); }} style={{ height: 34, padding: "0 16px", border: "1px solid rgba(255,255,255,0.4)", color: "white", background: "transparent", borderRadius: 6, fontWeight: 600, fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}>
            <LogIn size={13} /> Sign In
          </button>
          <button onClick={() => nav("register")} style={{ height: 34, padding: "0 16px", background: "#E8720C", color: "white", border: "none", borderRadius: 6, fontWeight: 600, fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}>
            Apply For Training <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* Hero banner */}
      <div style={{ background: "linear-gradient(135deg, #1A2B5E 0%, #0f1a3d 100%)", padding: "48px 32px", borderBottom: "4px solid #E8720C", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div style={{ maxWidth: 900, margin: "0 auto", position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40 }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(232,114,12,0.2)", border: "1px solid rgba(232,114,12,0.4)", borderRadius: 20, padding: "4px 14px", marginBottom: 16 }}>
              <Zap size={12} color="#E8720C" />
              <span style={{ fontSize: 12, color: "#E8720C", fontWeight: 700 }}>Digital Training Platform — Haryana Government</span>
            </div>
            <h1 style={{ fontSize: 36, fontWeight: 800, color: "white", margin: "0 0 8px", lineHeight: 1.15 }}>Road Safety & First Aid</h1>
            <h2 style={{ fontSize: 22, fontWeight: 600, color: "#E8720C", margin: "0 0 14px" }}>Training Certification Portal</h2>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", marginBottom: 24, maxWidth: 500, lineHeight: 1.7 }}>Complete your mandatory Road Safety training for Driving Licence online. Secure digital certificates with QR verification issued by Indian Red Cross Society, Haryana State Branch.</p>
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => nav("register")} style={{ height: 44, padding: "0 24px", background: "#E8720C", color: "white", border: "none", borderRadius: 8, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontSize: 14 }}>
                Apply For Training <ArrowRight size={16} />
              </button>
              <button onClick={() => nav("verify")} style={{ height: 44, padding: "0 20px", background: "transparent", color: "white", border: "1px solid rgba(255,255,255,0.35)", borderRadius: 8, fontWeight: 600, cursor: "pointer", fontSize: 13 }}>
                Verify Certificate
              </button>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, flexShrink: 0 }}>
            {[["2.4L+", "Certified Candidates"], ["0", "Forged Certificates"], ["₹300", "Basic Course Fee"], ["5 Yrs", "Certificate Validity"]].map(([n, l]) => (
              <div key={l} style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, padding: "16px 20px", textAlign: "center" }}>
                <div style={{ fontSize: 24, fontWeight: 900, color: "#E8720C" }}>{n}</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Training Programs */}
      <div style={{ maxWidth: 960, margin: "40px auto", padding: "0 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0F172A", margin: 0 }}>Training Programs</h2>
          <button onClick={() => nav("register")} style={{ display: "flex", alignItems: "center", gap: 6, background: "#E8720C", color: "white", border: "none", borderRadius: 6, padding: "8px 16px", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>Register Now <ArrowRight size={14} /></button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
          {TRAINING_PROGRAMS.map(p => (
            <div key={p.id} style={{ background: "white", borderRadius: 10, border: "1px solid #E2E5ED", padding: 20, display: "flex", justifyContent: "space-between", alignItems: "center", borderLeft: `4px solid ${p.color}` }}>
              <div>
                <div style={{ fontWeight: 700, color: "#0F172A", fontSize: 13, marginBottom: 4 }}>{p.name}</div>
                <div style={{ fontSize: 12, color: "#64748B", marginBottom: 8 }}>{p.audience}</div>
                <div style={{ display: "flex", gap: 12 }}>
                  <span style={{ fontSize: 13, color: p.color, fontWeight: 800 }}>₹{p.fee}</span>
                  <span style={{ fontSize: 12, color: "#64748B" }}>• {p.duration}</span>
                </div>
              </div>
              <button onClick={() => nav("register")} style={{ background: p.color, color: "white", border: "none", borderRadius: 6, padding: "8px 14px", fontWeight: 600, fontSize: 12, cursor: "pointer", flexShrink: 0 }}>Enrol</button>
            </div>
          ))}
        </div>
      </div>

      {/* Anti-fraud */}
      <div style={{ background: "#1A2B5E", padding: "40px 24px" }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: "white", textAlign: "center", marginBottom: 28 }}>Security & Anti-Fraud Technology</h2>
        <div style={{ maxWidth: 960, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {features.map(f => {
            const Icon = f.icon;
            return (
              <div key={f.title} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: 18 }}>
                <div style={{ width: 34, height: 34, background: `${f.color}22`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 10 }}>
                  <Icon size={16} color={f.color} />
                </div>
                <div style={{ fontWeight: 700, color: "white", fontSize: 13, marginBottom: 5 }}>{f.title}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", lineHeight: 1.6 }}>{f.desc}</div>
              </div>
            );
          })}
        </div>
      </div>

      <IRCSFooter />

      {/* Login Modal */}
      {showLogin && (
        <Modal onClose={() => setShowLogin(false)}>
          <div style={{ padding: "24px 24px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#0F172A" }}>Sign In</h2>
                <p style={{ margin: "3px 0 0", fontSize: 13, color: "#64748B" }}>Indian Red Cross Society — Haryana Portal</p>
              </div>
              <button onClick={() => setShowLogin(false)} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={20} color="#64748B" /></button>
            </div>
            <div style={{ display: "flex", borderBottom: "1px solid #E2E5ED", marginBottom: 20 }}>
              {["applicant", "admin", "department"].map(t => (
                <button key={t} onClick={() => setLoginTab(t)} style={{ flex: 1, padding: "10px 8px", background: "none", border: "none", borderBottom: loginTab === t ? "2px solid #C41E3A" : "2px solid transparent", color: loginTab === t ? "#C41E3A" : "#64748B", fontWeight: 600, fontSize: 13, cursor: "pointer", textTransform: "capitalize" }}>{t}</button>
              ))}
            </div>
          </div>
          <div style={{ padding: "0 24px 24px" }}>
            {loginTab === "applicant" && (
              <div>
                <div style={{ background: "#FFF8E7", border: "1px solid #E8720C33", borderRadius: 8, padding: 12, marginBottom: 16, fontSize: 12, color: "#92400E" }}>
                  Demo: Reg No. <code style={{ background: "white", padding: "1px 6px", borderRadius: 4, fontWeight: 700, color: "#0F172A" }}>2002653033</code> &nbsp; DOB: <code style={{ background: "white", padding: "1px 6px", borderRadius: 4, fontWeight: 700, color: "#0F172A" }}>1999-06-10</code>
                </div>
                <button onClick={() => { setShowLogin(false); nav("login"); }} style={{ width: "100%", height: 42, background: "#C41E3A", color: "white", border: "none", borderRadius: 8, fontWeight: 600, cursor: "pointer" }}>Go to Applicant Login</button>
              </div>
            )}
            {loginTab === "admin" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#0F172A", display: "block", marginBottom: 4 }}>Admin ID</label>
                  <input value={adminId} onChange={e => setAdminId(e.target.value)} style={{ width: "100%", height: 40, padding: "0 12px", border: "1px solid #E2E5ED", borderRadius: 8, fontSize: 13, boxSizing: "border-box" }} />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#0F172A", display: "block", marginBottom: 4 }}>Password</label>
                  <div style={{ position: "relative" }}>
                    <input type={showAdminPw ? "text" : "password"} value={adminPw} onChange={e => setAdminPw(e.target.value)} style={{ width: "100%", height: 40, padding: "0 36px 0 12px", border: "1px solid #E2E5ED", borderRadius: 8, fontSize: 13, boxSizing: "border-box" }} />
                    <button onClick={() => setShowAdminPw(!showAdminPw)} style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer" }}>{showAdminPw ? <EyeOff size={15} color="#64748B" /> : <Eye size={15} color="#64748B" />}</button>
                  </div>
                </div>
                <p style={{ fontSize: 11, color: "#64748B", textAlign: "center", margin: 0 }}>Demo: admin / admin123</p>
                <button onClick={() => { setShowLogin(false); nav("admin-dashboard"); }} disabled={!adminId || !adminPw} style={{ width: "100%", height: 42, background: !adminId || !adminPw ? "#E2E5ED" : "#1A2B5E", color: !adminId || !adminPw ? "#64748B" : "white", border: "none", borderRadius: 8, fontWeight: 600, cursor: "pointer" }}>Admin Login</button>
              </div>
            )}
            {loginTab === "department" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#0F172A", display: "block", marginBottom: 4 }}>Instructor ID</label>
                  <input value={deptId} onChange={e => setDeptId(e.target.value)} style={{ width: "100%", height: 40, padding: "0 12px", border: "1px solid #E2E5ED", borderRadius: 8, fontSize: 13, boxSizing: "border-box" }} />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#0F172A", display: "block", marginBottom: 4 }}>Password</label>
                  <div style={{ position: "relative" }}>
                    <input type={showDeptPw ? "text" : "password"} value={deptPw} onChange={e => setDeptPw(e.target.value)} style={{ width: "100%", height: 40, padding: "0 36px 0 12px", border: "1px solid #E2E5ED", borderRadius: 8, fontSize: 13, boxSizing: "border-box" }} />
                    <button onClick={() => setShowDeptPw(!showDeptPw)} style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer" }}>{showDeptPw ? <EyeOff size={15} color="#64748B" /> : <Eye size={15} color="#64748B" />}</button>
                  </div>
                </div>
                <p style={{ fontSize: 11, color: "#64748B", textAlign: "center", margin: 0 }}>Demo: instructor / instructor123</p>
                <button onClick={() => { setShowLogin(false); nav("dept-dashboard"); }} disabled={!deptId || !deptPw} style={{ width: "100%", height: 42, background: !deptId || !deptPw ? "#E2E5ED" : "#1A7A4A", color: !deptId || !deptPw ? "#64748B" : "white", border: "none", borderRadius: 8, fontWeight: 600, cursor: "pointer" }}>Instructor Login</button>
              </div>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── REGISTER PAGE ─────────────────────────────────────────────────────────────

function RegisterPage({ nav, regData, setRegData, userPhoto, setUserPhoto }) {
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    name: "", father: "", dob: "", gender: "", blood: "B+",
    mobile: "", email: "", aadhaar: "", address: "", city: "",
    state: "Maharashtra", pincode: "",
    program: "", district: "", center: "", trainingDate: "",
    mode: "Online"
  });
  const [captcha] = useState(() => { const c = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; return Array.from({ length: 6 }, () => c[Math.floor(Math.random() * c.length)]).join(""); });
  const [captchaInput, setCaptchaInput] = useState("");
  const fileRef = useRef();
  const videoRef = useRef();
  const canvasRef = useRef();
  const [camActive, setCamActive] = useState(false);
  const [camStream, setCamStream] = useState(null);

  const availableCenters = form.district ? (CENTERS_BY_DISTRICT[form.district] || []) : [];

  const startCam = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
      setCamStream(stream);
      setCamActive(true);
    } catch { alert("Camera not available. Please upload a photo instead."); }
  };

  const stopCam = () => {
    if (camStream) { camStream.getTracks().forEach(t => t.stop()); setCamStream(null); }
    setCamActive(false);
  };

  const capture = () => {
    const c = canvasRef.current;
    const v = videoRef.current;
    c.width = v.videoWidth; c.height = v.videoHeight;
    c.getContext("2d").drawImage(v, 0, 0);
    setUserPhoto(c.toDataURL("image/jpeg", 0.85));
    stopCam();
  };

  const handleFile = e => {
    const f = e.target.files[0];
    if (!f) return;
    if (f.size > 2 * 1024 * 1024) { alert("Photo must be less than 2MB."); return; }
    const r = new FileReader();
    r.onload = ev => setUserPhoto(ev.target.result);
    r.readAsDataURL(f);
  };

  const validate1 = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    else if (form.name.trim().length < 3) e.name = "Name must be at least 3 characters";
    if (!form.father.trim()) e.father = "Father/Husband name is required";
    if (!form.dob) e.dob = "Date of birth is required";
    else {
      const age = new Date().getFullYear() - new Date(form.dob).getFullYear();
      if (age < 18) e.dob = "Applicant must be at least 18 years old";
      if (age > 80) e.dob = "Please verify date of birth";
    }
    if (!form.gender) e.gender = "Gender is required";
    if (!form.mobile.trim()) e.mobile = "Mobile number is required";
    else if (!/^[6-9]\d{9}$/.test(form.mobile)) e.mobile = "Enter valid 10-digit mobile number";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter valid email address";
    if (form.aadhaar && !/^\d{12}$/.test(form.aadhaar.replace(/\s/g, ""))) e.aadhaar = "Aadhaar must be 12 digits";
    if (!form.address.trim()) e.address = "Address is required";
    if (!form.pincode.trim()) e.pincode = "PIN code is required";
    else if (!/^\d{6}$/.test(form.pincode)) e.pincode = "Enter valid 6-digit PIN code";
    if (!userPhoto) e.photo = "Please upload or capture your photo";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validate2 = () => {
    const e = {};
    if (!form.program) e.program = "Please select a training program";
    if (!form.district) e.district = "Please select a district";
    if (!form.center) e.center = "Please select a training centre";
    if (!form.trainingDate) e.trainingDate = "Please select a training date";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (step === 1) { if (validate1()) setStep(2); }
    else if (step === 2) { if (validate2()) setStep(3); }
    else {
      if (captchaInput.toUpperCase() !== captcha) { setErrors({ captcha: "Incorrect security code. Please try again." }); return; }
      const selectedProgram = TRAINING_PROGRAMS.find(p => p.id === form.program);
      setRegData({ ...form, programName: selectedProgram?.name || form.program, fee: selectedProgram?.fee || 300, regNo: `20026${Math.floor(Math.random() * 90000) + 10000}` });
      nav("payment");
    }
  };

  const InputField = ({ label, field, type = "text", placeholder, required, hint }) => (
    <div>
      <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 4 }}>
        {label} {required && <span style={{ color: "#C41E3A" }}>*</span>}
      </label>
      <input
        type={type} placeholder={placeholder} value={form[field]}
        onChange={e => { setForm({ ...form, [field]: e.target.value }); if (errors[field]) setErrors({ ...errors, [field]: null }); }}
        style={{ width: "100%", height: 40, padding: "0 12px", border: `1px solid ${errors[field] ? "#C41E3A" : "#D1D5DB"}`, borderRadius: 8, fontSize: 13, boxSizing: "border-box", background: "white" }}
      />
      {errors[field] && <div style={{ fontSize: 11, color: "#C41E3A", marginTop: 3 }}>⚠ {errors[field]}</div>}
      {hint && !errors[field] && <div style={{ fontSize: 11, color: "#64748B", marginTop: 3 }}>{hint}</div>}
    </div>
  );

  const steps = ["Personal Details & Photo", "Choose Training", "Review & Security"];

  return (
    <div style={{ minHeight: "100vh", background: "#F4F5FA", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <IRCSHeader showNav={false} />

      {/* Page header bar */}
      <div style={{ background: "#E8720C", padding: "0 32px", height: 44, display: "flex", alignItems: "center", gap: 10 }}>
        <button onClick={() => nav("home")} style={{ background: "none", border: "none", cursor: "pointer", color: "white", display: "flex", alignItems: "center", gap: 4, fontSize: 13 }}>
          <ArrowLeft size={15} /> Home
        </button>
        <span style={{ color: "rgba(255,255,255,0.5)" }}>›</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: "white" }}>Apply For Training</span>
      </div>

      <div style={{ maxWidth: 680, margin: "28px auto", padding: "0 20px" }}>
        {/* Steps */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: 24, background: "white", borderRadius: 10, border: "1px solid #E2E5ED", padding: "16px 20px" }}>
          {steps.map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: i + 1 <= step ? (i + 1 < step ? "#1A7A4A" : "#C41E3A") : "#E2E5ED", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {i + 1 < step ? <Check size={13} color="white" /> : <span style={{ fontSize: 12, fontWeight: 700, color: i + 1 === step ? "white" : "#64748B" }}>{i + 1}</span>}
                </div>
                <span style={{ fontSize: 12, color: i + 1 === step ? "#C41E3A" : i + 1 < step ? "#1A7A4A" : "#64748B", fontWeight: i + 1 === step ? 700 : 500, display: window.innerWidth > 500 ? "block" : "none" }}>{s}</span>
              </div>
              {i < steps.length - 1 && <div style={{ flex: 1, height: 2, background: i + 1 < step ? "#1A7A4A" : "#E2E5ED", margin: "0 10px" }} />}
            </div>
          ))}
        </div>

        <div style={{ background: "white", borderRadius: 12, border: "1px solid #E2E5ED", padding: 28, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>

          {/* STEP 1: Personal Details + Photo */}
          {step === 1 && (
            <div>
              <div style={{ marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid #F1F5F9" }}>
                <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#0F172A" }}>Personal Details &amp; Photo</h2>
                <p style={{ margin: "4px 0 0", fontSize: 12, color: "#64748B" }}>All fields marked with * are mandatory. Photo will appear on your certificate.</p>
              </div>

              {/* Photo upload section */}
              <div style={{ background: "#F8FAFF", border: "1px solid #DBEAFE", borderRadius: 10, padding: 16, marginBottom: 20 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#1D4ED8", marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>
                  <Camera size={15} /> Passport-size Photo <span style={{ color: "#C41E3A" }}>*</span>
                </div>
                <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div>
                    {userPhoto ? (
                      <div style={{ textAlign: "center" }}>
                        <img src={userPhoto} alt="Captured" style={{ width: 90, height: 100, objectFit: "cover", borderRadius: 6, border: "2px solid #C41E3A", display: "block", marginBottom: 6 }} />
                        <button onClick={() => setUserPhoto(null)} style={{ background: "none", border: "1px solid #E2E5ED", borderRadius: 4, padding: "3px 10px", cursor: "pointer", fontSize: 11, color: "#64748B" }}>Retake</button>
                      </div>
                    ) : (
                      <div style={{ width: 90, height: 100, border: "2px dashed #CBD5E1", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", background: "#F8FAFC" }}>
                        <Camera size={28} color="#CBD5E1" />
                      </div>
                    )}
                  </div>
                  <div style={{ flex: 1 }}>
                    {!userPhoto && !camActive && (
                      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} style={{ display: "none" }} />
                        <button onClick={() => fileRef.current.click()} style={{ height: 38, background: "white", border: "1px solid #D1D5DB", borderRadius: 6, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, padding: "0 14px", color: "#374151", fontWeight: 600, fontSize: 12 }}>
                          <Upload size={14} /> Upload from Device
                        </button>
                        <button onClick={startCam} style={{ height: 38, background: "white", border: "1px solid #D1D5DB", borderRadius: 6, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, padding: "0 14px", color: "#374151", fontWeight: 600, fontSize: 12 }}>
                          <Camera size={14} /> Open Webcam
                        </button>
                        <div style={{ fontSize: 11, color: "#64748B", lineHeight: 1.5 }}>
                          • Clear face, plain background<br />
                          • Max size: 2MB (JPG/PNG)<br />
                          • No glasses, hat or mask
                        </div>
                      </div>
                    )}
                    {camActive && (
                      <div>
                        <video ref={videoRef} autoPlay muted style={{ width: "100%", maxHeight: 140, borderRadius: 6, background: "#000", display: "block" }} />
                        <canvas ref={canvasRef} style={{ display: "none" }} />
                        <div style={{ marginTop: 6, display: "flex", gap: 6 }}>
                          <button onClick={capture} style={{ flex: 1, background: "#C41E3A", color: "white", border: "none", borderRadius: 6, padding: "7px 0", fontWeight: 600, fontSize: 12, cursor: "pointer" }}>📷 Capture</button>
                          <button onClick={stopCam} style={{ background: "none", border: "1px solid #E2E5ED", borderRadius: 6, padding: "7px 12px", cursor: "pointer", fontSize: 12 }}>Cancel</button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                {errors.photo && <div style={{ fontSize: 11, color: "#C41E3A", marginTop: 6 }}>⚠ {errors.photo}</div>}
              </div>

              {/* Personal fields */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <div style={{ gridColumn: "1 / -1" }}>
                  <InputField label="Full Name (as per Aadhaar)" field="name" placeholder="e.g. Prathmesh Suresh Khedekar" required />
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <InputField label="Father / Husband Name" field="father" placeholder="e.g. Suresh Prabhakar Khedekar" required />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 4 }}>Date of Birth <span style={{ color: "#C41E3A" }}>*</span></label>
                  <input type="date" value={form.dob} onChange={e => { setForm({ ...form, dob: e.target.value }); if (errors.dob) setErrors({ ...errors, dob: null }); }} style={{ width: "100%", height: 40, padding: "0 12px", border: `1px solid ${errors.dob ? "#C41E3A" : "#D1D5DB"}`, borderRadius: 8, fontSize: 13, boxSizing: "border-box" }} />
                  {errors.dob && <div style={{ fontSize: 11, color: "#C41E3A", marginTop: 3 }}>⚠ {errors.dob}</div>}
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 4 }}>Gender <span style={{ color: "#C41E3A" }}>*</span></label>
                  <select value={form.gender} onChange={e => { setForm({ ...form, gender: e.target.value }); if (errors.gender) setErrors({ ...errors, gender: null }); }} style={{ width: "100%", height: 40, padding: "0 12px", border: `1px solid ${errors.gender ? "#C41E3A" : "#D1D5DB"}`, borderRadius: 8, fontSize: 13 }}>
                    <option value="">-- Select --</option>
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                  {errors.gender && <div style={{ fontSize: 11, color: "#C41E3A", marginTop: 3 }}>⚠ {errors.gender}</div>}
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 4 }}>Blood Group</label>
                  <select value={form.blood} onChange={e => setForm({ ...form, blood: e.target.value })} style={{ width: "100%", height: 40, padding: "0 12px", border: "1px solid #D1D5DB", borderRadius: 8, fontSize: 13 }}>
                    {["A+", "A−", "B+", "B−", "AB+", "AB−", "O+", "O−"].map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>
                <InputField label="Aadhaar Number" field="aadhaar" placeholder="xxxx xxxx xxxx" hint="Optional — for identity verification" />
                <InputField label="Mobile Number" field="mobile" type="tel" placeholder="9876543210" required />
                <InputField label="Email Address" field="email" type="email" placeholder="you@example.com" required />
                <div style={{ gridColumn: "1 / -1" }}>
                  <InputField label="Full Address" field="address" placeholder="Room No, Building, Street, Area" required />
                </div>
                <InputField label="City / Town" field="city" placeholder="e.g. Thane" />
                <InputField label="PIN Code" field="pincode" placeholder="400612" required />
              </div>
            </div>
          )}

          {/* STEP 2: Choose Training */}
          {step === 2 && (
            <div>
              <div style={{ marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid #F1F5F9" }}>
                <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#0F172A" }}>Choose Training Program &amp; Centre</h2>
                <p style={{ margin: "4px 0 0", fontSize: 12, color: "#64748B" }}>Select your preferred program, district centre, and training date.</p>
              </div>

              {/* Program selection */}
              <div style={{ marginBottom: 18 }}>
                <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 8 }}>Training Program <span style={{ color: "#C41E3A" }}>*</span></label>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {TRAINING_PROGRAMS.map(p => (
                    <div key={p.id} onClick={() => { setForm({ ...form, program: p.id }); if (errors.program) setErrors({ ...errors, program: null }); }}
                      style={{ border: `2px solid ${form.program === p.id ? p.color : "#E2E5ED"}`, borderRadius: 8, padding: "12px 16px", cursor: "pointer", background: form.program === p.id ? `${p.color}08` : "white", display: "flex", justifyContent: "space-between", alignItems: "center", transition: "all 0.15s" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 18, height: 18, borderRadius: "50%", border: `2px solid ${form.program === p.id ? p.color : "#E2E5ED"}`, background: form.program === p.id ? p.color : "white", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          {form.program === p.id && <div style={{ width: 7, height: 7, borderRadius: "50%", background: "white" }} />}
                        </div>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 700, color: "#0F172A" }}>{p.name}</div>
                          <div style={{ fontSize: 11, color: "#64748B" }}>{p.audience} · {p.duration}</div>
                        </div>
                      </div>
                      <div style={{ fontSize: 16, fontWeight: 800, color: p.color, flexShrink: 0 }}>₹{p.fee}</div>
                    </div>
                  ))}
                </div>
                {errors.program && <div style={{ fontSize: 11, color: "#C41E3A", marginTop: 4 }}>⚠ {errors.program}</div>}
              </div>

              {/* District & Centre */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 4 }}>District Centre <span style={{ color: "#C41E3A" }}>*</span></label>
                  <select value={form.district} onChange={e => { setForm({ ...form, district: e.target.value, center: "" }); if (errors.district) setErrors({ ...errors, district: null }); }} style={{ width: "100%", height: 40, padding: "0 12px", border: `1px solid ${errors.district ? "#C41E3A" : "#D1D5DB"}`, borderRadius: 8, fontSize: 13 }}>
                    <option value="">-- Select District --</option>
                    {DISTRICTS.map(d => <option key={d}>{d}</option>)}
                  </select>
                  {errors.district && <div style={{ fontSize: 11, color: "#C41E3A", marginTop: 3 }}>⚠ {errors.district}</div>}
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 4 }}>Training Centre <span style={{ color: "#C41E3A" }}>*</span></label>
                  <select value={form.center} onChange={e => { setForm({ ...form, center: e.target.value }); if (errors.center) setErrors({ ...errors, center: null }); }} disabled={!form.district} style={{ width: "100%", height: 40, padding: "0 12px", border: `1px solid ${errors.center ? "#C41E3A" : "#D1D5DB"}`, borderRadius: 8, fontSize: 13, background: !form.district ? "#F4F5FA" : "white" }}>
                    <option value="">-- Select Centre --</option>
                    {availableCenters.map(c => <option key={c}>{c}</option>)}
                  </select>
                  {errors.center && <div style={{ fontSize: 11, color: "#C41E3A", marginTop: 3 }}>⚠ {errors.center}</div>}
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 4 }}>Select Training Date <span style={{ color: "#C41E3A" }}>*</span></label>
                  <select value={form.trainingDate} onChange={e => { setForm({ ...form, trainingDate: e.target.value }); if (errors.trainingDate) setErrors({ ...errors, trainingDate: null }); }} style={{ width: "100%", height: 40, padding: "0 12px", border: `1px solid ${errors.trainingDate ? "#C41E3A" : "#D1D5DB"}`, borderRadius: 8, fontSize: 13 }}>
                    <option value="">-- Select Date --</option>
                    {TRAINING_DATES.map(d => <option key={d}>{d}</option>)}
                  </select>
                  {errors.trainingDate && <div style={{ fontSize: 11, color: "#C41E3A", marginTop: 3 }}>⚠ {errors.trainingDate}</div>}
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 700, color: "#374151", display: "block", marginBottom: 4 }}>Mode of Training</label>
                  <select value={form.mode} onChange={e => setForm({ ...form, mode: e.target.value })} style={{ width: "100%", height: 40, padding: "0 12px", border: "1px solid #D1D5DB", borderRadius: 8, fontSize: 13 }}>
                    <option>Online</option>
                    <option>Offline</option>
                  </select>
                </div>
              </div>

              {form.program && form.center && form.trainingDate && (
                <div style={{ marginTop: 16, background: "#F0FDF4", border: "1px solid #86EFAC", borderRadius: 8, padding: 12, fontSize: 12, color: "#166534" }}>
                  <strong>Selected:</strong> {TRAINING_PROGRAMS.find(p => p.id === form.program)?.name} · {form.center} · {form.trainingDate} · {form.mode} · Fee: ₹{TRAINING_PROGRAMS.find(p => p.id === form.program)?.fee}
                </div>
              )}
            </div>
          )}

          {/* STEP 3: Review & Security */}
          {step === 3 && (
            <div>
              <h2 style={{ margin: "0 0 16px", fontSize: 17, fontWeight: 700, color: "#0F172A" }}>Review Application &amp; Security Verification</h2>
              <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
                {userPhoto && <img src={userPhoto} alt="You" style={{ width: 80, height: 90, objectFit: "cover", borderRadius: 6, border: "2px solid #C41E3A", flexShrink: 0 }} />}
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: "#0F172A" }}>{form.name || "—"}</div>
                  <div style={{ fontSize: 12, color: "#64748B" }}>S/D/W/O: {form.father}</div>
                  <div style={{ fontSize: 12, color: "#64748B" }}>DOB: {form.dob} | {form.gender}</div>
                  <div style={{ fontSize: 12, color: "#64748B" }}>{form.mobile} | {form.email}</div>
                  <div style={{ marginTop: 6 }}><Badge color="red">{TRAINING_PROGRAMS.find(p => p.id === form.program)?.name?.slice(0, 40)}...</Badge></div>
                </div>
              </div>

              <div style={{ background: "#F4F5FA", borderRadius: 8, padding: 14, marginBottom: 16 }}>
                {[
                  ["Address", `${form.address}, ${form.city}, ${form.state} — ${form.pincode}`],
                  ["Blood Group", form.blood],
                  ["Training Centre", form.center],
                  ["District", form.district],
                  ["Training Date", form.trainingDate],
                  ["Mode", form.mode],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #E2E5ED", fontSize: 12 }}>
                    <span style={{ color: "#64748B", fontWeight: 600 }}>{k}</span>
                    <span style={{ color: "#0F172A", maxWidth: 280, textAlign: "right" }}>{v || "—"}</span>
                  </div>
                ))}
              </div>

              <div style={{ background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: 8, padding: 14, marginBottom: 16 }}>
                <div style={{ fontWeight: 700, color: "#92400E", marginBottom: 8, fontSize: 13 }}>Enter Security Code <span style={{ color: "#C41E3A" }}>*</span></div>
                <div style={{ fontFamily: "monospace", fontSize: 30, fontWeight: 900, color: "#C41E3A", letterSpacing: 10, textAlign: "center", background: "white", borderRadius: 6, padding: 12, marginBottom: 10, border: "1px dashed #FDE68A", userSelect: "none", textDecoration: "line-through wavy #CBD5E1" }}>{captcha}</div>
                <input value={captchaInput} onChange={e => { setCaptchaInput(e.target.value.toUpperCase()); setErrors({ ...errors, captcha: null }); }} placeholder="Enter code shown above" maxLength={6} style={{ width: "100%", height: 40, padding: "0 12px", border: `1px solid ${errors.captcha ? "#C41E3A" : "#D1D5DB"}`, borderRadius: 8, fontSize: 18, fontFamily: "monospace", letterSpacing: 6, textAlign: "center", boxSizing: "border-box" }} />
                {errors.captcha && <div style={{ fontSize: 11, color: "#C41E3A", marginTop: 4 }}>⚠ {errors.captcha}</div>}
              </div>

              <div style={{ background: "#EEF4FF", borderRadius: 8, padding: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: 13, color: "#1D4ED8", fontWeight: 600 }}>Course Fee (incl. GST)</div>
                <div style={{ fontWeight: 900, color: "#C41E3A", fontSize: 22 }}>₹{TRAINING_PROGRAMS.find(p => p.id === form.program)?.fee || 300}</div>
              </div>
            </div>
          )}

          <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
            {step > 1 && <button onClick={() => { setStep(step - 1); setErrors({}); }} style={{ flex: 1, height: 44, background: "white", border: "1px solid #E2E5ED", borderRadius: 8, fontWeight: 600, cursor: "pointer", fontSize: 13, color: "#374151" }}>← Back</button>}
            <button onClick={next} style={{ flex: 2, height: 44, background: step === 3 ? "#1A7A4A" : "#C41E3A", color: "white", border: "none", borderRadius: 8, fontWeight: 700, cursor: "pointer", fontSize: 14 }}>
              {step === 3 ? "✓ Proceed to Payment" : "Next →"}
            </button>
          </div>
        </div>
      </div>
      <IRCSFooter />
    </div>
  );
}

// ── LOGIN PAGE ────────────────────────────────────────────────────────────────

function LoginPage({ nav }) {
  const [regNo, setRegNo] = useState("2002653033");
  const [dob, setDob] = useState("1999-06-10");
  const [captcha] = useState(() => { const c = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; return Array.from({ length: 6 }, () => c[Math.floor(Math.random() * c.length)]).join(""); });
  const [captchaInput, setCaptchaInput] = useState("");
  const [loading, setLoading] = useState(false);
  const valid = regNo && dob && captchaInput.toUpperCase() === captcha;

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); nav("dashboard"); }, 1200);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F4F5FA", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <IRCSHeader showNav={false} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "calc(100vh - 200px)", padding: 24 }}>
        <div style={{ width: 400, background: "white", borderRadius: 16, border: "1px solid #E2E5ED", padding: 32, boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}>
          <button onClick={() => nav("home")} style={{ background: "none", border: "none", cursor: "pointer", color: "#C41E3A", display: "flex", alignItems: "center", gap: 4, marginBottom: 20, fontSize: 13 }}>
            <ArrowLeft size={14} /> Back to Home
          </button>
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={{ width: 52, height: 52, background: "#FDF2F4", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}><Lock size={24} color="#C41E3A" /></div>
            <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#0F172A" }}>Applicant Login</h1>
            <p style={{ margin: "6px 0 0", fontSize: 13, color: "#64748B" }}>Access your training dashboard</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#0F172A", display: "block", marginBottom: 4 }}>Registration Number</label>
              <input value={regNo} onChange={e => setRegNo(e.target.value)} placeholder="2002653033" style={{ width: "100%", height: 42, padding: "0 12px", border: "1px solid #E2E5ED", borderRadius: 8, fontSize: 14, boxSizing: "border-box" }} />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#0F172A", display: "block", marginBottom: 4 }}>Date of Birth</label>
              <input type="date" value={dob} onChange={e => setDob(e.target.value)} style={{ width: "100%", height: 42, padding: "0 12px", border: "1px solid #E2E5ED", borderRadius: 8, fontSize: 14, boxSizing: "border-box" }} />
            </div>
            <div style={{ background: "#FDF2F4", border: "1px solid #C41E3A22", borderRadius: 8, padding: 14 }}>
              <div style={{ fontFamily: "monospace", fontSize: 26, fontWeight: 900, color: "#C41E3A", letterSpacing: 8, textAlign: "center", marginBottom: 10, userSelect: "none" }}>{captcha}</div>
              <input value={captchaInput} onChange={e => setCaptchaInput(e.target.value.toUpperCase())} placeholder="Enter code" maxLength={6} style={{ width: "100%", height: 38, padding: "0 12px", border: "1px solid #E2E5ED", borderRadius: 6, fontSize: 16, fontFamily: "monospace", letterSpacing: 4, textAlign: "center", boxSizing: "border-box" }} />
            </div>
            <button onClick={handleLogin} disabled={!valid || loading} style={{ height: 44, background: valid && !loading ? "#C41E3A" : "#E2E5ED", color: valid && !loading ? "white" : "#64748B", border: "none", borderRadius: 8, fontWeight: 600, cursor: valid && !loading ? "pointer" : "not-allowed", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              {loading ? <><Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} /> Verifying...</> : <><Shield size={16} /> Login Securely</>}
            </button>
          </div>
          <p style={{ textAlign: "center", fontSize: 12, color: "#64748B", marginTop: 16 }}>Demo: Reg <code>2002653033</code> | DOB <code>1999-06-10</code></p>
        </div>
      </div>
      <IRCSFooter />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

// ── PAYMENT PAGE (Razorpay-style) ─────────────────────────────────────────────

function PaymentPage({ nav, regData }) {
  const [payTab, setPayTab] = useState("upi");
  const [processing, setProcessing] = useState(false);
  const [upiId, setUpiId] = useState("");
  const [cardNo, setCardNo] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExp, setCardExp] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [showCvv, setShowCvv] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes
  const [netBank, setNetBank] = useState("");
  const timerRef = useRef(null);

  const prog = TRAINING_PROGRAMS.find(p => p.id === regData?.program) || TRAINING_PROGRAMS[0];
  const fee = prog.fee;
  const gst = Math.round(fee * 0.18);
  const total = fee + gst;

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timerRef.current); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  const fmt = s => `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

  const banks = ["State Bank of India", "HDFC Bank", "ICICI Bank", "Axis Bank", "Kotak Mahindra Bank", "Punjab National Bank", "Bank of Baroda", "IDBI Bank", "Union Bank of India", "Canara Bank"];

  const wallets = [
    { name: "PhonePe", color: "#5f259f" }, { name: "Google Pay", color: "#4285F4" },
    { name: "Paytm", color: "#002970" }, { name: "Amazon Pay", color: "#FF9900" },
  ];

  const pay = () => {
    if (timeLeft === 0) { alert("Payment session expired. Please try again."); return; }
    setProcessing(true);
    setTimeout(() => nav("receipt"), 2500);
  };

  const formatCard = v => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const formatExp = v => v.replace(/\D/g, "").slice(0, 4).replace(/(\d{2})(\d)/, "$1/$2");

  return (
    <div style={{ minHeight: "100vh", background: "#F4F5FA", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <IRCSHeader showNav={false} />

      {/* Razorpay-style payment window */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "calc(100vh - 180px)", padding: 16 }}>
        <div style={{ width: 820, background: "white", borderRadius: 16, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.15)", border: "1px solid #E2E5ED" }}>
          {/* Header */}
          <div style={{ background: "#072654", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 36, height: 36, background: "#C41E3A", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Plus size={18} color="white" strokeWidth={3} />
              </div>
              <div>
                <div style={{ color: "white", fontWeight: 700, fontSize: 13 }}>IRCS Haryana — Secure Payment</div>
                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 11 }}>{regData?.name || "Applicant"} | Reg: {regData?.regNo || "—"}</div>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 11, marginBottom: 2 }}>Amount Due</div>
              <div style={{ color: "#FFD700", fontWeight: 900, fontSize: 22 }}>₹{total}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 4, justifyContent: "flex-end", marginTop: 4 }}>
                <Clock size={11} color={timeLeft < 30 ? "#FF4444" : "#4ade80"} />
                <span style={{ fontSize: 13, fontWeight: 800, fontFamily: "monospace", color: timeLeft < 30 ? "#FF4444" : "#4ade80" }}>{fmt(timeLeft)}</span>
                <span style={{ fontSize: 10, color: "rgba(255,255,255,0.4)" }}>session</span>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", height: 480 }}>
            {/* Left sidebar — payment methods */}
            <div style={{ width: 220, background: "#F8FAFC", borderRight: "1px solid #E2E5ED", padding: "16px 0", overflowY: "auto" }}>
              <div style={{ fontSize: 10, fontWeight: 800, color: "#94A3B8", letterSpacing: 1.5, padding: "0 16px", marginBottom: 8 }}>PAYMENT METHOD</div>
              {[
                { id: "upi", label: "UPI", icon: "₹", desc: "PhonePe, GPay, BHIM" },
                { id: "card", label: "Credit / Debit Card", icon: "💳", desc: "Visa, Mastercard, RuPay" },
                { id: "netbanking", label: "Net Banking", icon: "🏦", desc: "60+ banks" },
                { id: "wallet", label: "Mobile Wallets", icon: "📱", desc: "Paytm, Amazon Pay" },
                { id: "emi", label: "EMI", icon: "📅", desc: "No-cost EMI options" },
              ].map(m => (
                <button key={m.id} onClick={() => setPayTab(m.id)} style={{ width: "100%", padding: "12px 16px", background: payTab === m.id ? "white" : "transparent", border: "none", borderLeft: payTab === m.id ? "3px solid #C41E3A" : "3px solid transparent", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, textAlign: "left" }}>
                  <span style={{ fontSize: 18, width: 24, textAlign: "center" }}>{m.icon}</span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: payTab === m.id ? 700 : 500, color: payTab === m.id ? "#0F172A" : "#374151" }}>{m.label}</div>
                    <div style={{ fontSize: 10, color: "#94A3B8" }}>{m.desc}</div>
                  </div>
                </button>
              ))}
            </div>

            {/* Right panel — payment form */}
            <div style={{ flex: 1, padding: 24, overflowY: "auto" }}>
              {payTab === "upi" && (
                <div>
                  <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700, color: "#0F172A" }}>Pay via UPI</h3>
                  <div style={{ marginBottom: 16 }}>
                    <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>Enter UPI ID</label>
                    <div style={{ display: "flex", gap: 8 }}>
                      <input value={upiId} onChange={e => setUpiId(e.target.value)} placeholder="yourname@upi / 9876543210@paytm" style={{ flex: 1, height: 42, padding: "0 12px", border: "1px solid #D1D5DB", borderRadius: 8, fontSize: 13, boxSizing: "border-box" }} />
                      <button onClick={() => {}} style={{ height: 42, padding: "0 14px", background: "#1A2B5E", color: "white", border: "none", borderRadius: 8, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>Verify</button>
                    </div>
                  </div>
                  <div style={{ textAlign: "center", color: "#94A3B8", fontSize: 12, margin: "16px 0" }}>— OR scan QR code to pay —</div>
                  <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
                    <div style={{ border: "2px solid #E2E5ED", borderRadius: 8, padding: 10, background: "white" }}>
                      <QRCodeSVG data={`upi://pay?pa=ircsharyana@sbi&pn=IRCS+Haryana&am=${total}&cu=INR&tn=Training+Fee`} size={120} />
                      <div style={{ textAlign: "center", fontSize: 10, color: "#94A3B8", marginTop: 6 }}>ircsharyana@sbi · ₹{total}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
                    {["PhonePe", "GPay", "BHIM", "Paytm"].map(app => (
                      <div key={app} style={{ background: "#F4F5FA", borderRadius: 6, padding: "6px 12px", fontSize: 11, fontWeight: 600, color: "#374151" }}>{app}</div>
                    ))}
                  </div>
                </div>
              )}

              {payTab === "card" && (
                <div>
                  <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700, color: "#0F172A" }}>Credit / Debit Card</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 4 }}>Card Number</label>
                      <input value={cardNo} onChange={e => setCardNo(formatCard(e.target.value))} placeholder="0000 0000 0000 0000" maxLength={19} style={{ width: "100%", height: 42, padding: "0 12px", border: "1px solid #D1D5DB", borderRadius: 8, fontSize: 14, fontFamily: "monospace", letterSpacing: 2, boxSizing: "border-box" }} />
                    </div>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 4 }}>Cardholder Name</label>
                      <input value={cardName} onChange={e => setCardName(e.target.value.toUpperCase())} placeholder="NAME AS ON CARD" style={{ width: "100%", height: 42, padding: "0 12px", border: "1px solid #D1D5DB", borderRadius: 8, fontSize: 13, boxSizing: "border-box" }} />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                      <div>
                        <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 4 }}>Expiry</label>
                        <input value={cardExp} onChange={e => setCardExp(formatExp(e.target.value))} placeholder="MM/YY" maxLength={5} style={{ width: "100%", height: 42, padding: "0 12px", border: "1px solid #D1D5DB", borderRadius: 8, fontSize: 14, fontFamily: "monospace", boxSizing: "border-box" }} />
                      </div>
                      <div>
                        <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 4 }}>CVV</label>
                        <div style={{ position: "relative" }}>
                          <input type={showCvv ? "text" : "password"} value={cardCvv} onChange={e => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="•••" maxLength={4} style={{ width: "100%", height: 42, padding: "0 36px 0 12px", border: "1px solid #D1D5DB", borderRadius: 8, fontSize: 14, fontFamily: "monospace", boxSizing: "border-box" }} />
                          <button onClick={() => setShowCvv(!showCvv)} style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer" }}>{showCvv ? <EyeOff size={14} color="#94A3B8" /> : <Eye size={14} color="#94A3B8" />}</button>
                        </div>
                      </div>
                    </div>
                    <div style={{ background: "#F0FDF4", border: "1px solid #86EFAC", borderRadius: 6, padding: "8px 12px", fontSize: 11, color: "#166534", display: "flex", gap: 6 }}>
                      <Shield size={13} style={{ flexShrink: 0, marginTop: 1 }} /> 256-bit SSL encrypted · PCI DSS Level 1 certified · RuPay/Visa/Mastercard accepted
                    </div>
                  </div>
                </div>
              )}

              {payTab === "netbanking" && (
                <div>
                  <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700, color: "#0F172A" }}>Net Banking</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 14 }}>
                    {banks.slice(0, 6).map(b => (
                      <button key={b} onClick={() => setNetBank(b)} style={{ padding: "10px 12px", border: `1px solid ${netBank === b ? "#C41E3A" : "#E2E5ED"}`, borderRadius: 6, background: netBank === b ? "#FDF2F4" : "white", cursor: "pointer", fontSize: 12, fontWeight: netBank === b ? 700 : 500, color: netBank === b ? "#C41E3A" : "#374151", textAlign: "left", display: "flex", alignItems: "center", gap: 6 }}>
                        <span style={{ fontSize: 16 }}>🏦</span> {b}
                      </button>
                    ))}
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 4 }}>All Banks</label>
                    <select value={netBank} onChange={e => setNetBank(e.target.value)} style={{ width: "100%", height: 40, padding: "0 12px", border: "1px solid #D1D5DB", borderRadius: 8, fontSize: 13 }}>
                      <option value="">-- Select Bank --</option>
                      {banks.map(b => <option key={b}>{b}</option>)}
                    </select>
                  </div>
                </div>
              )}

              {payTab === "wallet" && (
                <div>
                  <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700, color: "#0F172A" }}>Mobile Wallets</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {wallets.map(w => (
                      <button key={w.name} onClick={() => setNetBank(w.name)} style={{ padding: "14px 16px", border: `1px solid ${netBank === w.name ? w.color : "#E2E5ED"}`, borderRadius: 8, background: netBank === w.name ? `${w.color}08` : "white", cursor: "pointer", display: "flex", alignItems: "center", gap: 12, textAlign: "left" }}>
                        <div style={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${netBank === w.name ? w.color : "#E2E5ED"}`, background: netBank === w.name ? w.color : "white", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          {netBank === w.name && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "white" }} />}
                        </div>
                        <span style={{ fontSize: 14, fontWeight: 700, color: "#0F172A" }}>{w.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {payTab === "emi" && (
                <div>
                  <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700, color: "#0F172A" }}>EMI Options</h3>
                  <div style={{ background: "#FFF8E7", border: "1px solid #FDE68A", borderRadius: 8, padding: 12, fontSize: 12, color: "#92400E", marginBottom: 14 }}>
                    EMI is available on credit cards of select banks. Minimum amount ₹500.
                  </div>
                  {total >= 500 ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {[3, 6, 9, 12].map(months => (
                        <div key={months} style={{ border: "1px solid #E2E5ED", borderRadius: 8, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div>
                            <div style={{ fontWeight: 700, fontSize: 13, color: "#0F172A" }}>{months} Months</div>
                            <div style={{ fontSize: 11, color: "#64748B" }}>No-cost EMI</div>
                          </div>
                          <div style={{ textAlign: "right" }}>
                            <div style={{ fontWeight: 800, color: "#C41E3A" }}>₹{Math.ceil(total / months)}/mo</div>
                            <div style={{ fontSize: 11, color: "#64748B" }}>Total ₹{total}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div style={{ color: "#64748B", fontSize: 13, textAlign: "center", padding: 24 }}>Minimum amount for EMI is ₹500</div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div style={{ borderTop: "1px solid #E2E5ED", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Lock size={14} color="#64748B" />
              <span style={{ fontSize: 11, color: "#94A3B8" }}>Secured by SSL · PCI DSS Certified · RBI Licensed Payment Gateway</span>
            </div>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <div style={{ background: "#F4F5FA", borderRadius: 6, padding: "6px 12px" }}>
                <div style={{ fontSize: 10, color: "#94A3B8" }}>Total</div>
                <div style={{ fontWeight: 900, color: "#C41E3A", fontSize: 16 }}>₹{total}</div>
              </div>
              <button onClick={pay} disabled={processing || timeLeft === 0} style={{ height: 44, padding: "0 28px", background: processing || timeLeft === 0 ? "#94A3B8" : "#C41E3A", color: "white", border: "none", borderRadius: 10, fontWeight: 700, fontSize: 14, cursor: processing || timeLeft === 0 ? "not-allowed" : "pointer", display: "flex", alignItems: "center", gap: 8 }}>
                {processing ? <><Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} /> Processing…</> : timeLeft === 0 ? "Session Expired" : `Pay ₹${total}`}
              </button>
            </div>
          </div>
        </div>
      </div>
      <IRCSFooter />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

// ── RECEIPT PAGE (Printable like Red Cross PDF) ───────────────────────────────

function ReceiptPage({ nav, regData }) {
  const txnId = `11000${Math.floor(Math.random() * 900000000) + 100000000}`;
  const date = "11/05/2026";
  const prog = TRAINING_PROGRAMS.find(p => p.id === regData?.program) || TRAINING_PROGRAMS[0];
  const deadline = new Date();
  deadline.setDate(deadline.getDate() + 3);
  const deadlineStr = deadline.toLocaleDateString("en-IN");

  return (
    <div style={{ minHeight: "100vh", background: "#F4F5FA", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <IRCSHeader showNav={false} />

      <div style={{ display: "flex", justifyContent: "center", padding: "24px 16px" }}>
        <div style={{ width: 720 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <CheckCircle2 size={22} color="#1A7A4A" />
                <span style={{ fontWeight: 800, fontSize: 18, color: "#1A7A4A" }}>Payment Successful!</span>
              </div>
              <div style={{ fontSize: 13, color: "#64748B", marginTop: 2 }}>Your training registration is confirmed.</div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => window.print()} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", background: "#1A2B5E", color: "white", border: "none", borderRadius: 8, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
                <Printer size={15} /> Print Receipt
              </button>
              <button onClick={() => nav("login")} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", background: "#C41E3A", color: "white", border: "none", borderRadius: 8, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
                Go to Login <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Receipt document — matches the actual PDF */}
          <div id="print-receipt" style={{ background: "white", border: "2px solid #1a1a1a", borderRadius: 4, padding: "30px 40px" }}>
            {/* IRCS Header - matching actual PDF */}
            <div style={{ borderBottom: "2px solid #1a1a1a", paddingBottom: 16, marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <svg width="52" height="52" viewBox="0 0 52 52">
                    <circle cx="26" cy="26" r="24" fill="none" stroke="#1a1a1a" strokeWidth="1.5"/>
                    <text x="26" y="13" textAnchor="middle" fontSize="4" fontWeight="bold" fill="#1a1a1a">ST. JOHN</text>
                    <text x="26" y="46" textAnchor="middle" fontSize="4" fontWeight="bold" fill="#1a1a1a">INDIA</text>
                    <polygon points="26,14 28,20 34,20 29,23 31,29 26,25 21,29 23,23 18,20 24,20" fill="#1a1a1a" />
                  </svg>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 10, color: "#C41E3A", fontWeight: 800, letterSpacing: 1 }}>THROUGH HUMANITY TO PEACE</div>
                    <div style={{ fontFamily: "Georgia, serif", fontSize: 16, fontWeight: 700 }}>Indian Red Cross Society</div>
                    <div style={{ fontFamily: "Georgia, serif", fontSize: 11 }}>&amp;</div>
                    <div style={{ fontFamily: "Georgia, serif", fontSize: 15, fontWeight: 700 }}>St. John Ambulance (India)</div>
                    <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: 1.5 }}>HARYANA STATE BRANCH</div>
                  </div>
                  <svg width="52" height="52" viewBox="0 0 52 52">
                    <circle cx="26" cy="26" r="24" fill="none" stroke="#C41E3A" strokeWidth="1.5"/>
                    <rect x="20" y="12" width="12" height="28" fill="#C41E3A"/>
                    <rect x="12" y="20" width="28" height="12" fill="#C41E3A"/>
                  </svg>
                </div>
              </div>
              <div style={{ textAlign: "center", marginTop: 10, fontSize: 11, color: "#374151" }}>(GSTIN No. : 04ABGAS4405B1Z1)</div>
            </div>

            <div style={{ textAlign: "center", fontSize: 18, fontWeight: 800, marginBottom: 18, textDecoration: "underline" }}>Payment Receipt</div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
              {[
                ["Applicant Name", (regData?.name || "PRATHMESH SURESH KHEDEKAR").toUpperCase()],
                ["Father/Husband Name", (regData?.father || "SURESH PRABHAKAR KHEDEKAR").toUpperCase()],
                ["Date of Birth", regData?.dob ? new Date(regData.dob).toLocaleDateString("en-IN") : "10/06/1999"],
                ["Registration No.", regData?.regNo || "2002653033"],
                ["Fee Paid", `₹${prog.fee}`],
                ["Transaction Date", date],
                ["Transaction ID", txnId],
                ["Aggregator Name", "IDBI Bank"],
                ["Training Date", regData?.trainingDate || "11/05/2026"],
                ["Training Centre", regData?.center || "AMBALA CITY"],
              ].map(([k, v]) => (
                <div key={k} style={{ fontSize: 13 }}>
                  <span style={{ color: "#374151" }}>{k} : </span>
                  <strong style={{ color: "#0F172A" }}>{v}</strong>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 13, marginBottom: 16 }}>
              <span style={{ color: "#374151" }}>Mode of Training : </span>
              <strong>{regData?.mode || "Online"}</strong>
            </div>
            <div style={{ fontSize: 13, marginBottom: 16 }}>
              <span style={{ color: "#374151" }}>Training Program : </span>
              <strong>{prog.name}</strong>
            </div>

            {/* QR */}
            <div style={{ display: "flex", alignItems: "flex-start", gap: 20, marginBottom: 16, paddingBottom: 16, borderBottom: "1px dashed #E2E5ED" }}>
              <div style={{ border: "1px solid #E2E5ED", borderRadius: 4, padding: 6 }}>
                <QRCodeSVG data={`https://haryanaredcross.in/verify/${regData?.regNo || "2002653033"}`} size={80} />
              </div>
              <div style={{ fontSize: 12, color: "#374151" }}>
                Applicant can verify above details by scanning this QR Code.
              </div>
            </div>

            {/* Instructions */}
            <div style={{ background: "#F8F9FA", borderRadius: 6, padding: 14, marginBottom: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#0F172A", marginBottom: 8 }}>Instructions for {regData?.mode || "Online"} Mode: —</div>
              {regData?.mode === "Offline" ? [
                "Report to your training centre on the selected date.",
                "Carry a printed copy of this receipt and a valid photo ID.",
                "Training will be conducted from 9:00 AM – 5:00 PM.",
                "Certificate will be issued after successful assessment.",
              ] : [
                `You have to complete your online training course within 3 Days i.e. before ${deadlineStr} (11:59 PM) otherwise your registration will be cancelled and you have to pay fees again with fresh registration.`,
                "System will provide maximum 5 attempts to pass the assessment.",
                "Candidate will not be required to visit any training centre.",
                "Your Internet speed should be more than 2 Mbps. Kindly ensure the same.",
                "The amount paid is inclusive of GST.",
              ].map((ins, i) => (
                <div key={i} style={{ fontSize: 12, color: "#374151", marginBottom: 4 }}>{i + 1}. {ins}</div>
              ))}
            </div>

            <div style={{ fontSize: 11, color: "#374151", fontStyle: "italic" }}>
              <strong>Note</strong>: — Please track the application status on http://haryanaredcross.in by using your registration ID.
            </div>
          </div>

          {/* What's next */}
          <div style={{ background: "#EEF1FA", borderRadius: 8, padding: 14, marginTop: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#1A2B5E", marginBottom: 6 }}>Next Steps:</div>
            {[
              "Check your registered email for login credentials",
              `Complete ALL training chapters within 3 days (before ${deadlineStr})`,
              "Login using Registration Number + Date of Birth",
              "Pass the proctored assessment (60% minimum) — 5 attempts allowed",
              "Download your QR-verified digital certificate",
            ].map((s, i) => (
              <div key={i} style={{ fontSize: 11, color: "#1A2B5E", marginBottom: 3 }}>{i + 1}. {s}</div>
            ))}
          </div>
        </div>
      </div>
      <IRCSFooter />
      <style>{`@media print { body > * { display: none; } #print-receipt { display: block !important; } }`}</style>
    </div>
  );
}

// ── DASHBOARD PAGE ────────────────────────────────────────────────────────────

function DashboardPage({ nav, regData, userPhoto, trainingProgress, setTrainingProgress, assessmentData, setAssessmentData, certData }) {
  const [tab, setTab] = useState("profile");
  const totalProgress = CHAPTERS.reduce((sum, ch) => sum + (trainingProgress[ch.id] || 0), 0) / CHAPTERS.length;
  const trainingDone = totalProgress >= 100;
  const assessmentPassed = assessmentData.passed;

  const navItems = [
    { id: "profile", label: "My Profile", icon: User },
    { id: "training", label: "Online Training", icon: BookOpen, badge: `${Math.round(totalProgress)}%` },
    { id: "assessment", label: "Assessment", icon: ClipboardList, locked: !trainingDone },
    { id: "certificate", label: "Certificate", icon: Award, locked: !assessmentPassed },
    { id: "payments", label: "Payment History", icon: CreditCard },
  ];

  const user = {
    name: regData?.name || "Prathmesh Suresh Khedekar",
    regNo: regData?.regNo || "2002653033",
    center: regData?.center || "Ambala City",
    program: regData?.programName || "Basic Road Safety and First Aid Training For Driving Licence"
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F4F5FA", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <IRCSHeader showNav={true} nav={() => nav("home")} />

      <div style={{ display: "flex" }}>
        {/* Sidebar */}
        <div style={{ width: 230, background: "#1A2B5E", minHeight: "calc(100vh - 130px)", display: "flex", flexDirection: "column", position: "sticky", top: 130 }}>
          <div style={{ padding: 16, borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
            {userPhoto ? (
              <img src={userPhoto} alt="Profile" style={{ width: 54, height: 54, borderRadius: "50%", objectFit: "cover", border: "3px solid rgba(255,255,255,0.2)", marginBottom: 10 }} />
            ) : (
              <div style={{ width: 54, height: 54, borderRadius: "50%", background: "#C41E3A", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 10 }}><User size={22} color="white" /></div>
            )}
            <div style={{ fontWeight: 700, color: "white", fontSize: 13, marginBottom: 1 }}>{user.name}</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", marginBottom: 8 }}>Reg: {user.regNo}</div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "rgba(26,122,74,0.3)", borderRadius: 12, padding: "2px 8px" }}>
              <ShieldCheck size={10} color="#4ade80" /><span style={{ fontSize: 10, color: "#4ade80", fontWeight: 700 }}>Verified</span>
            </div>
            <div style={{ marginTop: 10 }}>
              <ProgressBar value={totalProgress} height={4} color={trainingDone ? "#4ade80" : "#E8720C"} />
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", marginTop: 3 }}>Training: {Math.round(totalProgress)}%</div>
            </div>
          </div>

          {/* Menu items */}
          <nav style={{ flex: 1, padding: "6px 0" }}>
            {navItems.map(item => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button key={item.id} onClick={() => !item.locked && setTab(item.id)} disabled={item.locked}
                  style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", background: active ? "rgba(255,255,255,0.1)" : "transparent", borderLeft: active ? "3px solid #E8720C" : "3px solid transparent", color: item.locked ? "rgba(255,255,255,0.25)" : active ? "white" : "rgba(255,255,255,0.65)", border: "none", cursor: item.locked ? "not-allowed" : "pointer", fontSize: 13, fontWeight: active ? 700 : 400, textAlign: "left" }}>
                  <Icon size={15} style={{ flexShrink: 0 }} />
                  <span style={{ flex: 1 }}>{item.label}</span>
                  {item.badge && !item.locked && <span style={{ fontSize: 10, background: "#E8720C", color: "white", borderRadius: 10, padding: "1px 5px" }}>{item.badge}</span>}
                  {item.locked && <Lock size={11} />}
                </button>
              );
            })}
          </nav>

          {/* Status indicators */}
          <div style={{ padding: 12, borderTop: "1px solid rgba(255,255,255,0.1)" }}>
            <div style={{ fontSize: 9, fontWeight: 800, color: "rgba(255,255,255,0.3)", letterSpacing: 2, marginBottom: 6 }}>SYSTEM STATUS</div>
            {[["Session Active", true], ["AI Proctoring", true], ["Audit Logging", true]].map(([l, s]) => (
              <div key={l} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3, fontSize: 10 }}>
                <span style={{ color: s ? "#4ade80" : "#f87171" }}>●</span>
                <span style={{ color: "rgba(255,255,255,0.5)" }}>{l}</span>
              </div>
            ))}
            <button onClick={() => nav("home")} style={{ width: "100%", height: 34, background: "rgba(255,255,255,0.1)", color: "white", border: "none", borderRadius: 6, fontWeight: 600, fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 10 }}>
              <LogOut size={12} /> Sign Out
            </button>
          </div>
        </div>

        {/* Main content */}
        <div style={{ flex: 1 }}>
          <div style={{ background: "white", borderBottom: "1px solid #E2E5ED", height: 50, padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#0F172A" }}>
              Applicant Dashboard — {navItems.find(n => n.id === tab)?.label}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ position: "relative" }}><Bell size={17} color="#64748B" /><span style={{ position: "absolute", top: -3, right: -3, width: 6, height: 6, background: "#C41E3A", borderRadius: "50%" }} /></div>
              {userPhoto ? <img src={userPhoto} alt="" style={{ width: 30, height: 30, borderRadius: "50%", objectFit: "cover" }} /> : <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#C41E3A", display: "flex", alignItems: "center", justifyContent: "center" }}><User size={14} color="white" /></div>}
            </div>
          </div>
          <div style={{ padding: 20 }}>
            {tab === "profile" && <ProfileTab user={user} userPhoto={userPhoto} regData={regData} assessmentData={assessmentData} totalProgress={totalProgress} />}
            {tab === "training" && <TrainingTab trainingProgress={trainingProgress} setTrainingProgress={setTrainingProgress} />}
            {tab === "assessment" && <AssessmentTab trainingDone={trainingDone} assessmentData={assessmentData} setAssessmentData={setAssessmentData} />}
            {tab === "certificate" && <CertificateTab assessmentPassed={assessmentPassed} assessmentData={assessmentData} user={user} userPhoto={userPhoto} certData={certData} />}
            {tab === "payments" && <PaymentsTab regData={regData} />}
          </div>
        </div>
      </div>
      <IRCSFooter />
    </div>
  );
}

// ── PROFILE TAB ───────────────────────────────────────────────────────────────

function ProfileTab({ user, userPhoto, regData, assessmentData, totalProgress }) {
  const fields = [
    ["Full Name", regData?.name || user.name],
    ["Father/Husband Name", regData?.father || "Suresh Prabhakar Khedekar"],
    ["Date of Birth", regData?.dob ? new Date(regData.dob).toLocaleDateString("en-IN") : "10/06/1999"],
    ["Gender", regData?.gender || "Male"],
    ["Blood Group", regData?.blood || "B+"],
    ["Mobile", regData?.mobile || "9876543210"],
    ["Email", regData?.email || "prathmesh@gmail.com"],
    ["Aadhaar", regData?.aadhaar ? `****${regData.aadhaar.slice(-4)}` : "Not Provided"],
    ["Address", regData?.address || "Room No 210, Pundlik Apt No 1, Bedekar Nagar, Diva Agasan Rd, Diva(E) Thane"],
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
      <div style={{ background: "white", borderRadius: 12, border: "1px solid #E2E5ED", padding: 22 }}>
        <h3 style={{ margin: "0 0 14px", fontSize: 14, fontWeight: 700, color: "#0F172A", borderBottom: "1px solid #F1F5F9", paddingBottom: 10 }}>Personal Information</h3>
        {fields.map(([k, v], i) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 10px", background: i % 2 === 0 ? "#F8F9FB" : "white", fontSize: 12 }}>
            <span style={{ color: "#64748B", fontWeight: 600 }}>{k}</span>
            <span style={{ color: "#0F172A", maxWidth: 200, textAlign: "right" }}>{v}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ background: "white", borderRadius: 12, border: "1px solid #E2E5ED", padding: 22 }}>
          <h3 style={{ margin: "0 0 14px", fontSize: 14, fontWeight: 700, color: "#0F172A", borderBottom: "1px solid #F1F5F9", paddingBottom: 10 }}>Registration Details</h3>
          <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
            {userPhoto ? (
              <img src={userPhoto} alt="Profile" style={{ width: 90, height: 105, objectFit: "cover", borderRadius: 6, border: "2px solid #C41E3A", flexShrink: 0 }} />
            ) : (
              <div style={{ width: 90, height: 105, borderRadius: 6, background: "#F4F5FA", border: "2px dashed #E2E5ED", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Camera size={28} color="#E2E5ED" />
              </div>
            )}
            <div>
              {[
                ["Reg. No.", user.regNo],
                ["Program", user.program?.slice(0, 35) + "..."],
                ["Centre", user.center],
                ["Training Date", regData?.trainingDate || "11/05/2026"],
                ["Mode", regData?.mode || "Online"],
                ["Status", "Active"],
              ].map(([k, v]) => (
                <div key={k} style={{ marginBottom: 7 }}>
                  <div style={{ fontSize: 10, color: "#64748B" }}>{k}</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#0F172A" }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ background: "white", borderRadius: 12, border: "1px solid #E2E5ED", padding: 18 }}>
          <h3 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 700, color: "#0F172A" }}>Progress Overview</h3>
          <div style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}><span style={{ color: "#64748B" }}>Training Completion</span><span style={{ fontWeight: 700, color: "#E8720C" }}>{Math.round(totalProgress)}%</span></div>
            <ProgressBar value={totalProgress} color="#E8720C" />
          </div>
          <div style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}><span style={{ color: "#64748B" }}>Assessment</span><span style={{ fontWeight: 700, color: assessmentData.passed ? "#1A7A4A" : "#64748B" }}>{assessmentData.score !== null ? `${assessmentData.score}%` : "Not taken"}</span></div>
            <ProgressBar value={assessmentData.score || 0} color={assessmentData.passed ? "#1A7A4A" : "#94A3B8"} />
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {[["Training", totalProgress >= 100], ["Assessment", assessmentData.passed], ["Certificate", assessmentData.passed]].map(([l, done]) => (
              <div key={l} style={{ flex: 1, textAlign: "center", background: done ? "#EAF7F0" : "#F4F5FA", borderRadius: 6, padding: 8 }}>
                {done ? <CheckCircle2 size={18} color="#1A7A4A" /> : <Clock size={18} color="#94A3B8" />}
                <div style={{ fontSize: 10, marginTop: 3, color: done ? "#1A7A4A" : "#94A3B8", fontWeight: 600 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── TRAINING TAB ──────────────────────────────────────────────────────────────

function TrainingTab({ trainingProgress, setTrainingProgress }) {
  const [activeChapter, setActiveChapter] = useState(1);
  const [isWatching, setIsWatching] = useState(false);
  const intervalRef = useRef(null);
  const totalProgress = CHAPTERS.reduce((sum, ch) => sum + (trainingProgress[ch.id] || 0), 0) / CHAPTERS.length;
  const trainingDone = totalProgress >= 100;
  const currentProgress = trainingProgress[activeChapter] || 0;
  const isChapterLocked = ch => ch.id === 1 ? false : (trainingProgress[ch.id - 1] || 0) < 100;

  useEffect(() => {
    if (isWatching) {
      intervalRef.current = setInterval(() => {
        setTrainingProgress(prev => {
          const curr = prev[activeChapter] || 0;
          if (curr >= 100) { setIsWatching(false); clearInterval(intervalRef.current); return prev; }
          return { ...prev, [activeChapter]: Math.min(100, curr + 2) };
        });
      }, 300);
    } else { clearInterval(intervalRef.current); }
    return () => clearInterval(intervalRef.current);
  }, [isWatching, activeChapter]);

  const chCols = { 1: "#C41E3A", 2: "#2563EB", 3: "#059669", 4: "#D97706" };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ background: "white", borderRadius: 12, border: "1px solid #E2E5ED", padding: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ fontWeight: 700, color: "#0F172A" }}>Overall Training Progress</span>
          <span style={{ fontWeight: 900, color: trainingDone ? "#1A7A4A" : "#E8720C", fontSize: 18 }}>{Math.round(totalProgress)}%</span>
        </div>
        <ProgressBar value={totalProgress} color={trainingDone ? "#1A7A4A" : "#E8720C"} height={8} />
        {trainingDone && (
          <div style={{ marginTop: 8, background: "#EAF7F0", borderRadius: 6, padding: "8px 12px", fontSize: 13, color: "#1A7A4A", fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
            <CheckCircle2 size={14} /> Training complete! Assessment is now unlocked.
          </div>
        )}
      </div>

      <div style={{ background: "white", borderRadius: 12, border: "1px solid #E2E5ED", overflow: "hidden" }}>
        <div style={{ background: "#0F172A", position: "relative", paddingBottom: "38%", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 8 }}>
            <div style={{ fontSize: 52, opacity: 0.08 }}>▶</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", fontWeight: 600 }}>Chapter {activeChapter}: {CHAPTERS[activeChapter - 1].title}</div>
            {isWatching && <div style={{ fontSize: 11, color: "#E8720C", fontWeight: 700, animation: "pulse 1.5s ease-in-out infinite" }}>● LIVE PLAYBACK</div>}
          </div>
          <div style={{ position: "absolute", top: 10, right: 10, background: "rgba(0,0,0,0.5)", borderRadius: 4, padding: "3px 8px", display: "flex", alignItems: "center", gap: 4 }}>
            <Lock size={10} color="#fbbf24" /><span style={{ fontSize: 10, color: "#fbbf24" }}>Seek Locked — Anti-Skip Active</span>
          </div>
          <div style={{ position: "absolute", bottom: 10, left: 10, background: "rgba(0,0,0,0.5)", borderRadius: 4, padding: "3px 8px", fontSize: 10, color: "rgba(255,255,255,0.6)", display: "flex", alignItems: "center", gap: 4 }}>
            <Brain size={10} color="#4ade80" /> AI-Monitored Session
          </div>
        </div>
        <div style={{ padding: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#0F172A" }}>{CHAPTERS[activeChapter - 1].title}</span>
            <span style={{ fontSize: 12, color: "#64748B" }}>{CHAPTERS[activeChapter - 1].duration}</span>
          </div>
          <div style={{ marginBottom: 12 }}>
            <ProgressBar value={currentProgress} color={chCols[activeChapter]} height={6} />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#64748B", marginTop: 3 }}>
              <span>{Math.round(currentProgress)}% watched</span>
              <span>{currentProgress === 100 ? "✓ Complete" : "Must watch 100% to unlock assessment"}</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {currentProgress < 100 ? (
              <>
                <button onClick={() => setIsWatching(!isWatching)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 20px", background: isWatching ? "#64748B" : "#C41E3A", color: "white", border: "none", borderRadius: 8, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
                  {isWatching ? <><Pause size={14} /> Pause</> : <><Play size={14} /> {currentProgress > 0 ? "Resume" : "Watch Now"}</>}
                </button>
                <button onClick={() => { setTrainingProgress(prev => ({ ...prev, [activeChapter]: 100 })); setIsWatching(false); }} style={{ padding: "8px 12px", background: "#F4F5FA", color: "#64748B", border: "1px solid #E2E5ED", borderRadius: 8, fontSize: 12, cursor: "pointer" }}>
                  Skip (Demo)
                </button>
              </>
            ) : (
              <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#1A7A4A", fontWeight: 700, fontSize: 14 }}>
                <CheckCircle2 size={18} /> Chapter Complete!
              </div>
            )}
            {currentProgress === 100 && activeChapter < 4 && (
              <button onClick={() => { setActiveChapter(activeChapter + 1); setIsWatching(false); }} style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", background: "#1A7A4A", color: "white", border: "none", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                Next Chapter <ChevronRight size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
        {CHAPTERS.map(ch => {
          const progress = trainingProgress[ch.id] || 0;
          const locked = isChapterLocked(ch);
          const active = activeChapter === ch.id;
          return (
            <div key={ch.id} onClick={() => !locked && setActiveChapter(ch.id)} style={{ background: "white", borderRadius: 10, border: active ? `2px solid ${ch.color}` : "1px solid #E2E5ED", padding: 14, cursor: locked ? "not-allowed" : "pointer", opacity: locked ? 0.5 : 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <div style={{ width: 34, height: 34, borderRadius: "50%", background: progress === 100 ? "#1A7A4A" : locked ? "#E2E5ED" : ch.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {progress === 100 ? <Check size={15} color="white" /> : locked ? <Lock size={13} color="#64748B" /> : <Play size={13} color="white" />}
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#0F172A" }}>Chapter {ch.id}: {ch.title}</div>
                  <div style={{ fontSize: 10, color: "#64748B" }}>{ch.duration}</div>
                </div>
              </div>
              <ProgressBar value={progress} color={ch.color} />
              <div style={{ fontSize: 10, color: "#64748B", marginTop: 3 }}>{progress}% complete</div>
              <div style={{ marginTop: 6, display: "flex", flexWrap: "wrap", gap: 3 }}>
                {ch.topics.map(t => <span key={t} style={{ fontSize: 9, background: "#F4F5FA", color: "#64748B", padding: "1px 5px", borderRadius: 3 }}>{t}</span>)}
              </div>
            </div>
          );
        })}
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
    </div>
  );
}

// ── ASSESSMENT TAB (with camera + 5 attempts) ─────────────────────────────────

function AssessmentTab({ trainingDone, assessmentData, setAssessmentData }) {
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(600);
  const [submitted, setSubmitted] = useState(assessmentData.submitted);
  const [camStream, setCamStream] = useState(null);
  const [camError, setCamError] = useState(false);
  const [faceDetected, setFaceDetected] = useState(true);
  const [warnings, setWarnings] = useState(0);
  const videoRef = useRef(null);
  const timerRef = useRef(null);
  const faceRef = useRef(null);
  const attemptsUsed = assessmentData.attemptsUsed || 0;
  const maxAttempts = 5;

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCamStream(stream);
      // Simulate face detection fluctuation
      faceRef.current = setInterval(() => {
        const detected = Math.random() > 0.05;
        setFaceDetected(detected);
        if (!detected) setWarnings(w => w + 1);
      }, 4000);
    } catch { setCamError(true); }
  };

  const stopCamera = () => {
    if (camStream) camStream.getTracks().forEach(t => t.stop());
    setCamStream(null);
    clearInterval(faceRef.current);
  };

  useEffect(() => {
    if (started && !submitted) {
      timerRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) { clearInterval(timerRef.current); handleSubmit(true); return 0; }
          return t - 1;
        });
      }, 1000);
      startCamera();
    }
    return () => { clearInterval(timerRef.current); stopCamera(); clearInterval(faceRef.current); };
  }, [started]);

  const handleSubmit = (auto = false) => {
    clearInterval(timerRef.current);
    stopCamera();
    const score = Math.round((QUESTIONS.filter((q, i) => answers[i] === q.ans).length / QUESTIONS.length) * 100);
    const passed = score >= 60;
    const newAttempts = attemptsUsed + 1;
    setAssessmentData({ submitted: true, score, passed, answers, attemptsUsed: newAttempts });
    setSubmitted(true);
  };

  const fmt = s => `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

  if (!trainingDone) return (
    <div style={{ maxWidth: 480 }}>
      <div style={{ background: "white", borderRadius: 12, border: "1px solid #E2E5ED", padding: 36, textAlign: "center" }}>
        <Lock size={56} color="#E2E5ED" style={{ marginBottom: 16 }} />
        <h3 style={{ margin: "0 0 8px", color: "#0F172A" }}>Assessment Locked</h3>
        <p style={{ color: "#64748B", fontSize: 13 }}>Complete all 4 training chapters with 100% watch time to unlock.</p>
      </div>
    </div>
  );

  if (attemptsUsed >= maxAttempts && !assessmentData.passed) return (
    <div style={{ maxWidth: 480 }}>
      <div style={{ background: "white", borderRadius: 12, border: "2px solid #C41E3A", padding: 36, textAlign: "center" }}>
        <XCircle size={56} color="#C41E3A" style={{ marginBottom: 16 }} />
        <h3 style={{ margin: "0 0 8px", color: "#C41E3A" }}>All 5 Attempts Exhausted</h3>
        <p style={{ color: "#64748B", fontSize: 13, marginBottom: 16 }}>You have used all 5 permitted attempts. Please contact your training centre to request a re-assessment.</p>
        <div style={{ background: "#FDF2F4", borderRadius: 8, padding: 12, fontSize: 12, color: "#C41E3A" }}>
          Contact: helpdesredcross@gmail.com | +91-7696438770
        </div>
      </div>
    </div>
  );

  if (submitted || assessmentData.submitted) {
    const s = assessmentData.score;
    const passed = assessmentData.passed;
    return (
      <div style={{ maxWidth: 560 }}>
        <div style={{ background: "white", borderRadius: 12, border: "1px solid #E2E5ED", padding: 28 }}>
          <div style={{ textAlign: "center", marginBottom: 20 }}>
            <div style={{ width: 70, height: 70, borderRadius: "50%", background: passed ? "#EAF7F0" : "#FDF2F4", margin: "0 auto 12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {passed ? <CheckCircle2 size={36} color="#1A7A4A" /> : <XCircle size={36} color="#C41E3A" />}
            </div>
            <h2 style={{ margin: "0 0 6px", color: "#0F172A" }}>{passed ? "Assessment Passed!" : "Assessment Failed"}</h2>
            <div style={{ fontSize: 40, fontWeight: 900, color: passed ? "#1A7A4A" : "#C41E3A" }}>{s}%</div>
            <div style={{ fontSize: 13, color: "#64748B" }}>{passed ? "Congratulations! Your certificate is ready." : `Score must be ≥ 60%. Attempts used: ${attemptsUsed}/${maxAttempts}`}</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 18 }}>
            {[["Score", `${s}%`], ["Pass Mark", "60%"], ["Attempts", `${attemptsUsed}/${maxAttempts}`], ["Status", passed ? "PASSED" : "FAILED"]].map(([k, v]) => (
              <div key={k} style={{ background: "#F4F5FA", borderRadius: 8, padding: 10, textAlign: "center" }}>
                <div style={{ fontSize: 10, color: "#64748B" }}>{k}</div>
                <div style={{ fontWeight: 800, color: "#0F172A", fontSize: 14 }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {QUESTIONS.map((q, i) => {
              const userAns = assessmentData.answers?.[i];
              const correct = userAns === q.ans;
              return (
                <div key={i} style={{ background: correct ? "#EAF7F0" : "#FDF2F4", borderRadius: 6, padding: "8px 12px", fontSize: 11 }}>
                  <div style={{ display: "flex", gap: 6 }}>
                    {correct ? <Check size={12} color="#1A7A4A" style={{ flexShrink: 0, marginTop: 1 }} /> : <X size={12} color="#C41E3A" style={{ flexShrink: 0, marginTop: 1 }} />}
                    <div>
                      <div style={{ fontWeight: 700, color: "#0F172A", marginBottom: 1 }}>Q{i + 1}. {q.q}</div>
                      <div style={{ color: "#64748B" }}>Your answer: {userAns !== undefined ? q.opts[userAns] : "Not answered"}</div>
                      {!correct && <div style={{ color: "#1A7A4A" }}>Correct: {q.opts[q.ans]}</div>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {!passed && attemptsUsed < maxAttempts && (
            <button onClick={() => { setAssessmentData({ ...assessmentData, submitted: false, score: null, passed: false, answers: {} }); setSubmitted(false); setStarted(false); setAnswers({}); setTimeLeft(600); }} style={{ marginTop: 16, width: "100%", padding: "10px 0", background: "#C41E3A", color: "white", border: "none", borderRadius: 8, fontWeight: 600, cursor: "pointer" }}>
              Retake Assessment (Attempt {attemptsUsed + 1}/{maxAttempts})
            </button>
          )}
        </div>
      </div>
    );
  }

  if (!started) return (
    <div style={{ maxWidth: 500 }}>
      <div style={{ background: "white", borderRadius: 12, border: "1px solid #E2E5ED", padding: 28 }}>
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <ClipboardList size={44} color="#C41E3A" style={{ marginBottom: 10 }} />
          <h2 style={{ margin: "0 0 6px", color: "#0F172A" }}>Online Assessment</h2>
          <p style={{ color: "#64748B", fontSize: 13, margin: 0 }}>10 questions · 10 minutes · 60% to pass</p>
        </div>
        {[
          ["Questions", "10 multiple-choice questions"],
          ["Time Limit", "10 minutes (auto-submit on timeout)"],
          ["Pass Score", "60% or above"],
          ["Attempts Remaining", `${maxAttempts - attemptsUsed} of ${maxAttempts}`],
          ["Proctoring", "Webcam recording active throughout"],
          ["Camera", "Required — keep face visible at all times"],
        ].map(([k, v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #F4F5FA", fontSize: 13 }}>
            <span style={{ color: "#64748B" }}>{k}</span>
            <span style={{ fontWeight: 600, color: "#0F172A" }}>{v}</span>
          </div>
        ))}
        <div style={{ background: "#FFF8E7", border: "1px solid #FDE68A", borderRadius: 8, padding: 12, margin: "14px 0", fontSize: 12, color: "#92400E", display: "flex", gap: 6 }}>
          <AlertTriangle size={14} style={{ flexShrink: 0, marginTop: 1 }} />
          <div>Webcam is <strong>mandatory</strong>. Looking away from screen, tab switching, or face absence will be flagged as a violation. Serious violations may disqualify the attempt.</div>
        </div>
        <button onClick={() => setStarted(true)} style={{ width: "100%", height: 44, background: "#C41E3A", color: "white", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
          🎥 Start Assessment with Camera
        </button>
      </div>
    </div>
  );

  return (
    <div>
      {/* Proctoring bar */}
      <div style={{ background: "#0F172A", borderRadius: 10, padding: "10px 16px", marginBottom: 14, display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 100, height: 70, background: "#1a1a2e", borderRadius: 6, overflow: "hidden", flexShrink: 0, position: "relative" }}>
          {!camError ? (
            <video ref={videoRef} autoPlay muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", color: "#C41E3A", fontSize: 10 }}>No Camera</div>
          )}
          <div style={{ position: "absolute", bottom: 2, left: 2, right: 2, display: "flex", alignItems: "center", gap: 3 }}>
            <span style={{ fontSize: 7, color: faceDetected ? "#4ade80" : "#f87171", background: "rgba(0,0,0,0.7)", padding: "1px 4px", borderRadius: 2 }}>
              {faceDetected ? "✓ Face OK" : "⚠ Face Lost"}
            </span>
          </div>
        </div>
        <div style={{ flex: 1, display: "flex", gap: 16, alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#C41E3A", display: "inline-block", animation: "pulse 1s ease-in-out infinite" }} />
            <span style={{ fontSize: 11, color: "white", fontWeight: 700 }}>AI PROCTORING ACTIVE</span>
          </div>
          <div style={{ height: 30, width: 1, background: "rgba(255,255,255,0.1)" }} />
          <div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)" }}>Time Remaining</div>
            <div style={{ fontFamily: "monospace", fontSize: 20, fontWeight: 900, color: timeLeft < 120 ? "#C41E3A" : "#4ade80" }}>{fmt(timeLeft)}</div>
          </div>
          <div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)" }}>Answered</div>
            <div style={{ fontWeight: 800, color: "white", fontSize: 16 }}>{Object.keys(answers).length}/{QUESTIONS.length}</div>
          </div>
          {warnings > 0 && (
            <div style={{ background: "#7f1d1d", borderRadius: 6, padding: "4px 10px", fontSize: 11, color: "#fca5a5", display: "flex", alignItems: "center", gap: 4 }}>
              <AlertTriangle size={12} /> {warnings} Warning{warnings > 1 ? "s" : ""}
            </div>
          )}
        </div>
        <button onClick={() => handleSubmit(false)} style={{ padding: "8px 18px", background: "#C41E3A", color: "white", border: "none", borderRadius: 8, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>Submit</button>
      </div>

      <ProgressBar value={(Object.keys(answers).length / QUESTIONS.length) * 100} color="#C41E3A" height={4} />

      <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 12 }}>
        {QUESTIONS.map((q, i) => (
          <div key={i} style={{ background: "white", borderRadius: 10, border: `1px solid ${answers[i] !== undefined ? "#1A7A4A" : "#E2E5ED"}`, padding: 18 }}>
            <div style={{ fontWeight: 700, color: "#0F172A", fontSize: 14, marginBottom: 10 }}>Q{i + 1}. {q.q}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {q.opts.map((opt, j) => (
                <button key={j} onClick={() => setAnswers(prev => ({ ...prev, [i]: j }))} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", border: `1px solid ${answers[i] === j ? "#1A7A4A" : "#E2E5ED"}`, background: answers[i] === j ? "#EAF7F0" : "white", borderRadius: 8, cursor: "pointer", fontSize: 13, textAlign: "left" }}>
                  <div style={{ width: 17, height: 17, borderRadius: "50%", border: `2px solid ${answers[i] === j ? "#1A7A4A" : "#E2E5ED"}`, background: answers[i] === j ? "#1A7A4A" : "white", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {answers[i] === j && <div style={{ width: 7, height: 7, borderRadius: "50%", background: "white" }} />}
                  </div>
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button onClick={() => handleSubmit(false)} style={{ marginTop: 18, width: "100%", height: 46, background: "#C41E3A", color: "white", border: "none", borderRadius: 10, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
        Submit Assessment ({Object.keys(answers).length}/{QUESTIONS.length} answered)
      </button>
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }`}</style>
    </div>
  );
}

// ── CERTIFICATE TAB ───────────────────────────────────────────────────────────

function CertificateTab({ assessmentPassed, assessmentData, user, userPhoto, certData }) {
  const [showCert, setShowCert] = useState(false);
  const [showQR, setShowQR] = useState(false);

  if (!assessmentPassed) return (
    <div style={{ maxWidth: 440 }}>
      <div style={{ background: "white", borderRadius: 12, border: "1px solid #E2E5ED", padding: 36, textAlign: "center" }}>
        <Award size={56} color="#E2E5ED" style={{ marginBottom: 14 }} />
        <h3 style={{ margin: "0 0 8px", color: "#0F172A" }}>Certificate Locked</h3>
        <p style={{ color: "#64748B", fontSize: 13 }}>Pass the proctored assessment with 60% or above to unlock your certificate.</p>
      </div>
    </div>
  );

  return (
    <div>
      <div style={{ background: "white", borderRadius: 12, border: "2px solid #1A7A4A", padding: 20, marginBottom: 18, display: "flex", gap: 18, alignItems: "center" }}>
        <CheckCircle2 size={44} color="#1A7A4A" />
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: "0 0 3px", color: "#1A7A4A", fontSize: 17 }}>Certificate Ready for Download</h3>
          <p style={{ margin: 0, color: "#64748B", fontSize: 13 }}>Assessment: <strong style={{ color: "#0F172A" }}>{assessmentData.score}%</strong> · Issued: <strong style={{ color: "#0F172A" }}>{new Date().toLocaleDateString("en-IN")}</strong></p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => setShowQR(true)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "9px 14px", background: "#EEF1FA", color: "#1A2B5E", border: "1px solid #DBEAFE", borderRadius: 8, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
            <QrCode size={15} /> Verify QR
          </button>
          <button onClick={() => setShowCert(true)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "9px 16px", background: "#C41E3A", color: "white", border: "none", borderRadius: 8, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
            <Download size={15} /> Download
          </button>
        </div>
      </div>

      <div style={{ background: "white", borderRadius: 12, border: "1px solid #E2E5ED", padding: 22 }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: "#0F172A" }}>Certificate Information</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[
            ["Certificate No.", certData.id],
            ["Registration No.", user.regNo],
            ["Issued On", new Date().toLocaleDateString("en-IN")],
            ["Valid Till", "Next renewal of Driving Licence"],
            ["Assessment Score", `${assessmentData.score}%`],
            ["Training Centre", user.center],
          ].map(([k, v]) => (
            <div key={k} style={{ background: "#F8FAFC", borderRadius: 8, padding: 12 }}>
              <div style={{ fontSize: 10, color: "#64748B", marginBottom: 3 }}>{k}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#0F172A" }}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 14, background: "#F4F5FA", borderRadius: 8, padding: 12 }}>
          <div style={{ fontSize: 11, color: "#64748B", marginBottom: 4, display: "flex", gap: 4, alignItems: "center" }}><Hash size={11} /> Digital Integrity Hash (SHA-256)</div>
          <code style={{ fontSize: 10, color: "#0F172A", fontFamily: "monospace", letterSpacing: 1, wordBreak: "break-all" }}>{formatHash(certData.hash)}</code>
        </div>
        <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
          {[["Photo Embedded", "✓"], ["QR Verified", "✓"], ["Tamper-Proof", "✓"], ["Electronically Generated", "✓"]].map(([k, v]) => (
            <div key={k} style={{ background: "#EAF7F0", borderRadius: 6, padding: 8, textAlign: "center" }}>
              <div style={{ fontWeight: 800, color: "#1A7A4A", fontSize: 16 }}>{v}</div>
              <div style={{ fontSize: 9, color: "#1A7A4A", marginTop: 1 }}>{k}</div>
            </div>
          ))}
        </div>
      </div>

      {showCert && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.88)", zIndex: 2000, overflowY: "auto", padding: 24 }}>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <h2 style={{ color: "white", margin: 0, fontSize: 17 }}>Certificate Preview</h2>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => window.print()} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", background: "#C41E3A", color: "white", border: "none", borderRadius: 8, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
                  <Printer size={14} /> Print / Save PDF
                </button>
                <button onClick={() => setShowCert(false)} style={{ padding: "8px 16px", background: "rgba(255,255,255,0.12)", color: "white", border: "none", borderRadius: 8, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>✕ Close</button>
              </div>
            </div>
            <CertificateDocument user={user} userPhoto={userPhoto} certData={certData} assessmentData={assessmentData} />
          </div>
        </div>
      )}

      {showQR && (
        <Modal onClose={() => setShowQR(false)}>
          <div style={{ padding: 26 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
              <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#0F172A" }}>QR Verification</h2>
              <button onClick={() => setShowQR(false)} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={20} /></button>
            </div>
            <div style={{ display: "flex", gap: 18 }}>
              <div style={{ border: "2px solid #1A7A4A", borderRadius: 8, padding: 8, flexShrink: 0 }}>
                <QRCodeSVG data={certData.id} size={110} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ background: "#EAF7F0", borderRadius: 8, padding: "8px 12px", marginBottom: 12, display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 700, color: "#1A7A4A" }}>
                  <ShieldCheck size={16} /> VERIFIED — AUTHENTIC CERTIFICATE
                </div>
                {[["Candidate", user.name], ["Reg. No.", user.regNo], ["Certificate ID", certData.id], ["Program", user.program?.slice(0, 40)], ["Centre", user.center], ["Score", `${assessmentData.score}%`]].map(([k, v]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", borderBottom: "1px solid #F4F5FA", fontSize: 12 }}>
                    <span style={{ color: "#64748B" }}>{k}</span>
                    <span style={{ fontWeight: 600, color: "#0F172A" }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── CERTIFICATE DOCUMENT (matches actual PDF) ─────────────────────────────────

function CertificateDocument({ user, userPhoto, certData, assessmentData }) {
  const issueDate = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  return (
    <div id="certificate-print" style={{ background: "white", padding: 36, border: "3px solid #1a1a1a", position: "relative" }}>
      {/* Inner border */}
      <div style={{ position: "absolute", inset: 8, border: "1px solid #C41E3A33", pointerEvents: "none" }} />

      {/* ── Authority Copy ─────────────────────────────────────────── */}
      <div style={{ textAlign: "center", fontWeight: 800, fontSize: 13, color: "#1a1a1a", marginBottom: 12 }}>Authority Copy</div>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: 14, borderBottom: "1.5px solid #1a1a1a", marginBottom: 16 }}>
        <svg width="56" height="56" viewBox="0 0 56 56"><circle cx="28" cy="28" r="26" fill="none" stroke="#1a1a1a" strokeWidth="1.5"/><text x="28" y="14" textAnchor="middle" fontSize="5" fontWeight="bold" fill="#1a1a1a">ST. JOHN</text><text x="28" y="50" textAnchor="middle" fontSize="5" fontWeight="bold" fill="#1a1a1a">INDIA</text><polygon points="28,16 31,23 38,23 32,27 34,34 28,30 22,34 24,27 18,23 25,23" fill="#1a1a1a"/></svg>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 9, color: "#C41E3A", fontWeight: 800, letterSpacing: 1 }}>THROUGH HUMANITY TO PEACE</div>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 18, fontWeight: 700, color: "#1a1a1a" }}>Indian Red Cross Society</div>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 13, color: "#1a1a1a" }}>&amp;</div>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 17, fontWeight: 700, color: "#1a1a1a" }}>St. John Ambulance (India)</div>
          <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: 2 }}>HARYANA STATE BRANCH</div>
        </div>
        <svg width="56" height="56" viewBox="0 0 56 56"><circle cx="28" cy="28" r="26" fill="none" stroke="#C41E3A" strokeWidth="1.5"/><rect x="20" y="12" width="16" height="32" fill="#C41E3A"/><rect x="12" y="20" width="32" height="16" fill="#C41E3A"/></svg>
      </div>

      {/* President/VP line */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, fontSize: 11, marginBottom: 14 }}>
        <div><div style={{ fontWeight: 700 }}>President</div><div>The Governor of Haryana</div></div>
        <div style={{ textAlign: "right" }}><div style={{ fontWeight: 700 }}>Vice President</div><div>The Chief Minister of Haryana</div></div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 14 }}>
        <div><strong>Registration No. : </strong>{user.regNo}</div>
        <div><strong>Certificate No. : </strong>{certData.id}</div>
      </div>

      <div style={{ textAlign: "center", marginBottom: 14 }}>
        <div style={{ fontSize: 18, fontWeight: 800, textDecoration: "underline", marginBottom: 8 }}>CERTIFICATE</div>
        <div style={{ fontSize: 12, fontWeight: 800 }}>BASIC ROAD SAFETY AND FIRST AID TRAINING FOR DRIVING LICENCE</div>
      </div>

      <div style={{ fontSize: 13, lineHeight: 1.8, marginBottom: 16 }}>
        This is to certify that <strong>{(user.name || "").toUpperCase()}</strong><br />
        S/D/W/O <strong>{" "}</strong><br />
        has attended Basic Road Safety and First Aid Training For Driving Licence organized by St. John Ambulance (India), District <strong>AMBALA</strong> on <strong>{issueDate}</strong> at <strong>{(user.center || "AMBALA CITY").toUpperCase()}</strong><br /><br />
        This certificate valid till the next renewal of Driving Licence.
      </div>

      <div style={{ display: "flex", alignItems: "flex-start", gap: 20, marginBottom: 16 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, marginBottom: 6 }}>Issuing authority :—</div>
          <div style={{ fontSize: 12, fontWeight: 700 }}>Hony. Secretary/DTO</div>
          <div style={{ fontSize: 12 }}>St. John Ambulance (India), District Centre</div>
        </div>
        <div style={{ border: "2px solid #1a1a1a", borderRadius: 4, padding: 6 }}>
          <QRCodeSVG data={`https://haryanaredcross.in/verify/${certData.id}`} size={90} />
        </div>
      </div>

      <div style={{ fontSize: 10, color: "#374151", fontStyle: "italic", marginBottom: 20 }}>
        Note : This is electronically generated certificate no signature required, for verification of this certificate you may visit http://haryanaredcross.in
      </div>

      {/* ── Candidate Copy ─────────────────────────────────────────── */}
      <div style={{ borderTop: "2px dashed #1a1a1a", margin: "16px 0", position: "relative" }}>
        <div style={{ textAlign: "center", background: "white", display: "inline-block", padding: "0 8px", position: "absolute", top: -9, left: "50%", transform: "translateX(-50%)", fontSize: 14 }}>✂</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 16 }}>
        {/* Candidate card left */}
        <div style={{ border: "1px solid #1a1a1a", padding: 12 }}>
          <div style={{ textAlign: "center", marginBottom: 8 }}>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 12, fontWeight: 700 }}>Indian Red Cross Society &amp; St. John Ambulance (India)</div>
            <div style={{ fontSize: 9, fontWeight: 800, letterSpacing: 1 }}>HARYANA STATE BRANCH</div>
          </div>
          <div style={{ fontSize: 10, marginBottom: 6 }}>
            <div><strong>President:</strong> The Governor of Haryana</div>
            <div><strong>Vice President:</strong> The Chief Minister of Haryana</div>
          </div>
          <div style={{ display: "flex", fontSize: 10, marginBottom: 8 }}>
            <div><strong>Registration No.:</strong> {user.regNo}</div>
          </div>
          <div style={{ fontSize: 10, fontWeight: 700, textAlign: "center", marginBottom: 6 }}>Basic Road Safety and First Aid Training For Driving Licence</div>

          <div style={{ display: "flex", gap: 10 }}>
            {userPhoto && <img src={userPhoto} alt="Candidate" style={{ width: 60, height: 70, objectFit: "cover", border: "1px solid #1a1a1a", flexShrink: 0 }} />}
            <div style={{ fontSize: 10 }}>
              <div><strong>Candidate Name:</strong> {(user.name || "").toUpperCase()}</div>
              <div style={{ marginTop: 4 }}><strong>Training Centre:</strong> {(user.center || "AMBALA CITY").toUpperCase()}</div>
              <div style={{ marginTop: 4 }}><strong>Training Date:</strong> {issueDate}</div>
              <div style={{ marginTop: 8 }}><strong>Issuing Authority</strong></div>
              <div>Hony. Secretary/DTO</div>
              <div>St. John Ambulance (India)</div>
            </div>
          </div>
        </div>

        {/* Candidate card right */}
        <div style={{ border: "1px solid #1A7A4A", borderRadius: 4, padding: 12, background: "#F0FDF4" }}>
          <div style={{ fontWeight: 800, fontSize: 12, color: "#1A7A4A", textAlign: "center", marginBottom: 8 }}>Student may carry this card</div>
          <div style={{ fontSize: 10 }}>
            <div style={{ marginBottom: 4 }}><strong>Certificate No.:</strong> {certData.id}</div>
            <div style={{ marginBottom: 4 }}><strong>Address:</strong></div>
            <div style={{ marginBottom: 10 }}>{regData?.address || "Room No 210, Pundlik Apt No 1, Bedekar Nagar, Diva Agasan Rd, Diva(E) Thane, Maharashtra - 400612"}</div>
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ border: "1px solid #1a1a1a", padding: 4 }}>
              <QRCodeSVG data={`https://haryanaredcross.in/verify/${certData.id}`} size={70} />
            </div>
          </div>
          <div style={{ marginTop: 8, fontSize: 9, color: "#374151", textAlign: "center" }}>
            Note– All donations to IRCS Haryana are exempted U/S 80G (5) (VI) of Income Tax Act - 1961
          </div>
        </div>
      </div>

      <div style={{ marginTop: 12, fontSize: 9, color: "#374151", textAlign: "center", fontStyle: "italic" }}>
        Note : This is electronically generated certificate no signature required, for verification of this certificate you may visit http://haryanaredcross.in
      </div>

      {/* Hash */}
      <div style={{ marginTop: 10, background: "#F4F5FA", borderRadius: 4, padding: "6px 10px", fontSize: 9, display: "flex", gap: 6 }}>
        <Hash size={9} color="#64748B" style={{ flexShrink: 0, marginTop: 1 }} />
        <div><strong>INTEGRITY HASH:</strong> <code style={{ fontFamily: "monospace", wordBreak: "break-all" }}>{formatHash(certData.hash)}</code></div>
      </div>
    </div>
  );
}

// ── PAYMENTS TAB ──────────────────────────────────────────────────────────────

function PaymentsTab({ regData }) {
  const prog = TRAINING_PROGRAMS.find(p => p.id === regData?.program) || TRAINING_PROGRAMS[0];
  return (
    <div>
      <div style={{ background: "white", borderRadius: 12, border: "1px solid #E2E5ED", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#F4F5FA" }}>
              {["Date", "Program", "Amount", "Transaction ID", "Gateway", "Mode", "Status"].map(h => (
                <th key={h} style={{ padding: "11px 14px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#0F172A", borderBottom: "1px solid #E2E5ED" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: "13px 14px", fontSize: 12 }}>11/05/2026</td>
              <td style={{ padding: "13px 14px", fontSize: 12, color: "#0F172A", maxWidth: 200 }}>{prog.name}</td>
              <td style={{ padding: "13px 14px", fontWeight: 700, fontSize: 13 }}>₹{prog.fee}</td>
              <td style={{ padding: "13px 14px", fontSize: 11, fontFamily: "monospace", color: "#64748B" }}>11000{Date.now().toString().slice(-9)}</td>
              <td style={{ padding: "13px 14px", fontSize: 12 }}>IDBI Bank</td>
              <td style={{ padding: "13px 14px", fontSize: 12 }}>{regData?.mode || "Online"}</td>
              <td style={{ padding: "13px 14px" }}><Badge color="green">Success</Badge></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── ADMIN DASHBOARD ───────────────────────────────────────────────────────────

function AdminDashboard({ nav }) {
  const [tab, setTab] = useState("overview");
  const [search, setSearch] = useState("");
  const filtered = MOCK_CANDIDATES.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) || c.id.includes(search)
  );

  const stats = [
    { label: "Total Registrations", value: 2412, icon: Users, color: "#1A2B5E" },
    { label: "Certified", value: 1897, icon: Award, color: "#1A7A4A" },
    { label: "Training In Progress", value: 387, icon: BookOpen, color: "#D97706" },
    { label: "Failed / Attempts Over", value: 128, icon: XCircle, color: "#C41E3A" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#F4F5FA", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <IRCSHeader showNav={true} nav={() => nav("home")} />
      <div style={{ background: "#1A2B5E", padding: "0 24px", height: 46, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ color: "white", fontWeight: 700, fontSize: 14 }}>Admin Dashboard — IRCS Haryana</span>
        <div style={{ display: "flex", gap: 6 }}>
          {["overview", "candidates", "audit", "content"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "5px 12px", background: tab === t ? "rgba(255,255,255,0.15)" : "transparent", border: "none", color: "white", fontWeight: tab === t ? 700 : 400, fontSize: 12, cursor: "pointer", borderRadius: 4, textTransform: "capitalize" }}>{t}</button>
          ))}
          <button onClick={() => nav("home")} style={{ padding: "5px 12px", background: "#C41E3A", border: "none", color: "white", fontWeight: 600, fontSize: 12, cursor: "pointer", borderRadius: 4, display: "flex", alignItems: "center", gap: 4, marginLeft: 8 }}>
            <LogOut size={12} /> Exit
          </button>
        </div>
      </div>
      <div style={{ padding: 20 }}>
        {tab === "overview" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 20 }}>
              {stats.map(s => {
                const Icon = s.icon;
                return (
                  <div key={s.label} style={{ background: "white", borderRadius: 10, border: "1px solid #E2E5ED", padding: 18 }}>
                    <div style={{ width: 34, height: 34, background: `${s.color}15`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 10 }}><Icon size={16} color={s.color} /></div>
                    <div style={{ fontSize: 26, fontWeight: 900, color: "#0F172A" }}>{s.value.toLocaleString()}</div>
                    <div style={{ fontSize: 11, color: "#64748B", marginTop: 2 }}>{s.label}</div>
                  </div>
                );
              })}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 14 }}>
              <div style={{ background: "white", borderRadius: 10, border: "1px solid #E2E5ED", padding: 18 }}>
                <h3 style={{ margin: "0 0 14px", fontSize: 14, fontWeight: 700, color: "#0F172A" }}>District-wise Performance</h3>
                {[["Ambala", 420, "#C41E3A"], ["Gurugram", 310, "#2563EB"], ["Panchkula", 280, "#059669"], ["Kurukshetra", 190, "#D97706"], ["Karnal", 150, "#7C3AED"]].map(([c, n, col]) => (
                  <div key={c} style={{ marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 3 }}>
                      <span style={{ fontWeight: 600, color: "#0F172A" }}>{c}</span>
                      <span style={{ color: "#64748B" }}>{n} candidates</span>
                    </div>
                    <ProgressBar value={(n / 420) * 100} color={col} />
                  </div>
                ))}
              </div>
              <div style={{ background: "white", borderRadius: 10, border: "1px solid #E2E5ED", padding: 18 }}>
                <h3 style={{ margin: "0 0 14px", fontSize: 14, fontWeight: 700, color: "#0F172A" }}>Quick Stats</h3>
                {[["Avg. Assessment Score", "74%"], ["Certification Rate", "78.6%"], ["Avg. Time to Certify", "2.8 days"], ["Fraud Attempts Blocked", "23"], ["QR Verifications Today", "156"], ["5-Attempt Exhaustions", "12"]].map(([k, v]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid #F4F5FA", fontSize: 12 }}>
                    <span style={{ color: "#64748B" }}>{k}</span>
                    <span style={{ fontWeight: 700, color: "#0F172A" }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "candidates" && (
          <div>
            <div style={{ marginBottom: 14 }}>
              <div style={{ position: "relative" }}>
                <Search size={14} color="#64748B" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }} />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, ID…" style={{ width: "100%", height: 38, paddingLeft: 34, paddingRight: 12, border: "1px solid #E2E5ED", borderRadius: 8, fontSize: 13, boxSizing: "border-box" }} />
              </div>
            </div>
            <div style={{ background: "white", borderRadius: 10, border: "1px solid #E2E5ED", overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead><tr style={{ background: "#F4F5FA" }}>
                  {["Reg. ID", "Name", "Program", "Centre", "Progress", "Status", "Score", "Attempts"].map(h => (
                    <th key={h} style={{ padding: "11px 14px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#0F172A", borderBottom: "1px solid #E2E5ED" }}>{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {filtered.map((c, i) => (
                    <tr key={c.id} style={{ borderBottom: "1px solid #F4F5FA", background: i % 2 === 0 ? "white" : "#FAFAFA" }}>
                      <td style={{ padding: "11px 14px", fontSize: 11, fontFamily: "monospace", color: "#64748B" }}>{c.id}</td>
                      <td style={{ padding: "11px 14px" }}>
                        <div style={{ fontSize: 12, fontWeight: 600, color: "#0F172A" }}>{c.name}</div>
                        <div style={{ fontSize: 10, color: "#64748B" }}>{c.email}</div>
                      </td>
                      <td style={{ padding: "11px 14px", fontSize: 11, color: "#64748B", maxWidth: 140 }}>{c.program}</td>
                      <td style={{ padding: "11px 14px", fontSize: 11, color: "#64748B" }}>{c.center}</td>
                      <td style={{ padding: "11px 14px", minWidth: 90 }}>
                        <ProgressBar value={c.progress} />
                        <div style={{ fontSize: 9, color: "#64748B", marginTop: 2 }}>{c.progress}%</div>
                      </td>
                      <td style={{ padding: "11px 14px" }}><Badge color={c.status === "certified" ? "green" : c.status === "training" ? "amber" : "red"}>{c.status}</Badge></td>
                      <td style={{ padding: "11px 14px", fontSize: 12, fontWeight: 700, color: c.score ? (c.score >= 60 ? "#1A7A4A" : "#C41E3A") : "#64748B" }}>{c.score !== null ? `${c.score}%` : "—"}</td>
                      <td style={{ padding: "11px 14px", fontSize: 12, color: "#0F172A" }}>1/5</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "audit" && (
          <div style={{ background: "white", borderRadius: 10, border: "1px solid #E2E5ED", overflow: "hidden" }}>
            <div style={{ padding: "14px 18px", borderBottom: "1px solid #E2E5ED", display: "flex", alignItems: "center", gap: 8 }}>
              <Activity size={15} color="#64748B" />
              <span style={{ fontWeight: 700, color: "#0F172A", fontSize: 14 }}>Immutable Audit Log</span>
              <span style={{ marginLeft: "auto", fontSize: 11, color: "#64748B" }}>Tamper-evident · Real-time</span>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead><tr style={{ background: "#F4F5FA" }}>
                {["Timestamp", "User", "Action", "Resource", "Result", "IP"].map(h => (
                  <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#0F172A", borderBottom: "1px solid #E2E5ED" }}>{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {AUDIT_LOGS.map((log, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #F4F5FA" }}>
                    <td style={{ padding: "9px 14px", fontSize: 11, fontFamily: "monospace", color: "#64748B" }}>{log.time}</td>
                    <td style={{ padding: "9px 14px", fontSize: 11, fontWeight: 600, color: "#0F172A" }}>{log.user}</td>
                    <td style={{ padding: "9px 14px" }}><code style={{ fontSize: 10, background: "#F4F5FA", padding: "2px 5px", borderRadius: 3, color: "#1A2B5E" }}>{log.action}</code></td>
                    <td style={{ padding: "9px 14px", fontSize: 11, color: "#64748B" }}>{log.resource}</td>
                    <td style={{ padding: "9px 14px" }}><Badge color={log.result === "success" ? "green" : "red"}>{log.result}</Badge></td>
                    <td style={{ padding: "9px 14px", fontSize: 11, fontFamily: "monospace", color: "#64748B" }}>{log.ip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "content" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14, alignItems: "center" }}>
              <h3 style={{ margin: 0, fontWeight: 700, color: "#0F172A" }}>Training Content Manager</h3>
              <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", background: "#C41E3A", color: "white", border: "none", borderRadius: 8, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
                <Upload size={14} /> Upload Video
              </button>
            </div>
            {[{ title: "Road Safety Fundamentals", dur: "45 min", size: "245 MB", views: 1250, status: "published" }, { title: "First Aid Basics", dur: "60 min", size: "328 MB", views: 980, status: "published" }, { title: "CPR Techniques", dur: "35 min", size: "198 MB", views: 0, status: "draft" }].map(v => (
              <div key={v.title} style={{ background: "white", borderRadius: 10, border: "1px solid #E2E5ED", padding: 18, marginBottom: 10, display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 40, height: 40, background: "#EEF4FF", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Play size={18} color="#2563EB" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, color: "#0F172A", fontSize: 13 }}>{v.title}</div>
                  <div style={{ fontSize: 11, color: "#64748B" }}>{v.dur} · {v.size} · {v.views} views</div>
                </div>
                <Badge color={v.status === "published" ? "green" : "amber"}>{v.status}</Badge>
                <div style={{ display: "flex", gap: 6 }}>
                  <button style={{ padding: "5px 10px", border: "1px solid #E2E5ED", borderRadius: 6, fontSize: 11, cursor: "pointer", background: "white" }}>Edit</button>
                  <button style={{ padding: "5px 10px", border: "1px solid #fee2e2", borderRadius: 6, fontSize: 11, cursor: "pointer", background: "#fef2f2", color: "#C41E3A" }}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <IRCSFooter />
    </div>
  );
}

// ── DEPARTMENT DASHBOARD ──────────────────────────────────────────────────────

function DeptDashboard({ nav }) {
  const [tab, setTab] = useState("candidates");
  const myCandidates = MOCK_CANDIDATES.filter(c => c.center === "Ambala City");

  return (
    <div style={{ minHeight: "100vh", background: "#F4F5FA", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <IRCSHeader showNav={true} nav={() => nav("home")} />
      <div style={{ background: "#1A7A4A", padding: "0 24px", height: 46, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <span style={{ color: "white", fontWeight: 700, fontSize: 14 }}>Instructor Portal</span>
          <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, marginLeft: 10 }}>Ambala City Training Centre</span>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {["candidates", "assessments", "reports"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "5px 12px", background: tab === t ? "rgba(255,255,255,0.2)" : "transparent", border: "none", color: "white", fontWeight: tab === t ? 700 : 400, fontSize: 12, cursor: "pointer", borderRadius: 4, textTransform: "capitalize" }}>{t}</button>
          ))}
          <button onClick={() => nav("home")} style={{ padding: "5px 12px", background: "rgba(0,0,0,0.15)", border: "none", color: "white", fontWeight: 600, fontSize: 12, cursor: "pointer", borderRadius: 4, marginLeft: 8, display: "flex", alignItems: "center", gap: 4 }}>
            <LogOut size={12} /> Exit
          </button>
        </div>
      </div>
      <div style={{ padding: 20 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 18 }}>
          {[["My Candidates", myCandidates.length, "#1A2B5E"], ["Certified", myCandidates.filter(c => c.status === "certified").length, "#1A7A4A"], ["In Training", myCandidates.filter(c => c.status === "training").length, "#D97706"], ["Avg. Score", Math.round(myCandidates.filter(c => c.score).reduce((a, c) => a + c.score, 0) / myCandidates.filter(c => c.score).length) + "%", "#2563EB"]].map(([l, v, col]) => (
            <div key={l} style={{ background: "white", borderRadius: 10, border: "1px solid #E2E5ED", padding: 16 }}>
              <div style={{ fontSize: 24, fontWeight: 900, color: col }}>{v}</div>
              <div style={{ fontSize: 11, color: "#64748B" }}>{l}</div>
            </div>
          ))}
        </div>

        {tab === "candidates" && (
          <div style={{ background: "white", borderRadius: 10, border: "1px solid #E2E5ED", overflow: "hidden" }}>
            <div style={{ padding: "13px 18px", borderBottom: "1px solid #E2E5ED", fontWeight: 700, color: "#0F172A", fontSize: 13 }}>Candidates — Ambala City Centre</div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead><tr style={{ background: "#F4F5FA" }}>
                {["Name", "Program", "Reg. Date", "Progress", "Status", "Score", "Attempts"].map(h => (
                  <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#0F172A", borderBottom: "1px solid #E2E5ED" }}>{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {myCandidates.map((c, i) => (
                  <tr key={c.id} style={{ borderBottom: "1px solid #F4F5FA", background: i % 2 === 0 ? "white" : "#FAFAFA" }}>
                    <td style={{ padding: "11px 14px" }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#0F172A" }}>{c.name}</div>
                      <div style={{ fontSize: 10, color: "#64748B" }}>{c.id}</div>
                    </td>
                    <td style={{ padding: "11px 14px", fontSize: 11, color: "#64748B" }}>{c.program?.slice(0, 30)}...</td>
                    <td style={{ padding: "11px 14px", fontSize: 11, color: "#64748B" }}>{c.regDate}</td>
                    <td style={{ padding: "11px 14px", minWidth: 100 }}>
                      <ProgressBar value={c.progress} color={c.progress === 100 ? "#1A7A4A" : "#D97706"} />
                      <span style={{ fontSize: 9, color: "#64748B" }}>{c.progress}%</span>
                    </td>
                    <td style={{ padding: "11px 14px" }}><Badge color={c.status === "certified" ? "green" : c.status === "training" ? "amber" : "red"}>{c.status}</Badge></td>
                    <td style={{ padding: "11px 14px", fontSize: 12, fontWeight: 700, color: c.score ? (c.score >= 60 ? "#1A7A4A" : "#C41E3A") : "#64748B" }}>{c.score !== null ? `${c.score}%` : "—"}</td>
                    <td style={{ padding: "11px 14px", fontSize: 12, color: "#0F172A" }}>1/5</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "assessments" && (
          <div style={{ background: "white", borderRadius: 10, border: "1px solid #E2E5ED", padding: 20 }}>
            <h3 style={{ margin: "0 0 12px", color: "#0F172A", fontSize: 14 }}>Assessment Results (View Only)</h3>
            <div style={{ background: "#FFF8E7", borderRadius: 6, padding: 10, fontSize: 12, color: "#92400E", marginBottom: 14 }}>
              Instructors can only view assessment results. Scores and certificates are system-generated and tamper-proof.
            </div>
            {myCandidates.filter(c => c.score !== null).map(c => (
              <div key={c.id} style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: "1px solid #F4F5FA", alignItems: "center" }}>
                <div style={{ flex: 1, fontSize: 13, fontWeight: 600, color: "#0F172A" }}>{c.name}</div>
                <div style={{ fontSize: 12, color: "#64748B" }}>{c.program?.slice(0, 30)}...</div>
                <div style={{ fontWeight: 800, color: c.score >= 60 ? "#1A7A4A" : "#C41E3A", fontSize: 16 }}>{c.score}%</div>
                <Badge color={c.score >= 60 ? "green" : "red"}>{c.score >= 60 ? "PASSED" : "FAILED"}</Badge>
              </div>
            ))}
          </div>
        )}

        {tab === "reports" && (
          <div style={{ background: "white", borderRadius: 10, border: "1px solid #E2E5ED", padding: 20 }}>
            <h3 style={{ margin: "0 0 14px", color: "#0F172A", fontSize: 14 }}>Monthly Report — {new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" })}</h3>
            {[["Total Candidates Enrolled", "4"], ["Training Completed", "3"], ["Assessments Taken", "2"], ["Certificates Issued", "2"], ["Average Score", "86.5%"], ["Compliance Rate", "100%"], ["Fraud/Violation Flags", "0"]].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #F4F5FA", fontSize: 13 }}>
                <span style={{ color: "#64748B" }}>{k}</span>
                <span style={{ fontWeight: 700, color: "#0F172A" }}>{v}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <IRCSFooter />
    </div>
  );
}

// ── VERIFY PAGE ───────────────────────────────────────────────────────────────

function VerifyPage({ nav }) {
  const [certId, setCertId] = useState("");
  const [result, setResult] = useState(null);
  const [checking, setChecking] = useState(false);

  const check = () => {
    setChecking(true);
    setTimeout(() => {
      if (certId.startsWith("IRCS-") || certId.length > 8) {
        setResult({ found: true, name: "Prathmesh Suresh Khedekar", father: "Suresh Prabhakar Khedekar", regNo: "2002653033", program: "Basic Road Safety and First Aid Training For Driving Licence", centre: "Ambala City", date: "11 May 2026", score: "82%", valid: true });
      } else if (certId) {
        setResult({ found: false });
      }
      setChecking(false);
    }, 1000);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F4F5FA", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <IRCSHeader showNav={false} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "calc(100vh - 180px)", padding: 24 }}>
        <div style={{ width: 500 }}>
          <button onClick={() => nav("home")} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", color: "#C41E3A", marginBottom: 18, fontSize: 13 }}>
            <ArrowLeft size={14} /> Back to Home
          </button>
          <div style={{ background: "white", borderRadius: 14, border: "1px solid #E2E5ED", padding: 30 }}>
            <div style={{ textAlign: "center", marginBottom: 22 }}>
              <QrCode size={44} color="#1A2B5E" style={{ marginBottom: 10 }} />
              <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#0F172A" }}>Verify Certificate</h1>
              <p style={{ margin: "6px 0 0", color: "#64748B", fontSize: 13 }}>Enter the Certificate Number or scan the QR code on the certificate</p>
            </div>
            <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
              <input value={certId} onChange={e => setCertId(e.target.value)} placeholder="e.g. IRCS-2026-A7F2E9 or 1012729233" style={{ flex: 1, height: 42, padding: "0 12px", border: "1px solid #E2E5ED", borderRadius: 8, fontSize: 13, boxSizing: "border-box" }} />
              <button onClick={check} disabled={!certId || checking} style={{ height: 42, padding: "0 18px", background: "#1A2B5E", color: "white", border: "none", borderRadius: 8, fontWeight: 600, cursor: !certId ? "not-allowed" : "pointer", fontSize: 13 }}>
                {checking ? "Checking…" : "Verify"}
              </button>
            </div>
            <div style={{ fontSize: 11, color: "#64748B", textAlign: "center", marginBottom: 14 }}>Try: <code style={{ background: "#F4F5FA", padding: "1px 6px", borderRadius: 4 }}>IRCS-2026-A7F2E9</code></div>

            {result && (
              result.found ? (
                <div style={{ background: "#EAF7F0", border: "1px solid #1A7A4A33", borderRadius: 10, padding: 18 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12, fontWeight: 700, color: "#1A7A4A", fontSize: 14 }}>
                    <ShieldCheck size={18} /> VERIFIED — AUTHENTIC CERTIFICATE
                  </div>
                  {[["Candidate Name", result.name], ["Father/Husband", result.father], ["Reg. Number", result.regNo], ["Certificate ID", certId], ["Program", result.program], ["Training Centre", result.centre], ["Date of Training", result.date], ["Assessment Score", result.score], ["Status", "VALID"]].map(([k, v]) => (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid rgba(26,122,74,0.12)", fontSize: 12 }}>
                      <span style={{ color: "#1A7A4A", fontWeight: 600 }}>{k}</span>
                      <span style={{ fontWeight: 700, color: "#0F172A" }}>{v}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ background: "#FDF2F4", border: "1px solid #C41E3A33", borderRadius: 10, padding: 20, textAlign: "center" }}>
                  <XCircle size={36} color="#C41E3A" style={{ marginBottom: 8 }} />
                  <div style={{ fontWeight: 700, color: "#C41E3A", fontSize: 14 }}>Certificate Not Found</div>
                  <div style={{ color: "#64748B", fontSize: 12, marginTop: 4 }}>This ID does not exist in our database. The certificate may be forged or invalid.</div>
                </div>
              )
            )}
          </div>
        </div>
      </div>
      <IRCSFooter />
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState("home");
  const [userPhoto, setUserPhoto] = useState(null);
  const [regData, setRegData] = useState(null);
  const [trainingProgress, setTrainingProgress] = useState({ 1: 0, 2: 0, 3: 0, 4: 0 });
  const [assessmentData, setAssessmentData] = useState({ submitted: false, score: null, passed: false, answers: {}, attemptsUsed: 0 });

  const certId = `IRCS-2026-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
  const certHash = simpleHash(`${certId}:${regData?.name || "user"}:${new Date().toLocaleDateString()}`);
  const certData = { id: certId, hash: certHash };

  const nav = p => { setPage(p); window.scrollTo(0, 0); };

  const props = { nav, regData, setRegData, userPhoto, setUserPhoto, trainingProgress, setTrainingProgress, assessmentData, setAssessmentData, certData };

  const pages = {
    home: <HomePage nav={nav} />,
    register: <RegisterPage {...props} />,
    login: <LoginPage nav={nav} />,
    payment: <PaymentPage {...props} />,
    receipt: <ReceiptPage nav={nav} regData={regData} />,
    dashboard: <DashboardPage {...props} />,
    "admin-dashboard": <AdminDashboard nav={nav} />,
    "dept-dashboard": <DeptDashboard nav={nav} />,
    verify: <VerifyPage nav={nav} />,
  };

  return <div>{pages[page] || pages.home}</div>;
}