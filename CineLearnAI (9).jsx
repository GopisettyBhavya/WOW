import React, { useState, useRef, useEffect } from "react";
import {
  Film, Search, Sparkles, ArrowRight, ArrowLeft, Stethoscope, Cpu, Code2,
  Brain, Database, Shield, Cog, Building2, Scale, HeartPulse, Send,
  BookOpen, Lightbulb, CheckCircle2, MessageCircle, X,
  Star, Clock, Loader2, GraduationCap, Flame, Trophy, CalendarPlus,
  HelpCircle, XCircle, RotateCcw, PartyPopper, TrendingUp, CalendarDays,
  Award, ImagePlus, Trash2
} from "lucide-react";

/* ---------------------------------------------------------------- */
/* DESIGN TOKENS                                                     */
/* ---------------------------------------------------------------- */
const C = {
  blue: "#2563EB",
  blueDark: "#1D4ED8",
  green: "#10B981",
  yellow: "#FACC15",
  red: "#EF4444",
  white: "#FFFFFF",
  lightGray: "#F8FAFC",
  slate: "#1E293B",
  softGray: "#64748B",
};

const FONTS = (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Inter:wght@400;500;600&family=Noto+Sans+Telugu:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap');
    .font-display { font-family: 'Sora', 'Noto Sans Telugu', 'Noto Sans Devanagari', system-ui, sans-serif; }
    .font-body { font-family: 'Inter', 'Noto Sans Telugu', 'Noto Sans Devanagari', system-ui, sans-serif; }
    .glass {
      background: rgba(255,255,255,0.72);
      backdrop-filter: blur(14px);
      border: 1px solid rgba(255,255,255,0.6);
    }
    .reel-track::before {
      content: '';
      position: absolute;
      left: 0; right: 0; top: 50%;
      height: 3px;
      background: linear-gradient(90deg, ${C.blue}, ${C.green}, ${C.yellow}, ${C.red});
      opacity: 0.25;
      transform: translateY(-50%);
      z-index: 0;
    }
    @keyframes floaty { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
    .floaty { animation: floaty 4.5s ease-in-out infinite; }
    @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
    .skeleton {
      background: linear-gradient(90deg, #eef2f7 25%, #f8fafc 37%, #eef2f7 63%);
      background-size: 400% 100%;
      animation: shimmer 1.4s ease infinite;
    }
    ::-webkit-scrollbar { width: 8px; }
    ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 8px; }
  `}</style>
);

/* ---------------------------------------------------------------- */
/* DATA                                                               */
/* ---------------------------------------------------------------- */
const STREAMS = [
  { id: "medical", name: "Medical & Healthcare", icon: Stethoscope, tint: C.red,
    concepts: ["Clinical Decision-Making", "Patient Care & Empathy", "Medical Ethics", "Diagnosis Under Uncertainty", "Public Health Response"] },
  { id: "cs", name: "Computer Science", icon: Code2, tint: C.blue,
    concepts: ["Algorithms & Logic", "Systems Thinking", "Cryptography", "Software Ethics", "Human-Computer Interaction"] },
  { id: "ai", name: "Artificial Intelligence", icon: Cpu, tint: C.blue,
    concepts: ["Machine Learning Basics", "AI Ethics & Bias", "Neural Networks", "Turing Test & Cognition", "Automation Impact"] },
  { id: "datascience", name: "Data Science", icon: Database, tint: C.green,
    concepts: ["Statistical Reasoning", "Data-Driven Decisions", "Predictive Modeling", "Bias in Data", "A/B Testing Logic"] },
  { id: "cyber", name: "Cybersecurity", icon: Shield, tint: C.slate,
    concepts: ["Threat Modeling", "Social Engineering", "Cryptography", "Digital Forensics", "Ethical Hacking"] },
  { id: "engineering", name: "Engineering", icon: Cog, tint: C.softGray,
    concepts: ["Systems Engineering", "Risk & Failure Analysis", "Innovation Process", "Robotics & Automation", "Sustainable Design"] },
  { id: "business", name: "Business Administration (MBA)", icon: Building2, tint: C.yellow,
    concepts: ["Leadership", "Entrepreneurship", "SWOT Analysis", "Negotiation", "Corporate Strategy"] },
  { id: "law", name: "Law", icon: Scale, tint: C.slate,
    concepts: ["Constitutional Law", "Criminal Justice", "Legal Ethics", "Civil Rights", "Courtroom Procedure"] },
  { id: "psychology", name: "Psychology", icon: Brain, tint: C.green,
    concepts: ["Motivation Theory", "Personality & Identity", "Emotional Intelligence", "Behavioral Conditioning", "Trauma & Resilience"] },
  { id: "general", name: "General Learning", icon: GraduationCap, tint: C.blue,
    concepts: ["Leadership", "Resilience", "Teamwork", "Decision-Making Under Pressure", "Communication"] },
];

const MOVIES = [
  { id: 1, title: "The Social Network", year: 2010, genre: "Drama", language: "English", rating: 7.7, runtime: "120 min",
    director: "David Fincher", cast: "Jesse Eisenberg, Andrew Garfield",
    plot: "A Harvard student's rivalry-fuelled rise while building a social network reshapes friendship, ambition, and ownership.",
    tags: ["business", "cs", "general"] },
  { id: 2, title: "The Imitation Game", year: 2014, genre: "Biography", language: "English", rating: 8.0, runtime: "114 min",
    director: "Morten Tyldum", cast: "Benedict Cumberbatch, Keira Knightley",
    plot: "A brilliant, socially isolated codebreaker races to crack an unbreakable cipher during wartime, laying groundwork for modern computing.",
    tags: ["cs", "ai", "cyber", "general"] },
  { id: 3, title: "Moneyball", year: 2011, genre: "Sports Drama", language: "English", rating: 7.6, runtime: "133 min",
    director: "Bennett Miller", cast: "Brad Pitt, Jonah Hill",
    plot: "A cash-strapped baseball manager rebuilds his roster using statistics instead of scouting instinct, upending an entire industry's playbook.",
    tags: ["datascience", "business", "general"] },
  { id: 4, title: "12 Angry Men", year: 1957, genre: "Courtroom Drama", language: "English", rating: 9.0, runtime: "96 min",
    director: "Sidney Lumet", cast: "Henry Fonda, Lee J. Cobb",
    plot: "Twelve jurors argue a murder verdict in a single room, exposing bias, doubt, and the weight of reasonable proof.",
    tags: ["law", "psychology", "general"] },
  { id: 5, title: "Patch Adams", year: 1998, genre: "Drama", language: "English", rating: 7.6, runtime: "115 min",
    director: "Tom Shadyac", cast: "Robin Williams, Daniel London",
    plot: "A medical student insists that laughter and human connection belong beside clinical treatment, clashing with hospital tradition.",
    tags: ["medical", "psychology", "general"] },
  { id: 6, title: "Hidden Figures", year: 2016, genre: "Biography", language: "English", rating: 7.8, runtime: "127 min",
    director: "Theodore Melfi", cast: "Taraji P. Henson, Octavia Spencer",
    plot: "Three Black women mathematicians perform the critical calculations behind a historic space launch while confronting institutional barriers.",
    tags: ["engineering", "datascience", "general"] },
  { id: 7, title: "Erin Brockovich", year: 2000, genre: "Legal Drama", language: "English", rating: 7.4, runtime: "131 min",
    director: "Steven Soderbergh", cast: "Julia Roberts, Albert Finney",
    plot: "An unemployed single mother uncovers a corporate water-contamination cover-up and builds a case that changes hundreds of lives.",
    tags: ["law", "engineering", "general"] },
  { id: 8, title: "The Pursuit of Happyness", year: 2006, genre: "Drama", language: "English", rating: 8.0, runtime: "117 min",
    director: "Gabriele Muccino", cast: "Will Smith, Jaden Smith",
    plot: "A struggling salesman navigates homelessness while completing an unpaid internship, betting everything on a single career opportunity.",
    tags: ["business", "psychology", "general"] },
  { id: 9, title: "Mahanati", year: 2018, genre: "Biography", language: "Telugu", rating: 8.0, runtime: "174 min",
    director: "Nag Ashwin", cast: "Keerthy Suresh, Dulquer Salmaan",
    plot: "A journalist's investigation into a forgotten screen legend's life uncovers the personal cost behind decades of stardom.",
    tags: ["psychology", "general"] },
  { id: 10, title: "3 Idiots", year: 2009, genre: "Comedy Drama", language: "Hindi", rating: 8.4, runtime: "170 min",
    director: "Rajkumar Hirani", cast: "Aamir Khan, R. Madhavan",
    plot: "Three engineering students push back against a rigid, pressure-driven education system in favor of curiosity and genuine understanding.",
    tags: ["engineering", "psychology", "general"] },
  { id: 11, title: "Mission Mangal", year: 2019, genre: "Drama", language: "Hindi", rating: 6.7, runtime: "130 min",
    director: "Jagan Shakti", cast: "Akshay Kumar, Vidya Balan",
    plot: "A team of scientists engineers a low-cost Mars orbiter mission against tight budgets, skepticism, and institutional doubt.",
    tags: ["engineering", "datascience", "general"] },
  { id: 12, title: "Pink", year: 2016, genre: "Legal Drama", language: "Hindi", rating: 8.1, runtime: "136 min",
    director: "Aniruddha Roy Chowdhury", cast: "Amitabh Bachchan, Taapsee Pannu",
    plot: "A retired lawyer defends three women against character assassination in a courtroom battle centered on consent and bias.",
    tags: ["law", "psychology", "general"] },
  { id: 13, title: "Taare Zameen Par", year: 2007, genre: "Drama", language: "Hindi", rating: 8.4, runtime: "165 min",
    director: "Aamir Khan", cast: "Darsheel Safary, Aamir Khan",
    plot: "A young dyslexic boy's struggles in a conventional classroom reveal how rigid schooling fails different kinds of minds.",
    tags: ["psychology", "general"] },
  { id: 14, title: "Guru", year: 2007, genre: "Business Drama", language: "Hindi", rating: 7.6, runtime: "154 min",
    director: "Mani Ratnam", cast: "Abhishek Bachchan, Aishwarya Rai Bachchan",
    plot: "A village trader's audacious rise builds a sprawling business empire while testing the ethics and costs of raw ambition.",
    tags: ["business", "general"] },
  { id: 15, title: "Shakuntala Devi", year: 2020, genre: "Biography", language: "Hindi", rating: 7.5, runtime: "127 min",
    director: "Anu Menon", cast: "Vidya Balan, Sanya Malhotra",
    plot: "A human-computer prodigy's extraordinary gift for mental math collides with the demands of motherhood and personal ambition.",
    tags: ["datascience", "psychology", "general"] },
  { id: 16, title: "Airlift", year: 2016, genre: "Drama", language: "Hindi", rating: 8.0, runtime: "130 min",
    director: "Raja Krishna Menon", cast: "Akshay Kumar, Nimrat Kaur",
    plot: "A businessman organizes the evacuation of thousands of stranded countrymen during a sudden war, leading decisively under crisis.",
    tags: ["business", "general"] },
  { id: 17, title: "Guzaarish", year: 2010, genre: "Drama", language: "Hindi", rating: 7.3, runtime: "141 min",
    director: "Sanjay Leela Bhansali", cast: "Hrithik Roshan, Aishwarya Rai Bachchan",
    plot: "A paralyzed former magician petitions for the right to die, forcing those around him to confront medical ethics and dignity.",
    tags: ["medical", "psychology", "general"] },
];

/* ---------------------------------------------------------------- */
/* CLAUDE API HELPERS                                                 */
/* ---------------------------------------------------------------- */
async function askClaude(prompt, maxTokens = 1500) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: maxTokens,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  let data;
  try {
    data = await response.json();
  } catch (e) {
    throw new Error("The AI service returned an invalid response.");
  }

  if (!response.ok || data?.error) {
    throw new Error(data?.error?.message || `AI request failed (status ${response.status}).`);
  }

  const text = (data.content || [])
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("\n");

  if (!text.trim()) {
    throw new Error("The AI returned an empty response.");
  }

  if (data.stop_reason === "max_tokens") {
    // The response was cut off mid-generation — flag this distinctly so callers can retry
    // with a bigger budget instead of just failing on a JSON parse error.
    const truncatedError = new Error("The AI response was cut off before it finished.");
    truncatedError.truncated = true;
    truncatedError.partialText = text;
    throw truncatedError;
  }

  return text;
}

/** Attempts to close out a truncated/malformed JSON string by balancing
 *  any open strings, brackets, and braces, then trimming trailing commas. */
function repairJSON(str) {
  let s = str;
  const stack = [];
  let inString = false;
  let escape = false;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inString) {
      if (escape) escape = false;
      else if (ch === "\\") escape = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') { inString = true; continue; }
    if (ch === "{" || ch === "[") stack.push(ch);
    else if (ch === "}" || ch === "]") stack.pop();
  }
  if (inString) s += '"';
  s = s.replace(/,\s*$/, "");
  for (let i = stack.length - 1; i >= 0; i--) {
    s += stack[i] === "{" ? "}" : "]";
  }
  return s;
}

function extractJSON(text) {
  const cleaned = text.replace(/```json/gi, "").replace(/```/g, "").trim();
  const start = cleaned.indexOf("{");
  if (start === -1) {
    throw new Error("No JSON object found in AI response");
  }
  const candidate = cleaned.slice(start);

  try {
    return JSON.parse(candidate);
  } catch (e) {
    // Try trimming to the last closing brace, in case there's trailing prose.
    const end = candidate.lastIndexOf("}");
    if (end !== -1) {
      try {
        return JSON.parse(candidate.slice(0, end + 1));
      } catch (e2) { /* fall through to repair */ }
    }
    // Last resort: the JSON is likely truncated mid-value — try to repair it.
    try {
      return JSON.parse(repairJSON(candidate));
    } catch (e3) {
      throw new Error("The AI response was not valid JSON, even after attempting repair.");
    }
  }
}

/* ---------------------------------------------------------------- */
/* PROGRESS: STORAGE, STREAK & CALENDAR HELPERS                      */
/* ---------------------------------------------------------------- */

/** YYYY-MM-DD in the learner's local timezone (not UTC — a streak day
 *  should match the day the learner actually experiences). */
function todayStr(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function addDays(dateStr, delta) {
  const d = new Date(`${dateStr}T00:00:00`);
  d.setDate(d.getDate() + delta);
  return todayStr(d);
}

const EMPTY_STREAK = { current: 0, longest: 0, lastActiveDate: null, history: [] };

/** Folds "did something today" into the streak record. Idempotent per day —
 *  calling this multiple times in one day (e.g. finishing a report AND a
 *  quiz) never inflates the streak past +1. */
function applyActivity(streak) {
  const today = todayStr();
  if (streak.lastActiveDate === today) return streak; // already counted today
  const yesterday = addDays(today, -1);
  const current = streak.lastActiveDate === yesterday ? streak.current + 1 : 1;
  const history = streak.history.includes(today) ? streak.history : [...streak.history, today];
  return {
    current,
    longest: Math.max(streak.longest || 0, current),
    lastActiveDate: today,
    history: history.slice(-90), // keep it small
  };
}

/** Safe wrappers around window.storage — the API throws on missing keys
 *  instead of resolving null, and may simply be absent outside Claude.ai. */
async function loadProgress() {
  const fallback = { points: 0, streak: EMPTY_STREAK, quizProgress: {} };
  if (!window.storage) return fallback;
  try {
    const result = await window.storage.get("progress:v1", false);
    if (!result) return fallback;
    const parsed = JSON.parse(result.value);
    return {
      points: parsed.points || 0,
      streak: { ...EMPTY_STREAK, ...(parsed.streak || {}) },
      quizProgress: parsed.quizProgress || {},
    };
  } catch (e) {
    return fallback; // key doesn't exist yet, or storage unavailable
  }
}

async function saveProgress(progress) {
  if (!window.storage) return;
  try {
    await window.storage.set("progress:v1", JSON.stringify(progress), false);
  } catch (e) {
    // Non-fatal — the session still works, it just won't persist.
  }
}

/** Builds a Google Calendar "quick add" link. No sign-in/API key needed:
 *  it opens Google Calendar's own event-creation screen, pre-filled. */
function buildGoogleCalendarUrl({ title, details, start, durationMinutes = 30, recurDaily = false }) {
  const toGCal = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const startDate = new Date(start);
  const endDate = new Date(startDate.getTime() + durationMinutes * 60000);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${toGCal(startDate)}/${toGCal(endDate)}`,
    details: details || "",
  });
  let url = `https://calendar.google.com/calendar/render?${params.toString()}`;
  if (recurDaily) url += `&recur=RRULE:FREQ=DAILY`;
  return url;
}

function quizKey(movie, concept) {
  return `${movie.title}::${concept}`;
}

/* ---------------------------------------------------------------- */
/* SMALL UI PIECES                                                    */
/* ---------------------------------------------------------------- */
function Pill({ children, color = C.blue }) {
  return (
    <span
      className="text-xs font-body font-semibold px-3 py-1 rounded-full"
      style={{ background: `${color}18`, color }}
    >
      {children}
    </span>
  );
}

function ProgressReel({ step }) {
  const steps = ["Stream", "Movie", "Concept", "Report"];
  return (
    <div className="relative flex justify-between items-center reel-track px-2 mb-10">
      {steps.map((s, i) => (
        <div key={s} className="relative z-10 flex flex-col items-center gap-2" style={{ width: "25%" }}>
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center font-display text-sm font-bold border-2"
            style={{
              background: i <= step ? C.blue : C.white,
              color: i <= step ? C.white : C.softGray,
              borderColor: i <= step ? C.blue : "#E2E8F0",
            }}
          >
            {i < step ? <CheckCircle2 size={18} /> : i + 1}
          </div>
          <span className="text-xs font-body font-medium" style={{ color: i <= step ? C.slate : C.softGray }}>
            {s}
          </span>
        </div>
      ))}
    </div>
  );
}

function NavBar({ onHome, points = 0, streak, onProgress }) {
  return (
    <div className="glass sticky top-0 z-40 border-b" style={{ borderColor: "#E2E8F0" }}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-3 flex-wrap">
        <button onClick={onHome} className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.green})` }}>
            <Film size={18} color="white" />
          </div>
          <span className="font-display font-bold text-lg hidden sm:inline" style={{ color: C.slate }}>CineLearn <span style={{ color: C.blue }}>AI</span></span>
        </button>
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={onProgress}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-display font-semibold"
            style={{ background: `${C.red}12`, color: C.red }}
            title="Current learning streak"
          >
            <Flame size={14} fill={streak?.current > 0 ? C.red : "none"} /> {streak?.current || 0}
          </button>
          <button
            onClick={onProgress}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-display font-semibold"
            style={{ background: `${C.yellow}18`, color: "#92700A" }}
            title="Total points earned"
          >
            <Trophy size={14} /> {points}
          </button>
          <Pill color={C.green}>Beta</Pill>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* LANDING PAGE                                                      */
/* ---------------------------------------------------------------- */
function Landing({ onStart }) {
  const [howOpen, setHowOpen] = useState(false);

  const features = [
    { icon: Film, title: "Real Movies, Real Concepts", desc: "Pick a film you already love and see it re-taught as a lesson.", color: C.blue },
    { icon: Sparkles, title: "AI Analysis Engine", desc: "Live AI reads the story and maps it to your exact subject.", color: C.green },
    { icon: BookOpen, title: "Concept Woven Into The Story", desc: "No dry definitions — the lesson unfolds through the movie's own moments.", color: C.yellow },
    { icon: MessageCircle, title: "AI Tutor, In Context", desc: "Ask follow-ups — it remembers the movie and concept you're on.", color: C.red },
  ];

  const howSteps = [
    { icon: GraduationCap, title: "Choose your stream", desc: "Medical, Engineering, Business, Law, Psychology, and more — this shapes every concept and movie you'll see next.", color: C.blue },
    { icon: Film, title: "Pick or type any movie", desc: "Choose a quick suggestion, or type any Telugu, Hindi, or English title — the AI looks it up and fills in the details.", color: C.green },
    { icon: Lightbulb, title: "Choose a concept", desc: "Pick from concepts suited to your stream, or type your own — e.g. \"Medical Ethics\" or \"Leadership\".", color: C.yellow },
    { icon: Sparkles, title: "Get your explanation", desc: "In seconds, get a short, plain-language walkthrough that explains the concept through the movie's own story.", color: C.red },
  ];

  return (
    <div className="font-body" style={{ background: C.lightGray, minHeight: "100vh" }}>
      {/* HERO */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: `linear-gradient(160deg, ${C.blue}0d, ${C.green}0d)` }} />
        <div className="max-w-6xl mx-auto px-6 pt-20 pb-24 relative">
          <div className="flex flex-col items-center text-center gap-6">
            <div className="flex items-center gap-2 flex-wrap justify-center">
              <Pill color={C.blue}>AI-Powered Learning Platform</Pill>
            </div>
            <h1 className="font-display font-extrabold leading-tight" style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)", color: C.slate }}>
              Learn hard concepts<br />
              through movies <span style={{ color: C.blue }}>you already love.</span>
            </h1>
            <p className="max-w-xl text-lg" style={{ color: C.softGray }}>
              Pick your subject, pick a film, and CineLearn AI turns the story into a structured lesson — scene analysis, character breakdowns, quizzes, and an AI tutor included.
            </p>
            <div className="flex gap-3 flex-wrap justify-center pt-2">
              <button
                onClick={onStart}
                className="px-6 py-3 rounded-xl font-display font-semibold text-white flex items-center gap-2 shadow-lg"
                style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.blueDark})` }}
              >
                Start Learning <ArrowRight size={18} />
              </button>
              <button
                onClick={() => setHowOpen(true)}
                className="px-6 py-3 rounded-xl font-display font-semibold border-2"
                style={{ borderColor: "#E2E8F0", color: C.slate }}
              >
                See how it works
              </button>
            </div>
          </div>

          {/* floating poster strip */}
          <div className="flex gap-4 justify-center mt-16 flex-wrap">
            {MOVIES.slice(0, 5).map((m, i) => (
              <div
                key={m.id}
                className="floaty rounded-2xl shadow-xl flex items-end p-3"
                style={{
                  width: 110, height: 160,
                  animationDelay: `${i * 0.3}s`,
                  background: `linear-gradient(160deg, ${[C.blue, C.green, C.yellow, C.red, C.blue][i]}, ${C.slate})`,
                }}
              >
                <span className="text-white text-xs font-display font-semibold leading-tight">{m.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="font-display font-bold text-2xl text-center mb-10" style={{ color: C.slate }}>Not a movie site. Not a chatbot. A classroom.</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {features.map((f) => (
            <div key={f.title} className="glass rounded-2xl p-6 shadow-sm">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: `${f.color}18` }}>
                <f.icon size={20} color={f.color} />
              </div>
              <h3 className="font-display font-semibold mb-1" style={{ color: C.slate }}>{f.title}</h3>
              <p className="text-sm" style={{ color: C.softGray }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* STREAMS PREVIEW */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="font-display font-bold text-2xl mb-8" style={{ color: C.slate }}>Personalized to your stream</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {STREAMS.slice(0, 5).map((s) => (
            <div key={s.id} className="rounded-2xl p-5 bg-white shadow-sm flex flex-col items-center gap-3 text-center">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: `${s.tint}18` }}>
                <s.icon size={18} color={s.tint} />
              </div>
              <span className="text-sm font-body font-medium" style={{ color: C.slate }}>{s.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-4xl mx-auto px-6 pb-24">
        <div
          className="rounded-3xl p-10 text-center shadow-xl"
          style={{ background: `linear-gradient(120deg, ${C.blue}, ${C.green})` }}
        >
          <h2 className="font-display font-bold text-2xl text-white mb-3">Your next lesson is already streaming.</h2>
          <p className="text-white/90 mb-6">Choose a stream, choose a movie, and let the AI build your report.</p>
          <button onClick={onStart} className="px-6 py-3 rounded-xl font-display font-semibold" style={{ background: C.white, color: C.blue }}>
            Get Started — It's Free
          </button>
        </div>
      </div>

      <div className="border-t py-8 text-center text-sm" style={{ borderColor: "#E2E8F0", color: C.softGray }}>
        CineLearn AI · Learn Through Movies
      </div>

      {/* HOW IT WORKS MODAL */}
      {howOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
          style={{ background: "rgba(15,23,42,0.55)" }}
          onClick={() => setHowOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full flex flex-col relative shadow-2xl overflow-hidden my-auto"
            style={{ maxHeight: "min(80vh, 640px)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setHowOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full flex items-center justify-center z-10"
              style={{ background: C.lightGray }}
            >
              <X size={16} color={C.slate} />
            </button>

            {/* Fixed header — never scrolls, so it can't get pushed out of view */}
            <div className="px-6 sm:px-8 pt-6 sm:pt-8 pr-14 sm:pr-16 shrink-0">
              <Pill color={C.blue}>How it works</Pill>
              <h2 className="font-display font-bold text-xl sm:text-2xl mt-3 mb-1 break-words" style={{ color: C.slate }}>
                From a movie you love to a lesson you'll remember.
              </h2>
            </div>

            {/* Scrollable body — the only part that scrolls, so long content
                stays clipped inside the card instead of spilling past it */}
            <div className="px-6 sm:px-8 py-4 sm:py-5 overflow-y-auto flex-1 min-h-0">
              <div className="space-y-4 sm:space-y-5">
                {howSteps.map((s, i) => (
                  <div key={s.title} className="flex gap-3 sm:gap-4">
                    <div className="flex flex-col items-center shrink-0">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center" style={{ background: `${s.color}18` }}>
                        <s.icon size={17} color={s.color} />
                      </div>
                      {i < howSteps.length - 1 && <div className="flex-1 w-px mt-1" style={{ background: "#E2E8F0" }} />}
                    </div>
                    <div className="pb-2 min-w-0 flex-1">
                      <div className="font-display font-semibold text-sm mb-1 break-words" style={{ color: C.slate }}>
                        {i + 1}. {s.title}
                      </div>
                      <div className="text-sm break-words" style={{ color: C.softGray }}>{s.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Fixed footer — always visible, even if the step list scrolls */}
            <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2 shrink-0">
              <button
                onClick={() => { setHowOpen(false); onStart(); }}
                className="w-full px-6 py-3 rounded-xl font-display font-semibold text-white flex items-center justify-center gap-2"
                style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.blueDark})` }}
              >
                Try it now <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* STREAM SELECTION                                                   */
/* ---------------------------------------------------------------- */
function StreamSelect({ onPick, onBack }) {
  return (
    <div className="max-w-5xl mx-auto px-6 py-10 font-body">
      <button onClick={onBack} className="flex items-center gap-1 text-sm mb-6" style={{ color: C.softGray }}>
        <ArrowLeft size={15} /> Back
      </button>
      <ProgressReel step={0} />
      <h1 className="font-display font-bold text-3xl mb-2" style={{ color: C.slate }}>What are you studying?</h1>
      <p className="mb-8" style={{ color: C.softGray }}>Your stream personalizes concepts, movies, and quizzes.</p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {STREAMS.map((s) => (
          <button
            key={s.id}
            onClick={() => onPick(s)}
            className="text-left rounded-2xl p-5 bg-white shadow-sm border-2 border-transparent hover:shadow-md transition-all flex items-start gap-3"
            style={{ borderColor: "transparent" }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = s.tint)}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "transparent")}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${s.tint}18` }}>
              <s.icon size={18} color={s.tint} />
            </div>
            <div>
              <div className="font-display font-semibold text-sm" style={{ color: C.slate }}>{s.name}</div>
              <div className="text-xs mt-1" style={{ color: C.softGray }}>{s.concepts.slice(0, 2).join(" · ")}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* MOVIE SELECTION                                                    */
/* ---------------------------------------------------------------- */
function MovieSelect({ stream, onPick, onBack }) {
  const [query, setQuery] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState(null);

  const relevant = MOVIES.filter((m) => m.tags.includes(stream.id));
  const streamPool = relevant.length ? relevant : MOVIES;
  const pool = streamPool;
  const filtered = query.trim()
    ? pool.filter((m) => m.title.toLowerCase().includes(query.toLowerCase()))
    : pool;

  async function lookupMovie() {
    const title = query.trim();
    if (!title) return;
    setLookupLoading(true);
    setLookupError(null);
    try {
      const languageHint = "This platform covers Telugu (Tollywood), Hindi (Bollywood), and English-language cinema, so the title may be given in English, in Telugu or Devanagari script, or as a common English transliteration of a Telugu or Hindi title.";
      const prompt = `A student wants to study the movie "${title}". ${languageHint} Using your general knowledge, identify the correct movie and return ONLY valid JSON, no markdown fences, no preamble, matching exactly this shape:
{
  "title": "correct/official title, in its original script if Telugu or Hindi (you may add an English transliteration in parentheses)",
  "year": 0000,
  "genre": "primary genre",
  "language": "primary language, e.g. Telugu, Hindi, or English",
  "rating": 0.0,
  "runtime": "e.g. 120 min",
  "director": "director name",
  "cast": "3-4 lead actor names as they play named characters, comma separated",
  "plot": "one original 1-2 sentence plot summary in your own words, no copyrighted text"
}
If you are not confident which movie this refers to, use your best judgment for the most likely well-known match (checking Telugu and Hindi cinema first if the spelling suggests it, then English). Do not include anything besides the JSON object.`;
      const text = await askClaude(prompt);
      const parsed = extractJSON(text);
      onPick({ id: `custom-${Date.now()}`, tags: [], ...parsed });
    } catch (e) {
      setLookupError("Couldn't identify that movie. Check the spelling and try again.");
    } finally {
      setLookupLoading(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 font-body">
      <button onClick={onBack} className="flex items-center gap-1 text-sm mb-6" style={{ color: C.softGray }}>
        <ArrowLeft size={15} /> Back
      </button>
      <ProgressReel step={1} />
      <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
        <h1 className="font-display font-bold text-3xl" style={{ color: C.slate }}>Pick a movie</h1>
      </div>
      <p className="mb-6" style={{ color: C.softGray }}>Type <b>any movie</b> — the AI will look it up — or pick a quick suggestion curated for <b style={{ color: stream.tint }}>{stream.name}</b>.</p>

      <div className="relative mb-2">
        <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: C.softGray }} />
        <input
          value={query}
          onChange={(e) => { setQuery(e.target.value); setLookupError(null); }}
          onKeyDown={(e) => e.key === "Enter" && lookupMovie()}
          placeholder="Type any movie title..."
          className="w-full pl-11 pr-32 py-3 rounded-xl bg-white border shadow-sm outline-none"
          style={{ borderColor: "#E2E8F0" }}
        />
        <button
          onClick={lookupMovie}
          disabled={!query.trim() || lookupLoading}
          className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 rounded-lg font-display font-semibold text-white text-sm flex items-center gap-1.5 disabled:opacity-40"
          style={{ background: C.blue }}
        >
          {lookupLoading ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
          {lookupLoading ? "Finding..." : "Use this movie"}
        </button>
      </div>
      {lookupError && <p className="text-sm mb-4" style={{ color: C.red }}>{lookupError}</p>}
      <p className="text-xs mb-8" style={{ color: C.softGray }}>Press Enter or "Use this movie" to fetch details for a title not in the suggestions below.</p>

      <div className="text-xs font-display font-semibold uppercase tracking-wide mb-3" style={{ color: C.softGray }}>Quick suggestions</div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((m) => (
          <button key={m.id} onClick={() => onPick(m)} className="text-left rounded-2xl bg-white shadow-sm p-4 flex gap-4 hover:shadow-md transition-all">
            <div
              className="rounded-xl shrink-0 flex items-center justify-center"
              style={{ width: 70, height: 100, background: `linear-gradient(160deg, ${C.blue}, ${C.slate})` }}
            >
              <Film size={22} color="white" opacity={0.8} />
            </div>
            <div className="flex-1">
              <div className="font-display font-semibold" style={{ color: C.slate }}>{m.title}</div>
              <div className="flex items-center gap-3 text-xs mt-1" style={{ color: C.softGray }}>
                <span>{m.year}</span>
                <span className="flex items-center gap-1"><Star size={12} color={C.yellow} fill={C.yellow} /> {m.rating}</span>
                <span className="flex items-center gap-1"><Clock size={12} /> {m.runtime}</span>
              </div>
              <p className="text-xs mt-2 line-clamp-2" style={{ color: C.softGray }}>{m.plot}</p>
              <div className="flex gap-2 mt-2">
                <Pill color={C.green}>{m.genre}</Pill>
                <Pill color={C.blue}>{m.language}</Pill>
              </div>
            </div>
          </button>
        ))}
        {filtered.length === 0 && <p style={{ color: C.softGray }}>No suggestions match "{query}" — hit "Use this movie" to look it up with AI.</p>}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* CONCEPT SELECTION                                                  */
/* ---------------------------------------------------------------- */
function ConceptSelect({ stream, movie, onPick, onBack }) {
  const [custom, setCustom] = useState("");
  return (
    <div className="max-w-4xl mx-auto px-6 py-10 font-body">
      <button onClick={onBack} className="flex items-center gap-1 text-sm mb-6" style={{ color: C.softGray }}>
        <ArrowLeft size={15} /> Back
      </button>
      <ProgressReel step={2} />
      <h1 className="font-display font-bold text-3xl mb-2" style={{ color: C.slate }}>Choose a concept</h1>
      <p className="mb-8" style={{ color: C.softGray }}>
        For <b>{movie.title}</b> ({movie.year}) in <b style={{ color: stream.tint }}>{stream.name}</b>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
        {stream.concepts.map((c) => (
          <button
            key={c}
            onClick={() => onPick(c)}
            className="text-left rounded-xl bg-white shadow-sm p-4 flex items-center gap-3 hover:shadow-md transition-all"
          >
            <Lightbulb size={16} color={stream.tint} />
            <span className="font-body font-medium text-sm" style={{ color: C.slate }}>{c}</span>
          </button>
        ))}
      </div>

      <div className="glass rounded-2xl p-5">
        <div className="text-sm font-display font-semibold mb-2" style={{ color: C.slate }}>Or type your own concept</div>
        <div className="flex gap-2">
          <input
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            placeholder="e.g. Cognitive dissonance"
            className="flex-1 px-4 py-2.5 rounded-xl border outline-none bg-white"
            style={{ borderColor: "#E2E8F0" }}
          />
          <button
            disabled={!custom.trim()}
            onClick={() => onPick(custom.trim())}
            className="px-5 py-2.5 rounded-xl font-display font-semibold text-white disabled:opacity-40"
            style={{ background: C.blue }}
          >
            Use this
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* STORY EXPLANATION                                                  */
/* Plain, flowing explanation that weaves the concept directly into   */
/* the movie's story — no meme templates, just clear paragraphs.      */
/* An optional photo slot lets the user drop in their own image       */
/* locally; nothing is fetched, generated, or sourced by the app.     */
/* ---------------------------------------------------------------- */
function PhotoSlot({ imageKey, image, onUpload, onClear, tint }) {
  const inputRef = useRef(null);

  function handleFile(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onUpload(imageKey, reader.result);
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  return (
    <div className="relative shrink-0" style={{ width: 64, height: 64 }}>
      {image ? (
        <img
          src={image}
          alt=""
          className="w-full h-full rounded-xl object-cover"
          style={{ border: `1.4px solid ${tint}` }}
        />
      ) : (
        <div
          className="w-full h-full rounded-xl flex items-center justify-center"
          style={{ background: `${tint}12`, border: `1.4px dashed ${tint}55` }}
        >
          <Film size={20} color={tint} style={{ opacity: 0.6 }} />
        </div>
      )}

      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />

      {image ? (
        <button
          type="button"
          onClick={() => onClear(imageKey)}
          className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center shadow"
          style={{ background: C.white, border: `1px solid ${C.red}` }}
          title="Remove this photo"
        >
          <Trash2 size={10} color={C.red} />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current && inputRef.current.click()}
          className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center shadow"
          style={{ background: C.white, border: `1px solid ${tint}` }}
          title="Add your own photo for this part"
        >
          <ImagePlus size={11} color={tint} />
        </button>
      )}
    </div>
  );
}

function StoryBeat({ index, text, tint, image, onUpload, onClear }) {
  const imageKey = `beat-${index}`;
  return (
    <div className="flex items-start gap-4 py-4" style={{ borderTop: index === 0 ? "none" : "1px solid #EEF2F7" }}>
      <PhotoSlot imageKey={imageKey} image={image} onUpload={onUpload} onClear={onClear} tint={tint} />
      <p className="text-sm leading-relaxed pt-1" style={{ color: C.slate }}>{text}</p>
    </div>
  );
}

function StoryExplanation({ explanation, tint, movie, images, onImageUpload, onImageClear }) {
  const paragraphs = explanation || [];
  return (
    <div className="rounded-2xl bg-white shadow-sm p-6">
      <div className="flex items-center gap-3 mb-1">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: `${tint}18` }}>
          <BookOpen size={16} color={tint} />
        </div>
        <div>
          <h3 className="font-display font-semibold" style={{ color: C.slate }}>{movie.title}, explained simply</h3>
          <p className="text-xs" style={{ color: C.softGray }}>The concept, told through the story itself</p>
        </div>
      </div>
      <div className="mt-2">
        {paragraphs.map((p, i) => (
          <StoryBeat
            key={i}
            index={i}
            text={p}
            tint={tint}
            image={images[`beat-${i}`]}
            onUpload={onImageUpload}
            onClear={onImageClear}
          />
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* REPORT (AI-generated) + TUTOR CHAT                                 */
/* ---------------------------------------------------------------- */
function ReportView({ stream, movie, concept, onBack, onExploreTopic, onTakeQuiz, onReportComplete, bestQuizScore }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [report, setReport] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  // Holds any photos the user has personally uploaded for individual story
  // beats, keyed by "beat-<index>". In-memory only for this session —
  // never persisted, never sent anywhere.
  const [memeImages, setMemeImages] = useState({});

  function handleMemeImageUpload(key, dataUrl) {
    setMemeImages((prev) => ({ ...prev, [key]: dataUrl }));
  }

  function handleMemeImageClear(key) {
    setMemeImages((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    generateReport();
    // eslint-disable-next-line
  }, [concept]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, chatOpen]);

  const templateLanguage = "English";

  async function runReportGeneration() {
    const context = `Movie: "${movie.title}" (${movie.year}, ${movie.genre}, ${movie.language || "English"}, dir. ${movie.director}). This platform covers Telugu (Tollywood), Hindi (Bollywood), and English-language cinema.
Lead cast: ${movie.cast || "not specified"}
Known premise: ${movie.plot}
Academic stream: ${stream.name}
Concept to teach: "${concept}"`;

    const languageInstruction = `Write ALL text values in the JSON response in ${templateLanguage}, using natural, fluent ${templateLanguage} (not a literal translation). Keep the JSON field/key names exactly as specified in English, but every string value must be written in ${templateLanguage}.`;

    // Single call: the "lesson" is a short, plain-language explanation
    // that stays woven into the movie's own story, plus supporting sections.
    const explainPrompt = `You are a teacher who explains academic concepts by walking through a movie's own story, so the concept and the story feel like one thing rather than a lesson bolted onto a plot summary. Using this movie's publicly known premise (do not invent private plot details, and do not quote actual dialogue lines), write exactly 4 short paragraphs that together explain "${concept}" through this movie.

Each paragraph should:
- Focus on one real beat, choice, or turning point in the story
- Use that moment to naturally show what "${concept}" means, without ever stopping to give a dictionary-style definition
- Read like a person telling the story to a friend, not like a lecture
- Be 2-4 sentences long

Use simple, everyday words throughout, as if explaining to a smart friend who has never studied ${stream.name}. No academic jargon, no textbook definitions, no terms that would need their own explanation. If a technical term is unavoidable, immediately restate it in plain language in the same sentence. Do not use headers, labels, or bullet points inside the paragraphs — just plain prose.

${context}

Use the actual in-story character name if you know it (a descriptive role label like "the lead scientist" if you don't), never the actor's name.

${languageInstruction}

Return ONLY valid JSON, no markdown fences, no preamble, matching exactly this shape:
{
  "explanation": ["paragraph 1, plain language, tied to a specific story moment", "paragraph 2, plain language, tied to a different story moment", "paragraph 3, plain language, tied to a different story moment", "paragraph 4, plain language, wrapping up with the core idea"],
  "keyLearnings": ["short punchy bullet in plain language, each tied to a specific movie moment", "short punchy bullet in plain language, each tied to a specific movie moment", "short punchy bullet in plain language, each tied to a specific movie moment"],
  "reflectionQuestions": ["short debate-starter question in plain language", "short debate-starter question in plain language", "short debate-starter question in plain language"],
  "relatedTopics": ["a different ${stream.name} concept this same movie could also teach", "another related concept", "another related concept", "another related concept"]
}`;

    // Generous token budget: non-English scripts like Telugu need noticeably
    // more tokens per word than English, and a cut-off response is the main
    // cause of "unexpected format" JSON parse failures.
    const explainText = await askClaude(explainPrompt, 2000);
    return extractJSON(explainText);
  }

  async function generateReport() {
    setLoading(true);
    setError(null);
    try {
      let result;
      try {
        result = await runReportGeneration();
      } catch (firstErr) {
        // Transient formatting/truncation issues are common enough that a
        // single silent retry resolves most of them before bothering the user.
        result = await runReportGeneration();
      }

      setReport(result);
      setMemeImages({});
      setMessages([
        { role: "assistant", content: `I'm your tutor for "${movie.title}" and the concept "${concept}". Ask me to explain a scene, generate flashcards, or go deeper on anything in the report.` },
      ]);
      onReportComplete && onReportComplete();
    } catch (e) {
      let reason;
      if (e && e.truncated) {
        reason = "The AI's response was cut off before it finished.";
      } else if (e && e.message && e.message.includes("JSON")) {
        reason = "The AI's response came back in an unexpected format.";
      } else if (e && e.message) {
        reason = e.message;
      } else {
        reason = "The AI report couldn't be generated right now — this can happen with less common titles.";
      }
      setError(`${reason} Try again, or double-check the movie title.`);
    } finally {
      setLoading(false);
    }
  }

  async function sendChat() {
    const text = chatInput.trim();
    if (!text) return;
    const nextMessages = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setChatInput("");
    setChatLoading(true);
    try {
      const history = nextMessages.map((m) => `${m.role === "user" ? "Student" : "Tutor"}: ${m.content}`).join("\n");
      const prompt = `You are an AI tutor focused strictly on the movie "${movie.title}" and the concept "${concept}" for a ${stream.name} student. Stay on this movie and concept unless asked to compare with another. Be concise (under 120 words) and pedagogical. Ground your explanation in specific moments or choices from the movie's story rather than defining the concept in the abstract. Use simple, everyday words — no academic jargon, no textbook definitions, no terms that would need their own explanation. Respond entirely in ${templateLanguage}, using natural, fluent ${templateLanguage}.

Conversation so far:
${history}

Respond as the Tutor to the last Student message.`;
      const reply = await askClaude(prompt);
      setMessages([...nextMessages, { role: "assistant", content: reply.trim() }]);
    } catch (e) {
      setMessages([...nextMessages, { role: "assistant", content: "Sorry, I couldn't respond just now — try again." }]);
    } finally {
      setChatLoading(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 font-body relative">
      <button onClick={onBack} className="flex items-center gap-1 text-sm mb-6" style={{ color: C.softGray }}>
        <ArrowLeft size={15} /> Back
      </button>
      <ProgressReel step={3} />

      <div className="flex flex-wrap items-center gap-2 mb-2">
        <Pill color={stream.tint}>{stream.name}</Pill>
        <Pill color={C.green}>Story Explained</Pill>
      </div>
      <h1 className="font-display font-bold text-3xl mb-1" style={{ color: C.slate }}>{movie.title} <span style={{ color: C.softGray, fontWeight: 500 }}>· {concept}</span></h1>
      <p className="mb-8 text-sm" style={{ color: C.softGray }}>{movie.year} · {movie.genre} · dir. {movie.director}</p>

      {loading && (
        <div className="space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton h-20 rounded-2xl" />
          ))}
        </div>
      )}

      {error && (
        <div className="rounded-2xl p-6 bg-white shadow-sm text-center">
          <p style={{ color: C.red }} className="mb-4">{error}</p>
          <button onClick={generateReport} className="px-5 py-2 rounded-xl font-display font-semibold text-white" style={{ background: C.blue }}>
            Retry
          </button>
        </div>
      )}

      {!loading && !error && report && (
        <div className="space-y-6">
          <p className="text-xs -mt-2 flex items-center gap-1.5" style={{ color: C.softGray }}>
            <ImagePlus size={13} /> Tap the small icon on any part to add your own photo there — it stays on your device only.
          </p>
          <StoryExplanation
            explanation={report.explanation}
            tint={stream.tint}
            movie={movie}
            images={memeImages}
            onImageUpload={handleMemeImageUpload}
            onImageClear={handleMemeImageClear}
          />

          <div className="rounded-2xl bg-white shadow-sm p-6">
            <SectionHeader icon={CheckCircle2} color={C.yellow} title="Key Takeaways" />
            <ul className="mt-3 space-y-2">
              {(report.keyLearnings || []).map((k, i) => (
                <li key={i} className="flex gap-2 text-sm items-start" style={{ color: C.slate }}>
                  <CheckCircle2 size={15} color={C.green} className="mt-0.5 shrink-0" /> {k}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rounded-2xl p-6 shadow-sm flex items-center justify-between gap-4 flex-wrap"
            style={{ background: `linear-gradient(120deg, ${stream.tint}, ${C.slate})` }}
          >
            <div>
              <div className="flex items-center gap-2 text-white/90 text-xs font-display font-semibold uppercase tracking-wide mb-1">
                <HelpCircle size={14} /> Check your understanding
              </div>
              <div className="text-white font-display font-bold text-lg">
                Take a quick quiz on {concept}
              </div>
              {typeof bestQuizScore === "number" && (
                <div className="text-white/80 text-xs mt-1">Your best score so far: {bestQuizScore}%</div>
              )}
            </div>
            <button
              onClick={onTakeQuiz}
              className="px-5 py-2.5 rounded-xl font-display font-semibold shrink-0 flex items-center gap-2"
              style={{ background: C.white, color: stream.tint }}
            >
              {typeof bestQuizScore === "number" ? "Retake Quiz" : "Start Quiz"} <ArrowRight size={16} />
            </button>
          </div>

          <div className="rounded-2xl p-6 shadow-sm" style={{ background: `linear-gradient(120deg, ${C.blue}0f, ${C.green}0f)` }}>
            <SectionHeader icon={MessageCircle} color={C.red} title="Questions To Think About" />
            <ul className="mt-3 space-y-2 list-decimal list-inside">
              {(report.reflectionQuestions || []).map((q, i) => (
                <li key={i} className="text-sm" style={{ color: C.slate }}>{q}</li>
              ))}
            </ul>
          </div>

          {!!(report.relatedTopics || []).length && (
            <div className="rounded-2xl bg-white shadow-sm p-6">
              <SectionHeader icon={Lightbulb} color={stream.tint} title="Related Topics To Explore" />
              <p className="text-xs mt-1 mb-3" style={{ color: C.softGray }}>Same movie, different lesson — tap one to regenerate the explanation.</p>
              <div className="flex flex-wrap gap-2">
                {report.relatedTopics.map((t, i) => (
                  <button
                    key={i}
                    onClick={() => onExploreTopic && onExploreTopic(t)}
                    className="text-xs font-body font-semibold px-3 py-1.5 rounded-full border transition"
                    style={{ borderColor: `${stream.tint}55`, color: stream.tint, background: `${stream.tint}0d` }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Floating tutor button */}
      <button
        onClick={() => setChatOpen(true)}
        className="fixed bottom-6 right-6 rounded-full shadow-xl px-5 py-3.5 flex items-center gap-2 font-display font-semibold text-white z-50"
        style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.green})` }}
      >
        <MessageCircle size={18} /> AI Tutor
      </button>

      {/* Chat panel */}
      {chatOpen && (
        <div className="fixed bottom-24 right-6 w-96 max-w-[90vw] h-[500px] rounded-2xl shadow-2xl bg-white flex flex-col z-50 overflow-hidden">
          <div className="p-4 flex items-center justify-between" style={{ background: C.slate }}>
            <div className="text-white text-sm font-display font-semibold">Tutor · {movie.title}</div>
            <button onClick={() => setChatOpen(false)}><X size={16} color="white" /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`text-sm max-w-[85%] p-3 rounded-xl ${m.role === "user" ? "ml-auto text-white" : ""}`}
                style={{ background: m.role === "user" ? C.blue : C.lightGray, color: m.role === "user" ? "white" : C.slate }}>
                {m.content}
              </div>
            ))}
            {chatLoading && <div className="text-xs" style={{ color: C.softGray }}>Tutor is thinking...</div>}
            <div ref={chatEndRef} />
          </div>
          <div className="p-3 border-t flex gap-2" style={{ borderColor: "#E2E8F0" }}>
            <input
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendChat()}
              placeholder="Ask about this movie or concept..."
              className="flex-1 px-3 py-2 rounded-xl border outline-none text-sm"
              style={{ borderColor: "#E2E8F0" }}
            />
            <button onClick={sendChat} className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: C.blue }}>
              <Send size={15} color="white" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* QUIZ                                                               */
/* ---------------------------------------------------------------- */
function QuizView({ stream, movie, concept, onBack, onFinish }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [questions, setQuestions] = useState(null);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState([]); // [{correct: bool}]
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    generateQuiz();
    // eslint-disable-next-line
  }, []);

  async function runQuizGeneration() {
    const prompt = `You are writing a short comprehension quiz for a ${stream.name} student who just studied the concept "${concept}" using the movie "${movie.title}" (${movie.year}) as the teaching example. Write exactly 5 multiple-choice questions that test understanding of "${concept}" itself (not obscure movie trivia) while still referencing the movie's publicly known premise where useful. Each question needs exactly 4 options with exactly one correct answer. Keep questions and options concise. Use simple, everyday language — no academic jargon or textbook phrasing. Do not quote actual dialogue lines.

Return ONLY valid JSON, no markdown fences, no preamble, matching exactly this shape:
{
  "questions": [
    {
      "question": "question text",
      "options": ["option A", "option B", "option C", "option D"],
      "correctIndex": 0,
      "explanation": "one short sentence on why that's correct"
    }
  ]
}`;
    const text = await askClaude(prompt, 1800);
    const parsed = extractJSON(text);
    if (!Array.isArray(parsed.questions) || !parsed.questions.length) {
      throw new Error("Quiz came back empty");
    }
    return parsed.questions;
  }

  async function generateQuiz() {
    setLoading(true);
    setError(null);
    setCurrent(0);
    setSelected(null);
    setRevealed(false);
    setAnswers([]);
    setFinished(false);
    try {
      let result;
      try {
        result = await runQuizGeneration();
      } catch (firstErr) {
        result = await runQuizGeneration();
      }
      setQuestions(result);
    } catch (e) {
      setError("Couldn't generate a quiz right now. Try again.");
    } finally {
      setLoading(false);
    }
  }

  function pickOption(i) {
    if (revealed) return;
    setSelected(i);
  }

  function submitAnswer() {
    if (selected === null || revealed) return;
    const q = questions[current];
    const correct = selected === q.correctIndex;
    setAnswers([...answers, { correct }]);
    setRevealed(true);
  }

  function nextQuestion() {
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
      setSelected(null);
      setRevealed(false);
    } else {
      const correctCount = answers.filter((a) => a.correct).length;
      const total = questions.length;
      setFinished(true);
      onFinish && onFinish({ correctCount, total });
    }
  }

  const q = questions && questions[current];
  const correctSoFar = answers.filter((a) => a.correct).length;

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 font-body">
      <button onClick={onBack} className="flex items-center gap-1 text-sm mb-6" style={{ color: C.softGray }}>
        <ArrowLeft size={15} /> Back to report
      </button>

      <div className="flex flex-wrap items-center gap-2 mb-2">
        <Pill color={stream.tint}>{stream.name}</Pill>
        <Pill color={C.red}>Quiz</Pill>
      </div>
      <h1 className="font-display font-bold text-3xl mb-1" style={{ color: C.slate }}>
        {concept} <span style={{ color: C.softGray, fontWeight: 500 }}>· {movie.title}</span>
      </h1>

      {loading && (
        <div className="space-y-4 mt-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton h-16 rounded-2xl" />
          ))}
        </div>
      )}

      {error && (
        <div className="rounded-2xl p-6 bg-white shadow-sm text-center mt-8">
          <p style={{ color: C.red }} className="mb-4">{error}</p>
          <button onClick={generateQuiz} className="px-5 py-2 rounded-xl font-display font-semibold text-white" style={{ background: C.blue }}>
            Retry
          </button>
        </div>
      )}

      {!loading && !error && questions && !finished && q && (
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-display font-semibold uppercase tracking-wide" style={{ color: C.softGray }}>
              Question {current + 1} of {questions.length}
            </span>
            <span className="text-xs font-display font-semibold" style={{ color: stream.tint }}>
              {correctSoFar} correct so far
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full mb-6" style={{ background: "#E2E8F0" }}>
            <div
              className="h-1.5 rounded-full transition-all"
              style={{ width: `${((current + (revealed ? 1 : 0)) / questions.length) * 100}%`, background: stream.tint }}
            />
          </div>

          <div className="rounded-2xl bg-white shadow-sm p-6">
            <p className="font-display font-semibold text-lg mb-5" style={{ color: C.slate }}>{q.question}</p>
            <div className="space-y-2.5">
              {q.options.map((opt, i) => {
                const isCorrect = i === q.correctIndex;
                const isPicked = i === selected;
                let bg = C.lightGray, border = "#E2E8F0", textColor = C.slate;
                if (revealed && isCorrect) { bg = `${C.green}18`; border = C.green; }
                else if (revealed && isPicked && !isCorrect) { bg = `${C.red}18`; border = C.red; }
                else if (!revealed && isPicked) { bg = `${stream.tint}12`; border = stream.tint; }
                return (
                  <button
                    key={i}
                    onClick={() => pickOption(i)}
                    disabled={revealed}
                    className="w-full text-left px-4 py-3 rounded-xl border-2 flex items-center justify-between gap-3 transition-all"
                    style={{ background: bg, borderColor: border, color: textColor }}
                  >
                    <span className="text-sm font-body font-medium">{opt}</span>
                    {revealed && isCorrect && <CheckCircle2 size={16} color={C.green} className="shrink-0" />}
                    {revealed && isPicked && !isCorrect && <XCircle size={16} color={C.red} className="shrink-0" />}
                  </button>
                );
              })}
            </div>

            {revealed && q.explanation && (
              <p className="text-xs mt-4 p-3 rounded-xl" style={{ background: C.lightGray, color: C.softGray }}>
                <b style={{ color: C.slate }}>Why: </b>{q.explanation}
              </p>
            )}

            <div className="flex justify-end mt-5">
              {!revealed ? (
                <button
                  onClick={submitAnswer}
                  disabled={selected === null}
                  className="px-5 py-2.5 rounded-xl font-display font-semibold text-white disabled:opacity-40"
                  style={{ background: stream.tint }}
                >
                  Submit Answer
                </button>
              ) : (
                <button
                  onClick={nextQuestion}
                  className="px-5 py-2.5 rounded-xl font-display font-semibold text-white flex items-center gap-2"
                  style={{ background: stream.tint }}
                >
                  {current + 1 < questions.length ? "Next Question" : "See Results"} <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {!loading && !error && finished && (
        <QuizResult
          correctCount={correctSoFar}
          total={questions.length}
          tint={stream.tint}
          onRetake={generateQuiz}
          onBack={onBack}
        />
      )}
    </div>
  );
}

function QuizResult({ correctCount, total, tint, onRetake, onBack }) {
  const pct = Math.round((correctCount / total) * 100);
  const points = correctCount * 10;
  const message = pct === 100 ? "Perfect score — galaxy brain unlocked." : pct >= 60 ? "Solid work — the concept is sticking." : "Worth another pass — review the report and try again.";
  return (
    <div className="mt-8 rounded-2xl bg-white shadow-sm p-8 text-center">
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
        style={{ background: `${tint}18` }}
      >
        <PartyPopper size={26} color={tint} />
      </div>
      <div className="font-display font-bold text-3xl mb-1" style={{ color: C.slate }}>{correctCount} / {total} correct</div>
      <div className="text-sm mb-1" style={{ color: C.softGray }}>{pct}% · {message}</div>
      <div className="flex items-center justify-center gap-1.5 text-sm font-display font-semibold mt-3" style={{ color: "#92700A" }}>
        <Trophy size={15} /> +{points} points earned
      </div>
      <div className="flex gap-3 justify-center mt-6 flex-wrap">
        <button onClick={onRetake} className="px-5 py-2.5 rounded-xl font-display font-semibold flex items-center gap-2 border-2" style={{ borderColor: "#E2E8F0", color: C.slate }}>
          <RotateCcw size={15} /> Retake Quiz
        </button>
        <button onClick={onBack} className="px-5 py-2.5 rounded-xl font-display font-semibold text-white" style={{ background: tint }}>
          Back to Report
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* PROGRESS: STREAK CALENDAR + GOOGLE CALENDAR SCHEDULING            */
/* ---------------------------------------------------------------- */
function StreakCalendar({ history = [] }) {
  const days = [];
  const today = new Date();
  for (let i = 34; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = todayStr(d);
    days.push({ key, active: history.includes(key), isToday: i === 0 });
  }
  return (
    <div>
      <div className="grid grid-cols-7 gap-1.5">
        {days.map((d) => (
          <div
            key={d.key}
            title={d.key}
            className="aspect-square rounded-md flex items-center justify-center"
            style={{
              background: d.active ? C.green : "#EEF2F7",
              outline: d.isToday ? `2px solid ${C.blue}` : "none",
              outlineOffset: "1px",
            }}
          >
            {d.active && <Flame size={11} color="white" />}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-3 mt-3 text-xs" style={{ color: C.softGray }}>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm inline-block" style={{ background: C.green }} /> Learned that day</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm inline-block" style={{ background: "#EEF2F7" }} /> No activity</span>
      </div>
    </div>
  );
}

function ProgressView({ points, streak, onBack }) {
  const [reminderTime, setReminderTime] = useState("19:00");
  const [recurDaily, setRecurDaily] = useState(true);

  function scheduleReminder() {
    const [h, m] = reminderTime.split(":").map(Number);
    const start = new Date();
    start.setHours(h, m, 0, 0);
    if (start < new Date()) start.setDate(start.getDate() + 1); // roll to next occurrence if time has passed today
    const url = buildGoogleCalendarUrl({
      title: "CineLearn AI — Daily Learning Session",
      details: `Keep the streak alive! Open CineLearn AI and study a concept through a movie. Current streak: ${streak.current} day${streak.current === 1 ? "" : "s"}.`,
      start,
      durationMinutes: 30,
      recurDaily,
    });
    window.open(url, "_blank");
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 font-body">
      <button onClick={onBack} className="flex items-center gap-1 text-sm mb-6" style={{ color: C.softGray }}>
        <ArrowLeft size={15} /> Back
      </button>
      <h1 className="font-display font-bold text-3xl mb-2" style={{ color: C.slate }}>Your progress</h1>
      <p className="mb-8" style={{ color: C.softGray }}>Streaks, points, and reminders — saved to your account on this device.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="rounded-2xl bg-white shadow-sm p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${C.red}18` }}>
            <Flame size={22} color={C.red} />
          </div>
          <div>
            <div className="font-display font-bold text-2xl" style={{ color: C.slate }}>{streak.current}</div>
            <div className="text-xs" style={{ color: C.softGray }}>Current streak (days)</div>
          </div>
        </div>
        <div className="rounded-2xl bg-white shadow-sm p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${C.blue}18` }}>
            <TrendingUp size={22} color={C.blue} />
          </div>
          <div>
            <div className="font-display font-bold text-2xl" style={{ color: C.slate }}>{streak.longest}</div>
            <div className="text-xs" style={{ color: C.softGray }}>Longest streak (days)</div>
          </div>
        </div>
        <div className="rounded-2xl bg-white shadow-sm p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${C.yellow}18` }}>
            <Trophy size={22} color="#92700A" />
          </div>
          <div>
            <div className="font-display font-bold text-2xl" style={{ color: C.slate }}>{points}</div>
            <div className="text-xs" style={{ color: C.softGray }}>Total points</div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white shadow-sm p-6 mb-8">
        <SectionHeader icon={CalendarDays} color={C.green} title="Learning calendar" />
        <p className="text-xs mt-1 mb-4" style={{ color: C.softGray }}>Last 35 days. Complete a lesson or quiz to light up today's square.</p>
        <StreakCalendar history={streak.history} />
      </div>

      <div className="rounded-2xl p-6 shadow-sm" style={{ background: `linear-gradient(120deg, ${C.blue}0f, ${C.green}0f)` }}>
        <SectionHeader icon={CalendarPlus} color={C.blue} title="Schedule a study reminder" />
        <p className="text-xs mt-1 mb-4" style={{ color: C.softGray }}>
          Adds an event to your Google Calendar — no sign-in required here, it opens Google's own "quick add" screen for you to confirm.
        </p>
        <div className="flex items-end gap-3 flex-wrap">
          <div>
            <label className="text-xs font-display font-semibold block mb-1" style={{ color: C.slate }}>Reminder time</label>
            <input
              type="time"
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
              className="px-3 py-2 rounded-xl border bg-white outline-none text-sm"
              style={{ borderColor: "#E2E8F0" }}
            />
          </div>
          <label className="flex items-center gap-2 text-sm pb-2.5" style={{ color: C.slate }}>
            <input type="checkbox" checked={recurDaily} onChange={(e) => setRecurDaily(e.target.checked)} />
            Repeat daily
          </label>
          <button
            onClick={scheduleReminder}
            className="px-5 py-2.5 rounded-xl font-display font-semibold text-white flex items-center gap-2"
            style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.blueDark})` }}
          >
            <CalendarPlus size={16} /> Add to Google Calendar
          </button>
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ icon: Icon, color, title }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${color}18` }}>
        <Icon size={15} color={color} />
      </div>
      <h3 className="font-display font-semibold" style={{ color: C.slate }}>{title}</h3>
    </div>
  );
}

function Section({ icon, color, title, children }) {
  return (
    <div className="rounded-2xl bg-white shadow-sm p-6">
      <SectionHeader icon={icon} color={color} title={title} />
      <p className="text-sm mt-3 leading-relaxed" style={{ color: C.softGray }}>{children}</p>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* ROOT APP                                                           */
/* ---------------------------------------------------------------- */
export default function CineLearnAI() {
  const [screen, setScreen] = useState("landing");
  const [stream, setStream] = useState(null);
  const [movie, setMovie] = useState(null);
  const [concept, setConcept] = useState(null);

  const [points, setPoints] = useState(0);
  const [streak, setStreak] = useState(EMPTY_STREAK);
  const [quizProgress, setQuizProgress] = useState({}); // { "Movie::Concept": bestPct }
  const [progressLoaded, setProgressLoaded] = useState(false);

  // Load saved points/streak/quiz history once on mount.
  useEffect(() => {
    (async () => {
      const saved = await loadProgress();
      setPoints(saved.points);
      setStreak(saved.streak);
      setQuizProgress(saved.quizProgress);
      setProgressLoaded(true);
    })();
  }, []);

  // Persist whenever any of them change (after the initial load completes,
  // so we don't immediately overwrite saved data with defaults).
  useEffect(() => {
    if (!progressLoaded) return;
    saveProgress({ points, streak, quizProgress });
  }, [points, streak, quizProgress, progressLoaded]);

  /* ---- Navigation, backed by real browser history ----
     Every forward step pushes a snapshot of {screen, stream, movie, concept}.
     Every "Back" button — and the browser's/device's own back button — just
     calls history.back(); the popstate listener below restores whichever
     snapshot that lands on. This keeps in-app Back and hardware Back in
     sync instead of the two disagreeing about where "back" goes. */
  function applySnapshot(snap) {
    setScreen(snap.screen);
    setStream(snap.stream || null);
    setMovie(snap.movie || null);
    setConcept(snap.concept || null);
  }

  useEffect(() => {
    const initial = { screen: "landing", stream: null, movie: null, concept: null };
    try {
      window.history.replaceState(initial, "");
    } catch (e) {
      // history API unavailable (e.g. a restricted sandbox) — in-app
      // Back buttons still work below, they just won't sync with a
      // hardware/browser back button in that environment.
    }
    function onPopState(e) {
      applySnapshot(e.state || initial);
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  function goTo(screenName, updates = {}) {
    const next = {
      screen: screenName,
      stream: "stream" in updates ? updates.stream : stream,
      movie: "movie" in updates ? updates.movie : movie,
      concept: "concept" in updates ? updates.concept : concept,
    };
    try {
      window.history.pushState(next, "");
    } catch (e) { /* see note above */ }
    applySnapshot(next);
  }

  function goBack() {
    try {
      window.history.back();
    } catch (e) {
      // Fallback for environments without a working history API: just
      // go home rather than leaving the user stuck on a dead button.
      goTo("landing", { stream: null, movie: null, concept: null });
    }
  }

  function addPoints(n) {
    setPoints((p) => p + n);
  }

  function recordActivity() {
    setStreak((s) => applyActivity(s));
  }

  function recordQuizResult(key, correctCount, total) {
    const pct = Math.round((correctCount / total) * 100);
    addPoints(correctCount * 10);
    recordActivity();
    setQuizProgress((qp) => ({ ...qp, [key]: Math.max(qp[key] || 0, pct) }));
  }

  return (
    <div style={{ background: C.lightGray, minHeight: "100vh" }}>
      {FONTS}
      {screen !== "landing" && (
        <NavBar
          onHome={() => goTo("landing", { stream: null, movie: null, concept: null })}
          points={points}
          streak={streak}
          onProgress={() => goTo("progress")}
        />
      )}

      {screen === "landing" && (
        <Landing onStart={() => goTo("stream")} />
      )}

      {screen === "stream" && (
        <StreamSelect onBack={goBack} onPick={(s) => goTo("movie", { stream: s })} />
      )}

      {screen === "movie" && stream && (
        <MovieSelect
          stream={stream}
          onBack={goBack}
          onPick={(m) => goTo("concept", { movie: m })}
        />
      )}

      {screen === "concept" && stream && movie && (
        <ConceptSelect
          stream={stream}
          movie={movie}
          onBack={goBack}
          onPick={(c) => goTo("report", { concept: c })}
        />
      )}

      {screen === "report" && stream && movie && concept && (
        <ReportView
          stream={stream}
          movie={movie}
          concept={concept}
          onBack={goBack}
          onExploreTopic={(t) => goTo("report", { concept: t })}
          onTakeQuiz={() => goTo("quiz")}
          onReportComplete={recordActivity}
          bestQuizScore={quizProgress[quizKey(movie, concept)]}
        />
      )}

      {screen === "quiz" && stream && movie && concept && (
        <QuizView
          stream={stream}
          movie={movie}
          concept={concept}
          onBack={goBack}
          onFinish={({ correctCount, total }) => recordQuizResult(quizKey(movie, concept), correctCount, total)}
        />
      )}

      {screen === "progress" && (
        <ProgressView points={points} streak={streak} onBack={goBack} />
      )}
    </div>
  );
}
