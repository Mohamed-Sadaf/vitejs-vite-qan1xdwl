import { useState } from "react";

// ── DATA ────────────────────────────────────────────────────────────────────

const VILLA_CATEGORIES = [
  { id: "bv", label: "Beach Villa", detail: "175 sqm · Ocean views · Sundeck" },
  { id: "bvp", label: "Beach Villa with Private Pool", detail: "220 sqm · Sunrise views · Plunge pool" },
  { id: "bvps", label: "Beach Villa with Private Pool & Sunset View", detail: "220 sqm · SW facing · Plunge pool" },
  { id: "2bvp", label: "Two-Bedroom Beach Pool Retreat", detail: "400 sqm · 2 bedrooms · Private pool" },
  { id: "wv", label: "Water Villa", detail: "Overwater · Lagoon access" },
  { id: "wvp", label: "Water Villa with Private Pool", detail: "190 sqm · Overwater · Infinity pool" },
  { id: "wvps", label: "Water Villa with Private Pool & Sunset View", detail: "190 sqm · Overwater · Sunset infinity pool" },
];

const ACTIVITIES = {
  morning: [
    { id: "float_bkf", time: "07:30 – 10:30", label: "Floating Breakfast", location: "Private Pool", note: "Requires pool villa" },
    { id: "yoga_kids", time: "11:00", label: "Mini Yoga for Little Island Explorers", location: "Noku Spa", tag: "Kids" },
    { id: "crafts_kids", time: "11:00", label: "Crafts Club – Little Island Explorers", location: "Resort Center", tag: "Kids" },
    { id: "coconut_art", time: "10:00", label: "Crafts from Nature – Coconut Leaf Art", location: "Resort Center", tag: "Kids" },
    { id: "mini_games", time: "11:00", label: "Mini Games for Little Island Explorers", location: "Palms Beach", tag: "Kids" },
    { id: "diy_tshirt", time: "11:00", label: "DIY T-Shirt Painting – Little Island Explorers", location: "Resort Center", tag: "Kids" },
    { id: "jamu", time: "11:00", label: "Jamu Wellness Masterclass", location: "Noku Spa", tag: "Wellness" },
    { id: "coral", time: "10:00", label: "Coral Restoration Experience", location: "Marine Centre" },
    { id: "snorkel", time: "10:00", label: "Guided Snorkelling Safari", location: "House Reef" },
  ],
  afternoon: [
    { id: "origami", time: "14:00 – 15:00", label: "Maldivian Origami", location: "Resort Center" },
    { id: "beach_games", time: "16:00", label: "Beach Games", location: "Palms Beach", tag: "Wellness" },
    { id: "volleyball", time: "16:00 – 17:00", label: "Beach Volleyball", location: "Service Jetty Beach", tag: "Wellness" },
    { id: "futsal", time: "17:00 – 18:00", label: "Beach Futsal", location: "Palms Beach", tag: "Wellness" },
    { id: "high_tea", time: "17:00", label: "Afternoon High Tea", location: "Maldivian House" },
    { id: "sunset_yoga", time: "17:00", label: "Sunset Yoga", location: "Noku Spa", tag: "Wellness" },
    { id: "zumba", time: "17:00", label: "Energia Zumba", location: "Noku Spa", tag: "Wellness" },
    { id: "fisherman", time: "16:00", label: "Local Fisherman Arrival", location: "Arrival Jetty" },
    { id: "massage_ws", time: "16:00", label: "Neck & Shoulder Massage Workshop", location: "Noku Spa", tag: "Wellness" },
    { id: "sunset_cocktails", time: "17:00 – 18:00", label: "Sunset Cocktails & Live Tunes", location: "Thari" },
    { id: "find_crab", time: "16:00", label: "Find a Crab", location: "Resort Center", tag: "Kids" },
    { id: "kayak", time: "15:00", label: "Kayaking", location: "Water Sports Centre" },
    { id: "dolphin", time: "17:00", label: "Dolphin Watching Cruise", location: "Jetty" },
  ],
  evening: [
    { id: "island_echoes", time: "18:30 – 19:00", label: "Island Echoes", location: "Maldivian House" },
    { id: "live_music", time: "19:00 – 21:45", label: "Live Music at Palms", location: "Palms Restaurant" },
    { id: "cinema", time: "20:00", label: "Cinema Under the Stars", location: "Arrival Jetty Beach" },
    { id: "flairing", time: "20:00", label: "Flairing", location: "Palms Beach" },
    { id: "ocean_night", time: "19:45", label: "Ocean Night (Night Snorkelling)", location: "Palms Bar — Dive Club" },
    { id: "crab_race", time: "20:00", label: "Crab Race", location: "Palms Bar" },
    { id: "boduberu", time: "19:30", label: "Boduberu Rhythms + Maldivian Night", location: "Palms Restaurant" },
    { id: "stargazing", time: "21:00", label: "Stargazing", location: "Beach" },
  ],
};

const DINNER_OPTIONS = [
  { id: "maharani", label: "The Maharani Dinner at Thari", desc: "Regional flavours from Sri Lanka, India and the Maldives." },
  { id: "maldivian_night", label: "Maldivian Night at Palms", desc: "Special dinner with live Boduberu drums." },
  { id: "beach_dinner", label: "Special Beach Dinner", desc: "Island-inspired dishes served beneath the stars at Palms Beach." },
  { id: "sunset_cocktails_dinner", label: "Sunset Cocktails & Dinner at Thari", desc: "Cocktails at sunset followed by a Thari dining experience." },
  { id: "sandbank", label: "Private Sandbank Dinner", desc: "Exclusive dining on a nearby sandbank." },
  { id: "in_villa", label: "In-Villa Private Dining", desc: "Intimate dinner served privately in your villa." },
  { id: "leisure_palms", label: "Dinner at Leisure – Palms", desc: "International à la carte and buffet at Palms Restaurant." },
  { id: "leisure_thari", label: "Dinner at Leisure – Thari", desc: "Maldivian-Thai-Japanese-Singaporean fusion." },
];

const SPA_TREATMENTS = [
  { id: "massage_60", label: "60-Minute Bespoke Massage", duration: "60 min" },
  { id: "massage_90", label: "90-Minute Signature Massage", duration: "90 min" },
  { id: "couples_massage", label: "Couples Massage", duration: "60 min" },
  { id: "facial", label: "Noku Facial", duration: "60 min" },
  { id: "body_wrap", label: "Body Wrap & Scrub", duration: "75 min" },
  { id: "tropic_moringa", label: "Tropic Moringa Ritual", duration: "90 min" },
];

const SPA_TIMES = ["09:00","10:00","11:00","14:00","15:00","16:00","17:00"];

const INCLUSIONS = [
  "Complimentary stay in a " ,
  "Full Board Dining — daily breakfast, lunch & dinner with soft beverages",
  "Return seaplane transfers (shared) from Velana International Airport",
  "One 60-minute massage per guest",
  "All curated experiences in your personalised itinerary",
  "Complimentary mini bar, replenished once daily",
  "50% savings on additional F&B, spa & water sports",
];
const CHARGEABLE = [
  "Alcoholic beverages (unless during a hosted experience)",
  "Room service — as per in-villa dining menu pricing",
  "Additional experiences beyond the curated itinerary",
  "Green Tax — USD 12 per guest, per night",
];

// ── HELPERS ─────────────────────────────────────────────────────────────────

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr + "T12:00:00");
  return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}
function addDays(dateStr, n) {
  const d = new Date(dateStr + "T12:00:00");
  d.setDate(d.getDate() + n);
  return d.toISOString().split("T")[0];
}
function getActivity(id) {
  for (const slot of Object.values(ACTIVITIES)) {
    const found = slot.find(a => a.id === id);
    if (found) return found;
  }
  return null;
}
function getDinner(id) { return DINNER_OPTIONS.find(d => d.id === id); }
function getSpa(id) { return SPA_TREATMENTS.find(s => s.id === id); }

// ── STYLES ───────────────────────────────────────────────────────────────────

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
body{background:#f4f2ed}
.cg{font-family:'Cormorant Garamond',Georgia,serif}
.jost{font-family:'Jost',sans-serif}
input,select{font-family:'Jost',sans-serif;font-size:13px;background:white;border:1px solid #ddd;border-radius:4px;padding:10px 12px;color:#1a1a1a;outline:none;transition:border-color .2s;width:100%}
input:focus,select:focus{border-color:#4a7c6f}
.btn{font-family:'Jost',sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;cursor:pointer;border-radius:3px;transition:all .2s;border:none;padding:11px 24px}
.btn-primary{background:#2b5c52;color:white}
.btn-primary:hover{background:#1e4540}
.btn-primary:disabled{opacity:.4;cursor:not-allowed}
.btn-secondary{background:white;color:#2b5c52;border:1.5px solid #2b5c52}
.btn-secondary:hover{background:#f0f7f5}
.btn-ghost{background:transparent;color:#888;border:1px solid #ddd;font-size:11px}
.btn-ghost:hover{border-color:#4a7c6f;color:#2b5c52}
.card{background:white;border-radius:10px;box-shadow:0 1px 5px rgba(0,0,0,.07)}
.section-label{font-family:'Jost',sans-serif;font-size:10px;letter-spacing:2.5px;text-transform:uppercase;color:#2b5c52;margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid #f0ede8}
.tag-pill{display:inline-block;font-family:'Jost',sans-serif;font-size:9px;letter-spacing:1.5px;text-transform:uppercase;padding:2px 7px;border-radius:20px;margin-left:6px}
.tag-wellness{background:#e8f3f1;color:#2b5c52}
.tag-kids{background:#fef3e2;color:#b07d2e}
.activity-item{display:flex;align-items:flex-start;gap:10px;padding:10px 12px;border-radius:6px;cursor:pointer;border:1.5px solid #eee;transition:all .15s;margin-bottom:7px}
.activity-item:hover{border-color:#4a7c6f;background:#f7fcfb}
.activity-item.selected{border-color:#2b5c52;background:#eef6f4}
.dinner-item{display:flex;align-items:flex-start;gap:10px;padding:12px 14px;border-radius:6px;cursor:pointer;border:1.5px solid #eee;transition:all .15s;margin-bottom:7px}
.dinner-item:hover{border-color:#4a7c6f;background:#f7fcfb}
.dinner-item.selected{border-color:#2b5c52;background:#eef6f4}
.spa-item{padding:10px 12px;border-radius:6px;cursor:pointer;border:1.5px solid #eee;transition:all .15s;margin-bottom:7px}
.spa-item:hover{border-color:#4a7c6f}
.spa-item.selected{border-color:#2b5c52;background:#eef6f4}
.day-header{background:#2b5c52;color:white;padding:16px 24px;border-radius:10px 10px 0 0;display:flex;justify-content:space-between;align-items:center}
.event-row{display:grid;grid-template-columns:130px 1fr;gap:16px;padding:16px 24px;border-bottom:1px solid #f0ede8;align-items:start}
.event-row:last-child{border-bottom:none}
.stepper{display:flex;gap:0;margin-bottom:28px;border-radius:8px;overflow:hidden;border:1px solid #e0ddd8}
.step{flex:1;padding:12px 8px;text-align:center;font-family:'Jost',sans-serif;font-size:10px;letter-spacing:1.5px;text-transform:uppercase;background:white;color:#aaa;border-right:1px solid #e0ddd8;transition:all .2s}
.step:last-child{border-right:none}
.step.active{background:#2b5c52;color:white}
.step.done{background:#eef6f4;color:#2b5c52}
.fade-in{animation:fadeIn .4s ease}
@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
.villa-item{padding:14px 16px;border-radius:6px;cursor:pointer;border:1.5px solid #eee;transition:all .15s;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center}
.villa-item:hover{border-color:#4a7c6f;background:#f7fcfb}
.villa-item.selected{border-color:#2b5c52;background:#eef6f4}
.day-tab{padding:8px 16px;border-radius:20px;cursor:pointer;font-family:'Jost',sans-serif;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;border:1.5px solid #ddd;background:white;color:#888;transition:all .15s;white-space:nowrap}
.day-tab.active{background:#2b5c52;color:white;border-color:#2b5c52}
.checkbox{width:18px;height:18px;border-radius:4px;border:2px solid #ddd;background:white;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all .15s}
.checkbox.checked{background:#2b5c52;border-color:#2b5c52;color:white}
.radio{width:18px;height:18px;border-radius:50%;border:2px solid #ddd;background:white;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all .15s}
.radio.checked{border-color:#2b5c52}
.radio.checked::after{content:'';width:8px;height:8px;border-radius:50%;background:#2b5c52}
`;

// ── COMPONENT ────────────────────────────────────────────────────────────────

export default function App() {
  const [step, setStep] = useState(1); // 1=guests, 2=villa, 3=days, 4=output

  // Step 1: guests + dates
  const [guest1, setGuest1] = useState("");
  const [guest2, setGuest2] = useState("");
  const [arrival, setArrival] = useState("");
  const [nights, setNights] = useState(3);

  // Step 2: villa
  const [villaId, setVillaId] = useState("");

  // Step 3: per-day plan
  // dayPlans[i] = { morning:[], afternoon:[], evening:[], dinner:null, spa:{treatment,time} or null }
  const [dayPlans, setDayPlans] = useState({});
  const [activeDay, setActiveDay] = useState(0);
  const [copied, setCopied] = useState(false);

  const totalDays = nights + 1;
  const days = Array.from({ length: totalDays }, (_, i) => ({
    index: i,
    date: arrival ? formatDate(addDays(arrival, i)) : `Day ${i + 1}`,
    rawDate: arrival ? addDays(arrival, i) : "",
    isArrival: i === 0,
    isDeparture: i === nights,
  }));

  const villa = VILLA_CATEGORIES.find(v => v.id === villaId);
  const salutation = [guest1 && `Ms ${guest1}`, guest2 && `Ms ${guest2}`].filter(Boolean).join(" & ");

  function getPlan(dayIdx) {
    return dayPlans[dayIdx] || { morning: [], afternoon: [], evening: [], dinner: null, spa: null };
  }
  function setPlan(dayIdx, updates) {
    setDayPlans(prev => ({ ...prev, [dayIdx]: { ...getPlan(dayIdx), ...updates } }));
  }
  function toggleActivity(dayIdx, slot, actId) {
    const plan = getPlan(dayIdx);
    const arr = plan[slot] || [];
    const updated = arr.includes(actId) ? arr.filter(x => x !== actId) : [...arr, actId];
    setPlan(dayIdx, { [slot]: updated });
  }
  function setDinner(dayIdx, dinnerId) {
    const plan = getPlan(dayIdx);
    setPlan(dayIdx, { dinner: plan.dinner === dinnerId ? null : dinnerId });
  }
  function setSpa(dayIdx, treatment, time) {
    const plan = getPlan(dayIdx);
    if (plan.spa && plan.spa.treatment === treatment && !time) {
      setPlan(dayIdx, { spa: null });
    } else {
      setPlan(dayIdx, { spa: { treatment, time: time || (plan.spa?.treatment === treatment ? plan.spa.time : SPA_TIMES[0]) } });
    }
  }

  function copyNotion() {
    const lines = [];
    lines.push("YOUR ISLAND ESCAPE AWAITS");
    lines.push(salutation);
    lines.push("");
    lines.push(`Dear ${salutation},`);
    lines.push("Welcome to Noku Maldives, Vignette Collection.");
    lines.push("");
    lines.push("━━━ STAY DETAILS ━━━");
    lines.push(`Villa: ${villa?.label || ""}`);
    lines.push(`Arrival: ${days[0].date}`);
    lines.push(`Departure: ${days[nights].date}`);
    lines.push(`Duration: ${nights} nights`);
    lines.push("");
    lines.push("━━━ INCLUSIONS ━━━");
    INCLUSIONS.forEach((inc, i) => {
      if (i === 0) lines.push(`• ${inc}${villa?.label || ""}`);
      else lines.push(`• ${inc}`);
    });
    lines.push("");
    days.forEach((day, di) => {
      const plan = getPlan(di);
      lines.push(`━━━ ${day.date.toUpperCase()} ━━━`);
      if (di === 0) {
        lines.push("On arrival · Arrival");
        lines.push("Arrive in Malé and continue to Noku Maldives by shared seaplane, welcomed with fresh coconuts.");
        lines.push("");
      }
      const allActs = [...(plan.morning || []), ...(plan.afternoon || []), ...(plan.evening || [])];
      allActs.forEach(id => {
        const a = getActivity(id);
        if (a) { lines.push(`${a.time} · ${a.label}`); lines.push(a.location); lines.push(""); }
      });
      if (plan.spa) {
        const s = getSpa(plan.spa.treatment);
        if (s) { lines.push(`${plan.spa.time} · ${s.label} at Noku Spa`); lines.push(s.duration); lines.push(""); }
      }
      if (plan.dinner) {
        const d = getDinner(plan.dinner);
        if (d) { lines.push(`19:30 · ${d.label}`); lines.push(d.desc); lines.push(""); }
      }
      if (di === nights) { lines.push("Departure"); lines.push("With hearts full and spirits light, we bid you farewell from Noku Maldives."); }
    });
    navigator.clipboard.writeText(lines.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  const canProceed1 = guest1 && arrival;
  const canProceed2 = villaId;

  return (
    <div style={{ minHeight: "100vh", background: "#f4f2ed", fontFamily: "'Jost',sans-serif" }}>
      <style>{css}</style>

      {/* Header */}
      <div style={{ background: "#1a2e2b", padding: "20px 28px", display: "flex", alignItems: "center" }}>
        <div>
          <div className="cg" style={{ color: "white", fontSize: 20, letterSpacing: 3, fontWeight: 300 }}>NOKU</div>
          <div className="jost" style={{ color: "#7ab5a8", fontSize: 9, letterSpacing: 4, textTransform: "uppercase" }}>Maldives · Vignette Collection</div>
        </div>
        <div style={{ flex: 1 }} />
        <div className="jost" style={{ color: "#7ab5a8", fontSize: 10, letterSpacing: 2, textTransform: "uppercase" }}>FAM Trip Builder</div>
      </div>

      <div style={{ maxWidth: 820, margin: "0 auto", padding: "28px 16px" }}>

        {/* Stepper */}
        {step < 4 && (
          <div className="stepper">
            {["Guests & Dates","Villa","Day Planner"].map((s, i) => (
              <div key={i} className={`step ${step === i+1 ? "active" : step > i+1 ? "done" : ""}`}>
                {step > i+1 ? "✓ " : ""}{s}
              </div>
            ))}
          </div>
        )}

        {/* STEP 1: Guests & Dates */}
        {step === 1 && (
          <div className="fade-in">
            <div className="card" style={{ padding: "28px 28px 24px" }}>
              <div className="section-label">Guest Information</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
                <div>
                  <label className="jost" style={{ fontSize: 11, color: "#888", display: "block", marginBottom: 6, letterSpacing: 1 }}>GUEST 1 NAME *</label>
                  <input value={guest1} onChange={e => setGuest1(e.target.value)} placeholder="e.g. Marine Szwaja" />
                </div>
                <div>
                  <label className="jost" style={{ fontSize: 11, color: "#888", display: "block", marginBottom: 6, letterSpacing: 1 }}>GUEST 2 NAME</label>
                  <input value={guest2} onChange={e => setGuest2(e.target.value)} placeholder="Optional" />
                </div>
              </div>
              <div className="section-label" style={{ marginTop: 8 }}>Stay Details</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div>
                  <label className="jost" style={{ fontSize: 11, color: "#888", display: "block", marginBottom: 6, letterSpacing: 1 }}>ARRIVAL DATE *</label>
                  <input type="date" value={arrival} onChange={e => setArrival(e.target.value)} />
                </div>
                <div>
                  <label className="jost" style={{ fontSize: 11, color: "#888", display: "block", marginBottom: 6, letterSpacing: 1 }}>NUMBER OF NIGHTS</label>
                  <select value={nights} onChange={e => setNights(Number(e.target.value))}>
                    {[2,3,4,5,6,7].map(n => <option key={n} value={n}>{n} nights</option>)}
                  </select>
                </div>
              </div>
              {arrival && (
                <div className="jost" style={{ marginTop: 16, padding: "10px 14px", background: "#eef6f4", borderRadius: 6, fontSize: 12, color: "#2b5c52" }}>
                  {formatDate(arrival)} → {formatDate(addDays(arrival, nights))} · {nights} nights
                </div>
              )}
            </div>
            <div style={{ textAlign: "right", marginTop: 20 }}>
              <button className="btn btn-primary" disabled={!canProceed1} onClick={() => setStep(2)}>
                Next: Choose Villa →
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Villa */}
        {step === 2 && (
          <div className="fade-in">
            <div className="card" style={{ padding: "28px" }}>
              <div className="section-label">Select Villa Category</div>
              {VILLA_CATEGORIES.map(v => (
                <div key={v.id} className={`villa-item ${villaId === v.id ? "selected" : ""}`} onClick={() => setVillaId(v.id)}>
                  <div>
                    <div className="cg" style={{ fontSize: 17, marginBottom: 2 }}>{v.label}</div>
                    <div className="jost" style={{ fontSize: 11, color: "#888" }}>{v.detail}</div>
                  </div>
                  <div className={`radio ${villaId === v.id ? "checked" : ""}`} />
                </div>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
              <button className="btn btn-ghost" onClick={() => setStep(1)}>← Back</button>
              <button className="btn btn-primary" disabled={!canProceed2} onClick={() => setStep(3)}>
                Next: Plan Each Day →
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Day Planner */}
        {step === 3 && (
          <div className="fade-in">
            {/* Day tabs */}
            <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 12, marginBottom: 20 }}>
              {days.map((day, i) => (
                <button key={i} className={`day-tab ${activeDay === i ? "active" : ""}`} onClick={() => setActiveDay(i)}>
                  {i === 0 ? "Arrival" : i === nights ? "Departure" : `Day ${i + 1}`}
                  <div style={{ fontSize: 9, opacity: .7, marginTop: 2 }}>
                    {arrival ? new Date(addDays(arrival, i) + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : ""}
                  </div>
                </button>
              ))}
            </div>

            {/* Day content */}
            {days.map((day, di) => di === activeDay && (
              <div key={di} className="fade-in">
                <div style={{ background: "#2b5c52", borderRadius: "10px 10px 0 0", padding: "16px 24px" }}>
                  <div className="jost" style={{ color: "#9fd4c8", fontSize: 9, letterSpacing: 3, textTransform: "uppercase", marginBottom: 2 }}>
                    {day.isArrival ? "Arrival Day" : day.isDeparture ? "Departure Day" : `Day ${di + 1}`}
                  </div>
                  <div className="cg" style={{ color: "white", fontSize: 22, fontWeight: 300 }}>{day.date}</div>
                </div>

                <div className="card" style={{ borderRadius: "0 0 10px 10px", padding: "24px" }}>

                  {/* MORNING */}
                  <div className="section-label">Morning Activities</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 20 }}>
                    {ACTIVITIES.morning.map(a => {
                      const plan = getPlan(di);
                      const selected = (plan.morning || []).includes(a.id);
                      return (
                        <div key={a.id} className={`activity-item ${selected ? "selected" : ""}`} onClick={() => toggleActivity(di, "morning", a.id)}>
                          <div className={`checkbox ${selected ? "checked" : ""}`} style={{ fontSize: 10 }}>{selected ? "✓" : ""}</div>
                          <div>
                            <div className="jost" style={{ fontSize: 12.5, fontWeight: 400 }}>
                              {a.label}
                              {a.tag && <span className={`tag-pill ${a.tag === "Kids" ? "tag-kids" : "tag-wellness"}`}>{a.tag}</span>}
                            </div>
                            <div className="jost" style={{ fontSize: 10.5, color: "#999", marginTop: 2 }}>{a.time} · {a.location}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* AFTERNOON */}
                  <div className="section-label">Afternoon Activities</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 20 }}>
                    {ACTIVITIES.afternoon.map(a => {
                      const plan = getPlan(di);
                      const selected = (plan.afternoon || []).includes(a.id);
                      return (
                        <div key={a.id} className={`activity-item ${selected ? "selected" : ""}`} onClick={() => toggleActivity(di, "afternoon", a.id)}>
                          <div className={`checkbox ${selected ? "checked" : ""}`} style={{ fontSize: 10 }}>{selected ? "✓" : ""}</div>
                          <div>
                            <div className="jost" style={{ fontSize: 12.5, fontWeight: 400 }}>
                              {a.label}
                              {a.tag && <span className={`tag-pill ${a.tag === "Kids" ? "tag-kids" : "tag-wellness"}`}>{a.tag}</span>}
                            </div>
                            <div className="jost" style={{ fontSize: 10.5, color: "#999", marginTop: 2 }}>{a.time} · {a.location}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* SPA */}
                  <div className="section-label">Spa Treatment</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 8 }}>
                    {SPA_TREATMENTS.map(s => {
                      const plan = getPlan(di);
                      const isSelected = plan.spa?.treatment === s.id;
                      return (
                        <div key={s.id} className={`spa-item ${isSelected ? "selected" : ""}`} onClick={() => setSpa(di, s.id, null)}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <div className={`radio ${isSelected ? "checked" : ""}`} />
                            <div>
                              <div className="jost" style={{ fontSize: 12.5 }}>{s.label}</div>
                              <div className="jost" style={{ fontSize: 10.5, color: "#999" }}>{s.duration}</div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {getPlan(di).spa && (
                    <div style={{ marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
                      <div className="jost" style={{ fontSize: 11, color: "#555" }}>Preferred time:</div>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        {SPA_TIMES.map(t => {
                          const plan = getPlan(di);
                          const sel = plan.spa?.time === t;
                          return (
                            <button key={t} onClick={() => setSpa(di, plan.spa.treatment, t)}
                              style={{ padding: "5px 12px", borderRadius: 20, border: `1.5px solid ${sel ? "#2b5c52" : "#ddd"}`, background: sel ? "#eef6f4" : "white", color: sel ? "#2b5c52" : "#888", fontSize: 11, fontFamily: "'Jost',sans-serif", cursor: "pointer" }}>
                              {t}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* EVENING */}
                  <div className="section-label">Evening Activities</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 20 }}>
                    {ACTIVITIES.evening.map(a => {
                      const plan = getPlan(di);
                      const selected = (plan.evening || []).includes(a.id);
                      return (
                        <div key={a.id} className={`activity-item ${selected ? "selected" : ""}`} onClick={() => toggleActivity(di, "evening", a.id)}>
                          <div className={`checkbox ${selected ? "checked" : ""}`} style={{ fontSize: 10 }}>{selected ? "✓" : ""}</div>
                          <div>
                            <div className="jost" style={{ fontSize: 12.5 }}>{a.label}</div>
                            <div className="jost" style={{ fontSize: 10.5, color: "#999", marginTop: 2 }}>{a.time} · {a.location}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* DINNER */}
                  <div className="section-label">Dinner Experience</div>
                  {DINNER_OPTIONS.map(d => {
                    const plan = getPlan(di);
                    const selected = plan.dinner === d.id;
                    return (
                      <div key={d.id} className={`dinner-item ${selected ? "selected" : ""}`} onClick={() => setDinner(di, d.id)}>
                        <div className={`radio ${selected ? "checked" : ""}`} />
                        <div>
                          <div className="cg" style={{ fontSize: 16, fontWeight: 400 }}>{d.label}</div>
                          <div className="jost" style={{ fontSize: 11.5, color: "#777", marginTop: 2 }}>{d.desc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Nav between days */}
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16 }}>
                  {di > 0
                    ? <button className="btn btn-ghost" onClick={() => setActiveDay(di - 1)}>← {di === 1 ? "Arrival" : `Day ${di}`}</button>
                    : <div />}
                  {di < nights
                    ? <button className="btn btn-primary" onClick={() => setActiveDay(di + 1)}>
                        {di === nights - 1 ? "Departure Day →" : `Day ${di + 2} →`}
                      </button>
                    : null}
                </div>
              </div>
            ))}

            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
              <button className="btn btn-ghost" onClick={() => setStep(2)}>← Back to Villa</button>
              <button className="btn btn-primary" onClick={() => setStep(4)}>Generate Itinerary →</button>
            </div>
          </div>
        )}

        {/* STEP 4: Output */}
        {step === 4 && (
          <div className="fade-in">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <button className="btn btn-ghost" onClick={() => setStep(3)}>← Edit</button>
              <button className="btn btn-primary" onClick={copyNotion}>
                {copied ? "✓ Copied!" : "Copy for Notion"}
              </button>
            </div>

            {/* Cover */}
            <div style={{ background: "#1a2e2b", borderRadius: 10, padding: "44px 40px", textAlign: "center", marginBottom: 20, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 30% 50%, rgba(74,124,111,.3) 0%, transparent 60%)" }} />
              <div style={{ position: "relative" }}>
                <div className="jost" style={{ color: "#7ab5a8", fontSize: 10, letterSpacing: 4, textTransform: "uppercase", marginBottom: 14 }}>Your Island Escape Awaits</div>
                <h1 className="cg" style={{ color: "white", fontSize: 38, fontWeight: 300, marginBottom: 10 }}>{salutation}</h1>
                <div className="jost" style={{ color: "#9fd4c8", fontSize: 12, letterSpacing: 1.5 }}>
                  {days[0].date} → {days[nights].date} · {nights} Nights · {villa?.label}
                </div>
              </div>
            </div>

            {/* Welcome */}
            <div className="card" style={{ padding: "24px 28px", marginBottom: 16 }}>
              <p className="jost" style={{ fontSize: 13, lineHeight: 1.9, color: "#444", fontWeight: 300 }}>
                Dear {salutation},<br /><br />
                Welcome to Noku Maldives, Vignette Collection. We're delighted to have you join us for a serene escape in the heart of Noonu Atoll — where turquoise waters meet quiet moments, and each experience unfolds at the gentle rhythm of the island.<br /><br />
                <span style={{ color: "#888", fontSize: 11.5 }}>Warm regards,<br /><strong style={{ color: "#1a1a1a" }}>Aaidha Majdhy</strong> · Director of Sales and Marketing</span>
              </p>
            </div>

            {/* Inclusions */}
            <div className="card" style={{ padding: "22px 28px", marginBottom: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                <div>
                  <div className="section-label">Inclusions</div>
                  {INCLUSIONS.map((inc, i) => (
                    <div key={i} style={{ display: "flex", gap: 8, marginBottom: 7 }}>
                      <span style={{ color: "#4a7c6f" }}>✓</span>
                      <span className="jost" style={{ fontSize: 12, color: "#444", fontWeight: 300, lineHeight: 1.5 }}>
                        {i === 0 ? `${inc}${villa?.label || ""}` : inc}
                      </span>
                    </div>
                  ))}
                </div>
                <div>
                  <div className="section-label" style={{ color: "#8b5e3c" }}>Chargeable Items</div>
                  {CHARGEABLE.map((c, i) => (
                    <div key={i} style={{ display: "flex", gap: 8, marginBottom: 7 }}>
                      <span style={{ color: "#c4956a" }}>·</span>
                      <span className="jost" style={{ fontSize: 12, color: "#666", fontWeight: 300, lineHeight: 1.5 }}>{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Days */}
            {days.map((day, di) => {
              const plan = getPlan(di);
              const morningActs = (plan.morning || []).map(getActivity).filter(Boolean);
              const afternoonActs = (plan.afternoon || []).map(getActivity).filter(Boolean);
              const eveningActs = (plan.evening || []).map(getActivity).filter(Boolean);
              const dinner = plan.dinner ? getDinner(plan.dinner) : null;
              const spa = plan.spa ? getSpa(plan.spa.treatment) : null;
              const hasContent = morningActs.length || afternoonActs.length || eveningActs.length || dinner || spa || day.isArrival || day.isDeparture;

              return (
                <div key={di} className="card" style={{ marginBottom: 16, overflow: "hidden" }}>
                  <div className="day-header">
                    <div>
                      <div className="jost" style={{ fontSize: 9, letterSpacing: 3, color: "#9fd4c8", marginBottom: 2, textTransform: "uppercase" }}>
                        {day.isArrival ? "Arrival Day" : day.isDeparture ? "Departure Day" : `Day ${di + 1}`}
                      </div>
                      <div className="cg" style={{ fontSize: 20, fontWeight: 300 }}>{day.date}</div>
                    </div>
                  </div>

                  {day.isArrival && (
                    <div className="event-row">
                      <div className="jost" style={{ fontSize: 11, color: "#4a7c6f" }}>On arrival</div>
                      <div>
                        <div className="cg" style={{ fontSize: 16, marginBottom: 3 }}>Arrival</div>
                        <div className="jost" style={{ fontSize: 12, color: "#666", fontWeight: 300, lineHeight: 1.6 }}>Arrive in Malé and continue to Noku Maldives by shared seaplane, welcomed with fresh coconuts.</div>
                      </div>
                    </div>
                  )}

                  {[...morningActs, ...afternoonActs].map((a, i) => (
                    <div key={i} className="event-row">
                      <div className="jost" style={{ fontSize: 11, color: "#4a7c6f" }}>{a.time}</div>
                      <div>
                        <div className="cg" style={{ fontSize: 16, marginBottom: 3 }}>{a.label}</div>
                        <div className="jost" style={{ fontSize: 12, color: "#666", fontWeight: 300 }}>{a.location}</div>
                      </div>
                    </div>
                  ))}

                  {spa && (
                    <div className="event-row">
                      <div className="jost" style={{ fontSize: 11, color: "#4a7c6f" }}>{plan.spa.time}</div>
                      <div>
                        <div className="cg" style={{ fontSize: 16, marginBottom: 3 }}>{spa.label} at Noku Spa</div>
                        <div className="jost" style={{ fontSize: 12, color: "#666", fontWeight: 300 }}>{spa.duration} · Noku Spa</div>
                      </div>
                    </div>
                  )}

                  {eveningActs.map((a, i) => (
                    <div key={i} className="event-row">
                      <div className="jost" style={{ fontSize: 11, color: "#4a7c6f" }}>{a.time}</div>
                      <div>
                        <div className="cg" style={{ fontSize: 16, marginBottom: 3 }}>{a.label}</div>
                        <div className="jost" style={{ fontSize: 12, color: "#666", fontWeight: 300 }}>{a.location}</div>
                      </div>
                    </div>
                  ))}

                  {dinner && (
                    <div className="event-row">
                      <div className="jost" style={{ fontSize: 11, color: "#4a7c6f" }}>19:30</div>
                      <div>
                        <div className="cg" style={{ fontSize: 16, marginBottom: 3 }}>{dinner.label}</div>
                        <div className="jost" style={{ fontSize: 12, color: "#666", fontWeight: 300, lineHeight: 1.6 }}>{dinner.desc}</div>
                      </div>
                    </div>
                  )}

                  {!hasContent && (
                    <div style={{ padding: "16px 24px" }}>
                      <div className="jost" style={{ fontSize: 12, color: "#bbb", fontStyle: "italic" }}>No activities selected for this day.</div>
                    </div>
                  )}

                  {day.isDeparture && (
                    <div className="event-row">
                      <div className="jost" style={{ fontSize: 11, color: "#4a7c6f" }}>—</div>
                      <div>
                        <div className="cg" style={{ fontSize: 16, marginBottom: 3 }}>Departure</div>
                        <div className="jost" style={{ fontSize: 12, color: "#666", fontWeight: 300, lineHeight: 1.6 }}>With hearts full and spirits light, we bid you farewell from Noku Maldives — until your next island escape.</div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            <div style={{ textAlign: "center", padding: "24px 0 8px" }}>
              <div className="cg" style={{ fontSize: 14, color: "#aaa", fontStyle: "italic" }}>Noku Maldives, Vignette Collection · Noonu Atoll</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}