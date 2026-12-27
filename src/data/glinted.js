// Glinted case study content. Facts come from the Glinted PRD (v1.1), the 14-slide deck,
// the video script and the app's own sample data (~/conversation-replay/src/lib).
// Anything marked `placeholder` still needs Ashley's input before this goes live.

export const LIVE_URL = "https://glinted.vercel.app/welcome";

const img = (name, width, height) => ({
  src: `/images/glinted/${name}.webp`,
  poster: `/images/glinted/${name}-poster.webp`,
  width,
  height,
});

export const MEDIA = {
  // the top of the welcome page, held still while the orb moves
  welcome: { video: "/images/glinted/welcome-top.mp4", poster: "/images/glinted/welcome-top-poster.webp", width: 1920, height: 992 },
  onboarding: img("onboarding", 1400, 739),
  record: img("record", 1400, 723),
  moment: img("moment", 1400, 723),
  score: img("score", 1400, 723),
  insights: img("insights", 1372, 870),
  demo: img("demo", 1372, 870),
};

// Sidebar order; ids match the section anchors on the page.
export const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "direction", label: "Direction" },
  { id: "research", label: "Research" },
  { id: "designing", label: "Designing" },
  { id: "product", label: "The product" },
  { id: "ai", label: "Building with AI" },
  { id: "status", label: "Where it stands" },
  { id: "reflection", label: "Reflection" },
];

export const META = [
  { label: "Role", value: ["Product designer", "Builder", "Solo project"] },
  { label: "Timeline", value: ["7 days", "Idea to live app"] },
  { label: "Tools", value: ["Figma", "Notion", "Claude", "Claude Code"] },
  { label: "Built with", value: ["Next.js", "Vercel", "Anthropic API", "Deepgram"] },
];

// Signal names, meanings and tag colors, as they appear in the app.
export const SIGNALS = {
  "check-in": { label: "Check-in", hue: "#0f9d8a", meaning: "A “you know?” or “right?” to check they’re still following." },
  repeat: { label: "Repeat", hue: "#c98a00", meaning: "Saying the same thing again instead of adding a new detail." },
  restart: { label: "Restart", hue: "#e0672b", meaning: "Stopping mid-sentence to back up and start over." },
  "reset-phrase": { label: "Reset phrase", hue: "#8b5cf6", meaning: "A run of filler while you find your footing, like “um, yeah, so basically.”" },
  "vague-feeling": { label: "Vague feeling", hue: "#db2777", meaning: "A placeholder like “crazy” or “a whole thing” where the real feeling goes." },
  "missing-setup": { label: "Missing setup", hue: "#16a34a", meaning: "Jumping in before saying who was there, where, or why it mattered." },
  "late-point": { label: "Late point", hue: "#dc4040", meaning: "The main point arrives at the very end, after the listener has waited." },
};

// The meant / said pair from slide 02.
export const MEANT = "“I was panicking. I really thought I’d blown it.”";
export const SAID = [
  { flag: "vague-feeling", text: "It was crazy." },
  { text: " Like, " },
  { flag: "check-in", text: "it was just so… you know." },
  { text: " I don’t know." },
];

// Each habit with a real line from the demo's sample conversations, flagged the way the app shows it.
export const FRICTIONS = [
  {
    signal: "missing-setup",
    title: "Missing setup",
    body: "I jump into a story without who, where or why, so the listener is lost before my point.",
    line: [{ text: "…the bus just didn’t come. Wait, let me back up. " }, { mark: "I had the interview at nine." }],
  },
  {
    signal: "vague-feeling",
    title: "Vague feeling words",
    body: "I know how something felt, but I say “it was crazy” instead of naming it.",
    line: [{ mark: "It was so annoying." }, { text: " Like, honestly it was just a whole thing." }],
  },
  {
    signal: "check-in",
    title: "“You know” check-ins",
    body: "I keep checking whether the listener is following, because I can’t tell if it’s landing.",
    line: [{ text: "Okay so " }, { mark: "you know how I’ve been looking for a place" }, { text: " for next year?" }],
  },
  {
    signal: "repeat",
    title: "Repeated words",
    body: "The same words show up again and again, because nothing better comes to mind in the moment.",
    line: [{ text: "It was, like, perfect. " }, { mark: "Literally perfect." }],
  },
];

export const TESTS = [
  {
    title: "I actually struggle with it",
    body: "It had to be my own friction, not a task tool.",
    ruledOut: ["Free Food Radar", "Finals command center", "Posture tracker"],
  },
  {
    title: "Real conversations, not rehearsal",
    body: "It learns from how I really talk, after the moment.",
    ruledOut: ["Rehearsal mode", "Voice journal", "Live “lost them” cues"],
  },
  {
    title: "Buildable and testable",
    body: "One loop I could ship and put in front of people.",
    loop: ["Record", "See my words", "Find where I lost them", "Rewrite in my voice"],
  },
];

export const COMPARE = {
  cols: ["Loom", "Wispr Flow", "Glinted"],
  rows: [
    { label: "What AI does with “um” and rambles", cells: ["Deletes them from the video and transcript", "Deletes them from the text", "Shows them to me, with why they matter"] },
    { label: "Who benefits", cells: ["The viewer", "The reader", "Me, in my next conversation"] },
    { label: "Rewrites", cells: ["None", "Clean text", "Three versions in my voice, so I learn the move"] },
  ],
};

export const RESEARCH = [
  {
    who: "A classmate",
    when: "Interview",
    quote: "“I would be very down for this if… I could save it to my own storage.”",
    changed: "Everything is saved on the device, and transcripts aren’t stored by the AI. Pace, pauses and volume are never flagged.",
  },
  {
    who: "A product designer",
    when: "Feedback session",
    quote: "“Showing the bottleneck you face when you use AI is actually also very valuable, not just praising AI.”",
    changed: "How I tell the AI story: a dashboard first pass, rebuilt around the transcript.",
  },
  {
    who: "A grad student",
    when: "Prototype test",
    quote: "“Nowadays there are a lot of meetings… through Zoom. There are so many opportunities to use this.”",
    changed: "The Glint score, compared only with your own past.",
  },
];

export const LOOP = [
  {
    key: "record",
    step: "01",
    title: "Talk like you normally would",
    body: "A small pill stays out of the way while I talk, like Wispr Flow. Click it or hold Space. In beta, a Chrome extension puts the same pill on any site, like a call in the browser.",
    media: "record",
  },
  {
    key: "replay",
    step: "02",
    title: "See where you lost them",
    body: "My exact words come back, split into setup, what happened and how it felt. Tap a flagged moment to see why it was flagged, what the listener needed, and three rewrites in my voice.",
    media: "moment",
  },
  {
    key: "score",
    step: "03",
    title: "A score that’s only about you",
    body: "Every conversation gets a Glint score, what pulled it down, and one thing to try next time. It’s built from the priorities I picked, and only ever compared with my own past.",
    media: "score",
  },
  {
    key: "progress",
    step: "04",
    title: "Progress over time",
    body: "Insights tracks my score, the words I lean on and new words to try. When one area stays strong, Glinted suggests what to work on next, one focus at a time.",
    media: "insights",
  },
];

// "The apartment story", one of the eight sample conversations in the live demo.
// Sections and flags are copied from the app's sample data.
export const REPLAY = {
  title: "The apartment story",
  sections: [
    {
      label: "Setup",
      parts: [
        { text: "Okay so " },
        { flag: "f1", text: "you know how I’ve been looking for a place" },
        { text: " for next year? So me and Jordan found this one on State Street, and it was, like, perfect. " },
        { flag: "f2", text: "Literally perfect" },
        { text: "." },
      ],
    },
    {
      label: "What happened",
      parts: [
        { text: "And we went to see it, and the landlord was super nice, and we were like, okay, we’ll take it. And then, um, he emails us the lease and the rent is like two hundred dollars more than the listing. Per person. And he’s like, oh, the listing was old. So we basically had to, like, start over, and " },
        { flag: "f3", text: "now we have, I guess, three weeks" },
        { text: "." },
      ],
    },
    {
      label: "How it felt",
      parts: [
        { flag: "f4", text: "It was so annoying" },
        { text: ". Like, honestly it was just a whole thing." },
      ],
    },
  ],
  flags: {
    f1: {
      signal: "check-in",
      why: "Opening with “you know” asks them to fill in the background for you.",
      missing: "The background, in one line.",
      versions: [
        "I’ve been looking for a place for next year with Jordan.",
        "I’ve been stressed about finding a place for next year.",
        "Finding an apartment this year has felt like musical chairs.",
      ],
    },
    f2: {
      signal: "repeat",
      why: "You said “perfect” twice. Saying why it was perfect would land harder.",
      missing: "What made it perfect: the price, the location, the light.",
      versions: [
        "It was close to campus, cheap and had a huge kitchen.",
        "I was so excited about it. It was exactly what we wanted.",
        "It was the kind of place you’d make up if you were designing your dream apartment.",
      ],
    },
    f3: {
      signal: "late-point",
      why: "The real problem, three weeks to find a place, came at the very end.",
      missing: "The stakes up front.",
      versions: [
        "We have three weeks to find a new place, because the lease came in $200 over the listing.",
        "I’m worried. We have three weeks to find somewhere new.",
        "We’re back to square one with a three-week clock.",
      ],
    },
    f4: {
      signal: "vague-feeling",
      why: "“Annoying” covers a lot. It’s hard to tell how much this got to you.",
      missing: "The actual feeling, like frustrated or misled.",
      versions: [
        "We’d already said yes, so the new price felt like a bait and switch.",
        "Honestly, I felt misled, and now I’m anxious about the deadline.",
        "It felt like reaching the checkout and the price doubling.",
      ],
    },
  },
  approaches: ["Setup first", "Name the feeling", "Analogy"],
};

// How the seven days broke down.
export const WEEK = [
  { days: "Days 1–3", title: "Ideate", body: "Explored and ruled out ideas with peers and an AI chat, until one passed all three tests.", tool: "Peers + Claude" },
  { days: "Day 4", title: "Plan and design", body: "Wrote the PRD, ran the first interview, and designed four key frames and a moodboard in Figma.", tool: "Notion, Figma" },
  { days: "Day 5", title: "Build", body: "Turned the frames into a working app with Claude Code, then ran three revisions after reviewing it and a feedback session.", tool: "Claude Code" },
  { days: "Day 6", title: "Test and revise", body: "Watched a grad student use the live prototype, then added the Glint score, onboarding and a separate demo space.", tool: "Claude Code" },
  { days: "Day 7", title: "Ship", body: "Checked the live site logged out, recorded the walkthrough and submitted.", tool: "GitHub → Vercel" },
];

export const STATUS = [
  {
    stage: "Now",
    caption: "It runs",
    items: [
      { title: "Live demo", body: "glinted.vercel.app, with 8 sample conversations" },
      { title: "Only my voice", body: "Beta: one read-aloud sentence" },
      { title: "Record on any site", body: "Beta: Chrome extension, installed by hand" },
      { title: "Learn from a speaker", body: "Lite: paste a transcript" },
    ],
  },
  {
    stage: "Next",
    caption: "With more time",
    items: [
      { title: "Real APIs, end to end", body: "Not just the demo" },
      { title: "A more concise flow", body: "Fewer steps to a better version" },
    ],
  },
  {
    stage: "Later",
    caption: "Designed, not built",
    items: [
      { title: "“What I meant” note", body: "So journaling feeds the rewrites" },
      { title: "Same story, retold", body: "Compare explanations over time" },
      { title: "Topic themes, clip upload", body: "Patterns and speaker benchmarks" },
    ],
  },
];

// Draft learnings pulled from the PRD and script. Ashley to confirm or rewrite.
export const LEARNINGS = [
  {
    title: "AI’s first pass is a starting point",
    body: "It explored ideas fast, but its first version wasn’t what I wanted Glinted to be. The fix came from people using it, not from a better prompt.",
  },
  {
    title: "Personal beats universal",
    body: "There’s no single standard for articulate. Letting people choose what matters to them made the score feel fair instead of judgmental.",
  },
  {
    title: "Keep the mess on purpose",
    body: "Other tools clean up how you talk. Showing the real transcript is what lets someone recognize their own patterns.",
  },
];
