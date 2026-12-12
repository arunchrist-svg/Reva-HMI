/**
 * Class gallery: single source of truth.
 * To add Session 3: copy a session object, update fields, and (optionally) add an assignment.
 * Published at: /  (arun-hmi.vercel.app)
 */
window.CLASS_GALLERY = {
  program: {
    title: "UI/UX Design in Practice",
    school: "REVA University",
    instructor: "Arun Murugesan",
    role: "Head of Design, Moneyview",
    email: "arun.jpeg@gmail.com"
  },
  sessions: [
    {
      id: "session-1",
      number: "01",
      date: "25 September 2026",
      title: "HCI foundations",
      focus: "UX, UI, usability, learned through three paper wallet versions.",
      status: "published",
      slides: [
        { label: "Sprint deck", href: "sprint.html", note: "Standard" },
        { label: "Sprint (large type)", href: "sprint-v2.html", note: "Classroom" }
      ],
      notes: { label: "Class notes", href: "notes.html#session-1" },
      assignmentIds: ["assign-wallet-prd"]
    },
    {
      id: "session-2",
      number: "02",
      date: "2 October 2026",
      title: "User research",
      focus: "Evidence before design: interviews, methods, synthesis, research sheet.",
      status: "published",
      slides: [
        { label: "Session 2 deck", href: "session-2.html", note: "Large type" }
      ],
      notes: { label: "Class notes", href: "notes.html#session-2" },
      assignmentIds: ["assign-research-sheet"]
    },
    {
      id: "session-3",
      number: "03",
      date: "9 October 2026",
      title: "Working with AI",
      focus: "From prompt to published research plan.",
      status: "published",
      slides: [
        { label: "Before class setup", href: "setup-guide.html", note: "Gemini + GitHub" },
        { label: "Session 3 deck", href: "session-3.html?v=md1", note: "Classroom short" },
        { label: "Session 3 (full)", href: "session-3-v2.html?v=md1", note: "Full deck" },
        { label: "Prompt sheet", href: "session-3-guide.html?v=cc2", note: "Copy prompts" }
      ],
      assignmentIds: ["assign-project-page"]
    },
    {
      id: "session-4",
      number: "04",
      date: "24 October 2026",
      title: "Open an app",
      focus: "Phone first: what is this screen, why does it exist. Then draw that job in Figma.",
      status: "published",
      slides: [
        { label: "Session 4 deck", href: "session-4.html", note: "Classroom" },
        { label: "Studio sheet", href: "session-4-guide.html", note: "Keep open" }
      ],
      notes: { label: "Class notes", href: "notes.html#session-4" },
      assignmentIds: ["assign-primary-screen"]
    },
    {
      id: "session-5",
      number: "05",
      date: "29 October 2026",
      title: "Name the parts",
      focus: "Golf, then UI parts. Then Figma Design for beginners. Meditation app clickthrough from the kit before they leave. Make and Agent only after play works.",
      status: "published",
      slides: [
        { label: "Session 5 deck", href: "session-5.html", note: "Classroom" },
        { label: "Meditation kit", href: "session-5-map.html", note: "Keep open" },
        { label: "Studio sheet", href: "session-5-guide.html", note: "Faculty" }
      ],
      notes: { label: "Class notes", href: "notes.html#session-5" },
      assignmentIds: ["assign-mobile-flow"]
    },
    {
      id: "session-6",
      number: "06",
      date: "5 November 2026",
      title: "Research to route",
      focus: "Turn raw research into a clear user task, a task flow, and a beginner-friendly happy path in Figma.",
      status: "published",
      slides: [
        { label: "Session 6C deck", href: "session-6.html", note: "User flows" }
      ],
      notes: { label: "Class notes", href: "notes.html#session-6" },
      assignmentIds: ["assign-journey-path"]
    },
    {
      id: "session-7",
      number: "07",
      date: "Date to be confirmed",
      title: "Ship it",
      focus: "Recap, close the designs, prototype in Figma Make, then learn vibe coding and go live. No BUILD, no finish.",
      status: "published",
      slides: [
        { label: "Session 7 deck", href: "session-7.html", note: "Classroom" },
        { label: "Remember + studio sheet", href: "session-7-guide.html", note: "Keep open" },
        { label: "Starter page", href: "starter/index.html", note: "Download" }
      ],
      assignmentIds: ["assign-case-study"]
    },
    {
      id: "session-8",
      number: "08",
      date: "Date to be confirmed",
      title: "UI craft",
      focus: "Hierarchy, space and grid, type and colour, components and tokens, then motion. Restyle your own app. Every pixel has a reason.",
      status: "published",
      slides: [
        { label: "Session 8 deck", href: "session-8.html", note: "Classroom" },
        { label: "Studio sheet", href: "session-8-guide.html", note: "Keep open" }
      ],
      assignmentIds: ["assign-ui-polish"]
    },
    {
      id: "session-9",
      number: "09",
      date: "Date to be confirmed",
      title: "Present it",
      focus: "Present your design like a head of design: story first, a clear deck, calm delivery, and the stakeholder moves that get a yes.",
      status: "published",
      slides: [
        { label: "Session 9 deck", href: "session-9.html", note: "Classroom" },
        { label: "Studio sheet", href: "session-9-guide.html", note: "Keep open" }
      ],
      assignmentIds: ["assign-present"]
    }
  ],
  assignments: [
    {
      id: "assign-wallet-prd",
      session: "01",
      title: "Design a wallet PRD",
      due: "After Session 1",
      summary: "Research one real user. Prototype three versions. Submit PRD, journey, test log, and reflection.",
      href: "notes.html#s1-assignment"
    },
    {
      id: "assign-research-sheet",
      session: "02",
      title: "Research sheet",
      due: "End of Session 2 lab",
      summary: "One research question, two interviews, five quotes, three insights, one HMW.",
      href: "notes.html#s2-deliverable"
    },
    {
      id: "assign-project-page",
      session: "03",
      title: "Published research plan",
      due: "End of Session 3",
      summary: "Groups publish a project plan, research plan, and discussion guide as one public link.",
      href: "session-3-guide.html?v=rtf"
    },
    {
      id: "assign-primary-screen",
      session: "04",
      title: "Primary screen in Figma",
      due: "Before Session 5",
      summary: "One phone frame. Version 1, Version 2, empty and after, a playable Pay-to-after prototype, three law-backed changes. Share a view link.",
      href: "notes.html#s4-assignment"
    },
    {
      id: "assign-mobile-flow",
      session: "05",
      title: "Meditation flow, playable",
      due: "Before Session 6",
      summary: "Clickthrough: a stranger starts a calm session. Welcome → Home → Session → Player, from the Meditation App UI Kit. Make and Agent only after play works.",
      href: "notes.html#s5-assignment"
    },
    {
      id: "assign-journey-path",
      session: "06",
      title: "Journey map + first happy path",
      due: "Before Session 7",
      summary: "Create one user journey map and one simplified Figma flow for a beginner. Show the task, friction points, and the improved happy path.",
      href: "notes.html#s6-assignment"
    },
    {
      id: "assign-case-study",
      session: "07",
      title: "Case-study page",
      due: "After Session 7",
      summary: "Tell the story of your app: problem, research, flow, before and after, and your live build. Publish it and share the URL.",
      href: "session-7-guide.html#assign"
    },
    {
      id: "assign-ui-polish",
      session: "08",
      title: "UI polish file",
      due: "After Session 8",
      summary: "One Figma page: before and after for three screens, a one-page style guide, and a prototype with three animated moments. Share the link and your build.",
      href: "session-8-guide.html#assign"
    },
    {
      id: "assign-present",
      session: "09",
      title: "Present your design",
      due: "After Session 9",
      summary: "An eight-slide deck, a one-page summary and a recording of your 4-minute talk. Add the one objection you expect and your answer.",
      href: "session-9-guide.html#assign"
    }
  ]
};
