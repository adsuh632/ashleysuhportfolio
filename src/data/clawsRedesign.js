// GEMINI case study content. Facts come from the PRD (Notion), the review notes, the Figma boards
// and the prototype's BUILD_LOG.md (~/claws-gemini-pressurizedrover). Readings and limits in the
// prototype are placeholders, so the page always calls it a concept with simulated data.

const pic = (name, width, height) => ({ src: `/images/claws/${name}.webp`, width, height });
// small: a narrower copy for phones and tablets, saved as name-{small}.webp
const sized = (name, width, height, small) => ({ ...pic(name, width, height), srcSet: `/images/claws/${name}-${small}.webp ${small}w, /images/claws/${name}.webp ${width}w`, sizes: "(min-width: 1100px) 880px, 100vw" });
const clip = (name, width = 1920, height = 1082) => ({ video: `/images/claws/${name}.mp4`, width, height, poster: `/images/claws/${name}-poster.webp` });

export const MEDIA = {
  hero: clip("vitals", 1600, 900),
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
  boardQuestions: sized("board-questions", 2872, 2642, 1200),
  structure: pic("structure", 1345, 670),
  whiteboard: pic("whiteboard", 756, 555),
  rig: pic("rig", 804, 392),
  web2425: sized("web-2425", 2600, 1080, 1200),
  arizona: pic("roverArizona1", 614, 410),
  jscCrew: sized("jsc-crew", 2048, 1363, 1200),
  jscDriving: pic("jsc-driving", 1200, 900),
  modules: { src: "/images/7ficfr6JbymArm4Ve5O5ZJwgtFk-2048.avif", width: 2048, height: 615 },
  panels: { src: "/images/Zq4jLwH8f8kIoJB0i5oklJtqY.avif", width: 1892, height: 766 },
  sketch: pic("paper-sketch", 1800, 1155),
  iterations: { ...sized("iterations", 2700, 1396, 1200), phone: pic("iterations-phone", 1400, 1772) },
  hud: { src: "/images/claws/hud-ingress.webp", width: 918, height: 598 },
  team: { src: "/images/7oWuBF8AATJWwqbbcjbeeFP330-2048.avif", width: 2048, height: 1374 },
};

export const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "start", label: "Starting point" },
  { id: "research", label: "Research" },
  { id: "ideation", label: "Ideation" },
  { id: "iterations", label: "Iterations" },
  { id: "solution", label: "Solution" },
  { id: "outcome", label: "Outcome" },
  { id: "now", label: "Now" },
];

export const META = [
  { label: "Role", value: ["UX Designer", "Rover dashboard"] },
  { label: "Organization", value: ["CLAWS @ UMich", "NASA SUITS 2026"] },
  { label: "Timeline", value: ["Sep 2025 - Present", "Redesign: Dec 2026"] },
  { label: "Tools", value: ["Figma, FigJam", "Claude Code, Next.js"] },
];

export const OUTCOMES = [
  { big: "1 of 12", title: "Universities selected", body: "Our U-M team was chosen for NASA SUITS 2026." },
  { big: "1 of 2", title: "Teams for astronaut testing", body: "Astronaut Anne McClain tried our AR interface at Johnson Space Center and said it was easy and intuitive to use." },
  { big: "NASA", title: "Presented in Houston", body: "I designed the rover dashboard and worked with the AI and Web teams on bringing in live telemetry." },
];

// NASA's SUITS requirements for the rover, as on the first version of this page. The first one is the core requirement.
export const REQUIREMENTS = [
  { t: "Live 2D map", d: "Crew locations and paths, the LTV search radius and pattern, shared points of interest, cautions and warnings, and mission timers in HH:MM:SS." },
  { t: "Rover control", d: "Drive the rover in the virtual DUST environment." },
  { t: "Spacesuit telemetry", d: "Suit state and crew biomedical data." },
  { t: "LTV telemetry", d: "Beacon data from the lost vehicle." },
  { t: "Task procedures", d: "Every procedure easy to reach." },
  { t: "Autonomous navigation", d: "Best path, obstacles, speed and heading." },
  { t: "Resource use", d: "Life support, power predictions and AI status updates." },
];

export const CONSTRAINTS = [
  { t: "Time pressure", d: "Mission phases are time-critical, so decisions must be fast." },
  { t: "Information density", d: "Key data must be reachable at any moment." },
  { t: "Technical feasibility", d: "Everything had to be buildable in Unity with the dev team." },
  { t: "Cognitive load", d: "NASA's goal is less load, so crew can focus on the task." },
];

export const RESEARCH = [
  { kind: "Field test", who: "NASA’s 2022 rover test", found: "Crews driving by camera misjudged their speed.", changed: "Speed, tilt and heading always stay above the map." },
  { kind: "Industry practice", who: "Control rooms", found: "Many keep normal values gray, so any color means “act.”", changed: "Readings stay neutral until one nears its limit." },
  { kind: "Conversation", who: "An industrial engineer", found: "They judge every number against a clean baseline.", changed: "The battery bar marks what’s left at return." },
];

// One column of the FigJam board per question, in the board's own words (lightly trimmed).
export const QUESTIONS = [
  { q: "Where is everyone?", pain: "Spatial data sat apart from everything else. Checking where the crew was meant leaving vitals and tasks.", evidence: "The map had its own tab in 2024–25.", principle: "The map is the ground truth", feature: "The map is the main view, and it never closes.", nasa: "Show a live, top-down map of everyone and everything on the surface." },
  { q: "Where is the LTV?", pain: "Search progress is invisible. The crew can’t see the pattern change after new beacon data.", evidence: "The search takes three pings from different points to narrow down.", principle: "Make search state visible", feature: "The search area shrinks on the map after each ping.", nasa: "Update the search path when new information comes in." },
  { q: "What’s wrong?", pain: "There are about 60 live values, and a number alone isn’t a decision.", evidence: "Critical alerts were buried in secondary modules.", principle: "Color means act", feature: "A value turns amber near its limit and red past it.", nasa: "Warn the rover crew when any reading leaves its safe range." },
  { q: "What do I do about it?", pain: "Procedures live apart from the problem. A warning doesn’t give the next step.", evidence: "Controllers act on documented procedures.", principle: "Every warning has a next step", feature: "An alert leads to a choice, then to steps the crew marks done.", nasa: "When there is a warning, the AI assistant suggests which steps to follow." },
  { q: "How long can we keep going?", pain: "Decisions hide their cost. Battery and oxygen only show it after the crew commits.", evidence: "NASA judges turnaround estimates and decision support.", principle: "Show the cost before committing", feature: "Every route shows time, slope and battery at return.", nasa: "Track what the rover uses, such as power, and predict what will be left." },
  { q: "Who’s driving?", pain: "Autonomy is a black box. The crew needs to know who’s in control and why.", evidence: "Crews are aboard for only about 8 to 10% of the rover’s life.", principle: "Make autonomy legible", feature: "Nothing moves the rover until the crew holds to approve.", nasa: "The rover works out the best route by itself." },
  { q: "Are we seeing the same thing?", pain: "Three teams, three pictures. The rover, the astronauts and mission control each work from their own feed.", evidence: "In the field test, each suit and the rover had its own link.", principle: "One shared object, one owner", feature: "Both screens share one map, one task list and one Corvus.", nasa: "Let the crew drop and name pins, and share them with the astronauts outside." },
  { q: "Can I trust what I see?", pain: "Old or wrong data can look live.", evidence: "One Mars rover driver waited about two hours for data after sending commands.", principle: "Never fake liveness", feature: "A reading that drops to zero shows its last good value beside it.", nasa: null },
  { q: "What matters right now?", pain: "Needs change by phase. An early sketch hid the mission timer in a pop-up.", evidence: "The team’s own board says to keep key information always visible.", principle: "Persistent core", feature: "Mission time and turn back time never leave the header.", nasa: "Show how long the mission has been running." },
];

// Why each design in the iterations image led to the next.
export const VERSIONS = [
  { tag: "V1", next: "Small text, equal-weight panels, and warnings with no next step." },
  { tag: "V1, left screen", next: "The map knew nothing about battery, oxygen or tasks." },
  { tag: "V1, right screen", next: "Opening one page hid the other." },
  { tag: "v2.0", next: "Tabs hid one astronaut’s data behind another’s." },
  { tag: "Focus", next: "Opening a section pushed the map aside." },
  { tag: "Final", next: "The map never moves, and each astronaut sees only what’s theirs." },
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
  { media: "route", title: "Show the cost before the crew commits", body: "The shortest route saves 7 minutes but crosses a hazard. Time, slope and battery at return sit side by side, and nothing moves until someone holds to approve.", alt: "Choosing between three routes, approving one, and the rover starting to drive" },
  { media: "readings", title: "Open the detail, keep the map", body: "All 46 readings open beside the map, never on top of it. Color appears only when a value nears its limit.", alt: "Opening all readings beside the map, with a few values turning amber and red" },
  { media: "oxygen", title: "Give the crew evidence, not just an alarm", body: "Oxygen reads 0%. Leak or broken sensor? The crew sees the last good value and two steady pressures, then decides.", alt: "An oxygen alert, the evidence beside it, and the crew switching to the backup sensor" },
  { media: "pings", title: "Let the search explain itself", body: "Each ping shrinks the search area. After three, the lost vehicle is located within 130 m.", alt: "Three pings shrinking the search area until the vehicle is located" },
];

export const CORVUS = [
  { key: "corvusAsks", ms: 8000, ring: "asks", title: "It asks first", body: "Say “Drive us to W1.” Corvus shows what will change, then waits for a yes.", alt: "Close-up of Corvus hearing a request, asking for approval and starting the route" },
  { key: "corvusStill", ms: 7000, ring: "still", title: "It stays in one place", body: "The rover drives and the map moves. Corvus never expands or covers it.", alt: "Zooming from the full dashboard into the Corvus card while the rover drives" },
  { key: "corvusRing", ms: 5500, ring: "small", title: "It gets out of the way", body: "Open vitals and Corvus becomes a small ring in the header, still ready to talk.", alt: "Vitals opening while Corvus becomes a small ring in the header" },
];

export const LEARNINGS = [
  { key: "back", title: "Old problems come back", body: "I rebuilt the tabs in v2.0. The crew’s questions caught it." },
  { key: "still", title: "Stability is a feature", body: "Under stress, knowing where to look beats a cleverer layout." },
  { key: "earn", title: "Everything earns its place", body: "Every second matters on the Moon." },
];

export const NOW = [
  { key: "list", title: "Tasks menu", body: "Designing the AR task list that guides crew step by step through procedures." },
  { key: "overlay", title: "HUD overlay", body: "Integrating the task menu with the HUD overlay so EVA time, O2 and the active step stay in view." },
  { key: "check", title: "UIA ingress and egress", body: "A shortened subtask menu that shows only the current task's steps, pointing to the matching switch on the UIA panel." },
];
