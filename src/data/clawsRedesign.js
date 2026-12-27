// GEMINI case study content. Facts come from the PRD (Notion), the review notes, the Figma boards
// and the prototype's BUILD_LOG.md (~/claws-gemini-pressurizedrover). Readings and limits in the
// prototype are placeholders, so the page always calls it a concept with simulated data.

const pic = (name, width, height) => ({ src: `/images/claws/${name}.webp`, width, height });
const clip = (name, width = 1920, height = 1082) => ({ video: `/images/claws/${name}.mp4`, width, height, poster: `/images/claws/${name}-poster.webp` });

export const MEDIA = {
  hero: clip("hero"),
  route: clip("route"),
  oxygen: clip("oxygen"),
  pings: clip("pings"),
  readings: clip("readings"),
  cockpit: clip("cockpit", 2160, 454),
  corvusStill: clip("corvus-still", 1440, 988),
  corvusAsks: clip("corvus-asks", 1440, 988),
  corvusRing: clip("corvus-ring", 1440, 988),
};

export const PICS = {
  boardQuestions: pic("board-questions", 2872, 2642),
  structure: pic("structure", 1345, 670),
  whiteboard: pic("whiteboard", 756, 555),
  rig: pic("rig", 804, 392),
  arizona: pic("roverArizona1", 614, 410),
  jaxa: pic("roverJaxa1", 560, 421),
  v1Map: pic("v1-map", 1534, 793),
  v1Camera: pic("v1-camera", 1534, 863),
  v1Dash: pic("v1-dash", 771, 1187),
  hud: pic("hud-ingress", 918, 598),
  team: { src: "/images/7oWuBF8AATJWwqbbcjbeeFP330-2048.avif", width: 2048, height: 1374 },
};

export const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "start", label: "Starting point" },
  { id: "why", label: "Why I went back" },
  { id: "research", label: "Research" },
  { id: "process", label: "Mapping the problem" },
  { id: "iterations", label: "Iterations" },
  { id: "lowfi", label: "Low-fidelity ideas" },
  { id: "design", label: "The design" },
  { id: "ai", label: "Building with AI" },
  { id: "reflection", label: "Reflection" },
  { id: "now", label: "Now at CLAWS" },
];

export const META = [
  { label: "Role", value: ["UX Designer", "Rover dashboard"] },
  { label: "Organization", value: ["CLAWS @ UMich", "NASA SUITS 2026"] },
  { label: "Timeline", value: ["Sep 2025 - Present", "Redesign: Dec 2026"] },
  { label: "Tools", value: ["Figma, FigJam", "Claude Code, Next.js"] },
];

// Title options: the first is used. The others show in the local-only switcher until Ashley picks one.
export const TITLES = [
  "GEMINI: Helping a rover crew decide, not just monitor",
  "GEMINI: Turning 46 readings into one clear next step",
  "GEMINI: What should a Moon rover crew look at first?",
  "GEMINI: From five tabs to one shared view of the mission",
];

export const OUTCOMES = [
  { big: "1 of 12", title: "Universities selected", body: "Our U-M team was chosen for NASA SUITS 2026." },
  { big: "1 of 2", title: "Teams for astronaut testing", body: "Astronaut Anne McClain tried our AR interface at Johnson Space Center and said it was easy and intuitive to use." },
  { big: "NASA", title: "Presented in Houston", body: "I designed the rover dashboard and worked with the AI and Web teams on bringing in live telemetry." },
];

// The three displays the official project ended with, left to right.
export const THREE_PANELS = [
  { key: "v1Map", label: "Left: route map", alt: "Route map with the last seen LTV, a danger zone and a suggested route" },
  { key: "v1Camera", label: "Center: live camera", alt: "Camera view with the route drawn over the terrain, speed and heading" },
  { key: "v1Dash", label: "Right: vitals and tasks", alt: "Vertical dashboard with turnaround estimate, key vitals and the current task" },
];

export const REVIEW = [
  { key: "nav", said: "Make it clickable, starting with navigation", did: "The crew can set a waypoint, compare three routes and drive. Each route shows its cost first." },
  { key: "alert", said: "Show what happens when a reading goes wrong", did: "Oxygen drops to 0%. The crew sees the last good value, checks two other readings and decides." },
  { key: "suits", said: "It’s unclear how the crew switches between EVA1 and EVA2", did: "Each astronaut got a designated screen, so nobody has to switch to find their own suit." },
  { key: "corvus", said: "Bring in Corvus, our AI assistant", did: "Corvus sits beside the map. It answers questions and asks before it changes anything." },
];

export const RESEARCH = [
  { who: "NASA’s 2022 rover field test", found: "Crews driving by camera misjudged their speed, and data and voice links dropped out.", changed: "Speed, tilt and heading stay above the map at all times." },
  { who: "Control room practice", found: "Many control rooms keep normal values gray, so any color means “act.”", changed: "Readings stay neutral until one nears or passes a limit." },
  { who: "A chat with an industrial engineer", found: "They pull data from several tools and judge every number against a clean baseline.", changed: "One combined view, with a mark on the battery bar for what’s left at return." },
];

// One column of the FigJam board per question, in the board's own words (lightly trimmed).
export const QUESTIONS = [
  { q: "Where is everyone?", pain: "Spatial data sat apart from everything else. Checking where the crew was meant leaving vitals and tasks.", evidence: "The map was one of five tabs in 2024–25.", principle: "The map is the ground truth", feature: "The map is the main view, and it never closes.", nasa: "Show a live, top-down map of everyone and everything on the surface." },
  { q: "Where is the LTV?", pain: "Search progress is invisible. The crew can’t see the pattern change after new beacon data.", evidence: "The search takes three pings from different points to narrow down.", principle: "Make search state visible", feature: "The search area shrinks on the map after each ping.", nasa: "Update the search path when new information comes in." },
  { q: "What’s wrong?", pain: "There are about 60 live values, and a number alone isn’t a decision.", evidence: "Critical alerts were buried in secondary modules.", principle: "Color means act", feature: "A value turns amber near its limit and red past it.", nasa: "Warn the rover crew when any reading leaves its safe range." },
  { q: "What do I do about it?", pain: "Procedures live apart from the problem. A warning doesn’t give the next step.", evidence: "Controllers act on documented procedures.", principle: "Every warning has a next step", feature: "An alert leads to a choice, then to steps the crew marks done.", nasa: "When there is a warning, the AI assistant suggests which steps to follow." },
  { q: "How long can we keep going?", pain: "Decisions hide their cost. Battery and oxygen only show it after the crew commits.", evidence: "NASA judges turnaround estimates and decision support.", principle: "Show the cost before committing", feature: "Every route shows time, slope and battery at return.", nasa: "Track what the rover uses, such as power, and predict what will be left." },
  { q: "Who’s driving?", pain: "Autonomy is a black box. The crew needs to know who’s in control and why.", evidence: "Crews are aboard for only about 8 to 10% of the rover’s life.", principle: "Make autonomy legible", feature: "Nothing moves the rover until the crew holds to approve.", nasa: "The rover works out the best route by itself." },
  { q: "Are we seeing the same thing?", pain: "Three teams, three pictures. The rover, the astronauts and mission control each work from their own feed.", evidence: "In the field test, each suit and the rover had its own link.", principle: "One shared object, one owner", feature: "Both screens share one map, one task list and one Corvus.", nasa: "Let the crew drop and name pins, and share them with the astronauts outside." },
  { q: "Can I trust what I see?", pain: "Old or wrong data can look live.", evidence: "One Mars rover driver waited about two hours for data after sending commands.", principle: "Never fake liveness", feature: "A reading that drops to zero shows its last good value beside it.", nasa: null },
  { q: "What matters right now?", pain: "Needs change by phase. An early sketch hid the mission timer in a pop-up.", evidence: "The team’s own board says to keep key information always visible.", principle: "Persistent core", feature: "Mission time and turn back time never leave the header.", nasa: "Show how long the mission has been running." },
];

export const VERSIONS = [
  { key: "2425", tag: "2024–25", title: "Five tabs", media: pic("v-2425", 1400, 630), was: "Last year’s web dashboard split tasks, vitals, navigation, rover status and messages.", next: "Crew had to change pages mid-mission." },
  { key: "grid", tag: "Low fidelity", title: "One grid", media: pic("v-grid", 1400, 934), was: "Everything on one screen, with a large map and four smaller modules.", next: "The boxes needed real content and a clear order." },
  { key: "v1", tag: "V1", title: "Modular dashboard", media: pic("v-v1", 1400, 788), was: "My dashboard design for the official project: map, systems, alerts and tasks at a glance.", next: "Small text, equal-weight panels, and warnings with no next step." },
  { key: "left", tag: "V1, left screen", title: "The map on its own screen", media: PICS.v1Map, was: "In the rover, V1 became three displays. The left one held the route, the danger zone and the turn back radius.", next: "The map was clear, but it knew nothing about battery, oxygen or tasks." },
  { key: "right", tag: "V1, right screen", title: "Vitals and tasks on another", media: [PICS.v1Dash, pic("v1-health", 774, 1190), pic("v1-steps", 774, 1190)], was: "The right display opened into full pages for PR Health and Tasks.", next: "Opening one page hid the other, and planning a route meant looking across two displays." },
  { key: "v20", tag: "v2.0", title: "Tabs for each suit", media: pic("v-20", 1400, 788), was: "Rover, EVA1 and EVA2 shared one panel behind tabs.", next: "Tabs hid one astronaut’s data behind another’s. I had rebuilt the original problem." },
  { key: "v21", tag: "v2.1", title: "Both suits, always", media: pic("v-21", 1400, 788), was: "No tabs. Both suits sat side by side beside the map.", next: "Twice the numbers, and half of them belonged to someone else." },
  { key: "v22", tag: "v2.2", title: "One screen each", media: pic("v-22", 1400, 788), was: "Each astronaut got a designated screen with their own suit.", next: "Better, but the suit column still took space from the map." },
  { key: "focus", tag: "Focus", title: "Sections that swap", media: pic("v-focus", 1400, 788), was: "Any section could open into the main area while the map shrank.", next: "It showed every value, but opening one pushed the map aside." },
  { key: "systems", tag: "Final", title: "Systems", media: pic("v-systems", 1130, 637), was: "Rover and suit share one vitals card. Details open beside the map, never over it.", next: null },
];

export const LOWFI = [
  {
    key: "readings", label: "All readings", shape: "wide",
    ask: "How can 46 values fit without hiding the problem?",
    ideas: [
      { t: "Cubes by topic", good: "Oxygen sits next to its pressure, which makes a false 0% easy to doubt.", cost: "Uneven cubes are harder to scan." },
      { t: "Color grid", good: "One glance answers “is anything off?”", cost: "The numbers are quiet and small." },
      { t: "Cubes that grow", good: "The problem becomes the largest thing on the panel.", cost: "Other cubes shift, so the crew can’t rely on memory." },
      { t: "Tabs", good: "The largest type and the most space.", cost: "A problem in another tab can be missed." },
      { t: "Suit and rover diagram", good: "Shows where a problem is.", cost: "The busiest of the seven." },
      { t: "Trends", good: "Shows whether a value dropped suddenly or slowly.", cost: "46 small lines add noise." },
      { t: "Most urgent first", good: "The problem is always the first line.", cost: "The order changes, and related values split up." },
    ],
    outcome: "I built the first two in code beside a grid based on our original PR Health screen. The grid won: every value keeps its place, and color appears only when something is wrong.",
  },
  {
    key: "vitals", label: "Vitals card", shape: "wide", pick: 2,
    ask: "Which 12 values matter before anything is opened, and how should they read?",
    ideas: [
      { t: "List", good: "One row per value, easy to look up.", cost: "Everything looks equally important." },
      { t: "Tiles", good: "Matches the expanded view.", cost: "Levels still have to be read as numbers." },
      { t: "Levels", good: "Bars show how much is left at a glance, with a mark for battery at return.", cost: "Bars only suit batteries and oxygen." },
      { t: "Key values", good: "Battery and oxygen are impossible to miss.", cost: "The rest gets small." },
      { t: "Paired", good: "Rover and suit values can be compared directly.", cost: "It’s harder to see one astronaut’s status." },
    ],
    outcome: "Levels won. The crew’s real question is how much is left, and a bar answers it before the number does.",
  },
  {
    key: "tasks", label: "Task list", shape: "tall", pick: 3,
    ask: "How should subtasks open without losing the full list?",
    ideas: [
      { t: "Roomy checklist", good: "Familiar and quick to read.", cost: "Every subtask looks equally important." },
      { t: "Now and next", good: "The least to read.", cost: "Finished subtasks lose their names." },
      { t: "Side by side", good: "Reads left to right, like a route.", cost: "Longer names wrap onto several lines." },
      { t: "Checklist with live detail", good: "Each subtask shows its result, such as the distance left.", cost: "More text to fit." },
      { t: "Open task leads", good: "The open task gets the most space.", cost: "The other tasks change size, so the list shifts." },
    ],
    outcome: "Live detail won. It’s the only one that helps during the drive itself, and the list stays in place.",
  },
];

export const DECISIONS = [
  { media: "route", title: "Show the cost before the crew commits", body: "The shortest route saves 7 minutes but crosses a steep hazard. The flattest one needs mission control’s approval. Time, slope and battery at return sit side by side, and the rover only moves after someone holds to approve.", alt: "Choosing between three routes, approving one, and the rover starting to drive" },
  { media: "readings", title: "Open the detail, keep the map", body: "All 46 rover and suit readings open beside the map, never on top of it. Values stay neutral until one nears its limit, so a problem stands out without reading the numbers.", alt: "Opening all readings beside the map, with a few values turning amber and red" },
  { media: "oxygen", title: "Give the crew evidence, not just an alarm", body: "Oxygen suddenly reads 0%. Is it a leak or a broken sensor? The crew sees the last good value and two steady pressures, then chooses: treat it as real, or check the backup. The alert’s space is always reserved, so nothing jumps when it appears.", alt: "An oxygen alert, the evidence beside it, and the crew switching to the backup sensor" },
  { media: "pings", title: "Let the search explain itself", body: "Each ping shrinks the search area on the map. After three, the lost vehicle is located within 130 m. The crew can see why the rover is going where it’s going.", alt: "Three pings shrinking the search area until the vehicle is located" },
];

export const CORVUS = [
  { key: "corvusAsks", ring: "asks", title: "It asks first", body: "Say “Drive us to W1.” Corvus shows what will change, then waits for a yes.", alt: "Close-up of Corvus hearing a request, asking for approval and starting the route" },
  { key: "corvusStill", ring: "still", title: "It stays in one place", body: "The rover drives and the map moves. Corvus never expands or covers it.", alt: "Zooming from the full dashboard into the Corvus card while the rover drives" },
  { key: "corvusRing", ring: "small", title: "It gets out of the way", body: "Open vitals and Corvus becomes a small ring in the header, still ready to talk.", alt: "Vitals opening while Corvus becomes a small ring in the header" },
];

export const BUILD = [
  { days: "Step 1", title: "Write the brief", body: "A PRD with the crew’s questions, NASA’s requirements and what was still unknown.", tool: "Notion" },
  { days: "Step 2", title: "Map and sketch", body: "The question board, then low-fidelity options for each part before any detail.", tool: "FigJam, Figma" },
  { days: "Step 3", title: "Build the options", body: "Competing versions went into one working prototype, so I could switch between them.", tool: "Claude Code" },
  { days: "Step 4", title: "Decide and cut", body: "I compared versions side by side, kept one and archived the rest.", tool: "Figma archive" },
  { days: "Step 5", title: "Log it", body: "Every step, prompt and dead end is written down: 39 steps so far.", tool: "Build log" },
];

export const LEARNINGS = [
  { title: "Old problems come back in new layouts", body: "I set out to remove tabs, then rebuilt them in v2.0. Going back to the crew’s questions is what caught it." },
  { title: "Stability is a feature", body: "Several strong ideas lost because things moved. Under stress, knowing where to look beats a cleverer layout." },
  { title: "Extreme contexts sharpen decisions", body: "Every second matters on the Moon, so every element had to earn its place." },
];

export const NOW = [
  { key: "tasks", title: "Tasks menu", body: "The AR task list that guides crew step by step through procedures.", alt: "Close-up of the UIA ingress task menu" },
  { key: "overlay", title: "HUD overlay", body: "Keeps EVA time, O2 and the active step in view while the task menu is open.", alt: "Close-up of the HUD bar with battery, EVA time, oxygen and the active step" },
  { key: "uia", title: "UIA ingress and egress", body: "Shows only the current task’s steps and points to the matching switch on the UIA panel.", alt: "Close-up of the highlighted oxygen switch on the UIA panel" },
];
